# Model Reading Notes

Each record separates methods, evaluation conditions, and interpretation limits. Sources include original abstracts, project pages, and explicitly identified paper tables; these notes do not claim independent reproduction.

[Model landscape](model-landscape-2026.md) · [Complete paper catalog](../README.md#papers)

## GAS

[Generative Action Synthesis: Inferring Robot Actions from Kinematic Demonstrations](https://arxiv.org/abs/2612.17334) · 2026-12-10 · Official abstract and bibliographic record

Learns the gap between observed finger positions and joint commands from teleoperation, then samples residuals to label kinematic demonstrations.

**Interpretation limits.** Relabeling uses past and future observations. Hardware evaluation includes insertion, cap twisting and folding.


[Source 1](https://arxiv.org/abs/2612.17334)

## PhysHow

[PhysHow: Grounding Procedural Knowledge into Physical Experience](https://arxiv.org/abs/2612.17324) · 2026-12-10 · Official abstract and bibliographic record

Grounds written procedures in simulated physical experience that can guide an agent or supply demonstrations for training a policy.

**Interpretation limits.** The real tube-insertion example includes five trials per condition. Its small sample limits conclusions about general deployment.


[Source 1](https://arxiv.org/abs/2612.17324)

## CanonMimic

[CanonMimic: A Canonical Interface for Zero-Shot Motion Tracking on Unseen Humanoids](https://arxiv.org/abs/2612.17317) · 2026-12-10 · Official abstract and bibliographic record

Maps different humanoid bodies into canonical coordinates and uses differentiable world-model training across randomized morphologies.

**Interpretation limits.** The reported 94.4% tracking result covers 16 unseen humanoids. Physical transfer is not established by the reviewed abstract.


[Source 1](https://arxiv.org/abs/2612.17317)

## WarpGeo-VLA

[Warp Your View, Rethink Your Action: Geometry-Predictive VLA for Fine-Grained UAV Navigation](https://arxiv.org/abs/2612.17206) · 2026-12-10 · Official abstract and bibliographic record

Predicts future scene geometry from color observations and uses it to refine navigation actions for an aerial robot.

**Interpretation limits.** Navigation success and path agreement measure different properties. Results are specific to the evaluated aerial navigation suites.


[Source 1](https://arxiv.org/abs/2612.17206)

## PyRUA-Coder 1.0

[PyRUA-Coder 1.0: Towards a Real-Time Open-World Robot-Use Agent](https://arxiv.org/abs/2612.17172) · 2026-12-10 · Method and evaluation sections or original results tables

Encodes motion, function calls and memory in executable code with short semantic annotations. The agent learns from distilled examples and reinforcement learning in simulation.

**Interpretation limits.** RoboTwin uses an unseen robot and engine with five infeasible seeds removed. The unseen physical Franka test includes a separate external goal-image condition.

- **robotwin / PyRUA-Coder 1.0**: 57.1 Success (%); Primary · Zero-shot robot-use agent on an unseen robot; primary-table-checked; paper date 2026-12-10. Checked Tables 3 and 5. No RoboTwin adaptation. Five seeds per Aloha-AgileX task yielded 245 valid episodes after five expert-feasibility exclusions. Baseline policies from other work used different budgets. [Original results](https://arxiv.org/html/2612.17172)

[Source 1](https://arxiv.org/html/2612.17172) · [Source 2](https://arxiv.org/abs/2612.17172) · [Source 3](https://dagroup-pku.github.io/PyRUA-Lean/coder/)

## TouchMeter

[TouchMeter: Grounding Robotic Reward Models in Physical Interaction Events](https://arxiv.org/abs/2612.17163) · 2026-12-10 · Official abstract and bibliographic record

Trains reward models to recognize physical contact events and studies when optical tactile signals help distinguish subtle manipulation outcomes.

**Interpretation limits.** Color-only inference and tactile-assisted variants have different inputs. Reward ranking and downstream policy improvement use different metrics.


[Source 1](https://arxiv.org/abs/2612.17163)

## WM4VLA

[Real-Time VLAs with World Model Foresight](https://arxiv.org/abs/2612.17132) · 2026-12-10 · Method and evaluation sections or original results tables

Forecasts the visual observation at the start of the next action chunk while the robot executes its current commands. The policy plans from this forecast.

**Interpretation limits.** Inference includes the world model. Its latency extends the necessary forecast horizon. Simulated tasks and physical conveyor picking are evaluated separately.


[Source 1](https://arxiv.org/html/2612.17132) · [Source 2](https://arxiv.org/abs/2612.17132)

## L2M-RC

[L2M-RC: Calibration-Free Language-to-Motion Control under Hardware Variation via Residual Reinforcement Learning](https://arxiv.org/abs/2612.17077) · 2026-12-10 · Official abstract and bibliographic record

Parses natural language into motion commands and learns residual wheel-speed corrections from onboard observations across differing robot geometries.

**Interpretation limits.** The study separates command parsing accuracy from trajectory error on differential-drive hardware variants.


[Source 1](https://arxiv.org/abs/2612.17077)

## OpenSauce

[From My Robot to Yours: Turning Local Experience into Transferable Robot Skills](https://arxiv.org/abs/2612.17072) · 2026-12-10 · Official abstract and bibliographic record

Distills local robot development experience into reusable written skills and keeps platform-specific operations in separate interfaces.

**Interpretation limits.** Transfers across eight simulators and two physical embodiments involve adapting explicit skills. The receiving agent does not retrain model weights.


[Source 1](https://arxiv.org/abs/2612.17072)

## Re-noise-and-label

[Diagnose Before You Distill: Few-Step World-Action Models Without Training](https://arxiv.org/abs/2612.17052) · 2026-12-10 · Method and evaluation sections or original results tables

Corrects the noise level and conditioning label of predicted video latents before action generation to reduce inference steps without retraining.

**Interpretation limits.** The LingBot-VA study separates matched clean and randomized episodes from additional tasks. A one-step video prediction still runs at inference.

- **robotwin / LingBot-VA · re-noise-and-label**: 91.1 Success (%); Primary · Paired step correction, main task set; primary-table-checked; paper date 2026-12-10. Checked Table 2(a). One unguided video step and two action steps with a corrected noise level and label. 999 matched pairs in the main set. Released and uncorrected settings are reference values. [Original results](https://arxiv.org/html/2612.17052)
- **robotwin / LingBot-VA · re-noise-and-label**: 92.9 Success (%); Primary · Paired step correction, main task set; primary-table-checked; paper date 2026-12-10. Checked Table 2(a). One unguided video step and two action steps with a corrected noise level and label. 1,000 matched pairs in the main set. Released and uncorrected settings are reference values. [Original results](https://arxiv.org/html/2612.17052)
- **robotwin / LingBot-VA · re-noise-and-label**: 86.8 Success (%); Primary · Paired step correction, further task set; primary-table-checked; paper date 2026-12-10. Checked Table 2(a). One unguided video step and two action steps with a corrected noise level and label. 1,400 matched pairs in the further set. Released and uncorrected settings are reference values. [Original results](https://arxiv.org/html/2612.17052)
- **robotwin / LingBot-VA · re-noise-and-label**: 96.4 Success (%); Primary · Paired step correction, further task set; primary-table-checked; paper date 2026-12-10. Checked Table 2(a). One unguided video step and two action steps with a corrected noise level and label. 900 matched pairs in the further set. Released and uncorrected settings are reference values. [Original results](https://arxiv.org/html/2612.17052)

[Source 1](https://arxiv.org/html/2612.17052) · [Source 2](https://arxiv.org/abs/2612.17052)

## DoS-VLA

[DoS-VLA: Distilling Optimized Safety Policies into Vision-Language-Action Models](https://arxiv.org/abs/2612.17024) · 2026-12-10 · Official abstract and bibliographic record

Distills an adaptive teacher into a manipulation policy by weighting events in successful trajectories during flow matching.

**Interpretation limits.** Safe success and ordinary task success differ. The teacher and student evaluations use different information at execution.


[Source 1](https://arxiv.org/abs/2612.17024)

## MIRACLE

[MIRACLE: A Benchmark for Robot Imitation from Actionless Demonstrations under Embodiment Shift](https://arxiv.org/abs/2612.16936) · 2026-12-10 · Method and evaluation sections or original results tables

Reuses demonstrations without action labels across controllers and varies starting states to study imitation under changes of embodiment.

**Interpretation limits.** The main comparison crosses three tasks with three bodies. The 600 physical trials and an additional hardware stress test are reported separately.


[Source 1](https://arxiv.org/html/2612.16936) · [Source 2](https://arxiv.org/abs/2612.16936)

## MiDiVLA

[MiDiVLA: Pretraining Vision-Language-Action Models with Multi-Scale Decoupled Latent Actions from Internet Videos](https://arxiv.org/abs/2612.16918) · 2026-12-10 · Official abstract and bibliographic record

Extracts latent actions at multiple scales from unlabeled video and adapts the resulting representations using limited robot data.

**Interpretation limits.** Representation tests, simulated policy success and four physical Franka tasks measure different stages of transfer.


[Source 1](https://arxiv.org/abs/2612.16918)

## CodeScaff

[CodeScaff: From Agent-Written Programs to Zero-Shot Mobile Bimanual Visuomotor Policies](https://arxiv.org/abs/2612.16912) · 2026-12-10 · Method and evaluation sections or original results tables

Uses agent-written programs as temporary training support and learns where a teacher should correct a mobile bimanual student.

**Interpretation limits.** The student executes without the programs. Evaluation covers ten simulated tasks and six physical tasks with no further hardware training.


[Source 1](https://arxiv.org/html/2612.16912) · [Source 2](https://arxiv.org/abs/2612.16912) · [Source 3](https://123qwedsa123.github.io/CodeScaff/)

## REVEAL

[REVEAL: Agentic In-Hand Manipulation for Visual Exploration](https://arxiv.org/abs/2612.16866) · 2026-12-10 · Official abstract and bibliographic record

Selects in-hand object motions to expose new camera views for visual inspection.

**Interpretation limits.** Tests cover six simulated objects and four real objects. The value of a new view depends on the current grasp and occlusion.


[Source 1](https://arxiv.org/abs/2612.16866)

## ALTER

[Learn, Then Edit: LLM-Agent Weight-Space Programming for Continual VLA Learning](https://arxiv.org/abs/2612.16706) · 2026-12-10 · Official abstract and bibliographic record

Learns a task through low-rank adaptation and then lets a language-model agent edit policy weights to retain earlier tasks.

**Interpretation limits.** The reported transfer concerns sequential object changes. Direct parameter editing changes the deployed policy itself.


[Source 1](https://arxiv.org/abs/2612.16706)

## SHEAR

[SHEAR: Shaping Contact-Rich Assembly Policies with 1-DOF Compressive Force Feedback at Demonstration Time](https://arxiv.org/abs/2612.16675) · 2026-12-10 · Official abstract and bibliographic record

Returns a single component of compressive force to a demonstrator through a haptic control during contact-rich assembly.

**Interpretation limits.** The intervention targets demonstration collection. The reported reduction in stalling differs between human demonstrations and the trained policy.


[Source 1](https://arxiv.org/abs/2612.16675)

## BriLL

[BriLL: Bridging the Perception Gap in LiDAR Height Maps for Humanoid Locomotion](https://arxiv.org/abs/2612.16671) · 2026-12-10 · Official abstract and bibliographic record

Reconstructs terrain geometry across successive laser scans to give a humanoid locomotion policy more consistent elevation maps.

**Interpretation limits.** The study evaluates terrain perception and locomotion in simulation and on hardware. Stair geometry and scan history affect the results.


[Source 1](https://arxiv.org/abs/2612.16671)

## LoopROS

[LoopROS: A Deployable Embodied Recursive Self-Improvement Framework Based on Logical and Physical Constraints](https://arxiv.org/abs/2612.16642) · 2026-12-10 · Official abstract and bibliographic record

Combines logical constraints on robot execution with segmentwise trajectory refinement to limit accumulated error during repeated self-improvement.

**Interpretation limits.** The abstract reports 83.88 progress and 80.33% success on RoboDojo. No matching official row was identified in this snapshot, so the claimed rank remains unverified.


[Source 1](https://arxiv.org/abs/2612.16642)

## PhAIL

[PhAIL: Real-Robot Policy Benchmarking from First Principles](https://arxiv.org/abs/2612.16633) · 2026-12-10 · Method and evaluation sections or original results tables

Schedules shared physical trials by expected information gain and estimates calibrated completion rates while accounting for task and session effects.

**Interpretation limits.** The platform uses a pool of 289 DROID instructions. The physical study covers 266 of them. Calibrated completion with uncertainty differs from a raw average or simulation ranking.


[Source 1](https://arxiv.org/html/2612.16633) · [Source 2](https://arxiv.org/abs/2612.16633) · [Source 3](https://phail.ai/)

## ASRC

[Asynchronous Sim-Real Co-training for On-Policy Robot Learning with Limited Real Hardware](https://arxiv.org/abs/2612.16584) · 2026-12-10 · Official abstract and bibliographic record

Coordinates asynchronous simulation and physical rollouts with a latest-first buffer and corrects for delays between collection and policy updates.

**Interpretation limits.** Experiments on three physical tasks distinguish direct policy optimization from residual adaptation of a frozen π0.5 policy.


[Source 1](https://arxiv.org/abs/2612.16584)

## REUSE

[REUSE: REgrasping for USE in Task-Conditioned In-Hand Manipulation](https://arxiv.org/abs/2612.16579) · 2026-12-10 · Official abstract and bibliographic record

Learns when to change an in-hand grasp before using a tool and trains the policy with demonstrations of the intermediate manipulation.

**Interpretation limits.** The value of regrasping varies by tool. Wrist-view ablations and planner question accuracy measure different parts of the system.


[Source 1](https://arxiv.org/abs/2612.16579)

## AssetWeave

[AssetWeave: Closing the Asset-to-Data Loop for Contact-Rich Robot Learning](https://arxiv.org/abs/2612.16464) · 2026-12-10 · Official abstract and bibliographic record

Varies simulated asset mechanics and sensor readouts, then uses learner feedback to select informative contact experiments.

**Interpretation limits.** The reported gains concern simulated dynamics estimation and information recovery. Tactile resolution alone does not determine recovery quality.


[Source 1](https://arxiv.org/abs/2612.16464)

## FocalRoute

[FocalRoute: Where to Focus, What to Preserve for Visual Token Compression in Vision-Language-Action Models](https://arxiv.org/abs/2612.16444) · 2026-12-10 · Official abstract and bibliographic record

Routes selected visual tokens to the policy and compresses the remaining visual context to preserve information outside the main focus.

**Interpretation limits.** The comparisons use matched token budgets on a π0.5 backbone. Latency on an RTX 4090 depends on the implementation and hardware.


[Source 1](https://arxiv.org/abs/2612.16444)

## ReasonGrasp

[ReasonGrasp: Grounded Vision-Language Reasoning for Constraint-Aware and Multi-Stage Task-Oriented Grasping](https://arxiv.org/abs/2612.16436) · 2026-12-10 · Official abstract and bibliographic record

Grounds a visual reasoning model in segmented objects and geometric grasp candidates, then checks selected grasps with a learned stability predictor.

**Interpretation limits.** The evaluation separates 88 offline cases from 124 physical trials on a custom parallel robot.


[Source 1](https://arxiv.org/abs/2612.16436)

## TrackBack

[TrackBack: Improving Humanoid Motion Executability via Closed-Loop Execution Feedback](https://arxiv.org/abs/2612.16392) · 2026-12-10 · Official abstract and bibliographic record

Uses gradients from closed-loop execution through a learned world model to refine humanoid motion references anchored to the original pose estimates.

**Interpretation limits.** Tests across video inputs and tracking controllers address motion executability. The refined reference and the tracking controller have different roles.


[Source 1](https://arxiv.org/abs/2612.16392)

## Unified-RUA

[Unified-RUA: Unifying Multimodal Reasoning and Continuous Trajectory Generation in a Robot-Use Agent](https://arxiv.org/abs/2612.16356) · 2026-12-10 · Method and evaluation sections or original results tables

Uses a dedicated output sub-vocabulary to decode continuous trajectory chunks in one pass while retaining language and tool outputs.

**Interpretation limits.** The four-suite LIBERO test uses color images and offline supervised training. Bimanual trajectory windows, live execution and stale-state recovery are distinct tests.

- **libero / Unified-RUA-4B**: 95.4 Success (%); Primary · Four-suite color-only robot-use agent; primary-table-checked; paper date 2026-12-10. Checked Section 4 and Table 1. 2,000 episodes with an offline supervised agent using color images, no external 3D tools and direct continuous action chunks. [Original results](https://arxiv.org/html/2612.16356)

[Source 1](https://arxiv.org/html/2612.16356) · [Source 2](https://arxiv.org/abs/2612.16356)

## STARFlow Policy

[STARFlow Policy: Learning Robot Actions with Normalizing Flows](https://arxiv.org/abs/2612.16334) · 2026-12-10 · Method and evaluation sections or original results tables

Alternates temporal order in invertible autoregressive flow blocks to model robot action chunks and compute conditional likelihoods.

**Interpretation limits.** One checkpoint covers nominal and perturbed LIBERO. RoboTwin results depend on demonstration diversity and plan generation. The RoboDojo run was conducted by the authors.

- **libero / STARFlow Policy**: 98.35 Success (%); Primary · Single checkpoint across nominal and Plus; primary-table-checked; paper date 2026-12-10. Checked Tables 1 and 6. Table 1 reports 1,967 of 2,000 episodes as 98.35%. Table 6 rounds the same result to 98.4%. [Original results](https://arxiv.org/html/2612.16334)
- **libero-plus / STARFlow Policy**: 72.6 Success (%); Primary · Seven perturbations, nominal checkpoint; primary-table-checked; paper date 2026-12-10. Checked Table 7. Same checkpoint as nominal LIBERO. The overall figure is computed across instances. [Original results](https://arxiv.org/html/2612.16334)
- **robodojo / STARFlow Policy**: 11.31 Task progress score; Primary · Paper-only simulation policy; primary-table-checked; paper date 2026-12-10. Full success rate: 6.79%. Checked Table 17. The authors evaluated their own policy in simulation and cited November 22 reference rows. No board rank assigned. [Original results](https://arxiv.org/html/2612.16334)
- **robotwin / STARFlow Policy · clean**: 67.2 Success (%); Primary · STARFlow Clean training, actions only; primary-table-checked; paper date 2026-12-10. Checked Tables 1 and 3. Clean training, actions only. The authors train jointly on 50 ALOHA-AgileX tasks with 50 clean demonstrations per task. The plan ablation uses ten test episodes per task per split. [Original results](https://arxiv.org/html/2612.16334)
- **robotwin / STARFlow Policy · clean**: 8.8 Success (%); Primary · STARFlow Clean training, actions only; primary-table-checked; paper date 2026-12-10. Checked Tables 1 and 3. Clean training, actions only. The authors train jointly on 50 ALOHA-AgileX tasks with 50 clean demonstrations per task. The plan ablation uses ten test episodes per task per split. [Original results](https://arxiv.org/html/2612.16334)
- **robotwin / STARFlow Policy · plans**: 72 Success (%); Primary · STARFlow Clean training, generated plans; primary-table-checked; paper date 2026-12-10. Checked Table 3. Clean training, generated plans. The authors train jointly on 50 ALOHA-AgileX tasks with 50 clean demonstrations per task. The plan ablation uses ten test episodes per task per split. [Original results](https://arxiv.org/html/2612.16334)
- **robotwin / STARFlow Policy · plans**: 10.8 Success (%); Primary · STARFlow Clean training, generated plans; primary-table-checked; paper date 2026-12-10. Checked Table 3. Clean training, generated plans. The authors train jointly on 50 ALOHA-AgileX tasks with 50 clean demonstrations per task. The plan ablation uses ten test episodes per task per split. [Original results](https://arxiv.org/html/2612.16334)
- **robotwin / STARFlow Policy · augmented**: 91.8 Success (%); Primary · STARFlow Clean and randomized training, actions only; primary-table-checked; paper date 2026-12-10. Checked Table 1. Clean and randomized training, actions only. The authors train jointly on 50 ALOHA-AgileX tasks with 50 clean demonstrations per task. Training adds 500 randomized demonstrations per task. [Original results](https://arxiv.org/html/2612.16334)
- **robotwin / STARFlow Policy · augmented**: 88.6 Success (%); Primary · STARFlow Clean and randomized training, actions only; primary-table-checked; paper date 2026-12-10. Checked Table 1. Clean and randomized training, actions only. The authors train jointly on 50 ALOHA-AgileX tasks with 50 clean demonstrations per task. Training adds 500 randomized demonstrations per task. [Original results](https://arxiv.org/html/2612.16334)

[Source 1](https://arxiv.org/html/2612.16334) · [Source 2](https://arxiv.org/abs/2612.16334) · [Source 3](https://starflow-policy.github.io/)

## SAVER

[SAVER: Leveraging Successful Demonstrations for Anomaly Diagnosis and Factor-Guided VLA Execution Recovery](https://arxiv.org/abs/2612.16278) · 2026-12-10 · Official abstract and bibliographic record

Uses successful demonstrations to identify abnormal execution factors and guide local corrections while keeping the policy frozen.

**Interpretation limits.** Anomaly discrimination and recovered task success use different metrics. Simulation and physical recovery trials are separate.


[Source 1](https://arxiv.org/abs/2612.16278)

## INOVG

[Interactive Navigation for Open-Vocabulary Object Goals in Cluttered Environments](https://arxiv.org/abs/2612.16268) · 2026-12-10 · Official abstract and bibliographic record

Plans selective interactions with objects that block paths to open-vocabulary navigation goals in cluttered spaces.

**Interpretation limits.** The physical mobile manipulation examples probe sensing and mapping errors. The simulation tests measure navigation under obstruction.


[Source 1](https://arxiv.org/abs/2612.16268)

## Equation-Based Dynamics

[Equations, Not Networks: LLM-Written Robot Models for Data-Efficient Control from One Video](https://arxiv.org/abs/2612.16265) · 2026-12-10 · Official abstract and bibliographic record

Generates symbolic dynamics from a demonstration video and estimates the parameters from recorded interactions for closed-loop control.

**Interpretation limits.** The authors compare a neural ensemble trained on matched recordings. Prediction error on recorded states and control performance on newly visited states differ.


[Source 1](https://arxiv.org/abs/2612.16265)

## Reflexshield

[Reflexshield: force-estimated action blending for compliant humanoid control](https://arxiv.org/abs/2612.16264) · 2026-12-10 · Official abstract and bibliographic record

Estimates interaction forces from proprioceptive history and blends a frozen locomotion policy with a relaxed joint target.

**Interpretation limits.** The simulation and hardware experiments address response to contact, suspension and release under the tested conditions.


[Source 1](https://arxiv.org/abs/2612.16264)

## GeoAlign-WAM

[GeoAlign-WAM: A 4D World Action Model for Generalizable and Robust Robot Manipulation Using Video Foundation Prior](https://arxiv.org/abs/2612.16256) · 2026-12-10 · Method and evaluation sections or original results tables

Combines color images and robot-frame pointmaps. During training, an auxiliary action prediction from future latents must agree with the current action expert.

**Interpretation limits.** Deployment removes the future branch and auxiliary head while retaining the geometric input. Nominal, perturbed and occluded suites are separate from three physical tasks.

- **libero / GeoAlign-WAM**: 97.4 Success (%); Primary · Four suites with pointmap inputs; primary-table-checked; paper date 2026-12-10. Checked Tables 2–3. The 6.3B model receives images and pointmaps. The aggregate follows Table 2 and suite values follow Table 3. [Original results](https://arxiv.org/html/2612.16256)
- **libero-plus / GeoAlign-WAM**: 81 Success (%); Primary · Pointmap inputs under seven perturbations; primary-table-checked; paper date 2026-12-10. Checked Table 2. Overall LIBERO-Plus result with geometry-action alignment during training. The auxiliary future head is removed for execution. [Original results](https://arxiv.org/html/2612.16256)
- **libero-occ / GeoAlign-WAM**: 83.1 Success (%); Primary · Occlusion with pointmap inputs; primary-table-checked; paper date 2026-12-10. Checked Table 4. Four-suite occlusion evaluation using robot-frame pointmaps alongside color images. [Original results](https://arxiv.org/html/2612.16256)

[Source 1](https://arxiv.org/html/2612.16256) · [Source 2](https://arxiv.org/abs/2612.16256) · [Source 3](https://lzrbit.github.io/GeoAlign-WAM/)

## Emelia

[Emelia: An Exploration-Mastery-Distillation Loop for Generalizable Humanoid Locomanipulation](https://arxiv.org/abs/2612.16207) · 2026-12-10 · Official abstract and bibliographic record

Expands a humanoid reference library with exploration, checks mastery and distills the expanded behaviors into a deployable policy.

**Interpretation limits.** The three-round coverage study and the final Unitree G1 trials use different denominators. The distilled policy completed 122 of 128 physical trials across six tasks.


[Source 1](https://arxiv.org/abs/2612.16207)

## Spatial Risk Memory

[Spatially-Grounded Lifelong Memory for Safe Task Planning of Embodied Agents](https://arxiv.org/abs/2612.16165) · 2026-12-10 · Official abstract and bibliographic record

Stores hazards at persistent spatial locations and retrieves them when an embodied planner revisits a scene or needs to replan.

**Interpretation limits.** The experiments distinguish task completion, safe completion and violation frequency in simulation and on physical robots.


[Source 1](https://arxiv.org/abs/2612.16165)

## VSAS

[Visual State-Attention Stagnation for Detecting and Escaping VLA Failures](https://arxiv.org/abs/2612.16143) · 2026-12-10 · Official abstract and bibliographic record

Detects stalled execution from stagnant visual attention and amplifies visual state changes to help the policy escape repeated actions.

**Interpretation limits.** Detection and recovery are evaluated separately on four policies. Tests include distribution shifts and a real robot.


[Source 1](https://arxiv.org/abs/2612.16143)

## Live Imitation

[Live Imitation: Robot Learning in Minutes](https://arxiv.org/abs/2612.16126) · 2026-12-10 · Method and evaluation sections or original results tables

Trains from scratch while a human intervenes and refreshes the deployed policy at every query, including during an episode.

**Interpretation limits.** The authors time nine physical bimanual tasks from robot startup. The optional residual reinforcement learning stage uses the collected experience separately.


[Source 1](https://arxiv.org/html/2612.16126) · [Source 2](https://arxiv.org/abs/2612.16126) · [Source 3](https://aneeshers.github.io/live-imitation/video/)

## IGAC

[How Far Next: Interaction-Guided Adaptive Action Chunking for Vision-Language-Action Policies](https://arxiv.org/abs/2612.16123) · 2026-12-10 · Official abstract and bibliographic record

Combines disagreement between candidate actions with gripper and wrist feedback to choose how much of each action chunk to execute.

**Interpretation limits.** The execution horizon depends on the estimated interaction phase. The results do not establish a single optimal fixed horizon.


[Source 1](https://arxiv.org/abs/2612.16123)

## ExFlow

[ExFlow: Learning Executable Control Plans through Rollout-Grounded Training across Diverse World Models](https://arxiv.org/abs/2612.16079) · 2026-12-10 · Official abstract and bibliographic record

Learns compact executable control plans through world-model rollouts and fits a goal-conditioned flow to generate candidate plans.

**Interpretation limits.** The reported speedups measure batched online inference on four tasks. The five-task success average and additional world-model variants have separate scopes.


[Source 1](https://arxiv.org/abs/2612.16079)

## OnCue

[OnCue: Reusing a Humanoid Whole-Body Policy for Precision Manipulation](https://arxiv.org/abs/2612.16075) · 2026-12-10 · Official abstract and bibliographic record

Feeds counterfactual arm joint states to a frozen whole-body policy so a separate controller can execute precise arm movements.

**Interpretation limits.** The manipulation controller changes the joint feedback supplied to the policy while retaining physical inertial measurements. Billiards on hardware is separate from the simulated tasks.


[Source 1](https://arxiv.org/abs/2612.16075)

## BodyHarness

[BodyHarness: An Efficient Path Toward General-Purpose Humanoid Autonomy](https://arxiv.org/abs/2612.16041) · 2026-12-10 · Method and evaluation sections or original results tables

Pairs a pretrained visual planner with motor experts optimized through differentiable world-model rollouts. The planner can preview a proposed motion and revise motor tokens.

**Interpretation limits.** Motion preview is selective. The paper reports 96.7% in simulation and 85% on hardware under different test conditions.


[Source 1](https://arxiv.org/html/2612.16041) · [Source 2](https://arxiv.org/abs/2612.16041)

## UMI Pose Noise

[When Does Tracking Error Matter in UMI? An Empirical Study of Pose Noise and Manipulation Performance](https://arxiv.org/abs/2612.16040) · 2026-12-10 · Official abstract and bibliographic record

Compares tracking systems for handheld manipulation demonstrations and injects pose noise to isolate its effect on learned control.

**Interpretation limits.** The noise sweeps separate relative motion errors from absolute pose errors. The reported tolerances depend on the manipulation task.


[Source 1](https://arxiv.org/abs/2612.16040)

## FORM-HOI

[FORM-HOI: A Large-Scale 4D Dataset and Markerless Pipeline for Human-Object Interactions](https://arxiv.org/abs/2612.15683) · 2026-12-09 · Official abstract and bibliographic record

Reconstructs four-dimensional human and object motion without markers to supply interaction data for embodied learning.

**Interpretation limits.** The dataset covers 43.6 hours, 50 participants and 96 objects. The reported robot transfer evidence is from simulation.


[Source 1](https://arxiv.org/abs/2612.15683)

## WorldTruth

[WorldTruth: Benchmarking Failure Fidelity in Robotic World Models](https://arxiv.org/abs/2612.11851) · 2026-12-07 · Method and evaluation sections or original results tables

Constructs failed manipulation episodes and tests whether world models preserve the failure when predicting what happens next.

**Interpretation limits.** The benchmark distinguishes action-conditioned and text-conditioned generation. Its 506 templates measure prediction fidelity across 50 tasks.


[Source 1](https://arxiv.org/html/2612.11851) · [Source 2](https://arxiv.org/abs/2612.11851)

## G0.7

[G0.7: Scaling Up a Fast World Action Model with Long Context](https://arxiv.org/abs/2611.31822) · 2026-11-24 · Method and evaluation sections or original results tables

Caches observation latents for up to five minutes and trains on future video and actions. Fast mode skips video generation at deployment. Inverse dynamics mode can generate future video from the same weights.

**Interpretation limits.** Section 4 reports separate benchmark fine-tunes. Figure 7 gives a RoboDojo progress score of 41.46 and a clean-to-random RoboTwin success rate of 79.4%. The combined LIBERO measure includes three perturbation suites.


[Source 1](https://www.galaxea-ai.com/images/g07-model-v1/Galaxea_G0_7.pdf) · [Source 2](https://arxiv.org/abs/2611.31822) · [Source 3](https://www.galaxea-ai.com/en/model-g07.html) · [Source 4](https://www.galaxea-ai.com/en/news/galaxea-g07.html)

## LIBERO-Occ

[LIBERO-Occ: Evaluating and Improving Vision-Language-Action Models under Scene-Induced Occlusion via Viewpoint Imagination](https://arxiv.org/abs/2606.10862) · 2026-06-09 · Method and evaluation sections or original results tables

Tests occlusion of manipulated objects and receptacles. Viewpoint Imagination predicts a complementary view at inference and combines it with the observed image for control.

**Interpretation limits.** An imagined view and a ground-truth complementary view use different information. Compare methods by target and severity as well as overall success.

- **libero / Viewpoint Imagination**: 90.75 Success (%); Primary · Original with imagined complementary view; primary-table-checked; paper date 2026-06-09. Checked Table 2, Ours row. Original evaluation with a generated view. The ground-truth complementary view baseline is excluded. [Original results](https://arxiv.org/html/2606.10862)
- **libero-occ / Viewpoint Imagination**: 65.05 Success (%); Primary · Occluded with imagined complementary view; primary-table-checked; paper date 2026-06-09. Checked Table 2, Ours row. Occluded evaluation with a generated view. The ground-truth complementary view baseline is excluded. [Original results](https://arxiv.org/html/2606.10862)

[Source 1](https://arxiv.org/html/2606.10862) · [Source 2](https://arxiv.org/abs/2606.10862)

## HWM-0

[HWM-0 Technical Report: Scaling Robot Learning through Unified World Modeling](https://horizonrobotics.github.io/HWM/assets/hwm-0-technical-report-preview.pdf) · 2026-12-10 · Method and evaluation sections or original results tables

Learns embodied understanding, future video and shared task-space actions from egocentric video, real robot data and simulation.

**Interpretation limits.** The official full technical draft is labeled a preview. The report model and leaderboard HWM-0 Preview have different scores; external planning and standalone policies are separate.

- **robodojo / HWM-0**: 48.2 Task progress score; Primary · HWM-0 technical-report policy; primary-table-checked; paper date 2026-12-10. Full success rate: 40.89%. Checked Table 2. Report checkpoint policy with five equally weighted categories and three seeds. Distinct from the board label HWM-0 Preview. [Original results](https://horizonrobotics.github.io/HWM/assets/hwm-0-technical-report-preview.pdf)
- **robotwin / HWM-0**: 93.08 Success (%); Primary · HWM-0 clean-demonstration fine-tune; primary-table-checked; paper date 2026-12-10. Checked Table 6. Training on Clean demonstrations. The Clean and Random evaluation splits are separate. [Original results](https://horizonrobotics.github.io/HWM/assets/hwm-0-technical-report-preview.pdf)
- **robotwin / HWM-0**: 89.62 Success (%); Primary · HWM-0 clean-demonstration fine-tune; primary-table-checked; paper date 2026-12-10. Checked Table 6. Training on Clean demonstrations. Random layout and appearance evaluation. [Original results](https://horizonrobotics.github.io/HWM/assets/hwm-0-technical-report-preview.pdf)
- **libero-plus / HWM-0**: 94.5 Success (%); Primary · HWM-0 seven-category macro average; primary-table-checked; paper date 2026-12-10. Checked Table 8. Equal-weight mean across seven perturbations. The report also records a source-reported aggregate of 94.2% with different weighting. [Original results](https://horizonrobotics.github.io/HWM/assets/hwm-0-technical-report-preview.pdf)

[Source 1](https://horizonrobotics.github.io/HWM/assets/hwm-0-technical-report-preview.pdf) · [Source 2](https://horizonrobotics.github.io/HWM/) · [Source 3](https://github.com/HorizonRobotics/HWM/commit/c250044d22c196454d925ee6c8e5ad701993c8fa) · [Source 4](https://github.com/HorizonRobotics/HWM/commit/1a7f3770a58c3701a25dd1177054421b55a381e2)

## RobotArena∞ 360

[RobotArena∞ 360: Open-World Robot Evaluation with Simulation-Native Agentic Scoring](https://arxiv.org/abs/2612.15479) · 2026-12-09 · Method and evaluation sections or original results tables

Reconstructs interactive simulation scenes from robot images and compiles task milestones into deterministic state-based scoring programs.

**Interpretation limits.** Twenty reconstructed scenes and six evaluated policies provide simulation evidence. Lighting, controllers and latency affect real-world agreement.


[Source 1](https://arxiv.org/html/2612.15479) · [Source 2](https://arxiv.org/abs/2612.15479)

## Phycoder

[Phycoder: Physical Coding Model via Efficient Reinforcement Learning for Generalizable and Native Robot-Use](https://arxiv.org/abs/2612.15470) · 2026-12-09 · Method and evaluation sections or original results tables

Trains native robot tool use through online reinforcement learning over fixed-size visual states and structured execution receipts.

**Interpretation limits.** The nominal result uses all 40 tasks and held-out initial states. Robustness is zero-shot on LIBERO-Plus. Both results concern a robot-use agent.

- **libero / Phycoder**: 75 Success (%); Primary · Four-suite robot-use agent; primary-table-checked; paper date 2026-12-09. Checked Section 4 and Table 1. Robot-use agent trained jointly on 40 tasks with binary simulation rewards. Evaluated on held-out initial states with an equal-suite macro average. [Original results](https://arxiv.org/html/2612.15470)
- **libero-plus / Phycoder**: 72.5 Success (%); Primary · Zero-shot robot-use agent; primary-table-checked; paper date 2026-12-09. Checked Table 1. Zero-shot robustness evaluation of the same robot-use agent trained in nominal LIBERO. [Original results](https://arxiv.org/html/2612.15470)

[Source 1](https://arxiv.org/html/2612.15470) · [Source 2](https://arxiv.org/abs/2612.15470)

## Robot Daily Exam

[Robot Daily Exam: Benchmarking Self-Improving Robot-Use Agents in Daily Work](https://arxiv.org/abs/2612.15352) · 2026-12-09 · Method and evaluation sections or original results tables

Measures cross-day robot-agent adaptation with persistent physical state, simulated users and reusable notes or robot control code.

**Interpretation limits.** Simulation covers six workplaces with ten consecutive days each. User-simulator judgments can overestimate physically verified completion.


[Source 1](https://arxiv.org/html/2612.15352) · [Source 2](https://arxiv.org/abs/2612.15352)

## DEPO

[Efficient Real-World RL Post-Training in OOD Environments](https://arxiv.org/abs/2612.15351) · 2026-12-09 · Official abstract and bibliographic record

Reuses source demonstrations to learn task dynamics and value signals that guide physical reinforcement learning after a change in task setup.

**Interpretation limits.** Target results cover two contact-rich tasks with no added demonstrations in their target configurations.


[Source 1](https://arxiv.org/abs/2612.15351)

## Steer-S1

[Steer-S1: Scaling World-Action Models via Steerability Pretraining](https://arxiv.org/abs/2612.15277) · 2026-12-09 · Method and evaluation sections or original results tables

Pretrains a world-action model with goal, target box and end-effector trajectory guidance supplied by an external vision-language model.

**Interpretation limits.** Standalone and externally guided control are separate. The RoboDojo comparison weights five evaluation categories equally.

- **robodojo / Steer-S1 · guided**: 41.67 Task progress score; Primary · Guided world-action policy; primary-table-checked; paper date 2026-12-09. Full success rate: 34.24%. Checked Section 4 and Table 2. External GPT-6.1 Terra System 2 supplies guidance with medium reasoning effort. Five categories have equal weight. [Original results](https://arxiv.org/html/2612.15277)

[Source 1](https://arxiv.org/html/2612.15277) · [Source 2](https://arxiv.org/abs/2612.15277)

## LoNG

[LoNG: Learning Unified Humanoid Locomotion, Navigation, and Gaze](https://arxiv.org/abs/2612.15247) · 2026-12-09 · Official abstract and bibliographic record

Learns locomotion, route choice and gaze jointly with separate balance and navigation objectives and hindsight supervision for gaze.

**Interpretation limits.** The simulated point-goal comparison and physical demonstrations on stairs use distinct evidence.


[Source 1](https://arxiv.org/abs/2612.15247)

## RoboExam

[RoboExam: A Shared-Task Benchmark for Robotic Components and Systems](https://arxiv.org/abs/2612.15228) · 2026-12-09 · Method and evaluation sections or original results tables

Evaluates robot agents, world predictors and policies on shared manipulation cases with component-specific inputs and metrics.

**Interpretation limits.** The 24 tasks comprise 17 inherited and seven new tasks. Simulator conditions and physical deployment use different protocols.


[Source 1](https://arxiv.org/html/2612.15228) · [Source 2](https://arxiv.org/abs/2612.15228)

## Genius-Holo

[Genius-Holo: Unified Robot Learning with Semantic World Prediction](https://arxiv.org/abs/2612.15208) · 2026-12-09 · Official abstract and bibliographic record

Trains semantic understanding, future video and control jointly with a temporally consistent visual autoencoder and separate generation tower.

**Interpretation limits.** The system supports independent or joint video and action generation. Four real tasks form a separate evaluation.


[Source 1](https://arxiv.org/abs/2612.15208)

## DejaWorld

[DejaWorld: Scaling Action-Conditioned World Models through In-Context Dynamics Grounding](https://arxiv.org/abs/2612.15199) · 2026-12-09 · Official abstract and bibliographic record

Adapts action-conditioned video prediction with relevant video-action context examples at inference without parameter updates.

**Interpretation limits.** The controller uses visual previews of candidate actions. Prediction quality and downstream execution are separate evaluations.


[Source 1](https://arxiv.org/abs/2612.15199)

## Atom-0.5

[Atom-0.5: Continual Pretraining of World Action Models from Human Egocentric and Robot Data](https://arxiv.org/abs/2612.15177) · 2026-12-09 · Official abstract and bibliographic record

Continually pretrains interacting video and action experts on screened human and robot experience and stores subtask observations for long-horizon control.

**Interpretation limits.** The authors describe 14 data sources and a replay fraction. The abstract does not enumerate the sources or isolate all prediction modes.


[Source 1](https://arxiv.org/abs/2612.15177)

## RoboLive

[RoboLive: Real-Time Robot Manipulation with Vision Language Models through Latent Grounding](https://arxiv.org/abs/2612.15093) · 2026-12-09 · Official abstract and bibliographic record

Reads continuous targets from frozen vision-language attention features and combines event-driven plan composition with a 20 Hz controller.

**Interpretation limits.** Unpaused simulation changes the timing comparison. A learned attention probe and the reported physical transfer have separate evidence.


[Source 1](https://arxiv.org/abs/2612.15093)

## Lend Me Your Hands

[Lend Me Your Hands: Exploring Egocentric-Only Pretraining of World Action Models](https://arxiv.org/abs/2612.15069) · 2026-12-09 · Official abstract and bibliographic record

Isolates egocentric pretraining choices and compares human-video and robot pretraining with a fixed robot post-training protocol.

**Interpretation limits.** The sample-matched comparison uses different hour totals. Egocentric-only describes pretraining and both methods use robot post-training.


[Source 1](https://arxiv.org/abs/2612.15069)

## SpecRUA

[SpecRUA: Speculative Robot-Use Agents](https://arxiv.org/abs/2612.14929) · 2026-12-09 · Method and evaluation sections or original results tables

Overlaps speculative read-only tool calls and action follow-up queries with deliberation and execution while the target agent commits actions.

**Interpretation limits.** Simulation splits have 240 and 150 cases. Estimated latency and raw wall-clock time appear in separate tables.

- **libero-pro / SpecRUA**: 87.9 Success (%); Primary · SpecRUA paired Agent split; primary-table-checked; paper date 2026-12-09. Checked Section 3 and Table 1. Matched case and seed comparison with ORA. Estimated latency is 644.2 seconds; raw wall-clock time is reported separately. [Original results](https://arxiv.org/html/2612.14929)
- **robotwin / SpecRUA**: 80.7 Success (%); Primary · SpecRUA paired Agent split; primary-table-checked; paper date 2026-12-09. Checked Section 3 and Table 1. Matched case and seed comparison with ORA. This robot-use agent split is separate from the official challenge board. Estimated latency is 941.6 seconds. [Original results](https://arxiv.org/html/2612.14929)

[Source 1](https://arxiv.org/html/2612.14929) · [Source 2](https://arxiv.org/abs/2612.14929) · [Source 3](https://lamda-effml.github.io/blogs/specrua/)

## DAGR-WAM

[DAGR-WAM: Delayed Action-Gradient Release for World Action Models](https://arxiv.org/abs/2612.14879) · 2026-12-09 · Official abstract and bibliographic record

Delays action-loss gradients into a visual backbone during joint training so its world representation can first adapt to the environment.

**Interpretation limits.** Comparisons using different reproduced ImageWAM backbone sizes represent separate configurations.


[Source 1](https://arxiv.org/abs/2612.14879)

## FAWN

[FAWN: Future-Aligned World-Model Navigation](https://arxiv.org/abs/2612.14854) · 2026-12-09 · Official abstract and bibliographic record

Decodes goal-conditioned latent predictions directly into navigation waypoints without rendering predicted RGB frames.

**Interpretation limits.** The inference protocol supplies a goal image. Success on Habitat depends on the selected distance threshold.


[Source 1](https://arxiv.org/abs/2612.14854)

## FairACT

[FairACT: Evaluating Demographic Fairness in Vision-Language-Action Models](https://arxiv.org/abs/2612.14847) · 2026-12-09 · Official abstract and bibliographic record

Measures demographic associations in executed robot-policy actions using matched simulated questions and image-only reasoning comparisons.

**Interpretation limits.** The 200 questions form seven simulator-based categories. Action interpretation and text answer scoring use distinct pathways.


[Source 1](https://arxiv.org/abs/2612.14847)

## PAD-WAM

[PAD-WAM: Predict As Needed in World Action Model](https://arxiv.org/abs/2612.14844) · 2026-12-09 · Method and evaluation sections or original results tables

Learns to route action chunks through future visual prediction selectively, using a direct path for chunks where prediction adds little.

**Interpretation limits.** Original four-suite LIBERO and seven-perturbation LIBERO-Plus are reported separately. The deployed policy uses no embodied pretraining.

- **libero / PAD-WAM**: 98.2 Success (%); Primary · PAD four-suite policy; primary-table-checked; paper date 2026-12-09. Checked Table 2. Four nominal suites. The PAD entry uses selective prediction and no embodied pretraining. [Original results](https://arxiv.org/html/2612.14844)
- **libero-plus / PAD-WAM**: 73.7 Success (%); Primary · PAD seven perturbations; primary-table-checked; paper date 2026-12-09. Checked Table 1. Seven distribution shifts, using the PAD policy without embodied pretraining. [Original results](https://arxiv.org/html/2612.14844)

[Source 1](https://arxiv.org/html/2612.14844) · [Source 2](https://arxiv.org/abs/2612.14844)

## Embodied Priors for Coding Agents

[Loss Goes Down, the Robot Picks the Wrong Bowl: Embodied Priors Make Coding Agents Lifelong Robot Learners](https://arxiv.org/abs/2612.14682) · 2026-12-09 · Official abstract and bibliographic record

Supplies embodied priors to a coding agent that updates continual robot training and diagnoses behavioral regressions.

**Interpretation limits.** The work studies learned-policy updates. Lower training loss alone does not establish retained physical skills.


[Source 1](https://arxiv.org/abs/2612.14682)

## RoboEscape

[RoboEscape: A Physical Escape-Room Benchmark for Diagnosing Dual-System VLAs](https://arxiv.org/abs/2612.14646) · 2026-12-09 · Method and evaluation sections or original results tables

Measures failure in planning, execution and combined control with chained simulated escape-room puzzles.

**Interpretation limits.** Puzzle discovery and diagnostic tests use an Isaac Sim mobile manipulator. Individual policy checkpoints were tested on 11 puzzles.


[Source 1](https://arxiv.org/html/2612.14646) · [Source 2](https://arxiv.org/abs/2612.14646)

## PRUDENT-Nav

[PRUDENT-Nav: A Deliberative Harness for Reliable Lifelong Embodied Navigation](https://arxiv.org/abs/2612.14496) · 2026-12-09 · Official abstract and bibliographic record

Verifies candidate goal evidence before committing to navigation and accumulates experience across successive goals.

**Interpretation limits.** Lifelong evaluation depends on persistent scene memory and the specific goal sequences.


[Source 1](https://arxiv.org/abs/2612.14496)

## EDIT

[Large Language Models Can Edit Robot Policies in Weight Space](https://arxiv.org/abs/2612.14417) · 2026-12-09 · Official abstract and bibliographic record

Edits deployed locomotion policy weights using a language model without gradient-based retraining.

**Interpretation limits.** Fault recovery evidence is from simulated locomotion. This changes policy weights directly.


[Source 1](https://arxiv.org/abs/2612.14417)

## RoboMemo

[RoboMemo: Semantic-Guided Online Memory for Long-Horizon Vision-Language-Action Policies](https://arxiv.org/abs/2612.14388) · 2026-12-09 · Method and evaluation sections or original results tables

Anticipates semantic events from action chunks and records evidence-grounded memory that supplies a subgoal and image keyframe.

**Interpretation limits.** RoboMME, RMBench and RoboMemArena use distinct demonstrations, embodiments and metrics. Four physical tasks form a separate evaluation.


[Source 1](https://arxiv.org/html/2612.14388) · [Source 2](https://arxiv.org/abs/2612.14388) · [Source 3](https://microsoft.github.io/robomemo/)

## Dataset as Policy

[Dataset as Policy: Generalizing Dexterity through Agentic Composition](https://arxiv.org/abs/2612.14378) · 2026-12-09 · Official abstract and bibliographic record

Builds a reusable graph of contact-motion snippets from teleoperation and composes fitted snippets into dexterous control programs.

**Interpretation limits.** Physical evaluation covers a small task set with stereo and tactile inputs. Separate downstream policy training uses verified executions.


[Source 1](https://arxiv.org/abs/2612.14378)

## MobileRUA

[MobileRUA: An Agent Framework for Household Mobile Manipulation](https://arxiv.org/abs/2612.14377) · 2026-12-09 · Method and evaluation sections or original results tables

Combines reachability overlays, online spatial mapping and hierarchical action primitives for household navigation and bimanual manipulation.

**Interpretation limits.** The 100-task household simulation and 37-task robot-agent protocol use different aggregate metrics.


[Source 1](https://arxiv.org/html/2612.14377) · [Source 2](https://arxiv.org/abs/2612.14377) · [Source 3](https://kaname-madoka18.github.io/mobilerua-page/)

## TACT

[TACT: Tactile Adaptive Control by Tuning Generative Noise for Dexterous Hands](https://arxiv.org/abs/2612.14276) · 2026-12-09 · Official abstract and bibliographic record

Adjusts a force-aligned component of flow-matching noise from tactile measurements to regulate grip inside an action chunk.

**Interpretation limits.** Unknown loads were tested on a physical hand in two tasks. The simulation protocol also varies friction and fragility.


[Source 1](https://arxiv.org/abs/2612.14276)

## Instruction Write-Back

[Steering Frozen Vision-Language-Action Policies via Training-Free Instruction Write-Back](https://arxiv.org/abs/2612.14234) · 2026-12-09 · Official abstract and bibliographic record

Rewrites the live instruction of a frozen robot policy to counter closed-loop drift back toward a learned object preference.

**Interpretation limits.** The intervention changes text conditioning. The reported test addresses a targeted object-selection failure.


[Source 1](https://arxiv.org/abs/2612.14234)

## Gaia-VLA

[Gaia-VLA: A Geometric Spatial-Adaptive Vision-Language-Action Model](https://arxiv.org/abs/2612.14139) · 2026-12-09 · Method and evaluation sections or original results tables

Transforms external-view spatial embeddings into the end-effector frame and fuses them with task semantics and local observations.

**Interpretation limits.** The 59.3% result is a mean across three simulators for joint pose and camera shifts. The LIBERO-Spatial component is 83.0% in that setting.

- **libero / Gaia-VLA**: 83 Success (%); Primary · Spatial suite joint pose shift; primary-table-checked; paper date 2026-12-09. Checked Section 5 and Table 1. LIBERO-Spatial only with joint unseen object and camera poses. The three-simulator mean is 59.3%. [Original results](https://arxiv.org/html/2612.14139)

[Source 1](https://arxiv.org/html/2612.14139) · [Source 2](https://arxiv.org/abs/2612.14139) · [Source 3](https://xxinliu.github.io/Gaia-VLA-project/)

## SoLO

[SoLO: Single-lookahead Latent Humanoid cOntroller for Robust Trajectory Tracking](https://arxiv.org/abs/2612.14127) · 2026-12-09 · Official abstract and bibliographic record

Controls humanoid path tracking through a single relative lookahead position over a frozen motor skill prior.

**Interpretation limits.** Tracking completion and cross-track error depend on speed and course. Human player trajectories serve as reference paths.


[Source 1](https://arxiv.org/abs/2612.14127)

## GPS-VLA

[GPS-VLA: Grounded Perceptual and Symbolic Memory for Vision-Language-Action Models](https://arxiv.org/abs/2612.14078) · 2026-12-08 · Method and evaluation sections or original results tables

Uses compressed visual history for execution and structured symbolic memory for task state, with a goal-cell loss during training.

**Interpretation limits.** Benchmark-only demonstrations and additional generated data have separate reported results. LIBERO-Mem is a distinct protocol.


[Source 1](https://arxiv.org/html/2612.14078) · [Source 2](https://arxiv.org/abs/2612.14078) · [Source 3](https://kumarmanas.github.io/GPS-VLA/)

## EgoExoWM

[EgoExoWM: Agent-Environment Factorization for World Models](https://arxiv.org/abs/2612.13857) · 2026-12-08 · Official abstract and bibliographic record

Conditions a learned interaction predictor on analytically computed robot dynamics to factor the agent from its environment.

**Interpretation limits.** Reported results cover Cube and Scene tasks and changes to controller gain or frequency.


[Source 1](https://arxiv.org/abs/2612.13857)

## Agentic Progress Estimation

[Agentic Progress Estimation for Robotic Tasks](https://arxiv.org/abs/2612.13848) · 2026-12-08 · Official abstract and bibliographic record

Fuses gripper, object and contact evidence into a structured estimate of failure timing, cause and recovery point.

**Interpretation limits.** Training-free recovery and later rollout reweighting are different interventions. Simulation and physical results use different protocols.


[Source 1](https://arxiv.org/abs/2612.13848)

## C-WARP

[C-WARP: Confidence-Aware World-Action-Reward Prediction for Long-Range Visual Servoing on Nonholonomic Robots](https://arxiv.org/abs/2612.13812) · 2026-12-08 · Official abstract and bibliographic record

Selects exploratory views using learned pose confidence and a goal-image depth model for long-range visual servoing.

**Interpretation limits.** The evaluation uses 1,200 start-goal pairs in two reconstructed scenes and a separate onboard car-scale demonstration.


[Source 1](https://arxiv.org/abs/2612.13812)

## HoloMotion-2

[HoloMotion-2 Technical Report](https://arxiv.org/abs/2611.41643) · 2026-11-30 · Method and evaluation sections or original results tables

Distills dense demonstrations into sparse-command whole-body control and optimizes a flow policy through a differentiable dynamics model.

**Interpretation limits.** The technical report describes version 2.1. The separate version 2.0 checkpoint does not establish availability of version 2.1.


[Source 1](https://arxiv.org/html/2611.41643v1) · [Source 2](https://arxiv.org/abs/2611.41643) · [Source 3](https://github.com/HorizonRobotics/HoloMotion)

## HoloMotion-1.5

[HoloMotion-1.5: Training a 0.4B MoE Transformer for Humanoid Motion Tracking on 10,000+ Hours of Data within 100 GPU-Hours](https://arxiv.org/abs/2611.39976) · 2026-11-29 · Method and evaluation sections or original results tables

Separates shared tracking, parallel residual specialists and reference-conditioned global routing while streaming compact motion targets.

**Interpretation limits.** The 83 active GPU-hours start from prepared references. HumanTracker and MotionChallenge use different success and trajectory-error metrics.


[Source 1](https://arxiv.org/html/2611.39976v2) · [Source 2](https://arxiv.org/abs/2611.39976) · [Source 3](https://github.com/HorizonRobotics/HoloMotion)

## HoloBrain-0.5

[HoloBrain-0.5 Technical Report](https://arxiv.org/abs/2611.34449) · 2026-11-25 · Method and evaluation sections or original results tables

Uses calibrated cameras and standardized robot kinematic graphs to train continuous and discrete policies in a shared action space.

**Interpretation limits.** Continuous and discrete checkpoints have different training and adaptation behavior. Calibrated geometry and the robot description are model inputs.


[Source 1](https://horizonrobotics.github.io/holobrain-0.5-homepage/assets/paper.pdf) · [Source 2](https://arxiv.org/abs/2611.34449) · [Source 3](https://horizonrobotics.github.io/holobrain-0.5-homepage/)

## VLA-HIL

[VLA-HIL: Hardware-Aware Closed-Loop Evaluation of VLA Policies on Embedded Platforms](https://arxiv.org/abs/2612.13613) · 2026-12-08 · Method and evaluation sections

Measures how embedded compute limits and in-loop action timing affect manipulation policies in hardware-in-the-loop tests.

**Interpretation limits.** The source uses simulated manipulation with real edge compute. Jetson frequency settings and the high-performance baseline are separate conditions.


[Source 1](https://arxiv.org/html/2612.13613) · [Source 2](https://anonymous.4open.science/r/VLA_HIL-4886/)

## VAGA

[VAGA: Towards Scalable Subtask Supervision for Robot Foundation Models](https://arxiv.org/abs/2612.13611) · 2026-12-08 · Method and evaluation sections

Identifies changes in robot motion to locate subtask boundaries and grounds subtask labels in video evidence.

**Interpretation limits.** The benchmark evaluates temporal boundaries and annotation quality separately from downstream robot learning.


[Source 1](https://arxiv.org/html/2612.13611) · [Source 2](https://hu-zijing.github.io/VAGA/)

## FlashRUA

[FlashRUA: Slow-Early, Fast-Late Robot-Use Agents via Amortized Action Queues, Quick Preemption, and Queue-Level RL](https://arxiv.org/abs/2612.13580) · 2026-12-08 · Original full-text review and latest arXiv abstract and submission history

Queues reusable robot actions and lets a visual monitor interrupt execution. The revised method also trains compact planners with queue-level reinforcement learning.

**Interpretation limits.** Training-free reductions in planner calls and latency are separate from the learned planner results. The physical Tower of Hanoi case and simulation tasks have different conditions.


[Source 1](https://arxiv.org/html/2612.13580) · [Source 2](https://arxiv.org/abs/2612.13580)

## TouchCompass

[Touch in the Loop: Hierarchical Visuo-Tactile World Action Models for Contact-Rich Manipulation](https://arxiv.org/abs/2612.13532) · 2026-12-08 · Method and evaluation sections

Uses tactile and visual forecasts to select contact-aware actions in a hierarchical world-action model.

**Interpretation limits.** The paper separates common real-robot comparisons from further pretraining on 32,081 trajectories, and uses task scores rather than episode success as its main aggregate.


[Source 1](https://arxiv.org/html/2612.13532) · [Source 2](https://bl9cksheep.github.io/touch-in-the-loop/)

## CoEvoDAgger

[CoEvoDAgger: A Self-Improving Agentic DAgger Framework for Robot Manipulation](https://arxiv.org/abs/2612.13474) · 2026-12-08 · Method and evaluation sections

Evolves an agent teacher from failure feedback and trains a separate manipulation student on corrective actions.

**Interpretation limits.** Student weight updates, iterative teacher revisions, and physical transfer from digital twins are reported separately.


[Source 1](https://arxiv.org/html/2612.13474)

## LeapBot-CE

[LeapBot-CE: Learning Cloud-Edge Interfaces for Asynchronous World Action Models](https://arxiv.org/abs/2612.13438) · 2026-12-08 · Method and evaluation sections

Compresses remote visual planning into tokens that a local policy can adapt using current observations.

**Interpretation limits.** Communication payload and robot success under imposed delay are separate. Hardware profiling uses an RTX 4090D and Jetson AGX Orin.


[Source 1](https://arxiv.org/html/2612.13438) · [Source 2](https://daojiepeng.github.io/LeapBot-CE/)

## PhysGuide

[PhysGuide: Steering Robotic Actions through Active Physical Perception](https://arxiv.org/abs/2612.13239) · 2026-12-08 · Method and evaluation sections

Combines active visual and tactile measurements with a reasoning agent that chooses manipulation actions from estimated physical properties.

**Interpretation limits.** Eight simulated property-sensitive tasks and four physical tasks use distinct protocols. Estimation accuracy is separate from control success.


[Source 1](https://arxiv.org/html/2612.13239)

## Robota-RSI

[Robota-RSI: Toward Unified Harness Pre-Training, Consolidation, and Post-Training for Robot-Use Agents](https://arxiv.org/abs/2612.13193) · 2026-12-08 · Method and evaluation sections

Consolidates agent-authored tools into reusable skills and adapts harness strategies through execution feedback while holding model weights fixed.

**Interpretation limits.** The paper distinguishes 34 RoboDojo development configurations, held-out LIBERO initial states, task-specific RoboWild updates, and physical dual-arm transfer.


[Source 1](https://arxiv.org/html/2612.13193) · [Source 2](https://robota-ai.github.io/robota-rsi/)

## GraphGit

[GraphGit: A Robotic Manipulation System with Scene-Graph Memory and Checkable World Modeling](https://arxiv.org/abs/2612.13192) · 2026-12-08 · Method and evaluation sections

Records object and relation changes as versioned scene graphs and verifies world-model subgoals against later observations.

**Interpretation limits.** The study tests memory-dependent tasks in simulation and on a Piper X arm against a memoryless policy. The readout and policy interface shape what can be verified.


[Source 1](https://arxiv.org/html/2612.13192)

## AeroWAM

[AeroWAM: Progress-Aware World Action Model for Long-Horizon Aerial Vision-Language Navigation](https://arxiv.org/abs/2612.12981) · 2026-12-08 · Method and evaluation sections

Uses progress-conditioned future representations to support long-horizon instruction following by aerial robots.

**Interpretation limits.** Onboard flight demonstrations, simulated success, and Jetson inference throughput measure distinct capabilities.


[Source 1](https://arxiv.org/html/2612.12981)

## Motion Atlas

[Motion Atlas: Zero-Shot Humanoid Control via Execution-Aware Graph Search](https://arxiv.org/abs/2612.12968) · 2026-12-08 · Original full-text review and latest arXiv abstract and submission history

Predicts one-second control outcomes and scores transition risks so a humanoid can search for reliable paths to target motions at inference.

**Interpretation limits.** The paper compares task returns and recovery under specified simulated rewards. The Unitree G1 demonstration is qualitative.


[Source 1](https://arxiv.org/html/2612.12968) · [Source 2](https://arxiv.org/abs/2612.12968)

## StED

[Structured Experience Distillation for VLA Self-Improvement](https://arxiv.org/abs/2612.12927) · 2026-12-08 · Method and evaluation sections

Distills diverse successful trajectories and their relative action values into a robot policy that improves over successive interaction rounds.

**Interpretation limits.** Comparisons preserve the interaction budget and training round. The physical study uses six AgileX PiPER-X manipulation tasks.


[Source 1](https://arxiv.org/html/2612.12927) · [Source 2](https://github.com/NJU-RL/StED)

## PreFlight

[PreFlight: Agent Review and Inference-Time Guidance for Frozen Vision-Language-Action Policies](https://arxiv.org/abs/2612.12919) · 2026-12-08 · Method and evaluation sections

Steers frozen action policies with spatial references supplied by an agent reviewer before selecting an action sample.

**Interpretation limits.** The ten-pair comparison, paired native rollouts, and hindsight best-of-six analysis use different protocols.


[Source 1](https://arxiv.org/html/2612.12919)

## Embodied Veto

[Embodied Veto for Vision-Language-Action Policies: Training-Free Runtime Subtask Selection via Low-Level Trajectory Previews](https://arxiv.org/abs/2612.12911) · 2026-12-08 · Method and evaluation sections

Previews action trajectories from a frozen policy to reject obstructed subtasks and select feasible alternatives.

**Interpretation limits.** The results are simulated and compare controlled geometry with perception-based bounding boxes.


[Source 1](https://arxiv.org/html/2612.12911)

## Forget-Me-Not

[Forget-Me-Not: Long-horizon Visual Memory for Humanoid Control with Large-Scale Reinforcement Learning](https://arxiv.org/abs/2612.12774) · 2026-12-08 · Method and evaluation sections

Maintains long-horizon visual memory for reinforcement-trained humanoid control under occlusion.

**Interpretation limits.** The Unitree G1 tests cover specified walking, carrying, and obstacle avoidance scenarios.


[Source 1](https://arxiv.org/html/2612.12774)

## ViTacDex

[ViTacDex: Visuo-Tactile Policy Learning for Dexterous In-hand Object Reorientation](https://arxiv.org/abs/2612.12760) · 2026-12-08 · Method and evaluation sections

Fuses visual and tactile observations to control in-hand reorientation of diverse objects.

**Interpretation limits.** The evidence comes from the evaluated dexterous hand and the reported sensing conditions.


[Source 1](https://arxiv.org/html/2612.12760) · [Source 2](https://he-relier.github.io/ViTacDex/)

## RAEM

[RAEM: Retrieval-Aware Episodic Memory with Hindsight Credit Assignment for Long-Horizon Robotic Manipulation](https://arxiv.org/abs/2612.12668) · 2026-12-08 · Method and evaluation sections

Uses hindsight training signals to retain and retrieve task-specific visual episodes for a high-level manipulation policy.

**Interpretation limits.** Task and conditional success on RoboMemArena measure different outcomes. RoboMME conditions are reported separately.


[Source 1](https://arxiv.org/html/2612.12668)

## DuoWAM

[DuoWAM: Dual-Level Predictive Representation Learning for Robot Manipulation](https://arxiv.org/abs/2612.12636) · 2026-12-08 · Method and evaluation sections

Learns dense latent changes within demonstrations and aligns representations of related behaviors across demonstrations.

**Interpretation limits.** Future information supervises representation learning. The Plus result combines seven perturbation categories; the RoboCasa result uses 24 tasks.

- **libero / DuoWAM · LIBERO-Plus**: 85.2 Success (%); Primary · DuoWAM · LIBERO-Plus; primary-table-checked; paper date 2026-12-08. Original Table I. Seven perturbation categories, 2,000 LIBERO demonstrations, and 10,030 evaluation episodes in the matched training comparison. [Original results](https://arxiv.org/html/2612.12636)

[Source 1](https://arxiv.org/html/2612.12636)

## Kinex

[Kinex: One Self-Improving Agent for Every Robot](https://arxiv.org/abs/2612.12448) · 2026-12-08 · Method and evaluation sections

Provides a shared robot runtime and distills coding-agent experience into standalone control programs or reusable runtime skills.

**Interpretation limits.** Raw primitive, Code-as-Policy, and Code-as-Skill results are separate. Simulated and physical latency and cost comparisons use their own baselines.


[Source 1](https://arxiv.org/html/2612.12448)

## ContactWM

[Contact as a Unified World-Model Interface for Humanoid Whole-Body Interaction](https://arxiv.org/abs/2612.12429) · 2026-12-08 · Method and evaluation sections

Represents contact as a shared predictive interface for humanoid tracking and interaction with movable objects.

**Interpretation limits.** The contact ablation and full training comparison use different task sets. Geometry inputs are varied explicitly.


[Source 1](https://arxiv.org/html/2612.12429)

## EXPLORE

[Never Stop Learning: Test-Time Reinforcement Learning for Vision-Language-Action Models](https://arxiv.org/abs/2612.12304) · 2026-12-08 · Method and evaluation sections

Searches beyond common pretrained actions and uses dense physical feedback to improve policies during test-time interaction.

**Interpretation limits.** Autoregressive and diffusion backbones use separate adaptation experiments and interaction budgets.


[Source 1](https://arxiv.org/html/2612.12304) · [Source 2](https://swilder7.github.io/explore-vla/)

## AgentMimic

[AgentMimic: Cross-Embodiment Transfer for Humanoid Whole-Body Control with Agentic Weight Editing](https://arxiv.org/abs/2612.12289) · 2026-12-08 · Method and evaluation sections

Directly edits a pretrained humanoid tracking policy's weights to transfer the controller to a different morphology.

**Interpretation limits.** The weight edits are distinct from gradient retraining. Physical transfer is demonstrated on the Unitree H2.


[Source 1](https://arxiv.org/html/2612.12289) · [Source 2](https://agentmimic.github.io/)

## ContactForge

[ContactForge: Amortizing Dexterous Skill Learning via a Shared Contact-Centric World Model](https://arxiv.org/abs/2612.11705) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Learns shared contact dynamics for dexterous manipulation and adapts those dynamics to new human demonstrations.

**Interpretation limits.** Performance depends on the contact and skill distributions used to train the shared model.


[Source 1](https://arxiv.org/html/2612.11705) · [Source 2](https://contactforge.github.io/)

## UniWAVE

[UniWAVE: Unifying World as Video for Embodied Intelligence](https://arxiv.org/abs/2612.11656) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Represents embodied inputs and outputs as video and shares one model across policy prediction, dynamics and inverse dynamics.

**Interpretation limits.** Control results and quality of generated video measure different capabilities.


[Source 1](https://arxiv.org/html/2612.11656) · [Source 2](https://joshmiao.github.io/UniWAVE/)

## SpaVLA

[SpaVLA: From Explicit 3D Spatial Understanding to Robotic Manipulation](https://arxiv.org/abs/2612.11628) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Connects explicit three-dimensional spatial predictions to robot action generation and uses the policy as a low-level executor.

**Interpretation limits.** Real-world tests cover specified object, placement and illumination shifts.


[Source 1](https://arxiv.org/html/2612.11628) · [Source 2](https://blinleaf.github.io/spavla/)

## Humanoid World

[Humanoid World: A Comprehensive Benchmark for Humanoid Loco-Manipulation from Simulation to the Real World](https://arxiv.org/abs/2612.11498) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Reconstructs physical spaces for a benchmark of humanoid loco-manipulation and dexterous whole-body tasks.

**Interpretation limits.** Foundational real-world tasks and long tasks requiring real demonstrations use different adaptation protocols.


[Source 1](https://arxiv.org/html/2612.11498) · [Source 2](https://humanoidworld.github.io/)

## AnyWM

[AnyWM: One World Model Reads Any VLA's Trajectory to Anticipate Hidden Motion](https://arxiv.org/abs/2612.11135) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Conditions an action-aware world model on candidate motor trajectories to forecast hidden motion and improve policy selection.

**Interpretation limits.** Transfer to an unseen policy is demonstrated for a specified model and benchmark.


[Source 1](https://arxiv.org/html/2612.11135)

## RUAcc-3D

[RUAcc-3D: Toward Practical Robot-Use Agents via Chip and Harness Co-Design](https://arxiv.org/abs/2612.11103) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Co-designs local hardware inference and three-dimensional perception tools to reduce delays for robot-use agents.

**Interpretation limits.** Reported time per successful task depends on the hardware, model backend and enabled tool layer.


[Source 1](https://arxiv.org/html/2612.11103)

## RoboWorld100

[RoboWorld100: Learning and Evaluating Robot World Models from Diverse Play](https://arxiv.org/abs/2612.11069) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Collects diverse robot play and evaluates whether world models preserve the effect of commanded actions and support downstream control.

**Interpretation limits.** Video quality, consistency with supplied actions and transfer of learned policies are evaluated separately.


[Source 1](https://arxiv.org/html/2612.11069) · [Source 2](https://boardersmoved.github.io/roboworld100-page/)

## R²SI

[R²SI: Recursive Robot Self-Improvement for Generalizable Embodied Agents](https://arxiv.org/abs/2612.11024) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Uses a separate reviewer agent to revise shared robot instructions and tools from completed episodes while keeping model weights fixed.

**Interpretation limits.** The report separates development-task outcomes, held-out open tasks and transfer after adapting the robot interface.


[Source 1](https://arxiv.org/html/2612.11024)

## ReEmbody

[ReEmbody: Cross-Embodiment Robot Learning via Zero-Shot Data Transfer](https://arxiv.org/abs/2612.11007) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Transfers demonstration trajectories across new robot embodiments to support zero-shot collection and downstream policy learning.

**Interpretation limits.** Controller success and learned-policy success use distinct measures across specified task-body pairs.


[Source 1](https://arxiv.org/html/2612.11007) · [Source 2](https://dagroup-pku.github.io/ReEmbody.github.io/)

## OneExo

[OneExo: From One Demonstration to Generalizable Humanoid Loco-Manipulation with Exocentric Imagination](https://arxiv.org/abs/2612.10940) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Generates exocentric views from one demonstration to train whole-body humanoid manipulation and locomotion.

**Interpretation limits.** Physical transfer is tested on the reported Unitree G1 setting.


[Source 1](https://arxiv.org/html/2612.10940) · [Source 2](https://zhuikicn.github.io/OneExo-project-page/)

## WE-Dream

[WE-Dream: Generalizable Humanoid World-Action Models with Latent-Action Pretraining and Routed Attention](https://arxiv.org/abs/2612.10741) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Pretrains on latent actions and routes attention between video and control streams to support responsive whole-body execution.

**Interpretation limits.** Action streaming and joint video-and-action evaluation have distinct inference costs.


[Source 1](https://arxiv.org/html/2612.10741) · [Source 2](https://yuewangwe.github.io/WE-Dream/)

## EMBODY

[EMBODY: From Egocentric Human Demonstrations to Whole-Body Humanoid Loco-Manipulation](https://arxiv.org/abs/2612.10702) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Retargets egocentric human demonstrations into humanoid motion by separating the reconstruction and whole-body tracking stages.

**Interpretation limits.** The paper distinguishes simulation clips from the physical cart task.


[Source 1](https://arxiv.org/html/2612.10702)

## AgentDexSpan

[AgentDexSpan: Spanning Dexterous Manipulation via Agent-Explored Skill Bases](https://arxiv.org/abs/2612.10606) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Lets a reasoning agent explore and compile dexterous skills into a compact library reusable across manipulation tasks.

**Interpretation limits.** Transfer results depend on the tested skills and the robot interface available to the agent.


[Source 1](https://arxiv.org/html/2612.10606)

## RoboDeliberator

[RoboDeliberator: Benchmarking Agentic Cognitive Capabilities in Interactive Embodied Tasks](https://arxiv.org/abs/2612.10561) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Separates information gathering, memory, physical reasoning and execution verification in interactive humanoid tasks.

**Interpretation limits.** The 240 tasks use a shared mid-level interface in BEHAVIOR-based simulation, with human references and 24 agent configurations.


[Source 1](https://arxiv.org/html/2612.10561) · [Source 2](https://shawnlee0910.github.io/embodiedscope/)

## LinearEWM

[LinearEWM: Linear-Time Action-Conditioned Embodied World Model as Robot Simulator](https://arxiv.org/abs/2612.10559) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Uses a linear-time action-conditioned world model to simulate robot interactions and generate rollouts for policy improvement.

**Interpretation limits.** Reported gains compare the authors’ training procedures and do not constitute official board entries.


[Source 1](https://arxiv.org/html/2612.10559)

## ToaSt

[ToaSt: Touch as a State for Agentic Robot Manipulation](https://arxiv.org/abs/2612.10533) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Converts tactile observations into explicit execution state so robot agents can respond during a running action sequence.

**Interpretation limits.** The paper compares tactile interfaces on specified contact-rich tasks.


[Source 1](https://arxiv.org/html/2612.10533)

## e²RUA

[e2RUA: Evaluating and Evolving Vision-Language Robot-Use Agents](https://arxiv.org/abs/2612.10501) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Pairs capability probes with robot rollouts from the same reset and iteratively edits a shared harness using the resulting diagnoses.

**Interpretation limits.** The executor models and evaluation protocol stay fixed while the harness changes, and transfer is measured on tasks outside the refinement set.


[Source 1](https://arxiv.org/html/2612.10501) · [Source 2](https://bbbbhua1.github.io/e2RUA-page/)

## CARIO

[CARIO: Coding Agents for Long-Horizon Mobile Manipulation](https://arxiv.org/abs/2612.10357) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Connects a general coding agent to navigation and manipulation tools for long-horizon mobile robot tasks.

**Interpretation limits.** The three physical collection-and-delivery runs and the simulated restaurant constitute separate evidence.


[Source 1](https://arxiv.org/html/2612.10357) · [Source 2](https://www.dstarai.com/cario/)

## Code as DAgger

[Code as DAgger: Teaching Robot Policies to Recover through Agentic Coding](https://arxiv.org/abs/2612.10332) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Uses a coding agent to generate corrective behavior from failed rollouts and trains a policy to reproduce the recovery.

**Interpretation limits.** The reported clean and randomized comparison covers six selected tasks.


[Source 1](https://arxiv.org/html/2612.10332) · [Source 2](https://shunkaizhou.github.io/code-as-dagger/)

## WorldBind

[WorldBind: Binding Intent and Consequence for Vision-Language-Action Policies](https://arxiv.org/abs/2612.10297) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Conditions action learning on the relationship between task intent and the visible consequences of robot actions.

**Interpretation limits.** The physical drawing study measures the resulting traces on a UR5e and is separate from simulation averages.


[Source 1](https://arxiv.org/html/2612.10297)

## NeuRobot

[NeuRobot: Self-Discovery-Driven Policy Evolution for Robot Manipulation with a Fully Autonomous Practice Loop](https://arxiv.org/abs/2612.10197) · 2026-12-07 · Primary text reviewed for method and evaluation boundary.

Runs an autonomous practice cycle to discover tasks, collect behavior and update manipulation policies.

**Interpretation limits.** The deployment study evaluates a defined eight-task physical setup and specified out-of-distribution scenes.


[Source 1](https://arxiv.org/html/2612.10197) · [Source 2](https://metarobo.github.io/NeuRobot/)

## RoboCommons

[RoboCommons: Open, Evolving Evaluation for Generalist Robot Policies](https://arxiv.org/abs/2612.12064) · 2026-12-07 · Method and evaluation sections

Turns natural-language evaluation requests into executable manipulation tests and calibrates policies across growing task sets.

**Interpretation limits.** Task provenance and difficulty matter when different policies have only partly overlapping evaluation coverage.


[Source 1](https://arxiv.org/html/2612.12064) · [Source 2](https://robo-commons.github.io/)

## HumanoidDojo

[HumanoidDojo: A Comprehensive Humanoid Loco-Manipulation Benchmark for Whole-Body Coordination and Long-Horizon Tasks](https://arxiv.org/abs/2612.11989) · 2026-12-07 · Method and evaluation sections

Benchmarks whole-body coordination, dexterity, tactile feedback, and long-horizon task progress across simulated and physical environments.

**Interpretation limits.** Main, Dex, Tac, and Real use separate task sets, controls, and sensing.


[Source 1](https://arxiv.org/html/2612.11989) · [Source 2](https://humanoiddojo.github.io/)

## RoboKata

[Watching the Demo, or Ignoring It? Demonstration-Faithful In-Context Imitation for World Action Models](https://arxiv.org/abs/2612.11911) · 2026-12-07 · Method and evaluation sections

Uses demonstrations to constrain the object, order, and waypoint sequence predicted by an in-context world-action model.

**Interpretation limits.** Strict imitation success requires waypoint agreement and is separate from terminal success.


[Source 1](https://arxiv.org/html/2612.11911) · [Source 2](https://gulucaptain.github.io/RoboKata/)

## RoboShadow

[RoboShadow: Benchmarking Bimanual Manipulation Policies in the Simulated Shadow of a Real Workbench](https://arxiv.org/abs/2612.09980) · 2026-12-06 · Primary text reviewed for method and evaluation boundary.

Pairs a reconstructed real workbench with bimanual manipulation tasks and evaluates policies in the matched simulation.

**Interpretation limits.** Agent latency and task-level conditions influence performance. The simulated workbench represents a bounded physical setup.


[Source 1](https://arxiv.org/html/2612.09980) · [Source 2](https://cscg.fit/roboshadow/)

## DexWAM

[DexWAM: Learning General Dexterous World Action Model from Egocentric Human Data](https://arxiv.org/abs/2612.09718) · 2026-12-06 · Primary text reviewed for method and evaluation boundary.

Pretrains a dexterous world-action model on egocentric human video and adapts it to robot demonstrations.

**Interpretation limits.** Reported transfer is bounded by the tested hands, novel scenes and observation configuration.


[Source 1](https://arxiv.org/html/2612.09718) · [Source 2](https://zhaorw02.github.io/DexWAM/)

## SParseToBody

[SParseToBody: Automated Loco-Manipulation Generation via Agentic Sparse Whole-Body Control](https://arxiv.org/abs/2612.09664) · 2026-12-06 · Primary text reviewed for method and evaluation boundary.

Converts sparse task plans into whole-body humanoid trajectories through a separate physically executable control layer.

**Interpretation limits.** Multi-robot tests use the reported morphology and validation conditions.


[Source 1](https://arxiv.org/html/2612.09664) · [Source 2](https://chongyang-99.github.io/SparseToBody/)

## TouchWAM

[TouchWAM: Unification Unlocks Scale for Tactile Dexterous World Action Models](https://arxiv.org/abs/2612.09653) · 2026-12-06 · Primary text reviewed for method and evaluation boundary.

Aligns tactile features, hand joints and arm motion across data sources to train a shared dexterous world-action model.

**Interpretation limits.** The evaluation separately measures scaling, transfer across tactile sensors and hands, and closed-loop physical manipulation.


[Source 1](https://arxiv.org/html/2612.09653)

## EVA

[EVA: Geometry-Grounded Sparse Planning for Robotic Manipulation](https://arxiv.org/abs/2612.09399) · 2026-12-06 · Primary text reviewed for method and evaluation boundary.

Grounds sparse high-level decisions in scene geometry and invokes the planner only at selected execution points.

**Interpretation limits.** Reported planner-call counts, simulation tasks and five physical tasks should be compared within their native budgets.


[Source 1](https://arxiv.org/html/2612.09399)

## Robo3DSG

[Robo3DSG: Benchmarking Spatial Understanding in Vision-Language-Action Models](https://arxiv.org/abs/2612.09378) · 2026-12-06 · Primary text reviewed for method and evaluation boundary.

Tests robot policies on metric spatial understanding and changing three-dimensional object relations.

**Interpretation limits.** Metrics describe performance in the designed spatial tasks rather than general-purpose physical accuracy.


[Source 1](https://arxiv.org/html/2612.09378) · [Source 2](https://robo3dsg.github.io/)

## StateWAM

[StateWAM: Persistent World State for World Action Models](https://arxiv.org/abs/2612.11841) · 2026-12-06 · Method and evaluation sections

Retains spatial and temporal state across action decisions while training a decoder to supervise future world-state representations.

**Interpretation limits.** State-to-world decoding is used as training supervision. Standard simulated success, all-view blackouts, and physical long-horizon tasks have distinct protocols.

- **robotwin / StateWAM · Clean**: 93.6 Success (%); Primary · StateWAM · Clean; primary-table-checked; paper date 2026-12-06. Original Table 1. Fifty tasks in the author-reported Clean simulation condition. [Original results](https://arxiv.org/html/2612.11841)
- **robotwin / StateWAM · Random**: 93.1 Success (%); Primary · StateWAM · Random; primary-table-checked; paper date 2026-12-06. Original Table 1. Fifty tasks in the author-reported Random simulation condition. [Original results](https://arxiv.org/html/2612.11841)

[Source 1](https://arxiv.org/html/2612.11841)

## RoboMOPD

[RoboMOPD: Interaction-Efficient Multi-Teacher On-Policy Distillation for Flow-Based Vision-Language-Action Models](https://arxiv.org/abs/2612.09185) · 2026-12-05 · Primary text reviewed for method and evaluation boundary.

Uses on-policy interactions and multiple teachers to distill action distributions into a flow-based robot policy.

**Interpretation limits.** The interval-averaged gains depend on the teacher and student configurations and interaction budgets.


[Source 1](https://arxiv.org/html/2612.09185) · [Source 2](https://zh-xinyu.github.io/robomopd-page)

## SEER

[SEER: State-Estimated Event-Triggered Replanning for Frozen Robot Foundation Models](https://arxiv.org/abs/2612.09158) · 2026-12-05 · Primary text reviewed for method and evaluation boundary.

Estimates execution state and replans only when events indicate that a frozen robot policy needs guidance.

**Interpretation limits.** Planner call efficiency and task success are measured across specific combinations of frozen models.


[Source 1](https://arxiv.org/html/2612.09158)

## THING

[THING: Driving Frozen Vision-Based Robot Policies by Active Touch](https://arxiv.org/abs/2612.09138) · 2026-12-05 · Primary text reviewed for method and evaluation boundary.

Uses active tactile exploration to choose or guide an existing visual robot policy without updating its weights.

**Interpretation limits.** The main result concerns named-object search in the reported scenes and contact conditions.


[Source 1](https://arxiv.org/html/2612.09138)

## EvoTac-VLA

[EvoTac-VLA: Unifying Interaction Foresight and Contact Dynamics Awareness for Visuotactile Manipulation](https://arxiv.org/abs/2612.09116) · 2026-12-05 · Primary text reviewed for method and evaluation boundary.

Forecasts interaction and encodes contact dynamics to guide visuotactile robot action prediction.

**Interpretation limits.** Dataset results and the five real-robot tasks measure different conditions.


[Source 1](https://arxiv.org/html/2612.09116) · [Source 2](https://diopwang.github.io/EvoTac-VLA/)

## PhysBridge

[PhysBridge: Learning Humanoid Skill Transitions to Target Motion States](https://arxiv.org/abs/2612.09024) · 2026-12-05 · Primary text reviewed for method and evaluation boundary.

Learns whole-body transitions to targeted motion states between humanoid skills.

**Interpretation limits.** Reported evidence covers specified transitions and selected physical G1 demonstrations.


[Source 1](https://arxiv.org/html/2612.09024) · [Source 2](https://us03316-1.github.io/physbridge/)

## KIWI

[KIWI: An Adaptive Robot Policy with Key-Interval World Imagination](https://arxiv.org/abs/2612.08995) · 2026-12-05 · Primary text reviewed for method and evaluation boundary.

Uses key intervals to decide when future conditioning is useful, reducing unnecessary world-model calls.

**Interpretation limits.** The key-interval and always-on modes use the same checkpoint in the reported latency comparison.


[Source 1](https://arxiv.org/html/2612.08995) · [Source 2](https://baizey.rvosuke.com/kiwi/)

## LoopVLN

[LoopVLN: A Dual-Brain Harness Coupling Reasoning and VLA Execution Loops for Agentic Vision-and-Language Navigation](https://arxiv.org/abs/2612.08956) · 2026-12-05 · Primary text reviewed for method and evaluation boundary.

Coordinates deliberative route reasoning with a faster navigation policy through separate execution loops.

**Interpretation limits.** Simulation success and thirty physical trials are distinct. Physical results cover three tested scenes.


[Source 1](https://arxiv.org/html/2612.08956) · [Source 2](https://yangning-k.github.io/LoopVLN/)

## DemoShift-Bench

[DemoShift-Bench: Are In-Context Learning Robot Policies Ready Beyond Curated Demonstrations?](https://arxiv.org/abs/2612.08887) · 2026-12-05 · Primary text reviewed for method and evaluation boundary.

Tests in-context robot policies under changes to demonstrations, instructions and execution conditions.

**Interpretation limits.** The paper distinguishes in-context policies from agentic comparison systems and their different token costs.


[Source 1](https://arxiv.org/html/2612.08887) · [Source 2](https://demoshift.github.io/)

## RoboEden

[RoboEden: Learning Reusable Robot Skills from Scene Observations through Self-Tasked Practice](https://arxiv.org/abs/2612.08837) · 2026-12-05 · Primary text reviewed for method and evaluation boundary.

Reconstructs a scene from video so coding agents can practice self-assigned tasks and build a reusable skill library before deployment.

**Interpretation limits.** The principal comparison covers four simulated household scenes and separates offline practice from the online-only variant.


[Source 1](https://arxiv.org/html/2612.08837)

## SwarmEQA

[SwarmEQA: Multi-UAV Embodied Question Answering](https://arxiv.org/abs/2612.08833) · 2026-12-05 · Primary text reviewed for method and evaluation boundary.

Evaluates whether teams of aerial robots can gather and combine visual evidence to answer questions in outdoor scenes.

**Interpretation limits.** AirSim trials match task instances across team sizes and measure answer quality and mission time separately.


[Source 1](https://arxiv.org/html/2612.08833) · [Source 2](https://omigeft.github.io/SwarmEQA-Project/)

## TopoDex

[TopoDex: Topology-Structured Action Generation for Dexterous Vision-Language-Action Models](https://arxiv.org/abs/2612.08770) · 2026-12-05 · Primary text reviewed for method and evaluation boundary.

Organizes hand actions by kinematic topology to reuse structure across dexterous robot embodiments.

**Interpretation limits.** The pretraining transfer claims depend on the tested hand and task families.


[Source 1](https://arxiv.org/html/2612.08770)

## SteeringRSI

[SteeringRSI: Self-Improving Steering for Persistent Deployment of Generalist Robot Policies](https://arxiv.org/abs/2612.08756) · 2026-12-05 · Primary text reviewed for method and evaluation boundary.

Accumulates reusable steering skills during repeated robot deployments and applies them without replacing the base policy.

**Interpretation limits.** Physical zero-shot transfer is tested on specified tasks and two platforms.


[Source 1](https://arxiv.org/html/2612.08756) · [Source 2](https://rip4kobe.github.io/SteeringRSI/)

## K9D-v2

[One Look Is All You Need: Robot Manipulation Without Memorization, 93.8% on LIBERO-PRO](https://arxiv.org/abs/2612.08663) · 2026-12-05 · Primary text reviewed for method and evaluation boundary.

Compiles explicit geometry and a small set of reusable primitives to control manipulation tasks after observing the scene once.

**Interpretation limits.** Results are specific to the authors’ tool-assisted planning protocol with 10,000 perturbed episodes.

- **libero / K9D-v2 · LIBERO-PRO**: 93.8 Success (%); Primary · K9D-v2 · LIBERO-PRO; primary-table-checked; paper date 2026-12-05. Original table 3. The authors run 500 episodes for each suite and perturbation type, 10,000 total. Results use geometry-based tool-assisted execution. [Original results](https://arxiv.org/html/2612.08663)

[Source 1](https://arxiv.org/html/2612.08663)

## ESM-VLA

[ESM-VLA: Event-Linked Spatial Memory for Hierarchical Robot Manipulation in Simulation](https://arxiv.org/abs/2612.08651) · 2026-12-05 · Primary text reviewed for method and evaluation boundary.

Stores events with their spatial references to recover the correct target in a later manipulation request.

**Interpretation limits.** The controlled study isolates target binding in simulation from the reliability of learned execution.


[Source 1](https://arxiv.org/html/2612.08651)

## RAPID-WAM

[RAPID-WAM: Rethinking the World-Action Interface for Compact Action Decoding](https://arxiv.org/abs/2612.08628) · 2026-12-05 · Primary text reviewed for method and evaluation boundary.

Compresses world-model signals for action decoding through compact feature queries and a small action network.

**Interpretation limits.** Action-only, inverse-dynamics and joint world-action results use different decoding protocols.

- **libero / RAPID-WAM action-only · LIBERO-Plus**: 70.7 Success (%); Primary · RAPID-WAM action-only · LIBERO-Plus; primary-table-checked; paper date 2026-12-05. Original table A2. Locally trained by the authors under their matched action-only comparison, after 21,700 updates. Distinct from inverse-dynamics and joint variants. [Original results](https://arxiv.org/html/2612.08628)

[Source 1](https://arxiv.org/html/2612.08628)

## EdgeWAM

[EdgeWAM: An Efficient One-Step World Action Model for Low-Cost Edge Device Manipulation](https://arxiv.org/abs/2612.08581) · 2026-12-05 · Primary text reviewed for method and evaluation boundary.

Distills a one-step world-action policy for resource-constrained robot hardware.

**Interpretation limits.** The RoboTwin result cited in the abstract is Clean to Clean. Edge latency refers to Jetson Orin NX measurements.


[Source 1](https://arxiv.org/html/2612.08581)

## RoboMetriX

[RoboMetriX: Benchmarking Metric-Constrained Manipulation for Vision-Language Models](https://arxiv.org/abs/2612.08560) · 2026-12-05 · Primary text reviewed for method and evaluation boundary.

Evaluates whether robot agents understand metric constraints and execute them in closed-loop manipulation.

**Interpretation limits.** The reported evidence distinguishes visual reasoning from controllable execution.


[Source 1](https://arxiv.org/html/2612.08560)

## Replay Consistency Curation

[Curating Synthetic Robot Data via Replay Consistency in Learned Dynamics](https://arxiv.org/abs/2612.08489) · 2026-12-05 · Primary text reviewed for method and evaluation boundary.

Filters synthetic robot trajectories by measuring their replay error in a learned dynamics model.

**Interpretation limits.** Sensitivity to the quality of learned dynamics and performance after policy training are separate questions.


[Source 1](https://arxiv.org/html/2612.08489)

## Language-Indexed Spatial Memory

[Remember Where It Was: Language-Indexed Spatial Memory for Embodied Instruction Following](https://arxiv.org/abs/2612.08462) · 2026-12-05 · Primary text reviewed for method and evaluation boundary.

Retrieves past object states using language, distinguishes prior referents from target locations, and verifies both against the current scene.

**Interpretation limits.** The historical-reference split isolates temporal grounding and is reported separately from standard benchmark splits.


[Source 1](https://arxiv.org/html/2612.08462)

## GrowMoE

[GrowMoE: A Growing Mixture of Experts for Lifelong Reinforcement Learning of Vision-Language-Action Policies](https://arxiv.org/abs/2612.08445) · 2026-12-05 · Primary text reviewed for method and evaluation boundary.

Adds policy experts during lifelong reinforcement learning as existing capacity saturates.

**Interpretation limits.** Earlier performance retention, expert growth and added compute are measured under the specified task schedule.


[Source 1](https://arxiv.org/html/2612.08445)

## GRIP

[From Foresight to Insight: Grounding Robotic Manipulation in Physical Dynamics](https://arxiv.org/abs/2612.09072) · 2026-12-05 · Method and evaluation sections (version 2)

Uses future geometry, object motion, and kinematics as supervision for learning manipulation dynamics from onboard observations.

**Interpretation limits.** Global-view targets and annotations are training signals. Physical deployment uses onboard observations without added supervision.


[Source 1](https://arxiv.org/html/2612.09072)

## Social Harness

[Social Harness: Continual Self-Improvement for Robot Social Intelligence](https://arxiv.org/abs/2612.08766) · 2026-12-05 · Method and evaluation sections (version 2)

Uses recorded human-robot interactions to revise a robot's behavior and compare proposed changes through replay.

**Interpretation limits.** The five-day study includes six returning participants and eighteen sessions. Perceived social competence is a different outcome from manipulation success.


[Source 1](https://arxiv.org/html/2612.08766)

## FAR-1

[FAR-1: a robotics-native omni-model](https://far.amazon/FAR_1_tech_report.pdf) · 2026-12-04 · Methods and evaluation scope were checked against the report and official descriptions; results were not independently reproduced.

Uses a multimodal MoE Transformer, visual encoders, and multiple decoders, evaluated on geometry, segmentation, visual reasoning, and generation.

**Interpretation limits.** The report primarily evaluates perception, understanding, and generation, explicitly leaving broader robotics capabilities to future work; it does not establish general closed-loop manipulation SOTA.


[Source 1](https://far.amazon/FAR_1_tech_report.pdf) · [Source 2](https://far.amazon/)

## BennuFork

[BennuFork: Scaling Agent Forks at Development Time for LLM-Free Robot Policies](https://arxiv.org/abs/2612.07080) · 2026-12-04 · Primary report and RoboScience release checked for development-time scaling and final frozen policy.

Forks coding-agent sessions from frozen task controllers at development time and merges improvements using predefined paired evaluation gates; deployed controllers make no LLM/VLM calls.

**Interpretation limits.** The author self-test on public seed 2 reports 86.4 Score / 81.0% success. Preserve the distinct official hidden-seed Agent exception row of 80.09 / 73.38.

- **robodojo / BennuFork**: 80.09 Task progress score; sim · Agent · official exception; official-snapshot; board update 2026-12-09. Full success rate: 73.38%. Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/html/2612.07080) · [Source 2](https://github.com/Embodion/BennuFork)

## Cléo

[Cléo: From Robot-Use To Robot-Dev Agents](https://arxiv.org/abs/2612.07934) · 2026-12-04 · Mechanism and experiment boundaries checked against the paper and linked project.

Uses a frontier development agent to build a simulator, author a teacher and train a high-frequency student policy.

**Interpretation limits.** The paper demonstrates several physical tasks with specialized simulated environments; transfer outside the tested configurations remains unverified.


[Source 1](https://arxiv.org/abs/2612.07934) · [Source 2](https://cleo.blog/)

## AgentHOI

[AgentHOI: A Promptable Agentic Framework for Robust Humanoid-Object Interaction](https://arxiv.org/abs/2612.07435) · 2026-12-04 · Mechanism and experiment boundaries checked against the paper and linked project.

Trains a promptable interaction policy with forward–backward representations, then uses an agent to assemble and reuse motion skills.

**Interpretation limits.** The underlying interaction policy uses proprioception and object pose. The reported interactive tasks and observation conditions bound the results.


[Source 1](https://arxiv.org/abs/2612.07435) · [Source 2](https://agenthoi.github.io/)

## Genie Master-Harness

[Genie Master-Harness: An Embodied Continual Harness for Persistent Multi-Robot Work](https://arxiv.org/abs/2612.06958) · 2026-12-04 · Physical workflows and the RoboDojo and LIBERO-PRO experiments were checked in the primary report.

Connects a coding agent to fast policies through the Embodied Execution Protocol, with persistent task context and visual guidance.

**Interpretation limits.** The report compares six physical workflows. The 78.67% macro-averaged success and the simulated results use different settings.


[Source 1](https://arxiv.org/html/2612.06958)

## AOPSI

[AOPSI: Assisted On-Policy Self-Improvement for World Action Models](https://arxiv.org/abs/2612.07980) · 2026-12-04 · The authors’ evaluation and methods were checked against the cited text.

Uses scripted simulator assistance to collect successful current-policy rollouts and then updates the world-action policy on that experience.

**Interpretation limits.** Simulator assistance changes the rollout distribution, and the evaluation covers the authors' simulated benchmark.


[Source 1](https://arxiv.org/html/2612.07980)

## FAR

[A Simple World Action Model](https://arxiv.org/abs/2612.07966) · 2026-12-04 · The authors’ evaluation and methods were checked against the cited text.

Regresses action chunks from frozen current-observation features and task identifiers in one pass without future-frame generation.

**Interpretation limits.** The tested recipes use seen tasks. Long-horizon LIBERO trails leading comparison policies, and hardware tests use one conveyor grasping setup.

- **libero / FAR (I-JEPA-H)**: 98.5 Success (%); Primary · FAR (I-JEPA-H); primary-table-checked; paper date 2026-12-04. Original table: Table 2; Section 4.1. One four-suite reported result on 40 seen tasks, with 50 fixed initial states per task. The visual encoder stays frozen. Native eager H100 latency is 46.74 ms per chunk, with input/output included. [Original results](https://arxiv.org/html/2612.07966#S4.T2)
- **robotwin / FAR (DINOv3-H+)**: 93 Average success (%); Primary · FAR (DINOv3-H+); primary-table-checked; paper date 2026-12-04. C2C 93.3%, C2R 92.7%. Author-reported results are kept separate from the official board. Native eager H100 latency is 59.82 ms per chunk, including input/output. [Original results](https://arxiv.org/html/2612.07966#S4.T3)

[Source 1](https://arxiv.org/html/2612.07966) · [Source 2](https://haodong2000.github.io/FAR/)

## Denoising Predictive Coding

[Denoising Predictive Coding: End-to-End Generative World Models](https://arxiv.org/abs/2612.07941) · 2026-12-04 · The authors’ evaluation and methods were checked against the cited text.

Jointly learns stochastic latent dynamics and an observation representation through denoising predictive supervision.

**Interpretation limits.** Visual-prediction, planning, and policy results use different datasets and evaluation settings.


[Source 1](https://arxiv.org/html/2612.07941) · [Source 2](https://kdwonn.github.io/dpc/)

## Action-Grounded World Models

[Invariance Is Not Enough: Action-Grounding for Distractor-Robust Planning with JEPA World Models](https://arxiv.org/abs/2612.07779) · 2026-12-04 · The authors’ evaluation and methods were checked against the cited text.

Grounds latent costs in controllable effects so an action-conditioned world model can plan in the presence of moving distractors.

**Interpretation limits.** The intervention and evidence are specific to the examined distractor and planning protocol.


[Source 1](https://arxiv.org/html/2612.07779)

## AM-TEC

[AM-TEC: Action-Relevant Multimodal Token Routing via Expert Choice in Vision-Language-Action Models](https://arxiv.org/abs/2612.07450) · 2026-12-04 · The authors’ evaluation and methods were checked against the cited text.

Routes multimodal tokens by expert choice to retain action-relevant information from different camera and sensor setups.

**Interpretation limits.** Report the camera and sensor conditions with the policy result.


[Source 1](https://arxiv.org/html/2612.07450)

## Compositional Embodied World Models

[Compositional Embodied World Models via Implicit Coupling](https://arxiv.org/abs/2612.07233) · 2026-12-04 · The authors’ evaluation and methods were checked against the cited text.

Couples independent robot and payload dynamics predictors through a differentiable spatial-wrench interface.

**Interpretation limits.** The decomposition assumes a shared interface and the paper tests a specified payload family.


[Source 1](https://arxiv.org/html/2612.07233)

## Adversarial Force Priors

[Beyond Motion Priors: Adversarial Force Priors for Generalizable Humanoid Parkour](https://arxiv.org/abs/2612.07133) · 2026-12-04 · The authors’ evaluation and methods were checked against the cited text.

Learns contact-force priors that help a humanoid adapt parkour motions to obstacle changes.

**Interpretation limits.** The result depends on the tested obstacle and contact distributions.


[Source 1](https://arxiv.org/html/2612.07133)

## VLD-WAM

[Beyond Generative Modeling: Harnessing Visual Latent Dynamics for Action Learning](https://arxiv.org/abs/2612.07087) · 2026-12-04 · The authors’ evaluation and methods were checked against the cited text.

Predicts differences between frozen visual embeddings in a feedforward stream and uses that stream to guide robot action denoising.

**Interpretation limits.** Future frames supply target supervision during training. Inference retains the latent stream and action denoising. Clean-only RoboTwin performance degrades under randomized conditions.

- **libero / VLD-WAM (DiT-L)**: 98.4 Success (%); Primary · VLD-WAM (DiT-L); primary-table-checked; paper date 2026-12-04. Original table: Table 3 and appendix per-suite table. Four-suite standard LIBERO evaluation. Feedforward visual latent-change prediction and iterative action denoising are used. Separate from the robustness protocol. [Original results](https://arxiv.org/html/2612.07087)
- **libero / VLD-WAM (DiT-L) · LIBERO-Plus**: 85.7 Success (%); Primary · VLD-WAM (DiT-L) · LIBERO-Plus; primary-table-checked; paper date 2026-12-04. Original table: Table 3 and appendix perturbation table. The robustness result aggregates seven perturbation categories. It is separate from the four-suite standard LIBERO result. [Original results](https://arxiv.org/html/2612.07087)

[Source 1](https://arxiv.org/html/2612.07087) · [Source 2](https://robbyant-research.github.io/VLD-WAM/)

## Exact Stopping Diagnostics

[Which Errors Change the Stop? Exact Stopping Diagnostics for Vision-and-Language Navigation](https://arxiv.org/abs/2612.07064) · 2026-12-04 · The authors’ evaluation and methods were checked against the cited text.

Separates never reaching the goal region, stopping outside it after entry, and stopping after excess travel on fixed navigation trajectories.

**Interpretation limits.** The diagnostic holds the recorded trajectory fixed and isolates stopping behavior.


[Source 1](https://arxiv.org/html/2612.07064)

## EleNav

[EleNav: Sim-to-Real Social Navigation in Dynamic Elevator Scenes with a Code World Model](https://arxiv.org/abs/2612.07016) · 2026-12-04 · The authors’ evaluation and methods were checked against the cited text.

Uses a code-defined world model to generate social elevator scenes and train navigation around doors and people.

**Interpretation limits.** The physical tests are tied to the reported elevator scenes and robot setup.


[Source 1](https://arxiv.org/html/2612.07016) · [Source 2](https://li-yitong.github.io/EleNav/)

## Perspective-Aware Harm Anticipation

[Perspective-Aware Visual Harm Anticipation with Pain Memory for Humanoid Safety](https://arxiv.org/abs/2612.06981) · 2026-12-04 · The authors’ evaluation and methods were checked against the cited text.

Estimates collision consequences from scene observations and compares risks from robot and human perspectives.

**Interpretation limits.** The results concern the risk estimates in the reported evaluation, not certified operation.


[Source 1](https://arxiv.org/html/2612.06981)

## GRACE-VLA

[GRACE-VLA: Geometry-Guided Rapid and Adaptive Contact-Aware Execution for Flow-Matching Vision-Language-Action Models](https://arxiv.org/abs/2612.06802) · 2026-12-04 · The authors’ evaluation and methods were checked against the cited text.

Combines geometry-guided perception with adaptive action execution for flow-matching robot policies.

**Interpretation limits.** Geometry and execution effects depend on the tested backbone and hardware conditions.


[Source 1](https://arxiv.org/html/2612.06802)

## DrillMem

[DrillMem: Progressive Retrieval over Hierarchical Memory for Long-Horizon Robotic Manipulation](https://arxiv.org/abs/2612.06747) · 2026-12-04 · The authors’ evaluation and methods were checked against the cited text.

Retrieves progressively more detailed history when a manipulation decision needs evidence absent from the present observation.

**Interpretation limits.** Memory and latency comparisons depend on the evaluated history-dependent tasks.


[Source 1](https://arxiv.org/html/2612.06747)

## World Model Predictive Safety Filtering

[World Model Predictive Safety Filtering](https://arxiv.org/abs/2612.06735) · 2026-12-04 · The authors’ evaluation and methods were checked against the cited text.

Uses action-conditioned predictions to evaluate the consequences of proposed actions before execution.

**Interpretation limits.** Reliability depends on predicted trajectories and the safety judgments of the tested filter.


[Source 1](https://arxiv.org/html/2612.06735)

## JAM

[JAM: A Joint-Embedding Predictive Action Model for Visual Robot Control](https://arxiv.org/abs/2612.10944) · 2026-12-04 · Primary text reviewed for method and evaluation boundary.

Predicts action chunks with a joint-embedding predictive model conditioned on visual observations and task instructions.

**Interpretation limits.** Success and latency refer to the reported backbone sizes and simulation protocols.

- **libero / JAM (0.09B)**: 98.4 Success (%); Primary · JAM (0.09B); primary-table-checked; paper date 2026-12-04. Original table 1. Forty tasks with visual and language inputs. The policy excludes external embodied pretraining and reports A100 model-query latency. [Original results](https://arxiv.org/html/2612.10944)
- **robotwin / JAM Base (0.37B)**: 84.64 Success (%); Primary · JAM Base (0.37B); primary-table-checked; paper date 2026-12-04. C2C 85.44%, C2R 83.84%. Original table 2. Bimanual evaluation for the Base model using the authors’ separate simulation setting. [Original results](https://arxiv.org/html/2612.10944)

[Source 1](https://arxiv.org/html/2612.10944) · [Source 2](https://mengmouxu.github.io/Jam/)

## TwinWM

[A Twin Knows What Pixels Don't: Video Generators as Physically Grounded Robot World Models](https://arxiv.org/abs/2612.08422) · 2026-12-04 · Evidence is limited to the primary abstract.

Conditions learned video dynamics on a physically reconstructed twin to improve the consistency of predicted robot outcomes.

**Interpretation limits.** The paper measures agreement and policy ranking in its tested scene and policy set.


[Source 1](https://arxiv.org/abs/2612.08422) · [Source 2](https://chenchen235.github.io/TwinWM/)

## BeyondContact

[BeyondContact: Function-Aware Retargeting of Human-Object Interactions to Humanoids and New Objects](https://arxiv.org/abs/2612.08389) · 2026-12-04 · Primary text reviewed for method and evaluation boundary.

Retargets human-object interaction using functional constraints so the same motion intent can be transferred across humanoids and objects.

**Interpretation limits.** Performance is reported for specified new objects, embodiments and demonstrated physical motions.


[Source 1](https://arxiv.org/html/2612.08389) · [Source 2](https://daydreamer-f.github.io/BeyondContact/)

## AffordHarness

[Harnessing MLLMs through Stateful Active Perception for 3D Fine-Grained Embodied Reasoning](https://arxiv.org/abs/2612.07823) · 2026-12-04 · Primary text reviewed for method and evaluation boundary.

Lets a frozen multimodal model choose new views and accumulate observations to resolve ambiguous affordance regions.

**Interpretation limits.** The reported metrics quantify affordance localization in three-dimensional scenes.


[Source 1](https://arxiv.org/html/2612.07823)

## Thinking Faster

[Thinking Faster: Direct Control vs Code as Policy vs PPO in Fast Dynamics](https://arxiv.org/abs/2612.06920) · 2026-12-04 · Primary text reviewed for method and evaluation boundary.

Tests how response time and dynamics knowledge affect direct model control, generated controllers, and reinforcement learning.

**Interpretation limits.** The Unitree G1 bicycle comparisons are simulated. Paused simulation, real-time control and offline controller development have distinct budgets.


[Source 1](https://arxiv.org/html/2612.06920) · [Source 2](https://by-crux.github.io/thinking-faster/)

## Fast-RUA

[Fast-RUA: Post-Training a Real-Time Robot-Use Agent](https://arxiv.org/abs/2612.06021) · 2026-12-03 · Mechanism and experiment boundaries checked against the paper and linked project.

Post-trains a local language model with concise three-dimensional tool calls and simulation reinforcement learning.

**Interpretation limits.** The abstract reports a LIBERO training-curve result and held-out RoboLab tests separately. Real-robot results use a different supervised checkpoint.


[Source 1](https://arxiv.org/abs/2612.06021) · [Source 2](https://roboterax.github.io/Fast-RUA/)

## Physical Consistency-Guided Token Compression

[Beyond Visual Saliency: Physical Consistency-Guided Token Compression for Robust Vision-Language-Action Models](https://arxiv.org/abs/2612.06518) · 2026-12-03 · The authors’ evaluation and methods were checked against the cited text.

Retains visual tokens relevant to physical interactions while reducing the number of tokens passed to the policy.

**Interpretation limits.** Speed and success depend on token budget, backbone and evaluated tasks.


[Source 1](https://arxiv.org/html/2612.06518)

## DexNDF

[DexNDF: Object-Aware Geometric Dexterous Hand Priors](https://arxiv.org/abs/2612.06306) · 2026-12-03 · The authors’ evaluation and methods were checked against the cited text.

Represents object-conditioned dexterous hand priors with a continuous geometric field over revolute-joint configurations.

**Interpretation limits.** The learned geometry and grasp priors cover the hands and objects represented in the experiments.


[Source 1](https://arxiv.org/html/2612.06306) · [Source 2](https://circle-group.github.io/research/DexNDF/)

## Levels of Embodied Intelligence

[Levels of Embodied Intelligence: A Vision and Roadmap toward Self-Evolving Robots](https://arxiv.org/abs/2612.05701) · 2026-12-03 · The authors’ evaluation and methods were checked against the cited text.

Defines a six-level taxonomy of how deployed systems acquire and retain capabilities and tracks task breadth separately.

**Interpretation limits.** The paper is a framework and roadmap. Discussed benchmarks do not constitute new author runs.


[Source 1](https://arxiv.org/html/2612.05701) · [Source 2](https://roban-ai.github.io/blog/levels-of-embodied-intelligence)

## Context-Aware Failure Recovery

[Context-Aware Failure Recovery for Long-Horizon Agentic Robot Task Execution](https://arxiv.org/abs/2612.06597) · 2026-12-03 · Primary text reviewed for method and evaluation boundary.

Uses task context and execution feedback to recover long-horizon agentic robot plans after failures.

**Interpretation limits.** Hardware evidence consists of the reported mobile-manipulation tasks, including one multi-floor workflow.


[Source 1](https://arxiv.org/html/2612.06597)

## LoopEngine

[LoopEngine: Recursive Self-Improvement of Generalist Robot Policies from Deployment Rollouts](https://arxiv.org/abs/2612.06147) · 2026-12-03 · Primary text reviewed for method and evaluation boundary.

Uses rollouts collected during deployment to post-train a generalist policy and redeploy it for the next iteration.

**Interpretation limits.** Weight updates depend on the recorded deployment and validation protocol for each task.


[Source 1](https://arxiv.org/html/2612.06147) · [Source 2](https://bofangjia.github.io/LoopEngine/)

## Language to Co-Design

[Language to Co-Design (L2D): Towards Self Evolving Robots](https://arxiv.org/abs/2612.06259) · 2026-12-03 · Primary text reviewed for method and evaluation boundary.

Uses a coding agent and simulated physics to jointly revise robot hardware designs and controllers from language instructions.

**Interpretation limits.** The evaluation spans 15 tasks in five robot families, with two physical tasks.


[Source 1](https://arxiv.org/html/2612.06259) · [Source 2](https://an-axolotl.github.io/Language-Co-Design/)

## Pass-Critic

[Pass-Critic: A Phase-Semantic Critic with Online-to-Offline Memory for Deployed Vision-Language-Action Policies](https://arxiv.org/abs/2612.05317) · 2026-12-03 · Primary text reviewed for method and evaluation boundary.

Uses a phase-aware critic to accept or defer candidate robot actions and carries verified feedback across episodes.

**Interpretation limits.** The deployment experiment evaluates intervention on a frozen policy under bounded retries.


[Source 1](https://arxiv.org/html/2612.05317)

## SnowBall

[Robots Should Not Start Over](https://arxiv.org/abs/2612.05284) · 2026-12-03 · Primary text reviewed for method and evaluation boundary.

Stores reusable lessons and applicability conditions from successful and unsuccessful robot executions for a frozen reasoning model.

**Interpretation limits.** The authors separate the evolving simulation agent, frozen-memory transfer, and physical Franka runs.


[Source 1](https://arxiv.org/html/2612.05284)

## CARE-VLA

[CARE-VLA: Context-Aware Retrieval of Execution Experience for Agentic VLA Planning](https://arxiv.org/abs/2612.05148) · 2026-12-03 · Primary text reviewed for method and evaluation boundary.

Retrieves step-level robot experiences using both visual evidence and execution context to guide a frozen planner and policy.

**Interpretation limits.** The reported comparison uses particular Codex planners and separates the RoboTwin Clean-to-Random condition.


[Source 1](https://arxiv.org/html/2612.05148)

## CADRE

[Diagnosis-Guided Recovery from Curriculum Stalls in Agentic Robot Reinforcement Learning](https://arxiv.org/abs/2612.05022) · 2026-12-03 · Primary text reviewed for method and evaluation boundary.

Diagnoses stalled robot learning using verified physical milestones and edits selected reward terms while preserving the success criterion.

**Interpretation limits.** The simulation results depend on task structure and on comparisons from a shared learner state.


[Source 1](https://arxiv.org/html/2612.05022) · [Source 2](https://huiyang0613.github.io/CADRE-page/)

## SimWorld as Policy

[MXI-SimWolrd: Simulation World as Policy](https://arxiv.org/abs/2612.04911) · 2026-12-03 · Original full-text review and latest arXiv abstract and submission history

Reconstructs an interactive scene from color and depth observations, compares nearby action proposals in simulation and executes a short prefix with a frozen policy.

**Interpretation limits.** The abstract reports 744 successes in 750 RoboTwin cases. Two matched RoboDojo cases illustrate the search procedure without establishing an aggregate score.


[Source 1](https://arxiv.org/html/2612.04911) · [Source 2](https://mxiteam.github.io/simworld/) · [Source 3](https://arxiv.org/abs/2612.04911)

## Hy-Embodied-Apexio-1.0

[Hy-Embodied-Apexio-1.0: Always-On Perceptual Embodied X-agent for Interactive Operations](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf) · 2026-12-03 · Sections 3–5 and Limitations

Runs perception and action continuously while invoking higher-level reasoning in response to prediction errors, task progress, or external events.

**Interpretation limits.** Continuous operation starts from calibrated poses and uses external low-level control. Standalone navigation uses perturbed starts and strict final-pose tolerances.

- **robotwin / Hy-Embodied-Apexio-1.0 (m) without generative tier**: 72.6 Success (%); Primary · Hy-Embodied-Apexio-1.0 (m) without generative tier; primary-table-checked; paper date 2026-12-03. C2C 87.4%, C2R 57.8%. Original Table 6. Fifty-task clean-only co-training. The base first-tier cognition and perception-action policy run without an edited goal view. [Original results](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf)
- **robotwin / Hy-Embodied-Apexio-1.0 (m) with generative tier**: 79.4 Success (%); Primary · Hy-Embodied-Apexio-1.0 (m) with generative tier; primary-table-checked; paper date 2026-12-03. C2C 87.4%, C2R 71.3%. Original Table 6. Fifty-task clean-only co-training. A generative second tier edits the opening camera view to remove distractors. [Original results](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf)

[Source 1](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf) · [Source 2](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0) · [Source 3](https://arxiv.org/abs/2612.13810)

## DexScale

[DexScale: A Disaggregated, Live-Editable Framework for Continual Robot Learning at Scale](https://arxiv.org/abs/2612.04162) · 2026-12-02 · The authors’ evaluation and methods were checked against the cited text.

Separates simulation, experience storage and optimization so new skills can be edited during a running training job.

**Interpretation limits.** The scaling evidence depends on the reported compute and simulator configuration.


[Source 1](https://arxiv.org/html/2612.04162) · [Source 2](https://dex-scale-framework.github.io/)

## Beyond Static Policies

[Beyond Static Policies: Deployment-Time Intelligence Across the Execution Timeline of Vision-Language-Action Models](https://arxiv.org/abs/2612.03897) · 2026-12-02 · Primary text reviewed for method and evaluation boundary.

Surveys reasoning, steering, verification, adaptation and state reuse around deployed vision-language-action models.

**Interpretation limits.** The survey organizes prior evidence across different evaluation settings.


[Source 1](https://arxiv.org/html/2612.03897)

## USDCraft v2

[USDCraft v2: Self-Improving Physics-Typed Programmatic Modeling of Everyday Objects for Simulation](https://arxiv.org/abs/2612.03411) · 2026-12-02 · Primary text reviewed for method and evaluation boundary.

Builds physics-typed simulation assets and retains fixes to improve generation and validation across later objects.

**Interpretation limits.** Asset stability, functional action checks and downstream robot policy transfer are evaluated separately.


[Source 1](https://arxiv.org/html/2612.03411) · [Source 2](https://nvlabs.github.io/USDCraft/v2/)

## Rethinking Active Perception

[Rethinking Active Perception with Passive VLMs](https://arxiv.org/abs/2612.03306) · 2026-12-02 · Primary text reviewed for method and evaluation boundary.

Prompts frozen vision-language models to choose camera and interaction actions based on missing evidence.

**Interpretation limits.** The results compare task accuracy under active, held-out and oracle-view conditions.


[Source 1](https://arxiv.org/html/2612.03306) · [Source 2](https://leesangoh.github.io/rethinking-active-perception/)

## APRO

[Measuring Agentic Physical Reasoning](https://arxiv.org/abs/2612.03204) · 2026-12-02 · Primary text reviewed for method and evaluation boundary.

Measures how agents infer, predict and adapt to physical properties when they can gather new evidence through action.

**Interpretation limits.** The 480 simulator-grounded items distinguish reasoning with supplied evidence from autonomous evidence acquisition.


[Source 1](https://arxiv.org/html/2612.03204) · [Source 2](https://kyunnilee.github.io/blog/2026/apro/)

## ReSOAR

[ReSOAR: Towards Responsive and Self-organizing Agentic Robot Systems](https://arxiv.org/abs/2612.02952) · 2026-12-02 · Primary text reviewed for method and evaluation boundary.

Compiles robot task graphs from language and uses fast reflexes and interrupts to support responsive execution.

**Interpretation limits.** Physical validation uses the reported Razmo system and its available tool interfaces.


[Source 1](https://arxiv.org/html/2612.02952)

## OpenCaP

[What Does the Success Rate Hide? Auditing Open-Weight Code-as-Policy Benchmarks for Deployment](https://arxiv.org/abs/2612.02930) · 2026-12-02 · Primary text reviewed for method and evaluation boundary.

Audits failure types of open-weight robot coding agents across simulator-state and sensor-level interfaces.

**Interpretation limits.** The 21-model study uses a specific serving stack, robot benchmark and interface protocol.


[Source 1](https://arxiv.org/html/2612.02930) · [Source 2](https://forall-labs.github.io/OpenCaP/)

## Xiaomi-Robotics-U1

[Xiaomi-Robotics-U1: Controllable Multi-View Generation and Editing for Embodied Intelligence](https://arxiv.org/abs/2612.01730) · 2026-12-01 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Generates and edits controllable multiple views for embodied scenarios, modeling scene changes and relationships across views.

**Interpretation limits.** Classify this under world models and data synthesis; video-editing demonstrations are not real-robot manipulation success rates.


[Source 1](https://arxiv.org/abs/2612.01730) · [Source 2](https://robotics.xiaomi.com/xiaomi-robotics-u1.html)

## EXOperation

[EXOperation: Teaching a Dexterous Robot Hand from Within](https://arxiv.org/abs/2612.02910) · 2026-12-01 · The authors’ evaluation and methods were checked against the cited text.

Uses the same dexterous hand as the human teaching interface and deployed execution hardware.

**Interpretation limits.** Evidence concerns the released design and reported physical manipulation tasks.


[Source 1](https://arxiv.org/html/2612.02910)

## Supervise, Intervene, Improve

[Supervise, Intervene, Improve: Interface Design for Human Oversight of Multiple Autonomous Robot Manipulators](https://arxiv.org/abs/2612.02316) · 2026-12-01 · The authors’ evaluation and methods were checked against the cited text.

Evaluates a risk-aware interface for allocating human oversight and correction among autonomous robot manipulators.

**Interpretation limits.** The tested interface, baseline policy and operator setup condition the findings.


[Source 1](https://arxiv.org/html/2612.02316) · [Source 2](https://supervise-intervene-improve.github.io/)

## Action Field Policy

[A Policy That Has Never Seen Its Robot: Action Fields for Visuomotor Imitation](https://arxiv.org/abs/2612.01430) · 2026-12-01 · The authors’ evaluation and methods were checked against the cited text.

Uses spatial action fields to transfer visual imitation policies across robot arms and grippers without depicting those embodiments in the policy input.

**Interpretation limits.** Cross-embodiment claims apply to the tested simulated and physical robot combinations.


[Source 1](https://arxiv.org/html/2612.01430)

## RoboSimReady

[RoboSimReady: Can Coding Agents Construct Simulation from Real Observation for Robot Interaction?](https://arxiv.org/abs/2612.00957) · 2026-12-01 · The authors’ evaluation and methods were checked against the cited text.

Tests whether agent-built simulation assets load, settle, sustain contact and support robot interaction across three real-to-simulation tracks.

**Interpretation limits.** Physical readiness and reconstruction fidelity are scored separately. Private captured cases are held out.


[Source 1](https://arxiv.org/html/2612.00957) · [Source 2](https://robosimready.github.io/)

## WASD

[WASD: Writing Agents Steer Dreams](https://arxiv.org/abs/2612.02446) · 2026-12-01 · Primary text reviewed for method and evaluation boundary.

Uses agent edits to predicted futures to steer a world-action model and separately refines the model with successful guided trials.

**Interpretation limits.** The runtime-only variant preserves weights. The post-trained variant changes model weights and uses additional rollout data.


[Source 1](https://arxiv.org/html/2612.02446) · [Source 2](https://wasd-tasl.github.io/)

## HarnessNav-0

[HarnessNav-0: A Generalizable Agentic Framework for Interactive Vision-Language Navigation](https://arxiv.org/abs/2612.01281) · 2026-12-01 · Primary text reviewed for method and evaluation boundary.

Maintains a topological scene graph and composes reusable skills to navigate and interact in partially observable environments.

**Interpretation limits.** Navigation-only and interactive navigation results are reported separately from the hardware trials.


[Source 1](https://arxiv.org/html/2612.01281)

## SCAR

[SCAR: Stage-Contracted Adaptation and Refinement of Executable Code Policies for Robot Manipulation](https://arxiv.org/abs/2612.01225) · 2026-12-01 · Primary text reviewed for method and evaluation boundary.

Verifies stage readiness in executable manipulation programs and replans from confirmed progress after failure.

**Interpretation limits.** The 6,300 simulation episodes and dual-arm trials after guided refinement are distinct studies.


[Source 1](https://arxiv.org/html/2612.01225)

## TouchMem

[TouchMem: Improving Embodied Coding Agents with Tactile Memory](https://arxiv.org/abs/2612.01109) · 2026-12-01 · Primary text reviewed for method and evaluation boundary.

Encodes tactile readings into compact physical features and retrieves prior contact experiences to guide robot code.

**Interpretation limits.** The external simulation benchmarks test reuse of a frozen skill library. The paper also reports two physical tasks.


[Source 1](https://arxiv.org/html/2612.01109) · [Source 2](https://flyingc2004.github.io/TouchMem/)

## ORCAs

[ORCAs: Orchestrated Coding Agents for Scalable Demonstration Generation via Planning Program Synthesis](https://arxiv.org/abs/2612.00846) · 2026-12-01 · Primary text reviewed for method and evaluation boundary.

Uses coding agents and simulator state to synthesize reusable planning programs for generating robot demonstrations.

**Interpretation limits.** The simulation program benchmarks use privileged state. The authors also evaluate policies trained on generated data on two physical tasks.


[Source 1](https://arxiv.org/html/2612.00846)

## Kairos 3.2

[Kairos3.2: Steerability-Centric Scaling of World-Action Pretraining for Reliable Embodied Agents](https://arxiv.org/abs/2612.00978) · 2026-12-01 · Primary text reviewed for method and evaluation boundary.

Scales hierarchical instruction supervision and transfers latent motions into embodiment-specific control with single-pass visual forecasting.

**Interpretation limits.** Standalone policy, sparse agent intervention and world-model action selection define three different evaluation settings.

- **libero / Kairos 3.2 · standard LIBERO**: 98.3 Success (%); Primary · Kairos 3.2 · standard LIBERO; primary-table-checked; paper date 2026-12-01. Original table 6. Standalone shared-checkpoint model. The aggregate is reported separately from the LIBERO-Plus conditions. [Original results](https://arxiv.org/html/2612.00978)
- **libero / Kairos 3.2 · LIBERO-Plus**: 92.9 Success (%); Primary · Kairos 3.2 · LIBERO-Plus; primary-table-checked; paper date 2026-12-01. Original table 6. Standalone shared-checkpoint policy. No external sparse-intervention agent in this row. [Original results](https://arxiv.org/html/2612.00978)
- **libero / Kairos 3.2 + agent · LIBERO-Plus**: 96.5 Success (%); Primary · Kairos 3.2 + agent · LIBERO-Plus; primary-table-checked; paper date 2026-12-01. Original table 6. Sparse Judgment-in-the-Loop agent intervention. The paper reports 1.09 agent calls per episode on average. [Original results](https://arxiv.org/html/2612.00978)
- **robotwin / Kairos 3.2 standalone**: 82.8 Success (%); Primary · Kairos 3.2 standalone; primary-table-checked; paper date 2026-12-01. C2C 86.1%, C2R 79.5%. Original table 6. Standalone shared-checkpoint evaluation. Author-reported configuration outside the official board. [Original results](https://arxiv.org/html/2612.00978)
- **robotwin / Kairos 3.2 + agent**: 90.6 Success (%); Primary · Kairos 3.2 + agent; primary-table-checked; paper date 2026-12-01. C2C 92.3%, C2R 88.9%. Original table 6. Sparse agent intervention. This result precedes the additional world-model action-selection result. [Original results](https://arxiv.org/html/2612.00978)

[Source 1](https://arxiv.org/html/2612.00978) · [Source 2](https://github.com/kairos-agi/kairos32)

## HUMANO / HUMANO-Plus

[HUMANO: A Large-Scale Benchmark for Generalist Humanoid Loco-Manipulation](https://arxiv.org/abs/2611.41337) · 2026-11-30 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Generalist humanoid loco-manipulation with spatial, object, goal, movement, long-horizon, and conditional tasks. Shared SONIC execution; separate per-suite and joint training, ID and seven OOD shifts

**Interpretation limits.** OOD adds 30K demonstrations and 17.5K evaluation episodes; report whether OOD data is used in training. Results depend on a shared low-level controller and are not direct-joint policy scores.


[Source 1](https://arxiv.org/abs/2611.41337) · [Source 2](https://symbiosis-robotics.github.io/HUMANO/)

## ATLAS

[ATLAS: Agentic Harness for Whole-Body Intelligence from Human Video](https://arxiv.org/abs/2611.39194) · 2026-11-29 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

An agent divides a human demonstration video into navigation and interaction phases, edits motion references for a frozen whole-body tracker, and learns execution corrections online.

**Interpretation limits.** The project identifies work conducted at Berkeley with NVIDIA academic collaboration; results on three SIMPLE tasks and real-world picking do not cover all whole-body tasks.


[Source 1](https://arxiv.org/abs/2611.39194) · [Source 2](https://atlas-humanoid.github.io/)

## CogACT2

[CogACT2: Pretraining Simple Vision-Language-Action Models for Strong and Generalizable Robotic Manipulation](https://arxiv.org/abs/2611.37948) · 2026-11-27 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Calibrates heterogeneous demonstrations into a shared camera-coordinate action space; ImageAct converts static-image geometry into robot motion targets to expand pretraining supervision.

**Interpretation limits.** Evaluated in simulation and on three real-robot platforms; results with different data, action coordinates, and post-training budgets do not form a single comparable ranking.


[Source 1](https://arxiv.org/abs/2611.37948) · [Source 2](https://microsoft.github.io/CogACT2/)

## LingBot-Map 2.0

[Reconsolidatable Streaming 3D Reconstruction](https://arxiv.org/abs/2611.36099) · 2026-11-26 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Lower layers retain streaming processing; upper layers switch between causal and bidirectional attention, reprocess keyframes, and refresh the cache to correct accumulated drift.

**Interpretation limits.** Keyframe reorganization adds computation; compare equal sequence lengths, trigger frequencies, and memory budgets.


[Source 1](https://arxiv.org/abs/2611.36099) · [Source 2](https://technology.robbyant.com/lingbot-map-v2)

## LingBot-Navi

[Scene-aware Navigation with Spatial Memory](https://arxiv.org/abs/2611.35914) · 2026-11-26 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Uses scene representations with spatial memory to support navigation, maintaining environmental structure and action context across observations.

**Interpretation limits.** Separate perception, memory, and planning contributions in navigation benchmarks, retaining sensor and path-evaluation conditions.


[Source 1](https://arxiv.org/abs/2611.35914) · [Source 2](https://technology.robbyant.com/lingbot-navi)

## SOLVE

[SOLVE: Sparse, Ordered Keyposes Make LLM Agents Versatile and Efficient Robot Manipulator](https://arxiv.org/abs/2611.34750) · 2026-11-25 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Generates sparse ordered 6-DoF end-effector keyposes and interpolates them with motion planning, using geometry queries and execution feedback for correction.

**Interpretation limits.** Paper headline 74.5% differs from the current official 74.96% without-Open result. Retain guidance, self-evolution and interaction budgets; company affiliation alone does not establish a company release report.

- **robodojo / SOLVE**: 79.5 Task progress score; sim · Agent · official exception; official-snapshot; board update 2026-12-09. Full success rate: 74.96%. Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2611.34750) · [Source 2](https://serenos.github.io/solve-website/)

## RoboARC

[RoboARC: Physical Puzzles for Robotic Manipulation under Spatial Constraints](https://arxiv.org/abs/2611.33390) · 2026-11-24 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Uses six constraint types and three robot types in MuJoCo, with frozen scenes, physics-based scorers, and bitwise-reproducible reference solutions.

**Interpretation limits.** The privileged 86% and standard 43% results use different information conditions and are not directly comparable. Zero success for four VLAs applies only to 18 single-arm zero-shot problems, not all manipulation tasks.


[Source 1](https://arxiv.org/abs/2611.33390) · [Source 2](https://www.microsoft.com/en-us/research/publication/roboarc-physical-puzzles-for-robotic-manipulation-under-spatial-constraints/) · [Source 3](https://roboarc.embodied-first-exam.ai)

## SimPWM

[Simulator-as-Proxy World Model for Robot Manipulation](https://arxiv.org/abs/2611.32786) · 2026-11-24 · The authors’ evaluation and methods were checked against the cited text.

Uses an explicit simulator proxy as a conditioning signal for video prediction and tests sensitivity to proxy perturbations.

**Interpretation limits.** The paper studies proxy sensitivity under specified conditions rather than robustness to arbitrary simulator error.


[Source 1](https://arxiv.org/html/2611.32786) · [Source 2](https://tingtingliao.github.io/SimPWM/)

## SANA-Robot

[SANA-Robot: Efficient World Action Model with Hybrid Memory](https://arxiv.org/abs/2611.28943) · 2026-11-21 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Combines linear global memory with sliding-window attention, using historical state for long-horizon world and action modeling.

**Interpretation limits.** The authors' 48.8% memory-ablation result is not the official Memory-column value. Hardware-specific latency does not generalize to other devices.

- **robodojo / SANA-Robot**: 34.31 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 27.09%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2611.28943) · [Source 2](https://robodojo-benchmark.com/data/leaderboard.generated.json) · [Source 3](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/SANA_Robot/README.md) · [Source 4](https://nvlabs.github.io/Sana/Robot/)

## ACE-Brain-0.7

[ACE-Brain-0.7: Learning Execution-Grounded Reasoning for Embodied Agents](https://arxiv.org/abs/2611.26519) · 2026-11-19 · Primary text reviewed for method and evaluation boundary.

Learns execution-grounded reasoning from questions about progress and outcomes across video prefixes.

**Interpretation limits.** Offline reasoning and spatial grounding scores do not establish an end-to-end control success rate.


[Source 1](https://arxiv.org/html/2611.26519) · [Source 2](https://github.com/DAXIAORobotics/ACE-Brain-0.7)

## MWA-Phoenix

[Phoenix: Learning Scene Structure Representations for Generalizable World-Action Models](https://arxiv.org/abs/2611.24938) · 2026-11-18 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Distills geometric and spatiotemporal knowledge from two teachers into DINOv3; a causal semantic VAE compresses scene structure for joint prediction with appearance latents and actions.

**Interpretation limits.** Approximately 39K effective hours are used for representation learning; WAM pretraining uses the robot subset, with separate post-training for each benchmark.

- **robodojo / MWA-Phoenix**: 41.61 Task progress score; realworld · Policy; official-snapshot; board update 2026-12-09. Full success rate: 30%. [Original results](https://robodojo-benchmark.com/leaderboard?bench=realworld)
- **robotwin / MWA-Phoenix**: 79.48 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 86.54%, C2R 72.42%. Approximately 39K effective hours are used for representation learning; WAM pretraining uses the robot subset, with separate post-training for each benchmark. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2611.24938) · [Source 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/MWA_Phoenix/README.md) · [Source 3](https://openphoenix-team.github.io/Phoenix-pages/)

## ResWAM

[ResWAM: Learning What Changes, Not What Stays, for World-Action Models](https://arxiv.org/abs/2611.19559) · 2026-11-14 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Learns future changes relative to the current observation in a frozen visual encoder's latent space, jointly with action flow matching to reduce the burden of modeling static backgrounds.

**Interpretation limits.** The authors report RoboDojo 13.41 Score / 9.40% SR, whereas this official snapshot shows 12.67 / 8.87; the sources must be distinguished. This note uses the abstract and official model page, without a full table-by-table paper audit.

- **robodojo / ResWAM**: 12.67 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 8.87%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2611.19559) · [Source 2](https://robodojo-benchmark.com/data/leaderboard.generated.json) · [Source 3](https://github.com/OPTML-Group/ResWAM)

## Envisioning Agentic Robotics

[Envisioning Agentic Robotics: A New Era of Robotic Systems](https://arxiv.org/abs/2611.18359) · 2026-11-13 · Primary text reviewed for method and evaluation boundary.

Defines a role for foundation models and embodied harnesses in an agentic robotics architecture and research roadmap.

**Interpretation limits.** The roadmap discusses benchmarks and case studies but does not introduce a common experimental result across them.


[Source 1](https://arxiv.org/html/2611.18359) · [Source 2](https://grid-robotics-official.github.io/agentic-robotics-roadmap)

## ESI

[ESI: An Embodied Self-Improvement Flywheel for LLM-VLA Agents](https://arxiv.org/abs/2611.18176) · 2026-11-13 · Primary text reviewed for method and evaluation boundary.

Organizes deployment feedback into an embodied self-improvement loop for reasoning and reactive robot policies.

**Interpretation limits.** Pipeline and comparison results depend on the reported harness, training stages and evaluation configuration.


[Source 1](https://arxiv.org/html/2611.18176)

## X-Nav

[X-Nav Technical Report: Real-World Long-Horizon Indoor-to-Outdoor Navigation on a Humanoid Robot](https://arxiv.org/abs/2611.17598) · 2026-11-12 · The authors’ evaluation and methods were checked against the cited text.

Combines navigation goals, a skill interface, and obstacle avoidance for language-directed indoor-to-outdoor missions on a biped.

**Interpretation limits.** The reported long mission is on Lingxi X2. Target approach and low-level control also use lidar and odometry.


[Source 1](https://arxiv.org/html/2611.17598) · [Source 2](https://jingyu198.github.io/jingyu.github.io/x-nav/en/index.html)

## DexRemo

[DexRemo: A Force-Sensing Hand Platform and Task Suite for Contact-Rich Removal Manipulation](https://arxiv.org/abs/2611.15981) · 2026-11-11 · The authors’ evaluation and methods were checked against the cited text.

Introduces fingertip force sensing and a shared wrist-frame representation for nine physical removal and retrieval scenarios.

**Interpretation limits.** The protocol starts from a locally positioned hand and evaluates specified contact-rich removal tasks.


[Source 1](https://arxiv.org/html/2611.15981) · [Source 2](https://dexremo.github.io/)

## GR00T 2

[GR00T 2: Scaling Robot Foundation Models for Generalization, Dexterity, and Adaptation](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf) · 2026-11-09 · Methods and evaluation scope were checked against the report and official descriptions; results were not independently reproduced.

A single diffusion Transformer jointly denoises video and actions with small embodiment-specific action heads; Turbo uses compact representations and a smaller model for whole-body mobile manipulation.

**Interpretation limits.** The 40% result across 50 tasks is a zero-shot trial success rate, whereas 40/50 counts tasks with at least one success. The 95% five-demonstration result follows LoRA adaptation. The project still states Code Available in December.


[Source 1](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf) · [Source 2](https://research.nvidia.com/labs/gear/gr00t-2/) · [Source 3](https://blogs.nvidia.com/blog/robotics-simulation-advancements-corl/)

## LingBot-Touch

[Learning Heterogeneous Tactile Representation for General Dexterous Manipulation](https://arxiv.org/abs/2611.12806) · 2026-11-09 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Encodes piezoresistive, magnetic, and visuotactile sensors into shared tactile tokens, then integrates them with diffusion policies or VLAs for contact-rich manipulation.

**Interpretation limits.** Evaluate tactile-sensor coverage separately from policy adaptation; shared representations across sensors do not imply calibration-free transfer to new hardware.


[Source 1](https://arxiv.org/abs/2611.12806) · [Source 2](https://technology.robbyant.com/lingbot-touch)

## Meituan-Robotics-0

[Meituan-Robotics-0: A Vision-Language-Action Foundation Model for Desktop Manipulation](https://arxiv.org/abs/2611.08577) · 2026-11-05 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Discrete-action pretraining connects multimodal semantics to continuous flow-matching control; Rollback pairs replaced policy segments with human corrections for post-training.

**Interpretation limits.** The authors' RoboTwin experiments may differ from the official Clean50 snapshot; deployment videos include accelerated playback.

- **robodojo / Meituan-Robotics-0**: 21.68 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 15.73%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2611.08577)

## SLA

[SLA: Scaling Spatial-Language-Action Model via Continual Pre-training](https://arxiv.org/abs/2611.08373) · 2026-11-05 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Continues pretraining from pi0.5, using feature gating to aggregate visual layers for 3D-teacher alignment while retaining spatial supervision and probabilistic state dropout during post-training.

**Interpretation limits.** Auxiliary geometric modules are used only in training; inference retains the original VLA and does not require measured depth input.

- **robodojo / SLA-Preview**: 42.33 Task progress score; realworld · Policy; official-snapshot; board update 2026-12-09. Full success rate: 33.89%. [Original results](https://robodojo-benchmark.com/leaderboard?bench=realworld)
- **robotwin / SLA**: 79.15 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 85.96%, C2R 72.34%. Auxiliary geometric modules are used only in training; inference retains the original VLA and does not require measured depth input. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2611.08373) · [Source 2](https://sla.github.io/)

## HumanWAM-Goal

[Open-HumanWAM: An Open Recipe for Scaling Human and Robot Experience for Embodied Foundation Models](https://arxiv.org/abs/2611.06817) · 2026-11-04 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Pairs 50,000 hours of egocentric data with hand-motion and language annotations; the Goal variant mixes human and robot data for visual-goal-conditioned joint world-action generation.

**Interpretation limits.** The leaderboard version uses external GPT Image2.5 goal images and task-level agent reference annotations at inference; paper scores of 92.70/84.60 and board scores of 92.66/86.50 are distinct records.

- **robotwin / HumanWAM-Goal**: 89.58 Mean success (%); cotrain · RGB · external goal; submitter-reported; board update 2026-12-02. C2C 92.66%, C2R 86.5%. The board configuration uses external goal images from GPT Image 2.5 at inference and task-specific agent-generated reference annotations. The paper's 92.70/84.60 and the board's 92.66/86.50 are separate records. [Original results](https://github.com/XPolicyLab/XPolicyLab/pull/232)

[Source 1](https://arxiv.org/abs/2611.06817) · [Source 2](https://dagroup-pku.github.io/open-humanwam/)

## PyRUA-REAL

[PyRUA-REAL: Robot Exploration and Adaptive Learning through RSI in the Real World](https://arxiv.org/abs/2611.06768) · 2026-11-04 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Uses physical exploration and program refinement to accumulate persistent memory and reusable skills, then deploys programs with reduced or absent online agent reasoning.

**Interpretation limits.** The paper reports 91.1% across eight real tasks and 84.4% across 42 simulated tasks. These are not the December official simulation Agent row. The model name does not make that row real-world.

- **robodojo / PyRUA-REAL**: 81.41 Task progress score; sim · Agent · official exception; official-snapshot; board update 2026-12-09. Full success rate: 76.75%. Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2611.06768) · [Source 2](https://dagroup-pku.github.io/PyRUA-Lean/real/)

## Cosmos Simulation

[Interactive World Simulation with Cosmos for Physical AI](https://arxiv.org/abs/2611.06627) · 2026-11-04 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Supports both direct prediction of actions' visual consequences and observation generation from states maintained by an external physics simulator.

**Interpretation limits.** The report covers both driving and robotics; this catalog emphasizes navigation and manipulation. Visual interaction consistency does not establish accurate contact physics.


[Source 1](https://arxiv.org/abs/2611.06627) · [Source 2](https://research.nvidia.com/labs/cosmos-lab/cosmos-simulation/)

## Auriga

[Auriga Technical Report: A Task-Agnostic Agent Harness for Zero-Shot Embodied Manipulation](https://arxiv.org/abs/2611.01112) · 2026-10-31 · Primary text reviewed for method and evaluation boundary.

Uses one robot execution interface to connect a persistent coding agent to trajectory preview, action and measured feedback.

**Interpretation limits.** Its frozen harness and three-seed RoboDojo simulation evaluation are distinct from official board snapshots.


[Source 1](https://arxiv.org/html/2611.01112) · [Source 2](https://auriga.stelledge.com/)

## RynnVLA-Latent

[RynnVLA-Latent: Scaling Robotic Manipulation Foundation Models with 3D-Grounded Latent Actions](https://arxiv.org/abs/2610.34356) · 2026-10-25 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Learns latent actions from 3D motion cues and camera-motion compensation, scaling the transfer of human-video pretraining to robot control.

**Interpretation limits.** Separate contributions from the action tokenizer, video-data scale, and post-training; retain LIBERO and LIBERO-Plus as distinct evaluations.


[Source 1](https://arxiv.org/abs/2610.34356) · [Source 2](https://github.com/alibaba-damo-academy/RynnVLA-Latent)

## WorldScape-R²SI

[R2SI: Recursive Robot Self-Improvement via a Bi-Level Agentic System with Agent–Model Co-Evolution](https://r2si.worldscape.io/report.pdf) · 2026-10-24 · The recursion agent changes both the harness and reactive model weights. The report names the exact WorldScape system.

Improves a robot agent by revising reusable skills and retraining a reactive controller from selected execution records.

**Interpretation limits.** The later Agent board aggregate excludes Open. Compare only scores produced under the same aggregation and simulation protocol.

- **robodojo / WorldScape-R²SI**: 45.93 Task progress score; sim · Agent; official-snapshot; board update 2026-12-09. Full success rate: 37.31%. The October report names the exact system and includes Open in Table 4 (46.58 progress, 39.35% full success). The December Agent board excludes Open (45.93 progress, 37.31% full success). [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://r2si.worldscape.io/report.pdf) · [Source 2](https://r2si.worldscape.io/)

## RynnUnify

[RynnUnify: Towards Unified Embodied Brain](https://arxiv.org/abs/2610.32965) · 2026-10-23 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Interleaved video-language reasoning connects spatial understanding to long-horizon visual planning, with extensions for agent decisions and world-action modeling.

**Interpretation limits.** World-action results cover selected RoboCasa composite tasks and three real-robot tasks, not the entire RoboCasa benchmark or general household evaluation.


[Source 1](https://arxiv.org/abs/2610.32965) · [Source 2](https://alibaba-damo-academy.github.io/RynnUnify.github.io/)

## PhaseDiag

[Beyond Success Rate: Phase-Conditioned Diagnosis of Behavior Cloning Policies for Robotic Manipulation](https://arxiv.org/abs/2612.08042) · 2026-10-23 · Primary text reviewed for method and evaluation boundary.

Diagnoses behavior-cloning failures by measuring execution at distinct manipulation phases.

**Interpretation limits.** The diagnostic describes failure patterns under the examined demonstrations and policies.


[Source 1](https://arxiv.org/html/2612.08042)

## PICA-WAM

[PICA-WAM: Visual Perturbation Invariance via Cross-Appearance Self-Alignment in World Action Models](https://arxiv.org/abs/2610.26813) · 2026-10-19 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

An EMA teacher provides deep targets from original views while an online model aligns shallow action features from perturbed views, strengthening invariance to task-irrelevant appearance.

**Interpretation limits.** A training framework applicable to multiple WAMs. This board's adapter uses InternW0-Delta as its backbone; results from different backbones are not interchangeable.

- **robotwin / PICA-WAM**: 82.69 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 90.68%, C2R 74.7%. A training framework applicable to multiple WAMs. This board's adapter uses InternW0-Delta as its backbone; results from different backbones are not interchangeable. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2610.26813) · [Source 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/PICA_WAM/README.md) · [Source 3](https://github.com/YudeZou/PICA-WAM-release)

## PrismWAM

[PrismWAM: Decoupling State Representations in World Action Models](https://arxiv.org/abs/2610.26564) · 2026-10-19 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Decouples semantic RGB planning, physical depth rollouts, and action decoding; future RGB is a training target, while inference jointly generates depth and actions.

**Interpretation limits.** This board configuration requires measured depth. The abstract's description of initial RGB observations does not establish an RGB-only input protocol.

- **robotwin / PrismWAM**: 70.57 Mean success (%); cotrain · RGB-D; official-snapshot; board update 2026-12-02. C2C 87.98%, C2R 53.16%. This board configuration requires measured depth. The abstract's description of initial RGB observations does not establish an RGB-only input protocol. [Original results](https://robotwin-platform.github.io/leaderboard)
- **robotwin / PrismWAM***: 83.67 Mean success (%); cotrain · RGB-D; official-snapshot; board update 2026-12-02. C2C 91.84%, C2R 75.5%. The 15B model and additional video pretraining differ from standard PrismWAM. Both use measured depth; preserve the meaning of the asterisk. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2610.26564) · [Source 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/PrismWAM/README.md) · [Source 3](https://prism-wam.github.io/)

## ERIBench

[ERIBench: A Comprehensive Benchmark for Embodied Reference Interaction in Human-Robot Scenarios](https://arxiv.org/abs/2612.08034) · 2026-10-19 · Primary text reviewed for method and evaluation boundary.

Benchmarks how embodied models interpret multimodal referring expressions in human–robot scenes.

**Interpretation limits.** The benchmark measures semantic and geometric reference understanding under its annotated interaction scenarios.


[Source 1](https://arxiv.org/html/2612.08034)

## ACE-Brain-0.6

[ACE-Brain-0.6: Scaling Spatial Grounding for Physical Foundation Models](https://arxiv.org/abs/2610.27040) · 2026-10-19 · Primary text reviewed for method and evaluation boundary.

Constructs verifiable spatial grounding supervision at scale to improve a compact embodied reasoning model.

**Interpretation limits.** The seven public benchmarks and the team's separate robot-scene benchmark establish spatial grounding evidence.


[Source 1](https://arxiv.org/html/2610.27040) · [Source 2](https://github.com/DAXIAORobotics/ACE-Brain-0.6)

## LIBERO-Pro2.0

[LIBERO-Pro2.0: A Benchmark for Evaluating the Robustness of Embodied Foundation Models](https://arxiv.org/abs/2610.24587) · 2026-10-17 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Six robustness dimensions and 39,390 trajectories for robustness training. Separate static perturbations from runtime interventions and baseline from robustness-data training.

**Interpretation limits.** The paper evaluates 17 policies under a distinct protocol, not standard four-suite LIBERO.


[Source 1](https://arxiv.org/abs/2610.24587) · [Source 2](https://github.com/LIBERO-Pro-Team/LIBERO-Pro2.0)

## HexaShell

[HexaShell: A Universal Harness for Robot Coding Agents in Simulation and the Real World](https://arxiv.org/abs/2610.23479) · 2026-10-16 · Universal v3 method and results reviewed in the company report.

Exposes perception, motion and state tools through Python cells, connecting VLM reasoning with calibrated geometry and a common robot execution interface.

**Interpretation limits.** The v2 Preview and v3 Universal designs share one arXiv identity but differ materially. Preview paper aggregation includes five groups, unlike the official Agent average without Open. Keep version-specific report links and original board scores.

- **robodojo / HexaShell-Preview**: 51.98 Task progress score; sim · Agent · official exception; official-snapshot; board update 2026-12-09. Full success rate: 44.75%. Version-specific report: https://arxiv.org/abs/2610.23479v2. Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / HexaShell**: 89.8 Task progress score; sim · Agent · official exception; official-snapshot; board update 2026-12-09. Full success rate: 87.52%. Version-specific report: https://arxiv.org/abs/2610.23479v3. Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/html/2610.23479v3) · [Source 2](https://hexafuture.ai/blog/hexashell-universal/) · [Source 3](https://hexafuture.ai/blog/hexashell-universal/assets/HexaShell-Universal-20261104.pdf)

## EmbodiedEvo

[EmbodiedEvo: Self-Evolving Coding Agent For Physical Intelligence](https://arxiv.org/abs/2610.18867) · 2026-10-13 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Converts interaction feedback into reusable code skills and diagnostic lessons, freezes the accumulated experience, and transfers it to fresh agents without changing model weights.

**Interpretation limits.** The paper reports 44.48 Score / 37.82% success; the December Agent snapshot reports 43.40 / 36.38 under a different aggregation. Do not confuse similarly named projects. The public repository had not selected a project-wide license when checked.

- **robodojo / EmbodiedEvo**: 43.4 Task progress score; sim · Agent · official exception; official-snapshot; board update 2026-12-09. Full success rate: 36.38%. Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2610.18867) · [Source 2](https://lab.einsia.ai/embodiedevo/)

## Being-M0.7

[Being-M0.7: A Latent World-Action Model for Humanoid Robots](https://arxiv.org/abs/2610.11283) · 2026-10-08 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Learns visuomotor priors from mixed video, action, and paired human data; after intermediate robot training, a gated cross-attention action expert outputs whole-body commands.

**Interpretation limits.** Human actions are not directly executable joint commands; retain separate evaluation boundaries for SIMPLE and Unitree G1 real-robot tasks.


[Source 1](https://arxiv.org/abs/2610.11283) · [Source 2](https://research.beingbeyond.com/being-m07)

## VPP2

[Video Prediction Policy 2: Predict Better, Act Better](https://arxiv.org/abs/2610.10270) · 2026-10-07 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Jointly trains a pretrained video generator and an action branch, combining visual-future prediction with robot-action modeling.

**Interpretation limits.** Separate RoboDojo standard/randomized generalization, Open, and overall averages. A high standard-scene score does not establish that open-ended tasks are solved.

- **robodojo / VPP2**: 39.26 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 32.26%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / VPP2-Preview**: 31.4 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 25.62%. Family reference only; not the exact checkpoint described in this paper. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2610.10270) · [Source 2](https://robodojo-benchmark.com/data/leaderboard.generated.json) · [Source 3](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/VPP2/README.md) · [Source 4](https://github.com/roboterax/video-prediction-policy-2)

## NAVA-WAM

[Native Action-Prior Learning from Videos for World Action Models](https://arxiv.org/abs/2610.03391) · 2026-10-02 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Trains Action-DiT with structured cross-stream attention while freezing Video-DiT; post-training uses asymmetric attention and cached visual features, iteratively denoising actions only.

**Interpretation limits.** The 93.3% real-robot result covers only three tasks with five trials each. The 379.2 ms figure is per server call on one H100; 15.8 ms is normalized by executed actions and is not closed-loop call latency.


[Source 1](https://arxiv.org/abs/2610.03391) · [Source 2](https://zhaochongan.github.io/projects/NAVA-WAM/)

## ProWAM

[World Action Modeling with Progressive Visual Planning](https://arxiv.org/abs/2610.02508) · 2026-10-01 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Pretrains subgoal prediction on action-free videos, then jointly trains actions; one video-backbone pass caches subgoal features, so closed-loop replanning requires only lightweight action denoising.

**Interpretation limits.** LIBERO-Plus 85.8%, randomized RoboTwin 75.7%, and real-world novel-environment 70% use different protocols; the RoboTwin clean score of 85.8% must not be labeled randomized.


[Source 1](https://arxiv.org/abs/2610.02508) · [Source 2](https://sii-ferenas.github.io/ProWAM-page/)

## ViGAR

[Rethinking World-Action Model for Compositional and In-Context Robotic Manipulation](https://arxiv.org/abs/2610.02368) · 2026-10-01 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Separates visual-subgoal planning from execution; the executor jointly generates future visual trajectories and actions conditioned on each subgoal.

**Interpretation limits.** Real-world experiments cover a limited set of compositional and in-context tasks. A goal-image-conditioned model does not establish general success on open-ended language tasks.

- **robotwin / ViGAR**: 74.51 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 82%, C2R 67.02%. Real-world experiments cover a limited set of compositional and in-context tasks. A goal-image-conditioned model does not establish general success on open-ended language tasks. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2610.02368) · [Source 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/ViGAR/README.md) · [Source 3](https://github.com/DAGroup-PKU/ViGAR)

## UniWAM

[UniWAM: Unified World-Action Model](https://arxiv.org/abs/2610.02054) · 2026-10-01 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Jointly models physical reasoning, world generation, and action prediction using VQA, human egocentric, and robot supervision, with historical actions initializing flow matching.

**Interpretation limits.** Distinguish model pretraining from board-specific post-training. The paper's first release is later than the initial board entry.

- **robotwin / UniWAM**: 71.34 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 75.12%, C2R 67.56%. Distinguish model pretraining from board-specific post-training. The paper's first release is later than the initial board entry. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2610.02054) · [Source 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/UniWAM/README.md) · [Source 3](https://github.com/UniWAM/UniWAM)

## PyRUA-Lean

[Fewer Tokens, Better Action: GPT-6 Astra Robot Agents with 14% Higher Success Rate but 65% Fewer Tokens](https://arxiv.org/abs/2610.01939) · 2026-10-01 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Composes robot primitives and optional VLA policies in executable Python cells, with local checks, retries and requested observations.

**Interpretation limits.** The reported 65% token saving applies to jointly solved instances in a matched comparison. Paper evaluations and the current Agent-without-Open board row are separate observations.

- **robodojo / PyRUA-Lean**: 53.93 Task progress score; sim · Agent · official exception; official-snapshot; board update 2026-12-09. Full success rate: 48.37%. Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2610.01939) · [Source 2](https://dagroup-pku.github.io/PyRUA-Lean/)

## EWAM

[EWAM: Emergent Depth-Wise Specialization in a Unified Embodied Model -- From Semantic Understanding through Visual Foresight to Action](https://arxiv.org/abs/2609.39973) · 2026-09-30 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Asymmetric joint attention lets action tokens read semantic, current/future visual, and action information at different depths; specialization emerges without hierarchical labels.

**Interpretation limits.** Depth-wise refers to network depth, not depth-sensor input. Distinguish the robot-data and human-video pretraining regimes.

- **robodojo / EWAM**: 15.2 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 9.37%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robotwin / EWAM**: 77.12 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 82.16%, C2R 72.08%. Depth-wise refers to network depth, not depth-sensor input. Distinguish the robot-data and human-video pretraining regimes. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2609.39973) · [Source 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/EWAM/README.md) · [Source 3](https://github.com/Wanghao00pro/EWAM)

## Discrete Forcing

[Discrete Forcing: Infusing Discrete Guidance into Continuous Denoising for Few-Step Action Experts](https://arxiv.org/abs/2609.39526) · 2026-09-30 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Predicts a discrete coarse action structure before continuous refinement; both branches share a DiT and each performs one forward pass.

**Interpretation limits.** Fewer inference steps do not guarantee the same latency benefit on every platform. Randomized-scene performance remains substantially below clean-scene performance on this board.

- **robotwin / Discrete Forcing**: 35.26 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 59.32%, C2R 11.2%. Fewer inference steps do not guarantee the same latency benefit on every platform. Randomized-scene performance remains substantially below clean-scene performance on this board. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2609.39526) · [Source 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/Discrete_Forcing/README.md) · [Source 3](https://discrete-forcing.github.io/index.html)

## InternW0-Δ

[InternW0-$Δ$: A World Action Model Bridging Predictive Dynamics and Actions with 20K+ Hours of Open Data](https://arxiv.org/abs/2609.31394) · 2026-09-25 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Integrates video, semantic, and 4D geometric priors into action learning through MoT, using future supervision during training to form action-ready latent representations.

**Interpretation limits.** Geometric teachers and future supervision are used during training; deployment does not require generating future video at every step.

- **robodojo / InternW0-Δ**: 30.77 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 23.91%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / InternW0-Δ**: 38.9 Task progress score; realworld · Policy; official-snapshot; board update 2026-12-09. Full success rate: 31.7%. [Original results](https://robodojo-benchmark.com/leaderboard?bench=realworld)

[Source 1](https://arxiv.org/abs/2609.31394)

## EmbodiedSWE

[EmbodiedSWE: Coding Agents for Long Horizon Dexterous Robotics](https://arxiv.org/abs/2609.27308) · 2026-09-23 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Coding agents write, execute, and debug programs for long-horizon dexterous tasks in simulation; verified solutions are expanded into policy-training demonstrations.

**Interpretation limits.** The approach may depend on task instances and substantial interaction budgets; real-world transfer examples have limited coverage, so costs and success rates should be reported together.


[Source 1](https://arxiv.org/abs/2609.27308) · [Source 2](https://embodiedswe.github.io/)

## PatchWAM

[An Action Is Worth One Patch: Unified World-Action Modeling with PatchWAM](https://arxiv.org/abs/2609.25961) · 2026-09-22 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Maps continuous actions into visual patches through a fixed mapping, using one generative backbone to jointly predict actions and futures without a separate action expert.

**Interpretation limits.** The formal paper is titled PatchWAM; its arXiv identifier must not be assigned to Awomo. Full-data experiments include augmented demonstrations.

- **robotwin / PatchWAM**: 79.14 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 91.56%, C2R 66.72%. The adapter originally marked the technical report as forthcoming and arXiv as unavailable. The correspondence between the board's PatchWAM and the Lite checkpoint still needs verification. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2609.25961)

## MachEmbodied-U0

[MachEmbodied-U0: Unified Understanding and Generation Model for Embodied Intelligence](https://arxiv.org/abs/2609.25627) · 2026-09-22 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

An understanding expert guides joint visual-dynamics and action generation through subtasks and interaction locations, with multirate positional encoding aligning different frequencies.

**Interpretation limits.** RGB, depth, normals, and optical-flow supervision vary with data availability; benchmark inputs are not necessarily identical.

- **robodojo / MachEmbodied-U0**: 17.78 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 11.51%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2609.25627)

## ME-Brain-1.0

[ME-Brain-1.0: Memory, Cognition and Action for Evolving Embodied Intelligence](https://arxiv.org/abs/2609.24271) · 2026-09-21 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Combines hierarchical memory, a cognitive core, and event-driven action/world prediction, using experience updates for continued improvement.

**Interpretation limits.** The public implementation mainly covers action-model training and inference. The planned full cognitive/robotic system must not be described as entirely open source.

- **robodojo / ME-Brain-1.0**: 21.67 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 15.99%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2609.24271) · [Source 2](https://robodojo-benchmark.com/data/leaderboard.generated.json) · [Source 3](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/ME_Brain_1/README.md) · [Source 4](https://github.com/MachEmbodied/Focus-VLWA)

## ME-Dex-1.0

[ME-Dex 1.0: Bringing Heterogeneous Tactile Sensing into World Action Modeling](https://arxiv.org/abs/2609.21449) · 2026-09-18 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Video, tactile, and action experts use joint flow matching within a MoT; a canonical hand model and tactile encoder accommodate heterogeneous sensors.

**Interpretation limits.** Clean50 training includes additional tactile replay. Board inference has no measured tactile input: values are zeroed while retaining the sensor mask. New upstream AE/VAE results of 80.4/82.5 must not overwrite the official 78.85.

- **robotwin / ME-Dex-1.0**: 78.85 Mean success (%); cotrain · RGB · tactile replay; official-snapshot; board update 2026-12-02. C2C 89.58%, C2R 68.12%. Clean50 training includes additional tactile replay. Board inference has no measured tactile input: values are zeroed while retaining the sensor mask. New upstream AE/VAE results of 80.4/82.5 must not overwrite the official 78.85. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2609.21449) · [Source 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/ME_Dex_1_0/README.md) · [Source 3](https://github.com/MachEmbodied/ME-Dex-1.0)

## Agent-as-Policy

[Agent as Policy for Robotic Manipulation](https://arxiv.org/abs/2609.12541) · 2026-09-11 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Places visual interpretation, planning, program generation and feedback adaptation inside a general coding agent's robot-control loop.

**Interpretation limits.** Paper identity is resolved; exact deployment configuration and the official Agent exception flag still matter. Current arXiv authorship is used rather than older secondary lists.

- **robodojo / Agent-as-Policy**: 63.46 Task progress score; sim · Agent · official exception; official-snapshot; board update 2026-12-09. Full success rate: 54.42%. Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2609.12541)

## OpenWAM-α

[OpenWAM: An Open, Modular Exploration Towards Systematic World-Action Model Pretraining](https://arxiv.org/abs/2609.07398) · 2026-09-07 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

A modular world-action pretraining approach with public models and training implementations for comparing video/action modeling designs.

**Interpretation limits.** The alpha model corresponds to the framework paper; shared naming does not justify substituting results from later versions.

- **robodojo / OpenWAM-α**: 17.18 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 11.92%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / OpenWAM-α**: 37.6 Task progress score; realworld · Policy; official-snapshot; board update 2026-12-09. Full success rate: 24.4%. [Original results](https://robodojo-benchmark.com/leaderboard?bench=realworld)

[Source 1](https://arxiv.org/abs/2609.07398) · [Source 2](https://robodojo-benchmark.com/data/leaderboard.generated.json) · [Source 3](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/OpenWAM/README.md) · [Source 4](https://github.com/OpenWAM-Official/OpenWAM)

## SimpleMemVLA

[SimpleMemVLA: A Simple but Effective Native-Video Memory for Vision-Language-Action Models](https://arxiv.org/abs/2609.05533) · 2026-09-02 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Retains timestamped video history directly as VLM context, conditions the action head on subtask hidden states, and prefills shared history for adjacent decisions during execution.

**Interpretation limits.** Full history adds context and memory costs, and speed depends on cache reuse; action frequency alone is insufficient to compare inference latency.

- **robodojo / SimpleMemVLA**: 12.58 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 9.27%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2609.05533)

## PredVLA

[PredVLA: Predictive Sensorimotor Modeling for Sub-Million-Parameter Robot Manipulation](https://arxiv.org/abs/2608.26673) · 2026-08-27 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Uses hierarchical recursive predictive coding to update latent states online from prediction errors, enabling language-conditioned manipulation with few trainable parameters.

**Interpretation limits.** 0.68M refers to trainable parameters, excluding the frozen frontend. Keep the three-suite mean of 86.9 and four-suite mean of 75.4 separate.

- **libero / PredVLA**: 75.35 Success (%); Primary · PredVLA; primary-table-checked; index snapshot 2026-11-30. Original evaluation table checked on 2026-12-07. Fourteen independently trained seeds; 675,732 trainable parameters excluding frozen frontend, no robot-data pretraining. Four-suite mean 75.35 differs from the three-suite mean 86.94; retain seed variability. [Original results](https://arxiv.org/html/2608.26673)

[Source 1](https://arxiv.org/abs/2608.26673)

## τ0-VLA

[$τ_0$-VLA: a Hierarchical Robot Foundation Model with World-Model-Guided Test-Time Computation](https://arxiv.org/abs/2608.16885) · 2026-08-17 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

A high-level module generates subtasks from execution memory and searches world-model candidates for difficult decisions; a low-level module executes actions, allowing inference compute to scale with difficulty.

**Interpretation limits.** More search adds latency; record improvements in subtask prediction separately from closed-loop task success.


[Source 1](https://arxiv.org/abs/2608.16885) · [Source 2](https://tau0-vla.github.io/)

## GigaBrain-0.7

[GigaBrain-0.7: Scaling Embodied Foundation Models to Emergent Capabilities with a Three-System Architecture](https://arxiv.org/abs/2608.15875) · 2026-08-16 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Unifies understanding, prediction, and action in three systems, jointly aligned in one stage using over 37,000 hours of heterogeneous embodied data.

**Interpretation limits.** Pretraining budgets differ across models; official-board results are not zero-shot evaluations.

- **robotwin / GigaBrain-0.7**: 67.36 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 66.8%, C2R 67.92%. Pretraining budgets differ across models; official-board results are not zero-shot evaluations. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2608.15875) · [Source 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/GigaBrain_0_7/README.md) · [Source 3](https://github.com/open-gigaai/giga-brain-0)

## G0.5

[G0.5: One Autoregressive Stream for Robot Reasoning and Action](https://arxiv.org/abs/2608.11739) · 2026-08-12 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Uses a shared autoregressive decoder for reasoning and action tokens, combining a cross-embodiment action vocabulary, native chain-of-thought, and visual history.

**Interpretation limits.** An unspecified GalaxeaVLA version on RoboTwin cannot automatically be mapped to G0.5.

- **robodojo / GalaxeaVLA (G0.5)**: 20.23 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 14.88%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2608.11739)

## 4D-WAM

[4D-WAM: Infusing Spatiotemporal Awareness into World Action Models through Trajectory Fields](https://arxiv.org/abs/2608.08023) · 2026-08-08 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Injects spatiotemporal knowledge from 3D trajectory fields into WAM features through adjacent-frame motion alignment and final-destination alignment.

**Interpretation limits.** Do not confuse this work with the similarly named autonomous-driving paper 2608.10107. This method uses alignment during training.

- **robotwin / 4D-WAM**: 61.65 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 81.5%, C2R 41.8%. Do not confuse this work with the similarly named autonomous-driving paper 2608.10107. This method uses alignment during training. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2608.08023)

## Gemini Robotics 2 Safety

[Gemini Robotics 2: Safety Evaluations](https://storage.googleapis.com/deepmind-media/gemini-robotics/Gemini-Robotics-2-Safety.pdf) · 2026-07-29 · Methods and evaluation scope were checked against the report and official descriptions; results were not independently reproduced.

Introduces ASIMOV-Agentic with offline single-step evaluation, multiround VLA-tool simulation, and stopping-behavior evaluation on the Apollo2 humanoid.

**Interpretation limits.** The report explicitly focuses on high-level semantic safety and orchestration, not low-level functional-safety hardware, redundancy, or real-time guarantees; it is neither a complete architecture report nor safety certification.


[Source 1](https://storage.googleapis.com/deepmind-media/gemini-robotics/Gemini-Robotics-2-Safety.pdf) · [Source 2](https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/)

## HumanCLAW

[HumanCLAW: Can Vision-Language Models Act Through a Body?](https://arxiv.org/abs/2607.27180) · 2026-07-29 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Converts atomic skill commands into subsecond continuous whole-body actions; 1,218 egocentric long-horizon search-navigation-interaction episodes cover 41 indoor scenes.

**Interpretation limits.** The best result of 16.8% across nine VLMs belongs to this simulation protocol. Low-level execution errors are deliberately separated, so it does not measure end-to-end real-robot reliability.


[Source 1](https://arxiv.org/abs/2607.27180) · [Source 2](https://arxiv.org/html/2607.27180v2) · [Source 3](https://human-claw.github.io)

## KinRT

[Route by Kinematics, Act by Observation: Kinematics-Supervised Expert Routing in MoE-Augmented VLA](https://arxiv.org/abs/2607.26807) · 2026-07-29 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Uses kinematic information for expert routing and current visual observations for action prediction.

**Interpretation limits.** The adapter's limited-task or dual-configuration experiments are not equivalent to a complete 35-task evaluation.

- **robodojo / KinRT**: 13.02 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 8.8%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2607.26807) · [Source 2](https://robodojo-benchmark.com/data/leaderboard.generated.json) · [Source 3](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/KinRT/README.md) · [Source 4](https://github.com/gleeacast/KinRT)

## WorldScape Policy 2.0

[WorldScape Policy 2.0: Empowering Steerable World Action Modeling with Reasoning-Augmented Memory and In-Context Learning](https://arxiv.org/abs/2607.18840) · 2026-07-21 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Combines causal short-term visual memory with event-level long-term memory for retrieval-augmented planning; ManipEvent-5M supports text, goal-image, and video-context control.

**Interpretation limits.** Autonomous and interactive visual-goal modes require separate comparisons; this model has version updates.

- **robotwin / WorldScape Policy 2.0**: 61.71 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 84.92%, C2R 38.5%. Autonomous and interactive visual-goal modes require separate comparisons; this model has version updates. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2607.18840) · [Source 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/WorldScape_Policy_2/README.md) · [Source 3](https://manifoldai-research.github.io/WorldScape-Policy/)

## RynnBrain 1.1

[RynnBrain 1.1: Towards More Capable and Generalizable Embodied Foundation Model](https://arxiv.org/abs/2607.17977) · 2026-07-20 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Adds contact-point prediction, 3D grounding, and cross-embodiment action masks to connect embodied understanding with executable actions.

**Interpretation limits.** The 122B-A10B and smaller models have different native capability configurations; VLM and VLA evaluations must remain separate.


[Source 1](https://arxiv.org/abs/2607.17977) · [Source 2](https://github.com/alibaba-damo-academy/RynnBrain)

## Xiaomi-Robotics-1

[Xiaomi-Robotics-1: Scaling Vision-Language-Action Models with over 100K Hours of Real-World Trajectories](https://arxiv.org/abs/2607.15330) · 2026-07-16 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Scales real-robot trajectories beyond 100,000 hours to study how data growth affects VLA policy performance and generalization.

**Interpretation limits.** Check pretraining coverage, downstream adaptation volume, and actual control frequency together; data hours alone do not establish capability.

- **robodojo / Xiaomi-Robotics-1**: 20.07 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 13.93%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2607.15330) · [Source 2](https://robotics.xiaomi.com/xiaomi-robotics-1.html)

## RoboTTT

[RoboTTT: Context Scaling for Robot Policies](https://arxiv.org/abs/2607.15275) · 2026-07-16 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Combines recurrent fast-weight states with sequence action forcing and truncated backpropagation to explore video-demonstration in-context imitation and online policy improvement.

**Interpretation limits.** The 87% figure is a relative performance improvement over a single-step-context baseline, not an absolute success rate; long-horizon assembly conclusions apply to the authors' tasks and trial counts.


[Source 1](https://arxiv.org/abs/2607.15275) · [Source 2](https://research.nvidia.com/labs/gear/robottt/)

## Hy-Embodied-VLM 1.0

[Hy-Embodied-VLM-1.0: Efficient Physical-World Agents](https://arxiv.org/abs/2607.12894) · 2026-07-14 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Organizes embodied reasoning around state understanding, action transitions, and sequential decisions for physical-world agents.

**Interpretation limits.** Separate VLM reasoning from low-level action execution; improved static question answering does not demonstrate better closed-loop success.


[Source 1](https://arxiv.org/abs/2607.12894) · [Source 2](https://github.com/Tencent-Hunyuan/HY-Embodied)

## Xiaomi-Robotics-U0

[Xiaomi-Robotics-U0: Unified Embodied Synthesis with World Foundation Model](https://arxiv.org/abs/2607.11643) · 2026-07-13 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Synthesizes robot scenarios with a unified multimodal world model, emphasizing multiview consistency, geometry, and embodiment constraints.

**Interpretation limits.** Synthesis quality and benefits to policy training are separate evidence levels; this model is not itself a closed-loop action policy.


[Source 1](https://arxiv.org/abs/2607.11643) · [Source 2](https://robotics.xiaomi.com/xiaomi-robotics-u0.html)

## FlowDAgger

[FlowDAgger: Human-in-the-Loop Adaptation of Generative Robot Policies in Latent Space](https://arxiv.org/abs/2607.08877) · 2026-07-09 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Solves action inversion through reverse-time integration and local optimization; a latent policy regresses noise targets to guide flow-matching or diffusion policies.

**Interpretation limits.** Uses limited-intervention protocols in simulation and on single-arm and bimanual robots. Timely human correction is required, and capability-retention conclusions are limited to the tested held-out tasks.


[Source 1](https://arxiv.org/abs/2607.08877) · [Source 2](https://microsoft.github.io/FlowDAgger/) · [Source 3](https://github.com/microsoft/FlowDAgger)

## LingBot-VA 2.0

[Native Video-Action Pretraining for Generalizable Robot Control](https://arxiv.org/abs/2607.08639) · 2026-07-09 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Trains a causal video-action model from scratch with a semantic action tokenizer, sparse MoE, and asynchronous foresight, regrounding predictions in the latest observations.

**Interpretation limits.** In-context demonstrations and prior task-specific post-training do not establish training-free capability on new tasks; record inference-serving and action-execution frequencies separately.


[Source 1](https://arxiv.org/abs/2607.08639) · [Source 2](https://technology.robbyant.com/lingbot-va-v2)

## LingBot-Video

[Scaling Mixture-of-Experts Video Pretraining for Embodied Intelligence](https://arxiv.org/abs/2607.07675) · 2026-07-08 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Combines a sparse MoE video backbone, robot-oriented data curation, and physical-reasoning rewards to adapt generative pretraining to embodied tasks.

**Interpretation limits.** Video-foundation-model generation metrics cannot substitute for downstream control success; adaptation benefits require separate evaluation.


[Source 1](https://arxiv.org/abs/2607.07675) · [Source 2](https://technology.robbyant.com/lingbot-video)

## LingBot-World 2.0

[Infinite Worlds with Versatile Interactions](https://arxiv.org/abs/2607.07534) · 2026-07-08 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Uses causal pretraining and distillation to extend interaction duration and improve responsiveness, with agents coordinating character behavior and environmental elements.

**Interpretation limits.** Interaction in an open-ended visual world differs from the executable action space of a real robot.


[Source 1](https://arxiv.org/abs/2607.07534) · [Source 2](https://technology.robbyant.com/lingbot-world-v2)

## LingBot-VLA 2.0

[From Foundation to Application: Improving VLA Models in Practice](https://arxiv.org/abs/2607.06403) · 2026-07-07 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Expands robot and human-video training, adds head, waist, base, and dexterous-hand action dimensions, and uses future semantics and depth as auxiliary dynamics supervision.

**Interpretation limits.** Distinguish GM-100 evaluation subsets and generalist settings from previous versions; more action degrees of freedom do not establish zero-shot cross-embodiment transfer.


[Source 1](https://arxiv.org/abs/2607.06403) · [Source 2](https://technology.robbyant.com/lingbot-vla-v2)

## LingBot-Vision

[Vision Pretraining for Dense Spatial Perception](https://arxiv.org/abs/2607.05247) · 2026-07-06 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Learns dense spatial visual tokens through self-supervised boundary modeling, preserving geometric detail for depth, segmentation, and related tasks.

**Interpretation limits.** Released visual backbones and downstream task heads are different artifacts; inspect task adaptations and weights separately.


[Source 1](https://arxiv.org/abs/2607.05247) · [Source 2](https://technology.robbyant.com/lingbot-vision)

## InternVLA-A1.5

[InternVLA-A1.5: Unifying Understanding, Latent Foresight, and Action for Compositional Generalization](https://arxiv.org/abs/2607.04988) · 2026-07-06 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Jointly trains understanding, latent foresight, and action, distilling predictive knowledge from a video teacher and removing the video branch at inference.

**Interpretation limits.** Teacher distillation differs from online video generation. Training-time video supervision must not be described as a video rollout at every deployed step.

- **robodojo / InternVLA-A1.5**: 11.15 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 7.14%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2607.04988) · [Source 2](https://robodojo-benchmark.com/data/leaderboard.generated.json) · [Source 3](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/InternVLA_A1_5/README.md) · [Source 4](https://github.com/InternRobotics/InternVLA-A-series)

## RoboDojo

[RoboDojo: A Unified Sim-and-Real Benchmark for Comprehensive Evaluation of Generalist Robot Manipulation Policies](https://arxiv.org/abs/2607.04434) · 2026-07-05 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Unifies simulation and real-robot evaluation across generalization, precision, long-horizon tasks, memory, and open vocabulary, with a shared policy interface.

**Interpretation limits.** Keep simulation, real-world, Agent tracks, and aggregation methods separate; leaderboard snapshots and original-paper experiments have different dates.


[Source 1](https://arxiv.org/abs/2607.04434) · [Source 2](https://robodojo-benchmark.com/)

## ABot-M0.5

[ABot-M0.5: Unified Mobility-and-Manipulation World Action Model](https://arxiv.org/abs/2607.00678) · 2026-07-01 · Based on the original abstract and official technical-report announcement; not independently reproduced.

Uses intermediate latent actions to align local visual transitions, a two-level MoT to separate base and arm control, and dream-forcing to train inverse dynamics on model-predicted videos.

**Interpretation limits.** Align locomotion and manipulation subspaces as well as training and inference distributions. Full-data author results cannot replace the earlier ABot-M0's Clean50 leaderboard scores.


[Source 1](https://arxiv.org/abs/2607.00678) · [Source 2](https://github.com/amap-cvlab/ABot-Manipulation)

## Behavior Prompting Policy

[What Enables In-Context Behavior Prompting for Manipulation?](https://arxiv.org/abs/2606.30457) · 2026-06-29 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Uses action-labeled robot demonstrations as context prompts, studying how task diversity and fine-grained examples affect adaptation to new tasks.

**Interpretation limits.** With insufficient task diversity, prompting may underperform language conditioning; LIBERO-90 training differs from the standard four-suite setting.

- **libero / Behavior Prompting Policy (BPP)**: 97.48 Success (%); Primary · BPP; primary-table-checked; index snapshot 2026-11-30. Appendix C Table 1 reports Spatial=97.40, not the community 98.93. The curated row is corrected; the original community values remain in communityReported and the immutable source snapshot. The paper aggregate is 97.48. [Original results](https://arxiv.org/html/2606.30457v2)

[Source 1](https://arxiv.org/abs/2606.30457)

## EventVLA

[EventVLA: Event-Driven Visual Evidence Memory for Long-Horizon Vision-Language-Action Policies](https://arxiv.org/abs/2606.20092) · 2026-06-18 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Builds sparse evidence memory using foundational visual anchors and future-keyframe probabilities, preserving task cues that may later become occluded.

**Interpretation limits.** RoboTwin-MeM memory tasks differ from the standard 50-task benchmark.

- **robodojo / EventVLA**: 4.97 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 2.81%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robotwin / EventVLA**: 40.66 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 65.58%, C2R 15.74%. RoboTwin-MeM memory tasks differ from the standard 50-task benchmark. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2606.20092) · [Source 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/EventVLA/README.md) · [Source 3](https://ganlin-yang.github.io/EventVLA.github.io/)

## ImageWAM

[ImageWAM: Do World Action Models Really Need Video Generation, or Just Image Editing?](https://arxiv.org/abs/2606.19531) · 2026-06-17 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Extracts current-to-target transformation features from an image-editing backbone's KV cache to condition a flow-matching action expert, without decoding the target image at inference.

**Interpretation limits.** The paper's main RoboTwin results include randomized training data and cannot be compared directly with the clean-demonstration-only official board. LIBERO-Plus remains separate from original LIBERO.

- **libero / ImageWAM**: 98.4 Success (%); Primary · ImageWAM; primary-table-checked; index snapshot 2026-11-30. The paper's main RoboTwin results include randomized training data and cannot be compared directly with the clean-demonstration-only official board. LIBERO-Plus remains separate from original LIBERO. [Original results](https://arxiv.org/html/2606.19531#S4.T2)

[Source 1](https://arxiv.org/abs/2606.19531) · [Source 2](https://arxiv.org/html/2606.19531)

## Qwen-RobotNav

[Qwen-RobotNav Technical Report: A Scalable Navigation Model Designed for an Agentic Navigation System](https://arxiv.org/abs/2606.18112) · 2026-06-16 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Exposes task modes, visual-history settings, and camera budgets to a higher-level agent, using a shared navigation backbone for instruction following, object search, and tracking.

**Interpretation limits.** Parameterized observation policies and high-level planners jointly affect results; navigation success and manipulation success are different metrics.


[Source 1](https://arxiv.org/abs/2606.18112) · [Source 2](https://github.com/QwenLM/Qwen-RobotNav)

## Qwen-RobotManip

[Qwen-RobotManip Technical Report: Alignment Unlocks Scale for Robotic Manipulation Foundation Models](https://arxiv.org/abs/2606.17846) · 2026-06-16 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Aligns representations, motion, and behavior, combining public robot data with human hand-video synthesis into multi-embodiment trajectories suitable for joint training.

**Interpretation limits.** The report emphasizes OOD generalization. Public reports and demonstrations do not imply complete weight releases, and author-reported OOD scores cannot replace official leaderboard results.


[Source 1](https://arxiv.org/abs/2606.17846) · [Source 2](https://github.com/QwenLM/Qwen-RobotManip)

## Qwen-RobotWorld

[Qwen-RobotWorld Technical Report: Unifying Embodied World Modeling through Language-Conditioned Video Generation](https://arxiv.org/abs/2606.17030) · 2026-06-15 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Uses language as an action interface and a two-stream diffusion backbone to couple vision-language semantics with video latents for embodied future generation.

**Interpretation limits.** Generative-model leaderboard scores are not control scores; policy training, virtual evaluation, and planning applications require separate validation.


[Source 1](https://arxiv.org/abs/2606.17030) · [Source 2](https://qwen.ai/blog?id=qwen-robotworld)

## Kairos 3.1

[Kairos: A Regret-Aware Native World-Action Model Stack for Physical AI](https://arxiv.org/abs/2606.16533) · 2026-06-15 · Primary text reviewed for method and evaluation boundary.

Shares a cross-embodiment world-action architecture for predicting video and robot control from aligned observations and actions.

**Interpretation limits.** Video-only and action-capable checkpoints have separate scopes and deployment recipes.


[Source 1](https://arxiv.org/html/2606.16533) · [Source 2](https://github.com/DAXIAORobotics/kairos)

## Hy-Embodied-0.5-VLA

[Hy-Embodied-0.5-VLA: From Vision-Language-Action Models to a Real-World Robot Learning Stack](https://arxiv.org/abs/2606.14409) · 2026-06-12 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Places VLA policies within a complete robot-learning workflow covering data collection, training, memory, and physical deployment.

**Interpretation limits.** UMI data and deployment-stack settings affect results; model names cannot substitute for execution-frequency and input specifications.

- **robodojo / Hy-Embodied-0.5-VLA**: 13.07 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 8.8%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2606.14409) · [Source 2](https://github.com/Tencent-Hunyuan/Hy-Embodied-0.5-VLA)

## AHA-WAM

[AHA-WAM:Asynchronous Horizon-Adaptive World-Action Modeling with Observation-Guided Context Routing](https://arxiv.org/abs/2606.09811) · 2026-06-08 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

A low-frequency video planner maintains rolling KV memory while a high-frequency action DiT queries context; offset training and observation-guided routing support asynchronous execution.

**Interpretation limits.** The paper's 92.8% is not a result under this board's Clean50 protocol. The current 64.32% clean / 3.2% randomized result shows a large appearance-generalization gap.

- **robodojo / AHA-WAM**: 4.82 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 2.39%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robotwin / AHA-WAM**: 33.76 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 64.32%, C2R 3.2%. The paper's 92.8% is not a result under this board's Clean50 protocol. The current 64.32% clean / 3.2% randomized result shows a large appearance-generalization gap. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2606.09811) · [Source 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/AHA_WAM/README.md) · [Source 3](https://github.com/serene-sivy/AHA-WAM)

## Cosmos 3

[Cosmos 3: Omnimodal World Models for Physical AI](https://arxiv.org/abs/2606.02800) · 2026-06-01 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

A shared all-modality backbone supports understanding, generation, simulation, and action, with evaluations across modalities and robot policies.

**Interpretation limits.** Tasks use different post-training and evaluation protocols. Open-model ranking claims need report dates and benchmark scope; they do not establish general real-robot reliability.


[Source 1](https://arxiv.org/abs/2606.02800) · [Source 2](https://research.nvidia.com/labs/cosmos-lab/cosmos3/)

## Qwen-VLA

[Qwen-VLA: Unifying Vision-Language-Action Modeling across Tasks, Environments, and Robot Embodiments](https://arxiv.org/abs/2605.30280) · 2026-05-28 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Combines embodiment prompts, a unified action layout, and staged training to integrate manipulation, navigation, and language understanding in one generalist model.

**Interpretation limits.** The 97.9 LIBERO result is for the jointly trained cross-embodiment Instruct model, not separately fine-tuned suite-specific models. Missing per-suite values remain empty.

- **libero / Qwen-VLA-Instruct**: 97.9 Success (%); Primary · Qwen-VLA-Instruct; primary-table-checked; index snapshot 2026-11-30. The 97.9 LIBERO result is for the jointly trained cross-embodiment Instruct model, not separately fine-tuned suite-specific models. Missing per-suite values remain empty. [Original results](https://arxiv.org/html/2605.30280v1#S5.T4)

[Source 1](https://arxiv.org/abs/2605.30280) · [Source 2](https://github.com/QwenLM/Qwen-VLA)

## Dexora

[Dexora: Open-source VLA for High-DoF Bimanual Dexterity](https://arxiv.org/abs/2605.18722) · 2026-05-18 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Combines bimanual dexterous teleoperation, embodiment-matched simulation data, and demonstration-quality discrimination for weighted training of high-DoF diffusion policies.

**Interpretation limits.** Dexterous two-hand and low-dimensional gripper tasks differ in complexity; simulation and real-world data contributions need independent ablations.

- **robodojo / Dexora-1B**: 0.38 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 0.02%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2605.18722)

## SANA-WM

[SANA-WM: Efficient Minute-Scale World Modeling with Hybrid Linear Diffusion Transformer](https://arxiv.org/abs/2605.15178) · 2026-05-14 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Combines Gated DeltaNet with softmax attention, recovering scale-consistent 6-DoF camera poses from public videos and adding long-video refinement and distillation.

**Interpretation limits.** The core evaluations concern camera control and visual generation; camera-trajectory adherence does not verify robot contact dynamics or closed-loop manipulation success.


[Source 1](https://arxiv.org/abs/2605.15178) · [Source 2](https://nvlabs.github.io/Sana/WM/)

## Realtime-VLA FLASH

[Realtime-VLA FLASH: Speculative Inference Framework for Diffusion-based VLAs](https://arxiv.org/abs/2605.13778) · 2026-05-13 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Uses action speculation and efficient inference to reduce action-generation latency in diffusion-based VLAs.

**Interpretation limits.** An inference-system variant: compare average latency together with hardware and the number of actions executed per call.

- **libero / FLASH + Triton-π0**: 93.8 Success (%); Primary · FLASH + Triton-π0; primary-table-checked; index snapshot 2026-11-30. Original evaluation table checked on 2026-12-07. FLASH+Triton-pi0 configuration, not FLASH alone; the table reports 19.1 ms average latency and 3.04x speedup. This is an inference-system configuration. [Original results](https://arxiv.org/html/2605.13778)

[Source 1](https://arxiv.org/abs/2605.13778) · [Source 2](https://dexmal.github.io/realtime-vla-flash)

## RotVLA

[RotVLA: Rotational Latent Action for Vision-Language-Action Model](https://arxiv.org/abs/2605.13403) · 2026-05-13 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Uses rotated latent action representations to connect changes in video with robot policy learning and study transferable action abstractions.

**Interpretation limits.** Joint fine-tuning across four suites and data filtering affect results; preserve the paper's training protocol.

- **libero / RotVLA**: 98.2 Success (%); Primary · RotVLA; primary-table-checked; index snapshot 2026-11-30. Original evaluation table checked on 2026-12-07. One multitask model jointly fine-tuned on four suites for 80k steps; about 1.7B parameters. Its author RoboTwin settings are separate from Clean50. [Original results](https://arxiv.org/html/2605.13403)

[Source 1](https://arxiv.org/abs/2605.13403)

## Kairos

[Kairos: A Scalable Serving System for Physical AI](https://arxiv.org/abs/2605.11381) · 2026-05-12 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

The serving system actively participates in execution, scheduling inference during robot motion and sharing cluster resources.

**Interpretation limits.** The 31.8–66.5% figure is latency reduction relative to existing digital-AI serving approaches under the authors' workloads, not an increase in policy success.


[Source 1](https://arxiv.org/abs/2605.11381) · [Source 2](https://www.microsoft.com/en-us/research/publication/kairos-a-scalable-serving-system-for-physical-ai/)

## MolmoAct2

[MolmoAct2: Action Reasoning Models for Real-world Deployment](https://arxiv.org/abs/2605.02881) · 2026-05-04 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Organizes control around an embodied-reasoning backbone, an open action tokenizer, and a KV-conditioned continuous-action expert, incrementally updating depth reasoning in changed regions.

**Interpretation limits.** Verify open data, models, and training stacks separately; geometric-reasoning time and action-expert time are not interchangeable.

- **robodojo / MolmoAct2**: 8.99 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 5.03%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2605.02881)

## Being-H0.7

[Being-H0.7: A Latent World-Action Model from Egocentric Videos](https://arxiv.org/abs/2605.00078) · 2026-04-30 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

During training, a future-observation posterior supervises latent-reasoning tokens in a current-observation prior; deployment retains only the prior without generating future frames.

**Interpretation limits.** Test whether gains come from future alignment or data and backbone scaling; inexpensive latent reasoning does not establish accurate physical dynamics.


[Source 1](https://arxiv.org/abs/2605.00078) · [Source 2](https://beingbeyond.com/research/being-h07/)

## X-WAM

[Unified 4D World Action Modeling from Video Priors with Asynchronous Denoising](https://arxiv.org/abs/2604.26694) · 2026-04-29 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Jointly predicts multiview RGB-D futures and actions; asynchronous denoising uses fewer steps for actions while retaining more sampling steps for video.

**Interpretation limits.** The paper's original RoboTwin results and the current Clean50 board are not interchangeable. Predicting depth does not imply measured depth input.

- **robodojo / X-WAM**: 7.69 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 3.83%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robotwin / X-WAM**: 47.91 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 69.98%, C2R 25.84%. The paper's original RoboTwin results and the current Clean50 board are not interchangeable. Predicting depth does not imply measured depth input. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2604.26694) · [Source 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/X_WAM/README.md) · [Source 3](https://sharinka0715.github.io/X-WAM/)

## RLT

[RL Token: Bootstrapping Online RL with Vision-Language-Action Models](https://arxiv.org/abs/2604.23073) · 2026-04-24 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

First trains an encoder-decoder bottleneck, then freezes it and uses a small policy head to modify VLA reference action chunks while constraining exploration.

**Interpretation limits.** Reports up to 3x acceleration in key stages of four contact-rich real-robot tasks. The 15-minute figure is actual robot data; an example includes about two hours of total training with resets. Web parsing of the official PDF failed in this audit; the formal title was verified through arXiv.


[Source 1](https://arxiv.org/abs/2604.23073) · [Source 2](https://www.pi.website/research/rlt) · [Source 3](https://www.pi.website/download/rlt.pdf)

## UniT

[UniT: Toward a Unified Physical Language for Human-to-Humanoid Policy Learning and World Modeling](https://arxiv.org/abs/2604.19734) · 2026-04-21 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Explores a unified physical language connecting human motion, robot policy learning, and world modeling for humanoid control.

**Interpretation limits.** Human-to-robot mappings depend on embodiment and action representation; distinguish motion priors from directly executable control commands.


[Source 1](https://arxiv.org/abs/2604.19734) · [Source 2](https://xpeng-robotics.github.io/unit/)

## π0.7

[$π_{0.7}$: a Steerable Generalist Robotic Foundation Model with Emergent Capabilities](https://arxiv.org/abs/2604.15483) · 2026-04-16 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Uses detailed language, subgoal images, and policy/quality metadata to disambiguate mixed data, jointly learning from demonstrations, autonomous successes and failures, human video, and web multimodal data.

**Interpretation limits.** Results across robots, dexterous tasks, language following, and compositional generalization do not imply zero-shot solutions to all household tasks. Distinguish guidance from external high-level policies or world models from low-level autonomous capability.


[Source 1](https://arxiv.org/abs/2604.15483) · [Source 2](https://www.pi.website/download/pi07.pdf) · [Source 3](https://www.pi.website/pi07)

## LingBot-Map

[LingBot-Map: Geometric Context Transformer for Streaming 3D Reconstruction](https://arxiv.org/abs/2604.14141) · 2026-04-15 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Uses a geometric-context Transformer to aggregate video for streaming 3D reconstruction, supporting spatial memory and embodied localization.

**Interpretation limits.** Long-sequence drift and online latency constrain deployment; reconstruction quality is not a navigation arrival rate.


[Source 1](https://arxiv.org/abs/2604.14141) · [Source 2](https://technology.robbyant.com/lingbot-map)

## RoboLab-120

[RoboLab: A High-Fidelity Simulation Benchmark for Analysis of Task Generalist Policies](https://arxiv.org/abs/2604.09860) · 2026-04-10 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Photorealistic simulation testing visual, relational and procedural capabilities. Record instructions, simulator version, prior simulation exposure, modalities and episode count.

**Interpretation limits.** The official board also reports motion and latency metrics; policy and agent interfaces require separate conditions.


[Source 1](https://arxiv.org/abs/2604.09860) · [Source 2](https://research.nvidia.com/labs/srl/projects/robolab/) · [Source 3](https://research.nvidia.com/labs/srl/projects/robolab/leaderboard.html)

## HY-Embodied 0.5

[HY-Embodied-0.5: Embodied Foundation Models for Real-World Agents](https://arxiv.org/abs/2604.07430) · 2026-04-08 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Trains multimodal foundation models for spatial, temporal, and embodied reasoning as cognitive components of physical-world agents.

**Interpretation limits.** This foundation-model report is distinct from the subsequently released 0.5-VLA control-policy report.


[Source 1](https://arxiv.org/abs/2604.07430) · [Source 2](https://github.com/Tencent-Hunyuan/HY-Embodied)

## A1

[A1: A Fully Transparent Open-Source, Adaptive and Efficient Truncated Vision-Language-Action Model](https://arxiv.org/abs/2604.05672) · 2026-04-07 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Stops vision-language computation early based on intermediate-layer action consistency and reuses flow-matching denoising across layers to reduce end-to-end inference cost.

**Interpretation limits.** Early-exit policies and hardware alter the speed-success tradeoff; maximum acceleration is not a constant across tasks.

- **robodojo / A1**: 0.28 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 0.02%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2604.05672)

## starVLA

[StarVLA: A Lego-like Codebase for Vision-Language-Action Model Developing](https://arxiv.org/abs/2604.05014) · 2026-04-06 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Provides modular backbone and action-head infrastructure for combining VLMs or WAMs with different action decoders and cross-embodiment training recipes.

**Interpretation limits.** The technical report describes a framework. The board does not identify the OFT, GR00T, or pi branch, so one branch cannot explain every reported result.

- **robodojo / StarVLA-PI_v3**: 10.81 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 7.51%. Family reference only; not the exact checkpoint described in this paper. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / VLAct**: 10.65 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 7.58%. Family reference only; not the exact checkpoint described in this paper. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / StarVLA-GR00T**: 8.25 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 4.67%. Family reference only; not the exact checkpoint described in this paper. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / StarVLA-OFT**: 8.18 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 4.82%. Family reference only; not the exact checkpoint described in this paper. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / StarVLA**: 6.4 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 3.24%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / StarVLA**: 4.1 Task progress score; realworld · Policy; official-snapshot; board update 2026-12-09. Full success rate: 1.7%. [Original results](https://robodojo-benchmark.com/leaderboard?bench=realworld)
- **robotwin / starVLA**: 24.84 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 46.52%, C2R 3.16%. The technical report describes a framework. The board does not identify the OFT, GR00T, or pi branch, so one branch cannot explain every reported result. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2604.05014) · [Source 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/StarVLA/README.md) · [Source 3](https://github.com/starVLA/starVLA)

## The Compression Gap

[The Compression Gap: Why Discrete Tokenization Limits Vision-Language-Action Model Scaling](https://arxiv.org/abs/2604.03191) · 2026-04-03 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Studies how discrete action compression constrains VLA scaling by comparing training and control across action representations and model configurations.

**Interpretation limits.** The OAT-L-SigLIP LIBERO-10 peak is neither a four-suite mean nor a representative result for all method configurations.

- **libero / OAT (L, SigLIP)**: 58.4 Success (%); Primary · OAT (L, SigLIP); primary-table-checked; index snapshot 2026-11-30. Original evaluation table checked on 2026-12-07. OAT L with SigLIP; LIBERO-10 only, 300 epochs, evaluation every 50 epochs with 500 rollouts. Reported score is the peak; multiseed variance is left to future work. [Original results](https://arxiv.org/html/2604.03191v1)

[Source 1](https://arxiv.org/abs/2604.03191) · [Source 2](https://shibattic.github.io/compression-gap)

## SV-VLA

[Open-Loop Planning, Closed-Loop Verification: Speculative Verification for VLA](https://arxiv.org/abs/2604.02965) · 2026-04-03 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Uses a large model for long action chunks and a lightweight verifier for closed-loop checking and correction, balancing responsiveness and compute.

**Interpretation limits.** This row reports only three LIBERO suites and cannot enter a four-suite ranking. Verifier call frequency affects speed.

- **libero / SV-VLA**: 90.9 Success (%); Primary · SV-VLA; primary-table-checked; index snapshot 2026-11-30. Original evaluation table checked on 2026-12-07. Three suites excluding Long; macro-action chunk 64 with online speculative verification. The 2.17x speedup is relative to a K=8 baseline with 96.0% success in this setup. [Original results](https://arxiv.org/html/2604.02965v1)

[Source 1](https://arxiv.org/abs/2604.02965) · [Source 2](https://github.com/edsad122/SV-VLA)

## GigaWorld-Policy

[GigaWorld-Policy: An Efficient Action-Centered World--Action Model](https://arxiv.org/abs/2603.17240) · 2026-03-18 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Organizes world-action modeling around actions, using future visual information for action prediction while reducing control-inference cost.

**Interpretation limits.** Evaluate action-centric efficiency gains alongside the video backbone, sampling steps, and hardware.

- **robodojo / GigaWorld-Policy-0**: 6.2 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 3.27%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2603.17240)

## FastWAM

[Fast-WAM: Do World Action Models Need Test-time Future Imagination?](https://arxiv.org/abs/2603.16666) · 2026-03-17 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Retains joint video modeling during training but omits future-video generation at inference to study the roles of world representations and explicit imagination.

**Interpretation limits.** This board reports 77.76% clean / 1.92% randomized. Strong clean-scene performance does not establish robustness to randomized appearance; 190 ms refers to the paper's setup.

- **robodojo / Fast-WAM**: 3.48 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 2.03%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robotwin / FastWAM**: 39.84 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 77.76%, C2R 1.92%. This board reports 77.76% clean / 1.92% randomized. Strong clean-scene performance does not establish robustness to randomized appearance; 190 ms refers to the paper's setup. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2603.16666) · [Source 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/FastWAM/README.md) · [Source 3](https://github.com/yuantianyuan01/FastWAM)

## SaiVLA-0

[SaiVLA-0: Cerebrum--Pons--Cerebellum Tripartite Architecture for Compute-Aware Vision-Language-Action](https://arxiv.org/abs/2603.08124) · 2026-03-09 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Uses a hierarchical architecture to coordinate understanding, communication, and action execution within robot-control compute budgets.

**Interpretation limits.** Model identity was checked against the original paper; implementation verification and independent reproduction remain separate.

- **libero / SaiVLA-0**: 99 Success (%); Primary · SaiVLA-0; primary-table-checked; index snapshot 2026-11-30. Original evaluation table checked on 2026-12-07. Tripartite + ParaCAT, N=1, K=16, no ROI; 500 episodes per suite. The paper prints 99.0%, while the community reports the unrounded 98.95% mean. [Original results](https://arxiv.org/html/2603.08124)

[Source 1](https://arxiv.org/abs/2603.08124)

## RoboCasa365

[RoboCasa365: A Large-Scale Simulation Framework for Training and Benchmarking Generalist Robots](https://arxiv.org/abs/2603.04356) · 2026-03-04 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Household mobile manipulation with atomic tasks and novel task compositions. Board: 18 Atomic-Seen, 16 Composite-Seen, 16 Composite-Unseen; Human300 pretraining and specified kitchens.

**Interpretation limits.** Pin simulator version, horizon, extra data and agent metadata. Version 1.0.1 raises horizons by 1.5x. The 365-task resource is not the 50-task board.


[Source 1](https://arxiv.org/abs/2603.04356) · [Source 2](https://robocasa.ai/) · [Source 3](https://robocasa.ai/leaderboard.html) · [Source 4](https://github.com/robocasa-benchmark/leaderboard/blob/main/README.md)

## MEM

[MEM: Multi-Scale Embodied Memory for Vision Language Action Models](https://www.pi.website/download/Mem.pdf) · 2026-03-03 · Methods and evaluation scope were checked against the report and official descriptions; results were not independently reproduced.

A short-term video encoder preserves detailed dynamics while language memory compresses semantic events; integrated with pi0.6 and trained on robot and non-robot data.

**Interpretation limits.** Demonstrates memory requirements in tasks lasting approximately 15 minutes; videos do not establish unlimited long-term reliability or a unified cross-household evaluation.


[Source 1](https://www.pi.website/download/Mem.pdf) · [Source 2](https://www.pi.website/research/memory)

## Offload or Overload

[Offload or Overload: A Platform Measurement Study of Mobile Robotic Manipulation Workloads](https://www.microsoft.com/en-us/research/wp-content/uploads/2026/03/Robotics_offloading.pdf) · 2026-03 · Methods and evaluation scope were checked against the report and official descriptions; results were not independently reproduced.

Uses SO-101, TurtleBot4, Stretch3, and several GPU/wireless configurations across perception, planning, navigation, and manipulation workloads.

**Interpretation limits.** Hardware and network choices must be assessed against workloads. The report gives only a release month, so an exact day must not be invented. Part of DreamZero's compute evaluation uses video simulation rather than a complete onboard deployment.


[Source 1](https://www.microsoft.com/en-us/research/wp-content/uploads/2026/03/Robotics_offloading.pdf) · [Source 2](https://www.microsoft.com/en-us/research/publication/offload-or-overload-a-platform-measurement-study-of-mobile-robotic-manipulation-workloads/)

## DreamZero

[World Action Models are Zero-shot Policies](https://arxiv.org/abs/2602.15922) · 2026-02-17 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Optimizes a 14B autoregressive video-diffusion model and its serving system for closed-loop control, using heterogeneous robot data and small amounts of cross-embodiment video adaptation.

**Interpretation limits.** The 7 Hz rate and cross-embodiment gains apply to the paper's specific system and tasks; zero-shot refers to the target task/environment protocol, not absence of robot training data.


[Source 1](https://arxiv.org/abs/2602.15922) · [Source 2](https://research.nvidia.com/labs/gear/publications/) · [Source 3](https://dreamzero0.github.io/)

## DM0

[DM0: An Embodied-Native Vision-Language-Action Model towards Physical AI](https://arxiv.org/abs/2602.14974) · 2026-02-16 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Combines embodied, web and driving data in pretraining, with a flow-matching action expert, selective gradient flow and spatial reasoning supervision.

**Interpretation limits.** This is DM0, not an exact DM0.5 report. Table30 Specialist and Generalist evaluations are separate from RoboDojo scores.

- **robodojo / DM0**: 0.45 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 0.05%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / DM0**: 0 Task progress score; realworld · Policy; official-snapshot; board update 2026-12-09. Full success rate: 0%. [Original results](https://robodojo-benchmark.com/leaderboard?bench=realworld)

[Source 1](https://arxiv.org/abs/2602.14974)

## RynnBrain

[RynnBrain: Open Embodied Foundation Models](https://arxiv.org/abs/2602.14979) · 2026-02-13 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Unifies egocentric understanding, spatiotemporal localization, physical reasoning, and planning in an embodied foundation model, then adapts it to navigation, planning, or VLA tasks.

**Interpretation limits.** Label foundation-model cognitive scores separately from robot results of action variants; the entire family is not one policy.


[Source 1](https://arxiv.org/abs/2602.14979) · [Source 2](https://github.com/alibaba-damo-academy/RynnBrain)

## Xiaomi-Robotics-0

[Xiaomi-Robotics-0: An Open-Sourced Vision-Language-Action Model with Real-Time Execution](https://arxiv.org/abs/2602.12684) · 2026-02-13 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Jointly pretrains on vision-language and cross-embodiment robot data, adapts to asynchronous action chunks during post-training, and aligns consecutive chunks to reduce waiting and jitter.

**Interpretation limits.** Real-time execution relies on joint training and deployment design; two precise bimanual real-robot tasks do not establish zero-shot performance on every task.

- **robodojo / Xiaomi-Robotics-0**: 6.93 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 4.18%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / Xiaomi-Robotics-0**: 7.9 Task progress score; realworld · Policy; official-snapshot; board update 2026-12-09. Full success rate: 3.9%. [Original results](https://robodojo-benchmark.com/leaderboard?bench=realworld)
- **robotwin / Xiaomi Robotics-0**: 40.54 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 62.86%, C2R 18.22%. Runtime depends on hardware and deployment settings; this board evaluates success rate only. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2602.12684) · [Source 2](https://robotics.xiaomi.com/xiaomi-robotics-0.html)

## Abot-M0

[ABot-M0: VLA Foundation Model for Robotic Manipulation with Action Manifold Learning](https://arxiv.org/abs/2602.11236) · 2026-02-11 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Unifies six data sources into UniACT; action-manifold learning uses a DiT to predict clean continuous actions while combining semantic and geometric perception.

**Interpretation limits.** ABot-M0 and the subsequent M0.5 must be recorded separately; this row is not M0.5.

- **robodojo / ABot-M0**: 3.67 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 1.73%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robotwin / Abot-M0**: 43.88 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 57.4%, C2R 30.36%. ABot-M0 and the subsequent M0.5 must be recorded separately; this row is not M0.5. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2602.11236) · [Source 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/Abot_M0/README.md) · [Source 3](https://github.com/amap-cvlab/ABot-Manipulation)

## Interpreting Physics

[Interpreting Physics in Video World Models](https://arxiv.org/abs/2602.07050) · 2026-02-04 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Analyzes large video encoders with layerwise probes, subspace geometry, patch decoding, and targeted attention ablations.

**Interpretation limits.** Decodable and intervenable physical representations do not establish real-robot control capability; observed mechanisms belong to particular architectures and task distributions.


[Source 1](https://arxiv.org/abs/2602.07050) · [Source 2](https://www.soniajoseph.ai/interpreting-ph/)

## LaRA-VLA

[Latent Reasoning VLA: Latent Thinking and Prediction for Vision-Language-Action Models](https://arxiv.org/abs/2602.01166) · 2026-02-01 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Adds latent thinking and future prediction to a VLA, using hidden states to carry action-relevant reasoning.

**Interpretation limits.** Uses the paper-defined LIBERO-LaRA data; do not assume the recipe matches standard LIBERO training.

- **libero / LaRA-VLA**: 97.9 Success (%); Primary · LaRA-VLA; primary-table-checked; index snapshot 2026-11-30. Original evaluation table checked on 2026-12-07. Generated multimodal reasoning annotations; four suites, ten tasks per suite and 50 rollouts per task. This is not action-only supervision. [Original results](https://arxiv.org/html/2602.01166v3)

[Source 1](https://arxiv.org/abs/2602.01166) · [Source 2](https://loveju1y.github.io/Latent-Reasoning-VLA/)

## LingBot-VA

[Causal World Modeling for Robot Control](https://arxiv.org/abs/2601.21998) · 2026-01-29 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

A mixture of Transformers jointly models video and actions, continually incorporates real observations, and overlaps action prediction with robot execution.

**Interpretation limits.** Video-generation errors can affect actions; distinguish author experiments from models retrained for a unified leaderboard.


[Source 1](https://arxiv.org/abs/2601.21998) · [Source 2](https://technology.robbyant.com/lingbot-va)

## LingBot-World

[Advancing Open-source World Models](https://arxiv.org/abs/2601.20540) · 2026-01-28 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Builds an interactive world simulator from video generation, supporting continuous scenes, persistent context, and real-time user control.

**Interpretation limits.** Visual coherence and interaction speed do not establish accurate contact dynamics and cannot directly rank robot policies.


[Source 1](https://arxiv.org/abs/2601.20540) · [Source 2](https://technology.robbyant.com/lingbot-world)

## LingBot-VLA

[A Pragmatic VLA Foundation Model](https://arxiv.org/abs/2601.18692) · 2026-01-26 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Pretrains a generalist policy on roughly 20,000 hours of real data from multiple bimanual configurations, with a training framework designed for efficient adaptation.

**Interpretation limits.** The abstract and project page differ in the number of real-robot platforms. Downstream tasks use post-training demonstrations and are not fully zero-shot.

- **robodojo / LingBot-VLA**: 5.5 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 2.96%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2601.18692) · [Source 2](https://technology.robbyant.com/lingbot-vla)

## LingBot-Depth

[Masked Depth Modeling for Spatial Perception](https://arxiv.org/abs/2601.17895) · 2026-01-25 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Treats depth-sensor gaps and errors as masked signals, using RGB context for depth completion and a real/simulated RGB-D data pipeline.

**Interpretation limits.** Depth completion depends on sensor and scene distributions; perception metrics alone do not establish a superior manipulation policy.


[Source 1](https://arxiv.org/abs/2601.17895) · [Source 2](https://technology.robbyant.com/lingbot-depth)

## Cosmos Policy

[Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning](https://arxiv.org/abs/2601.16163) · 2026-01-22 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Retains the Cosmos-Predict2 architecture; after training on target-robot demonstrations, rollout data can improve the world model and value function for test-time planning.

**Interpretation limits.** The authors report LIBERO 98.5% and RoboCasa 67.1%. Retain the exact benchmarks and fine-tuning protocols; results are not directly comparable with different data budgets or LIBERO-Plus scores.


[Source 1](https://arxiv.org/abs/2601.16163) · [Source 2](https://research.nvidia.com/labs/dir/cosmos-policy/) · [Source 3](https://github.com/NVlabs/cosmos-policy)

## CLAP

[CLAP: Contrastive Latent Action Pretraining for Learning Vision-Language-Action Models from Human Videos](https://arxiv.org/abs/2601.04061) · 2026-01-07 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Aligns human video and actions through contrastive latent-action pretraining, then adapts to robot control with a flow-matching action head and Knowledge Matching.

**Interpretation limits.** 97.2 is the result of one policy jointly trained across all four suites; it is not unconditionally comparable with suite-specific expert models.

- **libero / CLAP-RF**: 97.2 Success (%); Primary · CLAP-RF; primary-table-checked; index snapshot 2026-11-30. 97.2 is the result of one policy jointly trained across all four suites; it is not unconditionally comparable with suite-specific expert models. [Original results](https://arxiv.org/html/2601.04061v2#S5.T4)

[Source 1](https://arxiv.org/abs/2601.04061) · [Source 2](https://lin-shan.com/CLAP/)

## PointWorld

[PointWorld: Scaling 3D World Models for In-The-Wild Robotic Manipulation](https://arxiv.org/abs/2601.03782) · 2026-01-07 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Trained on about two million real and simulated trajectories totaling 500 hours; geometric action representations reduce dependence on a specific joint space.

**Interpretation limits.** The paper demonstrates pushing, deformable/articulated objects, and tool use. MPC depends on observations and goal definitions, so this is not a general natural-language policy. The 0.1-second inference figure applies to the authors' setup.


[Source 1](https://arxiv.org/abs/2601.03782) · [Source 2](https://point-world.github.io/)

## InternVLA-A1

[InternVLA-A1: Unifying Understanding, Generation and Action for Robotic Manipulation](https://arxiv.org/abs/2601.02456) · 2026-01-05 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Coordinates scene-understanding, visual-future, and action experts through shared masked attention combining semantic and dynamic priors.

**Interpretation limits.** Joint prediction does not mean every expert uses identical data at every stage; keep static, dynamic, and simulation evaluations separate.

- **robodojo / InternVLA-A1**: 2.48 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 1.08%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / InternVLA-A1**: 12 Task progress score; realworld · Policy; official-snapshot; board update 2026-12-09. Full success rate: 7.2%. [Original results](https://robodojo-benchmark.com/leaderboard?bench=realworld)

[Source 1](https://arxiv.org/abs/2601.02456)

## Motubrain 2.0

[Motubrain 2.0: An Agentic World Action Model with Aligned and Scaled Data](https://www.motubrain.com/assets/motubrain-2-tech-report.pdf) · 2026 · The formal PDF abstract, method overview, and corresponding evaluation conditions were checked; this is not a full-text review or independent reproduction.

Jointly models text, video, actions, and geometry, linking control to long-horizon tasks through multisource action alignment, four-step distillation, and an editable agent-tool layer.

**Interpretation limits.** Self-improvement primarily changes tools, skills, and instructions while WAM weights remain frozen. The PDF credits GensPI Technology, which differs from the repository organization. The initial release date remains unverified, so it is excluded from company News for now.

- **robodojo / Motubrain 2.0**: 41.28 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 33.91%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robotwin / Motubrain 2.0**: 87.29 Mean success (%); cotrain · RGB-D; official-snapshot; board update 2026-12-02. C2C 91.42%, C2R 83.16%. The board uses the DMD variant at 91.42/83.16; do not substitute the teacher's 90.66/80.30. Self-improvement edits orchestration while weights remain fixed. Preserve the board's measured-depth setting. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://www.motubrain.com/assets/motubrain-2-tech-report.pdf) · [Source 2](https://github.com/shengshu-ai/Motubrain-2.0)

## CloudRobo-WM

[CloudRobo-WM: A Simple Multi-Modal World Model for Robotic Manipulation](https://github.com/Barry-Liang/CloudRobo-WM/blob/main/Cloudrobo_WM_20261113.pdf) · 2026 · The formal PDF abstract, method overview, and corresponding evaluation conditions were checked; this is not a full-text review or independent reproduction.

A shared generator predicts RGB, geometry, semantics, and native actions, using missing-modality masks for heterogeneous data; an optional action expert offers a second action pathway.

**Interpretation limits.** Full-data and Clean-only results are kept separately. The 95.28/82.68 scores belong to the leaderboard's Clean50 setting and must not be replaced with the full-data 95.64/94.44 results. Affiliation and initial release date remain unverified.

- **robotwin / CloudRobo-WM**: 88.98 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 95.28%, C2R 82.68%. A formal PDF was found, but affiliation and method had not yet been checked in full. The official board ID is CloudRobo_WM_1_2, distinct from Preview. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://github.com/Barry-Liang/CloudRobo-WM/blob/main/Cloudrobo_WM_20261113.pdf) · [Source 2](https://github.com/Barry-Liang/CloudRobo-WM)

## Awomo-0.5

[Awomo-0.5 Technical Report](https://awomo-westlakedi.github.io/Awomo-0.5-page/assets/awomo-0.5-report.pdf) · 2026 · The formal PDF abstract, method overview, and corresponding evaluation conditions were checked; this is not a full-text review or independent reproduction.

Encodes actions as image patches, directly reusing an image-generation backbone's input/output interface to jointly predict futures and actions; a video variant is also provided.

**Interpretation limits.** Organizes multisource data by atomic skills and post-trains separately for each benchmark. Awomo-0.6 must not be linked to this 0.5 report. The previously misattributed arXiv identifier 2609.25961 belongs to PatchWAM.

- **robodojo / Awomo-0.5**: 35.34 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 29.64%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://awomo-westlakedi.github.io/Awomo-0.5-page/assets/awomo-0.5-report.pdf) · [Source 2](https://awomo-westlakedi.github.io/Awomo-0.5-page/)

## Mixture of Horizons

[Mixture of Horizons in Action Chunking](https://arxiv.org/abs/2511.19433) · 2025-11-24 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Combines action chunks with different horizons to balance long-horizon planning efficiency and timely feedback.

**Interpretation limits.** Action-chunk length and execution horizon directly affect results and must be retained.

- **libero / Mixture of Horizons**: 99 Success (%); Primary · Mixture of Horizons; primary-table-checked; index snapshot 2026-11-30. Original evaluation table checked on 2026-12-07. One jointly trained four-suite policy, 30k iterations, batch 32, one training seed, horizons 3 through 30 in increments of 3; 500 trials per suite and first-five-action execution. Its seven-task RoboTwin study is separate. [Original results](https://arxiv.org/html/2511.19433v1)

[Source 1](https://arxiv.org/abs/2511.19433)

## Probe, Learn, Distill

[Self-Improving Vision-Language-Action Models with Data Generation via Residual RL](https://arxiv.org/abs/2511.00091) · 2025-10-30 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Explores with residual reinforcement learning, then distills useful experience back into the VLA to improve the policy using newly generated data.

**Interpretation limits.** The three-suite LIBERO average excludes Long, and the online interaction-data budget differs.

- **libero / π0-PLD**: 97.2 Success (%); Primary · π0-PLD; primary-table-checked; index snapshot 2026-11-30. Original evaluation table checked on 2026-12-07. Three suites excluding Long; pi0 fine-tuned using residual-RL-generated data; 50 test episodes per task. Additional online experience is part of the recipe. [Original results](https://arxiv.org/html/2511.00091)

[Source 1](https://arxiv.org/abs/2511.00091)

## π-RL

[$π_\texttt{RL}$: Online RL Fine-tuning for Flow-based Vision-Language-Action Models](https://arxiv.org/abs/2510.25889) · 2025-10-29 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Studies online reinforcement-learning fine-tuning of flow-matching policies, including stochastic exploration and optimization for continuous action generation.

**Interpretation limits.** Flow-Noise and Flow-SDE are different training configurations and should be recorded separately.

- **libero / pi0.5(Flow-Noise)**: 98.3 Success (%); Primary · pi0.5(Flow-Noise); primary-table-checked; index snapshot 2026-11-30. Original evaluation table checked on 2026-12-07. One-trajectory SFT followed by online RL of the action expert with the VLM frozen. Additional reward-driven interaction is part of the recipe. [Original results](https://arxiv.org/html/2510.25889)

[Source 1](https://arxiv.org/abs/2510.25889)

## SEAL

[Do What You Say: Steering Vision-Language-Action Models via Runtime Reasoning-Action Alignment Verification](https://arxiv.org/abs/2510.16281) · 2025-10-18 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Checks reasoning-action consistency at runtime and adjusts execution of an existing VLA accordingly.

**Interpretation limits.** A single-suite LIBERO-10 success rate is not a four-suite average.

- **libero / SEAL**: 96 Success (%); Primary · SEAL; primary-table-checked; index snapshot 2026-11-30. Original evaluation table checked on 2026-12-07. LIBERO-10-trained SEAL, Long only, 50 trials per task; GPT-4o runtime verification. Other training datasets yield separate results of 94 and 97. [Original results](https://arxiv.org/html/2510.16281)

[Source 1](https://arxiv.org/abs/2510.16281)

## LIBERO-Plus

[LIBERO-Plus: In-depth Robustness Analysis of Vision-Language-Action Models](https://arxiv.org/abs/2510.13626) · 2025-10-15 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Object layout, viewpoint, robot state, language, lighting, background and sensor-noise shifts. Pin repository/paper version and scenario set; repository protocol uses one trial per perturbed task.

**Interpretation limits.** The 10,030 and 56K counts refer to different versions. Neither is the standard LIBERO four-suite evaluation.


[Source 1](https://arxiv.org/abs/2510.13626) · [Source 2](https://github.com/sylvestf/LIBERO-plus) · [Source 3](https://openaccess.thecvf.com/content/CVPR2026/html/Fei_LIBERO-Plus_A_Progressive_Robustness_Benchmark_for_Visual-Language-Action_Models_CVPR_2026_paper.html) · [Source 4](https://sylvestf.github.io/LIBERO-plus/)

## VLA-0

[VLA-0: Building State-of-the-Art VLAs with Zero Modification](https://arxiv.org/abs/2510.13054) · 2025-10-15 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Studies action-learning recipes that retain the base vision-language architecture with minimal specialized structural changes.

**Interpretation limits.** Fewer architecture changes do not remove the need for robot data and task adaptation.

- **libero / VLA-0**: 94.7 Success (%); Primary · VLA-0; primary-table-checked; index snapshot 2026-11-30. Original evaluation table checked on 2026-12-07. No large-scale action pretraining; third-person and wrist images. Ten tasks per suite, 50 episodes per task. [Original results](https://arxiv.org/html/2510.13054v1)

[Source 1](https://arxiv.org/abs/2510.13054)

## Spatial Forcing

[Spatial Forcing: Implicit Spatial Representation Alignment for Vision-language-action Model](https://arxiv.org/abs/2510.12276) · 2025-10-14 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Aligns intermediate VLA visual features with a frozen 3D model's geometric representations during training, without requiring explicit 3D input at inference.

**Interpretation limits.** First released in 2025. Training-only depth/geometric supervision must not be labeled as measured depth input at inference.

- **robodojo / Spatial Forcing**: 12.38 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 8.04%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robotwin / Spatial Forcing**: 51.96 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 77.18%, C2R 26.74%. First released in 2025. Training-only depth/geometric supervision must not be labeled as measured depth input at inference. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2510.12276) · [Source 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/Spatial_Forcing/README.md) · [Source 3](https://spatial-forcing.github.io/)

## X-VLA

[X-VLA: Soft-Prompted Transformer as Scalable Cross-Embodiment Vision-Language-Action Model](https://arxiv.org/abs/2510.10274) · 2025-10-11 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Uses learnable soft prompts for each data source, with standard Transformers and flow matching for cross-embodiment actions.

**Interpretation limits.** First released in 2025; a single ALOHA benchmark cannot establish cross-embodiment capability by itself.

- **robodojo / X-VLA**: 10.13 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 6.52%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / X-VLA**: 7.6 Task progress score; realworld · Policy; official-snapshot; board update 2026-12-09. Full success rate: 3.3%. [Original results](https://robodojo-benchmark.com/leaderboard?bench=realworld)
- **robotwin / X-VLA**: 44.45 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 67.96%, C2R 20.95%. First released in 2025; a single ALOHA benchmark cannot establish cross-embodiment capability by itself. [Original results](https://robotwin-platform.github.io/leaderboard)
- **libero / x-VLA**: 98.1 Success (%); Primary · x-VLA; primary-table-checked; index snapshot 2026-11-30. Original evaluation table checked on 2026-12-07. Full X-VLA configuration, distinct from the separately reported PEFT/LoRA setting. [Original results](https://arxiv.org/html/2510.10274v1)

[Source 1](https://arxiv.org/abs/2510.10274) · [Source 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/X_VLA/README.md) · [Source 3](https://thu-air-dream.github.io/X-VLA/)

## RLinf-VLA

[RLinf-VLA: A Unified and Efficient Framework for Reinforcement Learning of Vision-Language-Action Models](https://arxiv.org/abs/2510.06710) · 2025-10-08 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Integrates VLA interaction sampling, training, and distributed execution into a unified reinforcement-learning framework.

**Interpretation limits.** Framework results depend on the base policy, reward, and interaction budget; they are not a fixed model score.

- **libero / OpenVLA-OFT (RLinf-GRPO)**: 98.1 Success (%); Conflict · OpenVLA-OFT (RLinf-GRPO); source-conflict; index snapshot 2026-11-30. Current paper values differ from the community four-suite row and include LIBERO-90. Preserve the original community record; its exact version remains unresolved. Do not average the five displayed suite values as if all suites contained equal task counts. [Original results](https://vlaleaderboard.com/benchmark/libero)

[Source 1](https://arxiv.org/abs/2510.06710)

## LIBERO-PRO

[LIBERO-PRO: Towards Robust and Fair Evaluation of Vision-Language-Action Models Beyond Memorization](https://arxiv.org/abs/2510.03827) · 2025-10-04 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Distinguishes task adaptation from memorized manipulation trajectories. Record perturbation identity, severity, suite and model training recipe.

**Interpretation limits.** Extreme failure in a particular setting does not imply failure on all tasks; keep separate from Pro2.0.


[Source 1](https://arxiv.org/abs/2510.03827) · [Source 2](https://github.com/Zxy-MLlab/LIBERO-PRO)

## SimpleVLA-RL

[SimpleVLA-RL: Scaling VLA Training via Reinforcement Learning](https://arxiv.org/abs/2509.09674) · 2025-09-11 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Applies reinforcement learning to VLAs using interactive environments and outcome rewards, improving on demonstration initialization through exploration and training design.

**Interpretation limits.** 99.1 is a mean under a particular four-suite LIBERO protocol; online environment interaction adds a different budget from demonstration-only behavior cloning.

- **libero / SimpleVLA-RL (OpenVLA-OFT)**: 99.1 Success (%); Primary · SimpleVLA-RL (OpenVLA-OFT); primary-table-checked; index snapshot 2026-11-30. 99.1 is a mean under a particular four-suite LIBERO protocol; online environment interaction adds a different budget from demonstration-only behavior cloning. [Original results](https://arxiv.org/html/2509.09674v1#S4.T2)

[Source 1](https://arxiv.org/abs/2509.09674) · [Source 2](https://github.com/PRIME-RL/SimpleVLA-RL)

## VLA-Adapter

[VLA-Adapter: An Effective Paradigm for Tiny-Scale Vision-Language-Action Model](https://arxiv.org/abs/2509.09372) · 2025-09-11 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Connects vision-language representations and action learning through lightweight adapters, studying the control capabilities of small models.

**Interpretation limits.** Adapter-Pro is a board variant; its correspondence to the paper and checkpoint version must be explicit.

- **libero / vla-adapter pro**: 98.5 Success (%); Primary · vla-adapter pro; primary-table-checked; index snapshot 2026-11-30. Original evaluation table checked on 2026-12-07. Pro with Qwen2.5-0.5B, separate projections and RoPE; batch 16, up to 150k steps. Original VLA-Adapter reports 97.3%, not this Pro result. [Original results](https://arxiv.org/html/2509.09372)

[Source 1](https://arxiv.org/abs/2509.09372)

## FLOWER

[FLOWER: Democratizing Generalist Robot Policies with Efficient Vision-Language-Action Flow Policies](https://arxiv.org/abs/2509.04996) · 2025-09-05 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Uses an efficient vision-language-action flow policy to lower the training and deployment costs of general-purpose robot learning.

**Interpretation limits.** Efficiency depends on model size and the evaluation platform.

- **libero / Flower**: 96.9 Success (%); Primary · Flower; primary-table-checked; index snapshot 2026-11-30. Original evaluation table checked on 2026-12-07. Four-suite mean excludes LIBERO-90. Fine-tuning uses 30k steps per setting and 50 rollouts per task. Table Long=94.9 differs from surrounding prose mentioning 93.5; the explicit table is used. [Original results](https://arxiv.org/html/2509.04996v1)

[Source 1](https://arxiv.org/abs/2509.04996)

## Galaxea G0

[Galaxea Open-World Dataset and G0 Dual-System VLA Model](https://arxiv.org/abs/2509.00576) · 2025-08-30 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Combines a cross-embodiment open-world dataset with a dual-system vision-language-action model for robot control.

**Interpretation limits.** This report resolves the explicitly named RoboDojo G0 model. Unversioned RoboTwin GalaxeaVLA still needs checkpoint confirmation; G0 is not G0.5. First published in 2025.

- **robodojo / GalaxeaVLA (G0)**: 5.82 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 2.96%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / GalaxeaVLA (G0)**: 9 Task progress score; realworld · Policy; official-snapshot; board update 2026-12-09. Full success rate: 4.4%. [Original results](https://robodojo-benchmark.com/leaderboard?bench=realworld)

[Source 1](https://arxiv.org/abs/2509.00576)

## H-RDT

[H-RDT: Human Manipulation Enhanced Bimanual Robotic Manipulation](https://arxiv.org/abs/2507.23523) · 2025-07-31 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Uses human manipulation experience to learn bimanual diffusion policies, supplementing costly robot demonstrations with human data.

**Interpretation limits.** Keep human-to-robot action mappings and post-training data volume traceable.

- **robodojo / H-RDT**: 0.67 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 0.12%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2507.23523)

## ThinkAct

[ThinkAct: Vision-Language-Action Reasoning via Reinforced Visual Latent Planning](https://arxiv.org/abs/2507.16815) · 2025-07-22 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Uses reinforcement learning for visual latent planning, connecting high-level reasoning with robot action generation.

**Interpretation limits.** Reasoning quality, execution success, and computational cost are distinct metrics.

- **libero / ThinkAct**: 84.4 Success (%); Primary · ThinkAct; primary-table-checked; index snapshot 2026-11-30. Original evaluation table checked on 2026-12-07. Reinforced visual latent planning followed by reasoning-enhanced action adaptation; 500 trials per suite and three random seeds. [Original results](https://arxiv.org/html/2507.16815v1)

[Source 1](https://arxiv.org/abs/2507.16815)

## RoboArena

[RoboArena: Distributed Real-World Evaluation of Generalist Robot Policies](https://arxiv.org/abs/2506.18123) · 2025-06-22 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Double-blind paired physical evaluations on the DROID platform. Each pair shares task and environment; retain sample counts, uncertainty and evaluation period.

**Interpretation limits.** Evaluator-selected tasks and preference ratings are not fixed-suite success percentages.


[Source 1](https://arxiv.org/abs/2506.18123) · [Source 2](https://robo-arena.github.io/)

## SmolVLA

[SmolVLA: A Vision-Language-Action Model for Affordable and Efficient Robotics](https://arxiv.org/abs/2506.01844) · 2025-06-02 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Explores compact, accessible vision-language-action policies and asynchronous execution to lower the barrier to robot learning.

**Interpretation limits.** RoboDojo Single Task rows must be separated from multitask policies.

- **robodojo / SmolVLA (Single Task)**: 1.82 Task progress score; sim · Policy · task-specific; official-snapshot; board update 2026-12-09. Full success rate: 0.85%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **libero / smolVLA(0.45b)**: 87.3 Success (%); Primary · smolVLA(0.45b); primary-table-checked; index snapshot 2026-11-30. Original evaluation table checked on 2026-12-07. 0.45B model, multitask simulation training, initialized from the VLM without robotics pretraining for this experiment. RoboDojo Single Task conditions do not apply to this row. [Original results](https://arxiv.org/html/2506.01844v1)

[Source 1](https://arxiv.org/abs/2506.01844)

## Knowledge Insulation

[Knowledge Insulating Vision-Language-Action Models: Train Fast, Run Fast, Generalize Better](https://arxiv.org/abs/2505.23705) · 2025-05-29 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Controls training gradients between the vision-language backbone and action expert to reduce damage to existing visual-semantic knowledge during action learning.

**Interpretation limits.** First released in 2025; included as a foundational paper, outside 2026 News.


[Source 1](https://arxiv.org/abs/2505.23705) · [Source 2](https://www.pi.website/download/pi05_KI.pdf)

## π0.5

[$π_{0.5}$: a Vision-Language-Action Model with Open-World Generalization](https://arxiv.org/abs/2504.16054) · 2025-04-22 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Jointly trains on heterogeneous robot, web, and high-level semantic tasks to predict subtask semantics and continuous actions.

**Interpretation limits.** First released in 2025; not classified as a new 2026 paper.

- **robodojo / Pi-05**: 11.44 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 6.93%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / Pi-05**: 22.9 Task progress score; realworld · Policy; official-snapshot; board update 2026-12-09. Full success rate: 12.8%. [Original results](https://robodojo-benchmark.com/leaderboard?bench=realworld)
- **robotwin / π0.5**: 58.33 Mean success (%); cotrain · RGB; official-snapshot; board update 2026-12-02. C2C 70.66%, C2R 46%. First released in 2025; not classified as a new 2026 paper. [Original results](https://robotwin-platform.github.io/leaderboard)
- **libero / Pi0.5**: 96.85 Success (%); Primary · Pi0.5; primary-table-checked; index snapshot 2026-11-30. Original evaluation table checked on 2026-12-07. Full-dataset SFT baseline in the pi_RL evaluation paper, not Flow-Noise online RL or the original pi0.5 introduction. The paper prints 96.9%; 96.85% is the unrounded mean. [Original results](https://arxiv.org/html/2510.25889)

[Source 1](https://arxiv.org/abs/2504.16054) · [Source 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/Pi_05/README.md) · [Source 3](https://github.com/Physical-Intelligence/openpi)

## CoT-VLA

[CoT-VLA: Visual Chain-of-Thought Reasoning for Vision-Language-Action Models](https://arxiv.org/abs/2503.22020) · 2025-03-27 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Uses visual futures as intermediate chain-of-thought steps connecting current observations with subsequent action generation.

**Interpretation limits.** Visual-subgoal accuracy and closed-loop control performance require separate verification.

- **libero / CoT-VLA**: 81.13 Success (%); Conflict · CoT-VLA; source-conflict; index snapshot 2026-11-30. The original paper itself prints 81.13 although its four suite values average 83.925; the community repeats this inconsistency. Preserve the printed value and do not silently substitute ThinkAct's later 83.9 baseline. Three seeds; 500 episodes per suite. [Original results](https://vlaleaderboard.com/benchmark/libero)

[Source 1](https://arxiv.org/abs/2503.22020)

## AgiBot World / GO-1

[AgiBot World Colosseo: A Large-scale Manipulation Platform for Scalable and Intelligent Embodied Systems](https://arxiv.org/abs/2503.06669) · 2025-03-09 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Builds large-scale robot manipulation data and a training/evaluation platform for general manipulation across tasks and environments.

**Interpretation limits.** GO-3 Nano's reference to GE-Act does not establish a separate report for Nano; register each version independently.

- **robodojo / GO-1**: 0.99 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 0.53%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2503.06669)

## OpenVLA-OFT

[Fine-Tuning Vision-Language-Action Models: Optimizing Speed and Success](https://arxiv.org/abs/2502.19645) · 2025-02-27 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Optimizes OpenVLA's action representations, output heads, and training recipe for faster inference and higher task success rates.

**Interpretation limits.** Subsequent RL methods retrain the same base model; not all OpenVLA-OFT results correspond to the same checkpoint.

- **robodojo / OpenVLA-OFT**: 0.21 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 0.02%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **libero / OpenVLA-OFT**: 97.1 Success (%); Primary · OpenVLA-OFT; primary-table-checked; index snapshot 2026-11-30. Original evaluation table checked on 2026-12-07. Separate suite-specific LoRA fine-tuning, unsuccessful demonstrations filtered, best evaluated checkpoint selected. Third-person/wrist images, proprioception, language, continuous L1 actions, chunk length eight, full-chunk execution; 500 trials per suite. [Original results](https://arxiv.org/html/2502.19645v1)

[Source 1](https://arxiv.org/abs/2502.19645) · [Source 2](https://openvla-oft.github.io/)

## EmbodiedBench

[EmbodiedBench: Comprehensive Benchmarking Multi-modal Large Language Models for Vision-Driven Embodied Agents](https://arxiv.org/abs/2502.09560) · 2025-02-13 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Tests vision-driven agent perception, reasoning, spatial grounding, instructions, and long-horizon planning. EB-ALFRED, EB-Habitat, EB-Navigation and EB-Manipulation; high- and low-level action interfaces

**Interpretation limits.** High-level skill calls and low-level control expose different action spaces. Agent prompting and executable action budgets must accompany scores.


[Source 1](https://arxiv.org/abs/2502.09560) · [Source 2](https://proceedings.mlr.press/v267/yang25f.html) · [Source 3](https://embodiedbench.github.io/)

## VLABench

[VLABench: A Large-Scale Benchmark for Language-Conditioned Robotics Manipulation with Long-Horizon Reasoning Tasks](https://arxiv.org/abs/2412.18194) · 2024-12-24 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Implicit intentions, commonsense transfer and multistep manipulation reasoning. Keep task categories, seen/unseen objects, randomization and training-data budgets explicit.

**Interpretation limits.** Interactive policy evaluation and non-interactive VLM evaluation measure different capabilities.


[Source 1](https://arxiv.org/abs/2412.18194) · [Source 2](https://vlabench.github.io/)

## π0

[$π_0$: A Vision-Language-Action Flow Model for General Robot Control](https://arxiv.org/abs/2410.24164) · 2024-10-31 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Adds flow-matching action generation to a pretrained VLM, with cross-robot training followed by task-specific fine-tuning.

**Interpretation limits.** First released in 2024; a 2026 revision does not make it a new 2026 model. This board uses task-specific SFT.

- **robodojo / Pi-0**: 3.48 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 1.53%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / Pi-0**: 5.8 Task progress score; realworld · Policy; official-snapshot; board update 2026-12-09. Full success rate: 1.7%. [Original results](https://robodojo-benchmark.com/leaderboard?bench=realworld)
- **robotwin / π0**: 31.38 Mean success (%); sft · RGB; official-snapshot; board update 2026-12-02. C2C 46.42%, C2R 16.34%. First released in 2024; a 2026 revision does not make it a new 2026 model. This board uses task-specific SFT. [Original results](https://robotwin-platform.github.io/leaderboard)
- **libero / Pi0**: 94.15 Success (%); Primary · Pi0; primary-table-checked; index snapshot 2026-11-30. Original evaluation table checked on 2026-12-07. Fine-tuned pi0 baseline in the OFT evaluation paper, with third-person/wrist images, proprioception and language. The paper prints 94.2%; 94.15% is the unrounded mean. Model-introduction and score sources are different. [Original results](https://arxiv.org/html/2502.19645v1)

[Source 1](https://arxiv.org/abs/2410.24164) · [Source 2](https://github.com/Physical-Intelligence/openpi)

## RDT

[RDT-1B: a Diffusion Foundation Model for Bimanual Manipulation](https://arxiv.org/abs/2410.07864) · 2024-10-10 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Combines a diffusion Transformer with a physically interpretable unified action space to integrate heterogeneous robot data and model multimodal bimanual actions.

**Interpretation limits.** This board row uses a separately fine-tuned checkpoint for each task and must be separated from cotrain results.

- **robodojo / RDT**: 0.51 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 0.13%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robotwin / RDT**: 24.11 Mean success (%); sft · RGB; official-snapshot; board update 2026-12-02. C2C 34.5%, C2R 13.72%. This board row uses a separately fine-tuned checkpoint for each task and must be separated from cotrain results. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2410.07864) · [Source 2](https://rdt-robotics.github.io/rdt-robotics/)

## ManiSkill3

[ManiSkill3: GPU Parallelized Robotics Simulation and Rendering for Generalizable Embodied AI](https://arxiv.org/abs/2410.00425) · 2024-10-01 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Simulation and rendering platform with documented task cards and multiple embodiments. Pin environment ID/version, robot, state or visual observations, control mode and horizon.

**Interpretation limits.** A platform of suites, not one universal ranking. State inputs can expose privileged information absent from visual modes.


[Source 1](https://arxiv.org/abs/2410.00425) · [Source 2](https://maniskill.readthedocs.io/en/latest/tasks/index.html) · [Source 3](https://www.maniskill.ai/)

## TinyVLA

[TinyVLA: Towards Fast, Data-Efficient Vision-Language-Action Models for Robotic Manipulation](https://arxiv.org/abs/2409.12514) · 2024-09-19 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Studies low-latency, data-efficient robot manipulation through a compact vision-language-action design.

**Interpretation limits.** Compare small-model speed and data efficiency with task, hardware, and pretraining volume held in view.

- **robodojo / TinyVLA**: 0.22 Task progress score; sim · Policy; official-snapshot; board update 2026-12-09. Full success rate: 0.07%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)

[Source 1](https://arxiv.org/abs/2409.12514)

## SIMPLER

[Evaluating Real-World Robot Manipulation Policies in Simulation](https://arxiv.org/abs/2405.05941) · 2024-05-09 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Matches visual and control properties to evaluate real-trained policies in simulation. Separate robot setup, task variants, visual matching and variant aggregation.

**Interpretation limits.** Correlation in tested setups does not make simulation a universal replacement for physical evaluation.


[Source 1](https://arxiv.org/abs/2405.05941) · [Source 2](https://simpler-env.github.io/)

## HumanoidBench

[HumanoidBench: Simulated Humanoid Benchmark for Whole-Body Locomotion and Manipulation](https://arxiv.org/abs/2403.10506) · 2024-03-15 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Whole-body coordination with locomotion and dexterous manipulation; the reference experiments use H1 with Shadow Hands. MuJoCo; specify robot, hands, state/vision/touch observations, task variant, and flat or hierarchical policy

**Interpretation limits.** Privileged-state and visual/tactile observations differ. Repository task variants exceed the 27 core tasks; simulation returns are not real-robot success rates.


[Source 1](https://arxiv.org/abs/2403.10506) · [Source 2](https://humanoid-bench.github.io/) · [Source 3](https://github.com/carlosferrazza/humanoid-bench)

## BEHAVIOR-1K / 2026 Challenge

[BEHAVIOR-1K: A Human-Centered, Embodied AI Benchmark with 1,000 Everyday Activities and Realistic Simulation](https://arxiv.org/abs/2403.09227) · 2024-03-14 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

House-scale navigation, manipulation and object-state changes in OmniGibson. 2026 challenge: RGB, depth and proprioception; 20,000 demonstrations totaling 1,950 hours.

**Interpretation limits.** Separate challenge year/subset, robot and simulator version. Partial goal credit differs from binary complete-task success.


[Source 1](https://arxiv.org/abs/2403.09227) · [Source 2](https://behavior.stanford.edu/challenge/index.html) · [Source 3](https://behavior.stanford.edu/)

## DP3

[3D Diffusion Policy: Generalizable Visuomotor Policy Learning via Simple 3D Representations](https://arxiv.org/abs/2403.03954) · 2024-03-06 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Encodes sparse point clouds into compact 3D representations that condition diffusion-based action generation.

**Interpretation limits.** This row uses measured depth and task-specific SFT; it must not share a ranking with RGB-only cotrain policies.

- **robotwin / DP3**: 30.1 Mean success (%); sft · RGB-D; official-snapshot; board update 2026-12-02. C2C 55.24%, C2R 4.96%. This row uses measured depth and task-specific SFT; it must not share a ranking with RGB-only cotrain policies. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2403.03954) · [Source 2](https://3d-diffusion-policy.github.io/)

## HomeRobot OVMM

[HomeRobot: Open-Vocabulary Mobile Manipulation](https://arxiv.org/abs/2306.11565) · 2023-06-20 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Open-vocabulary mobile manipulation connects navigation with picking and placing in unfamiliar homes. Find, grasp, transport and place novel objects; simulation and real Stretch evaluations kept separate

**Interpretation limits.** Challenge edition, object split, perception inputs, grasp controller, and scene assets affect comparability. Real-world trials are a separate evaluation.


[Source 1](https://arxiv.org/abs/2306.11565) · [Source 2](https://ovmm.github.io/) · [Source 3](https://github.com/facebookresearch/home-robot)

## ACT

[Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware](https://arxiv.org/abs/2304.13705) · 2023-04-23 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Uses a Transformer to generate action chunks, reducing accumulated errors in long, precise sequences through imitation learning.

**Interpretation limits.** A 2023 baseline trained separately for each task on this board; separate it from multitask foundation-model protocols.

- **robodojo / ACT (Single Task)**: 1.08 Task progress score; sim · Policy · task-specific; official-snapshot; board update 2026-12-09. Full success rate: 0.47%. Score measures task progress; SR measures complete-task success. [Original results](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robotwin / ACT**: 15.74 Mean success (%); sft · RGB; official-snapshot; board update 2026-12-02. C2C 29.74%, C2R 1.74%. A 2023 baseline trained separately for each task on this board; separate it from multitask foundation-model protocols. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2304.13705) · [Source 2](https://tonyzhaozh.github.io/aloha/)

## DP

[Diffusion Policy: Visuomotor Policy Learning via Action Diffusion](https://arxiv.org/abs/2303.04137) · 2023-03-07 · Based on the original abstract, project descriptions, and specified evaluation sections; not independently reproduced.

Generates action sequences with conditional denoising diffusion, visual conditioning, and receding-horizon control.

**Interpretation limits.** A 2023 baseline trained separately for each task on this board.

- **robotwin / DP**: 14.34 Mean success (%); sft · RGB; official-snapshot; board update 2026-12-02. C2C 28.04%, C2R 0.64%. A 2023 baseline trained separately for each task on this board. [Original results](https://robotwin-platform.github.io/leaderboard)

[Source 1](https://arxiv.org/abs/2303.04137) · [Source 2](https://diffusion-policy.cs.columbia.edu/)

## CALVIN

[CALVIN: A Benchmark for Language-Conditioned Policy Learning for Long-Horizon Robot Manipulation Tasks](https://arxiv.org/abs/2112.03227) · 2021-12-06 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Compositional manipulation and transfer across instructions and environments. Specify training environments, held-out evaluation environment, cameras, language annotations and chain length.

**Interpretation limits.** A single-task success rate is not average completed chain length. Retain reset and observation-history conditions.


[Source 1](https://arxiv.org/abs/2112.03227) · [Source 2](https://github.com/mees/calvin)

## VLN-CE

[Beyond the Nav-Graph: Vision-and-Language Navigation in Continuous Environments](https://arxiv.org/abs/2004.02857) · 2020-04-06 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Instruction-guided continuous navigation in Matterport3D environments through Habitat. 3 m success radius, 500-step limit, 0.25 m forward steps, 15-degree turns and STOP; retain RGB/depth and instruction configuration.

**Interpretation limits.** R2R-CE and multilingual RxR-CE are different suites. Version v1-3 changes initial headings; graph-based R2R results are not interchangeable.


[Source 1](https://arxiv.org/abs/2004.02857) · [Source 2](https://jacobkrantz.github.io/vlnce/data) · [Source 3](https://arxiv.org/html/2004.02857v2) · [Source 4](https://raw.githubusercontent.com/jacobkrantz/VLN-CE/master/habitat_extensions/config/vlnce_task.yaml) · [Source 5](https://jacobkrantz.github.io/vlnce/)

## ALFRED

[ALFRED: A Benchmark for Interpreting Grounded Instructions for Everyday Tasks](https://arxiv.org/abs/1912.01734) · 2019-12-03 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Instruction following with household navigation, manipulation and irreversible state changes. Separate seen/unseen and validation/test. Official test inputs are RGB plus goal and step language; no privileged depth, masks or metadata.

**Interpretation limits.** Retain AI2-THOR version, 1,000-step and 10-failure limits. Goal-condition credit differs from complete success. The former Ai2 board was deprecated in April 2025.


[Source 1](https://arxiv.org/abs/1912.01734) · [Source 2](https://arxiv.org/html/1912.01734v2) · [Source 3](https://github.com/askforalfred/alfred) · [Source 4](https://askforalfred.com/leaderboard/leaderboard.html) · [Source 5](https://askforalfred.com/)

## Meta-World

[Meta-World: A Benchmark and Evaluation for Multi-Task and Meta Reinforcement Learning](https://arxiv.org/abs/1910.10897) · 2019-10-24 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Multitask control and adaptation to held-out manipulation tasks. MT10/MT50 evaluate training tasks; ML10/ML45 adapt to five held-out tasks. Retain version, task IDs, adaptation budget and horizon.

**Interpretation limits.** MT and ML measure different capabilities. Current MT evaluation uses 50 episodes per task; ML10/45 use three episodes per goal across 40 goals. Pin evaluator versions before comparing.


[Source 1](https://arxiv.org/abs/1910.10897) · [Source 2](https://metaworld.farama.org/benchmark/benchmark_descriptions/) · [Source 3](https://metaworld.farama.org/evaluation/evaluation/) · [Source 4](https://metaworld.farama.org/)

## RLBench

[RLBench: The Robot Learning Benchmark & Learning Environment](https://arxiv.org/abs/1909.12271) · 2019-09-26 · Primary metadata, abstract and specified project/protocol evidence; not independent experiment reproduction.

Manipulation tasks with generated demonstrations, language and multiple learning settings. Franka Panda; retain exact task subset, variations, demonstration budget, cameras and action representation.

**Interpretation limits.** An 18-task study is not the full benchmark. Pin simulator and task-definition versions.


[Source 1](https://arxiv.org/abs/1909.12271) · [Source 2](https://github.com/stepjam/RLBench)
