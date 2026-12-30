---
name: brief-formeel-herschrijven
description: Use when the user wants to rewrite a supplied letter or text into a formal Dutch business letter. The output is always formal. Takes over letterhead details (addresses, place and date, subject, salutation, closing) from docx or pdf input and inserts <placeholders> for missing data. Accepts only text input in txt, doc, docx, pdf, md, or rtf format.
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
- Base the letter on the Dutch business letter conventions published by taaladvies.net: https://taaladvies.net/opmaak-van-een-zakelijke-brief-in-nederland-algemeen/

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
6. Deliver the complete letter in Dutch, plus a short note listing the remaining placeholders.

## Final language check

Before showing any output to the user, review the entire output text one final time for correct Dutch. This check covers all visible text: headings, body text, tables, slide text, placeholders, explanations, and disclaimers. Correct every spelling, grammar, word-choice, and sentence-structure error so the final output is flawless Dutch. Only show the output to the user after this check is complete; never deliver unchecked text.
