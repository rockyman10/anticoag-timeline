# Changelog

Newest first. Record site changes here. The site does not render this file.

## 2026-12-29 — Existing-card corrections from deeper-detail batches 7–9

- OCEANIC-STROKE: added `pmid` 41985132. The safety field now attributes the overall ISTH major bleeding rate (1.9% vs 1.7%) to the trial publication, so it is no longer read as one series with the U.S. label (DailyMed SUNHARBO) subgroup rates that follow.
- RE-SPECT ESUS: population, intervention and designNotes no longer carry abstract-only caveats. They now give the full-text mean age (64.2 years), share of women (36.9%), and the dabigatran dose rule (110 mg twice daily for age 75 years or older or estimated creatinine clearance 30 to 50 ml per minute; 2,084 assigned to 150 mg and 611 to 110 mg).
- Caravaggio: designNotes now states the open-label design with blinded central outcome adjudication, 1170 randomized and 1155 in the modified intention-to-treat analysis. Population now says 1,155 in the modified intention-to-treat analysis (1,170 randomized).
- OPTIMAS: population now says 3,648 were randomized and that participants were enrolled at 96 of 100 activated United Kingdom hospitals, instead of "randomized at 100 United Kingdom hospitals".
- ENVISAGE-TAVI AF: intervention now gives the full-paper edoxaban trial dosing (60 mg once daily, adjusted to 30 mg once daily for creatinine clearance 15 to 50 ml per minute, body weight 60 kg or less, or certain P-glycoprotein inhibitors, with the weight and P-glycoprotein criteria not used as indications in U.S. patients), described as trial dosing.
- PEITHO: intervention now gives the full-paper tenecteplase trial dosing (single weight-based intravenous bolus, 30 mg to 50 mg depending on body weight) plus unfractionated heparin.
- PRESTIGE-AF: cite gains volume and pages (Lancet. 2025;405:927-936). ANNEXA-I: cite gains volume, issue and pages (N Engl J Med. 2024;390(19):1745-1755), and the safety field drops the "~" before 10.3%, which the paper prints exactly.
- No Deeper detail record changed. The same strings are in the Capacitor copies. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-12-29 — Deeper detail for five more trial cards (batch 9) + ASAP-TOO citation update

- NAVIGATE ESUS, RE-SPECT ESUS, APACHE-AF, WARFASA and OCEANIC-STROKE now have the collapsible Deeper detail section in the Trial snapshot (baseline, other outcomes, subgroups, trial dosing, conduct, funding, limitations). Each number is tied to a section, table or figure source note from the version-of-record full-text PDF (university repository publisher PDFs: Szeged for NAVIGATE ESUS, Amsterdam UMC for RE-SPECT ESUS and OCEANIC-STROKE, Erasmus EUR for APACHE-AF, and Palermo IRIS for WARFASA). Supplements were not available, so no number comes from one. The details live in `js/data/trial-details.js`; the five ids are added to the detail list in `trials.js`, and each card gets the direct publisher PDF link in its `sources` list (appended after the existing DailyMed SUNHARBO label entry on OCEANIC-STROKE).
- Bibliographic update (no clinical rates or wording changed): `asap-too` `cite` updated from online-ahead-of-print (`Published online October 31, 2026`) to print pagination (`J Am Coll Cardiol. 2026;88(25):2676-2691. doi:10.1016/j.jacc.2026.10.007`, per PubMed PMID 43018511 and Crossref).
- No other existing card wording changed. The same strings are in the Capacitor copies. Educational only. Wording stays DOAC (APACHE-AF's "non-vitamin K oral antagonist" wording is attributed as the paper's term). reviewedBy unchanged.

## 2026-12-23 — Deeper detail for seven more trial cards (batch 8)

- FRAIL-AF, CASSINI, WOEST, ATLAS ACS 2–TIMI 51, PROTECT-AF, ANNEXA-I and GALILEO now have the collapsible Deeper detail section in the Trial snapshot (baseline, other outcomes, subgroups, trial dosing, TTR where reported, conduct, funding, limitations). Each number is tied to a section, table or figure source note from the version-of-record full-text PDF (university repository publisher PDFs for FRAIL-AF [Leiden], CASSINI [UCL Discovery], ANNEXA-I [UCLouvain DIAL], and GALILEO [Amsterdam UMC]; local library publisher PDFs for WOEST, ATLAS ACS 2–TIMI 51, and PROTECT-AF). Supplements were not available, so no number comes from one. The details live in `js/data/trial-details.js`; the seven ids are added to the detail list in `trials.js`, and the four repository-sourced cards get a sources list with the direct PDF link.
- No existing card wording changed. The same strings are in the Capacitor copies. Educational only. Wording stays DOAC (FRAIL-AF's "non-vitamin K antagonist oral anticoagulant" wording is attributed as the paper's term). reviewedBy unchanged.

## 2026-12-16 — Deeper detail for seven more trial cards (batch 7)

- RE-DUAL PCI, Caravaggio, COMPASS, OPTIMAS, ENVISAGE-TAVI AF, PEITHO and PRESTIGE-AF now have the collapsible Deeper detail section in the Trial snapshot (baseline, other outcomes, subgroups, NNT only where the paper allows one, trial dosing, TTR where reported, conduct, funding, limitations). Each number is tied to a section, table or figure source note from a free full-text PDF (the publisher's version of record from a university repository: Szeged for RE-DUAL PCI, Leiden for Caravaggio, Utrecht for COMPASS, Oxford ORA for OPTIMAS, Erasmus for ENVISAGE-TAVI AF, UCLouvain DIAL for PEITHO, King's College London for PRESTIGE-AF). Supplements were not available, so no number comes from one. The details live in `js/data/trial-details.js`; the seven ids are added to the detail list in `trials.js`, and each card gets a sources list with the PDF link.
- No existing card wording changed. The same strings are in the Capacitor copies. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-12-15 — NOAH-AFNET 6 caveat and ANDEXXA footnote wording

- The NOAH-AFNET 6 caveats no longer say that a standalone major-bleeding percentage is not supported. Table 3 and the Results report major bleeding alone: 2.1% vs 1.0% per patient-year, adjusted hazard ratio 2.10 (95% CI 1.30–3.38), P=0.002. The abstract's safety composite of death or major bleeding (hazard ratio 1.31) is kept.
- The Learn graphic footnote for the ANDEXXA sources now says "U.S. market withdrawal of Andexxa (U.S. sales ended Dec 22, 2025)" instead of "effective Dec 22, 2025", because Dec 22 is the date U.S. sales ended and the license was revoked effective Dec 23, 2025.
- No other wording changed. The Capacitor copies match. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-12-15 — ANNEXA-4 withdrawal dates

- The ANNEXA-4 card's background, safety and caveats now give both U.S. dates: sales ended Dec 22, 2025, and FDA revoked the Andexxa biologics license effective Dec 23, 2025, at AstraZeneca's request, citing commercial reasons. The unsourced "United Kingdom/European Union/Japan statements" wording is replaced by the EU status: Ondexxya's conditional authorisation was renewed by European Commission Implementing Decision C(2026) 2218 of Mar 26, 2026. The card's sources list gains the FDA Safety Communication of 12/18/2025 and that Commission decision; the Federal Register notice (91 FR 79711, Doc. 2026-24603) was already listed.
- No other field changed: not the Deeper detail, its source notes, or any other card. The Capacitor copy matches. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-12-15 — Deeper detail for seven more trial cards (batch 6)

- API-CAT, SELECT-D, ARTESiA, NOAH-AFNET 6, ELAN, EPIDAURUS and OPTION now have the collapsible Deeper detail section in the Trial snapshot (baseline, other outcomes, subgroups, NNT only where the paper allows one, trial dosing vs the U.S. label where one applies, conduct, funding, limitations). Each number is tied to a section, table or figure source note from a free full-text PDF (publisher's version from a university repository for API-CAT, SELECT-D, NOAH-AFNET 6 and OPTION; the open-access Nature Medicine article for EPIDAURUS; the author accepted version for ARTESiA and ELAN), or the U.S. label (ELIQUIS v39, XARELTO v65, FRAGMIN v29, SAVAYSA v28). Supplements were not available, so no number comes from one. The details live in `js/data/trial-details.js`; the seven ids are added to the detail list in `trials.js`, and each card gets a sources list with the PDF link and the labels used.
- No existing card wording changed. The same strings are in the Capacitor copies. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-12-15 — Deeper detail for seven more trial cards

- ARCADIA, CRISTAL, ANNEXA-4, ATTRACT, HOME-PE, ATIS-NVAF and AMULET IDE now have the collapsible Deeper detail section in the Trial snapshot (baseline, other outcomes, subgroups, NNT only where the paper allows one, trial dosing vs the U.S. label where one applies, conduct, funding, limitations). Each number is tied to a section, table or figure source note from the free full text in PubMed Central, or the U.S. label (ELIQUIS v39, XARELTO v65, LOVENOX v33; ANDEXXA v7, effective 2025-05-23, which predates the U.S. license revocation effective Dec 23, 2025). The details live in `js/data/trial-details.js`; the seven ids are added to the detail list in `trials.js`, and each card gets a sources list with the PMC link and the labels used.
- No existing card wording changed. The same strings are in the Capacitor copies. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-12-15 — HALO-SCE

- HALO-SCE: added LAAO card (rivaroxaban 10 mg daily vs antiplatelet therapy after successful left atrial appendage occlusion; primary outcome new silent cerebral embolic lesions on MRI), abstract, design-paper abstract and registry sourced. Wang K, et al. Eur Heart J. Published online August 31, 2026. doi:10.1093/eurheartj/ehag734. PMID 42670954. NCT05671276. Year 2026, status Recent, indication LAAO. The card sits after ASAP-TOO.
- Numbers are the ones in the PubMed and Eur Heart J abstracts: 164 randomized; new lesions 10/82 (12.2%) vs 26/82 (31.7%), P = 0.005; 365-day MMSE and MoCA differences; composite clinical outcome 2.4% vs 11.0%, P = 0.057. The abstract does not name the antiplatelet regimen, report bleeding on its own, or describe blinding. The registry record was last updated in January 2023, so it is cited only for design details. Guidelines is empty: no guideline citing the trial was verified.
- The card is a summary card with no Deeper detail record. It is not yet in the LAAO pathway or the LAAO framework.
- The same strings are in the Capacitor copy. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-12-14 — Deeper detail for seven more trial cards

- BRIDGE, PAUSE, PERIOP2, TIMING, AXADIA-AFNET 8, CANVAS and ALONE-AF now have the collapsible Deeper detail section in the Trial snapshot (baseline, other outcomes, subgroups, NNT where the paper allows one, trial dosing vs the current U.S. label, TTR where reported, conduct, funding, limitations). Each number is tied to a section, table or figure source note from the free full text in PubMed Central (with the BMJ, Circulation or AXADIA supplement where open access), or the current U.S. label (ELIQUIS v39, XARELTO v65, PRADAXA v48, FRAGMIN v29). The details live in `js/data/trial-details.js`; the seven ids are added to the detail list in `trials.js`, and each card gets a sources list with the PMC link and the labels used.
- No existing card wording changed. The same strings are in the Capacitor copies. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-12-14 — RE-MEDY guideline entry removed

- RE-MEDY: removed the CHEST 2021 guideline entry. The guideline names the shared RE-MEDY and RE-SONATE paper only as reference 201 (p e608); its text and Table 17 (pp e584–e585) use only the RE-SONATE comparison. RE-SONATE keeps its CHEST entry. No other card text changed. The name RE-MEDY also appears in reference 178 (p e607), a pooled thrombophilia analysis cited in the antiphospholipid Table 12 footnote (p e577).

## 2026-12-08 — Batch-3 Deeper detail uses the same file

- AVERROES, EINSTEIN-CHOICE, RE-MEDY, RE-SONATE, ADVANCE-3, MAGELLAN and MARINER now live in `js/data/trial-details.js` with the other Deeper detail cards. A-CLOSE stays a card without that block. Wording is unchanged, including the RE-MEDY and MARINER corrections. The Capacitor copy matches.
- Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-12-08 — Deeper detail loads from its own file

- The Deeper detail block and its source notes for the 11 cards that have them (RE-LY, ROCKET AF, ARISTOTLE, ENGAGE AF-TIMI 48, AUGUSTUS, RE-COVER, EINSTEIN-DVT, EINSTEIN-PE, AMPLIFY, Hokusai-VTE, AMPLIFY-EXT) now live in `js/data/trial-details.js`, keyed by trial id. `trials.js` keeps the card fields the timeline, search, Learn, and CACP features read. Opening the Trial snapshot for one of those cards loads the file and shows "Loading deeper detail…" in the Deeper detail section until it arrives. More details starts the same load. If the load fails, the rest of the card stays up and Retry tries again.
- The journal-club Limitations paragraph and the Deeper detail Limitations bullets are different sentences. Each is stored once and shown once. A bullet that repeats the journal Limitations sentence is not shown a second time. No card wording changed.
- `scripts/verify-detail.js` reads the new file. The verify workflow runs the existing verify scripts on push and pull_request. The Capacitor copy matches, so the file is in the offline app.
- Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-12-07 — A-CLOSE

- A-CLOSE: added antiplatelet card (clopidogrel monotherapy vs extended DAPT, high-ischemic-risk patients 12 months after DES), abstract and registry sourced.

## 2026-12-07 — Deeper detail for seven more DOAC trial cards

- AVERROES, EINSTEIN-CHOICE, RE-MEDY, RE-SONATE, ADVANCE-3, MAGELLAN and MARINER now have the collapsible Deeper detail section in the Trial snapshot (baseline, other outcomes, subgroups, NNT, trial dosing vs the current U.S. label, TTR where reported, conduct, funding, limitations), with each number tied to a page, table or figure source note from the full paper, its NEJM supplement or the current U.S. label (ELIQUIS v39, XARELTO v65, PRADAXA v48).
- Existing-card wording corrected from the full paper: RE-MEDY primary result, limitations and journal-club notes give the prespecified noninferiority margin (hazard ratio 2.85, which the authors call large) that the abstract does not print. MARINER intervention and design notes give the 7.5 mg once-daily dose for creatinine clearance 30 to below 50 mL/min from the paper's Methods (p.1120) instead of citing the registry.
- MARINER journal club now treats the prespecified secondary symptomatic nonfatal VTE result as exploratory, with unadjusted confidence intervals, so it does not establish benefit. The practice takeaway names both the 10 mg and 7.5 mg once-daily regimens (18.3% of patients).
- The same strings are in the Capacitor copies. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-12-05 — KN060

- KN060: added phase 2 factor XI card (TKR), abstract and registry sourced.

## 2026-12-05 — CACP explanation letters follow the shuffled choices

- Study practice and missed-item review rewrite Choice, Option, and Answer letters, parenthetical letters, and "A is incorrect" to the letter shown on that choice after the display shuffle. Keyed answers and clinical wording stay the same. The Capacitor copy matches.

## 2026-11-30 — OCEANIC-STROKE label rate units and bleeding wording

- OCEANIC-STROKE: added per-100-person-years units to SUNHARBO label bleeding rates and softened 'higher' to match the label; no numbers changed.

## 2026-11-28 — Deeper detail for six VTE DOAC trials and three corrections on two cards

- RE-COVER, EINSTEIN-DVT (with the Continued Treatment Study), EINSTEIN-PE, AMPLIFY, Hokusai-VTE and AMPLIFY-EXT now have the collapsible Deeper detail section in the Trial snapshot (baseline, other outcomes, subgroups, NNT, trial dosing vs the current U.S. label, TTR where reported, conduct, funding, limitations), with each number tied to a page, table or figure source note from the full paper, its NEJM supplement or the current U.S. label (PRADAXA v48, XARELTO v65, ELIQUIS v39, SAVAYSA v28).
- Existing-card wording corrected from the same sources: AMPLIFY-EXT primary result now states the prespecified primary outcome (recurrent VTE or death from any cause, 3.8% and 4.2% vs 11.6%; P<0.001 for both is in Results, pp.703–704, not in Table 2) before recurrent VTE or VTE-related death (1.7% and 1.7% vs 8.8%), and strengths now say major bleeding was uncommon in all groups (0.2% and 0.1% vs 0.5% with placebo; 7 events in total). Hokusai-VTE design notes say weight 60 kg or less for the 30 mg dose, as in the paper's Methods and the SAVAYSA label.
- The same strings are in the Capacitor copies. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-28 — Trial snapshot Deeper detail pilot and five-card corrections

- ARISTOTLE, RE-LY, ROCKET AF, ENGAGE AF-TIMI 48 and AUGUSTUS now have a collapsible Deeper detail section in the Trial snapshot (baseline, other outcomes, subgroups, NNT, trial dosing vs the current U.S. label, TTR, conduct, funding, limitations), with each number tied to a page or table source note. scripts/verify-detail.js was added, and "sourceNotes" was added to TRIAL_ATTRIBUTED in scripts/verify-integrity.js.
- Existing-card wording was also corrected from the same papers and labels, after an AC Lit Inspector FIX: AUGUSTUS intervention, safety and journal club now use the full paper (doses and absolute ischemic rates). RE-LY keeps the 2009 primary rates and adds the current U.S. label Table 11 figures once, in 110 mg / 150 mg / warfarin order (DailyMed setid ba74e3cd-b06f-4145-b284-5fd6b84ff3c9, v48, §14.1). ROCKET AF limitations no longer say the per-protocol primary "drew scrutiny" and now cite the intention-to-treat P=0.12 and the paper's TTR comparison (55% vs 64 to 68%). ARISTOTLE caveats replace the unsourced under-dosing line with the trial's 2.5 mg use (428 patients, 4.7%). ENGAGE caveats add the SAVAYSA boxed warning on reduced efficacy in NVAF with CrCl above 95 mL/min.
- The same strings are in the Capacitor copies. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-25 — OCEANIC-STROKE safety cites the SUNHARBO label

- OCEANIC-STROKE safety keeps ISTH major bleeding 1.9% vs 1.7% and now says no significant overall increase, then adds the U.S. SUNHARBO label figures for 90-day ISTH major bleeding, age older than 75, high-risk TIA, and GI bleeding (DailyMed setid f48aee87-69a8-45a6-afa5-0917807efb70, effective 2026-11-09, NDA221291), while strengths and the answered bleeding question now say there was no significant overall increase and the question points to the label figures in Safety. The same strings are in the Capacitor copy. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-25 — EPCAT II open question

- The EPCAT II open question now notes that the PEPPER abstract does not state when prophylaxis started relative to surgery or whether there was a lead-in. addressedBy stays EPCAT III. The same sentence is in the Capacitor copy. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-17 — ASAP-TOO wording

- The exploratory disabling or fatal stroke sentence now names the arms and says the difference was nominal. The limitations line keeps the enrollment, withdrawal, and follow-up figures and attributes the early-bleeding conclusion to the abstract. The takeaway says the abstract also reports increased early bleeding. No figure changed.
- The same strings are in the Capacitor copy. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-17 — ASAP-TOO trial card

- New card: ASAP-TOO (Reddy VY, et al. J Am Coll Cardiol. Published online October 31, 2026. doi:10.1016/j.jacc.2026.10.007. PMID 43018511). Watchman left atrial appendage closure versus single antiplatelet therapy or no therapy in AF considered unsuitable for OAC, with a CHA₂DS₂-VASc score of 2 or more. Year 2026, status Recent, indication LAAO. The card sits with the other LAAO cards.
- Numbers are the ones in the PubMed abstract (PMID 43018511). 481 of a planned 888 were randomized (320 closure, 161 control) after enrollment stopped early for slow accrual. The primary safety endpoint was 1.0% of implant-attempted patients and met the prespecified performance goal. Ischemic stroke or systemic embolism at up to 5 years was 7.8% versus 11.4% (HR 0.73; 95% CI 0.35–1.52; P = 0.39), from 31 of 101 planned events. Major bleeding was 22.1% versus 15.7% (HR 1.64; 95% CI 0.96–2.81; P = 0.067), concentrated in the first 3 months. Withdrawal was 7.8% with closure and 24.2% with control treatment. The trial was sponsored by Boston Scientific.
- The abstract reports the effectiveness hazard ratio and P value and calls the trial underpowered. It does not say the effectiveness endpoint could not be formally tested, and it does not say the trial was open-label. Those phrases are not on the card. Guidelines is empty. No guideline that cites the trial was verified, so the Guidelines heading stays hidden.
- The LAAO playlist and the LAAO-versus-OAC framework link the card. Both open questions are on the left atrial appendage occlusion theme of the Open questions index. That index is maintained by hand. The off-repo generator is not in this repository, so a regeneration would drop the entries unless the bundle is updated separately. The question wording is read from the trial card.
- The same strings are in the Capacitor copies. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-13 — EPCAT III and PEPPER wording fixes

- The PEPPER and EPCAT III open questions no longer name each other as taking up the question. Unused CRISTAL and PEPPER keys are off the Open questions later-trial map; EPCAT III stays, for the EPCAT II open question.
- PEPPER caveats, limitations, and journal club no longer say the pairwise 6-month risks were the figures used for noninferiority. They now say the abstract does not say how those risks were estimated, and the journal club gives the confidence intervals next to the 0.69-point margin.
- The EPCAT III takeaway now uses the abstract’s “bleeding events” wording, with major or CRNM bleeding still shown in parentheses. Both limitations fields drop the process note that only the PubMed abstract was read.
- Numbers are unchanged. The same strings are in the Capacitor copies. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-13 — EPCAT III and PEPPER trial cards

- New cards for EPCAT III (Shivakumar S, et al. N Engl J Med. 2026;395(19):1885-1895; doi:10.1056/NEJMoa2603649; PMID 42437501) and PEPPER (Pellegrini VD Jr, et al. N Engl J Med. 2026;395(19):1896-1910; doi:10.1056/NEJMoa2602435; PMID 43013818). Both are 2026, status Recent, indication VTE, placed after CRISTAL. Guidelines lists are empty; no guideline citing either trial was verified. Numbers are from the PubMed abstracts. The NEJM full text was not accessible.
- EPCAT III found aspirin alone not inferior to rivaroxaban for 5 days followed by aspirin for symptomatic proximal DVT or PE within 90 days (0.48% vs 0.45%). PEPPER found aspirin was not noninferior to rivaroxaban or warfarin for death or symptomatic VTE through 6 months, and that warfarin and rivaroxaban were not noninferior to aspirin for safety. The PEPPER card does not state start timing or a lead-in; those details are not in the abstract.
- The EPCAT II open question and the CRISTAL and EPCAT II journal clubs now name both trials. The VTE prophylaxis pathway adds both cards. The Open questions index lists each card’s open question and adds EPCAT III and PEPPER to the later-trial map.
- The same strings are in the Capacitor copies. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-12 — PEPPER added to the EPCAT II open question

- The EPCAT II open question no longer says the question of aspirin from surgery onward “stays open.” It now includes PEPPER (Pellegrini et al., N Engl J Med 2026; doi:10.1056/NEJMoa2602435): patients undergoing elective hip or knee arthroplasty were randomized to aspirin 81 mg twice daily, warfarin (target INR 2.0), or rivaroxaban 10 mg daily for 30 days. The abstract concludes that aspirin prophylaxis was not noninferior to rivaroxaban or warfarin with respect to death or symptomatic VTE, and that warfarin and rivaroxaban were not noninferior to aspirin for safety.
- The CRISTAL journal club has a matching PEPPER line. The VTE prophylaxis pathway now names PEPPER as later evidence beside EPCAT II and CRISTAL. There is no PEPPER card; only the PubMed abstract was read.
- The same strings are in the Capacitor copies. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-11 — Phone-width layout

- Viewports 640px and narrower reflow the same library in place: 16px sheet text, controls at least 44px tall, full-width sheets, and data tables stacked so the page does not scroll sideways. The timeline pans inside its board. The full-screen control on Teach, Learn, treatment pathways, and CACP exam prep still fills the viewport. At 641px and wider the layout is unchanged.
- The same layout is in the Capacitor copy. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-10 — CACP practice bank raised to case-based difficulty

- All 219 unofficial practice items were rewritten in place. Ids, domains, handbook objective ids, and related links are unchanged, so the 160-question quotas (I 40, II 56, III 16, IV 40, V 8) and objective coverage still hold.
- The previous bank was mostly recall. 146 of 219 answers sat on choice B, and the keyed choice was uniquely the longest in 207 items. The new items are short cases (kidney function, interactions, INR trend, procedure timing, bleeding, or a clinic failure) with parallel choices. Keyed letters are balanced (A 56, B 55, C 54, D 54). Display order still shuffles. A second pass evened choice length: the keyed choice is uniquely the longest in 42 of 219 items (19 percent), the mean gap versus the next-longest choice is about -5 characters, and no keyed choice is more than 25 characters longer than the next choice. Which answer is correct did not change.
- Each explanation states why the keyed choice is right and why the other three are wrong, and names a label, guideline, or trial already used on this site. Wording stays DOAC. No dosing order is issued.
- A clinician review of every item, with the old and new keyed text, the source, and confidence notes, is in `docs/cacp-difficulty-review-2026-11-10.md`.
- Items that name a fact a 2026 label or guideline was not re-opened for are listed in that review. They were not filled in with a guessed number.
- Clinical and literature review fixes were applied after that pass: 23 items, 33 exact wording pairs, no answer-key changes. Keyed-choice length was recomputed afterward: uniquely longest in 43 of 219 items, mean gap about -5 characters, and no keyed choice more than 25 characters longer than the next choice.
- The same bank is in the Capacitor copy. Educational only. AC Forum does not endorse this material. These are not real exam questions. reviewedBy unchanged.

## 2026-11-10 — Full screen for Teach and CACP

- Teach pages, the Learn path, treatment pathways, and CACP exam prep share one full-screen control in the window header. Study practice and the full practice exam use that same CACP window. The control expands the window to the viewport and toggles back. It is a button with a visible label, an aria-label, and keyboard support. Esc leaves full screen first. A second Esc closes the window, which is the same close the window already used.
- The layout is a CSS full-viewport mode. Where the browser allows it, the Fullscreen API is requested as well. If that API is missing or refuses the request, including on iOS Safari, the viewport mode stays.
- In full screen, prose stays within a readable line length. Charts and tables in the Teach windows use the extra width, and the header and footer stay on screen. The exam clock, answers, bookmarks, and progress are left as they are. Print hides the control, leaves full screen, and keeps the existing print layout.
- Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-10 — OCEANIC-STROKE notes the FDA approval of asundexian

- OCEANIC-STROKE caveats now say the FDA approved asundexian (Sunharbo) 50 mg with antiplatelet therapy on Nov 9, 2026, for adults after a recent mild-to-moderate non-cardioembolic ischemic stroke (NIHSS ≤15) or high-risk TIA, and that it is not approved for AF. The card names the FDA press release. No DailyMed label is posted yet, so the card does not add label wording or bleeding-subgroup wording.
- The limitations line now says the FDA approval (Nov 9, 2026) covers stroke-risk reduction after a recent non-cardioembolic ischemic stroke or high-risk TIA, not AF.
- CACP item iv-44 asks about milvexian and other FXI-pathway agents that are not yet approved. The choices and the explanation are unchanged.
- The safety line is unchanged. The same strings are in the Capacitor copies. The card does not use a regulatoryNote field.
- Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-09 — COMPASS, GALILEO, and LIBREXIA ACS Learn and takeaway text match the cards

- COMPASS Learn visuals quote the figures already on the card. The VOYAGER hook says COMPASS prints 4.1% vs 5.4%. The COMPASS table prints 4.1% vs 5.4% (HR 0.76; 95% CI 0.66–0.86) and major bleeding 3.1% vs 1.9% (HR 1.70; 95% CI 1.40–2.05). The table caption is "What each card prints." The trial still reads as stopped early for superiority.
- The GALILEO Learn visual quotes death or a first thromboembolic event at 9.8 versus 7.2 per 100 person-years (HR 1.35; 95% CI 1.01–1.81; P 0.04). The hook says the trial stopped early because of safety concerns. Primary safety bleeding stays 4.3 vs 2.8 per 100 person-years (HR 1.50; 95% CI 0.95–2.37; P=0.08), the card’s non-significant reading.
- The LIBREXIA ACS practice takeaway uses the card’s BARC type 3c or 5 wording (intracranial, vision-threatening intraocular, or fatal). The rate stays 0.3% in both arms.
- The same wording is in the site files and the Capacitor copies. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-07 — CACP practice bank fills a 160-question sitting

- 79 reviewed unofficial practice items are appended (I 21, II 25, III 6, IV 21, V 6). v-25 was held (handbook objective 82): the handbook names patient agreements, and that draft’s policy claims were not added. The bank is 219 questions (I 48, II 68, III 30, IV 48, V 25).
- Editorial and clinical wording patches are applied on existing items. `correctId` and choice ids are unchanged. Each original item now carries handbook `objectiveIds`. New items already include them.
- A full practice exam now draws 160 items from the live bank and the quotas. The start screen and the exam header read that count from the bank. They do not keep the earlier shortfall number.
- Answer choices still shuffle on screen in study practice and in the full exam. Scoring still compares `choice.id` with `correctId`.
- Educational only. AC Forum does not endorse this material. These are not real exam questions. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-07 — Unofficial CACP full practice exam

- CACP prep opens on a start screen. Study practice keeps the current flow: domain filters, one item at a time, shuffle on, explanation after submit or reveal, and Missed only. Full practice exam builds a new random sitting each time.
- Quotas live in `js/data/cacp.js` (`meta.exam`): I 40, II 56, III 16, IV 40, V 8 (160). The draw takes items without replacement inside each domain. A short domain contributes every item once and does not repeat items or borrow from another domain. The start screen and the exam header show the real sitting size. With the current bank that sitting is under 160, and Domains I, II, and IV are short. A later item pack can fill the quotas without a change to the draw.
- When an item has `objectiveIds`, the domain draw prefers items that cover objectives not yet covered, then fills the rest at random. Absent `objectiveIds` are ignored.
- The sitting is shuffled across domains. Answer choices still shuffle for display, and scoring still uses `choice.id` against `correctId`. Explanations, teaching points, and correctness stay hidden until submit or until the clock ends. The 2 hour 30 minute clock starts when the learner confirms they are ready. They can move back, change an answer, bookmark an item, and submit early. At zero the recorded answers are submitted.
- Results show the practice score for the sitting (correct / answered, and correct out of every item in the sitting), a per-domain table, and the handbook reference: 150 scored of 160, 10 unidentified pilots, 80% of scored items. The screen does not assign a certification result. Missed items, including unanswered ones, can be reviewed with explanations. Missed only still restudies them.
- The disclaimer and handbook note cite the 2026 AC Forum CACP Candidate Handbook and state that AC Forum does not endorse this or any preparatory materials. These are not real exam questions. The home-page abbreviation for CACP is Certified Antithrombotic Care Provider.
- Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-05 — Guideline note corrections

- Twenty-three guideline notes now name the checked section, recommendation, page, or teaching line. Trial results are unchanged. The home-page abbreviation list adds EtD (evidence-to-decision) for the MARINER note.
- Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-03 — ATIS-NVAF trial card

- New card: ATIS-NVAF (Okazaki S, et al. JAMA Neurol. 2025). Japanese patients with ischemic stroke or TIA, nonvalvular atrial fibrillation, and atherosclerotic disease. An oral anticoagulant plus one antiplatelet did not significantly reduce the 2-year composite of ischemic cardiovascular events or major bleeding versus the anticoagulant alone (17.8% vs 19.6%; HR 0.91; 95% CI 0.53–1.55). Major or clinically relevant nonmajor bleeding was higher with combination therapy (19.5% vs 8.6%; HR 2.42). All-cause death is with the efficacy results. The trial stopped early for futility.
- Year 2025, status Recent, indication AF. The card sits after EPIC-CAD (2024) and before ADAPT AF-DES (2026), with the other monotherapy-versus-combination cards.
- Guidelines is empty. No guideline that cites the trial is verified, so the Guidelines heading stays hidden.
- Not on a playlist. There is no stroke playlist, and the AF + PCI playlist is a PCI population.
- Both open questions are on the stroke theme of the Open questions index, in `js/data/open-questions.js` and the Capacitor copy. That index is maintained by hand. The off-repo generator is not in this repository, so a regeneration would drop the entries unless the bundle is updated separately. The question wording is read from the trial card.
- Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-03 — Guideline citations on trial cards

- A guideline stays on a trial card only when that document cites the trial. Seventy-three entries come off the cards: they predate the trial, do not cite it, or name no guideline. Ninety-nine entries remain. Each note opens with the section, recommendation, table or page, and reference where the guideline uses the trial.
- Cards with an empty guideline list still hide the Guidelines heading.
- The home-page abbreviation list adds the societies and grading terms used in those notes. ST-elevation myocardial infarction and the CHEST 1B grade are written out in the notes that use them.
- A check reports an error when a guideline year is earlier than the card’s trial year.
- Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-03 — Wording follow-up, no new figures

- ACASA-TAVI spells computed tomography in the primary result. No other CT abbreviation is on that card.
- POPular TAVI no longer lists a cohort B pointer as an open question. The pointer stays in the background and in the takeaway. It is removed from the citation, the intervention, the comparator, and the other repeated fields. The limitations line about a DOAC-versus-vitamin-K-antagonist split is removed from cohort A. The cohort B card already says the abstract does not split those results.
- AUGUSTUS, OPTION, RIVER, and CLOSURE-AF journal-club lines read as sentences. OCEANIC-AF’s takeaway says the trial was stopped early, and that stroke or systemic embolism was higher with asundexian. The figures are unchanged.
- Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-03 — Clinical figures from the literature check

- GALILEO stays 2019. The takeaway no longer calls the bleeding increase significant. The primary result now has the death or thromboembolism figures (9.8 vs 7.2 per 100 person-years; HR 1.35; 95% CI 1.01–1.81). Doses are the ones given in the trial. Citation: Dangas GD, et al. N Engl J Med. 2020;382(2):120-129.
- CRISTAL says the 1.97% difference is the paper’s hospital-level estimate, and adds 187 of 5,416 vs 69 of 3,787. Major bleeding is 17 of 5,401 (0.31%) vs 15 of 3,779 (0.40%), and deaths are 4 of 5,675 vs 2 of 4,036. The line that the abstract gives no bleeding rate is gone.
- RE-COVER says the 0.4 percentage-point risk difference comes from Kaplan–Meier estimates adjusted for presentation and active cancer. Population: 2,564 randomized; 2,539 who received study drug were analyzed (1,274 vs 1,265).
- ACASA-TAVI keeps RR 0.55 (95% CI 0.37–0.82). The takeaway no longer says halved. The intervention is factor Xa inhibitor DOAC monotherapy, and the comparator is aspirin. Safety figures are the co-primary composite. Citation: Dodgson CS, et al. JAMA. Published online August 30, 2026. doi:10.1001/jama.2026.17036.
- COMPASS now carries the abstract figures (4.1% vs 5.4%; major bleeding 3.1% vs 1.9%). The unsupported net-clinical-benefit line is removed. WAVE is unchanged.
- ASTER/MAGNOLIA journal club uses BARC type 3c or 5 (intracranial, vision-threatening intraocular, or fatal) and does not open with a label. AZALEA–TIMI 71, OCEANIC-AF, and LIBREXIA ACS now have the counts and intervals from those abstracts. OCEANIC-AF’s takeaway no longer says Landmark. LIBREXIA ACS no longer says “Stopped for futility Nov 2025.”
- ENTRUST-AF PCI: 147 of the 746 edoxaban patients who received at least one dose started at 30 mg.
- CANVAS: 638 (95%) is the group that received at least one dose (330 and 308), and 353 (55%) of that group were women. It is not a count of people who finished follow-up.
- TIMING and WARFASA are unchanged.
- Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-03 — Non-clinical trial-card consistency

- ATLANTIS is year 2022, matching its year label and citation, so the timeline marker sits in 2022. Its status is Recent.
- GALILEO stays 2019. The site dates a trial by online publication, and GALILEO was online on 16 November 2019. Its citation text is unchanged here.
- Recent now includes INVICTUS (2022), FRAIL-AF (2024), ANNEXA-I (2024), RENOVE (2025), and API-CAT (2025), matching the other cards from those years. What's new still lists recent cards, and non-pending cards from 2025 onward.
- RE-COVER states that 2,564 patients were randomized and that the 2,539 who received study drug were analyzed (1,274 vs 1,265). CANVAS states that 638 (95%) received at least one dose, and that 353 women (55%) are in that group. ENTRUST-AF PCI states that 147 of the 746 edoxaban patients who received at least one dose started at 30 mg.
- POPular TAVI keeps cohort A. Cohort B stays on the POPular TAVI OAC card, and the cohort A card points there. This reverses the 2026-10-26 snapshot that put both cohorts on the POPular TAVI card. Cohort A figures are unchanged. Cohort B figures on the OAC card are unchanged.
- RE-DUAL PCI puts the bleeding primary in the primary result, using the figures that were in the safety field, and puts the efficacy composite in the safety field. The figures were not recalculated.
- Journal-club lines that opened with a label and a colon now read as sentences. The home-page abbreviation list adds CHA₂DS₂-VASc, CHADS2, HAS-BLED, NIHSS, NYHA, PESI, ISTH, TIMI, and CYP3A4. Cards use CHA₂DS₂-VASc, the form already on the main page. IU is written as international units. DOAC-naive, 1,884, and elevated troponin replace the variant spellings. Open-question labels match the card acronyms. PERIOP2 lists dalteparin before placebo. EPCAT II says the 0.06 percentage-point difference is in favor of aspirin.
- Citations name a first author for ACASA-TAVI (Dodgson), PRESTIGE-AF (Veltkamp), OPTIMA-AF (Sotomi), and HI-PRO (Piazza), taken from each card's own DOI on Crossref. ACASA-TAVI's source link is the doi.org URL for 10.1001/jama.2026.17036.
- Nine non-pending cards still have no Questions section. None were added: EPIC-CAD, ADAPT AF-DES, OAC-ALONE, PAUSE, MEDENOX, RENAL-AF, AXADIA-AFNET 8, ENRICH-AF, and ASTER / MAGNOLIA.
- Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-02 — CRISTAL, MAGELLAN, and PACIFIC-AF join existing playlists

- VTE prophylaxis (medical and surgical) now includes MAGELLAN (2013) and CRISTAL (2022). The order stays by year: MEDENOX, MAGELLAN, MARINER, EPCAT II, CRISTAL.
- What's next (FXI / pending) now includes PACIFIC-AF (2022), after PACIFIC-STROKE and before OCEANIC-AF. The rest of that playlist is unchanged.
- APACHE-AF is not on a playlist. The site has no stroke or intracerebral-hemorrhage playlist. No new playlist was added.
- No trial card text or numbers changed. Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-11-01 — Four trial cards: CRISTAL, MAGELLAN, PACIFIC-AF, and APACHE-AF

- New cards from the published abstracts only: CRISTAL (JAMA 2022), MAGELLAN (NEJM 2013), PACIFIC-AF (Lancet 2022), and APACHE-AF (Lancet Neurology 2021). Counts, intervals, and results are the figures in the cleared abstract-level cells.
- CRISTAL is on the VTE lane and is Recent. MAGELLAN is on the VTE lane and is Published. PACIFIC-AF is on the factor XI pipeline lane and is Recent. APACHE-AF is on the AF lane and is Published.
- CRISTAL uses id `cristal`, so the existing EPCAT II open question that names CRISTAL now links to the card.
- Open questions: MAGELLAN points at MARINER, PACIFIC-AF at OCEANIC-AF, and APACHE-AF at PRESTIGE-AF. CRISTAL’s own open question names no later trial. None of the four has a guideline note, so the Guidelines heading stays hidden.
- The Open questions index is generated by an off-repo bundle (`build-data.js`). That generator is not in this repository. The four new questions, and the CRISTAL, MARINER, and OCEANIC-AF link targets, were added by hand to `js/data/open-questions.js` and its Capacitor mirror. A regeneration from that bundle would drop them unless the bundle is updated separately. The question wording itself is read from the trial cards, not copied into the index.
- PREPIC, PEERLESS, and EAFT were not added.
- Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-10-31 — Drug-target marks on the clotting cascade

- Learn lesson 1 still opens the classic Y from Show cascade. Hide and Skip are unchanged. A new button, Show where drugs act, draws marks on that same map. Hide drug targets clears the marks and returns the classic map. The nine AF DOAC evidence charts are unchanged.
- Squares and dashed outlines mark factors II, VII, IX, and X for warfarin (a vitamin K antagonist). A diamond marks factor Xa for apixaban, rivaroxaban, and edoxaban. A circle marks thrombin (IIa) for dabigatran. Factor VIIIa and factor Va are not marked. Proteins C and S are not on this map, so they are not marked. No doses and no trial rates.
- Wording: those factor Xa inhibitors inhibit factor Xa, and dabigatran inhibits thrombin (factor IIa). The open strip line is “Marks show where these anticoagulants act.”
- Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-10-31 — Five trial cards: TRAPS, PERIOP2, TIMING, SoSTART, and WARFASA

- New cards from the published abstracts only: TRAPS (Blood 2018), PERIOP2 (BMJ 2021), TIMING (Circulation 2022), SoSTART (Lancet Neurology 2021), and WARFASA (NEJM 2012). Counts, intervals, and results are the abstract figures. The TIMING one-year follow-up is not used.
- TIMING is Recent, with the other 2022–2024 cards. TRAPS, PERIOP2, SoSTART, and WARFASA are Published.
- TRAPS is on the VTE lane. The site has no antiphospholipid syndrome indication, and the vascular lane is the coronary and peripheral-artery set. PERIOP2 is on the AF lane with BRIDGE and PAUSE. There is no perioperative indication. The population text names mechanical heart valves.
- Open questions: TIMING points at ELAN, SoSTART at PRESTIGE-AF, and WARFASA at EINSTEIN-CHOICE. Only TRAPS has a guideline note (EULAR 2019). Cards with no guideline note still omit the Guidelines heading.
- Literature check: SoSTART’s open question now says adequately powered trials of superiority for symptomatic major vascular events. WARFASA’s population no longer leads with 402, and its limitations name 205 and 197 patients with 28 and 43 recurrences. The journal-club line says WARFASA tested aspirin.
- The Open questions index is generated by an off-repo bundle (`build-data.js`). That generator is not in this repository. The five new questions were added by hand to `js/data/open-questions.js` and its Capacitor mirror. A regeneration from that bundle would drop them unless the bundle is updated separately. The question wording itself is read from the trial cards, not copied into the index.
- Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-10-31 — Trial-card lead-ins read as sentences

- Field text that opened with a second heading, such as “Major bleeding:” or “Stopped early:”, now reads as a sentence under the bold section name. Endpoint names, arm names, and cohort names stay in the sentence. Group, cohort, and early-versus-later labels use the same “In …” style where a card has more than one arm.
- A literature check then corrected 34 sentences: stray commas between a composite subject and its verb, and a few lines that named the wrong subject (OPTION endpoints, HOME-PE noninferiority, CLOT limits, CASSINI’s intervention-period analysis, RENAL-AF “so it was underpowered”, CLOSURE-AF’s closing comma, plus ENRICH-AF design and ALONE-AF age wording). Numbers were not changed.
- No count, rate, hazard ratio, confidence interval, P value, comparison direction, citation, or DOI was changed. `node scripts/check-trial-digits.js` compares every card string with `main` and reports digit mismatches.
- The same sentence framing is applied to TRAPS, PERIOP2, TIMING, SoSTART, and WARFASA after those cards arrived from main. Numbers on those cards are unchanged.
- Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-10-30 — Trial cards share one set of section names

- Trial snapshot, More details, the print one-pager, and Compare now use the same bold section names. Primary / key efficacy and Bleeding / safety are the names in every view. Print calls the design section Design, and lists Strengths and Limitations as two sections. Compare’s Key takeaway row shows the same sentence as the card.
- A Guidelines heading is omitted when that card has no guideline note. No guideline text was added.
- Important caveats no longer open with “Randomized: yes.” when the design text already says the trial was randomized. Those design lines now read as sentences, using only words already on the card. PAUSE still says it was not randomized.
- Card text that was missing a final period now ends with one. Counts, intervals, and results are unchanged.
- OAC-ALONE spells out International Society on Thrombosis and Haemostasis on the first use of ISTH.
- The timeline legend no longer says Tier badge.
- Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-10-28 — Cascade strip shows its hook once

- When Show cascade is open, “Learn the Y before the pills.” stays in the Optional · Physiology header. The same line inside the figure caption is hidden in that strip, so it is not repeated. The figure itself is unchanged for direct lookup. Show, Hide, and Skip behave as before. Skip still hides the strip for this visit on this device until Reset for next learner. Open teaching stays the main button. Visual n of N still counts the nine AF DOAC charts.
- A local check of lesson 1 still logs one error and two warnings that are already on the home page: the manifest asks for `/anticoag-timeline/icons/icon-192.png` (404 when the site is not served at that path), Chrome then warns that the manifest icon failed, and the apple-mobile-web-app-capable meta is deprecated. Those are left as they are.
- Educational only. Wording stays DOAC. reviewedBy unchanged.

## 2026-10-27 — Optional clotting cascade on Learn lesson 1

- Learn lesson 1 (AF and choosing anticoagulation) now offers an optional physiology strip. Show cascade opens a classic Y clotting map with mechanism labels only. Hide closes it. Skip hides the strip for this visit on this device. Reset for next learner brings it back. Open teaching stays the main button.
- The strip sits on Orient, after why this step, and again above the Evidence charts. On Evidence it starts collapsed when the map was already opened. Visual n of N still counts the nine AF DOAC charts. The cascade is its own mechanism pack.
- Educational only. Wording stays DOAC. reviewedBy unchanged. No drug targets, doses, or trial rates on this figure.

## 2026-10-26 — POPular TAVI snapshot shows both cohorts

- The POPular TAVI Trial snapshot now labels cohort A (no long-term oral-anticoagulation indication; Brouwer et al., doi:10.1056/NEJMoa2017815) and cohort B (already on oral anticoagulation; Nijenhuis et al., doi:10.1056/NEJMoa1915152). Cohort A bleeding and ischemic numbers stay. Cohort B headline results from that abstract are in the key takeaway, primary result, safety, and caveats. The rates are not pooled.
- Cohort letters follow registry NCT02247128. The dedicated POPular TAVI OAC card remains the cohort B paper. Educational only. Wording stays DOAC. reviewedBy unchanged. The literature-sweep stamp is unchanged.

## 2026-10-26 — Learn recall, then review on day 2, 7, and 30

- Each Learn lesson asks one line before the card, then two or three recall lines after practice, then a short why prompt. Feedback quotes the lesson line already on that step. The orient, evidence, practice, and wrap steps stay.
- A passed recall is stored for that calendar day. The lesson counts as mastered after passed recall on two different days. Reviews are due on day 2, day 7, and day 30 from the first recall.
- Review (n due) in the header opens what is due: Learn recall, and trial snapshots already revealed (practice again). Dates stay in this browser under a new key. Predict-then-reveal is unchanged.
- Educational only. Wording stays DOAC. reviewedBy unchanged. The literature-sweep stamp is unchanged.

## 2026-10-25 — Predict, then reveal, on Trial snapshot

- A Trial snapshot asks for a short prediction and a confidence mark (Low, Medium, or High) before the key takeaway and the primary result. Reveal shows the card as before, plus a short note that points at that takeaway. Just show me skips the prompt and still reveals the card.
- The prediction is saved in that browser only. A later visit opens the revealed card and offers Practice again. More details, compare, copy, print, and source stay in place. Print shows the key takeaway without the prediction prompt.
- No trial card text was changed. Educational only. reviewedBy unchanged. The literature-sweep stamp is unchanged.

## 2026-10-23 — Trial snapshot label; changelog leaves the site

- The trial popup kicker is Trial snapshot. More details is unchanged. Page descriptions in the HTML head use the same name.
- The Changelog menu item, the footer Changelog link, and the #/changelog page are removed. An old #/changelog address opens the home timeline.
- This file is the changelog. Future changes belong here, not in js/site-meta.js.

## 2026-10-23 — Edoxaban creatinine-clearance band on the AF pathway

- The AF stroke-prevention pathway, at the labeled DOAC choice, now shows U.S. SAVAYSA label Table 14.2 creatinine-clearance subgroups: higher ischemic stroke with edoxaban than warfarin when CrCl is above 95 mL/min. In the indicated population (CrCl ≤ 95 mL/min), stroke or systemic embolic event was 1.2% vs 1.8% per year (HR 0.68). ENGAGE AF-TIMI 48 was noninferior overall.
- Numbers are from DailyMed set id e77d3400-56ad-11e3-949a-0800200c9a66, label version 28, effective 10 July 2025 (Table 14.2 unchanged since version 26), sections 1.1, 5.1, and 14.1. The ENGAGE AF-TIMI 48 card is unchanged.
- The same graphic is added to the Learn AF DOAC lesson, and pathway nodes can now show a Learn graphic.
- Educational only, not prescribing. Wording stays DOAC. reviewedBy unchanged; no named reviewer. The literature-sweep stamp is unchanged.

## 2026-10-22 — Abbreviation key and plainer trial cards

- The home page now has a collapsed Abbreviations key. Short forms in that key stay short on the trial cards. Other short forms are written out. Trial names, units, score names, and society labels stay as they are.
- Card sentences are shorter and descriptive. Doses, rates, and results are unchanged and appear only as the trial gave them.
- Educational only, not prescribing. Wording stays DOAC. reviewedBy unchanged; no named reviewer. The literature-sweep stamp is unchanged.

## 2026-10-15 — Open questions for scout cards, and timeline wording

- The Open questions page now includes the Questions still open notes from the seven scout-wave trial cards, grouped into the existing themes. Two Taken-up-by bullets (WAVE and WARIS II) now state what the later trials found.
- The site header and search descriptions now describe anticoagulation trials from the earliest card on the timeline through the published year named in the header.
- Educational only, not prescribing. Wording stays DOAC.

## 2026-10-15 — Shareable links, cleaner printing and a data integrity check

- Opening a trial card or treatment pathway now puts it in the address bar (card, pathway or playlist), so a copied link opens straight to it. Existing links keep working.
- Printing an open card, pathway or handout from the browser hides the header, filters and close buttons and lets the dialog run across pages without clipping.
- Clinical data now lives in its own folder, separate from page layout code, with an automatic check for missing card fields, dead-end buttons, small touch targets and site wording rules.
- No clinical wording changed. Educational only, not prescribing. Wording stays DOAC. reviewedBy unchanged; no named reviewer. The literature-sweep stamp is unchanged.

## 2026-10-15 — New trial cards: PREPIC2 and EPCAT II; VTE prophylaxis playlist

- New trial card PREPIC2 (JAMA 2015): a retrievable vena cava filter added to anticoagulation in hospitalized patients with severe acute PE. Added to the PE reperfusion playlist and linked from the anticoagulation step of the intermediate-risk PE pathway.
- New trial card EPCAT II (NEJM 2018): aspirin versus rivaroxaban for extended prophylaxis after hip or knee arthroplasty, after a rivaroxaban lead-in. Its Questions still open section contrasts CRISTAL (JAMA 2022), which has no card on this site.
- New playlist VTE prophylaxis (medical and surgical): MEDENOX, MARINER and EPCAT II.
- Each new card carries What it answered and Questions still open sections. Doses appear only as the trial arms. Educational only, not prescribing.

## 2026-10-15 — New trial cards: ALONE-AF, OCEAN, CLOSURE-AF, WAVE and WARIS II

- New trial cards ALONE-AF (JAMA 2025) and OCEAN (NEJM 2026) on antithrombotic therapy after successful AF ablation, linked from the stroke-risk step of the AF stroke prevention pathway. ALONE-AF compared discontinuing oral anticoagulation with continuing a DOAC; OCEAN compared rivaroxaban with aspirin.
- New trial card CLOSURE-AF (NEJM 2026): left atrial appendage closure versus physician-directed best medical care in patients at high risk of stroke and bleeding. Added to the LAAO playlist after CHAMPION-AF and linked from the LAAO step of the AF stroke prevention pathway.
- New trial cards WAVE (NEJM 2007, peripheral arterial disease) and WARIS II (NEJM 2002, after myocardial infarction), which studied INR-targeted anticoagulation with or without antiplatelet therapy. Linked from the vascular phenotype step of the COMPASS vascular pathway.
- Each new card carries What it answered and Questions still open sections. Doses appear only as the trial arms. Educational only, not prescribing.

## 2026-10-15 — Trial cards no longer show rating labels

- Removed the editorial impact-rating chips from the timeline markers and trial cards, and the matching status labels, because they were not taken from any published grading system. Cards that carried those status labels now read Published; the status filter now offers Published, Recent and Pending.
- No trial result, number or citation changed. Educational only, not prescribing.

## 2026-10-15 — Educational voice: trial and guideline attribution

- Sentences that read as instructions on trial cards, treatment pathways, frameworks, a case, the DDI library, the CACP practice questions and the Learn path now say what the cited trial, guideline or label found or lists.
- Meaning is unchanged and no numbers were added. Doses appear only as a trial or label gave them.
- Educational only, not prescribing. Wording stays DOAC. reviewedBy unchanged; no named reviewer. The literature-sweep stamp is unchanged.

## 2026-10-15 — Clinical context: HOME-PE denominators, API-CAT and RENOVE, BRIDGE exclusions, factor XI, neuraxial intervals, apixaban regimens

- HOME-PE card now shows the thirty-day composite in both published denominators, per-protocol and intention-to-treat, beside the home-treated subgroup.
- API-CAT card adds a side-by-side reading with RENOVE. BRIDGE card lists the published exclusion criteria and the baseline stroke-risk score distribution.
- ASTER and MAGNOLIA card adds published factor XI results from AZALEA-TIMI 71, OCEANIC-AF, and LIBREXIA ACS, labeled as other trials.
- Peri-procedural pathway adds what PAUSE studied and excluded, and the neuraxial intervals the ASRA guideline lists. No interactive control and no kidney cutoffs.
- ARISTOTLE and AMPLIFY cards state the apixaban regimens each trial used, worded as trial protocol, not as a recommendation. Educational only.

## 2026-10-15 — Open questions in anticoagulation

- New teaching page, Open questions (Teaching tools menu, #/open-questions), gathers the Questions still open notes from the trial cards and groups them by theme.
- Each item links to its trial card and shows whether it is still open or was taken up by another trial, with a link to that trial's card where the site has one.
- Item wording is unchanged from the trial cards. Educational only, not prescribing. Wording stays DOAC. reviewedBy unchanged; no named reviewer. The literature-sweep stamp is unchanged.

## 2026-10-15 — Trial cards: What it answered and Questions still open

- Landmark AF trial cards (RE-LY, ARISTOTLE, ROCKET AF, ENGAGE AF-TIMI 48, AUGUSTUS, PIONEER AF-PCI, AFIRE, NAVIGATE ESUS) gain two short lists in the journal-club and print views: what the trial answered, and questions it left open.
- Further cards gain the same lists: VTE treatment (EINSTEIN-DVT, EINSTEIN-PE, AMPLIFY, RE-COVER, Hokusai-VTE), cancer-associated thrombosis (Hokusai VTE Cancer, SELECT-D, Caravaggio), device-detected AF (ARTESiA, NOAH-AFNET 6) and AF after PCI (RE-DUAL PCI, ENTRUST-AF PCI).
- The same lists reach cancer thromboprophylaxis (CASSINI, AVERT), left atrial appendage occlusion (PROTECT AF, PREVAIL, PRAGUE-17, LAAOS III, OPTION, CHAMPION-AF, AMULET IDE), older and frail adults with AF (ELDERCARE-AF, FRAIL-AF) and anticoagulation with or without an antiplatelet in stable coronary disease (AQUATIC).
- Coronary and peripheral artery disease (APPRAISE-2, ATLAS ACS 2, COMPASS, VOYAGER PAD), TAVI (GALILEO, ATLANTIS, ENVISAGE-TAVI AF, POPular TAVI) and valve disease (RIVER, INVICTUS, RE-ALIGN, PROACT Xa) cards gain the same lists.
- So do AF trials against antiplatelet therapy (AVERROES, ACTIVE-W), peri-procedural bridging (BRIDGE), reversal agents (RE-VERSE AD, ANNEXA-4, ANNEXA-I), extended and head-to-head VTE treatment (AMPLIFY-EXT, EINSTEIN-CHOICE, API-CAT, COBRRA), dual therapy after PCI (WOEST) and DOAC timing after stroke (ELAN).
- Also covered: BAFTA, CLOT, CATCH, PEITHO, RE-MEDY, RE-SONATE, MARINER, RE-SPECT ESUS, ARCADIA, OPTIMAS, CaVenT and ATTRACT.
- Also covered: ADVANCE-3, HOME-PE, COMMANDER HF, ADAM-VTE, ENSURE-AF, POPular TAVI OAC, PROACT, HI-PRO, OCEANIC-AF, AZALEA-TIMI 71, PACIFIC-STROKE and CANVAS.
- Also covered: NOTION-4, RENOVE, ACASA-TAVI, PRESTIGE-AF, SINGLE-AF, HI-PEITHO, OPTIMA-AF, EPIDAURUS, OCEANIC-STROKE and LIBREXIA ACS.
- Every bullet names its source: the primary paper or a later trial. Where a later trial took up an open question, the bullet names that trial.
- Doses appear only where a bullet describes how the trial used them, never as advice. Cards without these lists render exactly as before.
- Educational only, not prescribing. Wording stays DOAC. reviewedBy unchanged; no named reviewer. The literature-sweep stamp is unchanged.

## 2026-10-15 — AUGUSTUS and PIONEER AF-PCI: published bleeding and ischemic rates

- AUGUSTUS card now shows the published bleeding rates and hazard ratios for both factorial comparisons (apixaban versus VKA, aspirin versus placebo) and the death-or-hospitalization result. Where the abstract says only that ischemic events were similar, the card says so without inventing rates.
- PIONEER AF-PCI card now shows clinically significant bleeding for all three groups with hazard ratios, and the Kaplan–Meier rates for cardiovascular death, myocardial infarction, or stroke, labeled as powered for bleeding. The rivaroxaban regimens are shown as the trial tested them, worded as trial protocol, not as a recommendation.
- Both cards gain a population count and PubMed ID; takeaway, journal-club, and practice wording rewritten in an educational voice. Educational only, not prescribing. Wording stays DOAC. reviewedBy unchanged; no named reviewer.

## 2026-10-15 — NAVIGATE ESUS: published event counts and annualized rates

- NAVIGATE ESUS card now shows the published event counts, annualized rates, and hazard ratios for recurrent stroke or systemic embolism, recurrent ischemic stroke, and major bleeding, matching the RE-SPECT ESUS card. Annualized-rate wording only; the abstract prints no cumulative percentages.
- Population, design, citation pages, and PubMed ID added. The rivaroxaban and aspirin doses stay in the intervention, comparator, and design cells, worded as what the trial tested, not as a recommendation.
- Takeaway, journal-club, and practice wording rewritten in an educational voice. Educational only, not prescribing. Wording stays DOAC. reviewedBy unchanged; no named reviewer.

## 2026-10-15 — AF on dialysis: AXADIA-AFNET 8 and RENAL-AF cards, framework, and case

- New trial card AXADIA-AFNET 8 (Reinecke, Circulation 2023): apixaban versus phenprocoumon in AF on chronic hemodialysis. The primary safety composite is labeled as including death from any cause, not a bleeding-only endpoint. The card states the trial was underpowered and that noninferiority was not shown.
- New trial card RENAL-AF (Pokorney, Circulation 2022): apixaban versus warfarin in AF on hemodialysis, stopped early for enrollment challenges with about a fifth of its planned enrollment. One-year Kaplan–Meier bleeding rates are kept apart from crude death counts; pharmacokinetic values are left off.
- New framework dialysis-af (special population): what the two small RCTs show, the ACC/AHA 2023 Class 2b wording quoted verbatim, ESC 2024 having no graded dialysis recommendation, KDIGO 2024's DOAC-favoring recommendation limited to CKD G1–G4, the SAFE-D feasibility pilot, and trials still without results (DANWARD, SACK). New case af-hemodialysis-oac (fictional patient).
- AF stroke prevention treatment pathway: the af-renal step gains a dialysis caveat and a link to the new framework. No dosing calculator and no renal dose table; apixaban regimens on the cards are labeled trial protocol, not a dosing recommendation.
- Educational only, not prescribing. Wording stays DOAC. reviewedBy unchanged; no named reviewer. The literature-sweep stamp is unchanged.

## 2026-10-15 — PAUSE and MEDENOX trial cards; DOAC step on the peri-procedural pathway

- New trial card PAUSE (Douketis, JAMA Intern Med 2019): a prospective management cohort, not a randomized trial, of one standardized DOAC interruption and resumption protocol without heparin bridging in AF. Primary-outcome confidence intervals are labeled 1-sided. The prespecified major-bleeding threshold was excluded only for dabigatran, while the arterial thromboembolism threshold was met in all three cohorts. The interruption schedule is labeled as trial protocol, not a recommendation; no hold-day chart and no kidney-function intervals.
- New trial card MEDENOX (Samama, NEJM 1999): enoxaparin versus placebo for VTE prophylaxis in acutely ill medical inpatients. Only results verified from the paper's abstract and body text are shown; per-arm major bleeding, a relative risk for the lower dose, and three-month rates are left off. Enoxaparin doses are labeled as the trial arms, not an order.
- Peri-procedural OAC treatment pathway: new DOAC step (ppo-doac-pause) that links PAUSE. Both DOAC hold-and-restart branches now pass through it before the restart step, and the summary and end step name PAUSE for DOAC interruption beside BRIDGE for warfarin. No hold days, hours, kidney cutoffs, or doses on the pathway.
- Educational only, not prescribing. Wording stays DOAC. reviewedBy unchanged; no named reviewer. The literature-sweep stamp is unchanged.

## 2026-10-15 — Trial cards: the site’s own quality ratings removed

- Removed the site’s own high / moderate / low quality ratings from the journal-club and caveats text of the 34 trial cards that carried one. Those ratings were the site’s judgment, not a published GRADE rating. The design facts and trial numbers in the same sentences are kept unchanged.
- A published certainty rating is quoted only where a real source gives one: the AQUATIC and EPIC-CAD cards now quote the pooled GRADE from the Galli 2026 meta-analysis of six randomized trials (high certainty that OAC alone reduced any bleeding, the pooled primary safety endpoint; moderate certainty for no difference in MACE), labeled as pooled and not a grade for either trial alone.
- Small accuracy fixes from the literature check: the ARTESiA fatal-bleeding count is labeled as the on-treatment count with the arm named for each number, and the AQUATIC serious adverse events are labeled as event counts, not patients. EPIC-CAD keeps its AF+PCI timeline lane beside AFIRE; its card text already says the population includes medically managed coronary disease.
- Educational only, not prescribing. No numbers or doses added. Wording stays DOAC. reviewedBy unchanged; no named reviewer. The literature-sweep stamp is unchanged.

## 2026-10-15 — OAC + antiplatelet deprescribing pathway, two trial cards, a case, and CACP practice

- New treatment pathway at #/pathway-tx/oac-antiplatelet-deprescribe: why is the antiplatelet there? Branches cover recent ACS or PCI (hands off to the AF + PCI pathway), ACS managed medically (ESC ACS 2023 Class IIa B, with the AUGUSTUS limit that there was no OAC-alone arm), stable coronary disease beyond 12 months (OAC alone: ACC/AHA 2023 Class 1 B-R; ESC AF 2024 Class III B against the antiplatelet; ESC CCS 2024 Class I B), prior stent thrombosis (specialist exception), and no clear indication or legacy aspirin (discuss with the prescriber).
- New trial cards: ADAPT AF-DES (NEJM 2026; DOAC alone vs DOAC plus clopidogrel at least 1 year after a drug-eluting stent) and OAC-ALONE (Circulation 2019; underpowered and inconclusive, not contrary). No doses added.
- EPIC-CAD card: removed registry-only dose and antiplatelet wording that is not in the NEJM abstract, and replaced the site’s own evidence-quality label with the Galli 2026 pooled GRADE statement. All trial numbers unchanged. AQUATIC card checked; no change.
- New case doac-legacy-aspirin (VTE patient on a DOAC still taking aspirin from years ago; Michigan registry, Schaefer 2021) and six unofficial CACP practice questions (ii-40 to ii-43, iii-24, v-19).
- Educational only, not prescribing. The pathway does not claim that OAC alone reduces mortality. Wording stays DOAC. reviewedBy unchanged; no named reviewer. The literature-sweep stamp is unchanged.

## 2026-10-07 — Idelalisib and ribociclib CYP3A fold teaching

- DDI lastCurated stays 2026-10-07. The oncology TKI suite stays paused. reviewedBy is unchanged and unnamed.
- Idelalisib cards: ZYDELIG (DailyMed setid efbdafa9-d18c-4e85-b4a2-1e620fc74e50, effective 2026-09-10) increased midazolam mean Cmax 2.4-fold and mean AUC 5.4-fold. Section 7.2 says coadministration with a CYP3A substrate may increase substrate concentrations and says to avoid sensitive CYP3A substrates. The current label does not print strong for idelalisib as a perpetrator. The labeled 5.4-fold midazolam AUC meets the FDA January 2020 strong-inhibitor criterion (at least a 5-fold AUC increase of a sensitive index CYP substrate; midazolam is a CYP3A sensitive index substrate). The fold is the labeled result. No DOAC percent was added.
- Digoxin exposure was unchanged with ZYDELIG, so dabigatran and edoxaban still do not teach a PK exposure increase. Apixaban and rivaroxaban keep a theoretical CYP3A4 increase. No warfarin–idelalisib card was on the site, so none was added.
- Ribociclib cards: KISQALI (DailyMed setid aaeaef94-f3f5-4367-8ea2-b181d7be2da8, effective 2026-07-01). Ribociclib 400 mg once daily for 8 days increased midazolam Cmax 2.1-fold and AUCinf 3.8-fold. 600 mg once daily is predicted to increase midazolam Cmax 2.4-fold and AUC 5.2-fold. The US label does not print strong or moderate for ribociclib as a perpetrator. EMA product information, secondary to the US folds, says strong at 600 mg and moderate at 400 mg. In vitro, ribociclib has a low potential to inhibit P-gp; dabigatran and edoxaban do not teach an exposure increase. No DOAC percent was added.

## 2026-10-07 — BRIDGE absolute rates on the trial card

- The BRIDGE Rapid Recap now prints the Douketis NEJM 2015 abstract rates (doi:10.1056/NEJMoa1501035; PMID 26095867). Arterial thromboembolism 0.4% (no bridging) vs 0.3% (bridging); risk difference 0.1 percentage points (95% CI −0.6 to 0.8); P=0.01 for noninferiority. Major bleeding 1.3% (no bridging) vs 3.2% (bridging); relative risk 0.41 (95% CI 0.20 to 0.78); P=0.005 for superiority.
- Population on the card: 1884 enrolled (950 no bridging, 934 bridging). No hazard ratio was added. Teaching stays skip routine LMWH bridging in typical AF. No hold-day counts, LMWH doses, or dosing calculator.
- The peri-procedural-oac pathway, framework, and af-warfarin-bridge-reflex case quote those same rates. The Learn graphic g-bridge-direction quotes the card percentages. Wording stays DOAC. reviewedBy unchanged. The literature-sweep stamp stays 2026-10-04.

## 2026-10-07 — COBRRA regimen and recurrent VTE rates

- The COBRRA dosing highlight now names the regimens the trial used: apixaban 10 mg twice daily for 7 days, then 5 mg twice daily, compared with rivaroxaban 15 mg twice daily for 21 days, then 20 mg daily, for 3 months. The rivaroxaban food note is unchanged. The line is a teaching example of what the trial used, not an order.
- Recurrent symptomatic VTE replaces the ~1% line with Castellucci et al., N Engl J Med. 2026;394:1051-1060 (doi:10.1056/NEJMoa2510703), Table 2: 15/1345 (1.1%) with apixaban vs 14/1355 (1.0%) with rivaroxaban; RR 1.08 (95% CI 0.52–2.23). That comparison is a secondary outcome, and the interval was not adjusted for multiplicity. Death from any cause was 1 (0.1%) vs 4 (0.3%); RR 0.25 (95% CI 0.03–2.26).
- Takeaway and practice takeaway state the lower clinically relevant bleeding and those recurrent VTE rates in evidence wording. Strengths, limitations, and the journal-club note use the same published rates. Wording stays DOAC. reviewedBy unchanged. The literature-sweep stamp stays 2026-10-04.

## 2026-10-07 — Learn peri-bridge opens the treatment pathway

- Core Clinic Path lesson peri-bridge now starts on the peri-procedural OAC treatment pathway at #/pathway-tx/peri-procedural-oac. The deepen step stays the af-warfarin-bridge-reflex case. A soft invite walks that same pathway, and the framework card stays one tap away.
- Evidence chips on the three peri-bridge graphics open that treatment pathway. The BRIDGE graphic stays direction-only while the card prints no event rates. Mechanical-valve bridging links to the mechanical-valve pathway. No hold-day counts or LMWH doses. Wording stays DOAC. reviewedBy unchanged. The literature-sweep stamp stays 2026-10-04.

## 2026-10-07 — Peri-procedural OAC treatment pathway

- Teach → Treatment pathways adds peri-procedural-oac at #/pathway-tx/peri-procedural-oac. The walk is elective interruption and bridging teaching for typical AF and for DOAC holds, centered on BRIDGE.
- Nodes ask whether interruption is needed, separate emergency hemostasis from elective planning, and split typical AF on warfarin, typical AF on a DOAC, and higher thrombotic-risk niches. Mechanical-valve bridging stays on the mechanical-valve pathway.
- The pathway links the BRIDGE card, the peri-procedural-oac framework, and the af-warfarin-bridge-reflex case. Those two teaching cards link back. No hold-day counts, LMWH doses, or dosing calculator. Wording stays DOAC. reviewedBy unchanged. The literature-sweep stamp stays 2026-10-04.

## 2026-10-07 — ADAM-VTE journal-club handout

- More details for ADAM-VTE now has strengths, limitations, and a journal-club note. Background and design notes were already present and were left in place. Rapid Recap counts were not changed.
- McBane et al., J Thromb Haemost. 2020;18:411-421 (doi:10.1111/jth.14662). Of 300 randomized, 287 were analyzed (145 vs 142). Major bleeding 0% vs 1.4% (P=0.138; hazard ratio not estimable). Recurrent VTE 0.7% vs 6.3% (HR 0.099; 95% CI 0.013–0.780; P=0.0281) stays a secondary result. Major bleeding or clinically relevant nonmajor bleeding was 6% in both groups.
- ENTRUST-AF PCI, CATCH, ENSURE-AF, MARINER, RE-SPECT ESUS, and POPular TAVI already had handouts and were not rewritten. The regimen line stays a teaching example of what the trial used, not an order. Wording stays DOAC. reviewedBy unchanged. The literature-sweep stamp stays 2026-10-04.

## 2026-10-07 — Learn-path graphics for lessons 2–10

- Lessons 2–10 on the Core Clinic Path now have Evidence visuals in js/learn-visuals.js, in the same chart-or-table pattern as lesson 1. Each picture quotes a trial card, framework, or bleed page already on the site.
- Where a card does not print an event rate — BRIDGE, AUGUSTUS, PIONEER, COMPASS primary percentages, EINSTEIN-CHOICE, ATLANTIS, ANNEXA-4 — the graphic says so and does not draw a bar. TRAPS and RAPS rates are not curated here and are not shown.
- Regimen lines stay teaching examples of what the trial used, not orders. No dosing calculator. Wording stays DOAC. reviewedBy unchanged. The literature-sweep stamp stays 2026-10-04.

## 2026-10-07 — Oncology DDI accuracy pass and parenteral reversal teaching

- DDI lastCurated is 2026-10-07. The oncology TKI suite stays paused. reviewedBy is unchanged and unnamed.
- Imatinib DOAC cards: Gleevec (effective 2026-07-13) simvastatin Cmax 2-fold and AUC 3.5-fold is the CYP3A4 probe. P-gp inhibition is in vitro only, so dabigatran and edoxaban no longer teach an exposure increase. The copied dasatinib hemorrhage sentence is off the imatinib cards. No degree word was added.
- Nilotinib DOAC cards: Tasigna (effective 2025-12-16) oral midazolam exposure increased 2.6-fold. P-gp inhibition sits under in vitro studies not evaluated clinically. Dabigatran and edoxaban no longer teach an exposure increase. The 2025-12-16 label does not print a degree next to the 2.6-fold result, so none was added. The dasatinib sentence is off these cards.
- Dasatinib DOAC cards: label effective 2026-03-05. Anticoagulants may increase hemorrhage risk; platelet dysfunction was in vitro. Dasatinib is a time-dependent CYP3A4 inhibitor with no fold-change, and it is not a P-gp inhibitor in vitro. Dabigatran and edoxaban are PD bleed only. “Strong dual inhibition” is removed.
- Palbociclib: IBRANCE (revised 09/2025) is a weak CYP3A inhibitor (midazolam AUCINF +61%, Cmax +37%). “Weak–moderate” is gone. Apixaban and rivaroxaban keep a theoretical increase. Dabigatran and edoxaban do not.
- Dexamethasone: the US label calls it a moderate CYP3A4 inducer and does not describe P-gp induction. Decreased exposure stays on apixaban and rivaroxaban. Dabigatran and edoxaban no longer teach a decrease. Warfarin uses the corticosteroid sentence (usually less response, conflicting reports, monitor coagulation indices), not the DOAC line.
- Warfarin–ibrutinib practice text no longer tells the reader to choose a DOAC dose.
- Bleed & reversal adds UFH, LMWH, and fondaparinux classes beside dabigatran, oral factor Xa, and warfarin. Protamine limits and the absence of a fondaparinux antidote are teaching, not a dose chart.

## 2026-10-07 — Journal-club handouts for seven auto-composed cards

- More details for ENTRUST-AF PCI, CATCH, ENSURE-AF, MARINER, RE-SPECT ESUS, POPular TAVI (antiplatelet cohort), and PACIFIC-STROKE now have background, design, strengths, limitations, and a journal-club pearl. The auto-composed banner no longer appears on those seven cards.
- Counts and intervals follow the primary papers. ENTRUST-AF PCI: Vranckx et al., Lancet 2019;394:1335-1343, major or CRNM bleeding 128/751 vs 152/755, HR 0.83 (95% CI 0.65–1.05), noninferiority margin 1.20. CATCH: Lee et al., JAMA 2015;314:677-686, cumulative incidence 7.2% vs 10.5%, HR 0.65, P=0.07. ENSURE-AF: Goette et al., Lancet 2016;388:1995-2003, 5 vs 11 efficacy events. MARINER: Spyropoulos et al., N Engl J Med 2018;379:1118-1127, 0.83% vs 1.10%, HR 0.76, P=0.14; the 7.5 mg renal dose is labeled as NCT02111564 registry text.
- RE-SPECT ESUS: Diener et al., N Engl J Med 2019;380:1906-1917, recurrent stroke 4.1% vs 4.8% per year, HR 0.85, P=0.10. POPular TAVI antiplatelet cohort stays Brouwer et al., doi:10.1056/NEJMoa2017815; ischemic composite 9.7% vs 9.9%. The oral-anticoagulation cohort remains the separate card. PACIFIC-STROKE: Shoamanesh et al., Lancet 2022;400:997-1007; primary dose–response P=0.80. The 50 mg stroke-or-TIA HR 0.64 is labeled post hoc. Intervals on that card are 90% confidence intervals.
- Dose lines stay teaching examples of what the trials used, not orders. Wording stays DOAC. reviewedBy unchanged. The site-wide literature-sweep stamp stays 2026-10-04.

## 2026-10-07 — Site auditor functionality fixes

- Teach → Learn path opens and keeps #/learn, the same entry as Start here.
- CACP prep: Submit answer and Reveal explanation are separate. A revealed explanation is not scored.
- DOAC appropriateness stewardship rows are a plain list. Empty checkbox glyphs are gone.
- Guided overview and Self-check buttons are removed. Those lists are empty.
- The trial marker popup is titled Rapid Recap. More details stays the journal-club view.
- DDI library legend: HV, PK-patient, Label/extrapolation, RCT-subgroup, ↑ exposure (context-dependent), and “No quantitative PK curated.” Evidence grade stays separate from effect.
- DDI compare says “across anticoagulants” because the table includes warfarin.
- Footer literature-sweep stamp is 2026-10-04, matching the latest accuracy pass. No reviewer name is shown.

## 2026-10-05 — Teaching-tone and API-CAT regimen match

- Dose and regimen highlights now say “Teaching example, not an order” and describe what the trial used. API-CAT takeaway no longer says reduced-dose apixaban is preferred.
- API-CAT card and dosing highlight both follow Mahé et al., NEJM (DOI already on the card): after at least 6 months of anticoagulation, 2.5 mg twice daily for 12 months versus 5 mg twice daily for 12 months. No further timed step-down was added.
- Mechanical-valve warfarin node, rivaroxaban VTE load/maintain strip, and warfarin 4F-PCC line rephrased as teaching examples. Pathway nodes that used to say what to do are labeled reasoning steps. Each pathway and case shows “Teaching example, not a prescription.”
- Related links added for acute VTE, cancer VTE, AF stroke prevention, and LAAO versus anticoagulation, plus the CKD/GI-bleed, cancer step-down, LAAO candidate, and acute DVT cases. Factor XI stays a playlist link on the existing nuance. reviewedBy unchanged.

## 2026-10-05 — HOME-PE primary endpoint correction

- HOME-PE (Roy et al., Eur Heart J 2021, doi:10.1093/eurheartj/ehab373): the sole primary is the 30-day composite, per-protocol noninferiority, 3.82% (34/891) vs 3.57% (32/896), adjusted absolute difference 0.20%, one-sided 95% upper limit 1.43%, P=0.004, margin 2.5%. Home treatment 38.4% (378/984) vs 36.6% (361/986), P=0.41, is the first secondary outcome (superiority, intention-to-treat). reviewedBy unchanged.

## 2026-10-05 — Second tranche of anticoagulation teaching cards

- Added 17 cards. None of these trials already had a correct card on main. The existing POPular TAVI card remains the no-long-term-anticoagulation cohort (Brouwer et al., doi:10.1056/NEJMoa2017815). The oral-anticoagulation cohort is the new POPular TAVI OAC card.
- Sources: ACTIVE-W Connolly et al., Lancet 2006, doi:10.1016/S0140-6736(06)68845-4. BAFTA Mant et al., Lancet 2007, doi:10.1016/S0140-6736(07)61233-1. RE-MEDY and RE-SONATE are separate cards from one paper, Schulman et al., N Engl J Med 2013, doi:10.1056/NEJMoa1113697, with NCT00329238 (warfarin) and NCT00558259 (placebo). CaVenT Enden et al., Lancet 2012, doi:10.1016/S0140-6736(11)61753-4. ATTRACT Vedantham et al., N Engl J Med 2017, doi:10.1056/NEJMoa1615066. HOME-PE Roy et al., Eur Heart J 2021, doi:10.1093/eurheartj/ehab373.
- CANVAS Schrag et al., JAMA 2023, doi:10.1001/jama.2023.7843 (cancer VTE, not the canagliflozin trial). ELAN Fischer et al., N Engl J Med 2023, doi:10.1056/NEJMoa2303048. OPTIMAS Werring et al., Lancet 2024;404:1731-1741, doi:10.1016/S0140-6736(24)02197-4; erratum Lancet 2025;405:32 corrected spelling and a figure number-at-risk to 1807 and did not change the event rates. ARCADIA Kamel et al., JAMA 2024, doi:10.1001/jama.2023.27188. AMULET IDE Lakkireddy et al., Circulation 2021, doi:10.1161/CIRCULATIONAHA.121.057063.
- EPIC-CAD Cho et al., N Engl J Med 2024, doi:10.1056/NEJMoa2407362; milligram dose is from NCT03718559 because the abstract does not print it. RE-ALIGN Eikelboom et al., N Engl J Med 2013, doi:10.1056/NEJMoa1300615. PROACT Puskas et al., J Am Coll Cardiol 2018, doi:10.1016/j.jacc.2018.03.535 (2014 interim rates are not mixed in). PROACT Xa Wang et al., NEJM Evid 2023, doi:10.1056/EVIDoa2300067; the 2.5 mg rule is from NCT04142658. POPular TAVI OAC Nijenhuis et al., N Engl J Med 2020, doi:10.1056/NEJMoa1915152.
- Playlists and the mechanical-valve pathway now point at the new cards. reviewedBy unchanged. No dosing calculator.

## 2026-10-04 — Second accuracy pass

- EPIDAURUS eligibility is atrial fibrillation plus successful PCI no more than 5 days before randomization for biomarker-positive STEMI or NSTEMI. The 5-day interval is PCI to randomization.
- RE-DUAL PCI: dabigatran 150 mg bleeding is 20.2% versus 25.7% in the triple-therapy group that excluded elderly patients outside the United States. Efficacy 13.7% is both dabigatran doses combined versus 13.4% on triple therapy.
- OPTION secondary endpoint is major bleeding, including procedure-related bleeding, through 36 months (3.9% vs 5.0%).
- PRESTIGE-AF is survivors of spontaneous intracerebral hemorrhage. First recurrent intracerebral hemorrhage HR 10.89 (90% CI 1.95–60.72).
- FRAIL-AF citation is Joosten et al., Circulation. 2024;149:279–289.
- Idelalisib and ribociclib still have no CYP3A4 degree on the cards. Supplementary Table S1 could not be read. reviewedBy unchanged.

## 2026-10-03 — Literature-review corrections

- Trial cards: ASPIRE is apixaban versus aspirin 81 mg (quadruple-blind, NCT03907046), results pending. PRESTIGE-AF intervention is DOAC versus no anticoagulation (open-label). SELECT-D now states CRNMB 13% vs 4% (HR 3.76) and the esophageal or gastroesophageal major-bleeding counts (4 of 11 vs 1 of 19); the urinary-tract cancer warning is gone. OPTION has two primaries (NEJM 2025;392:1277-1287). NOTION-4 leads with 12-month HALT. EPIDAURUS leads with the primary win ratios. CATCH, COMMANDER HF, GALILEO, RE-DUAL PCI, Hokusai VTE Cancer, AFIRE, FRAIL-AF, AZALEA-TIMI 71, COMPASS, ENRICH-AF, and POPular TAVI population wording were aligned to the cited papers. Hokusai-VTE citation pages are 1406-1415.
- Where the review note and the source differed, the card follows the source. EPIDAURUS extended-data BARC ≥3 P is 0.027 (the note said 0.028), and the safety win-ratio superiority P is for the control group. NOTION-4 composite CI is printed as 1.2% to 10.6%. SELECT-D calls the interim esophageal difference nonsignificant; the 4 of 11 vs 1 of 19 counts are the published totals. GALILEO’s conclusion says a higher bleeding risk; the primary safety test is P=0.08. ENRICH-AF rates stay attributed to the 29 August 2026 ESC Hot Line press release (page date 28 Aug). The XTANDI label effective 2026-07-28 has no INR sentence; S-warfarin AUC fell 56%. SOLTAMOX says coagulation indices, not the word INR.
- DDI cards: dabigatran and edoxaban with enzalutamide are increased exposure (P-gp; digoxin AUC +33% is the labeled probe). Apixaban and rivaroxaban with enzalutamide stay decreased (CYP3A4 induction). Idelalisib and ribociclib are CYP3A4-only in Hellfritzsch Table 3, so the theoretical increase stays on apixaban and rivaroxaban. Venetoclax is blank in that table. Crizotinib is moderate CYP3A4; P-gp is in vitro only. Warfarin cards for enzalutamide, imatinib, crizotinib, nilotinib, and dasatinib use warfarin label language. Tamoxifen is split by SOLTAMOX indication. reviewedBy unchanged.

## 2026-10-03 — Nine anticoagulation teaching cards

- Added CLOT, PEITHO, AVERT, CASSINI, ARTESiA, NOAH-AFNET 6, APPRAISE-2, AQUATIC, and ENVISAGE-TAVI AF. Counts, hazard or odds ratios, and DOIs were checked against the PubMed abstracts of the primary NEJM papers. ClinicalTrials.gov was used only where a dose or masking detail was not in the abstract (NOAH-AFNET 6, ENVISAGE-TAVI AF).
- CLOT: six-month recurrent-VTE probabilities 9% vs 17% and HR 0.48 match Lee et al. The abstract reports 336 vs 336. Randomized N=676 and the word open-label are not in that abstract; they are stated in the published CLOT methods description (PMID 27344439). The NEJM PDF was not retrievable from this environment.
- AVERT major bleeding 3.5% vs 1.8% is the modified intention-to-treat result (HR 2.00; P=0.046). On-treatment major bleeding was 2.1% vs 1.1% (HR 1.89; 95% CI 0.39–9.24).
- NOAH-AFNET 6 safety figure on the card is the published composite of death or major bleeding. The abstract does not separate major bleeding. The registry control arm is aspirin 100 mg or placebo, depending on an antiplatelet indication.
- Pairing notes on the cards: PEITHO is not HI-PEITHO; AVERT is taught beside CASSINI; ARTESiA beside NOAH-AFNET 6; APPRAISE-2 beside ATLAS ACS 2–TIMI 51; ENVISAGE-TAVI AF is not POPular TAVI.
- Timeline axis start moved from 2009 to 2003 so the CLOT marker is on the track. Cancer-VTE and PE playlists include the new related ids. reviewedBy unchanged.

## 2026-10-02 — RENOVE rates — Couturaud et al., Lancet 2025

- renove card: 5-year recurrent VTE 2.2% reduced-dose vs 1.8% full-dose (adjusted HR 1.32; 95% CI 0.67–2.60; non-inferiority p=0.23; non-inferiority not shown)
- Major or CRNM bleeding 9.9% vs 15.2% (adjusted HR 0.61; 95% CI 0.48–0.79); hierarchical testing did not formally test this secondary
- DOI unchanged (10.1016/S0140-6736(24)02842-3). Learn coach B4 stays rate-free and points at the live card. reviewedBy unchanged

## 2026-10-01 — ASTER / MAGNOLIA registry correction

- aster-magnolia: ASTER comparator is apixaban (NCT05171049), not dalteparin; MAGNOLIA remains abelacimab vs dalteparin in GI/GU cancer-associated VTE (NCT05171075)
- Both terminated (sponsor decision) with hasResults false; removed the sponsor-communication inferior-efficacy line; no results DOI and no invented rates
- Cite links both ClinicalTrials.gov study pages; efficacy and bleeding outcomes stay unknown

## 2026-10-01 — CACP deepen — Domains III and V

- Unofficial practice bank 121 → 134 (I 27 / II 39 / III 23 / IV 27 / V 18). Handbook weights left as published; new items add depth in III and V only
- Domain III +6 advanced (iii-18–iii-23): dabigatran bottle adherence, rivaroxaban/apixaban/warfarin missed-dose counseling without new hour cutoffs, failed teach-back, skipped-day stretching
- Domain V +7 (v-12–v-18): TTR is not a DOAC metric and has no target percent; poor-TTR workup; INR recall owner; POC vs lab hold; dose-family audit; patient self-testing oversight; three-line stewardship note
- NCBAP non-endorsement disclaimer unchanged. reviewedBy unchanged. DDI library not touched

## 2026-09-30 — DOI / citation hygiene re-check

- Re-verified HI-PRO, SINGLE-AF, EPIDAURUS, LIBREXIA ACS, and NOTION-4 against Crossref and PubMed; existing DOIs and publisher URLs left in place
- ENRICH-AF: still no results paper (doi null, doiPending); cite tightened to Hot Line 29 Aug 2026 plus NCT03950076; ESC press URL kept
- ASTER/MAGNOLIA: cite and source URL anchored to ClinicalTrials.gov NCT05171049 and NCT05171075 (terminated, sponsor decision); doi left null
- LIBREXIA-AF, LIBREXIA-STROKE, ASPIRE: doi left null; cites name ongoing registry records and state that results are not published

## 2026-09-30 — Sprint B — Compare-two-trials Learn soft invites

- Learn soft invites B1–B4 preload compare tray (max 3) + open compare modal; reuse existing compare UI
- Rate-free Learn coach strip above compare table (orient · Q/P/C · pearl · teach-back); B3 Andexxa≠U.S. default pivot + alsoOpen; no efficacy %/HRs in coach chrome

## 2026-09-30 — Sprint C — TTR / VKA quality framework

- Framework ttr-vka-quality: calm warfarin-clinic TTR literacy (Rosendaal method name only; no calculator/dashboard/fake benchmarks); TTR ≠ DOAC metric
- Learn soft invites L4 primary + L1 light; CACP v-01 caption (warfarin-clinic TTR literacy — not a DOAC metric; no clinic TTR%)

## 2026-09-30 — DOAC appropriateness checklist

- Framework doac-appropriateness: rate-free stewardship checklist (niche, dose family, three-line documentation); label-only renal/age/weight with no numeric cutoffs; Andexxa is not the U.S. default
- Learn soft invites (not auto-open) on L1, L2, L6 and optional L4, L5, L8, L9, L10

## 2026-09-30 — CACP choice order shuffle

- Randomize answer choice display order on each question view (stable choice.id scoring; bank unchanged)

## 2026-09-30 — App Store Phase A — PWA foundations

- Web App Manifest + icons (192/512/apple-touch/favicon); theme-color #b83a1f; start_url/scope /anticoag-timeline/
- viewport-fit=cover + safe-area insets on .app; Teach sheet bottom safe-area kept; no service worker (D5)

## 2026-09-30 — RENOVE scaffold (rate-free)

- Add renove 2025 VTE-extend card (DOI live; absolute rates/HRs pending PDF + Clinical Reviewer)
- Pathway vte-extend: amplify-ext · einstein-choice · renove; L2 soft timeline invite (chrome only)

## 2026-09-30 — Learn v2b+v2c

- Coach hub: hero next step + Why this; path list collapsed (Show all 10 steps); sticky Orient→Evidence→Practice→Wrap
- L1 af-doac-start Evidence visuals (js/learn-visuals.js) — Reviewer-PASS gated cells; soft Continue/Skip visual

## 2026-09-30 — Learn v2a

- Start here chip; session Browse for now; Reset for next learner

## 2026-09-30 — Stress-free Learn welcome

- Dismissible first-run welcome strip (Start guided path / Browse the timeline) + calm Learn chrome (n of 10 · no rush; lesson-complete copy)

## 2026-09-29 — VTE / ortho deepen — PDF-backed absolute rates

- RE-COVER, EINSTEIN-DVT, EINSTEIN-PE, AMPLIFY, AMPLIFY-EXT, Hokusai-VTE, ADVANCE-3: PDF-backed absolute rates / HRs on REPLACE/ADD fields only; ADVANCE-3 remains THA prophylaxis

## 2026-09-29 — ACS / LAAO / PCI deepen — PDF-backed absolute rates

- ATLAS ACS 2–TIMI 51, PROTECT-AF, WOEST: PDF-backed absolute rates / HRs on REPLACE/ADD fields only; ATLAS combined-dose clarify per Reviewer

## 2026-09-29 — AF DOAC deepen — PDF-backed absolute rates

- RE-LY, ROCKET-AF, ARISTOTLE, AVERROES, ENGAGE AF-TIMI 48: PDF-backed absolute rates / HRs on REPLACE fields only

## 2026-09-29 — Footer disclaimer SoT

- Footer disclaimer reads from ANTICOAG_SITE_META.disclaimer (id=site-disclaimer)

## 2026-09-28 — DOI corrections

- COMMANDER HF, ADVANCE-3, ATLANTIS: doi/url corrected to Reviewer-cleared DOIs
- ATLANTIS yearLabel 2021→2022 (cite already 2022); no invented DOIs for pending trials

## 2026-09-28 — Timeline left-edge marker clip fix

- Increase year→x edge inset (X_EDGE 24→96) so earliest centered chips stay inside the track
- Align axis year ticks with lane track via matching left gutter (124px / 88px ≤640); no clinical copy changes

## 2026-09-27 — Core Clinic Path v1 — Learn path chrome

- Teach → Learn path: soft 10-lesson Core Clinic Path over existing teach tools
- On-device progress (localStorage anticoag-learn-v1); Continue + n of 10; no streak UI
- Hash routes #/learn and #/learn/<lessonId>; Story/Quiz stay hidden; chrome-only (no new clinical cards)

## 2026-09-26 — DDI deferred tranche — release hygiene

- DDI deferred tranche 2026-09-26 → 278 (was advertising 274)
- Replace edoxaban-clarithromycin (Lenard therapeutic-dose); append warfarin-omeprazole/pantoprazole/bosentan/erythromycin
- Oncology TKI pause retained; drafts/ remain local-only in zip

## 2026-09-23 — DDI clinic-gap expansion — release hygiene

- DDI +12 → 274 (2026-09-23); clinic gaps (warfarin + azithromycin×DOAC + edoxaban-erythromycin + dabigatran-colchicine)
- Oncology TKI pause retained in DDI expansionStatus

## 2026-09-23 — CACP breadth ship — release hygiene

- CACP +8 → 121 total (2026-09-23); TAVI/TAVR coverage fill
- New ids: i-27, ii-37–39, iii-16–17, iv-27, v-11

## 2026-09-23 — CACP breadth pass (+8)

- Appended i-27, ii-37, ii-38, ii-39, iii-16, iii-17, iv-27, v-11 (TAVI/peri/APS breadth)
- Bank total 121; NCBAP disclaimer unchanged

## 2026-09-23 — Peri-procedural teach pack (framework + case)

- Framework peri-procedural-oac (BRIDGE-anchored; mechanical contrast on framework links)
- Case af-warfarin-bridge-reflex (links trial bridge only); no TX/CACP

## 2026-09-23 — ENRICH-AF DOI re-poll

- ENRICH-AF DOI re-poll 2026-09-23: still pending.

## 2026-09-23 — TAVI teach pack (framework + case + nuance links)

- Framework post-tavi-antithrombotic
- Case tavi-sinus-routine-doac (links nuance only)
- Nuance acasa-vs-notion4 Related links appended — no clinical rewrite; no TX/CACP

## 2026-09-23 — Release polish — 2026-09-23 major ships (high level)

- DOI Sprint B: NOTION-4 / EPIDAURUS / LIBREXIA ACS DOIs filled from PubMed; ENRICH-AF still doiPending
- DDI majors through oncology TKI tranche (plus later hygiene cards) — published quantification only
- Curriculum teach packs (valve, APS, COMPASS, post-Andexxa bleed, related) + Related-links cross-link pass A–B.5
- Pathways depth + unofficial CACP prep bank (113 practice questions); UX chrome items 1–5 locked after UX re-check
- REVIEWER.md literature-sweep stamp synced to 2026-09-23; reviewedBy placeholder unchanged

## 2026-09-23 — UX 3–5 spot-check fixes

- Rapid Recap: .m-foot[hidden] { display:none !important } so journal foot no longer stacks over summary
- Long-press tip: sticky click-suppress until consumed or hideTip (no 500ms expiry)

## 2026-09-23 — UX: Rapid Recap foot, print polish, touch tip

- Rapid Recap feet: primary More details / Back row + secondary Compare→Copy→Print→Source→Close
- Print handout: forced #111/#fff colors, stronger pearl callout, tighter section spacing
- Touch long-press (~450ms) on markers shows tip without opening detail; short tap unchanged
- What's new starts closed on ≤640px; desktop still opens by default

## 2026-09-23 — Sprint B DOI poll (3 filled, ENRICH-AF still pending)

- NOTION-4 → 10.1016/j.jacc.2026.08.023 (PubMed 42669071)
- EPIDAURUS → 10.1038/s41591-026-04629-7 (PubMed 42668287)
- LIBREXIA ACS → 10.1056/NEJMoa2608717 (PubMed 42670965)
- ENRICH-AF: no PubMed/Crossref journal DOI yet — press banner kept

## 2026-09-23 — Phase B.5 legacy cross-links

- Post-ICH / AF+PCI / intermediate-PE teach triangles + frail fw→case only
- TX: ich-start case; ich-end/pci-end/pe-end fw+case+nuance; pe-start case+nuance
- CACP missing siblings only; no sideways LAAO; pe→acute-vte and ich→af kept

## 2026-09-23 — Phase B.4 COMPASS cross-links

- Teach links[] on compass-vascular-dose + compass-vs-af-dose-trap
- TX: cv-start/rec/end/wrong-path fw+case; cv-voyager fw only
- CACP ii-12/ii-36 fw+case

## 2026-09-23 — Phase B.3 APS cross-links

- Teach links[] on aps-triple-positive-vka + aps-triple-positive-doac
- TX: aps-start/arterial replacements; aps-vka drop mechanical-valve; caution/end append
- CACP i-05 fw+case; i-24/ii-24 fw only

## 2026-09-23 — Phase B.2 valve cross-links

- Teach links[] on mechanical-valve-vka + mechanical-avr-doac-request
- TX mv-start: replace AF framework with mechanical-valve-vka + AVR case; append on mv-doac-ban / mv-end
- CACP i-14/ii-02/ii-33 framework+case; ii-10/ii-23 framework only

## 2026-09-23 — Phase A teach Related links (reuse CACP click map)

- Framework / case / nuance detail show optional links[] strip (Related)
- Same data-cacp-link + cacpLinkClick as CACP; closes teach modal before navigation
- Lights up bleed B.1 cross-links; no clinical copy changes

## 2026-09-23 — UX: Teach menu + mobile chrome overflow

- Teach tools collapsed behind a single Teach control (popover on desktop, bottom sheet on narrow viewports); eight tool buttons retain ids/handlers
- ≤640px: Guided overview / Self-check / Embed / Theme behind More; Trial playlists + Compare stay visible; flex timeline height replaces fragile dvh offset
- Embed mode hides Teach (and More) like the former .sec-nav band; no clinical copy changes

## 2026-09-23 — DOI-pending banners + DDI hygiene (voriconazole / osimertinib / MICRODOSE)

- Press/simultaneous DOI-pending banner (Reviewer verbatim) for notion-4, enrich-af, epidaurus, librexia-acs (doi null + doiPending); timeline chip Press-level — DOI pending
- SINGLE-AF: Crossref/EuropePMC-confirmed DOI 10.1056/NEJMoa2607978 filled (cite/url); no press banner
- HI-PRO DOI 10.1056/NEJMoa2509426 confirmed present — not bannered; PRESTIGE-AF Pass2 Minor closed (HRs Lancet-verified; no invented CIs)
- CHAMPION-AF cite softened to journal-first with DOI (ACC.26 simultaneous retained parenthetically)
- Voriconazole ×3 (apixaban/rivaroxaban/edoxaban): effectDirection Uncertain / label-conservative ↑ concern; microdose ≈null; practiceInterpretation leads with not-a-green-light
- Osimertinib ×4: mechanisms → Tagrisso US PI §7.2 P-gp/BCRP may ↑ DOAC; effectDirection ↑ theoretical retained; no AUC invention
- DDI minors: rivaroxaban-erythromycin direction reconciled to curated +34% AUC; apixaban-fluconazole microdose≈null / moderate caution; posaconazole practiceInterpretation agent-specific
- MICRODOSE badge visible on DDI list + compare + detail; detail note that microdose AUCR may not equal therapeutic-dose magnitude

## 2026-09-23 — Pass 2 clinical accuracy — indication retags + RIVER wording

- New LANES: vascular (Vascular / ACS) and ESUS; CSS --c-vascular / --c-esus (light + dark)
- COMPASS, VOYAGER PAD, COMMANDER HF: indication VTE → vascular
- ATLAS ACS 2–TIMI 51: indication AF+PCI → vascular (AF+PCI reserved for WOEST/PIONEER/AUGUSTUS family)
- NAVIGATE ESUS / RE-SPECT ESUS: indication AF → ESUS
- RIVER intervention: rivaroxaban vs warfarin in AF with bioprosthetic mitral valve (not rheumatic valvular AF); MS carve-out vs INVICTUS retained

## 2026-09-23 — Accuracy fixes from independent clinical review

- ADAM-VTE: primary endpoint corrected to major bleeding 0% vs 1.4%; recurrent VTE 0.7% vs 6.3% retained as secondary
- EINSTEIN-PE: primary safety composite (major or CRNM) similar; major bleeding alone framed as component/secondary — not ‘primary safety analysis’
- Andexxa wording: AstraZeneca voluntary BLA withdrawal / U.S. sales ended Dec 22, 2025 after FDA risk–benefit conclusion (not ‘FDA withdrew’)
- ANNEXA-I: footnote that published NEJM TE (~10.3% vs 5.6%) differs from FDA AC Day-30 figures used for U.S. withdrawal teaching
- U.S. FXa 4F-PCC framed as institutional/off-label pathway (Andexxa was the labeled agent; now unavailable)
- Mechanical valve / MS Class I phrasing softened to ACC/AHA valvular Class 1 (verify current table)
- Bleed leadAlert FDA URL period hygiene (space before trailing period)

## 2026-09-23 — CACP prep bank expanded to 105 questions

- Unofficial CACP practice bank grown from 51 → 105 original questions (I 26 / II 36 / III 11 / IV 26 / V 6) aligned to NCBAP handbook domain weights
- New coverage: HIT recognition, valve thrombosis risk by position, PTS, chromogenic factor X, POC vs lab INR, PST criteria, pregnancy/lactation & pediatric high-level teaching, dental/bridging stratification, transitions of care, ICD/CPT awareness, ASM/azole/HIV DDIs (qualitative + DDI links), PD bleed stacking, idarucizumab vs U.S. FXa 4F-PCC teaching
- Schema unchanged; NCBAP non-endorsement disclaimer retained; no invented HRs/NNTs/AUC tables; Andexxa not taught as available U.S. option (withdrawn Dec 22, 2025)

## 2026-09-23 — Pathway depth + unofficial CACP exam prep

- Expanded treatment pathways (mechanical valve, APS, COMPASS vascular) and deepened AF/VTE/cancer/PCI/PE/ICH/bleed nodes with renal, DDI, frailty, pregnancy, and bridging checks
- New Teach → CACP prep: original unofficial practice questions across NCBAP handbook domains I–V with filters, shuffle, missed retry, score breakdown, and deep links (later expanded same day — see entry above)
- Hash routes #/cacp and #/cacp/q/{id}; explicit NCBAP non-endorsement disclaimer; U.S. FXa bleed teaching remains supportive care + 4F-PCC (Andexxa withdrawn Dec 22, 2025)
- No invented HRs/NNTs — quantitative chips only where already on site trial cards

## 2026-09-21 — Interactive treatment pathways

- New Teach → Treatment pathways: guideline-style algorithms with What / Why / evidence chips / caveats
- Deep links #/pathway-tx/{id} (e.g. af-stroke, acute-vte, cancer-vte, extended-vte, af-pci, intermediate-pe, post-ich, doac-bleed-us)
- Optional short paths: mechanical valve, APS, COMPASS vascular
- NNTs only when ARR cleanly derived (COBRRA, ARISTOTLE, HI-PEITHO, SINGLE-AF, FRAIL-AF NNH) — never invented
- U.S. DOAC bleed path: Andexxa withdrawn Dec 22, 2025 → supportive care + 4F-PCC; idarucizumab for dabigatran; links #/reversal
- Renamed timeline Pathways menu to Trial playlists to avoid collision

## 2026-09-18 — Oncology TKI tranche — pausing expansion for clinical review

- Ibrutinib deepened: PD bleed + AF; major hemorrhage ~4–8% (longer trials), fatal <1%; BTKi class warning; no DOAC AUC invented
- Enzalutamide: strong inducer — avoid DOACs / prefer LMWH for CAT when interaction dominates
- Imatinib, crizotinib, nilotinib, dasatinib, venetoclax, osimertinib, idelalisib, ribociclib, palbociclib: mechanism/label cards (quantitative DOAC PK absent)
- Tamoxifen–warfarin US label contraindication; DOACs lower predicted impact
- Cancer-dose dexamethasone CYP3A4 induction caution; CAT+oral anticancer primer; Oncology/TKI/CAT quick chip
- DDI library expansion PAUSED pending clinical review

## 2026-09-18 — DDI library tranche 4 — antiplatelet/NSAID PD depth + herbals/OTC

- Aspirin/P2Y12 cards upgraded with AUGUSTUS factorial + PIONEER/RE-DUAL/AUGUSTUS DAT vs TAT teaching (no invented HRs); COMPASS vascular ASA card separated from AF OAC+ASA
- NSAIDs: RE-LY substudy major bleed HR 1.68 / GI 1.81 / stroke-SE 1.50; real-world GIB HR 1.66 (Gut Liver 2024)
- SSRI/SNRI PD bleed cards kept as Clinical-cohort without fake universal HRs
- Herbals/OTC: fish oil mechanism≠bleed; garlic/ginkgo/turmeric/ginger/ginseng culinary vs extract; CBD warfarin cases / no published DOAC cases; vitamin K foods warfarin-only; SJW cross-linked
- Primer + how-to: PD bleed stacks vs PK exposure filter guidance

## 2026-09-18 — DDI library tranche 3 — strong inducers + antiseizure drugs

- Rifampin PK solidified for all DOACs (apixaban ↓54%, rivaroxaban ↓50%, dabigatran ↓~66%, edoxaban ↓34–35%) with avoid/thrombosis framing
- St John's wort: rivaroxaban HV n=12 AUC ↓24%/Cmax ↓14% (PubMed 32959922); other DOACs label/extrapolation avoid
- Strong ASM inducers (carbamazepine, phenytoin, phenobarbital, primidone): clinical/case signals + label nuance (edoxaban rifampin emphasis taught honestly)
- Lower-concern ASMs (LEV/LTG/lacosamide/gabapentin; OXC/VPA uncertain) without invented PK
- Warfarin + inducer INR↓ cards; mechanism primer note that inducers → thrombosis risk (opposite of inhibitor bleed risk)

## 2026-09-18 — DDI library tranche 2 — HIV/Paxlovid, HCV DAAs, mild-CV bleed cohorts, transplant, ibrutinib

- Paxlovid cards: dabigatran AUC +94%/Cmax +133%; rivaroxaban AUC +153%/Cmax +53% (ECR 2024); apixaban/edoxaban expected ↑ without invented AUC; warfarin INR monitoring
- HIV boosters: rivaroxaban+ritonavir avoid-with-boosted-ART practice note; apixaban PI 50% dose-reduction rules via ketoconazole analog; cobicistat/DRV-c extrapolation cards
- HCV: dabigatran + GLE/PIB AUC +138%; SOF/VEL/VOX +161%; odalasvir/simeprevir +103% (PMC7595962); other DOAC–DAA gaps labeled
- Mild CV clinical layer: Hanigan PubMed 31925665 any-bleed HR 1.8 for riva/apix + amiodarone/dronedarone/diltiazem/verapamil
- Transplant: apixaban±cyclosporine/tacrolimus HV vs transplant-recipient discrepancy (Bashir / Salerno); edoxaban/rivaroxaban+cyclosporine review PK
- Ibrutinib: PD bleed + AF overlap; no invented DOAC AUC; CYP3A4 victim polypharmacy note (~24× with ketoconazole per label framing)

## 2026-09-18 — DDI library — primary PK deepening (CV / azoles / macrolides)

- Converted high-yield pairs to PK-volunteer/PK-patient with Frost, Mueck, Garonzik, Mendell, Härtter, RE-LY popPK, and Foerster microdose citations
- Microdose azole cocktail (PMC8761715) explicitly flagged — not interchangeable with therapeutic-dose AUC
- Dabigatran+amiodarone: HV +50–60% bioavailability vs AF popPK +12% both shown; verapamil timing IR +143%/+179% vs <20% if separated
- Added/expanded fluconazole, erythromycin, posaconazole, voriconazole, isavuconazole cards

## 2026-09-18 — Evidence-based anticoagulant DDI library

- New Teach → DDI library (#/ddi) with anticoagulant/interactor filters, mechanism filters, evidence cards, and cross-DOAC compare
- 104 curated pairs (DOACs + warfarin) graded PK-volunteer / PK-patient / clinical / label-extrapolation — no invented AUC values
- Deep links e.g. #/ddi/apixaban/ketoconazole; EHRA 2021 + label/JACC-cited magnitudes where available
- How to use + Why CDS is often wrong explainers; mechanism primer (P-gp vs CYP3A4 by agent)

## 2026-09-18 — Andexxa (andexanet) U.S. market withdrawal — clinical accuracy

- Bleed & reversal page reframed: U.S. Andexxa not available after Dec 22, 2025; FXa major bleed → supportive care + 4F-PCC per protocol; idarucizumab retained for dabigatran
- ANNEXA-4 / ANNEXA-I cards updated with FDA TE figures (thrombosis 14.6% vs 6.9%; TE deaths 2.5% vs 0.9% Day 30) and U.S. withdrawn Dec 2025 regulatory note
- Geographic nuance: UK/EU/Japan availability may continue (Ondexxya) — verify local formulary; not a global withdrawal claim
- FDA source linked: https://www.fda.gov/safety/medical-product-safety-information/update-safety-andexxa-astrazeneca-fda-safety-communication
- What's new strip highlights this regulatory/safety update

## 2026-09-18 — Clinician-educator top-notch slice

- Clinical questions / Frameworks with Applies to / Does not apply callouts
- Bleed & reversal teaching page (#/reversal) plus dosing/logistics strip on relevant trials
- Nuance / equipoise cards (ACASA-TAVI vs NOTION-4, ENRICH-AF vs ASPIRE, FXI signals)
- Case vignettes with model reasoning (#/case/…)
- Named review placeholder + changelog; last literature sweep stamped

## 2026-09-17 — Guideline crosswalk & journal-club expansion

- Guidelines field on all trials; chips in Rapid Recap; full block in More details
- Caveats and practice takeaways for all trials; print one-pager aligned

## 2026-09-16 — Growth features

- Deep links, pathways, What's new, print/PDF, embed, compare, stacked sub-lanes
