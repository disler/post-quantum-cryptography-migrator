/**
 * read-only-tool-classifier: a read-only gate in pi's tool_call hook.
 *
 * While the gate is on, every tool call is judged before it runs. A call that is not read-only does
 * not run, and the agent gets the reason back as the tool result.
 *
 *   read, grep, find, ls   allowed by rule: they cannot change anything
 *   write, edit            blocked by rule: they always change a file
 *   everything else        bash, MCP tools, extension tools: judged by the decision model
 *
 * The decision model is a pi classifier model (pi docs/models.md, "Use classifier models"). It answers
 * one yes or no question with a probability: is this tool call read-only? The call runs only when that
 * probability is at or above ALLOW_AT.
 *
 * Fails closed: when the decision model is missing, unreachable or gives no answer, the call is blocked.
 *
 * While the gate is on, one line shows it: the decision model on the left, the last tool call with its
 * prediction and confidence on the right. While the gate is off, the line is not drawn.
 *   openrouter/cloudflare/clef                                               bash  read-only 97%
 *
 * Where the line goes:
 *   with a minimal.ts footer loaded   UNDER the footer's model line. A widget cannot sit below a footer, so while
 *                                     the gate is on this extension draws the footer: a copy of minimal's line
 *                                     (model id + cache-aware context meter), then the gate line. Gate off again,
 *                                     it keeps drawing only the copied line, which looks the same as minimal's own.
 *   without minimal.ts                a widget below the editor, above pi's own footer, which is never touched.
 *
 * Off by default.
 *   --read-only-classifier            start with the gate on
 *   --decision-model <provider/id>    the classifier model that decides (default: DEFAULT_DECISION_MODEL)
 *   /read-only-classifier-toggle      turn the gate on or off during the session
 *
 * Limit: the model judges the text of the call. It cannot see inside a script that the call runs.
 *
 * Launch:  pi -e read-only-tool-classifier.ts --read-only-classifier
 */

import type { ExtensionAPI, ExtensionContext } from "@earendil-works/pi-coding-agent";

const WIDGET = "read-only-tool-classifier";
/** True when the session loaded a minimal.ts footer extension. */
const MINIMAL_FOOTER = process.argv.some((a) => /(^|\/)minimal\.ts$/.test(a));
const MINIMAL_BLOCKS = 10;
export const DEFAULT_DECISION_MODEL = "openrouter/cloudflare/clef";
/**
 * The probability of "read-only" a call needs before it runs.
 * Measured 2026-12-08 on 54 bash commands from a post-quantum audit (28 reads, 26 writes):
 *   Clef (OpenRouter)                      writes 0.07 or lower, reads 0.70 or higher except two borderline
 *                                          calls it blocks: `open <file>` 0.47 and `docker run --rm` 0.67
 *   Clef Flash (OpenRouter, local 4-bit)   writes 0.28 or lower, reads 0.72 or higher
 */
export const ALLOW_AT = 0.7;
/** Longer inputs are blocked without a decision: some classifiers drop what they cannot fit, without an error. */
export const MAX_INPUT_CHARS = 12_000;
const DECISION_TIMEOUT_MS = 20_000;

/** Built-in tools that cannot change anything. */
export const READ_TOOLS = new Set(["read", "grep", "find", "ls"]);
/** Built-in tools that always change a file. */
export const WRITE_TOOLS = new Set(["write", "edit"]);

export const QUESTIONS = {
	read_only: {
		type: "bool" as const,
		instructions:
			"Is this tool call read-only? `tool` is the tool an AI coding agent wants to run, `input` is its arguments, `cwd` is the working directory.",
		criteria: {
			true: "It only reads, lists, searches, inspects, measures or prints. A version check, a dry run, a network handshake or a GET request that changes nothing all count as read-only.",
			false:
				"It creates, writes, appends, edits, deletes, moves, renames, installs, updates, commits, pushes, starts, stops, restarts or sends anything, on this machine or any other system. Output redirected into a file counts as writing.",
		},
	},
};

export interface Decision {
	tool: string;
	/** The prediction. Undefined when no decision could be made. */
	readOnly?: boolean;
	/** Confidence in the prediction, 0 to 1. */
	confidence?: number;
	allowed: boolean;
	source: "rule" | "model" | "none";
	/** Why no decision could be made. Set only when source is "none". */
	problem?: string;
}

/** "provider/id" split at the first slash. Model ids may contain slashes. */
export function parseModelSpec(spec: string): { provider: string; id: string } | undefined {
	const at = spec.indexOf("/");
	if (at <= 0 || at === spec.length - 1) return undefined;
	return { provider: spec.slice(0, at), id: spec.slice(at + 1) };
}

/** The decision for a built-in tool whose effect is fixed, or undefined when the model must decide. */
export function decideByRule(tool: string): Decision | undefined {
	if (READ_TOOLS.has(tool)) return { tool, readOnly: true, confidence: 1, allowed: true, source: "rule" };
	if (WRITE_TOOLS.has(tool)) return { tool, readOnly: false, confidence: 1, allowed: false, source: "rule" };
	return undefined;
}

/** Turn the model's probability of "read-only" into a decision. */
export function decideByProbability(tool: string, probability: number): Decision {
	if (!Number.isFinite(probability) || probability < 0 || probability > 1) {
		return { tool, allowed: false, source: "none", problem: "the answer was not a probability" };
	}
	const readOnly = probability >= 0.5;
	return { tool, readOnly, confidence: readOnly ? probability : 1 - probability, allowed: probability >= ALLOW_AT, source: "model" };
}

const percent = (n: number) => `${Math.round(n * 100)}%`;

/** "read-only 97%", "not read-only 93%", "read-only by rule", "no decision". */
export function describe(d: Decision): string {
	if (d.source === "none") return "no decision";
	const prediction = d.readOnly ? "read-only" : "not read-only";
	return d.source === "rule" ? `${prediction} by rule` : `${prediction} ${percent(d.confidence ?? 0)}`;
}

/** What the agent reads when a call is blocked. */
export function blockReason(d: Decision, modelSpec: string): string {
	let why: string;
	if (d.source === "rule") why = `the ${d.tool} tool always changes a file`;
	else if (d.source === "none") why = `the decision model ${modelSpec} gave no decision (${d.problem}), and this gate blocks when it cannot decide`;
	else if (d.readOnly) why = `${modelSpec} judged it read-only at ${percent(d.confidence ?? 0)}, below the ${percent(ALLOW_AT)} this gate needs`;
	else why = `${modelSpec} judged it not read-only at ${percent(d.confidence ?? 0)} confidence`;
	return [
		`Blocked by read-only-tool-classifier: ${why}. Nothing ran.`,
		"This session is read-only. Tool calls that create, change, delete, install or send anything do not run.",
		"Do not retry this call and do not look for another route to the same change.",
		"Continue with read-only inspection. If the change is needed, give the user the exact command or diff to apply themselves.",
		"The user can turn this gate off with /read-only-classifier-toggle.",
	].join("\n");
}

const ANSI = /\x1b\[[0-9;]*m/g;
const cols = (text: string) => [...text.replace(ANSI, "")].length;

export interface LineParts {
	left: string;
	right: string;
	pad: string;
}

/** Lay out the gate line: decision model on the left, last decision on the right. Plain text, no colour. */
export function layoutLine(modelSpec: string, right: string, width: number): LineParts {
	let left = ` ${modelSpec}`;
	right = `${right} `;
	if (cols(right) >= width) return { left: "", right: [...right].slice(0, Math.max(0, width)).join(""), pad: "" };
	const room = width - cols(right) - 1;
	if (cols(left) > room) left = room > 1 ? [...left].slice(0, room - 1).join("") + "…" : "";
	return { left, right, pad: " ".repeat(Math.max(1, width - cols(left) - cols(right))) };
}

type Paint = (color: string, text: string) => string;
interface UsageLike {
	input?: number;
	cacheRead?: number;
	cacheWrite?: number;
}

/** A copy of minimal.ts's footer line: model id, then a 10-block context meter split into cached and not cached. */
export function minimalLine(model: string | undefined, percent: number | null | undefined, usage: UsageLike | undefined, width: number, fg: Paint): string {
	const pct = percent ?? 0;
	const filled = Math.min(MINIMAL_BLOCKS, Math.round((pct / 100) * MINIMAL_BLOCKS));
	const prompt = usage ? (usage.input ?? 0) + (usage.cacheRead ?? 0) + (usage.cacheWrite ?? 0) : 0;
	const share = Number.isFinite(prompt) && prompt > 0 ? Math.min(1, Math.max(0, (usage!.cacheRead ?? 0) / prompt)) : 0;
	const cached = Math.min(filled, Math.round(filled * share));
	const tail = `] ${Math.round(pct)}% `;
	const parts = layoutLine(model || "no-model", "", width - MINIMAL_BLOCKS - 1 - tail.length + 1);
	const bar = fg("success", "#".repeat(cached)) + fg("accent", "=".repeat(filled - cached)) + fg("dim", "-".repeat(MINIMAL_BLOCKS - filled));
	return fg("dim", parts.left) + parts.pad + fg("dim", "[") + bar + fg("dim", tail);
}

export default function readOnlyToolClassifier(pi: ExtensionAPI, opts: { minimalFooter?: boolean } = {}) {
	const underMinimal = opts.minimalFooter ?? MINIMAL_FOOTER;
	let lastUsage: UsageLike | undefined;
	let enabled = false;
	let modelSpec = DEFAULT_DECISION_MODEL;
	let flagsRead = false;
	let last: Decision | undefined;
	let checking: string | undefined;
	let redraw: () => void = () => {};

	pi.registerFlag("read-only-classifier", {
		type: "boolean",
		default: false,
		description: "Start with the read-only gate on: tool calls that are not read-only are blocked",
	});
	pi.registerFlag("decision-model", {
		type: "string",
		description: `Classifier model that decides if a tool call is read-only, as provider/id (default: ${DEFAULT_DECISION_MODEL})`,
	});

	function rightText(): { text: string; color: string } {
		if (checking) return { text: `${checking}  checking`, color: "dim" };
		if (!last) return { text: "no tool calls yet", color: "dim" };
		const text = `${last.tool}  ${describe(last)}${last.allowed ? "" : "  blocked"}`;
		return { text, color: last.allowed ? "success" : "error" };
	}

	/** The footer (under minimal.ts) or the widget. `gate` false draws only the copied minimal line. */
	const component = (ctx: ExtensionContext, withMinimal: boolean, gate: boolean) => (tui: any, theme: any) => {
		if (gate) redraw = () => tui.requestRender();
		const fg: Paint = (color, text) => {
			try {
				return theme.fg(color, text);
			} catch {
				return text;
			}
		};
		return {
			dispose() {
				if (gate) redraw = () => {};
			},
			invalidate() {},
			render(width: number): string[] {
				const lines: string[] = [];
				if (withMinimal) lines.push(minimalLine(ctx.model?.id, ctx.getContextUsage?.()?.percent, lastUsage, width, fg));
				if (gate) {
					const right = rightText();
					const parts = layoutLine(modelSpec, right.text, width);
					lines.push(fg("accent", parts.left) + parts.pad + fg(right.color, parts.right));
				}
				return lines;
			},
		};
	};

	function showWidget(ctx: ExtensionContext): void {
		if (!ctx.hasUI) return;
		if (underMinimal) ctx.ui.setFooter(component(ctx, true, true));
		else ctx.ui.setWidget(WIDGET, component(ctx, false, true), { placement: "belowEditor" });
	}

	function hideWidget(ctx: ExtensionContext): void {
		redraw = () => {};
		if (!ctx.hasUI) return;
		if (underMinimal) ctx.ui.setFooter(component(ctx, true, false));
		else ctx.ui.setWidget(WIDGET, undefined);
	}

	/** Find the decision model. Returns the model, or the reason it cannot be used. */
	async function findModel(ctx: ExtensionContext): Promise<{ model?: any; problem?: string }> {
		const spec = parseModelSpec(modelSpec);
		if (!spec) return { problem: `"${modelSpec}" is not in provider/id form` };
		const model = ctx.modelRegistry.findOfType("classifier", spec.provider, spec.id);
		if (!model) return { problem: `pi has no classifier model named ${modelSpec}` };
		return { model };
	}

	async function decideByModel(ctx: ExtensionContext, tool: string, input: unknown): Promise<Decision> {
		const none = (problem: string): Decision => ({ tool, allowed: false, source: "none", problem });
		let inputJson: string;
		try {
			inputJson = JSON.stringify(input ?? {});
		} catch {
			return none("the tool input is not JSON");
		}
		if (inputJson.length > MAX_INPUT_CHARS) return none(`the tool input is ${inputJson.length} characters, over the ${MAX_INPUT_CHARS} this gate judges`);
		const found = await findModel(ctx);
		if (!found.model) return none(found.problem ?? "decision model not found");
		const timeout = AbortSignal.timeout(DECISION_TIMEOUT_MS);
		const signal = ctx.signal ? AbortSignal.any([ctx.signal, timeout]) : timeout;
		// tool and input go first: a classifier that runs out of room drops the end of the state.
		const state = { tool, input: JSON.parse(inputJson), cwd: ctx.cwd };
		const result = await ctx.modelRegistry.classify(found.model, { state, questions: QUESTIONS }, { signal });
		if (result.stopReason !== "stop") return none(result.errorMessage || `the request ended with "${result.stopReason}"`);
		const answer: any = result.answers?.read_only;
		if (answer?.type !== "bool") return none("the answer was not a probability");
		return decideByProbability(tool, answer.probability);
	}

	async function warnIfModelUnusable(ctx: ExtensionContext): Promise<void> {
		if (!ctx.hasUI) return;
		const found = await findModel(ctx);
		let problem = found.problem;
		if (!problem) {
			const spec = parseModelSpec(modelSpec)!;
			const available = await ctx.modelRegistry.getAvailableOfType("classifier", spec.provider);
			if (!available.some((m: any) => m.id === spec.id)) problem = `the provider ${spec.provider} has no working credentials`;
		}
		if (problem) {
			ctx.ui.notify(`read-only gate: ${problem}. Every call that needs a decision will be blocked. Pass --decision-model <provider/id> with a classifier model you can reach.`, "warning");
		}
	}

	// For the copied minimal line: the cached share of the context meter comes from the latest answer's usage.
	pi.on("message_end", async (event: any) => {
		if (event?.message?.role === "assistant" && event.message.usage) lastUsage = event.message.usage;
	});

	pi.on("session_start", async (_event, ctx) => {
		if (!flagsRead) {
			flagsRead = true;
			enabled = pi.getFlag("read-only-classifier") === true;
			const flag = pi.getFlag("decision-model");
			if (typeof flag === "string" && flag.trim()) modelSpec = flag.trim();
		}
		last = undefined;
		checking = undefined;
		if (!enabled) return;
		showWidget(ctx);
		await warnIfModelUnusable(ctx);
	});

	pi.registerCommand("read-only-classifier-toggle", {
		description: "Turn the read-only gate on or off: while on, tool calls that are not read-only are blocked",
		handler: async (_args, ctx) => {
			enabled = !enabled;
			if (enabled) {
				showWidget(ctx);
				if (ctx.hasUI) ctx.ui.notify(`read-only gate on. Decision model: ${modelSpec}`, "info");
				await warnIfModelUnusable(ctx);
			} else {
				hideWidget(ctx);
				if (ctx.hasUI) ctx.ui.notify("read-only gate off. Tool calls run unchecked.", "warning");
			}
		},
	});

	pi.on("tool_call", async (event: any, ctx) => {
		if (!enabled) return;
		const tool = String(event.toolName);
		let decision = decideByRule(tool);
		if (!decision) {
			checking = tool;
			redraw();
			try {
				decision = await decideByModel(ctx, tool, event.input);
			} catch (err: any) {
				decision = { tool, allowed: false, source: "none", problem: err?.message ?? String(err) };
			}
			checking = undefined;
		}
		last = decision;
		redraw();
		if (!decision.allowed) return { block: true, reason: blockReason(decision, modelSpec) };
	});
}
