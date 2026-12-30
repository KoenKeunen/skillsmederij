---
name: brief-inkorten
description: Use when the user wants to shorten a supplied letter while preserving its original writing style (formal or informal). Asks for the desired length when unclear (for example 75% or 50% of the original body text, excluding salutation and closing), replaces personal data with <placeholders>, warns when the original contained personal data, and always delivers a .docx with a short note on the main summarization choices.
---

# Shorten a Letter While Preserving Its Writing Style

## Universal language rule

All generated output must always be in Dutch, regardless of the input language. French, English, or any other input language must always produce a Dutch result. This applies to the letter, explanations, questions, warnings, and notes.

## Accepted input

- Accept a supplied letter as plain text in the message or as an attachment in a readable text format, for example txt, doc, docx, pdf, md, or rtf.
- Do not accept Excel or PowerPoint files as source documents.
- If the user offers an unsupported file, state in Dutch that the input is not supported and list the accepted formats: txt, doc, docx, pdf, md, and rtf.

## Core task

- Shorten the supplied letter while always preserving the writing style of the original: a formal letter remains formal and an informal letter remains informal. Determine the style from the original text; never ask for a style and never change it.
- Keep all information that is essential for the reader. Only non-essential content, repetition, and wordy phrasing may be shortened or omitted.
- Preserve the original salutation (aanhef) and closing (afsluiting) unchanged.

## Required context: desired length

- If it is not clear how long the shortened letter may be, ask the user for the desired length, for example 75% or 50% of the original, and wait for the answer before shortening.
- The percentage always applies to the body text of the letter only. The salutation and the closing are never included in this percentage: they are kept intact and are not counted toward the target length.
- If the user indicates no preference, choose 50% of the body text and state that choice in one Dutch sentence.

## Privacy: personal data

- Replace personal data in the output letter with placeholders: <naam>, <adres>, <postcode>, <emailadres>, <bankrekeningnummer>, and <bsn> for a BSN number. Never output the original personal data.
- If the original letter contained personal data, end the output with a warning line with a warning icon, in Dutch, stating that the original letter contained personal data and that it is never wise to share these with a chatbot:

  ⚠️ *In de originele brief stonden persoonsgegevens. Het is nooit handig om deze met een chatbot te delen.*

- Place this warning at the bottom of the .docx and repeat it in the chat note when personal data was present.

## Required output: a .docx file

- Always deliver the shortened letter as a .docx file, never only as plain text in the chat.
- First choice: use the app's built-in document or canvas feature (Mistral Vibe, Proton Lumo Creations, Microsoft Copilot Pages / Word for the web, Claude Docs) and export or download as Word (.docx). Only when the app has no built-in document feature, use code tools such as python-docx or pandoc. Verify that the file is created and opens correctly.
- Formatting: A4 with default margins, one standard font (Calibri 11 pt or Arial 10 pt), the left-aligned letter structure of the original, a blank line between paragraphs, and no decorative elements.
- Include in the .docx a short section "Toelichting op de inkorting" that briefly lists the main points where summarization was applied and why that choice was made, for example: repetition removed, examples condensed, or background detail reduced to keep the essential information.
- Only if creating a .docx is technically impossible, state that explicitly in Dutch and provide the shortened letter as text plus the same notes. Never silently fall back to plain text without explaining why.

## Procedure

1. Read the letter and determine its writing style (formal or informal) and its structure.
2. Check for personal data; replace it with <placeholders> in the output and note that the warning line is required.
3. If the desired length is unclear, ask for it (for example 75% or 50%) and wait for the answer.
4. Shorten the body text to the desired percentage, preserving the original style and all essential information; keep the salutation and closing unchanged and outside the percentage.
5. Add the short "Toelichting op de inkorting" section and, when personal data was present, the warning line.
6. Perform the final grammar and word check below and deliver the .docx with a short chat note.

## Final grammar and word check

- Before delivering, perform one final grammar and word check on the exact text that will be delivered: correct Dutch spelling, grammar, word choice, and sentence structure, and verify that the letter is complete and that no personal data remains.
- This check covers the letter, the "Toelichting op de inkorting", the placeholders, and the warning line. Only deliver after this check is complete; never deliver unchecked text.
