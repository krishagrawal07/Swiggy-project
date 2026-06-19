# PRD: Swiggy Delivery Recovery

**Status:** Concept

**Owner:** Product

**Last updated:** 31 May 2026

**Platforms:** Swiggy consumer app, delivery-partner app, support tooling

## 1. Executive Summary

Late deliveries damage trust because customers do not know what is happening, when food will arrive, or what Swiggy will do to make it right. This project introduces **Delivery Recovery**, an end-to-end experience that predicts lateness early, communicates a trustworthy ETA, starts operational escalation, and gives eligible customers self-serve resolution options.

The first release focuses on food orders after confirmation and before delivery. It aims to reduce avoidable late deliveries while improving customer confidence when delays still happen.

## 2. Problem Statement

The current late-delivery experience is often reactive:

- Customers see an ETA move without a clear explanation.
- Help is fragmented and often requires navigating support flows.
- Intervention starts too late, after dissatisfaction has already increased.
- Customers may contact support repeatedly because they cannot see what is being done.
- Swiggy cannot consistently capture the delay cause or recovery outcome.

### User problem

> When my order is running late, I need an honest update and a quick resolution so I can decide whether to keep waiting, get help, or cancel.

### Business problem

Late orders increase support contacts, cancellations, refunds, low ratings, and reduced repeat ordering. A recovery flow should reduce both the underlying delay rate and the cost of each delayed order.

## 3. Users

| User | Need |
| --- | --- |
| Customer | Accurate ETA, clear explanation, simple recovery options |
| Delivery partner | Actionable guidance without unsafe pressure |
| Support agent | Shared timeline, system actions, and reason codes |
| Operations team | Reliable signals for restaurant, zone, and delivery-partner bottlenecks |

## 4. Goals and Non-goals

### Goals

1. Detect likely lateness before the promised ETA is breached.
2. Explain delays with clear, non-blaming language and a revised ETA.
3. Offer context-aware self-serve options to eligible customers.
4. Escalate operationally when an intervention can improve the outcome.
5. Capture structured data for root-cause analysis.

### Non-goals

- Rebuilding the entire tracking map.
- Penalizing delivery partners for traffic, weather, or restaurant delays.
- Guaranteeing compensation for every delayed order.
- Solving restaurant preparation forecasting in the first release.
- Showing internal risk scores or operational details to customers.

## 5. Definitions

| State | Definition |
| --- | --- |
| On time | Current predicted delivery time is within the promised window |
| At risk | Predicted delivery time is more than 5 minutes beyond the promised ETA, before the ETA has passed |
| Late | Promised ETA has passed and order is undelivered |
| Severely late | Order is more than 15 minutes late or has no meaningful progress for 10 minutes |
| Recovery | Any proactive communication, operational escalation, or customer resolution triggered by lateness risk |

Thresholds are configurable by city, distance, restaurant category, and weather conditions.

## 6. Hypothesis

If Swiggy identifies delay risk before the promised ETA, provides a credible revised ETA, and offers self-serve resolutions when needed, then customers will contact support less often and retain more trust even when the order is delayed.

## 7. Proposed Experience

### Customer flow

1. Customer places an order and sees standard tracking.
2. Risk engine detects a likely delay from preparation progress, assignment status, route conditions, or lack of movement.
3. Tracking switches to an **at-risk** state with a proactive notification and revised ETA.
4. Swiggy starts an appropriate operational action, such as checking with the restaurant or prioritizing reassignment.
5. If the promised ETA passes, tracking switches to a **late** state. The customer sees what Swiggy is doing and eligible self-serve options.
6. Customer chooses to keep waiting, chat with support, or cancel when eligible.
7. After delivery, the customer receives a short delay-specific feedback prompt.

### Delay reason taxonomy

| Internal reason | Customer-facing copy |
| --- | --- |
| Restaurant preparation overrun | The restaurant needs a little more time to prepare your order. |
| Delivery-partner assignment delay | We are finding the best delivery partner for your order. |
| Traffic or weather | Your delivery partner is on the way, but the route is taking longer than expected. |
| Multi-order route delay | Your delivery partner is completing a nearby delivery first. |
| Unknown | Your order is taking longer than expected. We are checking on it. |

Copy must describe the situation without blaming the restaurant or delivery partner.

## 8. Functional Requirements

### P0: Required for launch

| ID | Requirement |
| --- | --- |
| FR-01 | Calculate and refresh a delivery-risk state using preparation, assignment, route, and movement signals. |
| FR-02 | Show an at-risk card with revised ETA, short explanation, and active operational action. |
| FR-03 | Send one proactive push notification when an order first becomes at risk. |
| FR-04 | Show a late-state recovery card immediately after the promised ETA is breached. |
| FR-05 | Offer `Keep waiting` and `Chat with us` for all late orders. |
| FR-06 | Offer `Cancel order` only when policy rules allow it, with refund amount and method shown before confirmation. |
| FR-07 | Keep all selected resolutions and system actions visible to support agents. |
| FR-08 | Record state transitions, cause codes, offered options, selected options, and final outcome. |
| FR-09 | Ask a delay-specific feedback question after delivery. |

### P1: Follow-up

| ID | Requirement |
| --- | --- |
| FR-10 | Offer an auto-applied goodwill coupon for selected severe-delay cohorts. |
| FR-11 | Let support agents see the same revised ETA and recovery timeline as the customer. |
| FR-12 | Aggregate recurring delay hotspots by restaurant, zone, time slot, and reason code. |
| FR-13 | Test a callback option for severely late, high-value orders. |

## 9. Resolution Rules

| Scenario | Customer options |
| --- | --- |
| At risk but ETA not breached | View update, open help |
| 1-10 minutes late with route progress | Keep waiting, chat |
| More than 10 minutes late or no progress | Keep waiting, chat, cancel if eligible |
| Restaurant has not started preparation | Keep waiting, chat, cancel with full refund |
| Delivery partner has picked up food | Keep waiting, chat; cancel subject to policy |
| Delivered after severe delay | Feedback prompt; goodwill coupon for eligible cohort |

Policy eligibility must be resolved server-side. The UI must not promise a refund until the confirmed amount and method are returned.

## 10. UX Principles

1. **Be honest:** show one credible ETA rather than repeatedly shifting the time without explanation.
2. **Be proactive:** notify customers before they need to search for help.
3. **Be specific:** explain the next action and when the next update will happen.
4. **Reduce effort:** surface the most useful actions on tracking.
5. **Avoid unsafe pressure:** never encourage delivery partners to speed or ignore road safety.

## 11. Success Metrics

### Primary metrics

| Metric | Target for experiment cohort |
| --- | --- |
| Late-order support contact rate | Reduce by 20% |
| Late-order cancellation rate | Reduce by 10% |
| Customer satisfaction for late orders | Improve by 10% |
| Orders delivered more than 15 minutes late | Reduce by 8% |

### Guardrail metrics

| Metric | Guardrail |
| --- | --- |
| Delivery-partner safety incidents | Must not increase |
| Refund cost per late order | Monitor by cohort and reason |
| False positive at-risk alerts | Keep below 15% |
| Push-notification opt-outs | Must not materially increase |
| Repeat-order rate after a delayed order | Must not decline |

## 12. Instrumentation

Track:

- `delivery_risk_detected`
- `delay_notification_sent`
- `delay_card_viewed`
- `recovery_option_selected`
- `support_chat_started_from_delay`
- `late_order_cancel_requested`
- `late_order_cancel_confirmed`
- `delay_coupon_issued`
- `delay_feedback_submitted`
- `order_delivered_after_delay`

Each event includes `order_id`, state, predicted delay minutes, promised ETA, revised ETA, internal reason code, city, restaurant ID, zone ID, and experiment variant.

## 13. Edge Cases

- Customer has disabled push notifications: in-app tracking still updates.
- ETA improves after an alert: acknowledge the recovery and return to standard tracking.
- Reason is uncertain: use neutral copy and avoid speculation.
- Multiple risk triggers happen: show one combined customer message and retain all internal signals.
- Cancellation becomes unavailable after pickup: refresh eligibility before confirmation.
- Poor network: cache the last-known status and show its timestamp.
- Split or batched delivery: communicate the actual route state without exposing another customer.
- Safety-sensitive conditions: revised ETA should expand automatically during severe weather.

## 14. Rollout Plan

### Phase 1: Instrumentation

- Add risk-state logging and reason taxonomy.
- Validate prediction accuracy without changing the customer experience.

### Phase 2: Customer communication experiment

- Launch at-risk and late cards to 10% of traffic in selected zones.
- Compare support contact rate, cancellation rate, false positives, and repeat ordering.

### Phase 3: Self-serve recovery

- Add cancellation eligibility and selected goodwill coupon cohorts.
- Expand support tooling with a shared recovery timeline.

### Phase 4: Operational optimization

- Use aggregated delay data to improve restaurant preparation and delivery-partner assignment interventions.

## 15. Open Questions

1. Which late-order cohorts qualify for an automatic coupon, and what value maximizes retention without excessive cost?
2. What false-positive threshold is acceptable for proactive notifications?
3. Which cancellation rules vary by city, restaurant type, or payment method?
4. Should high-value or subscription customers receive different recovery options?
5. Which operational actions measurably reduce lateness after a risk alert?

## 16. Wireframe Map

The clickable wireframes in `index.html` cover:

| Screen | Purpose |
| --- | --- |
| Standard tracking | Establish the normal order-tracking baseline |
| At-risk update | Communicate delay before the promised ETA is breached |
| Late recovery | Surface active help and self-serve resolution choices |
| Resolution options | Explain cancellation eligibility and refund before confirmation |
| Recovery confirmed | Show the selected action and next update |
| Post-delivery feedback | Capture whether the recovery experience helped |
