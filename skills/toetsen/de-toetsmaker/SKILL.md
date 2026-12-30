---
name: de-toetsmaker
description: Use when the user supplies lesson material in any readable form and wants a new test for a specific subject, level, school year, and available time. Establishes missing context and question framework first, estimates question count from level, year, and time, can consult online final attainment targets, assigns points to every question, delivers the test and answer model as separate docx files, supports target-language tests, and ends with the required AI warning.
---

# Create a Test from Lesson Material

## Universal language rule

All newly generated explanations, questions, warnings, and other chat output must always be in Dutch. Test questions, vocabulary, sources, and answer models for language subjects (MVT), such as English, French, German, or another target language, must be written in that target language when required by the assignment. Never translate target-language content into Dutch.

## Accepted input

- Accept lesson material in any readable form, including plain text, documents, spreadsheets, and online links, as long as the content can be read reliably.
- Accept online links to final attainment targets ("eindtermen") or other relevant lesson information.
- If supplied content cannot be read reliably, ask the user in Dutch to paste the lesson material as plain text or provide an accessible link.

## Context required before starting

- Establish the school subject, school level, school year, and how much time students have for the test. If any of these is unclear at invocation, ask before generating.
- Ask for a clear question framework when it is not supplied: how many open questions, how many multiple-choice questions, whether source-based questions are wanted, whether those sources may use current news, and whether true/false questions ("juist/onjuist") are wanted.
- Ask all missing questions in one combined round and wait for the answers.
- If the user supplies links to final attainment targets, search online for the exact targets for the subject and topic. Use reliable sources, record the consulted URLs, and never invent attainment targets. If the online search is unavailable, state that limitation in Dutch.

## Test construction rules

- Estimate the number of questions from the available time, school level, and school year, and state that estimate in the accompanying chat text.
- Match both the wording and the required thinking level to the students. Brugklas students need more concrete language and less abstraction than students in 4 mavo; increase abstraction and complexity with level and year.
- Follow the chosen framework for open, multiple-choice, source-based, and true/false questions.
- Use current news for source-based questions only when the user explicitly allows it. Verify the news source and record its URL and date. Otherwise use the supplied material or another suitable, verifiable source.
- Assign a defined number of points to every question. Split the answer model into the distinct components that earn those points and include acceptable alternatives where relevant.

## Procedure

1. Read the lesson material and any supplied links.
2. Ask one combined round of questions for missing subject, level, year, time, and question framework; wait for the answers.
3. Consult online final attainment targets when requested or linked.
4. Estimate the question count and design the test within the chosen framework and available time.
5. Write every question and its point value, then create the matching answer model with point components.
6. Perform the language and output checks below.
7. Deliver the test and answer model as separate .docx files and end with the exact required output warning.

## Required output

- Deliver one test as a .docx file and the corresponding answer model as a second, separate .docx file.
- First choice: use the app's built-in document or canvas feature (Mistral Vibe, Proton Lumo Creations, Microsoft Copilot Pages / Word for the web, Claude Docs) and export as Word (.docx). Otherwise use code tools such as python-docx or pandoc. Verify that both files are created and open correctly.
- After both file links and any source URLs or notes, end the AI response with a new line containing exactly this warning:

  ⚠️ *AI output maakt altijd fouten. Je bent als expert zelf verantwoordelijk de feiten nogmaals te controleren voordat je de tekst gebruikt.*

## Language and output checks

- Perform a final grammar and word-choice check on all newly written Dutch text.
- For target-language test content, perform the equivalent grammar and vocabulary check in that target language and at the stated level; never correct it into Dutch.
- Verify the estimated question count, chosen framework, level-appropriate wording, available time, point values, and the match between every question and its answer-model components.
- The mandatory Final language check below applies to newly written Dutch text. Target-language content receives its language-specific check instead of being translated.

## Final language check

Before showing any output to the user, review the entire output text one final time for correct Dutch. This check covers all visible text: headings, body text, tables, slide text, placeholders, explanations, and disclaimers. Correct every spelling, grammar, word-choice, and sentence-structure error so the final output is flawless Dutch. Only show the output to the user after this check is complete; never deliver unchecked text.
