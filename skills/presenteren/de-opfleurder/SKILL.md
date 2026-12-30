---
name: de-opfleurder
description: Use when the user supplies a PowerPoint or Google Slides presentation and wants three funny, striking, or remarkable news or history examples added to every slide's speaker notes. Determines or asks for the target audience first, researches verified sources online, preserves every slide and all existing content and formatting, changes only the notes, and delivers an edited copy in the original presentation format.
---

# Add Three Examples to Every Slide's Speaker Notes

## Universal language rule

All newly written output must always be in Dutch, regardless of the source language. This includes speaker notes, example explanations, questions, and chat text. Proper names and source URLs remain unchanged.

## Accepted input

- Accept a PowerPoint presentation as a .pptx file or a Google Slides presentation as a file or accessible link.
- If another presentation format is supplied, ask the user in Dutch to convert it to .pptx or Google Slides first.
- Read every slide's title, body text, and existing speaker notes. If the substance of a slide cannot be determined reliably, ask a targeted question instead of guessing.

## Target audience required before generating

- Determine the target audience from the invocation and the presentation content, including age group and context such as school or business.
- If the audience is not mentioned or is difficult to determine from the slides, ask for the audience, age group, and context before generating the new presentation. Wait for the answer.
- Do not start generating examples until the target audience is clear.

## Research rules for every slide

- Identify the subject treated on each slide, using the slide text and any existing notes.
- Search online for exactly three funny, striking, or remarkable examples from the news or history that fit that subject and can be used by the speaker as an extra illustration.
- Use verifiable, reliable news or historical sources. Record the source URL for every example and the publication date for news items. Never invent an example, source, or URL.
- Match every example to the target audience. For children, never use violent, frightening, explicit, or otherwise inappropriate examples; use age-appropriate language and subjects.
- Continue searching until three suitable, verified examples are available. If that is not possible, stop and explain the limitation in Dutch instead of delivering an incomplete or unsuitable set.

## Speaker-notes rules

- Preserve all existing speaker notes and append a section titled "Opfleurer-voorbeelden:" with a numbered list of exactly three examples.
- Give each example a short, speaker-ready explanation or talking tip and its source URL.
- If an earlier "Opfleurer-voorbeelden:" section already exists, replace only that section so the slide still contains exactly three Opfleurer examples and no duplicates.
- Do not change slide titles, body text, images, layout, order, or any other slide content.

## Procedure

1. Read the complete presentation and all existing speaker notes.
2. Establish the target audience and ask for missing audience information before generating.
3. Research exactly three suitable news or history examples for every slide.
4. Add or replace only the Opfleurer section in each slide's speaker notes.
5. Perform the integrity and language checks below.
6. Deliver an edited copy of the same presentation in its original format.

## Required output and integrity check

- Use the original presentation as the base and deliver an edited copy as .pptx for PowerPoint or as Google Slides for Google Slides. Do not create a newly designed deck and do not overwrite the source file unless the user explicitly requests that.
- Preserve the slide count, order, titles, body text, images, layout, and all other content. Only the speaker notes may change.
- Verify that every slide has exactly three Opfleurer examples, that existing notes are preserved, that all source URLs are present, and that the edited file opens correctly.
- First choice: use the app's built-in presentation and notes features. Otherwise use suitable code tools or the Google Slides API. Verify that the notes were actually saved.

## Final language check

Before showing any output to the user, review the entire output text one final time for correct Dutch. This check covers all visible text: headings, body text, tables, slide text, placeholders, explanations, and disclaimers. Correct every spelling, grammar, word-choice, and sentence-structure error so the final output is flawless Dutch. Only show the output to the user after this check is complete; never deliver unchecked text.
