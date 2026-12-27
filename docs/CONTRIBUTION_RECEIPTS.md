# Contribution receipts and recognition — exploratory proposal

Status: idea proposed by Dmitry on 2026-12-28, not implemented, not an offer of tokens, money, investments, rewards or entitlement.

## Aim
Preserve the history of each person's useful contributions across branches, forks, AI tools and chats. A participant may eventually hold a portable portfolio of verifiable receipts, and several participants may create a shared work with explicit individual attribution. Early contributors can be credited as founders/early builders; history itself is the durable benefit.

## Proposed first version, no blockchain
- The Git journal and accepted PRs remain the canonical source. Each accepted contribution receives a distinct receipt identifier, originating repository, commit SHA, PR, date, upstream record IDs, credited handles, evidence and review status.
- Later, when independently reviewed, append a digest of a canonical receipt and an optional cryptographic signature using the contributor's own key and maintainer verification. Secret keys remain in the participant's possession, NEVER in GitHub, chats, receipts or uploaded code. Publish only public verification material, use revocation and key rotation.
- Portable export of signed receipts can be kept independently by participants. Link group contributions and predecessor receipts; don't duplicate credits for the same accepted work. Correction/revocation is a subsequent record; don't silently erase accepted provenance. Respect privacy and removal obligations.
- Signatures authenticate a key and integrity of signed data, not authorship or work quality by themselves. Git history can be rewritten or repositories removed; backups and independently stored receipts improve resilience but cannot guarantee absolute immutability or unforgeability.
- Recognition is not model usage quota. Any future points are non-monetary, non-transferable at this stage, and based on reviewed meaningful work (code, design, tests, documentation, assets, reports), not token consumption, number of commits, bulk PRs or money spent. No scoring weights selected; no purchases, mining, wallets or blockchain at launch.
- Earlier contributors should retain verifiable timestamps and recognition, not automatically accrue speculative monetary advantage. Abuse, duplicate attribution, sybil identities, key loss and disagreement need a transparent review/appeal rule.

## Long-term research only
Dmitry suggested exploring cryptographically verifiable rewards that might eventually become exchangeable or compensated. That would be a separate decision and a new design requiring feasibility, security, economic, legal/regulatory and community review. There is no conversion rate, token supply, monetary value, guaranteed payment, future exchange listing, API credit entitlement or promise. Don't market the project as an investment. Keep the open-source experiment useful even if this idea never ships.
