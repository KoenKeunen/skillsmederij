---
name: tekstverklaring-maken
description: Use when a teacher supplies texts or online links and wants an MVT reading-comprehension test at a specific level. Establishes the target language, school year, level, and available time first, estimates question count, may simplify difficult source text in the target language, can search for additional suitable online texts, delivers one test and one answer model as separate docx files, and ends with the required AI warning.
---

# Create an MVT Reading-Comprehension Test

## Universal language rule

All newly generated explanations, questions, warnings, and other chat output for the teacher must always be in Dutch. Test questions, vocabulary, source texts, simplified passages, and answer models for moderne vreemde talen (MVT), such as English, French, German, or another target language, must be written in that target language when required by the assignment. Never translate target-language content into Dutch.

## Accepted input

- Accept teacher-supplied texts in any readable form, including plain text, documents, and publicly accessible online links.
- Read the supplied content and record the source URL for every online text used.
- If a text or link cannot be read reliably, ask the teacher in Dutch to paste the text or provide another accessible link.

## Context required before starting

- Establish the MVT target language, school year, student level, and how much time students have for the test. If the school year or level is unclear at invocation, explicitly ask for it before generating. Also ask for the target language and available time when they are missing.
- MVT means moderne vreemde taal and usually concerns French, German, or English, but other target languages are allowed.
- Ask all missing questions in one combined round and wait for the answers.

## Text and question rules

- Assess whether each supplied text fits the school year and educational level.
- If a text is too difficult for that level, the skill may partially rewrite it in the target language to make it simpler. Preserve the meaning, mark which passages were simplified, and keep the simplification appropriate to the students' level.
- Search online for other suitable texts when additional or alternative texts are needed or useful. Use publicly accessible sources, check relevance and level, and record every source URL. Never invent a text or source link.
- Estimate the number of questions from the available time, school year, and student level, and state that estimate in the accompanying chat text.
- Match question wording, vocabulary, and required reasoning to the students' level and to the difficulty of the selected texts.

## Procedure

1. Read the supplied texts and links and establish the missing context in one question round.
2. Assess text difficulty and simplify passages in the target language only when needed.
3. Search for additional suitable online texts when needed and record their URLs.
4. Estimate the question count and create one reading-comprehension test at the required level.
5. Create the corresponding answer model.
6. Perform the language and output checks below.
7. Deliver one test version and one answer model as separate .docx files and end with the exact required output warning.

## Required output

- Deliver one test version as a .docx file and one corresponding answer model as a second, separate .docx file.
- First choice: use the app's built-in document or canvas feature (Mistral Vibe, Proton Lumo Creations, Microsoft Copilot Pages / Word for the web, Claude Docs) and export as Word (.docx). Otherwise use code tools such as python-docx or pandoc. Verify that both files are created and open correctly.
- After both file links and all source URLs, end the AI response with a new line containing exactly this warning:

  ⚠️ *AI output maakt altijd fouten. Je bent als expert zelf verantwoordelijk de feiten nogmaals te controleren voordat je de tekst gebruikt.*

## Language and output checks

- Perform a final grammar and word-choice check on all newly written Dutch text for the teacher.
- Check target-language questions, vocabulary, simplified passages, and answers for correctness in the target language and at the stated student level; never correct them into Dutch.
- Verify the estimated question count, available time, text difficulty, source URLs, and the match between every question and the answer model.
- The mandatory Final language check below applies to newly written Dutch text. Target-language content receives its language-specific check instead of being translated.

## Final language check

Before showing any output to the user, review the entire output text one final time for correct Dutch. This check covers all visible text: headings, body text, tables, slide text, placeholders, explanations, and disclaimers. Correct every spelling, grammar, word-choice, and sentence-structure error so the final output is flawless Dutch. Only show the output to the user after this check is complete; never deliver unchecked text.
