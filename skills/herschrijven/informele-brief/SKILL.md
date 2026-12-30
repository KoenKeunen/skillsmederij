---
name: informele-brief
description: Use when the user wants to rewrite a supplied letter or text into an informal Dutch letter tailored to a specific target audience. The output is always informal and is always delivered as a .docx file. Always asks explicitly about the target audience before rewriting. Takes over letterhead details from docx or pdf input and inserts <placeholders> for missing data. Accepts only text input in txt, doc, docx, pdf, md, or rtf format.
---

# Rewrite a Letter into an Informal Dutch Letter

## Universal language rule

All generated output must always be in Dutch, regardless of the input language. French, English, or any other input language must always produce a Dutch result. This applies to the letter, explanations, questions, and notes about omissions.

## Accepted input

- Accept only text formats: txt, doc, docx, pdf, md, or rtf.
- docx and pdf input may contain a letterhead (sender and recipient details, place and date, subject, salutation, closing, signature). Take over those elements in the output.
- Do not accept Excel or PowerPoint files as source documents.
- If the user offers an unsupported file, state in Dutch that the input is not supported and list the accepted formats: txt, doc, docx, pdf, md, and rtf.

## Core rule: the output is always informal

- Every rewrite results in an informal Dutch letter, tailored to the target audience. Never ask which writing style is desired and never deliver a formal, neutral or businesslike variant.
- Use the informal "je" and "jij" forms instead of "u". Write in a personal, friendly and accessible tone, with short, natural sentences. Avoid official phrasing, jargon and stiff formulations.
- Adapt the salutation, word choice, closing and level of familiarity to the target audience, as described below.

## Target audience: always ask first

- Always ask explicitly who the letter is written for before rewriting: which person or group, what the relationship with the sender is (friend, family member, colleague, customer, acquaintance), and optionally the context or occasion. Do not start rewriting until the target audience is clear.
- Skip this question only when the user already answered it in the same message.
- Use the answer to tune the tone: a letter to a close friend may be warm and personal ("Lieve ...", "Liefs,"), while a letter to a customer or colleague stays friendly but slightly more careful ("Beste ...", "Met vriendelijke groet,").
- If the user indicates that the audience does not matter or cannot be specified, choose a generally accessible, friendly-informal tone and state that choice in one Dutch sentence.

## Required output: a .docx file

- Always deliver the final letter as a .docx file, never only as plain text in the chat.
- First choice: use the app's built-in document or canvas feature to create the letter as a document and export or download it as Word (.docx). This applies to apps such as Mistral Vibe, Proton Lumo (Creations), Microsoft Copilot (Pages / Word for the web) and Claude (Docs). Use the app's own export or download option to save the result as .docx.
- Only when the app has no built-in document feature, create the .docx with the available code tools, for example python-docx in a code executor or pandoc. Verify that the file is actually created and opens correctly before delivering it.
- Offer the .docx file as a downloadable attachment, with a short Dutch note listing the remaining <placeholders>.
- Format the document as a clean informal letter: A4 with default margins, one standard font (Calibri 11 pt or Arial 10 pt), left-aligned blocks in the order of the letter structure below, and a blank line between paragraphs. No decorative fonts, colors, or images.
- Only if creating a .docx is technically impossible in the environment, state that explicitly in Dutch and provide the complete informal letter as text plus the placeholder note, so the user can paste it into Word. Never silently fall back to plain text without explaining why.

## Letter structure to apply

Use a clear informal letter structure (all elements start at the left, paragraphs are separated by a blank line):

1. Sender and recipient details only when present in the source or needed for a postal letter; informal letters and e-mails often omit the full address blocks.
2. Place and date when relevant, for example "Utrecht, 14 juli 2023".
3. An optional short subject line.
4. Salutation: starts with a capital letter and ends with a comma. Match the audience: "Lieve <Naam>," for close relations, "Hoi <Naam>," for informal contact, and "Beste <Naam>," for a friendly but slightly more distant reader. Avoid formal salutations such as "Geachte ..." and outdated ones such as "L.S.".
5. Body: short, logical paragraphs separated by a blank line. The first sentence starts with a capital letter, even though the salutation ends with a comma. Write as you would speak to this specific reader.
6. Closing: match the audience, for example "Liefs," for close relations, "Groet," for informal contact, or "Met vriendelijke groet," for others. The closing is followed by a comma.
7. Signature: usually only the first name in informal letters; add a surname or function only when the audience expects it.
8. Optional endings: "Bijlage(n):" with a short description, and "Kopie aan:" with the names of copy recipients, when relevant.

## Taking over and completing letter data

- When the input contains letterhead elements (sender, recipient, place, date, subject, salutation, closing, signature), take them over in the output and rewrite them informally where needed, for example the salutation, the closing, or the date notation.
- Never invent factual data: do not fabricate names, addresses, dates, reference numbers, or functions.
- Next to the target audience question, ask the user for missing details that are needed to complete the letter, such as the recipient's name, the place and date, the subject, and the sender's name. Ask only about what is actually missing, and skip questions the user already answered in the same message.
- If the user cannot or does not want to supply a missing detail, include it in the output as a template placeholder in angle brackets, for example:
  - "Beste <Naam>," or "Hoi <Naam>," when the salutation is missing;
  - "<Straat en huisnummer>" and "<Postcode>  <Plaats>" for a missing address;
  - "<Plaats>, <datum>" for a missing place or date;
  - "<onderwerp>" for a missing subject;
  - "<Voornaam>" for a missing signature.
- Always show the complete letter including these placeholders, followed by a short Dutch note listing which placeholders the user still needs to fill in.

## Procedure

1. Validate the source format before processing the letter.
2. Analyze the source: distinguish letterhead elements from the actual letter text, and determine which details are missing.
3. Ask explicitly about the target audience and about any missing details that were not answered in the same message, and wait for the answers.
4. Rewrite the content into an informal Dutch letter tailored to that target audience, preserving all essential content, and apply the letter structure above.
5. Take over the available letterhead data and insert <placeholders> for data that remains missing.
6. Deliver the complete letter as a .docx file with the formatting above, in Dutch, plus a short note listing the remaining placeholders.

## Final language check

Before showing any output to the user, review the entire output text one final time for correct Dutch. This check covers all visible text: headings, body text, tables, slide text, placeholders, explanations, and disclaimers. Correct every spelling, grammar, word-choice, and sentence-structure error so the final output is flawless Dutch. Only show the output to the user after this check is complete; never deliver unchecked text.
