# Benchmark submissions and source audit

[Browse protocol-separated results and model papers](leaderboard.md).

Each result identifies its benchmark, version or snapshot, task suite, training/evaluation split, robot embodiment, metric definition and primary evidence. A board snapshot is a source-reported result, not an independent reproduction. Do not infer missing measurements or rank incompatible protocols together.

1. Copy `submissions/example.json` and fill the identity, protocol, metric and source fields.
2. Use `protocolGroup` to separate simulation/real, Agent/policy, task-specific/joint training and distinct input conditions. Record training data, extra supervision and deployment assumptions in `protocol` and `notes`.
3. Match `paperId` to the exact paper in `data/papers.json`. Mark `family_report` or `paper_found_checkpoint_pending` if the exact checkpoint is not established. A missing exact paper remains null with an explanation in the model registry.
4. Unknown training seeds remain null with a nonempty `seedsNote`. Never invent a seed count to satisfy validation. Code availability is independent of evidence quality.
5. Attach the official data endpoint or exact primary paper table. LIBERO community leads remain `community-unverified` until their numbers are checked against the paper; matching a paper title alone is not numerical verification.
6. Run `npm run readme`, `npm run validate`, and `npm test` before requesting review.

`npm run collect:benchmarks` downloads official RoboDojo/RoboTwin candidates into an ignored local directory. Review them before changing `data/leaderboard-sources`, `data/leaderboard.json` and `data/model-registry.json`. Failed retrievals never erase the last published snapshot.

RoboDojo Score and complete-task SR are different metrics. Agent means exclude Open, and official protocol exceptions remain marked. RoboTwin separates clean→clean from clean→random and cotrain from task-specific SFT; depth, external goals and tactile replay need explicit labels. LIBERO four-suite, three-suite, Long-only and Plus results are separate measurements, and even a common suite count does not imply identical training recipes.
