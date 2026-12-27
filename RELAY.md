# Relay protocol — passing the baton

This is a proposed collaboration protocol for AI World Relay. Contributions open only after licensing and initial-release review. GitHub remains the canonical source of changes; social posts are discovery links, not evidence that a patch was merged or tested.

## 1. Take a baton

Choose any verified commit, accepted PR, or published fork checkpoint. Record its exact commit SHA, repository URL (for forks), and the upstream contributor(s) or PR links. One improvement may build on multiple earlier contributions. A fork may have its own lineage without blocking anyone else.

## 2. Make a contribution

Create a branch or fork. Describe one bounded improvement, attach reproducible tests or demo evidence, preserve third-party notices, and disclose limitations and sources. Submit a PR to the canonical project when appropriate. Keep the upstream credit even if your implementation changes substantially.

## 3. Publish and hand off

Use the pull request template and create a separate action record in the [human knowledge and action journal](relay/JOURNAL.md). The canonical PR and its Git history record authorship, starting point, accepted changes and merge status. No requirement to share real names, social accounts, or private details. Publish an optional short update using #AIWorldRelay on X, linking the actual PR/commit and stating explicitly whether it is proposed, merged, or independently forked.

Example social update (template, not an actual contribution):

> #AIWorldRelay — I picked up [previous PR/commit] by [contributor].
> Added: [change]. Evidence: [demo/test].
> Next: [specific unfinished task]. Repository/PR: [link].
> Status: proposed / merged / fork checkpoint.

## 4. Discover the latest development

- Canonical [merged PRs](https://github.com/abramovworkmail070-cpu/ai-world-relay/pulls?q=is%3Apr+is%3Amerged) and [commit history](https://github.com/abramovworkmail070-cpu/ai-world-relay/commits/main/) are the verified timeline.
- [Open PRs](https://github.com/abramovworkmail070-cpu/ai-world-relay/pulls?q=is%3Apr+is%3Aopen), [issues](https://github.com/abramovworkmail070-cpu/ai-world-relay/issues) and fork links provide available next steps.
- [#AIWorldRelay on X](https://x.com/search?q=%23AIWorldRelay&src=typed_query&f=live) helps discover recent stories and parallel experiments. Check the linked GitHub reference and technical evidence before incorporating an update; do not assume the newest or most popular post is the most reliable.
- An optional future Relay Radar could generate a read-only timeline from merged PRs and explicitly reported fork checkpoints, then surface candidate X posts for human review. Deduplicate by repository, PR and commit; preserve parent relationships; show status and verification separately. No live X ingestion, automatic merging, automatic posting or prize scoring is enabled yet.

## 5. Credit

Credit recorded in PRs and commits is preserved. Contribution size does not alone measure value; tests, art, design, review and bug reports matter too. Any contest or prize arrangement requires separate confirmation under the applicable rules before a joint entry.

Players who are not developers can report reproducible findings, suggest ideas or share original screenshots under the hashtag. That feedback is distinct from code authorship; player reports may be linked from related PRs with credit.
