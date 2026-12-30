---
name: andere-doelgroep
description: Use when the user wants to adapt the writing style of a supplied text for a specific target audience. Asks one combined round of questions when context is missing (age for children, language level for adults), rewrites the text at roughly the same length (within 10 percent), and ends with one final grammar and language check. Output is plain text.
---

# Adapt a Text for a Specific Target Audience

## Universal language rule

All generated output must always be in Dutch, regardless of the input language. French, English, or any other input language must always produce a Dutch result. This applies to the text, explanations, and questions.

## Accepted input

- This skill accepts a supplied text in any format; the format does not matter. Read the text from the message, a pasted document, or an attached file.

## Core task

- Adapt the writing style of the supplied text for one specific target audience: vocabulary, sentence length, tone, examples, and level of detail.
- Keep the factual content and the meaning intact; only the presentation changes. Do not introduce new factual claims.
- Match the tone to the subject and occasion of the text, not only to the audience. A text about a football club outing may be informal and even humorous, while a text about a company outing ("bedrijfsuitje") calls for a more businesslike tone.

## Target audience: establish before rewriting

- Do not deliver a rewritten text until the target audience is clear enough.
- For children, age is the most important factor; ask for the exact age or age group.
- For children, also match the abstraction level of the word choice to their age: children of 10 or 11 need much more concrete, everyday words, while a 17-year-old can handle more abstract vocabulary. In general, let the abstraction level of words rise with age and reading level.
- For adults, also ask for the language level (taalniveau), for example low literacy, average, or highly educated, and optionally the situation in which the text will be used.
- Do not interrogate in detail. If the context is insufficient, ask the user ONCE for all relevant extra information in one combined question: a single short list covering the audience, the age or language level, and the intended use of the text. Do not send repeated follow-up rounds.
- Skip questions the user already answered in the same message. If the user cannot or does not want to answer, choose a reasonable default audience, state that choice in one Dutch sentence, and proceed.

## Procedure

1. Read the supplied text and determine whether the target audience is clear enough (for children: age; for adults: language level).
2. If the context is insufficient, ask one combined round of questions for the missing information and wait for the answer.
3. Rewrite the text for that audience, keeping the content and meaning intact, with the abstraction level of words matched to age and the tone matched to the subject and occasion.
4. Keep the length approximately equal to the original: between 90% and 110% of the original word count.
5. Perform one final grammar and language check on the complete rewritten text: correct spelling, grammar, word choice, and sentence structure, and verify that the text is complete (no missing sentences or parts) and correct.
6. Deliver the final text in Dutch.

## Output requirements

- The output is always plain text in Dutch.
- The length is always approximately equal to the supplied text: between 90% and 110% of the original word count (a margin of 10% more or 10% fewer words).
- The rewritten text ends after the final grammar and language check; only deliver the text after that check is complete.

## Final language check

Before showing any output to the user, review the entire output text one final time for correct Dutch. This check covers all visible text: headings, body text, explanations, and notes. Correct every spelling, grammar, word-choice, and sentence-structure error so the final output is flawless Dutch, and confirm the text is complete. Only show the output to the user after this check is complete; never deliver unchecked text.
