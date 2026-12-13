# Post-Quantum Cryptography Migrator

> **Find classical cryptography in your stack, verify what your connections negotiate, and get a fix plan for each technology.**
> Run the skill in your agentic coding tool of choice, including Pi, Codex and Claude Code.

📺 Watch the walkthrough **[Post-Quantum Cryptography Migrator on YouTube](https://www.youtube.com/watch?v=rOdwPZjrRAQ)**

<p align="center">
  <img src="images/01_pq_migrate_hero.svg" alt="pq-migrate in the middle: it spots classical algorithms in OpenSSH, nginx, Node.js, Kubernetes, AWS load balancers and signing keys, and gives the post-quantum replacement for each" width="880">
</p>

Your SSH client can support hybrid key exchange and still choose a classical algorithm. `/pq-migrate` checks the connection, shows which setting decided it and gives you a command to verify the fix. **You choose the scope and roll out the changes.**

---

## Install

### Run in your agentic coding tool

Clone the repo with [Git](https://git-scm.com/downloads).

```bash
git clone https://github.com/disler/post-quantum-cryptography-migrator.git  # get the skill and harness
cd post-quantum-cryptography-migrator                                     # enter the repo
```

Open the repo in your agentic coding tool. Run `/pq-migrate` to choose what to check or `/pq-migrate explain` for the visual walkthrough. If your tool doesn't recognize the command, ask it to read and follow [SKILL.md](.claude/skills/pq-migrate/SKILL.md).

TLS probes require OpenSSL 3.5+ with ML-KEM. Check with `openssl version`. On macOS, [Homebrew OpenSSL](https://formulae.brew.sh/formula/openssl@3) provides the probes alongside the system LibreSSL.

### Manual Install

To use the skill across repos, copy the entire `.claude/skills/pq-migrate/` directory into your tool's user skills directory. Keep the cookbooks, scripts and explainer together.

### Optional pi gate

Install [Node.js 24+](https://nodejs.org/en/download), [pi](https://github.com/earendil-works/pi) and [just](https://github.com/casey/just#installation). Run these commands from the checkout.

```bash
cp -n .env.sample .env    # for the default classifier, add your OpenRouter key privately to .env
just pi check             # run the offline tests
just pi in-loop           # start pi, then enter /skill:pq-migrate
```

The default gate sends the tool name, arguments and working directory for classified calls to a model through OpenRouter. Keep secrets out of commands. See the [gate settings](harness_engineering/read-only-tool-classifier/README.md) for other providers and locally served models.

---

## Why this exists

<p align="center">
  <img src="images/02_two_forces_one_exit.svg" alt="Frontier AI and quantum computers both pressure today's encryption. The exit is hybrid post-quantum cryptography." width="780">
</p>

<p align="center">
  <img src="images/03_harvest_now_decrypt_later.svg" alt="Harvest now, decrypt later: traffic recorded today is decrypted when a quantum computer exists" width="750">
</p>

An attacker can store encrypted traffic today and try to decrypt it when a sufficiently capable quantum computer becomes available. For data that needs to stay private for years, the lifetime of the data matters as much as the timing of that breakthrough. [NIST explains the risk](https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography).

Start with the connections carrying your longest-lived secrets. Your laptop, CI runner and production container can each use a different TLS library. **Check the client and the endpoint before choosing a fix.**

---

## How it works

<p align="center">
  <img src="images/04_sweep_loop.svg" alt="The pq-migrate loop: detect, check, scorecard, fix plan, report" width="780">
</p>

`/pq-migrate` asks two questions first, what to do and what to cover, and runs nothing until you answer.

| Mode | What it does |
|---|---|
| **Sweep** | Detects what this machine and this repo use, then checks every technology it found. |
| **Name technologies** | Checks only what you name, for example `/pq-migrate nginx tailscale age`. |
| **Explain it first** | Opens a visual explainer of the problem and the fix in your browser. |

| Component | What it does | Where it lives |
|---|---|---|
| Skill | The workflow, the rules and the report formats | `.claude/skills/pq-migrate/SKILL.md` |
| Signals | The one list of what a sweep looks for: programs, file names, text patterns and checks | `.claude/skills/pq-migrate/signals.tsv` |
| Detector | Read-only bash script that runs the signals list on macOS and Linux. Prints one JSON line per signal found, never file contents or keys | `.claude/skills/pq-migrate/scripts/detect.sh` |
| Cookbooks | Technology guides for detection, checks, fixes and verification, plus a watchlist | `.claude/skills/pq-migrate/cookbook/` |
| Explainer | Self-contained animated HTML page | `.claude/skills/pq-migrate/explainer/index.html` |
| Read-only gate | Pi extension that blocks edits and scores shell and other tool calls for read-only behavior | `harness_engineering/read-only-tool-classifier/` |

### What runs on your machine

A sweep runs these steps in this order. The agent says what each one does before it runs.

| Step | What runs | What it does | What it never does |
|---|---|---|---|
| 1. Device check | `detect.sh --device` | Prints one line: your OS, your shell, and whether the script covers this device. | Look at your tools or repos. |
| 2. Script pass | `detect.sh --machine --repo <dir>` | Asks 148 distinct programs for their version if they are on your `PATH`. Reads your SSH key exchange order. Searches the repo for 79 groups of file names and 276 text patterns. | Include matching source lines or key material in repository search results. |
| 3. Agent pass | No script. The agent follows `signals.tsv` by hand | Covers what the script cannot: native Windows, a device the script covers in part, or a tool you say you use that the script did not find. | Break the script's rules. It follows the same ones. |
| 4. Checks | Commands from each cookbook's `Check` section | Observe versions, config lines and live handshakes. Some contact a host you named, for example `openssl s_client -connect <host>:443`. | Change anything. |
| 5. Fix plan | No script. Steps from each cookbook's `Fix` section | Prints every fix step for the red rows: the exact diff, commands and rollback, then the verify command. You roll them out. | Apply a fix. Edit a file, install a package or change a setting. |
| 6. Report | No script. The agent writes the report | Asks one multi-select question: show it in the chat, or save `reports/*.md`, `reports/*.html` or `reports/*.yaml`. Markdown and HTML are recommended. Warns if `reports/` is not gitignored, because the report names your hosts and paths. | Write a file you did not pick. Edit your `.gitignore`. |

Two files hold everything a sweep looks for, and both are short enough to read before you run anything.

- **`signals.tsv`** is the list. Each row is one thing to look for: a program name, a file name, a text pattern, or a check written in plain words. The script and the agent both read this one file.
- **`scripts/detect.sh`** is a Bash script in three parts: the device line, the machine pass and the repo pass. Its output is JSON lines such as `{"technology":"openssh","source":"machine","evidence":"ssh: OpenSSH_10.3p1"}`. Evidence is always a version string or `file:line`. Use a trusted checkout and toolchain. Programs invoked for version checks can load plugins, update caches or contact their services.

Run it yourself first if you want to see exactly what the agent will see:

```bash
bash .claude/skills/pq-migrate/scripts/detect.sh --device    # one line about your device
bash .claude/skills/pq-migrate/scripts/detect.sh             # the full read-only pass on this machine and this repo
```

| Device | How detection runs |
|---|---|
| macOS | Script pass. Tested, including on the stock bash 3.2. |
| Linux | Script pass. Written for it, not yet run there by the author. |
| Windows with WSL or Git Bash | Script pass for the part it can see, then the agent pass for the rest. |
| Windows, native | Agent pass only. |

### The scorecard

Every sweep ends in the same table, then a breakdown of each row. An unknown result flags the row for follow-up even when the count of confirmed classical findings is zero.

```
   TECHNOLOGY   BUCKET        🟢 GOOD  🔴 BAD  🟡 NO CONTROL  ⚪ UNKNOWN  WORST ITEM                                    REQUIRES ACTION
🔴 openssh      key-exchange     2        1          0            1       apple.conf puts ecdh-sha2-nistp256 first      YES
🔴 python       key-exchange     0        1          0            0       python3 links OpenSSL 3.0.15, kex=X25519      YES
🟡 azure        key-exchange     1        0          2            0       Blob Storage negotiates secp384r1             NO
🟢 nodejs       key-exchange     1        0          0            0       -                                             NO
```

| Label | Meaning |
|---|---|
| 🟢 Successfully secured | Post-quantum, verified on the wire in this run. |
| 🔴 Needs attention | Classical, and you control the fix. The breakdown gives the problem algorithm, the solution algorithm, numbered next steps and the guide. |
| 🟡 Out of your control | Classical, and only the vendor can fix it. The agent must prove this by offering only the post-quantum option and seeing it refused. |
| ⚪ Unknown | The check could not finish: a tool was missing, a host was unreachable or access was denied. |

### The fix plan

The skill produces a plan. You roll out the fixes from the report. Every fix step carries one of four tags, so you can see where it lands.

| Tag | Where the change lands | What the report gives you |
|---|---|---|
| `local` | Files in this repo or your own config | The exact diff and the verify command. |
| `remote` | Other hosts, cloud accounts, production services | The exact commands, the rollback and the verify command. |
| `key` | Creating, rotating or re-encrypting keys and secrets | The commands. Key material is never printed. |
| `os` | The operating system: package upgrades, release upgrades, system-wide crypto policy, kernel and firmware | "Engineer runs this" with the exact command and rollback. An agent may suggest these but never applies them. |

### The cookbooks

197 cookbook files, including a watchlist. The source index is in [`RESOURCES.md`](RESOURCES.md).

| Area | Cookbooks |
|---|---|
| Transport and OS | `openssh`, `openssl`, `curl-git-https`, `os-defaults` |
| Git hosting and CI | `github`, `gitlab`, `bitbucket`, `circleci`, `buildkite` |
| Servers and proxies | `nginx`, `apache-httpd`, `haproxy`, `caddy`, `traefik`, `kong` |
| Runtimes, languages and package registries | `go`, `nodejs`, `bun`, `deno`, `python`, `rust`, `java`, `dotnet`, `c-cpp`, `swift-apple`, `php`, `ruby`, `erlang-elixir`, `grpc`, `npm`, `pypi`, `crates-io`, `maven-central` |
| Mobile, desktop, browsers | `android`, `flutter`, `react-native`, `electron`, `tauri`, `browsers` |
| Data and clusters | `postgresql`, `mysql`, `redis`, `mongodb`, `kafka`, `elasticsearch`, `rabbitmq`, `nats`, `cockroachdb`, `oracle-database`, `clickhouse`, `snowflake`, `databricks` |
| Containers and mesh | `kubernetes`, `etcd`, `cert-manager`, `containerd`, `docker`, `quay`, `harbor`, `envoy`, `envoy-gateway`, `istio`, `linkerd`, `cilium`, `ingress-nginx`, `nginx-ingress-controller`, `nginx-gateway-fabric` |
| Clouds | `aws`, `azure`, `gcp`, `gcp-kms`, `cloudflare`, `digitalocean`, `hetzner`, `oracle-cloud`, `ibm-cloud`, `alibaba-cloud`, `ovhcloud` |
| Hosting and CDNs | `vercel`, `netlify`, `heroku`, `fly-io`, `render`, `railway`, `supabase`, `fastly`, `akamai` |
| SaaS APIs | `stripe`, `paypal`, `square`, `adyen`, `twilio`, `slack`, `discord`, `backblaze-b2`, `mongodb-atlas`, `algolia`, `datadog`, `sentry`, `new-relic`, `grafana-cloud`, `posthog`, `honeycomb`, `splunk`, `pagerduty`, `segment`, `amplitude`, `fivetran`, `dbt-cloud`, `airtable`, `vonage`, `wasabi` |
| Mail and DNS | `google-workspace`, `microsoft-365`, `amazon-ses`, `sendgrid`, `postmark`, `resend`, `mailgun`, `postfix`, `exim`, `opensmtpd`, `dkim`, `dns-dnssec` |
| Identity providers | `auth0`, `okta`, `entra-id`, `google-identity`, `aws-cognito`, `clerk`, `workos`, `keycloak`, `supabase-auth` |
| AI model APIs | `anthropic-api`, `openai-api`, `gemini-api`, `azure-openai`, `aws-bedrock`, `openrouter`, `mistral-api`, `groq`, `together-ai`, `fireworks-ai`, `xai-api`, `deepseek-api`, `deepinfra`, `moonshot`, `z-ai`, `dashscope`, `sambanova`, `nvidia-nim`, `novita`, `github-copilot` |
| AI agents and tools | `claude-code`, `codex-cli`, `gemini-cli`, `cursor`, `pi`, `mcp`, `ollama`, `lm-studio`, `llama-cpp`, `vllm`, `huggingface`, `langsmith`, `langfuse`, `helicone`, `braintrust`, `pinecone`, `qdrant`, `chroma`, `weaviate`, `e2b`, `modal`, `daytona` |
| VPN and mesh | `tailscale`, `wireguard`, `strongswan`, `openvpn`, `netbird` |
| Secrets and keys | `age`, `sops`, `gpg`, `vault`, `1password`, `bitwarden`, `infisical`, `doppler`, `teleport`, `hsm-hardware-keys`, `symmetric` |
| Signing and identity | `release-signing`, `sigstore-cosign`, `private-pki-mtls`, `jwt-jose`, `webauthn-passkeys` |
| Not fixable yet | `watchlist` |

### The read-only gate

<p align="center">
  <img src="images/05_read_only_gate.svg" alt="The read-only gate: rules for built-in tools, a decision model for everything else, blocked calls return the reason" width="780">
</p>

`just pi in-loop` starts the Pi coding agent with a gate in front of every tool call.

- `read`, `grep`, `find`, `ls` are allowed by rule.
- `write` and `edit` are blocked by rule.
- Everything else, including `bash`, goes to a classifier model that answers one question with a probability: is this call read-only? It runs at 0.70 or higher.
- A blocked call returns the reason to the agent, which then hands you the command instead.

```bash
just pi in-loop                                                    # gate on, pq-migrate loaded, then run /skill:pq-migrate
just pi in-loop --decision-model openrouter/cloudflare/clef-flash  # pick another decision model
```

The default decision model is `openrouter/cloudflare/clef`, about 240 ms per decision. Measured on 54 real audit and fix commands, it scored every write at 0.07 or lower. `/read-only-classifier-toggle` turns the gate off when you are ready to apply fixes. Details are in [`harness_engineering/read-only-tool-classifier/README.md`](harness_engineering/read-only-tool-classifier/README.md).

### Folder structure

```
post-quantum-cryptography-migrator/
├── README.md
├── LICENSE                                    # MIT
├── RESOURCES.md                               # every source used, one line each
├── justfile                                   # root recipes, loads .env
├── just/pi/mod.just                           # just pi in-loop, just pi check
├── .env.sample                                # OPENROUTER_API_KEY for the gate's decision model
├── images/                                    # README diagrams
├── reports/                                   # saved sweep reports, gitignored, created on first save
├── .claude/skills/pq-migrate/
│   ├── SKILL.md                               # workflow, rules, scorecard and breakdown formats
│   ├── signals.tsv                            # the one list of what a sweep looks for
│   ├── scripts/detect.sh                      # read-only detector for macOS and Linux, JSON lines out
│   ├── cookbook/                              # 197 cookbooks, one per technology or service
│   └── explainer/index.html                   # visual explainer, opens in the browser
└── harness_engineering/read-only-tool-classifier/
    ├── read-only-tool-classifier.ts           # the Pi extension
    ├── tests/                                 # 15 offline tests
    └── README.md
```

### Commands

```bash
just                    # list commands
just pi in-loop         # pi agent with the read-only gate on and pq-migrate loaded
just pi check           # offline tests for the gate, no model calls
/pq-migrate             # choose a mode and scope
/pq-migrate sweep       # choose the scope for a sweep
/pq-migrate explain     # open the visual walkthrough
/skill:pq-migrate       # the same skill inside pi
```

### Where it can still fail

- **Cookbooks age.** Each one carries an `As of` date. Past 60 days, the skill tells the agent to confirm the source before it recommends a version or a date.
- **Not every cookbook has been run against a live install.** The ones for tools on the author's machine were. The rest come from primary sources and a review pass, and are marked `[reported]` or `[inferred]` where that applies.
- **The sweep sees what the signals list covers.** A service on a host you did not name is not on the scorecard. A tool outside your `PATH` is found only when you name it.
- **Windows and Linux are less proven than macOS.** The author tested the script on macOS. On native Windows the agent follows the same list by hand, so the result depends more on the model.
- **The gate can misclassify a call.** It evaluates the call text and cannot see inside a script the call runs, so read `detect.sh` and `signals.tsv` before you trust them.
- **Vendor-controlled findings.** When a vendor refuses the post-quantum option, the only moves are a workaround from the cookbook or waiting.

---

## License

MIT — see [`LICENSE`](LICENSE).

---

## Want To Master Agentic Engineering?

What if this sweep never stopped? Infinite Agentic Engineering teaches you to compose agents and code into living software that defends your systems around the clock, without you. [Start Infinite Agentic Engineering](https://agenticengineer.com/ia3-pre-launch?y=pq-migrate).

Follow the [IndyDevDan YouTube channel](https://www.youtube.com/@indydevdan) to improve your agentic coding advantage.

---

Stay Focused and Keep Building

- IndyDevDan
