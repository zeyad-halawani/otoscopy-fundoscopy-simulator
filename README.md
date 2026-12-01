# Oto & Fundus

Offline otoscopy and fundoscopy trainer for family medicine residents. Built for teaching with Dr. Zeyad Halawani (Saudi Board family medicine, NGHA Medina).

Educational simulation only. Not a medical device, not a certificate, and not for clinical decisions.

## Open it offline

1. Unzip the folder if you received `otoscopy-fundoscopy-simulator.zip`.
2. Double-click `index.html`.
3. It runs from `file://` with no network, no build, and no server. Photographs and fonts are in the folder. Text and quiz data are inside the scripts, so nothing is fetched.

Optional addresses:

- `?nosplash=1` skips the opening notice
- `?lang=ar` starts in Arabic (right to left)
- `?page=scope&organ=ear` or `organ=eye`
- `?page=cases`
- `?case=aom-child` opens that case in the scope

Progress stays in this browser (`localStorage`). Nothing is uploaded.

## Do not publish this yet

GitHub Pages instructions are here for later. Do not deploy, and do not make a public repository, unless Dr. Zeyad says so.

When he does: put this folder at the root of a public repository, enable GitHub Pages from the main branch root, and add an empty `.nojekyll` file so Pages does not hide folders that start with an underscore. No build step. The same `index.html` works.

## What is in v1

- Scope you drag with a finger or a mouse. Light, zoom, speculum size and depth, adult up-and-back versus child down-and-back, pneumatic bulb, low battery, and a patient blink if you sweep too fast.
- Eye: red reflex, move closer, dioptre wheel, undilated pupil that shrinks in a bright light, dilating drops, right-eye-right-hand warning, and a sliding light reflex that is not a lesion.
- A small meter for canal, depth, centring, light, focus, and hand.
- Technique steps, tappable anatomy, and a findings library with real openly licensed photographs beside original illustrations.
- Image quiz with a score kept on the device. Core set: acute otitis media, effusion, perforation, wax, papilloedema, diabetic retinopathy, hypertensive retinopathy.
- Drills: find the drum, find the disc, estimate cup:disc, grade three retina photographs.
- Eight fictional cases with a decision and the guideline it follows (NICE NG91, AAP 2013, NG233, NG136, NG28, NG128, NHS diabetic eye screening, NICE Clinical Knowledge Summaries, AHA/ASA 2021 on central retinal artery occlusion). No antibiotic doses.

Menus and buttons are in English and Arabic. Clinical paragraphs stay in English so the wording can be checked.

## Still to do

- A clinician (Dr. Zeyad, then ENT and ophthalmology) should read every case and pearl before this is used in teaching. Guidelines change; local NGHA policy wins.
- No licence-clear photograph was bundled for wax, a foreign body, tympanosclerosis, an otoscopic view of otitis externa, pre-proliferative diabetic retinopathy, glaucomatous cupping, central retinal artery occlusion, optic atrophy, or drusen. Those scope views are original illustrations.
- The Frank Wood hypertensive-retinopathy photograph is subtle. Florid signs are illustrated and labelled as such.
- The interactive drum and retina are drawings, not camera footage. Real photographs sit beside them.
- Pneumatic otoscopy is a short animation, not a recorded insufflation.
- Cup:disc uses a drawn disc with a known ratio, because no permissive photograph stated the ratio.
- Arabic covers the interface, not the clinical paragraphs.
- No class scoreboard (that would need accounts, which this version does not have).
- Dioptre 0 is “sharp” for a simplified emmetropic eye. It is not a model of the user’s glasses.

## Layout

- `index.html`
- `assets/app.css`, `i18n.js`, `content.js`, `draw.js`, `app.js`
- `assets/img/` photographs
- `assets/fonts/` Noto Sans and Noto Naskh Arabic (SIL Open Font License)
- `CREDITS.md` image sources, and the datasets that were checked and left out
