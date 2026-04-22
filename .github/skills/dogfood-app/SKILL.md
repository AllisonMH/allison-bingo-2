---
name: dogfood-app
description: "Critically dogfood a web app for engagement, fun, friction, and replayability. Use when asked to test as a tough player, give blunt feedback, or evaluate game loop quality with evidence."
argument-hint: "App focus area (onboarding, game loop, rewards, replayability, social dynamics, or full pass)"
user-invocable: true
disable-model-invocation: false
---

# Dogfood App (Critical Fun Review)

## Outcome
Produce a critical dogfooding report that prioritizes real player fun over implementation details.
The report should identify the highest-impact problems first, cite evidence, and propose focused improvements.

## When To Use
- User asks to dogfood, critically review, or pressure-test app experience
- User asks if the app is fun, sticky, or replayable
- User asks for gameplay or UX feedback from a tough reviewer perspective
- User wants prioritized recommendations before implementing changes

## Procedure
1. Establish review lens
- Confirm target context: event app, game, productivity flow, or social interaction.
- Set reviewer stance to critical dogfooder: assume players quit if payoff is weak.

2. Verify runnable state
- If feasible, run install, lint, build, and tests to ensure app is testable.
- Start the dev server and open preview.
- If runtime testing is blocked, continue with a code-and-content audit and state the limitation.

3. Perform a full player-journey pass
- Evaluate first impression: title, onboarding clarity, emotional hook.
- Evaluate core loop: action, feedback, progression, challenge.
- Evaluate payoff: celebration, social proof, momentum after success.
- Evaluate replayability: variability, modes, pacing, long-term interest.

4. Collect evidence from implementation
- Map findings to concrete files and line references.
- Capture where game rules, state transitions, content, and win conditions are implemented.
- Tie each claim to observable behavior or code.

5. Score and prioritize
- Give an explicit fun score from 1-10 with one-sentence rationale.
- Prioritize findings by impact on retention and excitement.
- Separate blockers from polish items.

6. Recommend improvements
- Propose a short list of high-impact, low-complexity fixes first.
- Then propose medium-term feature bets that can raise replay value.
- If appropriate, offer an implementation pass for the top 1-2 items.

## Decision Points
- If app cannot run: do code-first dogfooding and mark confidence as reduced.
- If core loop lacks progression: prioritize modes, timers, streaks, and goals before visual polish.
- If payoff is weak: prioritize post-win momentum (next challenge, score, social sharing cues).
- If content repeats quickly: prioritize question pools, themes, and rotation mechanics.
- If friction is too low (easy cheating/self-complete): add lightweight verification or interaction constraints.

## Quality Checks
- Findings are listed first and sorted by severity or impact.
- Every finding includes at least one concrete file reference.
- Report includes a fun score and rationale.
- Recommendations are actionable and prioritized.
- Residual risks and testing gaps are clearly stated.

## Output Template
Use this structure:

1. Dogfooder verdict and fun score
2. Critical findings (highest impact first)
3. What works well
4. Fastest improvements to raise fun
5. Optional offer to implement top changes now

## Notes
- Be direct, specific, and candid. Avoid generic praise.
- Focus on player motivation, not just UI neatness.
- Prefer suggestions that improve engagement loops over cosmetic changes.
