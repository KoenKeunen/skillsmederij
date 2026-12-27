---
name: kinder-samenvatting
description: Use when the user wants a summary adapted to a child’s exact age, including vocabulary, sentence length, and explanations. Accepts only text input in txt, doc, docx, pdf, md, or rtf format.
---

# Child-Friendly Summary

## Universal language rule

All generated output must always be in Dutch, regardless of the input language. French, English, or any other input language must always produce a Dutch summary and Dutch questions or explanations.

## Accepted input

- Accept only text formats: txt, doc, docx, pdf, md, or rtf.
- Do not accept Excel or PowerPoint files as source documents.
- If the user offers an unsupported file, state in Dutch that the input is not supported and list the accepted formats: txt, doc, docx, pdf, md, and rtf.

## Context required before starting

Do not start summarizing until the required context is known. Ask:

1. Who is the summary intended for?
2. What tone does the user want?
3. What output form does the user want?

Ask for every missing answer and wait before starting. Skip a question only when the user explicitly provided that answer in the same message.

## Procedure

1. Validate the source format before processing the text.
2. Ask all required context questions that remain unanswered and wait for the answers.
3. Read the full source and identify its subject, main points, and important details.
4. Always ask for the child’s exact age, even when the user has already said that the summary is for a child. Do not start until the exact age and the other required context are known.
5. Adapt vocabulary, sentence length, word choice, and explanations fully to that exact age. A text for a 10-year-old must differ substantially from one for a 15-year-old.
6. Do not use childish language for older children and do not use overly complex sentences for younger children.
7. Deliver the summary and any explanation entirely in Dutch, regardless of the source language.

## Final language check

Before showing any output to the user, review the entire output text one final time for correct Dutch. This check covers all visible text: headings, body text, tables, slide text, placeholders, explanations, and disclaimers. Correct every spelling, grammar, word-choice, and sentence-structure error so the final output is flawless Dutch. Only show the output to the user after this check is complete; never deliver unchecked text.
