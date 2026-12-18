---
title: "When Not to Train a Model"
description: "Use a wrong answer to tell a missing source from a missing capability, and decide whether to fix retrieval, change the workflow, or test training."
kind: "guide"
section: "Training"
published: "2026-12-19"
updated: "2026-12-19"
status: "Reviewed"
topics:
  - evaluation
  - multilingual models
  - fine-tuning
  - continued pretraining
  - workflow design
---

# When Not to Train a Model

An applicant asks how long she has to send a receipt. The assistant says seven days. The rule changed to fourteen. Before collecting training examples, ask to see the passage the assistant was given. If the old circular was its only source, the wrong answer tells us little about whether the model can read the new one.

The cheapest useful experiment is to give the **unchanged model the right evidence**. That experiment will not fix the service. It will tell you where to look next.

## Run the same question three ways

Take a fictional public transport grant. Its July notice says that applicants who file **before 1 July** have seven calendar days to send a receipt; those who file **on or after 1 July** have fourteen. The assistant explains deadlines. It does not decide applications. Our applicant asks: “I filed on 2 July. Can I send my receipt on day ten?”

| Test | What the team sees in this example | What it learns |
|---|---|---|
| **Replay the original request.** Keep the model, instructions and settings fixed. Inspect the text actually passed to the model, not just the documents in the search index. | The context contains only the old seven-day circular. The assistant says day ten is too late. | The new rule was missing at the point of answer. We have not tested whether the model can apply it. |
| **Replace only the retrieved passage.** Supply the July notice by hand. Keep the question and the rest of the prompt unchanged. | The assistant now says yes, citing the fourteen-day window for a 2 July filing. | The model can answer this instance with the right evidence. Test the source path before touching the weights. |
| **Try to disprove the easy explanation.** Serve the July notice through the normal system. Try fresh questions on each side of the cutoff, including one with no filing date. | A 30 June filing should still get seven days. With no date, the assistant should ask for it or state both branches, not pick one. | If every answer becomes “fourteen,” we have replaced one bad shortcut with another. |

These are illustrative responses, not results from a deployed system. In a real replay, record the source edition, exact passages, prompt and model version. Repeat on held-out cases and in the languages actually served. A single successful response is a lead, not a diagnosis for the whole queue.

## Match the repair to the failure

| Observed failure | Cheapest useful test | What to change if it holds |
|---|---|---|
| The July notice is missing, or a search result drops the effective date. | Trace one query from the official notice through ingestion, search and the final prompt. | Fix the broken step: ingest the notice, preserve the date beside the rule, or correct which edition gets selected. Keep the old rule accessible for old cases. |
| Both dates and the filing date are present, but the assistant picks the wrong branch. | Compare its answer with a two-row lookup table on dates immediately before, on and after the cutoff. | If the table works, let code select the window. Use the model for conversation, not for deciding which side of a date a filing falls on. |
| It applies the rule in English but mishandles a locally phrased question. | Ask a fluent reviewer to write meaning-matched pairs, including ordinary code-switching. Supply the same correct passage; compare the current model with another available model. | Fix a bad translation or unclear wording first. If the error persists across fresh, naturally written examples, test a different model or a small supervised fine-tune. |
| Staff disagree about what the notice means for an exceptional case. | Give the same facts and source to the policy owner without showing the model’s answer. | If the source leaves the case unresolved, give the applicant a human route. Do not train the team’s guess into the model. |

There is a reason to test the source path separately. [Lewis and colleagues](https://arxiv.org/abs/2005.11401) kept a retrieval-augmented question-answering model fixed and swapped the Wikipedia index it consulted. On questions about officeholders who had changed, the answers tracked the edition, imperfectly. That experiment demonstrates a distinction, not a promise: changing the documents can change the answer without retraining, but supplying documents does not guarantee correctness. For one short grant rule, a versioned lookup table may be all the retrieval system you need.

## When training earns a trial

Suppose the service already supplies the right source, the wording is clear to local reviewers, and the failure recurs across different notices in the same language. Now there is a capability worth testing. **Supervised fine-tuning** uses examples of desired responses; try it when the missing behavior can be demonstrated. **Continued pretraining** uses a broader body of text; consider it when the gap extends well beyond this workflow and there is suitable material the team has the right to use.

There is evidence for the latter under specific conditions. [Gururangan and colleagues](https://aclanthology.org/2020.acl-main.740/) found gains from further in-domain pretraining across four domains and eight classification tasks. They did not test multilingual applicants asking about a changing policy. Their result is a reason to run a comparison, not to skip one.

For that comparison, hold the source and evaluation cases fixed. Put the adapted model up against the best non-training repair, not the original broken system. Decide beforehand what improvement on unseen cases would justify the expense, what existing language or capability must not regress, and who will maintain the result. If the lookup table meets the service standard, stop there.

**Decision for the worked case:** repair how the July notice reaches the assistant and preserve both date branches. Do not authorize a training run on the evidence of this complaint. The next question is [whether the repaired system is ready for use](/notes/from-a-benchmark-score-to-a-release-decision). If the evidence points to a wider capability gap, see [Continued Pretraining and Mid-Training](/notes/continued-pretraining-mid-training).

## Sources

- [Lewis et al., *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*](https://arxiv.org/abs/2005.11401) (2020). Primary experiment; see “Index hot-swapping” for the dated-Wikipedia comparison.
- [Gururangan et al., *Don’t Stop Pretraining: Adapt Language Models to Domains and Tasks*](https://aclanthology.org/2020.acl-main.740/) (ACL, 2020). Primary experiments on domain- and task-adaptive pretraining for classification.

## Change history

- **2026-12-19:** Published the initial guide, with a worked comparison of retrieval, policy logic and training.
