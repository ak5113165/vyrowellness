# Roadmap — VYRO Phase 1

## Done
- [x] Lovable Cloud connected; `enquiries` table with RLS (server-only write path) + /api/public/enquiries route
- [x] Design system (ivory/charcoal/bronze, Cormorant Garamond + Jost), header/footer/enquiry form
- [x] Pages: home, saunas, cold plunge, red light therapy, commercial wellness, philosophy, contact, privacy, terms
- [x] 10 stand-in photography assets generated (replace with real photography later)
- [x] Art directions confirmed: homepage = architectural luxury; product pages = wellness-tech precision; recovery sessions (future) = warm retreat
- [x] Cold plunge: acrylic with matching 1HP chiller and no dimensions; oval steel reference; built-in chilling model
- [x] Glacier launch line-up: Barrel, Portable, Acrylic launch 1 January 2027 (hero products, comparison, chiller requirements); Pro, Steel, Signature, Integrated = coming soon for custom & premium projects
- [x] Complete Wellness Spaces page (/wellness-spaces); Saunas FAQ + process; shared consultation steps
- [x] Buyer tools: before-you-buy FAQs, call-back block, which-cabin-fits helper, PDF spec sheets (rebuild: scripts/spec-sheets)
- [x] Product pages: /cold-plunge/glacier-{barrel,portable,acrylic}, /saunas/haven-{classic,glass,infrared,compact}; /saunas?cabin=CODE preselects the builder
- [x] Enquiry form asks the qualifying questions: home stage (existing / under construction / under renovation) for homes, facility type (gym, spa, wellness centre…) for businesses, space stage on the business form
- [x] Cold Plunge: cinematic dusk hero with a person taking the plunge, VYRO Acrylic tub and 1HP chiller

## In progress
- [x] Revise the first sauna reel to 15 seconds with 5–6 educational points
- [x] Create two additional informational sauna reels, each at least 15 seconds, using confirmed website facts and sourced sauna safety advice
- [ ] Cold Plunge: reference-inspired cold therapy section, India/Delhi manufacturing, 1 January launch and initial Tier 1 city coverage
- [ ] Founder story based on confirmed personal journey
- [ ] Per-product technical specifications based on supplied manufacturer details

## Next
- [x] Refine product pages toward "wellness technology" precision (numbered details, hairline dividers) while keeping brand identity
- [x] Art-direction pass: varied section rhythms, mobile recomposition, spacing/typography polish across all pages
- [x] End-to-end enquiry verification: form -> /api/public/enquiries -> enquiries table (test row submitted, verified, deleted)
- [ ] Create brand favicon (currently default template icon)
- [x] Saunas page: VYRO Haven/Ember/Pulse/Ritual catalogue, spruce standard + 6 wood upgrades, 5-step builder
- [x] Logo in header/footer + favicon

## Waiting on user
- [ ] Lead alerts: code done (email to sales@vyrowellness.in via Resend) — add RESEND_API_KEY secret + verify vyrowellness.in in Resend. WhatsApp alerts deferred.
- [ ] Warranty, cancellation/refund terms; EMI/financing; specialist names, photos and hours
- [ ] Real product photography to replace src/assets stand-ins
- [ ] Final Privacy Policy & Terms copy (pages contain clearly labelled placeholders)
- [ ] Confirm sales@/support@vyrowellness.in receive mail; confirm Instagram account is live at @vyrowellness.in
- [ ] Connect custom domain vyrowellness.in
- [ ] Real product photography to replace src/assets stand-ins
- [ ] Final Privacy Policy & Terms copy (pages contain clearly labelled placeholders)

## Phase 2 (behind feature flag; user sets up Razorpay themselves)
- [ ] Shop, cart, Razorpay checkout; recovery sessions at partner wellness centre (hidden until user enables; partner name/logo configurable); accounts (email+password, Google; admins sales@/support@vyro.in); admin panel; RLS everywhere
