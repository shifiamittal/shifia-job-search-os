# Prompt 5 of 5: polish and review

Do a final design and quality pass on the whole site. Make only the changes listed here and report each one.

1. **Anti-template check.** Remove anything that reads as generated or generic: gradients, shadows, rounded card grids, icon circles, emoji, decorative animation, centered hero text, or heavy borders. Rules should be hairlines. Corners should be sharp.
2. **Typography.** Confirm Newsreader headings, Instrument Sans body and IBM Plex Mono labels are loaded and used consistently. Check widow and orphan words in H1 and H2 (use text-wrap: balance on headings and text-wrap: pretty on paragraphs). Reading column must not exceed 66ch.
3. **Numbers.** Stat numerals must never wrap mid-token (for example "4 hrs/day → 4 hrs/week" may wrap only at the arrow). Check all stat strips at 360px.
4. **Tables.** Verify the compare and table sections on mobile: stacked rows with captions, no horizontal scroll.
5. **Accessibility.** Run through keyboard navigation (skip link, menu button, table of contents, copy button), focus visibility, heading order (one H1 per page), and color contrast of slate text on paper (must be at least 4.5:1).
6. **Performance.** Self-host the fonts through the npm packages, subset to Latin, preload the two heading and body fonts, use font-display: swap, lazy-load below-the-fold images, and make sure the Lighthouse performance score is above 95 on mobile.
7. **SEO.** Unique title and description per page, canonical URLs, Open Graph tags, sitemap.xml and robots.txt.
8. **Placeholders.** Make sure the portrait placeholder (ink block with the initials SM) looks intentional, and that replacing /headshot.jpg with a real photo needs no code change.
9. **Copy audit.** Search every page for any statistic, name or claim that is not in the content files and remove it. Do not rewrite any copy.

Then list the final routes, the components, and anything I should review by hand.
