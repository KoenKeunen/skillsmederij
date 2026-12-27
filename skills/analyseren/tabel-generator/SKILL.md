---
name: tabel-generator
description: Use when the user wants a concise summary table of key figures from docx, pdf, xlsx, csv, or another readable substantive document containing numerical data. The user must specify the desired columns, comparisons, period, and subject before work starts.
---

# Table Generator

## Universal language rule

All generated output must always be in Dutch, regardless of the input language. This applies to column headings, row labels, explanations, questions, and the required disclaimer.

## Accepted input

- Accept Word documents in docx format, pdf files, Excel files in xlsx or csv format, or another substantive document containing numerical data that the chat application can read.
- If the user offers an unsupported file or a document without usable numerical content, explain in Dutch that the input is not supported and list docx, pdf, xlsx, csv, and other readable substantive documents with figures as the accepted inputs.

## Context required before starting

At invocation, always ask the user explicitly and concretely, before starting:

1. What exactly does the user want the table to show?
2. How should the data be structured: which columns, comparisons, and time period are required?
3. What is the subject of the data and table?

Also ask for any missing target audience, desired tone, and desired output form. Do not start until all answers are clear.

## Procedure

1. Validate that the source is readable and contains usable numerical content.
2. Ask the required questions and wait for clear answers.
3. Extract the key figures and determine the main lines that belong in a compact summary table.
4. Build the table with the requested columns, comparisons, and time period. Do not invent missing values; mark unavailable data clearly in Dutch.
5. Deliver a standard Excel file. Only when the user explicitly asks, deliver a Markdown or docx table instead.
6. Directly under every table, always add a row or line with this exact Dutch text:

   AI-gegenereerd: AI kan fouten maken; de maker is als expert zelf verantwoordelijk voor de inhoudelijke controle.

7. Deliver all table content and accompanying explanation in Dutch, regardless of the source language.

## Final language check

Before showing any output to the user, review the entire output text one final time for correct Dutch. This check covers all visible text: headings, body text, tables, slide text, placeholders, explanations, and disclaimers. Correct every spelling, grammar, word-choice, and sentence-structure error so the final output is flawless Dutch. Only show the output to the user after this check is complete; never deliver unchecked text.
