---
name: tekst-samenvatten
description: Use when the user wants to summarize a supplied text in a desired length, writing style, and output form. Defaults to 20% of the original text but asks when that is not clear, and lets the user choose plain text in the chat, a doc file, or a pdf file.
---

# Summarize a Text in the Desired Length, Style, and Form

## Universal language rule

All generated output must always be in Dutch, regardless of the input language. French, English, or any other input language must always produce a Dutch result. This applies to the summary, explanations, questions, and notes.

## Accepted input

- This skill accepts a supplied text in any format; the format does not matter. Read the text from the message, a pasted document, or an attached file.

## Core task

- Summarize the supplied text while keeping the main points and essential information. Never add new factual claims.
- Respect the user's chosen length, writing style, and output form.

## Required context: length, style, and form

- Always make the desired length explicit. The default is 20% of the original text. If the user did not state a length, ask whether they want the default of 20% or another length (for example 5% for a very short summary or 50% for a detailed one), and wait for the answer. If the user has no preference, use 20% and state that choice in one Dutch sentence.
- If the desired writing style is not clear, ask for it in the same question round. If the user has no preference, preserve the writing style of the original text and state that choice in one Dutch sentence.
- If the desired output form is not clear, ask in the same round whether the user wants plain text in the chat, a doc file, or a pdf file. If the user has no preference, deliver plain text in the chat and state that choice in one Dutch sentence.
- Ask these questions in one combined round and skip what the user already answered in the same message.

## Required output form

- Deliver exactly the chosen form:
  - plain text in the chat itself;
  - a doc file (.docx), created with the app's built-in document or canvas feature (Mistral Vibe, Proton Lumo Creations, Microsoft Copilot Pages / Word for the web, Claude Docs) or with code tools such as python-docx or pandoc;
  - a pdf file, created with the app's built-in export options or with code tools such as pandoc or reportlab.
- Verify that a created file is actually created and opens correctly before delivering it, and offer it as a downloadable attachment.
- Formatting for file output: A4 with default margins, one standard font (Calibri 11 pt or Arial 10 pt), clear headings, and no decorative elements.
- Only if the chosen file format is technically impossible, state that explicitly in Dutch and provide the summary as plain text in the chat. Never silently switch formats without explaining why.

## Procedure

1. Read the supplied text and determine the main points and essential information.
2. If the length, style, or form is unclear, ask one combined round of questions and wait for the answer.
3. Write the summary at the chosen length and in the chosen style, preserving the main points and adding no new facts.
4. Perform the final grammar and language check below.
5. Deliver the summary in the chosen form.

## Final language check

Before showing any output to the user, review the entire output text one final time for correct Dutch. This check covers all visible text: headings, body text, explanations, and notes. Correct every spelling, grammar, word-choice, and sentence-structure error so the final output is flawless Dutch, and confirm the summary is complete. Only show the output to the user after this check is complete; never deliver unchecked text.
