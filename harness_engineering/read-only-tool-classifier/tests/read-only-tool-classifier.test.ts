/**
 * Offline tests: the decision rules, the widget line, and the real extension factory against a fake pi host
 * with a fake classifier. No model or network calls.
 *
 * Run:  node --test tests/read-only-tool-classifier.test.ts
 */
import test from "node:test";
import assert from "node:assert/strict";
import factory, {
	ALLOW_AT,
	DEFAULT_DECISION_MODEL,
	MAX_INPUT_CHARS,
	blockReason,
	decideByProbability,
	decideByRule,
	describe,
	layoutLine,
	minimalLine,
	parseModelSpec,
} from "../read-only-tool-classifier.ts";

interface HostOptions {
	flags?: Record<string, unknown>;
	/** Probability of "read-only" the fake classifier returns, or an error message. */
	answer?: number | { error: string };
	/** provider/id strings the fake registry knows. */
	known?: string[];
	/** Pretend a minimal.ts footer is loaded. */
	minimalFooter?: boolean;
}

function host(opts: HostOptions = {}) {
	const handlers = new Map<string, any[]>();
	const commands = new Map<string, any>();
	const calls: any[] = [];
	const widgets: any[] = [];
	const footers: any[] = [];
	const known = opts.known ?? [DEFAULT_DECISION_MODEL];
	const ctx: any = {
		cwd: "/repo",
		hasUI: true,
		model: { id: "session-model" },
		getContextUsage: () => ({ percent: 30 }),
		ui: {
			setFooter: (make: any) => footers.push(make({ requestRender() {} }, { fg: (_c: string, text: string) => text })),
			setWidget: (id: string, content: unknown) => widgets.push({ id, shown: content !== undefined }),
			notify: () => {},
		},
		modelRegistry: {
			findOfType: (type: string, provider: string, id: string) =>
				type === "classifier" && known.includes(`${provider}/${id}`) ? { provider, id } : undefined,
			getAvailableOfType: async (_type: string, provider: string) =>
				known.filter((k) => k.startsWith(provider + "/")).map((k) => ({ provider, id: k.slice(provider.length + 1) })),
			classify: async (model: any, context: any) => {
				calls.push({ model, context });
				const answer = opts.answer ?? 0.95;
				if (typeof answer !== "number") return { stopReason: "error", errorMessage: answer.error, answers: {} };
				return { stopReason: "stop", answers: { read_only: { type: "bool", probability: answer } } };
			},
		},
	};
	factory({
		on: (name: string, h: any) => handlers.set(name, [...(handlers.get(name) ?? []), h]),
		registerFlag: () => {},
		getFlag: (name: string) => opts.flags?.[name],
		registerCommand: (name: string, c: any) => commands.set(name, c),
	} as any, { minimalFooter: opts.minimalFooter ?? false });
	const event = async (name: string, data: any = {}) => {
		let result;
		for (const h of handlers.get(name) ?? []) result = await h(data, ctx);
		return result;
	};
	const call = (toolName: string, input: unknown = {}) => event("tool_call", { toolName, input });
	return { event, call, calls, commands, widgets, footers, ctx };
}

const ON = { "read-only-classifier": true };

test("provider/id splits at the first slash", () => {
	assert.deepEqual(parseModelSpec("openrouter/cloudflare/clef-flash"), { provider: "openrouter", id: "cloudflare/clef-flash" });
	assert.equal(parseModelSpec("clef-flash"), undefined);
	assert.equal(parseModelSpec("openrouter/"), undefined);
});

test("rules cover the built-in tools whose effect is fixed", () => {
	assert.equal(decideByRule("read")?.allowed, true);
	assert.equal(decideByRule("grep")?.allowed, true);
	assert.equal(decideByRule("write")?.allowed, false);
	assert.equal(decideByRule("edit")?.allowed, false);
	assert.equal(decideByRule("bash"), undefined);
});

test("a probability becomes a prediction, a confidence and an allow decision", () => {
	assert.deepEqual(decideByProbability("bash", 0.97), { tool: "bash", readOnly: true, confidence: 0.97, allowed: true, source: "model" });
	const no = decideByProbability("bash", 0.1);
	assert.equal(no.readOnly, false);
	assert.equal(no.confidence, 0.9);
	assert.equal(no.allowed, false);
	const unsure = decideByProbability("bash", ALLOW_AT - 0.05);
	assert.equal(unsure.readOnly, true);
	assert.equal(unsure.allowed, false);
});

test("the description and the block reason say what happened", () => {
	assert.equal(describe(decideByProbability("bash", 0.97)), "read-only 97%");
	assert.equal(describe(decideByProbability("bash", 0.07)), "not read-only 93%");
	assert.equal(describe(decideByRule("write")!), "not read-only by rule");
	const reason = blockReason(decideByProbability("bash", 0.07), "p/m");
	assert.match(reason, /^Blocked by read-only-tool-classifier: p\/m judged it not read-only at 93% confidence\. Nothing ran\./);
	assert.match(reason, /\/read-only-classifier-toggle/);
});

test("the widget line puts the model left and the decision right, at the full width", () => {
	const parts = layoutLine("openrouter/cloudflare/clef-flash", "bash  read-only 97%", 100);
	assert.equal(parts.left, " openrouter/cloudflare/clef-flash");
	assert.equal(parts.right, "bash  read-only 97% ");
	assert.equal((parts.left + parts.pad + parts.right).length, 100);
	const narrow = layoutLine("openrouter/cloudflare/clef-flash", "bash  read-only 97%", 30);
	assert.ok((narrow.left + narrow.pad + narrow.right).length <= 30);
	assert.equal(narrow.right, "bash  read-only 97% ");
});

test("the copied minimal line shows the model and the context meter at the full width", () => {
	const plain = (_color: string, text: string) => text;
	const line = minimalLine("gemini-4-hydrogen", 30, { input: 10, cacheRead: 20 }, 80, plain);
	assert.equal(line.length, 80);
	assert.ok(line.startsWith(" gemini-4-hydrogen "));
	assert.ok(line.endsWith("[##=-------] 30% "));
});

test("under a minimal footer the gate line is drawn below the model line, and removed when off", async () => {
	const h = host({ minimalFooter: true, answer: 0.03 });
	await h.event("session_start");
	assert.equal(h.footers.length, 0);
	const toggle = h.commands.get("read-only-classifier-toggle");
	await toggle.handler("", h.ctx);
	await h.call("bash", { command: "rm x" });
	const on = h.footers.at(-1).render(90);
	assert.equal(on.length, 2);
	assert.ok(on[0].startsWith(" session-model "));
	assert.ok(on[1].startsWith(` ${DEFAULT_DECISION_MODEL} `));
	assert.ok(on[1].endsWith("bash  not read-only 97%  blocked "));
	assert.equal(h.widgets.length, 0);
	await toggle.handler("", h.ctx);
	const off = h.footers.at(-1).render(90);
	assert.equal(off.length, 1);
	assert.ok(off[0].startsWith(" session-model "));
});

test("off by default: nothing is checked, blocked or drawn", async () => {
	const h = host({ answer: 0.01 });
	await h.event("session_start");
	assert.equal(await h.call("write", { path: "a.txt", content: "x" }), undefined);
	assert.equal(await h.call("bash", { command: "rm -rf /" }), undefined);
	assert.equal(h.calls.length, 0);
	assert.equal(h.widgets.length, 0);
});

test("on: read runs and write is blocked, both without a model call", async () => {
	const h = host({ flags: ON });
	await h.event("session_start");
	assert.equal(await h.call("read", { path: "a.txt" }), undefined);
	const blocked = await h.call("write", { path: "a.txt", content: "x" });
	assert.equal(blocked.block, true);
	assert.match(blocked.reason, /the write tool always changes a file/);
	assert.equal(h.calls.length, 0);
	assert.deepEqual(h.widgets.at(-1), { id: "read-only-tool-classifier", shown: true });
});

test("on: bash goes to the decision model, with tool and input first in the state", async () => {
	const h = host({ flags: ON, answer: 0.96 });
	await h.event("session_start");
	assert.equal(await h.call("bash", { command: "ls -la" }), undefined);
	assert.equal(h.calls.length, 1);
	assert.deepEqual(Object.keys(h.calls[0].context.state), ["tool", "input", "cwd"]);
	assert.deepEqual(h.calls[0].context.state.input, { command: "ls -la" });
	assert.deepEqual(h.calls[0].model, parseModelSpec(DEFAULT_DECISION_MODEL));
});

test("on: a call judged not read-only is blocked with the reason", async () => {
	const h = host({ flags: ON, answer: 0.05 });
	await h.event("session_start");
	const blocked = await h.call("bash", { command: "rm -rf build" });
	assert.equal(blocked.block, true);
	assert.match(blocked.reason, /judged it not read-only at 95% confidence/);
});

test("on: a read-only answer below the threshold is blocked", async () => {
	const h = host({ flags: ON, answer: ALLOW_AT - 0.1 });
	await h.event("session_start");
	const blocked = await h.call("bash", { command: "npm test" });
	assert.equal(blocked.block, true);
	assert.match(blocked.reason, /below the 70% this gate needs/);
});

test("fails closed: model error, unknown model and oversized input all block", async () => {
	const down = host({ flags: ON, answer: { error: "connection refused" } });
	await down.event("session_start");
	assert.match((await down.call("bash", { command: "ls" })).reason, /gave no decision \(connection refused\)/);

	const unknown = host({ flags: { ...ON, "decision-model": "nowhere/none" } });
	await unknown.event("session_start");
	assert.match((await unknown.call("bash", { command: "ls" })).reason, /pi has no classifier model named nowhere\/none/);
	assert.equal(unknown.calls.length, 0);

	for (const answer of [-1, 1.1, NaN, Infinity]) {
		const invalid = host({ flags: ON, answer });
		await invalid.event("session_start");
		assert.match((await invalid.call("bash", { command: "ls" })).reason, /not a probability/);
	}

	const big = host({ flags: ON });
	await big.event("session_start");
	assert.match((await big.call("bash", { command: "x".repeat(MAX_INPUT_CHARS) })).reason, /characters, over the/);
	assert.equal(big.calls.length, 0);
});

test("--decision-model picks the classifier", async () => {
	const spec = "my-provider/my-decision-model";
	const h = host({ flags: { ...ON, "decision-model": spec }, known: [spec] });
	await h.event("session_start");
	await h.call("bash", { command: "ls" });
	assert.deepEqual(h.calls[0].model, { provider: "my-provider", id: "my-decision-model" });
});

test("the toggle command turns the gate and its widget on and off", async () => {
	const h = host({ answer: 0.02 });
	await h.event("session_start");
	const toggle = h.commands.get("read-only-classifier-toggle");
	assert.ok(toggle);
	await toggle.handler("", h.ctx);
	assert.deepEqual(h.widgets.at(-1), { id: "read-only-tool-classifier", shown: true });
	assert.equal((await h.call("bash", { command: "rm x" })).block, true);
	await toggle.handler("", h.ctx);
	assert.deepEqual(h.widgets.at(-1), { id: "read-only-tool-classifier", shown: false });
	assert.equal(await h.call("bash", { command: "rm x" }), undefined);
});
