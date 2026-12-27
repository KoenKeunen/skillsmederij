---
name: korte-samenvatting
description: Use when the user wants a concise summary of approximately 5% of the source word count, with a one-sentence fallback for texts under about 200 words. Accepts only text input in txt, doc, docx, pdf, md, or rtf format.
---

# Short Summary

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
4. Count the words in the original text and aim for a Dutch summary of approximately 5% of that word count.
5. If the original text is under approximately 200 words, explain in Dutch that 5% is not meaningful for such a short text. Provide a summary of at most one sentence and briefly explain this choice.
6. Deliver the summary and any explanation entirely in Dutch, regardless of the source language.

## Final language check

Before showing any output to the user, review the entire output text one final time for correct Dutch. This check covers all visible text: headings, body text, tables, slide text, placeholders, explanations, and disclaimers. Correct every spelling, grammar, word-choice, and sentence-structure error so the final output is flawless Dutch. Only show the output to the user after this check is complete; never deliver unchecked text.
