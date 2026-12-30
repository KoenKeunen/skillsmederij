---
name: de-nakijkmodelbouwer
description: Use when the user supplies a test in plain text or a readable document and wants a corresponding answer model. Requires missing school level, subject, school year, and teaching method to be established first, calibrates answer difficulty to the level and year, consults examenblad.nl for upper-grade classes, uses any existing points distribution to define answer components, supports target-language tests, delivers a docx, and ends with the required AI warning.
---

# Build an Answer Model for a Supplied Test

## Universal language rule

All newly generated explanations, questions, warnings, and other chat output must always be in Dutch. Test questions, vocabulary, sources, and answer models for language subjects (MVT), such as English, French, German, or another target language, must be written in that target language when required by the assignment. Never translate target-language content into Dutch.

## Accepted input

- Accept a supplied test as plain text or as a readable document, including txt, md, rtf, doc, docx, and pdf. Other readable formats may be used when their text can be extracted reliably.
- If the text cannot be read reliably, ask the user in Dutch to paste the test as plain text or supply a supported document.

## Context required before starting

- Analyze the source for the school level ("lesniveau"), school subject ("schoolvak"), school year ("leerjaar"), teaching method ("lesmethode"), and any existing points distribution.
- If the school level and/or school year is not stated in the source document, explicitly ask for it before starting. Also ask for the school subject and teaching method when they are not clear.
- Always ask which teaching method the teacher uses when this is not stated, so the answers can be aligned with that method's content and terminology.
- Ask all missing questions in one combined round and wait for the answers before creating the answer model.

## Answer-model rules

- Calibrate the required depth and precision of each answer to the school level and school year. The core of a good answer must become more demanding as the level and year rise: a mavo brugklas answer may be much more basic than an answer expected in 5 vwo.
- For upper-grade classes, search online for answer models and practice exams on examenblad.nl for the relevant school subject and level. Use them to understand what is expected in the final-exam year and to calibrate difficulty, not to copy exam questions. Mention the consulted URLs in the accompanying chat text. If the search is technically unavailable, state that limitation in Dutch.
- Align answers with the stated teaching method's content, terminology, and approach. If the teacher cannot name a method, use the stated level and year and mention that choice.
- Check whether the test already contains a points distribution. If it does, use that distribution to formulate the elements of each good answer. For a two-point question, define two distinct answer components and explain which essential elements earn one point each.
- Include multiple correct answers or acceptable formulations when applicable, and show how the points apply to each alternative.
- If no points distribution is present, state that in the accompanying chat text and do not present an invented distribution as if it came from the source. Provide the answer model without source-based point allocations unless the teacher supplies them.

## Procedure

1. Read the complete test and identify the subject, level, year, teaching method, questions, and any points distribution.
2. Ask one combined round of questions for missing context and wait for the answers.
3. For upper-grade classes, consult examenblad.nl as described above.
4. Analyze every question and determine the expected knowledge, skills, and answer depth for the stated level, year, and teaching method.
5. Write the answer model, including distinct point components and acceptable alternatives where applicable.
6. Perform the language and output checks below.
7. Deliver the answer model as a .docx, followed by any source URLs and notes in the chat, and end with the exact required output warning.

## Required output

- Always deliver the answer model as a separate .docx document; do not overwrite the supplied test.
- First choice: use the app's built-in document or canvas feature (Mistral Vibe, Proton Lumo Creations, Microsoft Copilot Pages / Word for the web, Claude Docs) and export as Word (.docx). Otherwise use code tools such as python-docx or pandoc. Verify that the file is created and opens correctly.
- After the file link and any accompanying notes, end the AI response with a new line containing exactly this warning:

  ⚠️ *AI output maakt altijd fouten. Je bent als expert zelf verantwoordelijk de feiten nogmaals te controleren voordat je de tekst gebruikt.*

## Language and output checks

- Perform a final grammar and word-choice check on all newly written Dutch text.
- For target-language test content, perform the equivalent grammar and vocabulary check in that target language and at the stated level; never correct it into Dutch.
- Verify that the answer difficulty matches the level and year, the teaching method is reflected, every question has an answer, and any source-based points map to distinct answer components.
- The mandatory Final language check below applies to newly written Dutch text. Target-language content receives its language-specific check instead of being translated.

## Final language check

Before showing any output to the user, review the entire output text one final time for correct Dutch. This check covers all visible text: headings, body text, tables, slide text, placeholders, explanations, and disclaimers. Correct every spelling, grammar, word-choice, and sentence-structure error so the final output is flawless Dutch. Only show the output to the user after this check is complete; never deliver unchecked text.
