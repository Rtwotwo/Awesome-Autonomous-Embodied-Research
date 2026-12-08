# Embodied Model Landscape and Public Evaluation

Checked on 2026-12-08. This overview connects original papers, formal reports, and public benchmarks to explain methods and evaluation boundaries. See the [per-paper reading notes](model-notes.md) for individual sources and the [model registry](../benchmark/leaderboard.md) for version mappings. Experiments have not been independently reproduced.

## Reading the three model indexes

| Evaluation | What it measures | Conditions to retain |
|---|---|---|
| [RoboDojo](https://robodojo-benchmark.com/leaderboard) | Generalization, precision, long-horizon execution, memory, and open instructions in simulation and reality | Score measures partial task progress; SR measures complete success. Separate Sim/Real, Agent/policy, Single Task, and official stars. Agent averages exclude Open. |
| [RoboTwin 2.0](https://robotwin-platform.github.io/leaderboard) | Transfer from clean demonstrations to randomized appearances and scenes | The Clean50 protocol uses 50 tasks, 50 clean demonstrations per task, and 100 trials per condition. Separate cotraining from per-task SFT, RGB from RGB-D, and submitter-specific exceptions. |
| [LIBERO](https://libero-project.github.io/main.html) | Spatial, object, goal, and long-horizon manipulation | The [community index](https://vlaleaderboard.com/benchmark/libero) is not an official LIBERO model leaderboard. Four-suite, three-suite, Long-only, Plus, and different training recipes do not share one ranking. |

In the current snapshot, RoboTwin lists Noe-0-Preview at 90.87% mean success, but only a research-preview blog has been verified for that version. HumanWAM-Goal's 89.58% uses external goal images and task reference annotations; CloudRobo-WM's 88.98% is its Clean-only result. These records are retained with their conditions and do not establish which foundation model is strongest. [Official data](https://robotwin-platform.github.io/data/robotwin_leaderboard.json)

Fast-WAM records 77.76% C2C and 1.92% C2R in this RoboTwin snapshot; AHA-WAM records 64.32% and 3.20%. Inspecting the drop under distribution shift is more informative than clean success alone. These are benchmark-adapted results, not a refutation of the authors' results under other training settings. [Official data](https://robotwin-platform.github.io/data/robotwin_leaderboard.json)

Examples checked against original LIBERO tables include SimpleVLA-RL 99.1% (online RL after SFT), ImageWAM 98.4% (no additional policy pretraining), Qwen-VLA-Instruct 97.9% (cross-embodiment generalist policy), and CLAP-RF 97.2% (joint training across four suites). Similar scores still reflect different training experience, supervision, and model counts. [SimpleVLA-RL Table 2](https://arxiv.org/html/2509.09674v1#S4.T2), [ImageWAM Table 2](https://arxiv.org/html/2606.19531#S4.T2), [Qwen-VLA Table 4](https://arxiv.org/html/2605.30280v1#S5.T4), [CLAP Table IV](https://arxiv.org/html/2601.04061v2#S5.T4)

FAR regresses an action chunk from frozen current-observation features and task identifiers. VLD-WAM uses cross-frame differences as training targets and retains a feedforward latent stream alongside action denoising during inference. Their four-suite LIBERO results are 98.50% and 98.4% in their respective papers. VLD-WAM's 85.7% LIBERO-Plus result uses separate perturbation cases. [FAR Table 2](https://arxiv.org/html/2612.07966#S4.T2) · [VLD-WAM Table 3 and Table S4](https://arxiv.org/html/2612.07087)

The December 7 RoboDojo snapshot adds GigaBrain-0.8-WAM-Preview to the simulation Policy track. Its reported 44.05 progress score and 38.09% full success describe that submission. An exact technical report remains unverified. [Official source](https://robodojo-benchmark.com/data/leaderboard.generated.json)

## Main technical directions

| Direction | Representative papers | Mechanism | What to check |
|---|---|---|---|
| Scaling direct VLA data and deployment | [Xiaomi-Robotics-1](https://arxiv.org/abs/2607.15330), [LingBot-VLA 2.0](https://arxiv.org/abs/2607.06403), [Meituan-Robotics-0](https://arxiv.org/abs/2611.08577) | Align cross-embodiment data and action layouts; preserve semantics through vision-language training and handle asynchronous chunks | Pretraining coverage, adaptation data, latency, and chunk transitions jointly determine performance. |
| Richer conditioning for generalist policies | [pi0.7](https://arxiv.org/abs/2604.15483), [Qwen-VLA](https://arxiv.org/abs/2605.30280) | Disambiguate mixed data using language, visual subgoals, embodiment, or quality prompts | Separate low-level autonomy from information supplied by external planners and goal images. |
| Joint future and action generation | [DreamZero](https://arxiv.org/abs/2602.15922), [LingBot-VA 2.0](https://arxiv.org/abs/2607.08639), [GR00T 2](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf) | Reuse generative priors, jointly model video and actions, and incorporate fresh observations during asynchronous inference | Measure prediction quality, task success, and action-call latency separately. |
| World supervision with less online imagination | [Being-H0.7](https://arxiv.org/abs/2605.00078), [InternW0-Delta](https://arxiv.org/abs/2609.31394), [Fast-WAM](https://arxiv.org/abs/2603.16666) | Use future or teacher supervision during training, then directly condition actions on latent representations | Ablate future supervision with matched data, backbones, and post-training budgets. |
| Sparse visual planning and image editing | [ProWAM](https://arxiv.org/abs/2610.02508), [ImageWAM](https://arxiv.org/abs/2606.19531), [PatchWAM](https://arxiv.org/abs/2609.25961) | Replace dense video or dedicated action branches with subgoals, cached editing features, or shared patch interfaces | Check whether the visual backbone runs for every action call; distinguish call latency from amortized per-action latency. |
| Spatial, tactile, and structured representations | [ME-Dex](https://arxiv.org/abs/2609.21449), [Phoenix](https://arxiv.org/abs/2611.24938), [PrismWAM](https://arxiv.org/abs/2610.26564), [LingBot-Touch](https://arxiv.org/abs/2611.12806) | Add geometry teachers, scene structure, depth, or touch to semantic and video supervision | Training depth is not necessarily an inference input. ME-Dex uses tactile replay in leaderboard training without measured touch at inference. |
| Memory and dynamic planning | [MEM](https://www.pi.website/download/Mem.pdf), [RoboTTT](https://arxiv.org/abs/2607.15275), [SimpleMemVLA](https://arxiv.org/abs/2609.05533), [tau0-VLA](https://arxiv.org/abs/2608.16885) | Combine short video and language memory, fast weights, native video history, or world-model search | Compare memory interventions, history length, cache cost, and decision latency; long context does not establish reliable long-horizon execution. |
| RL and editable tool systems | [RLT](https://arxiv.org/abs/2604.23073), [FlowDAgger](https://arxiv.org/abs/2607.08877), [EmbodiedSWE](https://arxiv.org/abs/2609.27308), [ATLAS](https://arxiv.org/abs/2611.39194) | Refine actions online, learn from corrections, generate programs, or correct execution | Distinguish weight updates, latent-policy updates, program edits, and fixed-skill calls. Interaction counts, resets, and privileged state affect conclusions. |

## Implications for choosing a research direction

**Start with a reproducible data and deployment path.** Foundation-model pretraining generally costs much more than adaptation. Public code, training data, weights, and deployment interfaces are separate artifacts. The GR00T 2 project still lists code as forthcoming in this audit; a report alone is not a complete implementation release. [Official project](https://research.nvidia.com/labs/gear/gr00t-2/)

**Ask what a world-model controller actually uses at inference.** Being-H0.7 does not generate future frames during deployment. ImageWAM caches editing-backbone features without decoding goal frames. PrismWAM separates RGB future supervision from inference-time depth and action generation. These mechanisms explain latency and data efficiency more precisely than the WAM label alone. [Being-H0.7](https://arxiv.org/abs/2605.00078), [ImageWAM](https://arxiv.org/abs/2606.19531), [PrismWAM](https://arxiv.org/abs/2610.26564)

**Evaluate humanoid whole-body control separately.** Being-M0.7 learns motion priors from mixed human video before adapting them to robot actions. ATLAS connects video references, frozen trackers, and online corrections to whole-body execution. Standing, walking, and stable contact are different capabilities from average tabletop manipulation success. [Being-M0.7](https://arxiv.org/abs/2610.11283), [ATLAS](https://arxiv.org/abs/2611.39194)

**Classify the scope of each report.** FAR-1's main evidence concerns perception, understanding, and generation. Gemini Robotics 2 Safety focuses on semantic safety and stopping orchestration. Neither should be presented as evidence for capabilities outside its evaluated scope. [FAR-1](https://far.amazon/FAR_1_tech_report.pdf), [Gemini Robotics 2 Safety](https://storage.googleapis.com/deepmind-media/gemini-robotics/Gemini-Robotics-2-Safety.pdf)

## Evidence issues and follow-up

- Awomo-0.5's repository incorrectly cited `2609.25961`, which belongs to PatchWAM. The catalog now uses the [official Awomo PDF](https://awomo-westlakedi.github.io/Awomo-0.5-page/assets/awomo-0.5-report.pdf) and retains its separate identity.
- The CoT-VLA aggregate inconsistency exists in the original paper Table 1 itself: the printed 81.13 differs from the component mean 83.925. It remains `source-conflict`. BPP Spatial was corrected from community 98.93 to primary-table 97.40 with the original values retained. RLinf and GR00T N1.6 conflicts are also documented in the [table audit](../data/libero-table-audit.json).
- Formal PDFs for CloudRobo-WM, Motubrain 2.0, and Awomo-0.5 are cataloged, but exact first-release dates remain unverified. They are not inserted into date-based company News using invented dates.
- Exact versions such as Noe-0-Preview and Awomo-0.6 still have paper-mapping gaps. Family, predecessor, and method references are not exact-version reports.

Daily maintenance checks these gaps, original-paper revisions, and official leaderboard changes. See [model-registry.json](../data/model-registry.json) for per-version open questions and the [benchmark guide](../benchmark/README.md) for broader evaluation coverage.
