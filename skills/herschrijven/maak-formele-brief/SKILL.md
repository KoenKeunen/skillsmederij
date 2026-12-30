---
name: maak-formele-brief
description: Use when the user wants to rewrite a supplied letter or text into a formal Dutch business letter. The output is always formal and is always delivered as a .docx file with correct formal formatting. Takes over letterhead details (addresses, place and date, subject, salutation, closing) from docx or pdf input and inserts <placeholders> for missing data. Accepts only text input in txt, doc, docx, pdf, md, or rtf format.
---

# Rewrite a Letter into a Formal Dutch Business Letter

## Universal language rule

All generated output must always be in Dutch, regardless of the input language. French, English, or any other input language must always produce a Dutch result. This applies to the letter, explanations, questions, and notes about omissions.

## Accepted input

- Accept only text formats: txt, doc, docx, pdf, md, or rtf.
- docx and pdf input may contain a letterhead (sender and recipient details, place and date, subject, salutation, closing, signature). Take over those elements in the output.
- Do not accept Excel or PowerPoint files as source documents.
- If the user offers an unsupported file, state in Dutch that the input is not supported and list the accepted formats: txt, doc, docx, pdf, md, and rtf.

## Core rule: the output is always formal

- Every rewrite results in a formal Dutch business letter, regardless of the tone of the source text. Never ask which writing style is desired and never deliver a neutral, friendly, or informal variant.
- Use the formal "u"-form ("u", "uw", "u wordt") instead of "je" or "jij". Avoid colloquialisms, slang, and overly casual phrasing; use complete, carefully constructed sentences.

## Required output: a .docx file

- Always deliver the final letter as a .docx file, never only as plain text in the chat.
- First choice: use the app's built-in document or canvas feature to create the letter as a document and export or download it as Word (.docx). This applies to apps such as Mistral Vibe, Proton Lumo (Creations), Microsoft Copilot (Pages / Word for the web) and Claude (Docs). Use the app's own export or download option to save the result as .docx.
- Only when the app has no built-in document feature, create the .docx with the available code tools, for example python-docx in a code executor or pandoc. Verify that the file is actually created and opens correctly before delivering it.
- Offer the .docx file as a downloadable attachment, with a short Dutch note listing the remaining <placeholders>.
- Format the document as a formal Dutch business letter: A4 with default margins, one standard font (Calibri 11 pt or Arial 10 pt), left-aligned blocks in the order of the letter structure below, a blank line between paragraphs, and the subject line in bold. No decorative fonts, colors, or images.
- Only if creating a .docx is technically impossible in the environment, state that explicitly in Dutch and provide the complete formal letter as text plus the placeholder note, so the user can paste it into Word. Never silently fall back to plain text without explaining why.

## Letter structure to apply

Use the usual Dutch business letter order (all elements start at the left, paragraphs are separated by a blank line):

1. Sender details: (company) name, full postal address, phone number, e-mail address, and optionally website. Omit these when they are already printed on the letterhead.
2. Recipient details: (company) name, possibly department and contact person, full postal address. Each line starts with a capital letter.
3. Place and date, for example "Den Haag, 14 juli 2023". The month is written in lowercase, the year in four digits.
4. Optional reference lines: "Uw kenmerk:" and "Ons kenmerk:".
5. "Onderwerp:" or "Betreft:" followed by a colon and a short subject that starts with a lowercase letter.
6. Salutation: starts with a capital letter and ends with a comma. In formal contexts prefer "Geachte ..." with the recipient's name when known, for example "Geachte mevrouw S. Vinks,". When the name is unknown, use a gender-neutral role such as "Geachte klant,". Avoid outdated salutations such as "Mijne heren" or "L.S.", and never use a bare "Beste" or "Geachte" without a name or noun.
7. Body: logical paragraphs separated by a blank line. The first sentence starts with a capital letter, even though the salutation ends with a comma.
8. Closing: usually "Met vriendelijke groet,"; "Hoogachtend," is highly formal. The closing is followed by a comma.
9. Signature: full first name and surname, optionally with the function. Write "namens", "de heer", "mevrouw" and function titles preferably without capital letters.
10. Optional endings: "Bijlage(n):" with a short description, and "Kopie aan:" with the names of copy recipients.

## Taking over and completing letter data

- When the input contains letterhead elements (sender, recipient, place, date, subject, salutation, closing, signature), take them over in the output and rewrite them formally where needed, for example the salutation, the date notation, or the order of address lines.
- Never invent factual data: do not fabricate names, addresses, dates, reference numbers, or functions.
- Ask the user for missing details that are needed to complete the letter, such as the recipient's name and address, the place and date, the subject, and the sender's name and function. Ask only about what is actually missing, and skip questions the user already answered in the same message.
- If the user cannot or does not want to supply a missing detail, include it in the output as a template placeholder in angle brackets, for example:
  - "Geachte <Naam>," or "Beste <Naam>," when the salutation is missing;
  - "<Straat en huisnummer>" and "<Postcode>  <Plaats>" for a missing address;
  - "<Plaats>, <datum>" for a missing place or date;
  - "Betreft: <onderwerp>" for a missing subject;
  - "<Voornaam Achternaam>" and optionally "<functie>" for a missing signature.
- Always show the complete letter including these placeholders, followed by a short Dutch note listing which placeholders the user still needs to fill in.

## Procedure

1. Validate the source format before processing the letter.
2. Analyze the source: distinguish letterhead elements from the actual letter text, and determine which required elements are missing.
3. Ask the questions about missing details that were not answered in the same message, and wait for the answers.
4. Rewrite the content into a formal Dutch business letter, preserving all essential content, and apply the letter structure above.
5. Take over the available letterhead data and insert <placeholders> for data that remains missing.
6. Deliver the complete letter as a .docx file with the formatting above, in Dutch, plus a short note listing the remaining placeholders.

## Final language check

Before showing any output to the user, review the entire output text one final time for correct Dutch. This check covers all visible text: headings, body text, tables, slide text, placeholders, explanations, and disclaimers. Correct every spelling, grammar, word-choice, and sentence-structure error so the final output is flawless Dutch. Only show the output to the user after this check is complete; never deliver unchecked text.
