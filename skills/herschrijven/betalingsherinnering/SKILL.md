---
name: betalingsherinnering
description: Use when the user wants to turn supplied payment details into a payment reminder at the right tier (first reminder, second reminder, or collection agency). Asks which tier applies before writing, keeps the tone professional and friendly at every tier, never includes personal data such as names, addresses, email addresses or bank account numbers in the output (replaced by <placeholders>), warns when such data is supplied, and delivers plain text in the chat.
---

# Write a Payment Reminder at the Right Tier

## Universal language rule

All generated output must always be in Dutch, regardless of the input language. French, English, or any other input language must always produce a Dutch result. This applies to the reminder, explanations, questions, warnings, and notes.

## Accepted input

- Accept supplied payment information as plain text in the message or as an attachment: for example the name, the amount to collect, the invoice date, the invoice number, the delivered service or product, and the date by which the money must really be received.
- The output is always plain text in the chat itself, never a file.

## Core task

- Rewrite the supplied information into a payment reminder at the correct tier: first reminder ("1e herinnering"), second reminder ("2e herinnering"), or collection agency reminder ("incasso" / "incassobureau").
- The tone becomes more urgent per tier, but always remains professional and friendly, at every tier. Never threatening, scolding, or impersonal.
- Keep the non-personal factual details accurate and unchanged: the amount, invoice date, invoice number, delivered service or product, and payment deadline.

## Required context: ask before writing

- Do not write the reminder until it is clear which tier applies: first reminder, second reminder, or collection agency. Always ask this explicitly when the user did not state it in the same message.
- Also ask for essential details that are missing and may be used in the output, such as the amount, the invoice date and number, the delivered service, and the final payment date. Ask in one combined round of questions and skip what is already clear.

## Privacy: never output personal data

- Never use a bank account number, email address, physical address, or personal names in the output, even when the user supplied them.
- If the user supplies such personal data, warn them in Dutch that these are privacy-sensitive personal data ("persoonsgegevens") that are better not shared in a chatbot.
- Replace such details in the delivered text with placeholders: <bankrekeningnummer>, <adres>, <postcode>, <naam>, and <emailadres> for an email address.
- Non-personal payment details such as the amount, invoice date, invoice number, delivered service, and payment deadline may be included.

## Procedure

1. Read the supplied information and check whether personal data is present; if so, give the privacy warning in Dutch.
2. Ask which tier applies (first reminder, second reminder, or collection agency) and ask for missing essential details in one combined round of questions; wait for the answer.
3. Write the reminder at that tier with a professional and friendly tone, using only non-personal details and <placeholders> for personal data.
4. Deliver the reminder as plain text in the chat, followed by a short note listing the placeholders the user must fill in themselves.

## Final language check

Before showing any output to the user, review the entire output text one final time for correct Dutch. This check covers all visible text: the reminder, headings, explanations, warnings, and notes. Correct every spelling, grammar, word-choice, and sentence-structure error so the final output is flawless Dutch, and confirm that no personal data appears in the output. Only show the output to the user after this check is complete; never deliver unchecked text.
