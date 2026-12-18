---
title: "Did the AI Pilot Actually Save Work?"
description: "Compare AI-assisted and ordinary casework at the same quality standard, counting review, repeat contacts, and the cost per resolved inquiry."
kind: "guide"
section: "Economics"
published: "2026-12-19"
updated: "2026-12-19"
status: "Reviewed"
topics:
  - AI adoption
  - productivity
  - workflow design
  - evaluation
---

# Did the AI Pilot Actually Save Work?

A help desk cuts the time spent drafting replies by 45 percent. Its staff still spend just as long getting applicants to a correct answer. Both statements can be true. The first counts one step; the second counts the work the service exists to do.

Consider a fictional transport-grant desk. Caseworkers answer questions about receipt deadlines. The pilot lets an assistant draft replies, but a caseworker checks the policy and sends the answer. It does **not** test unsupervised replies. The manager has to decide whether to keep paying for the drafting tool. Here is the comparison I would ask to see.

## Define “resolved” before opening the results

The unit is **one applicant inquiry**, not one message. A second call about the same deadline belongs to the original inquiry. Count an inquiry as resolved when the applicant receives the correct, actionable answer under the policy in force and does not need a correction or repeat contact about the same issue in the next seven days. A justified handoff counts only when the receiving team finishes the job. Silence alone does not establish that the answer was right; check correctness separately. Resolution here means the deadline question was answered, not that the grant was awarded.

Compare AI-assisted staff with staff using the ordinary tools, including templates and policy lookup. Use the same language coverage, quality rubric, and follow-up window. Where feasible, randomly assign eligible inquiries within language and case type, with a design that limits staff carrying suggestions from one arm into the other. Otherwise use comparable teams or periods, record differences in case mix, and call the result a comparison rather than a causal estimate. Keep abandoned cases, escalations and tool outages in the assigned group. Someone still bears their cost.

## A worked pilot ledger

The figures below are invented to show the accounting. Each arm takes 100 inquiries and follows all of them for the full window. Assume the same mix of easy and difficult cases, the same pay rate, and no material difference in final-answer quality by language or severity. In a real pilot those are things to establish, not conveniences to assume.

| Per 100 incoming inquiries | Ordinary desk | AI-assisted desk |
|---|---:|---:|
| Drafting the initial replies, staff minutes | 400 | 220 |
| Checking policy and correcting drafts before sending, staff minutes | 100 | 200 |
| Follow-up calls, corrections after sending, and escalation, staff minutes | 60 | 140 |
| **Total staff minutes, including unresolved cases** | **560** | **560** |
| Inquiries resolved to the agreed standard | 96 | 96 |
| Staff cost at S$1 per minute | S$560 | S$560 |
| Additional tool usage and allocated pilot support | S$0 | S$60 |
| **Cost per resolved inquiry** | **S$5.83** | **S$6.46** |

The initial drafts save 180 minutes. Checking consumes 100 more minutes and follow-up takes another 80. No staff time is released. Both groups resolve 96 inquiries; neither gets to remove the work spent on the remaining four from its costs. Measured in Singapore dollars, the assisted desk spends 620 to do what the ordinary desk does for 560. Both totals omit the same common costs. The extra 60 dollars is an illustrative allocation, not a vendor price.

**Decision: do not expand on a labor-saving claim.** At this volume and pay rate, the assisted desk would need to free 60 staff minutes per 100 inquiries just to cover the extra S$60, with quality and resolutions unchanged. Even then, freed time is capacity, not cash, unless the manager can reduce paid hours or use those minutes for work that would otherwise go undone. Better access for an underserved language might still justify the expense. Measure and fund that benefit on its own terms.

## Make the worksheet usable on a real desk

| Ask the pilot owner for… | What to enter |
|---|---|
| **A denominator that cannot shrink quietly** | Incoming inquiries by assigned arm; resolved, unresolved and reopened counts; the date follow-up ends. Link repeat contacts across channels where permitted. Record unmatched contacts as a measurement gap. |
| **The whole cost** | Staff time by task and role at the relevant loaded rate; tool usage, licenses, onboarding, integration and ongoing support. Separate one-off from recurring costs and show the assumed volume and period used to allocate each. Do not count the same review labor twice. |
| **An independent quality check** | Have a reviewer who does not know which workflow produced the answer apply the same rubric where feasible. Check wrong deadlines, appropriate handoffs, needless referrals and time to a correct answer. Report by language and difficulty, with counts and uncertainty. |
| **The applicant’s side of the ledger** | Repeat trips or calls, time spent clarifying, complaints, and waits for a person. A cheaper desk that moves work onto applicants has not demonstrated a cheaper service. |

The calculation is simple: **cost per resolved inquiry = all in-scope costs for the assigned inquiries ÷ inquiries resolved to the agreed standard**. Always show the resolution rate alongside it. If one workflow leaves more people without an answer or breaches a critical quality rule, its lower unit cost is not a like-for-like saving. At decision time, separate the cost of continuing from money already spent, and test whether the result survives plausible staffing, volume and follow-up assumptions.

## What the research does, and does not, tell us

In a staggered rollout studied by [Brynjolfsson, Li and Raymond](https://academic.oup.com/qje/article/140/2/889/7990658), access to an AI assistant raised **issues resolved per hour** by 15 percent on average among 5,172 customer-support agents. Agents retained discretion over suggestions, and effects varied across workers. This is evidence that an assisted workflow can deliver a gain on a useful measure. It is not a forecast for a public help desk.

A different [randomized study by Becker and colleagues](https://arxiv.org/abs/2507.09089) assigned 246 tasks from experienced open-source developers’ own projects to allow or disallow early-2025 AI tools. With AI allowed, the 16 developers took 19 percent longer on average, despite believing afterward that they had been faster. These studies measure different work with different tools; subtracting one percentage from the other would tell us nothing. What travels is the discipline: **measure completed work rather than asking whether the tool felt fast**.

For the investment decision this worksheet serves, see [AI for Boards: Strategy, Value, and Governance](/notes/ai-for-boards). For the separate decision about whether an assistant may reply without staff review, see [From a Benchmark Score to a Release Decision](/notes/from-a-benchmark-score-to-a-release-decision).

## Sources

- [Brynjolfsson, Li and Raymond, *Generative AI at Work*](https://academic.oup.com/qje/article/140/2/889/7990658) (*Quarterly Journal of Economics*, 2025). Primary field study; the figures above are from the published article, not an earlier working paper.
- [Becker et al., *Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity*](https://arxiv.org/abs/2507.09089) (2025 study). Primary randomized experiment on one developer population and tool generation, not a general estimate for coding or service work.

## Change history

- **2026-12-19:** Published the initial pilot worksheet, including review time, follow-up and cost per resolved inquiry.
