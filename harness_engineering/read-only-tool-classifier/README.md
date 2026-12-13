# read-only-tool-classifier

A read-only gate for the [pi](https://github.com/earendil-works/pi) coding agent. It blocks built-in writes and edits, and explains each blocked call to the agent.

For classified calls, pi sends the tool name, arguments and working directory to the chosen model through its provider. The default uses OpenRouter. A classifier can allow a write by mistake. Use a restricted account or sandbox when you need enforced isolation.

## Launch

```bash
just pi in-loop                                        # gate on, pq-migrate skill loaded
just pi in-loop --decision-model openai/gpt-6-luna     # pick another decision model
pi -e harness_engineering/read-only-tool-classifier/read-only-tool-classifier.ts --read-only-classifier
```

The gate is off unless `--read-only-classifier` is passed. `just pi in-loop` passes it.

## How a call is judged

| Tool | Decision |
|---|---|
| `read`, `grep`, `find`, `ls` | Allowed by rule. They cannot change anything. |
| `write`, `edit` | Blocked by rule. They always change a file. |
| Everything else: `bash`, MCP tools, extension tools | The decision model answers one question, "is this tool call read-only?", with a probability. The call runs at 0.70 or higher. |

A blocked call returns the reason to the agent as the tool result, tells it not to retry or route around the block, and asks it to hand you the exact command instead.

**Fails closed.** If the decision model is missing, unreachable or gives no answer, the call is blocked.

## Decision model

Any pi classifier model works. See "Use classifier models" in pi's `docs/models.md` for the list.

- Default: `openrouter/cloudflare/clef`. It needs `OPENROUTER_API_KEY` (copy `.env.sample` to `.env`) or `/login` for OpenRouter. About 240 ms per decision.
- Change it with `--decision-model <provider/id>`, for example `openrouter/cloudflare/clef-flash`, `openai/gpt-6-luna` or a decision model you serve yourself.
- If pi cannot reach the model, the gate warns you at start and blocks every call that needs a decision.

## Controls

| Control | Effect |
|---|---|
| `--read-only-classifier` | Start with the gate on. |
| `--decision-model <provider/id>` | The classifier model that decides. |
| `/read-only-classifier-toggle` | Turn the gate on or off during the session. |

## The gate line

Shown only while the gate is on. The decision model is on the left. The last tool call, its prediction and the confidence are on the right.

```
 openrouter/cloudflare/clef                                               bash  read-only 97%
 openrouter/cloudflare/clef                                 bash  not read-only 97%  blocked
```

It is a widget below the editor, directly above pi's footer. With a `minimal.ts` footer extension loaded, it is drawn under the footer's model line instead.

## Limits

- The model judges the text of the call. It cannot see inside a script the call runs, so read a script before you let the agent run it.
- A decision is a probability, measured on 54 bash commands from a post-quantum audit (28 reads, 26 writes):
  - Clef scored every write at 0.07 or lower. It blocked two borderline reads: opening a file in the browser (0.47) and `docker run --rm` (0.67).
  - Clef Flash scored every write at 0.28 or lower and every read at 0.72 or higher.
  - A call that lands under 0.70 is blocked, and the agent hands you the command instead.
- Tool inputs over 12,000 characters are blocked without a decision.

## Verify

```bash
just pi check    # 15 offline tests, no model calls
```
