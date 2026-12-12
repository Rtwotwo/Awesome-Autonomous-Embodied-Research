# Benchmark Guide

Checked 2026-12-12. This catalog covers **43 evaluation resources** across manipulation, household tasks, memory, navigation, humanoid control, robustness, and real-world evaluation. It is a source-linked coverage map, not an exhaustive claim about every robotics benchmark.

[Protocol-separated results and model mappings](leaderboard.md) · [Model landscape](../docs/model-landscape-2026.md) · [Verification audit](../data/benchmark-audit.json)

## What the results cover

The published snapshots contain 85 RoboDojo simulation records, 14 real-world records, and 39 RoboTwin records. All rows in the retrieved official snapshots are represented. Of 31 LIBERO community-discovered records, 27 have primary experimental table checks, 3 retain source conflicts, and 1 remain unverified.

RoboDojo and RoboTwin provide official model boards. LIBERO defines benchmark protocols; the community index used for discovery is not an official overall model ranking. Other resources below have protocol documentation, but no new model-score snapshot is claimed for them. A benchmark resource, simulator platform, challenge edition, and model-score index are distinct objects.

## Protocol map

### Manipulation and Generalization

| Resource | Scope / scale | Metric |
|---|---|---|
| [RoboDojo](https://robodojo-benchmark.com/) | 42 sim + 18 real tasks | Task progress score / full success rate |
| [LIBERO](https://libero-project.github.io/) | 130 original tasks; common four-suite VLA evaluation: 40 | Task success rate |
| [RoboTwin 2.0](https://robotwin-platform.github.io/) | 50 tasks / 2,500 clean demonstrations / 100 trials per task and condition | Task success rate |
| [RLBench](https://github.com/stepjam/RLBench) | 100 original tasks; configurable subsets and variations | Task success rate |
| [ManiSkill3](https://www.maniskill.ai/) | GPU-parallel manipulation, mobile and dexterous task suites | Task-card-specific success / return |
| [RoboLab-120](https://research.nvidia.com/labs/srl/projects/robolab/) | 120 tasks / 3 competency axes / 3 difficulty levels | Success rate / task-progress score |
| [LIBERO-Gen](https://behavior-prompting.github.io/) | Procedurally generated held-out combinations and chained tasks | Success on unseen combinations / chains |
| [Meta-World](https://metaworld.farama.org/) | 50 manipulation tasks; MT10/50 and ML10/45 suites | Mean episode success rate |
| [RoboCommons](https://robo-commons.github.io/) | More than 300 generated tasks, 8 policies and 35,000 episodes in the published evaluation | Task success and difficulty-calibrated ratings |
| [RoboExam](https://arxiv.org/html/2612.15228) | 24 tasks, 2,400 demonstrations and 600 shared simulation cases | Track-specific task completion, progress and prediction accuracy |
| [MIRACLE](https://arxiv.org/html/2612.16936) | 3 core tasks × 3 target bodies, plus 600 main physical trials | Task success by embodiment and starting condition |

### Long-Horizon and Memory

| Resource | Scope / scale | Metric |
|---|---|---|
| [RMBench](https://rmbench.github.io/) | 9 simulation tasks with multiple memory-complexity levels | Task success rate |
| [CALVIN](https://github.com/mees/calvin) | Language-conditioned multiskill task chains across environments | Completed chain length / sequence success |
| [VLABench](https://vlabench.github.io/) | 100 task categories / over 2,000 objects | Interactive task success / task-specific reasoning metrics |
| [RoboDeliberator](https://shawnlee0910.github.io/embodiedscope/) | 240 interactive tasks and 24 agent configurations in BEHAVIOR-based simulation | Task success by difficulty level and cognitive capability |
| [Robot Daily Exam](https://arxiv.org/html/2612.15352) | 6 workplaces × 10 consecutive days | Physical verification and cross-day subtask completion |
| [RoboEscape](https://arxiv.org/html/2612.14646) | 11 core puzzles in the reported policy evaluation | Success and progress by planner, executor and end-to-end track |

### Embodied Navigation

| Resource | Scope / scale | Metric |
|---|---|---|
| [Habitat Navigation Challenge (2023)](https://aihabitat.org/challenge/2023/) | 216 HM3D-Semantics scenes: 145/36/35 train/val/test | Success / SPL (success weighted by path length) |
| [HomeRobot OVMM](https://ovmm.github.io/) | 50 initial simulation scenes; seen/unseen object splits | End-to-end and stage-specific success rate |
| [VLN-CE](https://jacobkrantz.github.io/vlnce/) | R2R-CE v1-3: 10,819 train / 778 val-seen / 1,839 val-unseen / 3,408 test episodes | Success / SPL; navigation error and nDTW |

### Humanoid and Whole-Body Control

| Resource | Scope / scale | Metric |
|---|---|---|
| [HumanoidBench](https://humanoid-bench.github.io/) | 27 core tasks: 12 locomotion and 15 manipulation | Per-task episodic return and success criterion |
| [HUMANO / HUMANO-Plus](https://symbiosis-robotics.github.io/HUMANO/) | 100 tasks, 8 suites, 90 scenes; 5K ID demonstrations | Mean task success (%) / mean OOD success (%) |
| [Humanoid World](https://humanoidworld.github.io/) | 100 tasks in 50 reconstructed scenes | Task success rate |
| [HumanoidDojo](https://humanoiddojo.github.io/) | 40 Main tasks, 4 Dex tasks, 8 Tac tasks, 4 Real tasks, and 2,800 demonstrations | Success and stage progress |

### Simulation and Robustness

| Resource | Scope / scale | Metric |
|---|---|---|
| [EmbodiedBench](https://embodiedbench.github.io/) | 1,128 test tasks; 4 environments; 6 capability subsets | Task success by environment and capability subset |
| [SIMPLER](https://simpler-env.github.io/) | Simulated counterparts of real-robot manipulation setups | Task success / sim-real ranking correlation |
| [LIBERO-Plus](https://sylvestf.github.io/LIBERO-plus/) | Repository: 10,030 tasks; CVPR 2026 paper: expanded 56K scenarios | Success by perturbation dimension / aggregate |
| [LIBERO-PRO](https://github.com/Zxy-MLlab/LIBERO-PRO) | Controlled object, state, instruction and environment perturbations | Success under specified perturbations |
| [LIBERO-Pro2.0](https://github.com/LIBERO-Pro-Team/LIBERO-Pro2.0) | 1,648 shifted instances; 22 static perturbations / 20 runtime interventions | Task success under static and runtime shifts |
| [RoboSimReady](https://robosimready.github.io/) | 3 tracks across 2 simulation engines | Simulation readiness and robot interaction pass rates |
| [DemoShift-Bench](https://demoshift.github.io/) | 5 axes of demonstration and instruction shift | Task success and instruction compliance |
| [PhysVarBench](https://arxiv.org/html/2612.13239) | 8 simulated manipulation tasks | Task success |
| [RobotArena∞ 360](https://arxiv.org/html/2612.15479) | 20 DROID environments and 6 evaluated policies | Binary success and continuous task progress |
| [FairACT](https://arxiv.org/abs/2612.14847) | 200 questions across 7 categories | Demographic association in observed robot actions |
| [WorldTruth](https://arxiv.org/html/2612.11851) | 506 failure templates across 50 tasks and 14 failure types | Failure-event consistency, physical consistency and visual fidelity |
| [LIBERO-Occ](https://arxiv.org/html/2606.10862) | 2,000 cases, 40 task templates, 3 severity levels | Success by occlusion target and severity |

### Household and Mobile Manipulation

| Resource | Scope / scale | Metric |
|---|---|---|
| [RoboCasa365](https://robocasa.ai/) | 365 tasks / 2,500 kitchens; board subset: 50 tasks | Task success rate |
| [BEHAVIOR-1K / 2026 Challenge](https://behavior.stanford.edu/) | 1,000 activity definitions; 2026 challenge: 100 tasks / 7 scenes | Task success score with BDDL partial credit |
| [ALFRED](https://askforalfred.com/) | 25,743 directives / 8,055 demos / 7 task types / 120 scenes | Task success / goal-condition success; path-weighted variants |

### Real-World Evaluation

| Resource | Scope / scale | Metric |
|---|---|---|
| [RoboArena](https://robo-arena.github.io/) | Distributed evaluator-selected real-world tasks | Pairwise preference rating |
| [RoboChallenge Table30 V2](https://robochallenge.ai/challenges) | 30 real-robot tasks | Task-progress score / full success rate |
| [DexRemo](https://dexremo.github.io/) | 9 physical tasks across 3 constraint families | Task-specific physical removal or retrieval success |
| [PhAIL](https://phail.ai/) | 289 eligible DROID instructions, 266 represented in the reported physical study | Calibrated completion rate with 95% confidence intervals |

## Evaluation details

### RoboDojo

[Paper / report](https://arxiv.org/abs/2607.04434) · [Official code](https://github.com/RoboDojo-Benchmark/RoboDojo) · benchmark

Generalization, precision, memory, long horizon and open-vocabulary instruction following

**Protocol.** 42 simulation tasks and 18 real tasks; separate domains, Agent and policy protocols

**Limits.** Separate Sim/Real, Agent/policy, task-specific training and official-star exceptions. Agent averages exclude Open; policy averages include it. Keep partial progress and complete success separate.

[Source 1](https://robodojo-benchmark.com/leaderboard) · [Source 2](https://robodojo-benchmark.com/data/leaderboard.generated.json)

### LIBERO

[Paper / report](https://arxiv.org/abs/2306.03310) · [Official code](https://github.com/Lifelong-Robot-Learning/LIBERO) · benchmark

Knowledge transfer and lifelong manipulation; distinguish original lifelong learning from later multitask VLA evaluations.

**Protocol.** Spatial/Object/Goal: 10 tasks each; LIBERO-100 splits into 90 pretraining and 10 Long tasks

**Limits.** Report per-suite or joint training, demonstrations, cameras, seeds and interaction budget. LIBERO-90 pretraining and online RL are additional experience; community indexes are not official rankings.

[Source 1](https://libero-project.github.io/main.html) · [Source 2](https://github.com/Lifelong-Robot-Learning/LIBERO)

### RoboTwin 2.0

[Paper / report](https://arxiv.org/abs/2506.18088) · [Official code](https://github.com/RoboTwin-Platform/RoboTwin) · benchmark

Bimanual simulation; separate clean and randomized conditions

**Protocol.** Aloha-AgileX; 50 clean demonstrations per task; separate cotraining and per-task SFT, clean and randomized tests

**Limits.** Separate RGB/RGB-D, external goals and tactile replay. Learned depth or training-only depth does not count as observed depth at inference. Author full-data results are not Clean50 board results.

[Source 1](https://robotwin-platform.github.io/leaderboard) · [Source 2](https://robotwin-platform.github.io/data/robotwin_leaderboard.json)

### RMBench

[Paper / report](https://arxiv.org/abs/2603.01229) · [Official code](https://github.com/RoboTwin-Platform/RMBench) · benchmark

RoboTwin-based history-dependent manipulation and retained task information.

**Protocol.** Official demo_clean configuration; retain history length, memory architecture and task complexity.

**Limits.** Real-world experiments belong to the accompanying policy study, not the nine-task simulation suite. July 2026 released Mem-0 weights were retrained after original checkpoints were lost; do not label them exact paper checkpoints.

[Source 1](https://rmbench.github.io/) · [Source 2](https://github.com/RoboTwin-Platform/RMBench)

### Habitat Navigation Challenge (2023)

[Paper / report](https://arxiv.org/abs/1904.01201) · [Official code](https://github.com/facebookresearch/habitat-challenge) · challenge

Separate category-goal and instance-image-goal navigation protocols built on Habitat; Habitat itself is a simulator, not one fixed benchmark.

**Protocol.** ObjectNav and InstanceImageNav; Stretch RGB-D + GPS/Compass; continuous actions

**Limits.** Retain challenge year, goal type, split, sensors and stopping criterion. A 2023 challenge score is not interchangeable with other Habitat tasks or years.

[Source 1](https://aihabitat.org/challenge/2023/) · [Source 2](https://aihabitat.org/)

### HumanoidBench

[Paper / report](https://arxiv.org/abs/2403.10506) · [Official code](https://github.com/carlosferrazza/humanoid-bench) · benchmark

Whole-body coordination with locomotion and dexterous manipulation; the reference experiments use H1 with Shadow Hands.

**Protocol.** MuJoCo; specify robot, hands, state/vision/touch observations, task variant, and flat or hierarchical policy

**Limits.** Privileged-state and visual/tactile observations differ. Repository task variants exceed the 27 core tasks; simulation returns are not real-robot success rates.

[Source 1](https://humanoid-bench.github.io/) · [Source 2](https://github.com/carlosferrazza/humanoid-bench)

### HUMANO / HUMANO-Plus

[Paper / report](https://arxiv.org/abs/2611.41337) · benchmark

Generalist humanoid loco-manipulation with spatial, object, goal, movement, long-horizon, and conditional tasks.

**Protocol.** Shared SONIC execution; separate per-suite and joint training, ID and seven OOD shifts

**Limits.** OOD adds 30K demonstrations and 17.5K evaluation episodes; report whether OOD data is used in training. Results depend on a shared low-level controller and are not direct-joint policy scores.

[Source 1](https://arxiv.org/abs/2611.41337) · [Source 2](https://symbiosis-robotics.github.io/HUMANO/)

### HomeRobot OVMM

[Paper / report](https://arxiv.org/abs/2306.11565) · [Official code](https://github.com/facebookresearch/home-robot) · benchmark

Open-vocabulary mobile manipulation connects navigation with picking and placing in unfamiliar homes.

**Protocol.** Find, grasp, transport and place novel objects; simulation and real Stretch evaluations kept separate

**Limits.** Challenge edition, object split, perception inputs, grasp controller, and scene assets affect comparability. Real-world trials are a separate evaluation.

[Source 1](https://ovmm.github.io/) · [Source 2](https://github.com/facebookresearch/home-robot)

### EmbodiedBench

[Paper / report](https://arxiv.org/abs/2502.09560) · [Official code](https://github.com/EmbodiedBench/EmbodiedBench) · benchmark

Tests vision-driven agent perception, reasoning, spatial grounding, instructions, and long-horizon planning.

**Protocol.** EB-ALFRED, EB-Habitat, EB-Navigation and EB-Manipulation; high- and low-level action interfaces

**Limits.** High-level skill calls and low-level control expose different action spaces. Agent prompting and executable action budgets must accompany scores.

[Source 1](https://proceedings.mlr.press/v267/yang25f.html) · [Source 2](https://embodiedbench.github.io/)

### RoboCasa365

[Paper / report](https://arxiv.org/abs/2603.04356) · [Official code](https://github.com/robocasa/robocasa) · benchmark

Household mobile manipulation with atomic tasks and novel task compositions.

**Protocol.** Board: 18 Atomic-Seen, 16 Composite-Seen, 16 Composite-Unseen; Human300 pretraining and specified kitchens.

**Limits.** Pin simulator version, horizon, extra data and agent metadata. Version 1.0.1 raises horizons by 1.5x. The 365-task resource is not the 50-task board.

[Source 1](https://robocasa.ai/) · [Source 2](https://robocasa.ai/leaderboard.html) · [Source 3](https://github.com/robocasa-benchmark/leaderboard/blob/main/README.md)

### BEHAVIOR-1K / 2026 Challenge

[Paper / report](https://arxiv.org/abs/2403.09227) · [Official code](https://github.com/StanfordVL/BEHAVIOR-1K) · benchmark

House-scale navigation, manipulation and object-state changes in OmniGibson.

**Protocol.** 2026 challenge: RGB, depth and proprioception; 20,000 demonstrations totaling 1,950 hours.

**Limits.** Separate challenge year/subset, robot and simulator version. Partial goal credit differs from binary complete-task success.

[Source 1](https://behavior.stanford.edu/challenge/index.html) · [Source 2](https://arxiv.org/abs/2403.09227)

### CALVIN

[Paper / report](https://arxiv.org/abs/2112.03227) · [Official code](https://github.com/mees/calvin) · benchmark

Compositional manipulation and transfer across instructions and environments.

**Protocol.** Specify training environments, held-out evaluation environment, cameras, language annotations and chain length.

**Limits.** A single-task success rate is not average completed chain length. Retain reset and observation-history conditions.

[Source 1](https://arxiv.org/abs/2112.03227) · [Source 2](https://github.com/mees/calvin)

### RLBench

[Paper / report](https://arxiv.org/abs/1909.12271) · [Official code](https://github.com/stepjam/RLBench) · benchmark

Manipulation tasks with generated demonstrations, language and multiple learning settings.

**Protocol.** Franka Panda; retain exact task subset, variations, demonstration budget, cameras and action representation.

**Limits.** An 18-task study is not the full benchmark. Pin simulator and task-definition versions.

[Source 1](https://arxiv.org/abs/1909.12271) · [Source 2](https://github.com/stepjam/RLBench)

### ManiSkill3

[Paper / report](https://arxiv.org/abs/2410.00425) · [Official code](https://github.com/haosulab/ManiSkill) · benchmark-platform

Simulation and rendering platform with documented task cards and multiple embodiments.

**Protocol.** Pin environment ID/version, robot, state or visual observations, control mode and horizon.

**Limits.** A platform of suites, not one universal ranking. State inputs can expose privileged information absent from visual modes.

[Source 1](https://arxiv.org/abs/2410.00425) · [Source 2](https://maniskill.readthedocs.io/en/latest/tasks/index.html)

### VLABench

[Paper / report](https://arxiv.org/abs/2412.18194) · [Official code](https://github.com/OpenMOSS/VLABench) · benchmark

Implicit intentions, commonsense transfer and multistep manipulation reasoning.

**Protocol.** Keep task categories, seen/unseen objects, randomization and training-data budgets explicit.

**Limits.** Interactive policy evaluation and non-interactive VLM evaluation measure different capabilities.

[Source 1](https://arxiv.org/abs/2412.18194) · [Source 2](https://vlabench.github.io/)

### SIMPLER

[Paper / report](https://arxiv.org/abs/2405.05941) · [Official code](https://github.com/simpler-env/SimplerEnv) · benchmark

Matches visual and control properties to evaluate real-trained policies in simulation.

**Protocol.** Separate robot setup, task variants, visual matching and variant aggregation.

**Limits.** Correlation in tested setups does not make simulation a universal replacement for physical evaluation.

[Source 1](https://arxiv.org/abs/2405.05941) · [Source 2](https://simpler-env.github.io/)

### RoboLab-120

[Paper / report](https://arxiv.org/abs/2604.09860) · benchmark

Photorealistic simulation testing visual, relational and procedural capabilities.

**Protocol.** Record instructions, simulator version, prior simulation exposure, modalities and episode count.

**Limits.** The official board also reports motion and latency metrics; policy and agent interfaces require separate conditions.

[Source 1](https://research.nvidia.com/labs/srl/projects/robolab/) · [Source 2](https://research.nvidia.com/labs/srl/projects/robolab/leaderboard.html) · [Source 3](https://arxiv.org/abs/2604.09860)

### RoboArena

[Paper / report](https://arxiv.org/abs/2506.18123) · benchmark

Double-blind paired physical evaluations on the DROID platform.

**Protocol.** Each pair shares task and environment; retain sample counts, uncertainty and evaluation period.

**Limits.** Evaluator-selected tasks and preference ratings are not fixed-suite success percentages.

[Source 1](https://arxiv.org/abs/2506.18123) · [Source 2](https://robo-arena.github.io/)

### RoboChallenge Table30 V2

[Paper / report](https://robochallenge.ai/robochallenge_techreport_V2.pdf) · benchmark

Real-robot evaluation emphasizing multitask, zero-shot and OOD generalization.

**Protocol.** Retain embodiment, specialist/generalist protocol, training data and task-specific conditions.

**Limits.** Separate V1, V2 and V2 Simulation; partial progress and complete success are different metrics.

[Source 1](https://robochallenge.ai/challenges) · [Source 2](https://robochallenge.ai/robochallenge_techreport_V2.pdf) · [Source 3](https://robochallenge.ai/simulation/table30_v2)

### LIBERO-Plus

[Paper / report](https://arxiv.org/abs/2510.13626) · [Official code](https://github.com/sylvestf/LIBERO-plus) · benchmark

Object layout, viewpoint, robot state, language, lighting, background and sensor-noise shifts.

**Protocol.** Pin repository/paper version and scenario set; repository protocol uses one trial per perturbed task.

**Limits.** The 10,030 and 56K counts refer to different versions. Neither is the standard LIBERO four-suite evaluation.

[Source 1](https://github.com/sylvestf/LIBERO-plus) · [Source 2](https://openaccess.thecvf.com/content/CVPR2026/html/Fei_LIBERO-Plus_A_Progressive_Robustness_Benchmark_for_Visual-Language-Action_Models_CVPR_2026_paper.html)

### LIBERO-PRO

[Paper / report](https://arxiv.org/abs/2510.03827) · [Official code](https://github.com/Zxy-MLlab/LIBERO-PRO) · benchmark

Distinguishes task adaptation from memorized manipulation trajectories.

**Protocol.** Record perturbation identity, severity, suite and model training recipe.

**Limits.** Extreme failure in a particular setting does not imply failure on all tasks; keep separate from Pro2.0.

[Source 1](https://arxiv.org/abs/2510.03827) · [Source 2](https://github.com/Zxy-MLlab/LIBERO-PRO)

### LIBERO-Pro2.0

[Paper / report](https://arxiv.org/abs/2610.24587) · [Official code](https://github.com/LIBERO-Pro-Team/LIBERO-Pro2.0) · benchmark

Six robustness dimensions and 39,390 trajectories for robustness training.

**Protocol.** Separate static perturbations from runtime interventions and baseline from robustness-data training.

**Limits.** The paper evaluates 17 policies under a distinct protocol, not standard four-suite LIBERO.

[Source 1](https://arxiv.org/abs/2610.24587) · [Source 2](https://github.com/LIBERO-Pro-Team/LIBERO-Pro2.0)

### LIBERO-Gen

[Paper / report](https://arxiv.org/abs/2606.30457) · benchmark

Task generation for evaluating test-time behavior prompting on unseen tasks.

**Protocol.** Separate Combination and Chain settings; report training-task count and demonstration-prompt access.

**Limits.** The paper also introduces DrawAnything. Do not assign its combined up-to-2,000-task count to one LIBERO-Gen split.

[Source 1](https://arxiv.org/abs/2606.30457) · [Source 2](https://behavior-prompting.github.io/)

### Meta-World

[Paper / report](https://arxiv.org/abs/1910.10897) · [Official code](https://github.com/Farama-Foundation/Metaworld) · benchmark

Multitask control and adaptation to held-out manipulation tasks.

**Protocol.** MT10/MT50 evaluate training tasks; ML10/ML45 adapt to five held-out tasks. Retain version, task IDs, adaptation budget and horizon.

**Limits.** MT and ML measure different capabilities. Current MT evaluation uses 50 episodes per task; ML10/45 use three episodes per goal across 40 goals. Pin evaluator versions before comparing.

[Source 1](https://metaworld.farama.org/benchmark/benchmark_descriptions/) · [Source 2](https://metaworld.farama.org/evaluation/evaluation/)

### ALFRED

[Paper / report](https://arxiv.org/abs/1912.01734) · [Official code](https://github.com/askforalfred/alfred) · benchmark

Instruction following with household navigation, manipulation and irreversible state changes.

**Protocol.** Separate seen/unseen and validation/test. Official test inputs are RGB plus goal and step language; no privileged depth, masks or metadata.

**Limits.** Retain AI2-THOR version, 1,000-step and 10-failure limits. Goal-condition credit differs from complete success. The former Ai2 board was deprecated in April 2025.

[Source 1](https://arxiv.org/html/1912.01734v2) · [Source 2](https://github.com/askforalfred/alfred) · [Source 3](https://askforalfred.com/leaderboard/leaderboard.html)

### VLN-CE

[Paper / report](https://arxiv.org/abs/2004.02857) · [Official code](https://github.com/jacobkrantz/VLN-CE) · benchmark

Instruction-guided continuous navigation in Matterport3D environments through Habitat.

**Protocol.** 3 m success radius, 500-step limit, 0.25 m forward steps, 15-degree turns and STOP; retain RGB/depth and instruction configuration.

**Limits.** R2R-CE and multilingual RxR-CE are different suites. Version v1-3 changes initial headings; graph-based R2R results are not interchangeable.

[Source 1](https://jacobkrantz.github.io/vlnce/data) · [Source 2](https://arxiv.org/html/2004.02857v2) · [Source 3](https://raw.githubusercontent.com/jacobkrantz/VLN-CE/master/habitat_extensions/config/vlnce_task.yaml)

### RoboSimReady

[Paper / report](https://arxiv.org/abs/2612.00957) · [Official code](https://github.com/RoboSimReady/code) · benchmark

Tests whether world assets reconstructed from observations can start at rest, tolerate contact, and support interaction.

**Protocol.** Scene, object, and demonstration inputs. MuJoCo and Isaac Sim. Public items and private captures are reported separately.

**Limits.** Treat per-engine outcomes, public and private splits, and visual fidelity separately. A pass depends on the fixed readiness and robot interaction gates.

[Source 1](https://arxiv.org/html/2612.00957) · [Source 2](https://robosimready.github.io/)

### DexRemo

[Paper / report](https://arxiv.org/abs/2611.15981) · benchmark

Adhesive detachment, surface cleaning and self-cleaning, and retrieval from particulate media.

**Protocol.** A fingertip force-sensing hand above a local tabletop workspace, with synchronized wrist and external RGB views.

**Limits.** Task preparation and physical success checks are scenario-specific. The hand starts inside the task workspace and the results do not cover mobile approach.

[Source 1](https://arxiv.org/html/2611.15981v2) · [Source 2](https://dexremo.github.io/)

### RoboDeliberator

[Paper / report](https://arxiv.org/abs/2612.10561) · benchmark

Separates basic interactions, single-capability tasks and coordination across interdependent steps.

**Protocol.** Egocentric vision and execution feedback in BEHAVIOR-based simulation, using a shared mid-level action interface.

**Limits.** The shared mid-level action interface abstracts motor control. The twenty highest-difficulty tasks have separate human and agent scores.

[Source 1](https://arxiv.org/html/2612.10561)

### Humanoid World

[Paper / report](https://arxiv.org/abs/2612.11498) · benchmark

Includes 40 foundational interaction tasks, 20 dexterous manipulation tasks and 40 long-horizon compositions.

**Protocol.** Within-scene, cross-scene and sim-to-real comparisons across humanoid embodiments and materials.

**Limits.** Keep distinct the simulated and physical setups, unseen scene evaluations, and real-demonstration fine-tuning for long tasks.

[Source 1](https://arxiv.org/html/2612.11498) · [Source 2](https://humanoidworld.github.io/)

### DemoShift-Bench

[Paper / report](https://arxiv.org/abs/2612.08887) · [Official code](https://github.com/MYMY-young/DemoShift-Bench) · benchmark

Compares demonstration-conditioned policies and reasoning agents on behavioral fidelity under controlled shifts.

**Protocol.** Simulation with human or robot demonstrations, changed instructions and shifted execution conditions.

**Limits.** Report single and combined shifts separately, and retain each policy’s available demonstration and agent interface.

[Source 1](https://arxiv.org/html/2612.08887) · [Source 2](https://demoshift.github.io/)

### HumanoidDojo

[Paper / report](https://arxiv.org/abs/2612.11989) · benchmark

Evaluates long-horizon whole-body coordination in four simulated environments plus dedicated physical tasks.

**Protocol.** Separate simulated main, dexterity, tactile, and physical evaluations.

**Limits.** Main difficulty tiers, hand embodiment, tactile observations, and physical tasks define separate evidence scopes.

[Source 1](https://arxiv.org/abs/2612.11989) · [Source 2](https://humanoiddojo.github.io/)

### RoboCommons

[Paper / report](https://arxiv.org/abs/2612.12064) · benchmark-platform

Adds validated tasks described in language and estimates policy ability and task difficulty from overlapping results.

**Protocol.** Generated tasks verified in three manipulation frameworks, with evaluation coverage varying per policy.

**Limits.** Ratings are calibrated separately by framework. A mutable task repository requires recording the task subset and snapshot.

[Source 1](https://arxiv.org/abs/2612.12064) · [Source 2](https://robo-commons.github.io/)

### PhysVarBench

[Paper / report](https://arxiv.org/abs/2612.13239) · benchmark

Tests whether robot policies use evidence about physical properties to solve manipulation tasks.

**Protocol.** Simulation varies individual and coupled physical properties under synchronized interaction and manipulation data.

**Limits.** Keep simulator comparisons distinct from the four separate real-robot tasks and the physical estimator validation.

[Source 1](https://arxiv.org/abs/2612.13239) · [Source 2](https://arxiv.org/html/2612.13239)

### Robot Daily Exam

[Paper / report](https://arxiv.org/abs/2612.15352) · benchmark

Measures persistent state, interactive feedback and skill reuse over repeated workdays.

**Protocol.** Persistent simulated workdays and simulated human users

**Limits.** Compare interfaces separately. User simulation can overestimate subtask completion. The evidence is from simulation.

[Source 1](https://arxiv.org/html/2612.15352) · [Source 2](https://arxiv.org/abs/2612.15352)

### RoboExam

[Paper / report](https://arxiv.org/abs/2612.15228) · benchmark

Measures different component capabilities on a common dual-arm manipulation task set.

**Protocol.** Three simulator tracks plus a real-robot deployment track

**Limits.** Compare the tracks with their own metrics. Visual, semantic and behavioral variation and failure recovery use distinct conditions.

[Source 1](https://arxiv.org/html/2612.15228) · [Source 2](https://arxiv.org/abs/2612.15228)

### RoboEscape

[Paper / report](https://arxiv.org/abs/2612.14646) · benchmark

Diagnoses hidden prerequisites and separates planning and manipulation failure.

**Protocol.** Chained escape-room tasks in Isaac Sim with a mobile manipulator

**Limits.** Track conditions use different information about puzzle order and subgoals. Original physical-escape-room analogy is evaluated in simulation.

[Source 1](https://arxiv.org/html/2612.14646) · [Source 2](https://arxiv.org/abs/2612.14646)

### RobotArena∞ 360

[Paper / report](https://arxiv.org/abs/2612.15479) · benchmark

Uses simulator state to evaluate deterministic task milestones synthesized from natural-language descriptions.

**Protocol.** Simulation reconstruction of manipulation scenes from robot observations

**Limits.** Shadow rendering, control dynamics and latency can affect simulation alignment. Tests are on reconstructed Franka FR3 scenes.

[Source 1](https://arxiv.org/html/2612.15479) · [Source 2](https://arxiv.org/abs/2612.15479)

### FairACT

[Paper / report](https://arxiv.org/abs/2612.14847) · benchmark

Measures demographic associations at the action level and compares the underlying vision-language models.

**Protocol.** Simulator execution and image-only matched questions

**Limits.** Question interpretation and action scoring are different channels. Evidence is scoped to simulated scenarios.

[Source 1](https://arxiv.org/abs/2612.14847)

### PhAIL

[Paper / report](https://arxiv.org/abs/2612.16633) · benchmark-platform

Shared setups and adaptive scheduling compare controllers while estimating task and session effects.

**Protocol.** Physical Franka FR3 tabletop tasks with a four-minute time limit

**Limits.** Calibrated estimates depend on the fitted model and assignment of trials. Simulation calibration and physical results use separate task pools.

[Source 1](https://arxiv.org/html/2612.16633) · [Source 2](https://arxiv.org/abs/2612.16633)

### MIRACLE

[Paper / report](https://arxiv.org/abs/2612.16936) · [Official code](https://github.com/Alonso94/MIRACLE) · benchmark

Tests policies trained from observations across embodiments. MIRACLE-Real transfers policies from a calibrated simulation to a Franka Panda.

**Protocol.** Shared actionless demonstrations, varying control interfaces and initial states

**Limits.** An additional 120 physical stress trials are separate. Performance on reaching does not characterize contact-rich transfer.

[Source 1](https://arxiv.org/html/2612.16936) · [Source 2](https://arxiv.org/abs/2612.16936)

### WorldTruth

[Paper / report](https://arxiv.org/abs/2612.11851) · [Official code](https://github.com/worldtruth-benchmark/WorldTruth) · benchmark

Evaluates whether a model preserves the consequences of a failed action in its simulated future.

**Protocol.** Paired successful and failed simulated manipulations

**Limits.** Text and action conditioning have different applicable metrics. Fidelity scores cannot be read as control success.

[Source 1](https://arxiv.org/html/2612.11851) · [Source 2](https://arxiv.org/abs/2612.11851)

### LIBERO-Occ

[Paper / report](https://arxiv.org/abs/2606.10862) · [Official code](https://github.com/litsh/Libero-Occ) · benchmark

Varies visibility of the manipulated object, receptacle or both across 50 initial states per task.

**Protocol.** Four LIBERO suites with scene-induced occlusion

**Limits.** Use separate comparisons for observed images, imagined complementary views and ground-truth extra views. Preserve the original suite as a reference.

[Source 1](https://arxiv.org/html/2606.10862) · [Source 2](https://arxiv.org/abs/2606.10862)

## Remaining exact-report gaps

36 model identities still have no verified exact report. Family references and report links with unresolved checkpoint/date metadata are labeled separately in the full registry. A visible board entry or released checkpoint does not establish a formal report.

| Benchmark | Model | Open evidence question |
|---|---|---|
| robodojo | GigaBrain-0.8-WAM-Preview | The official board identifies this preview by name. No matching 0.8 preview report was verified. |
| robodojo | GO-3 Nano Preview | The adapter lists GE-Act 2.0 only as a method reference; no formal GO-3 Nano paper was verified. The Agent entry has an official protocol-exception marker and must be displayed separately. |
| robodojo | WALL-OSS-1.0-lite | The exact checkpoint card documents a Qwen3.5-based policy with keyframe retention and a residual action refiner. The complete report for this checkpoint remains unverified. |
| robodojo | PhysicalRSI | The official adapter README marks the paper as TBD. Original code and a board entry are available, but no formal report was verified. |
| robodojo | Simate-beta | The official adapter README does not provide a paper. |
| robodojo | Rex-M1 Preview | The official adapter README says the paper is unpublished. Referencing Xiaomi-Robotics-1 code does not establish a paper for this model. |
| robodojo | Liber-0 Preview | The official adapter README marks the paper as pending. |
| robodojo | Liber-0 Lite | The official adapter README marks the paper as pending. |
| robodojo | GPT-6-Astra | No original paper or formal report for the exact version has been verified. Retain the official model row as unresolved; marketing material does not substitute for a paper. |
| robodojo | DM0.5 | DM0 has a verified report (2602.14974), but no exact DM0.5 report was established. Do not assign the predecessor to this checkpoint. |
| robodojo | HWM-CogWAM | The official adapter README states that arXiv is not yet public; weights and implementation can be checked. |
| robodojo | DeepSeek-Flash | No original paper or formal report for the exact version has been verified. Retain the official model row as unresolved; marketing material does not substitute for a paper. |
| robodojo | GROOT-N1.7 | The current official README's Paper link points to GR00T N1 (2503.14734), not a dedicated N1.7 report. |
| robodojo | GPT-5.5 | No original paper or formal report for the exact version has been verified. Retain the official model row as unresolved; marketing material does not substitute for a paper. |
| robodojo | Spirit v1.5 | The official adapter README marks the paper as TBD. Retain the board row while awaiting verification of a formal source. |
| robodojo | HWM-0 Preview | The HWM-0 report Table 2 describes HWM-0 and reports 48.20 progress / 40.89% success. The official HWM-0 Preview row is a different checkpoint or protocol and remains unresolved. |
| robodojo | Q0-Preview | No original paper or formal report for the exact version has been verified. Retain the official model row as unresolved; marketing material does not substitute for a paper. |
| robodojo | Era0-Preview | No original paper or formal report for the exact version has been verified. Retain the official model row as unresolved; marketing material does not substitute for a paper. |
| robodojo | SenseNova-RoboRSI | The official repository distinguishes the 27B model release from a forthcoming RoboRSI technical report. The cited 2610.22471 empirical study does not establish an exact report for the later checkpoint. |
| robodojo | JoyAI-VL | The official adapter README provides no paper. A RoboDojo implementation based on HexaShell is not an independent report. |
| robodojo | Bagel-Robotics-1 | No original paper or formal report for the exact version has been verified. Retain the official model row as unresolved; marketing material does not substitute for a paper. |
| robodojo | Mibot-RUA | The official adapter README contains implementation/task-knowledge files only; no formal report was verified. |
| robodojo | WorldScape Policy 2.5-Preview | The public adapter verifies Policy 2 (2607.18840), but not an exact report for Policy 2.5-Preview. |
| robodojo | Era0 | No original paper or formal report for the exact version has been verified. Retain the official model row as unresolved; marketing material does not substitute for a paper. |
| robodojo | ME_Brain_RSI | No original paper or formal report for the exact version has been verified. Retain the official model row as unresolved; marketing material does not substitute for a paper. |
| robotwin | GalaxeaVLA | The board does not identify G0 versus G0.5. The upstream project now uses G0.5, which does not establish the identity of an older board checkpoint. |
| robotwin | OLA-Geo | No public paper or official report matching this exact model name was located. |
| robotwin | CloudRobo-WM-Preview | A formal CloudRobo-WM PDF with November 13 in its filename was found, but its correspondence to the Preview checkpoint remains uncertain; the entries stay separate. |
| robotwin | WorldLA | The adapter states that arXiv is unavailable. Its 20K cached frame anchors are derived supervision, not additional demonstrations; this is not an independently verified public paper. |
| robotwin | GO-3 Nano Preview | The adapter cites GE-Act 2.0 (2609.05588) only as a method reference; no evidence establishes it as the formal report for GO-3 Nano Preview. |
| robotwin | Awomo-0.6 | Only the formal Awomo-0.5 report was located. Its report or results must not be presented as Awomo-0.6; the exact 0.6 report remains unverified. |
| robotwin | Noe-0-Preview | No formal PDF or arXiv paper was located, and the blog does not establish an exact match to the December leaderboard version. Treat this as a research preview awaiting a paper, not formal paper News. |
| libero | GR00TN1.6 | No exact formal paper verified; do not infer company affiliation from community metadata |
| libero | 3DWMT-ABC (Full) | No exact formal paper verified; do not infer company affiliation from community metadata |
| robodojo | Logic-S0.5 | The official chart identifies the checkpoint and contributor. No exact formal report has been verified. |
| robodojo | WALL-WM-2.0-Preview | The author card describes a starting point for fine-tuning. The exact evaluated checkpoint and matching technical report remain unverified. |

Follow-up checks prioritize these identities and source conflicts. No missing report is filled with a predecessor solely to make the table look complete.
