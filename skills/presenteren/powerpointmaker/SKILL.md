---
name: powerpointmaker
description: Use when the user wants a PowerPoint or Google Slides presentation generated from sources in txt, docx, pdf, md, xlsx, or csv format. Requires explicit user choices for an optional empty PowerPoint layout template, slide count, and keyword-only versus briefly explained content. Uses relevant openly licensed images compressed to WebP with source URLs in speaker notes, and places the exact AI disclaimer on the first slide below the title and subtitle. An empty pptx is accepted only as a template, never as a content source.
---

# PowerPoint Maker

## Universal language rule

All generated output must always be in Dutch, regardless of the input language. This includes all headings, body text, tables, slide text, image placeholders, speaker notes, explanations, questions, and disclaimers.

## Accepted input

- Accept a text document in txt, docx, pdf, or md format, or an Excel file in xlsx or csv format containing trends or data.
- An empty pptx file is accepted only as a formatting and layout template, never as the content source.
- Do not make a presentation from another pptx presentation. If the source input is a presentation, refuse that source in Dutch, explain that pptx-to-pptx is not supported, and list the accepted source formats: txt, docx, pdf, md, xlsx, and csv.

## Context required before starting

Do not start until all required context and choices are known. Ask every missing question in one combined round and wait for the answers:

1. **Layout template:** if no empty PowerPoint template was supplied, ask whether the user wants to provide one. Explain in Dutch that a template improves the form and layout of the presentation: "Een lege PowerPoint als template verbetert de vorm en layout van de presentatie." Also offer the explicit choice to let the skill generate the layout itself without a template. If the user declines a template, ask whether the presentation should be formal or informal and what the target audience is.
2. **Slide count:** ask exactly how many slides the presentation must have. The user must explicitly choose the exact number; never choose the slide count yourself.
3. **Content per slide:** ask whether the user wants only bullet points with the most important terms ("steekwoordsgewijs") or bullet points plus concise explanations of those terms, resulting in more text per slide. The user must explicitly choose; never choose this yourself.
4. **Remaining context:** ask for any missing target audience, tone, desired output form, and whether the user works in Google Slides or Gemini.

Skip questions already answered in the same message. If the slide count or content per slide remains unclear, the user must explicitly choose; never choose these yourself.

## Images and source notes

- Where the content benefits from an image, look for a relevant image from an open-source or openly licensed source, such as Wikimedia Commons or Openverse. Verify that the image is relevant and that its license permits reuse.
- Download each selected image and compress or convert it to WebP before inserting it. Never insert the original JPEG or PNG. Verify that the inserted file is actually WebP and efficiently compressed so the presentation remains compact.
- Put the exact source page URL of every image in the speaker notes ("opmerkingen") of the slide containing that image. When available, also record the direct image URL, creator, and license. Never invent a source URL.
- If no suitable openly licensed image can be verified, use a short Dutch placeholder such as “[ruimte voor afbeelding: ...]” instead of inserting an unverified image.

## Procedure

1. Validate the content source and distinguish it from an optional empty template.
2. Ask the combined context questions and wait until the user has explicitly chosen a template option, slide count, and content per slide.
3. Analyze the sources and select only the main data points and headlines.
4. Use a supplied empty template as the basis for formatting and layout. Without a template, generate a suitable layout in the chosen formal or informal style for the target audience.
5. Build exactly the chosen number of slides. Use only keyword bullets when that option was chosen; use bullets plus concise explanations when that option was chosen. Do not silently change the chosen slide count or content style.
6. Add relevant openly licensed images as WebP and record their source URLs in the speaker notes according to the image rules above.
7. Put the following exact Dutch AI disclaimer on the **first slide**, somewhere below the title and subtitle, not on the last slide:

   AI-gegenereerd: AI maakt fouten; je bent als maker als expert zelf verantwoordelijk voor de inhoudelijke controle.

8. Before delivery, verify the chosen slide count and content style, the first-slide disclaimer, the WebP images, and the source URLs in the speaker notes. Verify that the presentation file is created and opens correctly.
9. Deliver a standard .pptx file by default. In a Google Slides or Gemini environment, deliver the Google Slides format or clear Google Slides instructions instead of a pptx file.

## Final language check

Before showing any output to the user, review the entire output text one final time for correct Dutch. This check covers all visible text: headings, body text, tables, slide text, placeholders, explanations, and disclaimers. Correct every spelling, grammar, word-choice, and sentence-structure error so the final output is flawless Dutch. Only show the output to the user after this check is complete; never deliver unchecked text.
