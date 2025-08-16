Microinteraction PRD — Floating Action Button State Change

Goal / Purpose
Test how a floating action button (FAB) feels when positioned in the bottom-right corner and animated between two visual states:

Idle state — smaller, circular/compact FAB anchored to bottom-right.

Recording state — FAB expands in width, slightly in height, still anchored to bottom-right.

Context

Standalone prototype on a static screen.

No other UI elements interact with it.

Focus is on motion feel and positioning change from center to bottom-right.

Trigger

Single tap on FAB.

Immediate transition to the other state.

Toggling between states with each tap.

Feedback & Animation

Haptic feedback on every state change.

Spring animation for expansion and contraction.

Visual state change can be represented initially with two static images.

(Optional for later) Recording state shows visual activity — e.g. pulsing glow or waveform responding to voice.

Timing & Feel

Snappy: <150 ms for initial motion, with spring overshoot for natural feel.

Smooth but responsive — should feel “alive” without being sluggish.

State Changes

Purely UI — no backend or data persistence.

Fake data and mock voice-reactive effects acceptable for realism.

Constraints & Style

Platform: Mobile (assume iOS as baseline, but animation logic should be portable).

Anchored bottom-right, safe area insets respected.

Animation curve: spring with slight overshoot.

Demo Setup

Standalone interactive prototype in React Native.

Minimal app shell — static background, FAB component only.

Toggle between idle and recording state on tap.
