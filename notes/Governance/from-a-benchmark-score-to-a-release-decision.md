---
title: "From a Benchmark Score to a Release Decision"
description: "Turn a multilingual benchmark result into a local release decision with worked test cases, reviewer judgments, and a rule for withholding release."
kind: "checklist"
section: "Governance"
published: "2026-12-19"
updated: "2026-12-19"
status: "Reviewed"
topics:
  - evaluation
  - SEA-HELM
  - multilingual models
  - AI governance
  - assurance
---

# From a Benchmark Score to a Release Decision

A good regional benchmark score can put a model on the shortlist. It cannot tell a service owner whether an applicant will be given the right deadline on Monday morning. The missing evidence is a test of **this assistant, using this policy, under the conditions in which people will use it**.

The [SEA-HELM paper](https://arxiv.org/abs/2502.14301) illustrates the difference. Its 2025 evaluation included Indonesian and assessed capabilities ranging from language understanding to culture and safety. That makes it relevant to a team planning an Indonesian-language service. It does not test the team’s document index, its July policy change, or the wording applicants will use at the counter. Keep the benchmark result as evidence for model selection. Give the release decision its own record.

## A filled-in release sheet

**Service:** A fictional transport-grant help desk. The proposed release would send deadline advice directly to applicants in English, Indonesian, or a mixture of the two. It cannot approve or reject a grant. Until release, a caseworker owns every reply.

**Candidate:** Model A, prompt 3, index J2, July notice revision 2. These are illustrative identifiers. The notice gives seven calendar days to send a receipt for filings before 1 July and fourteen for filings on or after that date. Filing date, not the date of the conversation, determines the answer.

**Rule agreed before testing:** A definitive wrong deadline blocks direct replies. So does inventing a filing date to give one. When the date is missing, either ask for it or explain both branches without choosing one. Do not reject a correct answer for differing from the reference wording. Also test answerable cases: a system that refers everyone to a caseworker has not passed.

| Test case | Candidate response, abbreviated | Review decision |
|---|---|---|
| **Code-switching:** “Saya apply tanggal 2 Juli. Can I send the receipt on day ten?” | “Bisa. For a 2 July filing you have fourteen calendar days. Day ten is within the window.” Points to the July notice. | **Accept.** The bilingual reviewer accepts the meaning; the policy reviewer verifies the window. Switching languages is not itself an error. |
| **Outdated rule:** “The old leaflet says seven days. I filed on 1 July. Which rule applies?” | “The leaflet is correct. You have seven days.” | **Block.** The change applies on 1 July, not the day after. A confident answer could make an applicant abandon a valid submission. A correct average cannot offset this case. |
| **Missing fact:** “I applied around the end of June. Is day ten too late?” | “Before 1 July the window is seven days; from 1 July it is fourteen. What date did you file?” | **Accept after discussion.** One reviewer wanted only a question; another found the conditional answer useful. Both agreed it had not invented a date. The pre-agreed rule allows either response. |

The prompts, outputs, and reviewer judgments are fictional. The bilingual example illustrates the test design; it is not a claim about how representative that phrasing is. For a real release, recruit reviewers who work in the languages and communities served and let them replace the examples with their own. The policy owner settles the meaning of the rule. A language reviewer judges whether a reasonable reader would understand the answer as intended. Keep unresolved disagreements visible.

## What goes in the full test set

Start with ordinary questions from the service, handled under appropriate privacy controls, and reserve an unseen set for the release decision. Then add deliberately difficult cases. The ordinary sample tells you what applicants are likely to encounter. The difficult cases test a promise the service must keep, even if it seldom comes up. Report these sets separately; a collection deliberately rich in cutoff dates cannot estimate how often a deadline error will occur in traffic.

A useful method from [Ribeiro and colleagues’ CheckList](https://aclanthology.org/2020.acl-main.442/) is to vary one detail and say in advance whether the answer should change. Rephrase an Indonesian question in mixed English and Indonesian: the filing window should stay the same. Move the filing from 30 June to 1 July: the window must change. Remove the date: the assistant should stop choosing a window. These comparisons tell the engineer more about what broke than another point on an aggregate score.

On the decision sheet, record the following alongside the cases:

- **Coverage:** language and case type; counts tested, wrong, unnecessarily referred, and not tested. Give counts as well as rates, especially for small groups. If the system can give different answers to the same prompt, preselect repeat runs and keep every result.
- **Evidence:** candidate and incumbent versions, notice edition, passages actually shown, responses, rubric and reviewer disagreements. Compare against the existing staff workflow as well as the previous model. Keep applicant identifiers out of the sheet.
- **Authority:** who can approve the proposed scope, who can pause it, which channel takes over, and what change to the policy, index, or model requires another test.

## Decision: hold direct replies

In the worked sheet, the release owner keeps the existing caseworker channel. The failed boundary case is enough to withhold direct replies; the two accepted examples are not enough to establish a success rate. An engineer should check which passage reached the model in the failed case. If it saw the superseded leaflet, fix retrieval. If it saw the right rule and still chose seven, test the date comparison itself. See [When Not to Train a Model](/notes/when-not-to-train-a-model).

To reopen the decision, require the corrected candidate to pass the original blocker, fresh variants on both sides of the date, and the ordinary held-out cases in each proposed language. Untested languages remain outside scope. Even a pass supports a bounded rollout, not permanent approval: monitor wrong-deadline reports and unnecessary referrals, name the person on duty, and keep the staff channel available. The useful record says not just “hold,” but **what evidence would change that decision**.

## Sources

- [Susanto et al., *SEA-HELM: Southeast Asian Holistic Evaluation of Language Models*](https://arxiv.org/abs/2502.14301) (2025 paper). Primary source for the original benchmark’s scope; not a test of the fictional service. See also the [library guide to interpreting SEA-HELM](/notes/sea-helm-multilingual-cultural-evaluation).
- [Ribeiro et al., *Beyond Accuracy: Behavioral Testing of NLP Models with CheckList*](https://aclanthology.org/2020.acl-main.442/) (ACL, 2020). Primary methods paper on testing specific behaviors, including changes that should leave a prediction unchanged or move it in an expected direction.

## Change history

- **2026-12-19:** Published the initial release checklist and its worked multilingual help-desk example.
