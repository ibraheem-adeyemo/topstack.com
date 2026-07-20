# TopStak Ecosystem Landing Page — Design Brainstorm

## Three Candidate Directions

### 1. "Lagos Neo-Brutalist"
Bold blocky sections, hard shadows, thick borders, high-energy market vibrance. Emotional intent: raw entrepreneurial hustle.
Probability: 0.04

### 2. "Stacked Editorial" (indigo fintech editorial)
A premium, editorial fintech aesthetic built around the brand's stacking metaphor — layered diagonal sections, asymmetric split layouts, confident oversized type. Emotional intent: global-standard trust with African warmth and momentum.
Probability: 0.07

### 3. "Aurora Glass"
Dark glassmorphism, glowing teal auroras over deep indigo. Emotional intent: futuristic tech authority.
Probability: 0.03

## CHOSEN: "Stacked Editorial"

**Design Movement**: Contemporary fintech editorial design (Stripe/Paystack lineage) fused with Swiss editorial layout — asymmetric grids, oversized numerals, layered "stacked" section geometry that literalizes the Rising Stack brand mark.

**Core Principles**:
1. The Stack as structure — sections visually layer and slant (diagonal clip-path seams, offset cards, stacked panels) echoing the logo's rising layers.
2. Asymmetry with intent — split hero, off-center section headers, alternating left/right rhythm; never a monotonous centered column.
3. Trust through restraint — generous whitespace, disciplined indigo/white rhythm, coral used sparingly as the single call-to-action color.
4. African warmth, global polish — warm human photography, naira-real copy, but typographic and spacing discipline of a global fintech brand.

**Color Philosophy**: Stak Indigo #1E1B4B is the anchor of authority — used for full-bleed "trust" bands and the footer, so the page opens and closes in the brand's deepest, most credible tone. Cloud White #FAFAFC keeps daylight sections airy. Ecosystem Teal #0FB5AE signals innovation in accents, gradients, and data points. Energy Coral #FF6B4A is reserved exclusively for primary CTAs — one ownable action color, never decorative.

**Layout Paradigm**: Alternating full-bleed bands (white → indigo → white) joined by subtle diagonal seams (~2deg clip-path) that echo the slanted stack layers. Inside bands: asymmetric 5/7 or 4/8 splits, oversized section numerals (01–06) hanging in the left margin, cards that overlap band boundaries.

**Signature Elements**:
1. The "stack seam" — thin 3-layer slanted divider motif (indigo/blue/teal strips) used between major sections.
2. Oversized ghost numerals (01, 02...) marking each ecosystem unit, in ultra-bold Plus Jakarta Sans at low opacity.
3. Endorsement lockups — "by TopStak" written small-caps with a mini stack icon, on every sub-brand card.

**Interaction Philosophy**: Quiet confidence — content reveals on scroll with short 200ms rises; cards lift 4px with deepened shadow on hover; CTAs scale 0.97 on press. Nothing bounces or spins; motion always ascends (translateY up), echoing "rising stack".

**Animation**: IntersectionObserver-triggered fade-up (12px, 250ms, ease-out cubic-bezier(0.23,1,0.32,1)), staggered 60ms in card grids. Hero layers animate in stacked sequence (bottom layer first). Respect prefers-reduced-motion.

**Typography System**: Plus Jakarta Sans (700/800) for all display/headers with tight -0.03em tracking; Inter (400/500) for body and UI. Scale: hero clamp(2.5rem,6vw,4.5rem); section titles ~2.25rem; eyebrow labels 0.75rem uppercase tracked +0.12em in teal.

**Brand Essence**: Africa's technology ecosystem — devices, skills, software, commerce, payments, delivery — one company, one standard of trust. For ambitious individuals and SMEs. Personality: trustworthy, ambitious, warm.

**Brand Voice**: Confident, concrete, benefit-led; never generic filler.
- Example headline: "Everything you need to grow with technology. Stacked in one place."
- Example CTA: "Explore the ecosystem" / "Talk to us on WhatsApp"

**Wordmark & Logo**: Rising Stack mark (three slanted layers + arrow) with "TopStak" in Plus Jakarta Sans SemiBold+ExtraBold. Vector files ready in /home/ubuntu/topstak/logo_package/.

**Signature Brand Color**: Stak Indigo #1E1B4B — the deep near-black indigo that anchors every trust moment.

## Style Decisions
- Every major section must contain one unmistakable "stack" expression — diagonal seam, overlapping panel, staggered layer, or oversized ghost numeral — so the metaphor structures the page rather than appearing as decoration.
- The Rising Stack mark is a recurring brand signature across navigation, ecosystem endorsements, trust moments, and footer — larger logo in header, watermark presence, and prominent endorsement lockups.
- Increase typographic drama: oversized section statements, commanding numerals, clear contrast between "big idea" copy and supporting text.
- Break grid symmetry: ecosystem section uses a staggered/offset composition instead of a uniform 3-col grid; trust and story sections use overlapping panels crossing band edges.
