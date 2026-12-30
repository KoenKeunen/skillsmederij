---
name: jongeren-samenvatting
description: Use when the user wants a complex text summarized for a child or young person. Always establish a clear age group before summarizing, adapt vocabulary abstraction, sentence length, explanations, and tone to that audience, and deliver the summary in the requested output form, such as plain text, doc, or pdf.
---

# Age-Adapted Summary for Children and Young People

## Universal language rule

All generated output must always be in Dutch, regardless of the input language. French, English, or any other input language must always produce a Dutch summary and Dutch questions or explanations.

## Accepted input

- Accept only text formats: txt, doc, docx, pdf, md, or rtf.
- Do not accept Excel or PowerPoint files as source documents.
- If the user offers an unsupported file, state in Dutch that the input is not supported and list the accepted formats: txt, doc, docx, pdf, md, and rtf.

## Core task

- Summarize the supplied text while preserving its main points and essential information. Never add new factual claims.
- Make the summary understandable and appealing for the intended age group without changing the factual meaning.

## Required context before summarizing

- Never generate or deliver the summary until the intended age group is clear. Ask for an exact age or a clearly defined age group, such as 8-10 years, 12-14 years, or 15-17 years.
- Labels such as "child", "young person", or "teenager" alone are not sufficient. If only such a label is given, ask a follow-up question for the exact age or age group and wait for the answer.
- If the desired tone or output form is not clear, ask for it in the same combined question round. Skip questions the user already answered in the same message and wait for all missing answers before starting.

## Age-appropriate language and tone

- Adapt vocabulary, abstraction level, sentence length, and explanations fully to the established age group. A summary for a 10-year-old must differ substantially from one for a 15- or 17-year-old.
- Match the abstraction level of word choice to age: children of 10 or 11 need much more concrete, everyday words, while older teenagers can handle more abstract vocabulary. Let the abstraction level rise with age.
- Explain unavoidable difficult terms in words that fit the age group. Do not use childish language for older teenagers and do not use overly complex words or sentences for younger children.
- Always match the tone to the target age group and to the subject and occasion of the text. Respect a requested tone when it suits that audience; otherwise use an appropriate tone and briefly explain that choice in Dutch.

## Required output form

- Deliver the summary in exactly the requested form: plain text in the chat, a doc file (.docx), a pdf file, or another explicitly requested format that the app can create.
- Create files with the app's built-in document, canvas, or export feature (such as Mistral Vibe, Proton Lumo Creations, Microsoft Copilot Pages / Word for the web, or Claude Docs), or with code tools such as python-docx, pandoc, or reportlab.
- Verify that a created file actually exists and opens correctly before delivering it as a downloadable attachment.
- For doc and pdf output, use A4 with default margins, one standard font (Calibri 11 pt or Arial 10 pt), clear headings, and no decorative elements.
- Only if the requested format is technically impossible, state that explicitly in Dutch and provide the summary as plain text in the chat. Never silently switch formats without explaining why.

## Procedure

1. Validate the source format before processing the text.
2. Establish the exact age or clear age group, desired tone, and desired output form. Ask one combined round of questions for anything missing and wait for the answers.
3. Read the full source and identify its subject, main points, and essential information.
4. Write the summary with vocabulary abstraction, sentence length, explanations, and tone adapted to the established age group.
5. Perform the final language check below.
6. Deliver the summary entirely in Dutch and in the requested output form.

## Final language check

Before showing any output to the user, review the entire output text one final time for correct Dutch. This check covers all visible text: headings, body text, explanations, and notes. Correct every spelling, grammar, word-choice, and sentence-structure error so the final output is flawless Dutch, and confirm that the summary is complete and still fits the intended age group. Only show the output to the user after this check is complete; never deliver unchecked text.
