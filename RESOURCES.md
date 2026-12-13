# Resources

Every source used for the guide, the explainer and the `pq-migrate` skill. One bullet each: title, description, link. Last updated 2026-12-13.

## Headliners

- **Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities (ONCD, NSA, CISA)**: The government statement of 2 Dec 2026. Says frontier models from U.S. companies solved previously unsolved math problems with implications for cryptography, that this is not an immediate and widespread threat, and that industry and government must upgrade quickly. Names no algorithms. https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities
- **Joint statement on transition to post-quantum cryptography (Anthropic copy)**: 2 Dec 2026. Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI and Oracle back the government guidance and urge moving to the NIST post-quantum standards as soon as possible. Nine signers on this page. https://www.anthropic.com/news/joint-statement-post-quantum-cryptography

## Primary statements

- **NSA: Advises immediate transition to post-quantum cryptography**: The 2 Dec 2026 press release telling National Security Systems owners, operators and vendors to "immediately accelerate" the move and prioritize CNSA 2.0. https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/
- **Joint statement from Anthropic and OpenAI on recent advances in cryptography (Anthropic copy)**: 5 Dec 2026. Both labs found long-standing mathematical weaknesses in some internet cryptography while testing unreleased models. Says NIST's post-quantum standards are not affected. Withholds the algorithms and methods. https://www.anthropic.com/news/joint-statement-cryptography
- **Joint statement from OpenAI and Anthropic on recent advances in cryptography (OpenAI copy)**: The same 5 Dec 2026 statement, with detail on containment steps and safeguards. https://openai.com/index/joint-statement-recent-advances-cryptography/
- **Joint statement on transition to post-quantum cryptography (OpenAI copy)**: OpenAI's copy of the 2 Dec 2026 multi-company statement. https://openai.com/index/joint-statement-post-quantum-cryptography/
- **CNSA 2.0 FAQ (NSA)**: The algorithm suite and timeline for National Security Systems: ML-KEM-1024, ML-DSA-87, LMS/XMSS, AES-256, SHA-384/512. https://media.defense.gov/2022/Sep/07/2003071836/-1/-1/0/CSI_CNSA_2.0_FAQ_.PDF

## News coverage read in full

- **The Register: NSA pushes post-quantum cryptography, quantum computers not the cause**: 2 Dec 2026. Reports that AI disclosures, not quantum progress, triggered the advisory. Covers Anthropic's separate lattice research. https://www.theregister.com/security/2026/12/02/nsa-pushes-post-quantum-cryptography-but-quantum-computers-not-the-cause/5314095
- **The Hacker News: OpenAI and Anthropic confirm cryptography weaknesses**: 5 Dec 2026. Confirms no algorithm was named and that the labs did not say whether a quantum computer is needed. Notes Cloudflare's move to 2027. https://thehackernews.com/2026/12/openai-and-anthropic-confirm.html
- **Help Net Security: AI models found flaws in internet cryptography**: 7 Dec 2026. Quotes the joint statement and Filippo Valsorda's speculation and advice (X25519MLKEM768, ML-DSA, OpenSSH 10.6). Reports Chrome's 15 Mar 2027 date for ECDSA P-256 CA keys. https://www.helpnetsecurity.com/2026/12/07/openai-anthropic-ai-models-cryptography-flaws/

## News coverage surfaced by search, not read in full

- **CNBC: Anthropic, Microsoft and others urge post-quantum encryption push**: Market and industry reaction to the 2 Dec statements. https://www.cnbc.com/2026/12/03/tech-microsoft-anthropic-quantum-crypto-nsa-warning.html
- **Al Jazeera: Tech giants urge shift to post-quantum encryption**: Coverage of the joint statement and the government's "no immediate and widespread threat" wording. https://www.aljazeera.com/economy/2026/12/3/tech-giants-urge-shift-to-post-quantum-encryption-after-us-govt-warning
- **BleepingComputer: Anthropic, OpenAI confirm flaws in cryptography securing the internet**: Coverage of the 5 Dec statement. https://www.bleepingcomputer.com/news/security/anthropic-openai-confirm-flaws-in-cryptography-securing-the-internet/
- **BankInfoSecurity: OpenAI, Anthropic uncover cryptographic weaknesses**: Includes expert guesses about which curve is affected. https://www.bankinfosecurity.com/openai-anthropic-uncover-cryptographic-weaknesses-a-33630
- **Quartz: Anthropic and OpenAI said researchers found encryption weaknesses**: Relays Wall Street Journal reporting on suspected algorithms. https://qz.com/anthropic-openai-encryption-weaknesses-joint-statement-120726
- **PostQuantum.com: Cloudflare post-quantum deadline moved up to 2027**: Cloudflare's Project Quantum Leap, moving its full migration from 2029 to the end of 2027 with staged dates. https://postquantum.com/security-pqc/cloudflare-post-quantum-acceleration/
- **Aikido: NSA and Cloudflare's CEO urge post-quantum migration**: Summary of what is and is not established about the Cloudflare CEO's RSA and ECC remark. https://www.aikido.dev/blog/nsa-post-quantum-cryptography-advisory

## SSH

- **OpenSSH: Post-quantum cryptography**: Which OpenSSH versions default to hybrid post-quantum key exchange, and the weak-crypto warning. https://www.openssh.com/pq.html
- **OpenSSH 9.9 release notes**: Adds `mlkem768x25519-sha256` and the `sntrup761x25519-sha512` name without the vendor suffix. https://www.openssh.com/txt/release-9.9
- **OpenSSH 10.6p2 release notes**: Allows `ssh-mldsa44-ed25519` as a CA signature algorithm. https://www.openssh.com/txt/release-10.6p2
- **Filippo Valsorda: state of post-quantum, 2025**: Go and SSH ecosystem status, including `x/crypto/ssh` support. https://words.filippo.io/2025-state/
- **IETF draft: PQ composite signatures in SSH**: The `ssh-mldsa44-ed25519` composite key type. https://datatracker.ietf.org/doc/draft-ietf-sshm-composite-sigs/00/

## TLS, servers, proxies and CDNs

- **RFC 10024: PQ/T hybrid key agreement for TLS 1.3**: The standard behind X25519MLKEM768. https://www.rfc-editor.org/rfc/rfc10024
- **HackerNoon: X25519MLKEM768 explained**: Plain-language explanation of the hybrid group and browser support. https://hackernoon.com/x25519mlkem768-explained-how-the-web-is-preparing-for-quantum-attacks
- **Cloudflare: PQC software support matrix**: Which clients, servers and libraries support post-quantum key exchange. https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-support/
- **Cloudflare: PQC to origin**: How Cloudflare negotiates post-quantum key exchange with origin servers. https://developers.cloudflare.com/ssl/post-quantum-cryptography/pqc-to-origin/
- **Cloudflare: Post-quantum authentication to origins**: ML-DSA for Authenticated Origin Pulls. https://blog.cloudflare.com/post-quantum-authentication-to-origins/
- **NGINX: PQC support**: nginx inherits post-quantum groups from OpenSSL 3.5+. https://blog.nginx.org/blog/pqc-nginx
- **HAProxy: Enabling PQC**: Versions and the `ssl-default-bind-curves` setting. https://cdn.haproxy.com/blog/how-to-enable-post-quantum-cryptography-and-tls-termination-with-haproxy
- **AWS: ALB security policies**: The `PQ` TLS security policies for load balancer listeners. https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html
- **AWS: Migrating to PQC**: AWS service-by-service post-quantum status, including CloudFront. https://aws.amazon.com/security/post-quantum-cryptography/migrating-to-post-quantum-cryptography/
- **AWS builder post: hybrid ML-KEM on AWS endpoints**: KMS, Secrets Manager, ACM, Payment Cryptography and S3 endpoints, and what the SDK must offer. https://builder.aws.com/content/3DejKUc7QSvuXlC13C1rbtoMZNY

## Language runtimes

- **Go crypto/tls defaults.go**: The default key exchange list, including X25519MLKEM768. https://tip.golang.org/src/crypto/tls/defaults.go
- **JEP 527: PQ hybrid key exchange for TLS 1.3**: Java's post-quantum TLS, targeted at JDK 27. https://openjdk.org/jeps/527
- **Trail of Bits: Shipping PQC to Python**: ML-KEM and ML-DSA in `pyca/cryptography`. https://blog.trailofbits.com/2026/06/30/shipping-post-quantum-cryptography-to-python/
- **AWS: Post-quantum TLS in Python**: What OpenSSL version Python needs for hybrid key exchange. https://aws.amazon.com/blogs/security/post-quantum-tls-in-python

## Certificates, PKI and tokens

- **Chrome: Quantum-safe HTTPS with Merkle Tree Certificates**: Why Chrome will not add post-quantum X.509 roots and backs MTCs instead. https://security.googleblog.com/2026/02/cultivating-robust-and-efficient.html?m=1
- **Let's Encrypt: A post-quantum future**: Let's Encrypt's plan and the certificate size problem. https://letsencrypt.org/2026/06/03/pq-certs.html
- **RFC 9964: ML-DSA for JOSE and COSE**: Registers ML-DSA-44/65/87 and the `AKP` key type for JWTs and WebAuthn. https://datatracker.ietf.org/doc/rfc9964/history/
- **Corbado: Are passkeys quantum safe?**: Passkey and WebAuthn post-quantum status by platform. https://www.corbado.com/blog/are-passkeys-quantum-safe

## Code and artifact signing

- **Trail of Bits: Crypto agility in Sigstore**: Algorithm-agile signing and ML-DSA and LMS prototypes. https://blog.trailofbits.com/2026/01/29/building-cryptographic-agility-into-sigstore/
- **AWS: ML-DSA signatures in KMS**: Creating post-quantum signing keys in AWS KMS. https://aws.amazon.com/de/blogs/security/how-to-create-post-quantum-signatures-using-aws-kms-and-ml-dsa/
- **Microsoft: Next-generation Windows code signing**: Windows signing moves to post-quantum in 2027. https://support.microsoft.com/help/5125813

## VPN and mesh

- **Tailscale: PQ key exchange in v1.106**: The ML-KEM-768 step added to the WireGuard handshake. https://tailscale.com/blog/pqc-key-exchange
- **Tailscale docs: Post-quantum cryptography**: What is still classical in Tailscale. https://tailscale.com/docs/concepts/post-quantum-cryptography
- **Tailscale changelog**: Release notes, used to confirm which client version carries the post-quantum handshake. https://tailscale.com/changelog
- **NetBird: Post-quantum key exchange with ML-KEM**: Hybrid X25519 and ML-KEM-1024 feeding the WireGuard pre-shared key. https://netbird.io/knowledge-hub/post-quantum-key-exchange-ml-kem
- **strongSwan 6.0.0 release**: ML-KEM for IKEv2 through RFC 9370. https://strongswan.org/blog/2024/12/03/strongswan-6.0.0-released.html

## Secrets and KMS

- **age v1.3 documentation**: Hybrid post-quantum recipients with `age-keygen -pq`. https://pkg.go.dev/filippo.io/age@v1.3.2
- **RFC 9980 (OpenPGP PQC)**: Composite ML-KEM and ML-DSA for OpenPGP. https://datatracker.ietf.org/doc/draft-ietf-openpgp-pqc-17
- **Google Cloud KMS: quantum-safe signatures**: ML-DSA and SLH-DSA signing and ML-KEM keys in Cloud KMS. https://cloud.google.com/blog/products/identity-security/future-proofing-data-integrity-quantum-safe-digital-signatures-in-cloud-kms
- **HashiCorp: NIST's post-quantum standards, our plans**: Vault's post-quantum roadmap. https://www.hashicorp.com/blog/nist-s-post-quantum-cryptography-standards-our-plans

## Added from the gap review (cited by subagents, used to correct cookbooks)

- **OpenSSH release notes**: Confirms 10.6 (6 Oct 2026) enables the `ssh-mldsa44-ed25519` key type. https://www.openssh.org/releasenotes.html
- **Go: GODEBUG history**: A `go` line below 1.24 in the main module sets `tlsmlkem=0`, even on a newer toolchain. https://go.dev/doc/godebug
- **JDK 25.0.5 release notes (backports monitor)**: JEP 527 hybrid key exchange backported to JDK 25.0.5. https://builds.shipilev.net/backports-monitor/release-notes-25.0.5.html
- **rustls 0.23.48 release**: Post-quantum key exchange no longer depends on the `prefer-post-quantum` feature. https://github.com/rustls/rustls/releases/tag/v/0.23.48
- **Node.js 24.6.0 release**: ML-DSA arrives in `node:crypto`. https://nodejs.org/en/blog/release/v24.6.0
- **AWS: post-quantum readiness, confidentiality**: Service-by-service status, including CloudFront to origin, API Gateway and RDS. https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/
- **Cloudflare Tunnel run parameters**: `cloudflared` prefers post-quantum over QUIC, and `--post-quantum` removes the classical fallback. https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/configure-tunnels/cloudflared-parameters/run-parameters/
- **GnuPG NEWS**: Which GnuPG versions implement RFC 9980, as distinct from LibrePGP Kyber. https://github.com/gpg/gnupg/blob/master/NEWS
- **IETF draft: JOSE HPKE encryption**: Shows no post-quantum JWE algorithm is registered yet. https://datatracker.ietf.org/doc/draft-ietf-jose-hpke-encrypt/
- **cosign issue 5269**: ML-DSA signing and KMS ML-DSA keys are not in released cosign. https://github.com/sigstore/cosign/issues/5269
- **SOPS changelog**: 3.12.0 adds hybrid post-quantum age recipients. https://github.com/getsops/sops/blob/main/CHANGELOG.md
- **Vault Transit API docs**: `ml-dsa`, `slh-dsa` and `hybrid` key types. https://developer.hashicorp.com/vault/api-docs/secret/transit
- **age releases**: 1.4.0 makes `age-keygen` post-quantum by default. https://github.com/FiloSottile/age/releases
- **NIST PQC FAQ**: Grover's algorithm gives little practical advantage against AES, and AES-128 is expected to remain secure for decades. https://csrc.nist.gov/projects/post-quantum-cryptography/faqs
- **gRPC 1.83.0 release**: `X25519MLKEM768` becomes the default in gRPC's bundled BoringSSL. https://github.com/grpc/grpc/releases/tag/v1.83.0
- **PostgreSQL connection settings**: `ssl_groups` controls the key exchange groups the server offers. https://www.postgresql.org/docs/current/runtime-config-connection.html
- **Kubernetes: post-quantum cryptography in Kubernetes**: Which Kubernetes versions negotiate hybrid key exchange. https://kubernetes.io/blog/2025/07/18/pqc-in-k8s/
- **Azure Front Door TLS key exchange policy**: The policy that includes `X25519MLKEM768`. https://learn.microsoft.com/en-us/azure/frontdoor/tls-key-exchange-policy
- **Microsoft: Windows TLS 1.3 and post-quantum crypto FAQ**: Schannel hybrid key exchange ships disabled and how to enable it. https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/windows-tls-1-3-and-post-quantum-crypto-faq/4556389
- **Red Hat: post-quantum cryptography in RHEL**: Crypto-policies defaults by RHEL version. https://access.redhat.com/security/pqc/rhel

## Added with the new cookbooks (8 Dec 2026)

### curl, Git over HTTPS, OS defaults
- **curl: CURLOPT_SSL_EC_CURVES**: Which curl TLS backends honor a curve list. https://curl.se/libcurl/c/CURLOPT_SSL_EC_CURVES.html
- **GitHub changelog: SSH security improvements**: GitHub's SSH post-quantum key exchange. https://blog.github.com/changelog/2026-09-22-security-improvements-for-ssh/
- **Debian trixie git package**: Shows Debian's git links the GnuTLS build of libcurl. https://packages.debian.org/trixie/git
- **cargo issue 17864**: cargo's HTTPS transport inherits the system libcurl. https://github.com/rust-lang/cargo/issues/17864
- **Apple: quantum-secure TLS in Apple platforms**: URLSession and Network.framework hybrid by default from OS 26. https://support.apple.com/en-us/122756
- **Amazon Linux 2023 crypto-policies PQ**: Opt-in hybrid key exchange on AL2023. https://docs.aws.amazon.com/linux/al2023/ug/crypto-policies-pq.html
- **Microsoft: Kestrel and Schannel GA with TLS 1.3 post-quantum**: Schannel hybrid GA and the enable command. https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/asp-net-kestrel-and-schannel-ga-with-tls-1-3-post-quantum-cryptography/4536649
- **What's new in .NET 10 libraries**: TLS 1.3 on macOS through Network.framework. https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-10/libraries
- **Firefox policy PostQuantumKeyAgreementEnabled**: The enterprise policy that turns hybrid off. https://firefox-admin-docs.mozilla.org/reference/policies/postquantumkeyagreementenabled/

### AI agents
- **Bun PR 49377**: Bun makes X25519MLKEM768 the default from 1.4.1. https://github.com/oven-sh/bun/pull/49377
- **MCP specification: authorization**: MCP requires HTTPS and names no algorithms. https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization
- **Ollama FAQ**: Ollama serves plain HTTP and points to a proxy for TLS. https://docs.ollama.com/faq
- **Claude Code authentication**: OAuth login and apiKeyHelper instead of long-lived keys. https://code.claude.com/docs/en/authentication
- **OpenSSF model-transparency issue 595**: The open request for ML-DSA model signing. https://github.com/sigstore/model-transparency/issues/595

### Servers, gRPC, VPN
- **Apache mod_ssl documentation**: SSLOpenSSLConfCmd and group settings. https://httpd.apache.org/docs/2.4/mod/mod_ssl.html
- **gRPC PR 42560**: Makes X25519MLKEM768 the default in gRPC 1.83.0. https://github.com/grpc/grpc/pull/42560
- **OpenVPN: the AI threat to encryption**: OpenVPN's post-quantum plan and releases. https://blog.openvpn.net/ai-threat-to-encryption-post-quantum
- **OpenVPN Access Server post-quantum tutorial**: Versions and the key agreement log line. https://openvpn.net/as-docs/v3/tutorials/tutorial--post-quantum-cryptography/

### Databases
- **Amazon RDS PostgreSQL SSL**: The `ssl_groups` parameter and its default. https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/PostgreSQL.Concepts.General.SSL.html
- **RDS Proxy: how it works**: RDS Proxy has no post-quantum option. https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.howitworks.html
- **MySQL 26.7: post-quantum cryptography in SSL**: MySQL's first hybrid-capable release. https://dev.mysql.com/doc/refman/26.7/en/post-quantum-crytpography-ssl.html
- **Redis TLS documentation**: Redis follows the linked OpenSSL and adds `tls-groups`. https://redis.io/docs/latest/operate/oss_and_stack/management/security/encryption/
- **docker-library/mongo**: Base images that decide MongoDB's OpenSSL. https://github.com/docker-library/mongo
- **RabbitMQ 4.4 release**: OTP 29 and hybrid by default. https://www.rabbitmq.com/blog/2026/10/20/rabbitmq-4.4-release
- **nats-server ciphersuites.go**: The curve list nats-server pins. https://github.com/nats-io/nats-server/blob/main/server/ciphersuites.go
- **Supabase: post-quantum cryptography and your project**: Which Supabase endpoints are hybrid. https://supabase.com/blog/post-quantum-cryptography-and-your-supabase-project

### Kubernetes and containers
- **AKS issue 6087**: AKS node switch date. https://github.com/Azure/AKS/issues/6087
- **Docker and the move to post-quantum cryptography**: Docker's post-quantum status. https://www.docker.com/blog/docker-and-the-move-to-post-quantum-cryptography/
- **Envoy v1.40.0 release**: Adds X25519MLKEM768 to default curves. https://github.com/envoyproxy/envoy/releases/tag/v1.40.0
- **Istio 1.27 change notes**: `COMPLIANCE_POLICY=pqc`. https://istio.io/latest/news/releases/1.27.x/announcing-1.27/change-notes/
- **NGINX Ingress Controller post-quantum TLS**: OpenSSL 3.5 in the F5 controller and Gateway Fabric. https://blog.nginx.org/blog/post-quantum-tls-in-nginx-ingress-controller
- **Announcing Linkerd 2.19**: ML-KEM-768 default between meshed pods. https://linkerd.io/2025/10/31/announcing-linkerd-2.19/
- **Cilium WireGuard encryption**: X25519 with no pre-shared key option. https://docs.cilium.io/en/stable/security/network/encryption-wireguard/
- **Kubernetes 1.38 changelog**: ML-DSA gates for tokens and CSRs. https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.38.md
- **cert-manager issue 8929**: ML-DSA private keys behind a feature gate. https://github.com/cert-manager/cert-manager/issues/8929

### Azure
- **az afd custom-domain**: The CLI command that sets the TLS group policy. https://learn.microsoft.com/en-us/cli/azure/afd/custom-domain
- **App Service post-quantum TLS**: Hybrid rollout for App Service and Functions. https://azure.github.io/AppService/2026/11/09/post-quantum-tls-app-service-azure-functions.html
- **Azure VPN Gateway compliance crypto**: Classical IKE groups only. https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-compliance-crypto

### Hosting platforms and CDNs
- **Vercel's response to the NSA guidance**: Hybrid on by default since 7 November 2025. https://vercel.com/blog/vercels-response-to-the-nsa-guidance-on-post-quantum-cryptography
- **Netlify post-quantum posture**: Hybrid on by default. https://www.netlify.com/blog/netlify-post-quantum-posture/
- **Heroku changelog 3976**: Hybrid on by default from 4 December 2026. https://devcenter.heroku.com/changelog-items/3976
- **Fly.io community: X25519MLKEM768 on fly-proxy**: Fly.io's rollout status. https://community.fly.io/t/post-quantum-tls-x25519mlkem768-on-fly-proxy/29240
- **Fastly: post-quantum key exchange to origins**: The `ssl_enable_pq_kex` origin setting. https://www.fastly.com/blog/post-quantum-key-exchange-origins
- **Akamai: PQC to Origin**: Origin hop behavior, off by default. https://techdocs.akamai.com/property-mgr/docs/pqc-origin
- **Akamai: PQC client to edge**: Visitor hop, on by default. https://techdocs.akamai.com/property-mgr/reference/ga-pqc-client-to-edge

## Added with the per-service cookbooks (8 Dec 2026)

### Git hosting

- https://github.com/actions/runner-images
- https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2604-Readme.md
- https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md
- https://docs.github.com/en/actions/concepts/security/openid-connect
- https://token.actions.githubusercontent.com/.well-known/jwks
- https://docs.github.com/en/authentication/connecting-to-github-with-ssh/checking-for-existing-ssh-keys
- https://docs.github.com/enterprise-server/admin/all-releases
- https://github.com/sigstore/architecture-docs/blob/main/algorithm-registry.md
- https://www.openssh.com/releasenotes.html
- https://docs.gitlab.com/administration/operations/gitlab_sshd/
- https://gitlab.com/gitlab-org/omnibus-gitlab/-/blob/master/gitlab-ci-config/variables.yml
- https://gitlab.com/gitlab-org/omnibus-gitlab/-/merge_requests/9062
- https://support.gitlab.com/hc/en-us/articles/23586531345820-Troubleshooting-Post-Quantum-SSH-Key-Exchange-Warning-When-Connecting-to-GitLab
- https://support.gitlab.com/hc/en-us/articles/27724575695388-OpenIDConnect-SSL-Error-with-Keycloak-After-Upgrade-to-GitLab-18-11
- https://docs.gitlab.com/ci/runners/hosted_runners/linux/
- https://docs.gitlab.com/user/ssh/
- https://gitlab.com/oauth/discovery/keys
- https://packages.debian.org/trixie/openssh-client
- https://jira.atlassian.com/browse/BSERV-20202
- https://support.atlassian.com/bitbucket-cloud/docs/use-docker-images-as-build-environments/
- https://hub.docker.com/r/atlassian/default-image
- https://support.atlassian.com/bitbucket-cloud/docs/configure-ssh-and-two-step-verification/
- https://api.bitbucket.org/2.0/workspaces/atlassian/pipelines-config/identity/oidc/.well-known/openid-configuration

### Runtimes and languages

- https://github.com/oven-sh/bun/releases/tag/bun-v1.4.1
- https://github.com/oven-sh/bun/blob/bun-v1.4.1/scripts/build/deps/boringssl.ts
- https://github.com/oven-sh/bun/pull/40862
- https://github.com/google/boringssl/commit/e748facba
- https://github.com/oven-sh/bun/blob/main/test/js/node/tls/node-tls-connect.test.ts
- https://github.com/oven-sh/bun/issues/49346
- https://bun.com/1.4
- https://hub.docker.com/r/oven/bun/tags
- https://github.com/denoland/deno/blob/v2.9.8/Cargo.toml
- https://github.com/denoland/deno/pull/37278
- https://github.com/rustls/rustls/blob/v/0.23.40/rustls/src/crypto/aws_lc_rs/mod.rs
- https://github.com/denoland/deno/releases
- https://docs.deno.com/runtime/reference/env_variables/
- https://docs.deno.com/runtime/reference/cli/run/
- https://hub.docker.com/r/denoland/deno/tags
- https://learn.microsoft.com/en-us/dotnet/standard/security/cross-platform-cryptography
- https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-11/libraries
- https://devblogs.microsoft.com/dotnet/post-quantum-cryptography-in-dotnet/
- https://github.com/dotnet/runtime/blob/main/src/native/libs/System.Security.Cryptography.Native/pal_ssl.c
- https://github.com/dotnet/runtime/issues/138774
- https://github.com/dotnet/dotnet-docker/blob/main/README.runtime.md
- https://packages.ubuntu.com/resolute/openssl
- https://github.com/microsoft/azurelinux/blob/3.0/SPECS/openssl/openssl.spec
- https://learn.microsoft.com/en-us/azure/azure-linux/whats-new-azure-linux-4
- https://dotnetcli.blob.core.windows.net/dotnet/release-metadata/releases-index.json
- https://learn.microsoft.com/en-us/powershell/scripting/install/powershell-support-lifecycle
- https://learn.microsoft.com/en-us/nuget/reference/signed-packages-reference
- https://openssl-library.org/news/openssl-3.5-notes/
- https://github.com/openssl/openssl/blob/openssl-3.5/doc/man3/SSL_CTX_set1_curves.pod
- https://github.com/openssl/openssl/issues/27834
- https://github.com/google/boringssl/commit/e748facbaa5ef6e53aa51c68328e2b2245325e72
- https://github.com/google/boringssl/releases/tag/0.20260713.0
- https://github.com/aws/aws-lc/releases/tag/v1.68.0
- https://github.com/libressl/portable/blob/master/ChangeLog
- https://www.wolfssl.com/documentation/manuals/wolfssl/appendix09.html
- https://github.com/wolfSSL/wolfssl/blob/master/ChangeLog.md
- https://source.firefox.dev/docs/security/nss/releases/nss_3_118.html
- https://github.com/aws/s2n-tls/releases/tag/v1.6.0
- https://github.com/aws/s2n-tls/blob/main/docs/usage-guide/topics/ch06-security-policies.md
- https://gitlab.com/gnutls/gnutls/-/blob/master/NEWS
- https://gitlab.com/gnutls/gnutls/-/blob/master/lib/priority.c
- https://github.com/Mbed-TLS/mbedtls/blob/development/ChangeLog
- https://github.com/Mbed-TLS/TF-PSA-Crypto/blob/development/ChangeLog
- https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/protocols/esp_tls.html
- https://github.com/open-quantum-safe/oqs-provider
- https://github.com/microsoft/vcpkg/blob/master/ports/openssl/vcpkg.json
- https://support.apple.com/guide/security/quantum-secure-cryptography-apple-devices-secc7c82e533/web
- https://developer.apple.com/videos/play/wwdc2025/314/
- https://developer.apple.com/documentation/cryptokit/mlkem768
- https://developer.apple.com/documentation/cryptokit/xwingmlkem768x25519
- https://developer.apple.com/documentation/cryptokit/secureenclave/mldsa65
- https://github.com/apple/swift-nio-ssl/releases/tag/2.37.1
- https://github.com/apple/swift-nio-ssl/pull/582
- https://github.com/swift-server/async-http-client/blob/main/Sources/AsyncHTTPClient/HTTPClient.swift
- https://github.com/swiftlang/swift-corelibs-foundation
- https://github.com/swiftlang/swift-docker/blob/main/swift-ci/sdks/static-linux/scripts/fetch-source.sh
- https://github.com/php/php-src/blob/master/ext/openssl/openssl.c
- https://github.com/php/php-src/blob/PHP-8.4/ext/openssl/xp_ssl.c
- https://github.com/php/php-src/blob/master/ext/openssl/openssl.stub.php
- https://github.com/php/php-src/blob/PHP-8.2/ext/curl/curl.stub.php
- https://github.com/docker-library/official-images/blob/master/library/php
- https://github.com/docker-library/php
- https://sources.debian.org/src/openssl/
- https://pkgs.alpinelinux.org/packages?name=openssl&branch=v3.24
- https://github.com/guzzle/guzzle/blob/master/src/Handler/CurlFactory.php
- https://github.com/symfony/symfony/blob/7.4/src/Symfony/Component/HttpClient/CurlHttpClient.php
- https://github.com/laravel/framework/blob/12.x/src/Illuminate/Http/Client/PendingRequest.php
- https://github.com/php/frankenphp
- https://github.com/ruby/openssl/blob/master/History.md
- https://github.com/ruby/openssl/blob/master/lib/openssl/ssl.rb
- https://github.com/ruby/ruby/blob/v4.0.0/NEWS.md
- https://github.com/ruby/net-http/blob/master/lib/net/http.rb
- https://github.com/puma/puma/blob/master/ext/puma_http11/mini_ssl.c
- https://github.com/rbenv/ruby-build/blob/master/bin/ruby-build
- https://github.com/rbenv/ruby-build#custom-build-configuration
- https://github.com/asdf-vm/asdf-ruby
- https://github.com/docker-library/official-images/blob/master/library/ruby
- https://github.com/rails/rails/blob/main/railties/lib/rails/generators/rails/app/templates/Dockerfile.tt
- https://github.com/basecamp/thruster
- https://www.erlang.org/patches/OTP-29.0
- https://www.erlang.org/patches/OTP-28.3
- https://www.erlang.org/patches/OTP-28.1
- https://www.erlang.org/doc/apps/ssl/notes.html
- https://www.erlang.org/doc/apps/ssl/ssl_hardening.html
- https://www.erlang.org/doc/apps/ssl/ssl.html
- https://github.com/erlang/otp/blob/OTP-29.1.3/lib/ssl/src/tls_v1.erl
- https://github.com/erlang/otp/blob/OTP-28.5.0.9/lib/ssl/src/tls_v1.erl
- https://github.com/erlang/otp/blob/OTP-29.1.3/lib/ssl/src/tls_handshake_1_3.erl
- https://github.com/erlang/otp/blob/OTP-29.1.3/lib/crypto/c_src/openssl_config.h
- https://github.com/docker-library/official-images/blob/master/library/erlang
- https://github.com/docker-library/official-images/blob/master/library/elixir
- https://hub.docker.com/r/hexpm/elixir/tags
- https://github.com/phoenixframework/phoenix/blob/main/priv/templates/phx.gen.release/Dockerfile.eex
- https://github.com/elixir-plug/plug/blob/main/lib/plug/ssl.ex
- https://github.com/elixir-mint/mint/blob/main/lib/mint/core/transport/ssl.ex
- https://github.com/benoitc/hackney/blob/master/src/hackney_ssl.erl
- https://github.com/mtrudel/thousand_island/blob/main/lib/thousand_island/transports/ssl.ex
- https://packages.debian.org/trixie/erlang-base
- https://packages.ubuntu.com/noble/erlang-base
- https://github.com/Homebrew/homebrew-core/blob/main/Formula/e/erlang.rb

### Google Cloud

- https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls
- https://docs.cloud.google.com/load-balancing/docs/ssl-policies-concepts
- https://docs.cloud.google.com/load-balancing/docs/use-ssl-policies
- https://docs.cloud.google.com/load-balancing/docs/release-notes
- https://docs.cloud.google.com/sdk/gcloud/reference/compute/ssl-policies/update
- https://github.com/hashicorp/terraform-provider-google/blob/main/website/docs/r/compute_ssl_policy.html.markdown
- https://cloud.google.com/blog/products/identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap
- https://github.com/GoogleCloudPlatform/cloud-sql-proxy/pull/2713

### SaaS APIs

- https://stripe.com/blog/pqc
- https://docs.stripe.com/webhooks
- https://docs.stripe.com/security
- https://developer.paypal.com/api/rest/webhooks/rest/
- https://developer.paypal.com/api/rest/
- https://apitracker.io/post-quantum
- https://developer.squareup.com/docs/webhooks/step3validate
- https://docs.adyen.com/development-resources/webhooks/secure-webhooks/verify-hmac-signatures
- https://docs.adyen.com/development-resources/live-endpoints
- https://www.twilio.com/docs/usage/webhooks/webhooks-security
- https://www.twilio.com/docs/global-infrastructure/edge-locations
- https://docs.slack.dev/authentication/verifying-requests-from-slack
- https://docs.slack.dev/apis/web-api/
- https://docs.discord.com/developers/interactions/overview
- https://www.backblaze.com/docs/cloud-storage-event-notifications-reference-guide
- https://www.backblaze.com/docs/cloud-storage-s3-compatible-api
- https://rclone.org/crypt/
- https://www.mongodb.com/docs/atlas/tutorial/webhook-integration/
- https://www.mongodb.com/docs/manual/core/csfle/
- https://www.mongodb.com/docs/atlas/setup-cluster-security/
- https://support.algolia.com/hc/en-us/articles/4406975260945-Is-my-data-encrypted-and-secured
- https://www.algolia.com/doc/libraries/sdk/methods/search/generate-secured-api-key
- https://docs.datadoghq.com/agent/configuration/network/
- https://github.com/DataDog/datadog-agent/releases/tag/7.80.0
- https://go.dev/doc/go1.24
- https://docs.sentry.io/organization/integrations/integration-platform/webhooks/
- https://docs.sentry.io/concepts/key-terms/dsn-explainer/
- https://docs.newrelic.com/docs/new-relic-solutions/get-started/networks/
- https://docs.newrelic.com/docs/apm/agents/python-agent/configuration/python-agent-configuration/
- https://github.com/newrelic/k8s-agents-operator/issues/714
- https://grafana.com/docs/grafana/latest/alerting/configure-notifications/manage-contact-points/integrations/webhook-notifier/
- https://grafana.com/docs/grafana-cloud/send-data/otlp/send-data-otlp/
- https://posthog.com/docs/advanced/proxy
- https://posthog.com/docs/libraries/js

### Identity providers

- https://auth0.com/docs/get-started/applications/signing-algorithms
- https://www.okta.com/blog/product-innovation/quantum-computing-identity-security-risks/
- https://datatracker.ietf.org/doc/rfc9964/
- https://developer.okta.com/docs/concepts/key-rotation/
- https://www.microsoft.com/en-us/security/blog/2025/08/20/quantum-safe-security-progress-towards-next-generation-cryptography/
- https://learn.microsoft.com/en-us/entra/external-id/customers/how-to-custom-url-domain
- https://learn.microsoft.com/en-us/azure/active-directory-b2c/custom-domain
- https://blog.google/innovation-and-ai/technology/safety-security/cryptography-migration-timeline/
- https://accounts.google.com/.well-known/openid-configuration
- https://firebase.google.com/docs/auth/admin/verify-id-tokens
- https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-add-custom-domain.html
- https://docs.aws.amazon.com/cognito/latest/developerguide/amazon-cognito-user-pools-using-tokens-verifying-a-jwt.html
- https://clerk.com/changelog/2026-12-04-rsa-3072-signing-keys
- https://workos.com/blog/workos-and-the-move-to-post-quantum-cryptography
- https://workos.com/docs/reference/authkit/session-tokens
- https://workos.com/blog/developers-guide-jwks
- https://github.com/keycloak/keycloak/issues/43690
- https://github.com/keycloak/keycloak/issues/43691
- https://github.com/keycloak/keycloak/issues/50084
- https://www.keycloak.org/server/supported-configurations
- https://phasetwo.io/blog/keycloak-post-quantum-nsa-advisory/
- https://github.com/please-openit/post-quantum-keycloak
- https://supabase.com/docs/guides/auth/signing-keys

### Corrections to existing cookbooks

- https://docs.cloud.google.com/kms/docs/release-notes

### Mobile, desktop, browsers

- https://github.com/google/conscrypt/releases/tag/2.7.0
- https://github.com/google/conscrypt/blob/master/platform/src/main/java/org/conscrypt/Platform.java
- https://source.android.com/docs/core/ota/modular-system
- https://developer.android.com/privacy-and-security/security-config
- https://developer.android.com/about/versions/17/features
- https://developer.android.com/reference/javax/net/ssl/SSLParameters
- https://github.com/square/okhttp/issues/9497
- https://chromium.googlesource.com/chromium/src/+/refs/heads/main/net/ssl/ssl_config_service.cc
- https://github.com/immich-app/immich/issues/33889
- https://github.com/nextcloud/android/issues/18211
- https://boringssl.googlesource.com/boringssl/+/e748facbaa5ef6e53aa51c68328e2b2245325e72
- https://github.com/dart-lang/sdk/blob/3.13.7/DEPS
- https://github.com/dart-lang/sdk/issues/63670
- https://storage.googleapis.com/flutter_infra_release/releases/releases_macos.json
- https://github.com/facebook/react-native/tree/main/packages/react-native/ReactAndroid/src/main/java/com/facebook/react/modules/network
- https://github.com/expo/expo/tree/main/packages/expo/ios/Expo/Fetch
- https://releases.electronjs.org/releases.json
- https://www.electronjs.org/docs/latest/api/environment-variables
- https://www.electronjs.org/docs/latest/api/session
- https://chromium.googlesource.com/chromium/src/+/refs/tags/152.0.7977.54/DEPS
- https://chromium.googlesource.com/chromium/src/+/refs/tags/150.0.7871.46/services/network/public/mojom/ssl_config.mojom
- https://v2.tauri.app/reference/webview-versions/
- https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/updater/src/updater.rs
- https://github.com/tauri-apps/plugins-workspace/blob/v2/plugins/http/Cargo.toml
- https://github.com/seanmonstar/reqwest/blob/v0.12.24/src/async_impl/client.rs
- https://chromium.googlesource.com/chromium/src/+/refs/heads/main/components/policy/resources/templates/policy_definitions/Miscellaneous/PostQuantumKeyAgreementEnabled.yaml
- https://chromium.googlesource.com/chromium/src/+/refs/heads/main/components/policy/resources/templates/policy_definitions/CryptographyCompliance/PreferSlowKexAlgorithms.yaml
- https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/postquantumkeyagreementenabled

### Hosting and CDNs

- https://vercel.com/changelog/post-quantum-crypto
- https://vercel.com/docs/cdn-security/encryption
- https://vercel.com/docs/functions/runtimes/node-js/node-js-versions
- https://registry.terraform.io/providers/vercel/vercel/latest/docs/resources/project
- https://github.com/vercel/terraform-provider-vercel/issues/658
- https://docs.netlify.com/build/functions/configuration/
- https://cli.netlify.com/commands/env/
- https://github.com/aws/aws-lambda-roadmap/issues/161
- https://registry.terraform.io/providers/netlify/netlify
- https://devcenter.heroku.com/articles/http-routing
- https://devcenter.heroku.com/articles/routing-in-private-spaces
- https://devcenter.heroku.com/articles/stack-packages
- https://registry.terraform.io/providers/heroku/heroku/latest/docs/resources/app_feature
- https://docs.fly.io/networking/services
- https://docs.fly.io/networking/private-networking
- https://community.fly.io/t/post-quantum-tls-x25519mlkem768-on-the-fly-edge-machines-api-and-tigris/29254
- https://render.com/docs/node-version
- https://render.com/docs/custom-domains
- https://render.com/docs/tls
- https://render.com/docs/terraform-provider
- https://registry.terraform.io/providers/render-oss/render/latest/docs/data-sources/web_service
- https://render.com/changelog
- https://railway.com/changelog/2024-09-06-edge-improvements
- https://docs.railway.com/networking/private-networking/how-it-works
- https://station.railway.com/questions/data-protection-specifics-for-postgres-v-438d6699
- https://bex.co/blog/2026/09/11/railway-private-databases-connection-string-migration
- https://supabase.com/docs/guides/platform/ssl-enforcement
- https://supabase.com/docs/reference/cli/supabase-ssl-enforcement-update
- https://github.com/supabase/edge-runtime/issues/791
- https://supabase.com/docs/guides/deployment/terraform/reference
- https://www.fastly.com/blog/future-proofing-tls-encryption-against-quantum-threats
- https://www.fastly.com/documentation/guides/concepts/routing-traffic-to-fastly/
- https://www.fastly.com/documentation/guides/getting-started/hosts/working-with-hosts/
- https://www.fastly.com/documentation/reference/changes/2026/12/cli-v17.3.0/
- https://www.fastly.com/documentation/reference/cli/service/version/activate/
- https://www.fastly.com/documentation/reference/changes/2026/12/terraform-provider-fastly-10.5.0/
- https://github.com/open-contracting/deploy/issues/702
- https://techdocs.akamai.com/property-mgr/reference/ga-pqc-origin
- https://techdocs.akamai.com/terraform/docs/pqc-origin
- https://techdocs.akamai.com/terraform/docs/cps-rc-dv-enrollment
- https://www.akamai.com/blog/security/2026/dec/post-quantum-cryptography-move-calmly-with-urgency

### Mail and DNS

- https://cloud.google.com/blog/products/identity-security/moving-to-post-quantum-cryptography-how-enterprises-can-prepare-now
- https://knowledge.workspace.google.com/admin/security/set-up-dkim
- https://support.google.com/a/answer/2956491
- https://docs.cloud.google.com/pubsub/docs/authenticate-push-subscriptions
- https://arxiv.org/abs/2612.10319
- https://arxiv.org/abs/2610.36145
- https://www.microsoft.com/en-us/security/blog/2026/06/30/microsoft-advances-quantum-safe-security-as-the-risk-timeline-shifts/
- https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dkim-configure
- https://learn.microsoft.com/en-us/graph/change-notifications-with-resource-data
- https://techcommunity.microsoft.com/blog/exchange/updated-exchange-online-smtp-auth-basic-authentication-deprecation-timeline/4489835
- https://learn.microsoft.com/en-us/exchange/security-and-compliance/how-dane-secures-email
- https://aws.amazon.com/security/post-quantum-cryptography/
- https://docs.aws.amazon.com/ses/latest/dg/smtp-credentials.html
- https://docs.aws.amazon.com/ses/latest/dg/send-email-authentication-dkim.html
- https://docs.aws.amazon.com/ses/latest/dg/send-email-authentication-dkim-bring-your-own.html
- https://docs.aws.amazon.com/ses/latest/APIReference-V2/API_DkimSigningAttributes.html
- https://docs.aws.amazon.com/ses/latest/APIReference-V2/API_DeliveryOptions.html
- https://docs.aws.amazon.com/ses/latest/dg/receiving-email-mx-record.html
- https://docs.aws.amazon.com/sns/latest/dg/sns-verify-signature-of-message.html
- https://www.twilio.com/docs/sendgrid/for-developers/sending-email/integrating-with-the-smtp-api
- https://www.twilio.com/docs/sendgrid/api-reference/mail-send
- https://www.twilio.com/docs/sendgrid/for-developers/tracking-events/getting-started-event-webhook-security-features
- https://www.twilio.com/docs/sendgrid/for-developers/parsing-email/securing-your-parse-webhooks
- https://www.twilio.com/docs/sendgrid/ui/account-and-settings/migrating-to-2048-bit-domainkeys-identified-mail-dkim
- https://www.twilio.com/docs/sendgrid/for-developers/sending-email/enforced-tls
- https://support.sendgrid.com/hc/en-us/articles/35912462688795-How-to-Add-EU-IP-s-to-Twilio-SendGrid-Accounts
- https://postmarkapp.com/developer/user-guide/send-email-with-smtp
- https://postmarkapp.com/developer/user-guide/inbound/configure-an-inbound-server
- https://postmarkapp.com/support/article/1091-how-do-i-set-up-dkim-for-postmark
- https://postmarkapp.com/guides/dkim
- https://postmarkapp.com/developer/api/domains-api
- https://postmarkapp.com/developer/webhooks/webhooks-overview
- https://www.mail-archive.com/mailop@mailop.org/msg27028.html
- https://resend.com/blog/resend-and-post-quantum-cryptography-for-email
- https://resend.com/docs/knowledge-base/do-i-need-2048-dkim
- https://resend.com/docs/send-with-smtp
- https://resend.com/docs/dashboard/webhooks/verify-webhooks-requests
- https://resend.com/docs/dashboard/receiving/introduction
- https://resend.com/docs/knowledge-base/cloudflare
- https://documentation.mailgun.com/docs/mailgun/user-manual/sending-messages/send-smtp
- https://documentation.mailgun.com/docs/mailgun/user-manual/domains/dkim_security
- https://documentation.mailgun.com/docs/mailgun/api-reference/send/mailgun/domain-keys/post-v1-dkim-keys
- https://documentation.mailgun.com/docs/mailgun/user-manual/webhooks/securing-webhooks
- https://documentation.mailgun.com/docs/mailgun/user-manual/receive-forward-store/receive-http
- https://www.mailgun.com/security/
- https://github.com/vdukhovni/postfix/blob/postfix-3.11/postfix/src/global/mail_params.h
- https://github.com/vdukhovni/postfix/blob/postfix-3.10/postfix/src/global/mail_params.h
- https://github.com/vdukhovni/postfix/blob/postfix-3.11/postfix/RELEASE_NOTES
- https://github.com/vdukhovni/postfix/blob/master/postfix/proto/postconf.proto
- https://www.postfix.org/announcements/postfix-3.11.0.html
- https://sources.debian.org/src/postfix/
- https://launchpad.net/ubuntu/+source/postfix
- https://github.com/Exim/exim/blob/master/src/src/tls-openssl.c
- https://github.com/Exim/exim/blob/master/doc/doc-docbook/spec.xfpt
- https://github.com/Exim/exim/blob/master/doc/doc-txt/NewStuff
- https://sources.debian.org/src/exim4/
- https://man.openbsd.org/smtpd.conf.5
- https://man.openbsd.org/tls_config_set_protocols.3
- https://www.openbsd.org/80.html
- https://github.com/OpenSMTPD/OpenSMTPD/blob/master/openbsd-compat/libtls/tls_config.c
- https://github.com/OpenSMTPD/OpenSMTPD/blob/master/openbsd-compat/libtls/tls_internal.h
- https://github.com/OpenSMTPD/OpenSMTPD/blob/master/CHANGES.md
- https://datatracker.ietf.org/doc/draft-ietf-dkim-dkim2-dns/
- https://datatracker.ietf.org/doc/draft-ietf-dkim-dkim2-spec/
- https://datatracker.ietf.org/doc/draft-buck-dkim-pq-dkim1/
- https://www.rfc-editor.org/rfc/rfc8301
- https://www.rfc-editor.org/rfc/rfc8463
- https://www.rfc-editor.org/rfc/rfc8461
- https://www.rfc-editor.org/rfc/rfc7672
- https://www.rfc-editor.org/rfc/rfc9936
- https://www.rfc-editor.org/rfc/rfc9882
- https://cabforum.org/2025/07/02/ballot-smc-013/
- https://www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.xhtml
- https://datatracker.ietf.org/doc/draft-westerbaan-dnssec-mldsa/
- https://blog.cloudflare.com/post-quantum-dnssec-1111/
- https://downloads.isc.org/isc/bind9/9.21.28/doc/arm/html/notes.html
- https://gitlab.isc.org/isc-projects/bind9/-/merge_requests/12769
- https://blog.powerdns.com/preparing-for-post-quantum-dnssec-with-powerdns
- https://doc.powerdns.com/recursor/changelog/5.5.html
- https://doc.powerdns.com/authoritative/changelog/5.2.html
- https://github.com/NLnetLabs/unbound/blob/master/doc/Changelog
- https://docs.cloud.google.com/dns/docs/dnssec-advanced
- https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-configuring-dnssec-cmk-requirements.html
- https://developers.cloudflare.com/dns/dnssec/

### Hardware keys and HSMs

- https://www.yubico.com/pqc-beta-program/
- https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-firmware-5.7.html
- https://support.yubico.com/s/article/YubiKey-firmware-is-not-upgradable
- https://github.com/Nitrokey/nitrokey-3-firmware/issues/556
- https://trustedcomputinggroup.org/wp-content/uploads/Trusted-Platform-Module-2.0-Library-Part-0-Introduction_Version-185_pub.pdf
- https://github.com/tpm2-software/tpm2-tss/blob/master/include/tss2/tss2_tpm2_types.h
- https://developer.apple.com/documentation/cryptokit/secureenclave
- https://thalesdocs.com/gphsm/luna/7/docs/network/Content/CRN/Luna/firmware/7-9-0.htm
- https://www.thalesdocs.com/gphsm/luna/7/docs/pci/Content/CRN/Luna/firmware/7-9-1.htm
- https://nshielddocs.entrust.com/release-notes/nshield-security-world-v13-9-0-release-notes.html
- https://nshielddocs.entrust.com/release-notes/nshield-security-world-v13-9-3-release-notes.html
- https://utimaco.com/data-protection/gp-hsm/application-package/quantum-protect
- https://docs.aws.amazon.com/cloudhsm/latest/userguide/client-version-previous.html
- https://docs.aws.amazon.com/cloudhsm/latest/userguide/cloudhsm_cli-key-generate-asymmetric-pair-mldsa.html
- https://learn.microsoft.com/en-us/azure/key-vault/managed-hsm/about-keys
- https://docs.cloud.google.com/kms/docs/algorithms
- https://github.com/OpenSC/OpenSC/blob/master/NEWS

### More corrections to existing cookbooks

- https://learn.microsoft.com/en-us/azure/key-vault/keys/about-keys

### Databases, caches, queues

- https://www.postgresql.org/docs/18/runtime-config-connection.html
- https://github.com/postgres/postgres/blob/master/src/backend/libpq/be-secure-openssl.c
- https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.Security.html
- https://github.com/GoogleCloudPlatform/cloud-sql-proxy#post-quantum-cryptography-pqc
- https://github.com/neondatabase/neon/blob/main/proxy/src/tls/server_config.rs
- https://github.com/psycopg/psycopg/blob/master/.github/workflows/packages-bin.yml
- https://github.com/psycopg/psycopg2/blob/master/.github/workflows/packages.yml
- https://github.com/launchbadge/sqlx/blob/main/Cargo.toml
- https://github.com/pgbouncer/pgbouncer/blob/master/doc/config.md
- https://dev.mysql.com/doc/relnotes/mysql/26.7/en/news-26-7-0.html
- https://dev.mysql.com/doc/refman/9.7/en/encrypted-connections.html
- https://github.com/mysql/mysql-server/blob/9.7/include/dh_ecdh_config.h
- https://github.com/MariaDB/server/blob/main/vio/viosslfactories.c
- https://github.com/MariaDB/mariadb-docker/blob/master/versions.json
- https://mariadb.com/docs/server/security/encryption/tls-and-cryptography-libraries-used-by-mariadb
- https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/MySQL.Concepts.SSLSupport.html
- https://redis.io/docs/latest/develop/whats-new/8-12/
- https://github.com/redis/redis/blob/8.0/src/tls.c
- https://github.com/redis/docker-library-redis/blob/release/8.4/debian/Dockerfile
- https://github.com/valkey-io/valkey/blob/unstable/src/tls.c
- https://github.com/valkey-io/valkey/issues/4501
- https://github.com/valkey-io/valkey-container/blob/mainline/9.0/debian/Dockerfile
- https://packages.debian.org/trixie/openssl
- https://render.com/docs/key-value
- https://www.mongodb.com/docs/manual/core/security-transport-encryption/
- https://github.com/mongodb/mongo/blob/master/src/mongo/util/net/ssl_manager_openssl.cpp
- https://github.com/docker-library/mongo/blob/master/9.0/Dockerfile
- https://github.com/docker-library/mongo/blob/master/8.0/Dockerfile
- https://docs.aws.amazon.com/documentdb/latest/devguide/security.encryption.ssl.html
- https://github.com/mongodb-js/mongosh/blob/v2.14.3/.evergreen.yml
- https://github.com/apache/kafka/blob/4.4/docker/jvm/Dockerfile
- https://github.com/apache/kafka/blob/4.3/docker/jvm/Dockerfile
- https://kafka.apache.org/community/downloads/
- https://github.com/confluentinc/librdkafka/blob/master/CHANGELOG.md
- https://github.com/confluentinc/confluent-kafka-python/blob/master/CHANGELOG.md
- https://docs.confluent.io/platform/current/clients/librdkafka/html/md_CONFIGURATION.html
- https://kroxylicious.io/blog/kroxylicious-proxy/2026/11/19/post-quantum-named-groups.html
- https://github.com/elastic/elasticsearch/blob/v9.4.8/build-tools-internal/version.properties
- https://github.com/elastic/elasticsearch/blob/v9.3.8/build-tools-internal/version.properties
- https://github.com/elastic/elasticsearch/blob/main/distribution/src/bin/elasticsearch-env
- https://github.com/opensearch-project/OpenSearch/blob/3.10.0/gradle/libs.versions.toml
- https://github.com/opensearch-project/OpenSearch/blob/main/distribution/src/bin/opensearch-env
- https://github.com/rabbitmq/rabbitmq-website/blob/main/blog/2026-10-20-rabbitmq-4.4-release/index.md
- https://www.rabbitmq.com/docs/which-erlang
- https://www.rabbitmq.com/docs/ssl
- https://github.com/docker-library/rabbitmq/blob/master/versions.json
- https://github.com/nats-io/nats-server/blob/v2.12.0/server/ciphersuites.go
- https://github.com/nats-io/nats-server/blob/v2.11.0/server/ciphersuites.go
- https://github.com/nats-io/nats-server/releases/tag/v2.12.0
- https://github.com/nats-io/nats-server/blob/main/server/opts.go

### Caddy and Traefik

- https://github.com/caddyserver/caddy/releases/tag/v2.10.0
- https://github.com/caddyserver/caddy/releases/tag/v2.11.9
- https://github.com/caddyserver/caddy/blob/master/modules/caddytls/values.go
- https://github.com/caddyserver/caddy/blob/v2.9.1/modules/caddytls/values.go
- https://github.com/caddyserver/caddy/blob/master/modules/caddyhttp/reverseproxy/httptransport.go
- https://github.com/traefik/traefik/blob/master/docs/content/security/tls-algorithms.md
- https://github.com/traefik/traefik/blob/master/pkg/tls/certificate.go
- https://github.com/traefik/traefik/blob/master/pkg/tls/tlsmanager.go
- https://github.com/traefik/traefik/blob/v3.4.2/go.mod
- https://github.com/traefik/traefik/blob/v3.4.1/go.mod
- https://github.com/traefik/traefik/blob/v2.11.26/go.mod
- https://github.com/traefik/traefik/releases/tag/v3.8.1

### Containers and mesh

- https://github.com/kubernetes/kubernetes/blob/release-1.32/go.mod
- https://github.com/kubernetes/kubernetes/blob/master/CHANGELOG/CHANGELOG-1.36.md
- https://github.com/kubernetes/kubernetes/blob/release-1.38/pkg/features/kube_features.go
- https://github.com/kubernetes/kubernetes/blob/release-1.37/cmd/kubeadm/app/apis/kubeadm/v1beta4/types.go
- https://github.com/kubernetes/sig-release/blob/master/releases/release-1.38/README.md
- https://kubernetes.io/docs/tasks/administer-cluster/kubeadm/kubeadm-upgrade/
- https://github.com/etcd-io/etcd/blob/main/CHANGELOG/CHANGELOG-3.5.md
- https://github.com/etcd-io/etcd/blob/main/CHANGELOG/CHANGELOG-3.6.md
- https://github.com/etcd-io/etcd/blob/v3.5.22/go.mod
- https://github.com/etcd-io/etcd/blob/v3.5.23/go.mod
- https://github.com/etcd-io/etcd/blob/v3.6.4/go.mod
- https://github.com/etcd-io/etcd/blob/v3.6.5/go.mod
- https://github.com/etcd-io/etcd/blob/v3.7.0/go.mod
- https://github.com/etcd-io/etcd/releases
- https://github.com/etcd-io/etcd/issues/22586
- https://github.com/etcd-io/etcd/pull/22704
- https://github.com/kubernetes/kubernetes/blob/release-1.37/cmd/kubeadm/app/constants/constants.go
- https://github.com/cert-manager/cert-manager/releases/tag/v1.22.0-alpha.0
- https://github.com/cert-manager/cert-manager/blob/master/design/20261007.mldsa-private-keys.md
- https://github.com/cert-manager/cert-manager/blob/v1.22.0-alpha.0/internal/controller/feature/features.go
- https://github.com/cert-manager/cert-manager/blob/v1.22.0-alpha.0/pkg/apis/certmanager/v1/types_certificate.go
- https://github.com/cert-manager/cert-manager/blob/v1.22.0-alpha.0/deploy/charts/cert-manager/values.yaml
- https://github.com/cert-manager/cert-manager/blob/v1.18.3/cmd/webhook/go.mod
- https://github.com/cert-manager/cert-manager/blob/v1.18.4/cmd/webhook/go.mod
- https://github.com/cert-manager/cert-manager/blob/v1.19.0/cmd/webhook/go.mod
- https://github.com/cert-manager/cert-manager/blob/v1.21.3/pkg/server/tls/authority/authority.go
- https://github.com/cert-manager/cert-manager/releases
- https://github.com/containerd/containerd/blob/v2.0.14/go.mod
- https://github.com/containerd/containerd/blob/v2.1.6/go.mod
- https://github.com/containerd/containerd/blob/v2.2.0/go.mod
- https://github.com/containerd/containerd/blob/v1.7.30/go.mod
- https://github.com/containerd/containerd/blob/main/RELEASES.md
- https://github.com/containerd/containerd/blob/main/docs/hosts.md
- https://github.com/containerd/containerd/pull/14707
- https://github.com/containerd/containerd/issues/13663
- https://github.com/golang/go/blob/release-branch.go1.26/src/internal/godebugs/table.go
- https://github.com/docker/cli/pull/7577
- https://github.com/docker/cli/pull/7581
- https://github.com/docker/cli/blob/v29.10.1/scripts/build/binary
- https://github.com/moby/moby/blob/v28.5.0/vendor.mod
- https://github.com/moby/buildkit/blob/v0.25.0/go.mod
- https://github.com/docker/buildx/blob/v0.29.0/go.mod
- https://github.com/docker/compose/blob/v2.39.3/go.mod
- https://github.com/golang/go/blob/release-branch.go1.26/src/cmd/go/internal/modload/init.go
- https://docs.docker.com/desktop/setup/allow-list/
- https://docs.docker.com/desktop/release-notes/
- https://github.com/quay/quay/pull/6554
- https://github.com/quay/quay/blob/v5.0.0/util/config/schema.py
- https://github.com/quay/quay/blob/v3.18.4/util/config/schema.py
- https://github.com/quay/quay/blob/master/conf/nginx/nginx.conf.jnj
- https://github.com/quay/quay/blob/master/Dockerfile
- https://github.com/quay/quay/releases/tag/v5.0.0
- https://github.com/goharbor/harbor/blob/v2.16.0/src/common/http/tls.go
- https://github.com/goharbor/harbor/blob/v2.16.0/make/photon/prepare/templates/nginx/nginx.https.conf.jinja
- https://github.com/goharbor/harbor/blob/v2.16.0/make/photon/nginx/Dockerfile.base
- https://github.com/goharbor/harbor/blob/v2.14.0/src/go.mod
- https://github.com/goharbor/harbor/blob/v2.16.0/src/go.mod
- https://github.com/goharbor/harbor/issues/23709
- https://github.com/goharbor/harbor/releases/tag/v2.16.0
- https://hub.docker.com/r/goharbor/nginx-photon/tags
- https://github.com/envoyproxy/envoy/pull/47225
- https://github.com/envoyproxy/envoy/blob/v1.40.0/source/common/tls/server_context_config_impl.cc
- https://github.com/envoyproxy/envoy/blob/v1.39.0/source/common/tls/server_context_config_impl.cc
- https://github.com/envoyproxy/envoy/blob/v1.33.0/bazel/repository_locations.bzl
- https://github.com/google/boringssl/blob/58f3bc83230d2958bb9710bc910972c4f5d382dc/ssl/ssl_key_share.cc
- https://www.envoyproxy.io/docs/envoy/latest/intro/arch_overview/security/ssl
- https://www.envoyproxy.io/docs/envoy/latest/api-v3/extensions/transport_sockets/tls/v3/common.proto
- https://www.envoyproxy.io/docs/envoy/latest/configuration/listeners/stats
- https://github.com/envoyproxy/envoy/releases/tag/v1.40.2
- https://github.com/envoyproxy/gateway/blob/v1.10.0/api/v1alpha1/shared_types.go
- https://github.com/envoyproxy/gateway/blob/v1.3.0/api/v1alpha1/shared_types.go
- https://github.com/envoyproxy/gateway/blob/v1.10.0/api/v1alpha1/tls_types.go
- https://github.com/envoyproxy/gateway/blob/v1.10.0/api/v1alpha1/backend_types.go
- https://github.com/envoyproxy/gateway/blob/v1.10.0/internal/xds/bootstrap/bootstrap.go
- https://gateway.envoyproxy.io/news/releases/notes/v1.10.0/
- https://istio.io/latest/news/releases/1.32.x/announcing-1.32/change-notes/
- https://istio.io/latest/docs/reference/commands/pilot-discovery/
- https://istio.io/latest/docs/reference/config/istio.mesh.v1alpha1/
- https://istio.io/latest/docs/ops/configuration/telemetry/envoy-stats/
- https://github.com/istio/istio/blob/1.32.1/pkg/model/fips.go
- https://github.com/istio/istio/blob/1.32.1/pilot/pkg/networking/core/listener.go
- https://github.com/istio/proxy/blob/1.32.0/MODULE.bazel
- https://github.com/istio/proxy/blob/release-1.31/WORKSPACE
- https://github.com/istio/ztunnel/blob/1.32.1/src/tls/lib.rs
- https://github.com/rustls/rustls/blob/v/0.23.46/rustls/src/crypto/aws_lc_rs/mod.rs
- https://github.com/istio/istio/blob/1.26.0/go.mod
- https://github.com/istio/istio/blob/1.32.1/pilot/cmd/pilot-agent/options/options.go
- https://github.com/istio/istio/blob/1.32.1/pilot/pkg/bootstrap/istio_ca.go
- https://github.com/Azure/AKS/issues/6139
- https://linkerd.io/2025/09/05/linkerd-edge-release-roundup/
- https://github.com/linkerd/linkerd2/releases/tag/edge-25.8.4
- https://linkerd.io/releases/
- https://github.com/linkerd/linkerd2-proxy/blob/main/linkerd/rustls/src/crypto.rs
- https://github.com/linkerd/linkerd2-proxy/blob/main/linkerd/app/core/src/tls_info.rs
- https://github.com/linkerd/linkerd2/issues/15842
- https://github.com/linkerd/linkerd2/blob/edge-25.4.4/go.mod
- https://github.com/linkerd/linkerd2/blob/edge-25.10.7/go.mod
- https://linkerd.io/2-edge/tasks/generate-certificates/
- https://www.wireshark.org/docs/dfref/t/tls.html
- https://docs.cilium.io/en/stable/security/network/encryption-ipsec/
- https://docs.cilium.io/en/v1.20/security/network/encryption-ztunnel/
- https://www.wireguard.com/protocol/
- https://github.com/cilium/ztunnel/blob/v1.0.0/src/tls/lib.rs
- https://github.com/rustls/rustls/blob/v/0.23.36/rustls/src/crypto/aws_lc_rs/mod.rs
- https://github.com/cilium/cilium/blob/v1.20.5/install/kubernetes/cilium/values.yaml
- https://github.com/cilium/cilium/blob/v1.20.5/images/clustermesh-apiserver/Dockerfile
- https://github.com/cilium/cilium/pull/50075
- https://github.com/cilium/cilium/blob/v1.17.4/go.mod
- https://github.com/cilium/cilium/blob/v1.16.10/go.mod
- https://github.com/kubernetes/ingress-nginx
- https://github.com/kubernetes/ingress-nginx/releases/tag/controller-v1.11.8
- https://github.com/kubernetes/ingress-nginx/releases/tag/controller-v1.12.4
- https://github.com/kubernetes/ingress-nginx/releases/tag/controller-v1.15.1
- https://github.com/kubernetes/ingress-nginx/blob/controller-v1.15.1/images/nginx/rootfs/Dockerfile
- https://github.com/kubernetes/ingress-nginx/blob/controller-v1.15.1/internal/ingress/controller/config/config.go
- https://github.com/kubernetes/ingress-nginx/blob/controller-v1.15.1/rootfs/etc/nginx/template/nginx.tmpl
- https://github.com/nginx/nginx/blob/master/src/event/ngx_event_openssl.c
- https://kubernetes.io/blog/2025/11/11/ingress-nginx-retirement/
- https://learn.microsoft.com/en-us/azure/aks/app-routing-nginx-to-gateway-api-migration
- https://github.com/kubernetes-sigs/ingress2gateway
- https://github.com/nginx/kubernetes-ingress/releases/tag/v5.3.0
- https://github.com/nginx/kubernetes-ingress/releases/tag/v5.8.1
- https://github.com/nginx/kubernetes-ingress/blob/v5.8.1/build/Dockerfile
- https://github.com/nginx/kubernetes-ingress/blob/main/internal/configs/version1/nginx.tmpl
- https://github.com/nginx/kubernetes-ingress/blob/main/internal/configs/configmaps.go
- https://github.com/nginx/kubernetes-ingress/blob/main/cmd/nginx-ingress/flags.go
- https://github.com/nginx/kubernetes-ingress/blob/main/charts/nginx-ingress/values.yaml
- https://github.com/nginx/nginx-gateway-fabric/releases/tag/v2.1.0
- https://github.com/nginx/nginx-gateway-fabric/releases/tag/v2.9.1
- https://github.com/nginx/nginx-gateway-fabric/blob/main/CHANGELOG.md
- https://github.com/nginx/nginx-gateway-fabric/pull/5534
- https://github.com/nginx/nginx-gateway-fabric/blob/main/internal/controller/state/graph/gateway_listener.go
- https://github.com/nginx/nginx-gateway-fabric/blob/main/examples/https-termination/gateway.yaml
- https://github.com/nginx/nginx-gateway-fabric/blob/v2.9.1/build/Dockerfile.nginx

### Secrets managers and access

- https://1password.com/blog/post-quantum-cryptography
- https://1password.com/blog/post-quantum-tls-without-code-changes
- https://agilebits.github.io/security-design/deepKeys.html
- https://agilebits.github.io/security-design/sharedVaults.html
- https://releases.1password.com/developers/connect/
- https://app-updates.agilebits.com/product_history/CLI2
- https://bitwarden.com/blog/delivering-post-quantum-cryptography/
- https://bitwarden.com/help/bitwarden-security-white-paper/
- https://github.com/bitwarden/sdk-internal/issues/1252
- https://github.com/bitwarden/server/blob/main/util/Setup/NginxConfigBuilder.cs
- https://github.com/bitwarden/sdk-sm/blob/main/Cargo.lock
- https://github.com/dani-garcia/vaultwarden/blob/main/Cargo.toml
- https://infisical.com/docs/internals/security
- https://infisical.com/docs/self-hosting/guides/production-hardening
- https://infisical.com/docs/documentation/platform/kms/keys
- https://infisical.com/blog/post-quantum-cryptography-migration
- https://github.com/Infisical/cli/blob/main/go.mod
- https://github.com/Infisical/infisical/blob/main/Dockerfile.standalone-infisical
- https://docs.doppler.com/docs/security-fact-sheet
- https://www.doppler.com/platform/compliance
- https://docs.doppler.com/docs/webhooks
- https://github.com/DopplerHQ/cli/releases/tag/3.72.1
- https://github.com/DopplerHQ/cli/blob/master/go.mod
- https://github.com/DopplerHQ/cli/blob/master/pkg/crypto/aes.go
- https://docs.doppler.com/reference/auth-token-formats
- https://goteleport.com/blog/post-quantum-cryptography-support/
- https://goteleport.com/docs/reference/deployment/signature-algorithms/
- https://goteleport.com/docs/changelog/
- https://github.com/gravitational/teleport/blob/master/lib/defaults/defaults.go
- https://github.com/golang/crypto/blob/master/ssh/common.go

### AI model APIs, agents and tools

- https://platform.claude.com/docs/en/api/sdks/python
- https://platform.claude.com/docs/en/manage-claude/api-keys
- https://docs.github.com/en/code-security/secret-scanning/introduction/supported-secret-scanning-patterns
- https://code.claude.com/docs/en/amazon-bedrock
- https://docs.aws.amazon.com/bedrock/latest/userguide/api-keys.html
- https://learn.microsoft.com/en-us/azure/ai-services/security-features
- https://learn.microsoft.com/en-us/azure/foundry/openai/api-version-lifecycle
- https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/configure-entra-id
- https://learn.microsoft.com/en-us/azure/ai-services/rotate-keys
- https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/azure-front-door-now-supports-post-quantum-resilient-hybrid-tls-1-3/4571081
- https://www.braintrust.dev/docs/api-reference
- https://www.braintrust.dev/docs/sdks/python/api-reference
- https://www.braintrust.dev/docs/admin/self-hosting
- https://docs.trychroma.com/cloud/getting-started
- https://github.com/chroma-core/chroma/blob/main/chromadb/__init__.py
- https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md
- https://www.anthropic.com/news/anthropic-acquires-bun-as-claude-code-reaches-usd1b-milestone
- https://code.claude.com/docs/en/network-config
- https://code.claude.com/docs/en/setup
- https://code.claude.com/docs/en/settings
- https://code.claude.com/docs/en/mcp
- https://github.com/openai/codex/releases/tag/rust-v0.174.0
- https://github.com/openai/codex/blob/rust-v0.174.0/codex-rs/http-client/src/tls_backend_fallback.rs
- https://github.com/openai/codex/blob/rust-v0.174.0/codex-rs/http-client/src/openai_endpoints.rs
- https://learn.chatgpt.com/docs/config-file/config-reference
- https://learn.chatgpt.com/docs/config-file/environment-variables
- https://support.apple.com/guide/security/tls-security-sec100a75d12/web
- https://cursor.com/changelog
- https://docs.grok.com/build/agents-window/enterprise/network-configuration
- https://docs.grok.com/build/enterprise
- https://docs.grok.com/build/agents-window/mcp
- https://www.alibabacloud.com/help/en/model-studio/compatibility-of-openai-with-dashscope
- https://www.alibabacloud.com/help/en/edge-security-acceleration/esa/user-guide/post-quantum-encryption
- https://pypi.org/project/dashscope/
- https://www.daytona.io/docs/en/authentication
- https://www.daytona.io/docs/en/preview
- https://www.daytona.io/docs/en/ssh-access
- https://github.com/daytonaio/daytona
- https://docs.deepinfra.com/chat/overview
- https://pypi.org/project/deepinfra/
- https://api-docs.deepseek.com/
- https://api-docs.deepseek.com/guides/anthropic_api
- https://github.com/e2b-dev/E2B/blob/main/packages/js-sdk/src/connectionConfig.ts
- https://docs.e2b.dev/network/public-url
- https://www.npmjs.com/package/e2b
- https://docs.fireworks.ai/tools-sdks/firectl/commands/api-key-delete
- https://docs.fireworks.ai/tools-sdks/openai-compatibility
- https://docs.cloud.google.com/swift/post-quantum-cryptography
- https://docs.cloud.google.com/cpp/docs/reference/help/post-quantum-cryptography
- https://github.com/googleapis/python-genai
- https://aistudio.google.com/docs/api-key
- https://docs.cloud.google.com/vertex-ai/docs/reference/rest
- https://code.claude.com/docs/en/google-vertex-ai
- https://geminicli.com/docs/get-started/installation/
- https://geminicli.com/docs/reference/configuration/
- https://github.com/google-gemini/gemini-cli/blob/v0.72.1/packages/core/src/code_assist/server.ts
- https://www.npmjs.com/package/@google/gemini-cli
- https://github.com/github/docs/blob/main/content/copilot/reference/copilot-allowlist-reference.md
- https://github.com/github/copilot-cli/blob/main/changelog.md
- https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli
- https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-mcp-servers
- https://github.com/github/github-mcp-server
- https://console.groq.com/docs/openai
- https://console.groq.com/docs/libraries
- https://docs.helicone.ai/getting-started/quick-start
- https://docs.helicone.ai/helicone-headers/helicone-auth
- https://docs.helicone.ai/rest/request/post-v1requestquery
- https://docs.helicone.ai/getting-started/self-host/docker
- https://huggingface.co/docs/huggingface_hub/package_reference/file_download
- https://github.com/huggingface/hub-docs/blob/main/docs/hub/models-downloading.md
- https://github.com/huggingface/huggingface_hub/blob/main/src/huggingface_hub/constants.py
- https://github.com/sigstore/model-transparency/blob/main/src/model_signing/_signing/sign_ec_key.py
- https://github.com/sigstore/model-transparency/releases
- https://langfuse.com/security/data-regions
- https://python.reference.langfuse.com/langfuse
- https://langfuse.com/self-hosting
- https://docs.langchain.com/langsmith/create-account-api-key
- https://docs.langchain.com/langsmith/self-hosted
- https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md
- https://github.com/ggml-org/llama.cpp/pull/30159
- https://github.com/ggml-org/llama.cpp/releases
- https://lmstudio.ai/docs/cli/server-start
- https://lmstudio.ai/docs/developer/openai-compat
- https://lmstudio.ai/docs/developer/core/server/serve-on-network
- https://lmstudio.ai/docs/developer/core/server/settings
- https://lmstudio.ai/docs/lmlink
- https://lmstudio.ai/changelog/lmstudio-v0.4.6
- https://modelcontextprotocol.io/specification/2026-07-28
- https://modelcontextprotocol.io/specification/2026-07-28/basic/transports
- https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http
- https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization
- https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/security-considerations
- https://github.com/mistralai/client-python
- https://docs.mistral.ai/admin/identity-access/api-keys
- https://modal.com/docs/guide/webhook-urls
- https://modal.com/docs/reference/modal.config
- https://pypi.org/project/modal/
- https://platform.kimi.ai/docs/guide/start-using-kimi-api
- https://platform.kimi.com/docs/api/overview
- https://docs.novita.ai/guides/llm-api
- https://pypi.org/project/novita-client/
- https://docs.api.nvidia.com/nim/reference/llm-apis
- https://docs.nvidia.com/nim/large-language-models/latest/reference/advanced-configuration.html
- https://docs.langchain.com/oss/python/integrations/chat/nvidia_ai_endpoints
- https://docs.ollama.com/cloud/api
- https://github.com/ollama/ollama/blob/v0.40.21/envconfig/config.go
- https://github.com/ollama/ollama/blob/v0.40.21/go.mod
- https://github.com/ollama/ollama/blob/v0.40.21/auth/auth.go
- https://github.com/ollama/ollama/blob/v0.40.21/types/model/name.go
- https://github.com/ollama/ollama/blob/v0.40.21/Dockerfile
- https://github.com/openai/openai-python
- https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety
- https://openrouter.ai/docs/api/reference/authentication
- https://openrouter.ai/docs/features/provider-routing
- https://github.com/earendil-works/pi/releases/tag/v1.8.0
- https://github.com/earendil-works/pi/blob/main/packages/coding-agent/README.md
- https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/configuration.md
- https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/mcp.md
- https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/environment-variables.md
- https://www.npmjs.com/package/@earendil-works/pi-coding-agent
- https://docs.pinecone.io/guides/manage-data/target-an-index
- https://docs.pinecone.io/guides/operations/local-development
- https://github.com/pinecone-io/pinecone-python-client
- https://qdrant.tech/documentation/security/
- https://qdrant.tech/documentation/cloud/authentication/
- https://docs.sambanova.ai/cloud/docs/get-started/quickstart
- https://sambanova.ai/blog/introducing-the-sambanova-sdk
- https://docs.together.ai/docs/openai-api-compatibility
- https://github.com/togethercomputer/together-py
- https://github.com/vllm-project/vllm/blob/v0.35.0/vllm/entrypoints/common/cli_args.py
- https://github.com/vllm-project/vllm/blob/v0.35.0/vllm/entrypoints/launchers/launcher.py
- https://github.com/vllm-project/vllm/releases/tag/v0.35.0
- https://docs.weaviate.io/cloud/manage-clusters/connect
- https://docs.weaviate.io/deploy/installation-guides/docker-installation
- https://docs.grok.com/docs/tutorial
- https://github.com/xai-org/xai-sdk-python
- https://docs.z.ai/guides/develop/http/introduction
- https://docs.z.ai/devpack/quick-start
- https://pypi.org/project/zai-sdk/
- https://github.com/Homebrew/homebrew-core/blob/HEAD/Formula/g/git.rb
- https://github.com/git/git/blob/master/Makefile
- https://mirrors.edge.kernel.org/pub/software/scm/git/
- https://zsh.sourceforge.io/Doc/Release/Options.html#index-SH_005fWORD_005fSPLIT

## Added with the service expansion (13 Dec 2026)

### Git hosting and CI

- https://github.com/CircleCI-Public/cimg-base/blob/main/push-monthly-images.sh
- https://github.com/CircleCI-Public/cimg-base/blob/main/README.md
- https://github.com/CircleCI-Public/cimg-go/blob/main/Dockerfile.template
- https://circleci.com/developer/machine/image/ubuntu-2604
- https://circleci.com/docs/guides/execute/machine-convenience-image-lifecycle/
- https://circleci.com/docs/reference/configuration-reference/
- https://circleci.com/docs/guides/integration/add-ssh-key/
- https://circleci.com/docs/guides/permissions-authentication/openid-connect-tokens/
- https://oidc.circleci.com/.well-known/openid-configuration
- https://circleci.com/docs/runner/runner-overview/
- https://github.com/CircleCI-Public/circleci-cli/blob/v1.23.0/go.mod
- https://launchpad.net/ubuntu/+source/openssl
- https://launchpad.net/ubuntu/+source/openssh
- https://buildkite.com/docs/agent/self-hosted/security/network-requirements
- https://buildkite.com/docs/agent/self-hosted/security/signed-pipelines
- https://buildkite.com/docs/pipelines/security/oidc
- https://agent.buildkite.com/.well-known/openid-configuration
- https://buildkite.com/docs/agent/buildkite-hosted/linux
- https://buildkite.com/docs/agent/buildkite-hosted/code-access
- https://github.com/buildkite/agent/releases/tag/v4.19.0
- https://github.com/buildkite/agent/blob/v4.19.0/go.mod
- https://github.com/buildkite/agent/blob/v4.19.0/.buildkite/Dockerfile-compile
- https://github.com/buildkite/agent/blob/v3.100.1/go.mod
- https://github.com/buildkite/agent/blob/v3.100.0/go.mod

### Servers and proxies

- https://konghq.com/blog/engineering/post-quantum-cryptography-pqc-in-kong-api-ai-gateway
- https://developer.konghq.com/gateway/changelog/
- https://developer.konghq.com/ai-gateway/changelog/
- https://developer.konghq.com/gateway/configuration/
- https://developer.konghq.com/gateway/fips-support/
- https://developer.konghq.com/gateway/version-support-policy/
- https://developer.konghq.com/konnect-platform/network/
- https://developer.konghq.com/dedicated-cloud-gateways/reference/
- https://raw.githubusercontent.com/Kong/kong/3.9.5/.requirements
- https://raw.githubusercontent.com/Kong/kong/master/kong/templates/kong_defaults.lua
- https://raw.githubusercontent.com/Kong/developer.konghq.com/release/gateway-3.17/app/gateway/post-quantum-tls.md

### Runtimes, languages and package registries

- https://nodejs.org/dist/index.json
- https://registry.npmjs.org/npm/latest
- https://raw.githubusercontent.com/nodejs/corepack/main/config.json
- https://pnpm.io/installation
- https://pnpm.io/blog/releases/12.0
- https://raw.githubusercontent.com/pnpm/pnpm/v12.27.0/Cargo.lock
- https://raw.githubusercontent.com/pnpm/pnpm/v12.26.0/Cargo.toml
- https://github.com/pnpm/pnpm/pull/17228
- https://github.com/pnpm/pnpm/pull/17229
- https://docs.npmjs.com/about-registry-signatures
- https://registry.npmjs.org/-/npm/v1/keys
- https://github.com/bug-ops/deps-lsp/issues/2364
- https://github.com/astral-sh/uv/pull/21054
- https://raw.githubusercontent.com/astral-sh/uv/main/changelogs/0.12.x.md
- https://raw.githubusercontent.com/astral-sh/uv/0.12.4/Cargo.toml
- https://raw.githubusercontent.com/astral-sh/uv/0.12.3/Cargo.toml
- https://raw.githubusercontent.com/rustls/rustls/v/0.23.36/rustls/Cargo.toml
- https://raw.githubusercontent.com/astral-sh/uv/main/docs/concepts/authentication/certificates.md
- https://raw.githubusercontent.com/astral-sh/uv/main/crates/uv-static/src/env_vars.rs
- https://raw.githubusercontent.com/mamba-org/mamba/main/libmamba/src/api/info.cpp
- https://docs.pypi.org/trusted-publishers/security-model/
- https://rustfoundation.org/media/rust-post-quantum-cryptography-and-you/
- https://github.com/rust-lang/cargo/issues/17857
- https://github.com/rust-lang/cargo/pull/17868
- https://github.com/rust-lang/cargo/pull/17892
- https://github.com/rust-lang/rustup/issues/5302
- https://doc.rust-lang.org/cargo/reference/config.html
- https://raw.githubusercontent.com/rust-lang/cargo/rust-1.89.0/Cargo.lock
- https://raw.githubusercontent.com/rust-lang/cargo/master/Cargo.toml
- https://raw.githubusercontent.com/rust-lang/rust/master/src/bootstrap/src/core/build_steps/tool.rs
- https://raw.githubusercontent.com/rust-lang/rustup/1.29.3/Cargo.toml
- https://static.rust-lang.org/rustup/release-stable.toml
- https://docs.gradle.org/current/userguide/compatibility.html
- https://docs.gradle.org/current/userguide/gradle_daemon.html
- https://docs.gradle.org/current/userguide/gradle_wrapper.html
- https://docs.gradle.org/current/userguide/command_line_interface.html
- https://services.gradle.org/versions/current
- https://maven.apache.org/guides/mini/guide-resolver-transport.html
- https://central.sonatype.org/publish/requirements/gpg/

### Data and clusters

- https://www.cockroachlabs.com/blog/post-quantum-cockroachdb/
- https://docs.cockroachlabs.com/docs/stable/security-reference/transport-layer-security
- https://docs.cockroachlabs.com/docs/v26.2/security-reference/transport-layer-security
- https://docs.cockroachlabs.com/docs/releases/v26.2
- https://docs.cockroachlabs.com/docs/releases/v26.4
- https://docs.cockroachlabs.com/docs/stable/upgrade-cockroach-version
- https://docs.cockroachlabs.com/docs/cockroachcloud/upgrade-cockroach-version
- https://docs.cockroachlabs.com/docs/stable/authentication
- https://docs.cockroachlabs.com/docs/stable/cockroach-cert
- https://docs.cockroachlabs.com/docs/stable/fips
- https://docs.cockroachlabs.com/docs/cockroachcloud/cloud-api
- https://docs.oracle.com/en/database/oracle/oracle-database/19/dbseg/config-post-quantum-crypto.html
- https://docs.oracle.com/en/database/oracle/oracle-database/19/dbseg/switching-crypto-providers.html
- https://docs.oracle.com/en/database/oracle/oracle-database/19/dbseg/configuring-tls-1.3.html
- https://docs.oracle.com/en/database/oracle/oracle-database/19/dbseg/post-quantum-cryptography-reference.html
- https://docs.oracle.com/en/database/oracle/oracle-database/19/dbseg/tls-and-oracle-database.html
- https://docs.oracle.com/en/database/oracle/oracle-database/19/netrf/parameters-for-the-sqlnet.ora.html
- https://docs.oracle.com/en/database/oracle/oracle-database/19/dbseg/diffie-hellman-based-key-negotiation.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/dbseg/configuring-transport-layer-security-encryption.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/netrf/parameters-for-the-sqlnet.ora.html
- https://docs.oracle.com/en/database/oracle/oracle-database/26/nfcoa/ru23_26_1.html
- https://docs.oracle.com/en/cloud/paas/autonomous-database/serverless/adbsb/connect-introduction.html
- https://clickhouse.com/docs/resources/support-center/knowledge-base/general-faqs/post-quantum-cryptography
- https://github.com/ClickHouse/ClickHouse/issues/136771
- https://github.com/ClickHouse/ClickHouse/blob/master/programs/server/config.xml
- https://clickhouse.com/docs/guides/sre/network-ports
- https://clickhouse.com/docs/operations/server-configuration-parameters/settings
- https://github.com/ClickHouse/clickhouse-connect/issues/1426
- https://github.com/ClickHouse/clickhouse-rs/blob/main/Cargo.toml
- https://github.com/ClickHouse/clickhouse-java/blob/main/client-v2/pom.xml
- https://github.com/ClickHouse/clickhouse-go/blob/main/go.mod
- https://docs.snowflake.com/en/developer-guide/python-connector/python-connector-connect
- https://docs.snowflake.com/en/release-notes/clients-drivers/python-connector-2026
- https://docs.snowflake.com/en/developer-guide/jdbc/jdbc-parameters
- https://github.com/snowflakedb/drivers/blob/main/jdbc/behavior_differences/connection/tls-classical-key-share-first.yaml
- https://github.com/snowflakedb/drivers/blob/main/sf_core/src/tls/crypto_module.rs
- https://github.com/snowflakedb/drivers/blob/main/sf_params_spec/src/lib.rs
- https://docs.snowflake.com/en/release-notes/clients-drivers/odbc-2026
- https://docs.snowflake.com/en/release-notes/bcr-bundles/un-bundled/bcr-1727
- https://docs.snowflake.com/en/user-guide/key-pair-auth
- https://docs.snowflake.com/en/sql-reference/sql/create-stage
- https://docs.snowflake.com/en/sql-reference/functions/system_allowlist
- https://docs.snowflake.com/en/developer-guide/drivers
- https://x.com/alighodsi/status/2131432359325323388
- https://docs.databricks.com/aws/en/resources/ip-domain-region
- https://docs.databricks.com/aws/en/workspace/workspace-details
- https://learn.microsoft.com/en-us/azure/databricks/workspace/workspace-details
- https://docs.databricks.com/gcp/en/workspace/workspace-details
- https://docs.databricks.com/aws/en/integrations/jdbc-oss/
- https://docs.databricks.com/aws/en/integrations/jdbc/capability
- https://learn.microsoft.com/en-us/azure/databricks/integrations/jdbc/capability
- https://databricks-bi-artifacts.s3.amazonaws.com/simba-databricks-odbc-drivers/2.14.0/docs/release-notes.txt
- https://databricks-bi-artifacts.s3.us-east-2.amazonaws.com/databricks-drivers/odbc-oss/0.9.0/docs/release-notes.txt
- https://github.com/databricks/cli/blob/v0.250.0/go.mod
- https://github.com/databricks/cli/blob/v0.245.0/go.mod
- https://github.com/databricks/databricks-sql-python/blob/main/src/databricks/sql/client.py
- https://pypi.org/pypi/databricks-connect/json
- https://docs.databricks.com/aws/en/dev-tools/databricks-connect/

### Clouds

- https://blogs.oracle.com/security/post-quantum-cryptography-at-oracle-accelerating-our-path-together
- https://docs.oracle.com/en-us/iaas/Content/Balance/Tasks/managingciphersuites.htm
- https://docs.oracle.com/en-us/iaas/Content/KeyManagement/Concepts/keyoverview.htm
- https://docs.oracle.com/en-us/iaas/Content/Object/Concepts/dedicatedendpoints.htm
- https://go.dev/doc/go1.26
- https://cloud.ibm.com/docs/key-protect?topic=key-protect-quantum-safe-cryptography-tls-introduction
- https://cloud.ibm.com/docs/key-protect?topic=key-protect-regions
- https://cloud.ibm.com/docs/cloud-object-storage?topic=cloud-object-storage-endpoints
- https://cloud.ibm.com/docs/secrets-manager?topic=secrets-manager-endpoints
- https://github.com/open-quantum-safe/openssl/blob/OQS-OpenSSL_1_1_1-stable/oqs-template/oqs-kem-info.md
- https://newsroom.ibm.com/blog-ibm-advances-post-quantum-protections-for-clients
- https://www.ibm.com/products/cloud/quantum-safe
- https://community.ibm.com/community/user/cloud/blogs/kevin-schroeder/2024/07/24/ibm-edge-post-quantum
- https://www.alibabacloud.com/blog/what-is-post-quantum-encryption---and-how-to-enable-it-on-esa_603220
- https://www.alibabacloud.com/help/en/slb/application-load-balancer/user-guide/tls-security-policies
- https://www.alibabacloud.com/help/en/oss/user-guide/set-tls-version
- https://www.alibabacloud.com/help/en/kms/key-management-service/user-guide/key-types-and-specifications
- https://github.com/aliyun/aliyun-cli
- https://docs.digitalocean.com/products/networking/load-balancers/details/limits/
- https://docs.digitalocean.com/products/networking/load-balancers/details/features/
- https://docs.digitalocean.com/products/spaces/how-to/enable-cdn/
- https://docs.digitalocean.com/reference/doctl/reference/compute/cdn/create/
- https://docs.digitalocean.com/reference/api/reference/databases/
- https://docs.digitalocean.com/reference/pydo/reference/apps/create/
- https://docs.digitalocean.com/products/functions/how-to/create-functions/
- https://github.com/digitalocean/doctl/releases/latest
- https://github.com/digitalocean/doctl/blob/v2.17.0/go.mod
- https://github.com/AFixt/livechat/issues/216
- https://docs.hetzner.cloud/reference/hetzner
- https://robot.hetzner.com/doc/webservice/en.html
- https://docs.hetzner.com/storage/object-storage/overview/
- https://docs.hetzner.com/storage/storage-box/access/access-overview/
- https://docs.hetzner.com/storage/storage-box/general/
- https://docs.hetzner.com/cloud/load-balancers/faq/
- https://docs.hetzner.com/cloud/load-balancers/overview/
- https://github.com/hetznercloud/cli/releases/tag/v1.72.1
- https://github.com/hetznercloud/cli/blob/v1.72.1/go.mod
- https://github.com/hazelnusse/infra/issues/175
- https://blog.ovhcloud.com/en/posts/rsa-ecc-switch-paic-encryption/
- https://github.com/ovh/management-security-operations-roadmap/issues/237
- https://github.com/ovh/management-security-operations-roadmap/issues/238
- https://docs.ovhcloud.com/en/guides/storage-and-backup/object-storage/s3-location
- https://docs.ovhcloud.com/en/guides/manage-and-operate/kms/kms-usage
- https://docs.ovhcloud.com/en/guides/public-cloud/network-services/load-balancer-third-party-certificat
- https://github.com/ovh/ovhcloud-cli
- https://github.com/ovh/python-ovh

### SaaS APIs

- https://docs.honeycomb.io/send-data/opentelemetry
- https://docs.honeycomb.io/send-data/opentelemetry/collector/handle-sensitive-information
- https://docs.honeycomb.io/security-compliance/security-data-protection
- https://docs.honeycomb.io/integrations/aws-privatelink
- https://github.com/honeycombio/refinery
- https://github.com/honeycombio/honeycomb-opentelemetry-python
- https://help.splunk.com/en/splunk-enterprise/administer/manage-users-and-security/10.6/secure-splunk-platform-communications-with-transport-layer-security-certificates/post-quantum-cryptography-support-in-splunk-enterprise-10.4
- https://help.splunk.com/en/splunk-enterprise/administer/manage-users-and-security/10.4/secure-splunk-platform-communications-with-transport-layer-security-certificates/configure-tls-protocol-version-support-for-secure-connections-between-splunk-platform-instances
- https://help.splunk.com/en/data-management/splunk-enterprise-admin-manual/10.6/configuration-file-reference/10.6.0-configuration-file-reference/server.conf
- https://advisory.splunk.com/advisories/SVD-2026-1104
- https://advisory.splunk.com/advisories/SVD-2026-1105
- https://help.splunk.com/en/splunk-observability-cloud/reference/splunk-observability-cloud-domain-transition-guide
- https://help.splunk.com/en/splunk-cloud-platform/get-started/get-data-in/10.5.2605/configure-event-processing/anonymize-data
- https://www.cisco.com/c/en/us/support/docs/observability/splunk-platform/splunk-cloud/0/SPLK044683-hec-endpoint-and-test-hec.html
- https://docs.pagerduty.com/get-started/service-regions
- https://docs.pagerduty.com/developer/rest-api-overview
- https://docs.pagerduty.com/developer/verifying-webhook-signatures
- https://docs.pagerduty.com/developer/mutual-tls
- https://github.com/PagerDuty/terraform-provider-pagerduty
- https://www.twilio.com/docs/segment/guides/regional-segment
- https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/website/javascript/custom-proxy
- https://www.twilio.com/docs/segment/connections/sources/catalog/libraries/mobile/kotlin-android
- https://www.twilio.com/docs/segment/connections/functions/source-functions
- https://www.twilio.com/docs/segment/unify/profile-api
- https://docs.segmentapis.com/tag/Getting-Started
- https://amplitude.com/docs/apis
- https://amplitude.com/docs/apis/analytics/http-v2
- https://amplitude.com/docs/analytics/domain-proxy
- https://amplitude.com/docs/session-replay/session-replay-standalone-sdk
- https://amplitude.com/docs/sdks/experiment-sdks/experiment-javascript
- https://amplitude.com/docs/experiment/infra/evaluation-proxy
- https://fivetran.com/docs/core-concepts/deployment-models/hybrid-deployment/troubleshooting/access-ip-address
- https://fivetran.com/docs/deployment-models/hybrid-deployment
- https://fivetran.com/docs/connectors/databases/connection-options
- https://fivetran.com/docs/connectors/databases/connection-options/ssh-tunnel
- https://fivetran.com/docs/connectors/databases/connection-options/reverse-ssh-tunnel
- https://fivetran.com/docs/connectors/events/webhooks/setup-guide
- https://fivetran.com/docs/using-fivetran/features/column-blocking-hashing
- https://fivetran.com/docs/security-and-privacy/security
- https://raw.githubusercontent.com/fivetran/hybrid_deployment/main/hdagent.sh
- https://docs.getdbt.com/docs/cloud/about-cloud/access-regions-ip-addresses
- https://docs.getdbt.com/docs/platform/about-platform/account-url-migration
- https://docs.getdbt.com/docs/dbt-cloud-apis/discovery-querying
- https://docs.getdbt.com/docs/dbt-cloud-apis/sl-jdbc
- https://docs.getdbt.com/docs/platform/connect-data-platform/connect-postgresql-alloydb
- https://docs.getdbt.com/docs/local/connect-data-platform/postgres-setup
- https://docs.getdbt.com/docs/cloud/git/import-a-project-by-git-url
- https://docs.getdbt.com/docs/cloud/cloud-cli-installation
- https://docs.getdbt.com/docs/fusion/about-fusion
- https://docs.getdbt.com/docs/build/packages
- https://raw.githubusercontent.com/dbt-labs/terraform-provider-dbtcloud/main/docs/index.md
- https://airtable.com/developers/web/api/authentication
- https://airtable.com/developers/web/api/upload-attachment
- https://airtable.com/developers/web/api/oauth-reference
- https://airtable.com/developers/web/api/webhooks-overview
- https://airtable.com/developers/web/api/field-model
- https://support.airtable.com/docs/airtable-security-practices
- https://developer.vonage.com/en/getting-started/concepts/authentication
- https://developer.vonage.com/en/getting-started/concepts/webhooks
- https://developer.vonage.com/en/voice/voice-api/concepts/regions
- https://developer.vonage.com/en/sip/technical-details
- https://developer.vonage.com/en/video/guides/end-to-end-encryption/overview
- https://developer.vonage.com/en/voice/voice-api/code-snippets/recording-calls/download-a-recording
- https://docs.wasabi.com/docs/service-urls-for-wasabis-storage-regions
- https://docs.wasabi.com/docs/service-url-endpoints.md
- https://docs.wasabi.com/docs/how-does-sse-c-encryption-work-with-wasabi
- https://docs.wasabi.com/docs/what-are-wasabis-recommended-general-user-security-best-practices

### VPN and mesh

- https://docs.netbird.io/client/post-quantum-cryptography
- https://github.com/netbirdio/netbird/releases/tag/v0.85.0
- https://docs.netbird.io/about-netbird/ports-and-firewalls
- https://docs.netbird.io/docs-static/files/netbird-cloud-endpoints.json
- https://docs.netbird.io/get-started/cli
- https://docs.netbird.io/selfhosted/selfhosted-quickstart
- https://docs.netbird.io/manage/reverse-proxy
- https://raw.githubusercontent.com/netbirdio/netbird/v0.85.0/go.mod
- https://raw.githubusercontent.com/netbirdio/netbird/v0.85.1/client/status/status.go
- https://raw.githubusercontent.com/netbirdio/netbird/v0.85.1/shared/relay/tls/alpn.go
