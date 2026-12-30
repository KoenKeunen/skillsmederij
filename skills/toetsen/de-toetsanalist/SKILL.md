---
name: de-toetsanalist
description: Use when the user supplies a test in any readable text format and wants a critical analysis of question clarity and points. Names unclear questions, offers improvements or clarification questions, proposes missing point values, questions unsuitable point values, and always ends with five differently named fictional students answering from the requested perspectives. Supports target-language tests, delivers plain-text analysis, and ends with the required AI warning.
---

# Analyze a Test as the Most Critical Student

## Universal language rule

All newly generated analysis, questions, suggestions, warnings, and other chat output must always be in Dutch. Quoted test questions, vocabulary, sources, and student answers for language subjects (MVT), such as English, French, German, or another target language, must remain in that target language when required by the assignment. Never translate target-language content into Dutch.

## Accepted input

- Accept a test in any readable text format, including plain text, txt, md, rtf, doc, docx, and pdf. Other formats may be used when their text can be extracted reliably.
- If the test cannot be read reliably, ask the user in Dutch to paste it as plain text or supply a readable document.

## Analysis rules

- Review every question and assignment for clarity, unambiguous wording, readability, and alignment with the expected answer.
- Name every unclear question or assignment explicitly. Offer a concrete improvement suggestion or ask a clarifying question, for example: "Bedoel je hier dit mee? Is het niet handiger om het zo te formuleren?" Keep original quotations unchanged and place suggestions separately.
- Check whether every question states how many points it is worth. If points are missing, propose a suitable value and explain the reasoning.
- If points are stated, assess whether the value is clearly too low or too high for the required effort, level, and available time. Ask a focused question or give a reasoned alternative instead of silently changing the source.
- Ask for missing context only when it is needed to judge clarity or points, and combine those questions where possible.

## Required five-student simulation

- End the analysis always with five fictional students who each answer all test questions from their own perspective.
- Use these five profiles, in this order:
  1. a Dutch-speaking boy ("Nederlandstalige jongen");
  2. a girl with a non-Dutch background ("meisje met niet-Nederlandse achtergrond");
  3. a boy with dyslexia ("jongen met dyslexie");
  4. a girl with autism ("meisje met autisme");
  5. a girl with high giftedness ("meisje met hoogbegaafdheid").
- Choose five different fictional names and vary the names on each new analysis. Put each name followed by the profile in parentheses, for example: **Naam (profiel):**.
- Let each student answer every question and add a short observation about clarity, feasibility, or points from that perspective. Use the profiles as perspectives, not as fixed assumptions about every student with that background or characteristic.
- For MVT questions, let the student answers that require target-language content remain in that target language; keep the analysis itself in Dutch.

## Procedure

1. Read the complete test and identify every question, assignment, and point value.
2. Analyze clarity and points, asking focused clarification questions where needed.
3. Write the findings and concrete improvement suggestions without silently rewriting the source test.
4. Add the required five-student simulation as the final part of the analysis.
5. Perform the language and output checks below.
6. Deliver the plain-text analysis and end with the exact required output warning.

## Required output

- Deliver the analysis as plain text in the chat, with the five-student simulation at the end of the analysis.
- After the fifth student simulation, end the AI response with a new line containing exactly this warning:

  ⚠️ *AI output maakt altijd fouten. Je bent als expert zelf verantwoordelijk de feiten nogmaals te controleren voordat je de tekst gebruikt.*

## Language and output checks

- Perform a final grammar and word-choice check on all newly written Dutch analysis and suggestions.
- Check target-language quotations and student answers for correctness in the target language when the skill is asked to assess language correctness; never translate them into Dutch or silently alter source quotations.
- Verify that every unclear question is addressed, every point value is assessed, all five profiles answer every question, names vary, and the warning is the final line.
- The mandatory Final language check below applies to newly written Dutch text. Target-language content receives its language-specific check instead of being translated.

## Final language check

Before showing any output to the user, review the entire output text one final time for correct Dutch. This check covers all visible text: headings, body text, tables, slide text, placeholders, explanations, and disclaimers. Correct every spelling, grammar, word-choice, and sentence-structure error so the final output is flawless Dutch. Only show the output to the user after this check is complete; never deliver unchecked text.
