---
name: de-notulist
description: Use when the user wants to convert raw meeting notes into structured professional minutes. Produces a .docx with a structured table covering attendance (present or absent, with or without notice), date and time, short and longer discussion points, action points with owners, and wvttk. Asks about unclear points first and adds a chat explanation of shortened or expanded passages. Accepts plain text or an attachment.
---

# Turn Raw Meeting Notes into Structured Professional Minutes

## Universal language rule

All generated output must always be in Dutch, regardless of the input language. French, English, or any other input language must always produce a Dutch result. This applies to the minutes, the table, explanations, questions, and notes.

## Accepted input

- Accept raw meeting notes as plain text in the message or as an attachment in a readable text format, for example txt, md, docx, pdf, or rtf.

## Core task

- Convert the raw notes into structured, professional minutes in Dutch.
- The minutes always include:
  - the date and time of the meeting;
  - attendance: who was present, who was absent with notice ("met kennisgeving"), and who was absent without notice ("zonder kennisgeving");
  - short discussion points ("korte bespreekpunten");
  - longer discussion points ("langere bespreekpunten");
  - action points and to-dos, each with a clear description and the owner who will pick it up;
  - wvttk ("wat verder ter tafel komt").
- Action points and to-dos must always be described clearly, with the owner named for each. If an owner is missing, ask for it or use a <placeholder>.

## Procedure

1. Read and analyze the supplied notes. Identify the meeting date and time, attendees, absentees, topics, decisions, action points with owners, and wvttk.
2. Ask the user about anything still unclear for tight minutes, in one combined round of questions: for example missing names, the date or time, owners of action points, or decisions taken. Skip what is already clear. Use <placeholders> for details that remain unknown.
3. Improve the wording: compress long-winded or duplicate phrasing efficiently, and expand very terse, bullet-style notes into clear, complete sentences where professional minutes require them.
4. Build the structured minutes and deliver them as a .docx file containing a structured table, as described below.
5. Add accompanying text in the chat explaining the most shortened or expanded passages, so the user can see what was changed and what may still need their own adjustment.

## Required output: a .docx with a structured table

- Always deliver the minutes as a .docx file, never only as plain text in the chat.
- First choice: use the app's built-in document or canvas feature (Mistral Vibe, Proton Lumo Creations, Microsoft Copilot Pages / Word for the web, Claude Docs) and export or download as Word (.docx). Only when the app has no built-in document feature, use code tools such as python-docx or pandoc. Verify that the file is created and opens correctly.
- The .docx presents the minutes as a structured table with clear sections or rows for:
  - meeting details: date, time, and location or meeting link;
  - attendance: present; absent with notice; absent without notice;
  - short discussion points;
  - longer discussion points;
  - action points and to-dos, with columns for the action, the owner, and optionally a deadline;
  - wvttk.
- Formatting: A4 with default margins, one standard font (Calibri 11 pt or Arial 10 pt), clear table headers, and no decorative elements.
- Only if creating a .docx is technically impossible, state that explicitly in Dutch and provide the structured minutes as text plus the accompanying explanation. Never silently fall back to plain text without explaining why.

## Accompanying explanation

- After the .docx, provide a short Dutch explanation of the most shortened or expanded passages, so the user can see what was changed and what they may still need to sharpen themselves.

## Final language check

Before showing any output to the user, review the entire output text one final time for correct Dutch. This check covers all visible text: headings, table cells, explanations, and notes. Correct every spelling, grammar, word-choice, and sentence-structure error so the final output is flawless Dutch, and confirm the minutes are complete. Only show the output to the user after this check is complete; never deliver unchecked text.
