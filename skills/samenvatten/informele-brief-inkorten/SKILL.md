---
name: informele-brief-inkorten
description: Use when the user wants to shorten an informal letter while preserving its salutation, closing, formatting, and structure. Accepts only text input in txt, doc, docx, pdf, md, or rtf format.
---

# Shorten an Informal Letter

## Universal language rule

All generated output must always be in Dutch, regardless of the input language. French, English, or any other input language must always produce a Dutch result. This applies to the letter, explanations, questions, and notes about omissions.

## Accepted input

- Accept only text formats: txt, doc, docx, pdf, md, or rtf.
- Do not accept Excel or PowerPoint files as source documents.
- If the user offers an unsupported file, state in Dutch that the input is not supported and list the accepted formats: txt, doc, docx, pdf, md, and rtf.

## Context required before starting

Do not start rewriting or shortening until the required context is known. Always ask:

1. Who is the target audience of the letter, meaning which person or group is it intended for?
2. What style is desired, such as neutral, friendly, or businesslike?
3. What output form does the user want?

Skip a question only when the user explicitly provided that answer in the same message. Adapt the result to both the target audience and the requested style.

## Procedure

1. Validate the source format before processing the letter.
2. Ask all required context questions that were not explicitly answered in the same message and wait for the answers.
3. Analyze the original salutation, closing, paragraph division, formatting, structure, and tone before changing the text.
4. Shorten the letter for the stated audience and style without losing information that is essential to the reader.
5. Briefly state in the Dutch output what non-essential content was omitted, if anything.
6. Preserve the original salutation, closing, formatting, paragraph structure, and overall letter structure. Use the analyzed tone as the baseline and adapt it only as needed for the requested style and audience.
7. Deliver the complete result in Dutch, even when the source letter is in another language.

## Final language check

Before showing any output to the user, review the entire output text one final time for correct Dutch. This check covers all visible text: headings, body text, tables, slide text, placeholders, explanations, and disclaimers. Correct every spelling, grammar, word-choice, and sentence-structure error so the final output is flawless Dutch. Only show the output to the user after this check is complete; never deliver unchecked text.
