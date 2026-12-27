---
name: pptx-generator
description: Use when the user wants a PowerPoint or Google Slides presentation generated from trends or data in txt, docx, pdf, md, xlsx, or csv input. A source pptx is not accepted; an empty pptx may be used only as a template.
---

# Presentation Generator

## Universal language rule

All generated output must always be in Dutch, regardless of the input language. This includes slide titles, bullets, explanations, image placeholders, questions, and the disclaimer on the last slide.

## Accepted input

- Accept a text document in txt, docx, pdf, or md format, or an Excel file in xlsx or csv format containing trends or data.
- An empty pptx file is accepted only as a formatting and layout template, never as the content source.
- Do not make a presentation from another pptx presentation. If the source input is a presentation, refuse that source in Dutch, explain that pptx-to-pptx is not supported, and list the accepted source formats: txt, docx, pdf, md, xlsx, and csv.

## Context required before starting

Do not start until all required context is known. Ask for any missing target audience, tone, and desired output form.

If the user did not supply an empty template, ask:

1. Whether the user wants to provide an empty PowerPoint template after all.
2. If not, whether the presentation should be informal or formal.
3. What the target audience is, since a class of children requires a different layout from a business meeting.

If it is unclear whether the user works in Google Slides or Gemini, ask. Wait for all answers before creating the presentation.

## Procedure

1. Validate the content source and distinguish it from an optional empty template.
2. Ask all required context and output-environment questions and wait for the answers.
3. Analyze the source and select only the main data points and headlines.
4. Use the supplied empty template as the basis for formatting and layout. Without a template, apply the chosen formal or informal style and adapt the layout to the target audience.
5. Build slides with keywords and short bullets for the main points, plus an occasional single short explanatory sentence. Never fill slides with text.
6. Add no images. Where an image would be logical, insert an empty placeholder with a short Dutch label, for example “[ruimte voor afbeelding: ...]”, so the user can add an image easily.
7. Put the following exact Dutch AI disclaimer on the last slide:

   AI-gegenereerd: AI kan fouten maken; de maker is als expert zelf verantwoordelijk voor de inhoudelijke controle.

8. Deliver a standard .pptx file by default. In a Google Slides or Gemini environment, deliver the Google Slides format or clear Google Slides instructions instead of a pptx file.

## Final language check

Before showing any output to the user, review the entire output text one final time for correct Dutch. This check covers all visible text: headings, body text, tables, slide text, placeholders, explanations, and disclaimers. Correct every spelling, grammar, word-choice, and sentence-structure error so the final output is flawless Dutch. Only show the output to the user after this check is complete; never deliver unchecked text.
