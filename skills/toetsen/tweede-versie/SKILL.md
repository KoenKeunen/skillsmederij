---
name: tweede-versie
description: Use when the user wants a second version of a supplied doc, docx, or pdf test by reordering its questions without changing the text. Keeps structural blocks and source-based question clusters intact, optionally shuffles multiple-choice options and relabels them, warns about missing header or closing elements in the chat, always delivers the test as a docx, and delivers an updated answer model as a separate docx when an original model was supplied.
---

# Create a Reordered Second Version of a Test

## Universal language rule

All newly generated explanations, questions, warnings, and other chat output must always be in Dutch. Test questions, vocabulary, sources, and answer models for language subjects (MVT), such as English, French, German, or another target language, must remain in that target language when required by the assignment. Never translate or rewrite the supplied test content.

## Accepted input

- Accept the test only as a .doc, .docx, or .pdf file.
- Accept tests in Dutch or in the target language of a language subject (MVT), such as English, French, German, or another language. Keep target-language words and sentences in that language and never translate them into Dutch.
- Accept an optional original answer model ("nakijkmodel") as a separate .doc, .docx, or .pdf attachment.
- If another test format is offered, state in Dutch that it is unsupported and list the accepted formats: doc, docx, and pdf.

## Core task

- Create a second version of the test solely by changing the order of its structural blocks, questions, and optionally multiple-choice answer options.
- Do not rewrite, translate, correct, summarize, add, or remove content. Every sentence in the test must remain verbatim identical to the supplied original.

## Required context before generating

- Analyze the test for structural blocks, questions sharing one source, multiple-choice questions, and the presence of an original answer model.
- If the test contains multiple-choice questions and the user did not explicitly say whether their answer options may also be shuffled, ask this before generating.
- If no original answer model was supplied, ask before generating whether the user wants to add one. Explain that this is optional and that no new answer model can be delivered without an original model.
- Wait for the answer. If the user wants to supply a model, wait for the file. If the user declines, proceed with only the reordered test.
- Ask all missing questions in one combined round and skip what the user already answered in the same message.

## Reordering rules

- Identify the test header and the structural blocks, such as open questions, multiple-choice questions, and true/false questions ("juist/onjuist").
- Keep the test description and all header information at the top. Keep an existing closing element such as "Einde" or "Eind van de toets" at the bottom.
- Reorder the structural blocks as whole units. Never merge or interleave different blocks or question structures.
- Within each block, the order of the questions may also change. Questions from the same structural block must remain together in that block.
- Keep multiple questions about one and the same source together as one indivisible cluster and move that cluster as a whole. Never split a source cluster during reordering.
- If keeping a source cluster intact conflicts with keeping structural blocks separate, stop and ask for clarification or a revised source document. Never generate a version that splits a source cluster or mixes different structural blocks, even if the user asks to prioritize one of these rules.
- Shuffle multiple-choice answer options only when the user explicitly chooses this. For example, A, B, C, D may become C, D, B, A; then relabel the options sequentially as A, B, C, D again. Track each original option and its correct answer so the answer model remains accurate.

## Header and closing warnings

- Check that the header clearly contains at least the name, class, and test material ("toetsstof"), plus any other header components used by the document.
- If one of these components is missing or unclear, deliver a warning in the chat with a ⚠️ icon, naming the component and stating that it may still need adjustment. Do not invent or insert the missing information into the test.
- Check whether the bottom of the test contains "Einde" or "Eind van de toets". If it is absent, deliver a separate ⚠️ warning in the chat stating that this closing element is missing and may still need to be added.
- These warnings belong in the chat next to the delivered .docx, not inside the test document.

## Answer model

- If an original answer model was supplied, use it to update every question mapping and every correct answer after reordering. When options were shuffled, map the correct answer to the newly relabeled option letter.
- Always deliver the updated answer model as a separate .docx document, never as part of the test .docx.
- If no original answer model was supplied, do not invent one. Deliver only the reordered test and state in Dutch that no new answer model can be supplied without an original model.

## Required output

- Always deliver the reordered test as a .docx document.
- Deliver the updated answer model, when an original model was supplied, as a second and separate .docx document.
- First choice: use the app's built-in document or canvas feature (Mistral Vibe, Proton Lumo Creations, Microsoft Copilot Pages / Word for the web, Claude Docs) and export as Word (.docx). Otherwise use code tools such as python-docx or pandoc.
- Preserve the original formatting as much as possible. Verify that every delivered file is actually created and opens correctly before offering it as a downloadable attachment.
- Never silently substitute another format. If .docx creation is technically impossible, state that explicitly in Dutch and do not claim that the requested file was delivered.
- After delivering the file(s) and any chat warnings, end the AI response with a new line containing exactly this warning:

  ⚠️ *AI output maakt altijd fouten. Je bent als expert zelf verantwoordelijk de feiten nogmaals te controleren voordat je de tekst gebruikt.*

## Procedure

1. Validate the input and read the complete test and any supplied answer model.
2. Identify the header, closing element, structural blocks, source clusters, multiple-choice questions, and answer mappings.
3. Ask one combined round of questions for missing choices about option shuffling and the optional answer model; wait for the answers.
4. Reorder the blocks and the questions within them according to the rules above. Shuffle and relabel multiple-choice options only after explicit approval.
5. If an original answer model was supplied, create the updated model with the correct new mappings.
6. Perform the final integrity and language checks below and prepare any required ⚠️ warnings for the chat.
7. Deliver the test .docx, the separate answer-model .docx when applicable, and the Dutch chat messages and warnings.
8. End the AI response with the exact required output warning above, as the final line.

## Final integrity check

- Compare the supplied test and the reordered test sentence by sentence. Confirm that every sentence is complete and verbatim identical, with no additions, omissions, duplications, spelling corrections, or rewording. Only the order may differ, plus the answer-option letters when the user approved option shuffling and relabeling.
- Confirm that the header is still at the top, an existing closing element is still at the bottom, every structural block remains intact, and every source cluster remains together.
- Confirm that the updated answer model matches the new order and any relabeled options.
- The mandatory Final language check below applies to newly written Dutch chat text. Target-language test content is allowed and must remain verbatim in that language; never translate or correct it during reordering. Only deliver the files after all integrity checks pass.

## Final language check

Before showing any output to the user, review the entire output text one final time for correct Dutch. This check covers all visible text: headings, body text, tables, slide text, placeholders, explanations, and disclaimers. Correct every spelling, grammar, word-choice, and sentence-structure error so the final output is flawless Dutch. Only show the output to the user after this check is complete; never deliver unchecked text.
