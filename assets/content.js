'use strict';
/* Clinical notes are English on purpose. UI strings live in i18n.js. */
var CONTENT = {
  findings: [
    { id: 'normal', organ: 'ear', normal: true, title: 'Normal tympanic membrane', ar: 'طبلة طبيعية',
      features: ['Pearly grey and slightly translucent.', 'Handle of the malleus and a small lateral process.', 'Cone of light points anteroinferior: about 5 o’clock in a right ear and 7 o’clock in a left ear.', 'Pars flaccida above the lateral process; pars tensa is the rest. The annulus is the rim.'],
      differentials: ['A crying child can redden a normal drum.', 'A dull drum may be effusion, not “just normal”.'],
      pearl: 'Do not call the drum normal until you have seen the handle, the cone of light, and the attic. If wax hides it, the exam is not finished.',
      photos: [
        { src: 'assets/img/tm-normal-hawke.jpg', caption: 'Normal right tympanic membrane. The chorda tympani and the long process of the incus can be seen behind it. Michael Hawke MD, CC BY 4.0.', credit: 'hawke-normal' },
        { src: 'assets/img/tm-normal-otomatch.jpg', caption: 'Normal eardrum from the OtoMatch set (file AM107L.jpg). Camalan and colleagues, CC BY 4.0.', credit: 'otomatch' }
      ] },
    { id: 'aom', organ: 'ear', title: 'Acute otitis media', ar: 'التهاب الأذن الوسطى الحاد',
      features: ['The drum bulges outward.', 'It is opaque. Landmarks and the cone of light are lost.', 'Vessels on the drum are dilated. Redness alone is not enough, especially in a crying child.'],
      differentials: ['Otitis media with effusion (no acute bulge).', 'Otitis externa (canal swollen, tragal tenderness).', 'Bullous myringitis.', 'A red drum from crying.'],
      pearl: 'You cannot diagnose acute otitis media if you cannot see the drum. Give analgesia. Many well children can be observed with safety-netting; if you prescribe, use the local antibiotic guideline. This simulator does not give a dose.',
      photos: [
        { src: 'assets/img/tm-aom-hawke.jpg', caption: 'Bulging drum with creamy mucopurulent exudate in the middle ear, as captioned by the author. The file title says “stage of resolution”. Michael Hawke MD, CC BY 4.0.', credit: 'hawke-aom' }
      ] },
    { id: 'ome', organ: 'ear', title: 'Otitis media with effusion', ar: 'انصباب الأذن الوسطى',
      features: ['Amber or straw fluid, a fluid level, or bubbles behind an intact drum.', 'The drum is not bulging and not acutely red. It may look retracted, with a more horizontal handle.', 'Mobility is reduced on pneumatic otoscopy.'],
      differentials: ['Acute otitis media.', 'Eustachian dysfunction without a middle-ear collection.', 'An attic retraction pocket, which raises the question of cholesteatoma.'],
      pearl: 'Fluid behind a quiet drum is not an antibiotic diagnosis. Watch hearing, especially speech in children. Refer if it persists, hearing falls, or the retraction is in the attic.',
      photos: [
        { src: 'assets/img/tm-ome-amber.jpg', caption: 'Labelled effusion in OtoMatch (file AM199L.jpg). Amber fluid behind the drum. Camalan and colleagues, CC BY 4.0.', credit: 'otomatch' },
        { src: 'assets/img/tm-ome-retracted.jpg', caption: 'Also labelled effusion (file AM186L.jpg): a dull, retracted drum rather than a classic fluid level. Same source, CC BY 4.0.', credit: 'otomatch' }
      ] },
    { id: 'oe', organ: 'ear', title: 'Otitis externa', ar: 'التهاب الأذن الخارجية',
      features: ['Pain when you press the tragus or pull the pinna.', 'The canal is swollen and may be full of debris, so the drum is hard to see.', 'If you can see the drum, it is often normal.'],
      differentials: ['Acute otitis media with a perforation and discharge.', 'A furuncle.', 'Malignant otitis externa in diabetes or immunosuppression.'],
      pearl: 'Topical treatment is the usual path when the drum is intact. If you cannot see the drum, do not assume ototoxic drops are safe. Severe pain and granulation in a diabetic ear is malignant otitis externa until proved otherwise: urgent ENT.',
      photos: [
        { src: 'assets/img/oe-heilman.jpg', caption: 'External photograph of severe otitis externa, not a view down the canal. James Heilman MD, CC BY 3.0.', credit: 'heilman-oe' }
      ] },
    { id: 'wax', organ: 'ear', title: 'Wax impaction', ar: 'صملاخ متراكم',
      features: ['Soft or hard wax fills the canal.', 'The drum is not seen. Hearing may be muffled.'],
      differentials: ['A foreign body, including a button battery.', 'Keratin of a cholesteatoma, which is white and usually in the attic, not a brown plug.', 'Otitis externa with debris.'],
      pearl: 'An unseen drum has not been examined, so you cannot exclude acute otitis media or a perforation. Do not syringe if a perforation, a grommet, or previous ear surgery is possible. Soften first. A button battery is an emergency, not wax.',
      photos: [] },
    { id: 'perf', organ: 'ear', title: 'Tympanic membrane perforation', ar: 'انثقاب الطبلة',
      features: ['A hole with a rim. You may see the middle-ear mucosa through it.', 'Causes include infection and trauma (a slap, a blast, a cotton bud).', 'A central hole is different from an attic defect.'],
      differentials: ['A grommet, which is a tube with a lumen, not a bare hole.', 'A deep retraction pocket.', 'Cholesteatoma at the edge of a chronic perforation.'],
      pearl: 'Keep the ear dry. Do not irrigate. Do not use aminoglycoside drops unless someone who can see the ear has advised them. Same-day care if there is vertigo, facial weakness, or significant hearing loss after trauma.',
      photos: [
        { src: 'assets/img/tm-perf-hawke.jpg', caption: 'Oval traumatic perforation of a left drum, four days after a slap. Michael Hawke MD, CC BY 4.0. His caption notes that many such holes heal.', credit: 'hawke-perf' }
      ] },
    { id: 'tympanosclerosis', organ: 'ear', title: 'Tympanosclerosis', ar: 'تصلب الطبلة',
      features: ['Chalk-white plaques on the drum. They are flat, not a pearly mass in the attic.', 'Often a scar from old inflammation or from grommets.', 'Hearing is often normal.'],
      differentials: ['Cholesteatoma (attic, keratin, often with discharge).', 'Wax sitting on the drum.', 'A healed perforation.'],
      pearl: 'If hearing is good, this is usually reassurance, not an operation. It is not attic cholesteatoma. The drum may move less on pneumatic otoscopy.',
      photos: [] },
    { id: 'fb', organ: 'ear', title: 'Foreign body', ar: 'جسم غريب',
      features: ['You can see an object in the canal: a bead, a seed, an insect, a battery.', 'The drum may still be visible beyond it, or it may be hidden.'],
      differentials: ['Wax.', 'A grommet, which is in the drum rather than loose in the canal.', 'Otitis externa debris.'],
      pearl: 'Button batteries and live insects are emergencies. One gentle attempt only if the object is clearly graspable and the patient is still. Otherwise ENT. Do not irrigate a battery or anything that will swell.',
      photos: [] },
    { id: 'cholesteatoma', organ: 'ear', redFlag: true, title: 'Cholesteatoma', ar: 'كوليستياتوما',
      features: ['Pearly white keratin, often in the pars flaccida or attic.', 'A crust that returns when removed, a deep retraction pocket, or persistent foul discharge.', 'The rest of the drum may look surprisingly quiet.'],
      differentials: ['Wax.', 'Tympanosclerosis (flat chalk plaques).', 'Attic granulation, which can hide a cholesteatoma underneath.'],
      pearl: 'This is a red flag, not a plug to syringe. Refer to ENT. Complications include hearing loss, vertigo, facial weakness, and intracranial infection. Do not wait for it to “settle on drops”.',
      photos: [
        { src: 'assets/img/tm-cholesteatoma-hawke.jpg', caption: 'White keratin debris in the upper part of a left drum, with a large perforation. The author identifies this as cholesteatoma. Michael Hawke MD, CC BY 4.0.', credit: 'hawke-chol' },
        { src: 'assets/img/tm-attic-hawke.jpg', caption: 'A cherry-red mass of granulation in the pars flaccida. The author writes that this strongly suggests attic cholesteatoma underneath. Michael Hawke MD, CC BY 4.0.', credit: 'hawke-attic' }
      ] },
    { id: 'grommet', organ: 'ear', title: 'Grommet (ventilation tube)', ar: 'أنبوب تهوية',
      features: ['A plastic tube sitting in the drum, often anteroinferior.', 'You can see a lumen. It is supposed to be there.', 'The drum around it may show a little scarring.'],
      differentials: ['A traumatic perforation.', 'A cholesteatoma.', 'A bead in the canal (the tube is in the drum, not loose).'],
      pearl: 'Do not pull it out and do not call it a hole you should patch. Discharge through a grommet is common; follow local ENT advice on water and drops. Pneumatic otoscopy will not move the drum normally, because the tube vents the pressure.',
      photos: [
        { src: 'assets/img/tm-grommet.jpg', caption: 'Ventilation tube, OtoMatch tube class (file AM115R.jpg). Camalan and colleagues, CC BY 4.0.', credit: 'otomatch' }
      ] },

    { id: 'enormal', organ: 'eye', normal: true, title: 'Normal fundus', ar: 'قاع عين طبيعي',
      features: ['Disc margins are sharp. The colour is yellow-pink, not chalk white and not angry red.', 'A physiological cup is often about 0.3 of the disc. Compare the two eyes.', 'Arteries are brighter and narrower than veins. They cross without nipping.', 'The macula is temporal to the disc and slightly darker. The fovea may show a small reflex. Examine it last.'],
      differentials: ['A large cup.', 'Early disc swelling, which blurs the margin.', 'A pale disc of optic atrophy.'],
      pearl: 'If you did not see the disc, you have not finished. An undilated pupil only shows a small window. In a standard photograph the disc is nasal: on the right side of a right-eye picture.',
      photos: [
        { src: 'assets/img/fundus-normal-nei.jpg', caption: 'Normal retina, NEI reference EDA06. National Eye Institute, NIH. Public domain (US government work).', credit: 'nei-normal' }
      ] },
    { id: 'dr-bg', organ: 'eye', title: 'Diabetic retinopathy, background', ar: 'اعتلال الشبكية السكري الخلفي',
      features: ['Microaneurysms: tiny red dots.', 'Dot and blot haemorrhages.', 'Hard exudates: yellow, waxy, often in clusters.'],
      differentials: ['Hypertensive flame haemorrhages.', 'Drusen at the macula, which are rounder and sit under the retina.', 'A branch vein occlusion, which is sectoral and has dilated veins.'],
      pearl: 'This belongs in a retinal grading pathway, not in a vague “see you next year” if you are unsure. Hard exudates near the macula are maculopathy. Optimise glucose, blood pressure, and lipids. New floaters or a drop in vision is same-day.',
      photos: [
        { src: 'assets/img/fundus-dr-hao.jpg', caption: 'Hard exudates, microaneurysms, and small haemorrhages. Panel A of the source figure. Resized and JPEG-compressed for offline phones; not cropped. Hao and colleagues, CC BY 4.0.', credit: 'hao-dr' },
        { src: 'assets/img/fundus-dr-bg-nei.jpg', caption: 'NEI “background retinopathy”, reference EDA03. The changes in this still are subtle. Public domain.', credit: 'nei-bg' }
      ] },
    { id: 'dr-pp', organ: 'eye', title: 'Diabetic retinopathy, pre-proliferative', ar: 'ما قبل التكاثر',
      features: ['Cotton-wool spots (fluffy white patches of nerve-fibre infarct).', 'Venous beading and intraretinal microvascular abnormalities.', 'Many more haemorrhages, in several quadrants.'],
      differentials: ['Background retinopathy.', 'Hypertensive retinopathy, which also causes cotton-wool spots. Check the blood pressure.', 'Proliferative disease, which has new vessels.'],
      pearl: 'A specialist grading rule of thumb is the 4-2-1 pattern: haemorrhages in four quadrants, venous beading in two, IRMA in one. That level needs prompt ophthalmology, not a routine recall. No licence-clear photograph of venous beading was bundled; this view is an illustration.',
      photos: [] },
    { id: 'dr-pdr', organ: 'eye', redFlag: true, title: 'Proliferative diabetic retinopathy', ar: 'اعتلال تكاثري',
      features: ['New vessels on the disc or elsewhere: fine, leaky fronds.', 'Vitreous or preretinal haemorrhage. Fibrous bands later.', 'Vision can still be good until a bleed.'],
      differentials: ['Background exudates without new vessels.', 'A retinal vein occlusion.', 'Collateral vessels, which are less chaotic than neovascular fronds.'],
      pearl: 'Urgent ophthalmology. Do not send this back to routine screening. A sudden shower of floaters can be a vitreous haemorrhage.',
      photos: [
        { src: 'assets/img/fundus-dr-pdr-nei.jpg', caption: 'NEI label: proliferative retinopathy, abnormal new vessels and scar tissue on the retina. Reference EDA01. Public domain.', credit: 'nei-pdr' }
      ] },
    { id: 'dr-mac', organ: 'eye', redFlag: true, title: 'Diabetic maculopathy', ar: 'اعتلال البقعة السكري',
      features: ['Hard exudates or thickening at the macula.', 'A ring of exudates (circinate) points at a leak.', 'Sight is threatened even when there are no new vessels.'],
      differentials: ['Drusen of age-related macular degeneration.', 'Background retinopathy that spares the macula.', 'A cherry-red spot, which is pale retina around a red fovea, not yellow exudate.'],
      pearl: 'Do not file maculopathy as routine screening. Refer promptly. Asking the patient to read a chart does not replace looking at the macula. New distortion needs urgent review.',
      photos: [
        { src: 'assets/img/fundus-dr-mac-nei.jpg', caption: 'NEI diabetic macular edema, reference EDA04. The word PRETREATMENT is printed on the original image. Public domain.', credit: 'nei-mac' }
      ] },
    { id: 'htn', organ: 'eye', title: 'Hypertensive retinopathy', ar: 'اعتلال الشبكية بفرط الضغط',
      features: ['Chronic: narrow arterioles, arteriovenous nipping, copper or silver wiring.', 'Acute: flame haemorrhages, cotton-wool spots, and sometimes a swollen disc.'],
      differentials: ['Diabetic retinopathy (blots and hard exudates).', 'Papilloedema from raised intracranial pressure. The blood pressure distinguishes the emergency.', 'Retinal vein occlusion.'],
      pearl: 'Measure the blood pressure before you name a swollen disc. Malignant hypertension is an emergency. Chronic change on a single photograph can be subtle, so a normal-looking still does not clear the patient if the pressure is high.',
      photos: [
        { src: 'assets/img/fundus-htn-wood.jpg', caption: 'Published as hypertensive retinopathy. Chronic arteriolar change can be subtle on one still; the florid signs are in the illustration. Frank Wood, CC BY 3.0.', credit: 'wood-htn' }
      ] },
    { id: 'papilloedema', organ: 'eye', redFlag: true, title: 'Papilloedema', ar: 'وذمة حليمة العصب البصري',
      features: ['The disc is swollen and hyperaemic. Margins blur.', 'Flame or splinter haemorrhages. The cup is buried.', 'Usually both eyes when the cause is raised intracranial pressure.'],
      differentials: ['Malignant hypertension.', 'Optic neuritis or ischaemic optic neuropathy (often one eye).', 'A buried drusen of the disc, which is not an emergency but is not this picture.'],
      pearl: 'Bilateral disc swelling is same-day until it is explained. Check the blood pressure first. One swollen disc has a different list. You will not reliably see venous pulsation with a direct ophthalmoscope, so do not hang the decision on that.',
      photos: [
        { src: 'assets/img/fundus-papilloedema-trobe.jpg', caption: 'Swollen optic disc from raised intracranial pressure. Jonathan Trobe MD, University of Michigan Kellogg Eye Center, CC BY 3.0. The file is small.', credit: 'trobe-pap' },
        { src: 'assets/img/fundus-papilloedema-bansal.jpg', caption: 'Authors’ caption: severe papilloedema, right eye. The disc is at the edge and the view is hazy. If you cannot see the disc, you have not examined it. Bansal, Dabbs and Long, CC BY 2.0.', credit: 'bansal-pap' }
      ] },
    { id: 'glaucoma', organ: 'eye', title: 'Glaucomatous cupping', ar: 'تقعر الزرق',
      features: ['The cup is large, often 0.6 or more, and the rim is thin.', 'The cup may be vertical. Vessels bend at the rim (bayoneting).', 'Asymmetry of 0.2 or more between the eyes, or a small haemorrhage on the disc, matters.'],
      differentials: ['A physiological large cup with a healthy rim and normal pressure work-up.', 'Optic atrophy (the whole disc is pale, not just a large cup).', 'Papilloedema, which is a small or buried cup, not a large one.'],
      pearl: 'Refer. Do not start pressure-lowering drops from a picture. Acute angle closure is a different disease: a painful red eye, a mid-dilated pupil, and headache. That one does not wait for a clinic letter.',
      photos: [] },
    { id: 'crao', organ: 'eye', redFlag: true, title: 'Central retinal artery occlusion', ar: 'انسداد الشريان المركزي',
      features: ['Sudden painless loss of vision in one eye.', 'The retina is pale and the arteries are thin. The fovea stays red: the cherry-red spot.', 'Sometimes the blood column in the arteries is broken into boxes.'],
      differentials: ['Central retinal vein occlusion (haemorrhagic, not pale).', 'Optic neuritis (the retina is not pale like this).', 'A macular hole or scar, which is not an acute pale retina.'],
      pearl: 'Treat the pathway as a stroke pathway and write down the time of onset. This simulator cannot time a treatment window and does not authorise delay. No licence-clear photograph was bundled; the view is an illustration.',
      photos: [] },
    { id: 'crvo', organ: 'eye', redFlag: true, title: 'Central retinal vein occlusion', ar: 'انسداد الوريد المركزي',
      features: ['Dilated, tortuous veins.', 'Haemorrhages in all four quadrants: “blood and thunder”.', 'Cotton-wool spots and disc swelling may be there. Vision drops, but the retina is not pale.'],
      differentials: ['Central retinal artery occlusion.', 'Diabetic retinopathy, which is usually less explosive and has exudates.', 'A branch vein occlusion, limited to one sector.'],
      pearl: 'Check blood pressure and glucose the same day and arrange urgent ophthalmology. Neovascular complications come later. This is not the pale retina of an artery occlusion.',
      photos: [
        { src: 'assets/img/fundus-crvo-werner.jpg', caption: 'Central retinal vein occlusion. Panel a is the colour fundus; panel b is a fluorescein angiogram. Both panels kept. Resized and JPEG-compressed for offline phones; not cropped. Werner and colleagues, CC BY 4.0.', credit: 'werner-crvo' }
      ] },
    { id: 'atrophy', organ: 'eye', title: 'Optic atrophy', ar: 'ضمور العصب البصري',
      features: ['The disc is pale, sometimes chalky.', 'Margins are usually sharp, unlike papilloedema.', 'Vessels may be thin.'],
      differentials: ['A large physiological cup (the rim is still pink).', 'End-stage papilloedema, which was swollen first.', 'A very pale glaucomatous cup.'],
      pearl: 'Pale is a sign, not a diagnosis. It needs a cause: previous neuritis, compression, ischaemia, injury, or glaucoma. Compare the other eye and ask about vision. Refer.',
      photos: [] },
    { id: 'amd', organ: 'eye', title: 'Drusen and age-related macular degeneration', ar: 'براريق وتنكس بقعي',
      features: ['Yellow deposits at the macula, under the retina.', 'They are rounder and softer than waxy hard exudates.', 'The patient may be well, or may notice distortion and a central blur.'],
      differentials: ['Diabetic hard exudates, often in a ring around a leak.', 'A macular hole.', 'Drusen of the optic disc, which are on the disc, not the macula.'],
      pearl: 'New distortion needs prompt review. This page does not separate wet from dry disease; that needs a real macular exam. An Amsler grid is a home warning, not a diagnosis. No licence-clear drusen photograph was bundled.',
      photos: [] }
  ],

  anatomy: {
    ear: [
      { id: 'flaccida', name: 'Pars flaccida', text: 'The small, slightly pinker part above the lateral process of the malleus. Retraction and keratin here are where you look for cholesteatoma.' },
      { id: 'tensa', name: 'Pars tensa', text: 'Most of the drum. It is the part that bulges in acute otitis media and that carries a central perforation.' },
      { id: 'process', name: 'Lateral process', text: 'The short white knob at the top of the malleus handle. It becomes obvious when the drum is retracted.' },
      { id: 'handle', name: 'Handle of the malleus', text: 'The white strut running down the drum toward the umbo. In a right ear it leans slightly; use it to know which way is anterior.' },
      { id: 'umbo', name: 'Umbo', text: 'Where the tip of the handle meets the drum. The cone of light starts here.' },
      { id: 'cone', name: 'Cone of light', text: 'A triangular reflection anteroinferior to the umbo. About 5 o’clock on the right and 7 o’clock on the left. It disappears when the drum bulges or is dull.' },
      { id: 'annulus', name: 'Annulus', text: 'The fibrocartilaginous rim where the drum meets the canal. A perforation that reaches it, or an attic defect, is more worrying than a small central hole.' }
    ],
    eye: [
      { id: 'disc', name: 'Optic disc', text: 'The optic nerve head. Nasal to the macula. Look at the margin, the colour, and the cup. Sharp, yellow-pink, and similar in both eyes is the pattern you want.' },
      { id: 'cup', name: 'Optic cup', text: 'The pale centre. Report it as a fraction of the disc (cup:disc). A jump in that fraction, or a difference between the eyes, matters more than one lonely number.' },
      { id: 'artery', name: 'Artery', text: 'Brighter and narrower than the vein beside it. Arteries do not pulsate in a way you can use; veins sometimes show spontaneous pulsation at the disc.' },
      { id: 'vein', name: 'Vein', text: 'Darker and wider. In vein occlusion they become dilated and tortuous, with blood throughout the retina.' },
      { id: 'crossing', name: 'Arteriovenous crossing', text: 'Where an artery crosses a vein. Nipping, with the vein pinched or banked, is a chronic hypertensive sign.' },
      { id: 'macula', name: 'Macula', text: 'Temporal to the disc, between the arcades, a darker patch about one disc-diameter across. Look here last: the light is uncomfortable and the pupil constricts.' },
      { id: 'fovea', name: 'Fovea', text: 'The centre of the macula. A tiny reflex is normal in younger people. A cherry-red spot here, in a pale retina, is arterial occlusion.' }
    ]
  },

  technique: {
    ear: [
      { icon: 'sit', title: 'tEar1', body: 'Tell the patient what you are about to do. Sit at the same height. A young child sits on a parent’s lap, held steady, with the head against the parent’s chest. Look in the well ear first if one ear is sore, so you learn their normal drum.' },
      { icon: 'spec', title: 'tEar2', body: 'Use the largest speculum that will pass the outer canal. A tiny speculum gives a keyhole and hurts if it is pushed deep. 4 mm is a common adult size; a child often needs 2.5 or 3 mm. The 5 mm speculum in this simulator is deliberately large for a child.' },
      { icon: 'hold', title: 'tEar3', body: 'Hold the otoscope like a pen, not a hammer. Brace the hand that holds it against the patient’s head, so if they move, the speculum moves with them. Your other hand pulls the pinna.' },
      { icon: 'pinna', title: 'tEar4', body: 'The canal bends. In an adult, pull the pinna up and back. In a child, pull it down and back. The wrong direction only partly opens the view. In the scope, try both and watch the canal wall.' },
      { icon: 'aim', title: 'tEar5', body: 'Slide the speculum into the outer third only. Aim slightly toward the nose. Stop if it hurts. You are inspecting the canal on the way in, then the drum: colour, position, landmarks, and the attic.' },
      { icon: 'bulb', title: 'tEar6', body: 'A pneumatic bulb tests mobility when the drum is intact and you can see it. A normal drum flicks. Pus or effusion holds it still. A grommet vents the pressure. A perforation does not hold pressure: do not insufflate hard, and never irrigate a hole.' },
      { icon: 'warn', title: 'tEar7', body: 'Safety. Wax means you have not seen the drum. Do not syringe if a perforation, grommet, or ear surgery is possible. Attic keratin or a returning crust is a cholesteatoma until ENT says otherwise. A button battery is an emergency. Facial weakness, vertigo, or a sick diabetic with canal granulation does not go home on routine drops.' }
    ],
    eye: [
      { icon: 'dim', title: 'tEye1', body: 'Dim the room. A bright room keeps the pupil small. Tell the patient you will come very close, and ask them to look at a fixed point in the distance with the other eye.' },
      { icon: 'hand', title: 'tEye2', body: 'Right eye, right hand, your right eye. Left eye, left hand, your left eye. Stand on the side you are examining. The simulator warns you when the hand and the eye do not match; it still lets you look, because the lesson is the mismatch, not a locked screen.' },
      { icon: 'reflex', title: 'tEye3', body: 'Start at arm’s length and find the red reflex, the same glow you use in a child for the Brückner test. An absent or white reflex is itself a finding. Do not skip this and dive in.' },
      { icon: 'close', title: 'tEye4', body: 'Come in along the reflex from about 15 degrees temporal, until your forehead is close to theirs. If you lose the reflex, go back out and find it again. In the simulator, “Move closer” is that approach. A bright light shrinks an undilated pupil; dilating drops hold it open.' },
      { icon: 'focus', title: 'tEye5', body: 'The dioptre wheel focuses. This model is sharp at 0, like an emmetropic eye seen by an emmetropic doctor without glasses. In life you dial for your eye and theirs. Turn until vessels are crisp. Plus and minus both blur; the direction tells you which way you overshot.' },
      { icon: 'vessel', title: 'tEye6', body: 'You will usually meet a vessel before the disc. Follow it as it gets larger. Branching gets wider toward the disc and narrower toward the periphery. Do not wander at random.' },
      { icon: 'disc', title: 'tEye7', body: 'At the disc, look at the margin, the colour, and the cup as a fraction of the disc. Then the arcades and the crossings. The macula is last: ask the patient to look at the light. A direct ophthalmoscope through an undilated pupil is a small window. Not seeing the disc is not a normal exam.' },
      { icon: 'warn', title: 'tEye8', body: 'Safety. Sudden painless vision loss with a pale retina is a stroke pathway: note the time. A blood-and-thunder fundus is a vein occlusion: blood pressure and glucose the same day, urgent ophthalmology. Bilateral disc swelling is same-day, and the blood pressure is the first measurement, because malignant hypertension looks the same. Do not send proliferative diabetic changes back to routine screening.' }
    ]
  },

  techTitles: {
    tEar1: { en: 'Position and explain', ar: 'الوضعية والشرح' },
    tEar2: { en: 'Choose the speculum', ar: 'اختر القمع' },
    tEar3: { en: 'Hold it like a pen', ar: 'أمسكه كالقلم' },
    tEar4: { en: 'Pull the pinna', ar: 'شدّ الصيوان' },
    tEar5: { en: 'Enter the outer canal only', ar: 'ادخل الثلث الخارجي فقط' },
    tEar6: { en: 'Pneumatic otoscopy', ar: 'التنظير مع النفخ' },
    tEar7: { en: 'Safety and pitfalls', ar: 'السلامة والمزالق' },
    tEye1: { en: 'Dim the room', ar: 'أظلم الغرفة' },
    tEye2: { en: 'Right eye, right hand', ar: 'العين اليمنى باليد اليمنى' },
    tEye3: { en: 'Find the red reflex first', ar: 'ابدأ بالمنعكس الأحمر' },
    tEye4: { en: 'Come in along the reflex', ar: 'اقترب على امتداد المنعكس' },
    tEye5: { en: 'Focus with the dioptre wheel', ar: 'اضبط التركيز بعجلة الديوبتر' },
    tEye6: { en: 'Follow a vessel to the disc', ar: 'تتبّع وعاءً إلى القرص' },
    tEye7: { en: 'Disc, vessels, macula last', ar: 'القرص ثم الأوعية والبقعة أخيرًا' },
    tEye8: { en: 'Safety and pitfalls', ar: 'السلامة والمزالق' }
  },

  quiz: [
    { id: 'q-aom', must: true, organ: 'ear', finding: 'aom', photo: 'assets/img/tm-aom-hawke.jpg',
      stem: 'This drum is bulging and opaque, with dilated vessels. The author’s caption describes creamy mucopurulent exudate in the middle ear. The best reading is:',
      options: ['Acute otitis media', 'Otitis media with effusion', 'Tympanosclerosis', 'A normal drum'],
      answer: 0,
      explain: 'Bulging plus opacity is the key otoscopic sign of acute otitis media. Redness alone, especially in a crying child, is not enough. Effusion does not bulge like this. Give analgesia, and follow the local antibiotic guideline if you treat. No dose is given here.' },
    { id: 'q-ome', must: true, organ: 'ear', finding: 'ome', photo: 'assets/img/tm-ome-amber.jpg',
      stem: 'The drum is not bulging. There is amber fluid behind it. This pattern is:',
      options: ['Otitis media with effusion', 'Acute otitis media', 'Otitis externa', 'A grommet'],
      answer: 0,
      explain: 'Fluid behind a drum that is not acutely bulging is otitis media with effusion. It is not an antibiotic diagnosis by itself. Watch hearing. An attic retraction would be a different, more worrying finding.' },
    { id: 'q-perf', must: true, organ: 'ear', finding: 'perf', photo: 'assets/img/tm-perf-hawke.jpg',
      stem: 'There is a hole in the drum after a slap. Which action is unsafe?',
      options: ['Irrigating the ear', 'Keeping the ear dry', 'Asking about vertigo and facial movement', 'Referring if hearing has dropped sharply'],
      answer: 0,
      explain: 'Do not irrigate a perforation, and do not use ototoxic drops unless a clinician who can see the ear has advised them. Many traumatic holes heal, but vertigo or facial weakness needs same-day care. This is Hawke’s photograph of a slap injury.' },
    { id: 'q-wax', must: true, organ: 'ear', finding: 'wax', photo: '',
      stem: 'Original illustration, not a photograph. Wax fills the canal and the drum is not seen. Which statement is right?',
      options: ['You have not examined the drum, so you cannot exclude acute otitis media or a perforation', 'This is otitis externa', 'Syringing is always safe', 'The cone of light is normal'],
      answer: 0,
      explain: 'An unseen drum is an incomplete exam. Do not syringe if a perforation, a grommet, or ear surgery is possible. Soften first. A button battery is not wax, and it is an emergency.' },
    { id: 'q-pap', must: true, organ: 'eye', finding: 'papilloedema', photo: 'assets/img/fundus-papilloedema-trobe.jpg',
      stem: 'The disc is swollen, the margin is blurred, and there are haemorrhages. In primary care, what comes first?',
      options: ['Measure the blood pressure now, and treat bilateral disc swelling as same-day until it is explained', 'Routine optometry in six months', 'Antibiotic ear drops', 'Reassure: a large cup is normal'],
      answer: 0,
      explain: 'This is papilloedema (Jonathan Trobe, CC BY). Malignant hypertension can look the same, so the blood pressure is the first measurement. Bilateral disc swelling is not a routine referral. A large cup is the opposite pattern.' },
    { id: 'q-dr', must: true, organ: 'eye', finding: 'dr-bg', photo: 'assets/img/fundus-dr-hao.jpg',
      stem: 'Hard exudates and small red lesions are scattered in this retina. The fairest primary-care reading is:',
      options: ['Diabetic retinopathy: arrange proper grading, and do not ignore the macula', 'A normal fundus', 'Central retinal artery occlusion', 'Send home: a cherry-red spot can wait'],
      answer: 0,
      explain: 'Photograph by Hao and colleagues, CC BY, panel A unmodified. Exudates and small red lesions are diabetic retinopathy until a grader says otherwise. Exudates near the macula are maculopathy and should not wait for a routine recall. Also optimise glucose, blood pressure, and lipids.' },
    { id: 'q-htn', must: true, organ: 'eye', finding: 'htn', photo: '',
      stem: 'Original illustration, not a photograph. Flame haemorrhages, cotton-wool spots, and nipping where an artery crosses a vein. What do you do first?',
      options: ['Measure the blood pressure now', 'Book routine diabetic eye screening in two years', 'Start steroid eye drops', 'Call it papilloedema and do not check the blood pressure'],
      answer: 0,
      explain: 'Those signs are hypertensive retinopathy. Disc swelling with a very high blood pressure is an emergency. A real photograph in the library (Frank Wood, CC BY) shows how chronic change can be much quieter than this illustration, so do not clear the patient on a subtle still if the pressure is high.' },
    { id: 'q-grommet', organ: 'ear', finding: 'grommet', photo: 'assets/img/tm-grommet.jpg',
      stem: 'A green tube with a lumen sits in the drum. This is:',
      options: ['A ventilation tube (grommet), which is supposed to be there', 'A traumatic perforation you should patch today', 'Cholesteatoma', 'Wax'],
      answer: 0,
      explain: 'OtoMatch tube image (AM115R.jpg), CC BY 4.0. Do not pull it out. The drum will not move normally to a pneumatic bulb, because the tube vents the pressure. Discharge through a grommet is common; follow local ENT advice.' },
    { id: 'q-chol', organ: 'ear', finding: 'cholesteatoma', photo: 'assets/img/tm-cholesteatoma-hawke.jpg',
      stem: 'White keratin debris sits in the upper drum, with a large perforation. The safe plan is:',
      options: ['Suspect cholesteatoma and refer to ENT', 'Syringe it as wax', 'Reassure: this is only tympanosclerosis', 'Give antibiotic drops and discharge'],
      answer: 0,
      explain: 'Hawke’s caption identifies this keratin as cholesteatoma. It is a red flag, not wax and not a flat chalk plaque. Refer. Complications include hearing loss, vertigo, facial weakness, and intracranial infection.' },
    { id: 'q-pdr', organ: 'eye', finding: 'dr-pdr', photo: 'assets/img/fundus-dr-pdr-nei.jpg',
      stem: 'The National Eye Institute labels this photograph proliferative retinopathy, with abnormal new vessels. The referral is:',
      options: ['Urgent ophthalmology, not routine screening', 'A normal disc, no action', 'Optic atrophy, review in a year', 'Ear drops'],
      answer: 0,
      explain: 'New vessels are proliferative diabetic retinopathy (NEI EDA01, public domain). A sudden shower of floaters can be a vitreous bleed. Do not send this back into a two-year recall.' },
    { id: 'q-mac', organ: 'eye', finding: 'dr-mac', photo: 'assets/img/fundus-dr-mac-nei.jpg',
      stem: 'Hard exudates cluster at the macula. The original image is labelled PRETREATMENT and the NEI calls it diabetic macular edema. The right urgency is:',
      options: ['Prompt ophthalmology, even though there may be no new vessels', 'Background change, recall in two years', 'Glaucoma drops tonight', 'A normal foveal reflex'],
      answer: 0,
      explain: 'Maculopathy threatens sight on its own. NEI EDA04, public domain. Do not wait for routine screening because you did not see neovascularisation.' },
    { id: 'q-crao', organ: 'eye', finding: 'crao', photo: '',
      stem: 'Original illustration. Sudden painless loss of vision in one eye. The retina is pale and the fovea is cherry red. You should:',
      options: ['Use a stroke pathway and record the time of onset', 'Book a routine glasses check', 'Give antibiotic drops', 'Call it a vein occlusion and review in a month'],
      answer: 0,
      explain: 'Central retinal artery occlusion is a stroke equivalent. This simulator cannot time a treatment window. A vein occlusion is haemorrhagic, not pale. No licence-clear CRAO photograph was bundled.' },
    { id: 'q-crvo', organ: 'eye', finding: 'crvo', photo: 'assets/img/fundus-crvo-werner.jpg',
      stem: 'Haemorrhages are scattered in all quadrants and the veins are dilated. Panel b is a fluorescein angiogram of the same figure. This is:',
      options: ['Central retinal vein occlusion', 'Central retinal artery occlusion', 'A normal fundus', 'Only drusen'],
      answer: 0,
      explain: '“Blood and thunder” is vein occlusion, not the pale retina of artery occlusion. Werner and colleagues, CC BY 4.0, figure unmodified. Check blood pressure and glucose the same day and arrange urgent ophthalmology.' },
    { id: 'q-cup', organ: 'eye', finding: 'glaucoma', photo: '',
      stem: 'Original illustration. The pale cup is about 0.8 of the disc and there is a small haemorrhage at the rim. The primary-care action is:',
      options: ['Refer. Do not start pressure-lowering drops from a picture', 'Reassure: a cup of 0.2 needs nothing', 'Call it papilloedema', 'These are macular drusen'],
      answer: 0,
      explain: 'A large cup, a thin rim, and a disc haemorrhage are glaucoma suspects. Asymmetry between the eyes matters. Acute angle closure is a different emergency: a painful red eye and a mid-dilated pupil. No permissive photograph with a stated cup ratio was bundled, so this question uses a drawing.' }
  ],

  grade: [
    { photo: 'assets/img/fundus-dr-hao.jpg', caption: 'Hao and colleagues, CC BY 4.0.',
      stem: 'Exudates and small red lesions. Which grade fits this still?',
      options: ['Background diabetic retinopathy', 'Proliferative diabetic retinopathy', 'Normal fundus', 'Central retinal artery occlusion'],
      answer: 0,
      explain: 'Hard exudates and small red lesions without obvious new vessels fit background (non-proliferative) disease. You still have to look at the macula before you choose a recall interval.' },
    { photo: 'assets/img/fundus-dr-pdr-nei.jpg', caption: 'NEI EDA01, public domain.',
      stem: 'The NEI caption is proliferative retinopathy. What do you see that changes the urgency?',
      options: ['New vessels', 'A normal foveal reflex only', 'A pale disc of optic atrophy', 'A ventilation tube'],
      answer: 0,
      explain: 'New vessels make it proliferative. That is urgent ophthalmology, not routine screening.' },
    { photo: 'assets/img/fundus-dr-mac-nei.jpg', caption: 'NEI EDA04, public domain. The pretreatment label is part of the original.',
      stem: 'Exudates surround the macula. Even without new vessels, this is:',
      options: ['Diabetic maculopathy', 'A normal macula', 'Glaucomatous cupping', 'Optic atrophy'],
      answer: 0,
      explain: 'Maculopathy threatens reading vision and needs prompt ophthalmology. It can occur without proliferative disease.' }
  ],

  cases: [
    { id: 'aom-child', organ: 'ear', finding: 'aom', ready: 'ear', aim: 'umbo',
      title: 'Fever and ear tugging',
      who: '2-year-old, one day of fever 38.2°C, tugging the right ear, still drinking. Pain is not severe and has not lasted 48 hours. One ear only.',
      setup: { age: 'child', traction: 'none', depth: 18, side: 'right', light: 62, battery: false, zoom: 1.15, speculum: 3 },
      options: [
        'Analgesia, and watchful waiting or a delayed antibiotic if you can review the child',
        'Antibiotic ear drops, as for otitis externa',
        'Immediate antibiotics are required for every febrile toddler with a red ear'
      ],
      answer: 0,
      guideline: 'NICE NG91 (acute otitis media: antimicrobial prescribing) and the AAP 2013 guideline (Lieberthal et al., Pediatrics).',
      explain: 'The drum has to be bulging before you call this acute otitis media. This child is about 24 months, unilateral, and not severe (temperature under 39°C, pain under 48 hours, no perforation). Both NG91 and the AAP allow no antibiotic or a delayed antibiotic plus analgesia when review is safe. Immediate antibiotics are more likely if the child is systemically very unwell, has otorrhoea, or is under 2 with infection in both ears, or if pain is severe or the temperature is 39°C or higher. This simulator does not give a dose. Local policy wins if it differs.' },
    { id: 'ome-child', organ: 'ear', finding: 'ome', ready: 'ear', aim: 'umbo',
      title: 'Muffled hearing, no fever',
      who: '5-year-old, muffled hearing for six weeks. No fever, no pain. The drum is intact with an amber fluid level.',
      setup: { age: 'child', traction: 'none', depth: 22, side: 'right', light: 60, battery: false, zoom: 1.1, speculum: 3 },
      options: [
        'No antibiotics. Check hearing. Refer if the fluid persists or hearing, speech, or school is affected',
        'A 5-day course of oral antibiotics, as for acute otitis media',
        'Syringe the ear today'
      ],
      answer: 0,
      guideline: 'NICE NG233 (otitis media with effusion under 12 years).',
      explain: 'NG233 advises against antibiotics, steroids, antihistamines, and decongestants for otitis media with effusion. Arrange a hearing assessment and refer if hearing, speech, development, or schooling is affected, or the effusion does not settle. Do not syringe a drum you have not proved to be intact.' },
    { id: 'oe-swim', organ: 'ear', finding: 'oe', ready: 'always', aim: 'umbo',
      title: 'Ear pain after swimming',
      who: '28-year-old, pain and dull hearing after swimming. The tragus is tender. The canal is swollen with debris. You only glimpse the drum.',
      setup: { age: 'adult', traction: 'none', depth: 48, side: 'right', light: 55, battery: false, zoom: 1.2, speculum: 4 },
      options: [
        'Topical canal treatment and keep the ear dry. Avoid aminoglycoside drops until you are sure the drum is intact',
        'Oral antibiotics alone, and no drops',
        'Syringe the debris out today'
      ],
      answer: 0,
      guideline: 'NICE Clinical Knowledge Summary: otitis externa.',
      explain: 'Otitis externa is a canal disease. First-line treatment is topical (acetic acid, or a topical antibiotic with or without a steroid), not oral antibiotics, unless infection is spreading or the person is systemically unwell. Do not use an aminoglycoside if the drum may be perforated. Do not syringe an infected, swollen canal. A person with diabetes and severe pain or granulation needs same-day ENT review for malignant otitis externa.' },
    { id: 'perf-slap', organ: 'ear', finding: 'perf', ready: 'ear', aim: 'umbo',
      title: 'Hearing down after a slap',
      who: '16-year-old, slapped on the ear yesterday. Hearing is down. No vertigo, no facial weakness. There is a hole in the drum.',
      setup: { age: 'adult', traction: 'none', depth: 20, side: 'left', light: 64, battery: false, zoom: 1.15, speculum: 4 },
      options: [
        'Keep the ear dry. Do not irrigate. Review hearing. Same-day care if vertigo or facial weakness appears',
        'Syringe the ear and prescribe aminoglycoside drops',
        'Remove a grommet that is not there'
      ],
      answer: 0,
      guideline: 'NICE Clinical Knowledge Summary: perforated tympanic membrane. Many traumatic holes heal; water and ototoxic drops are the hazards.',
      explain: 'Do not irrigate a perforation and do not put potentially ototoxic drops in unless a clinician who can see the ear has chosen them. Keep the ear dry. Most slap perforations heal. Vertigo or facial weakness is same-day, not a routine review.' },
    { id: 'wax-aid', organ: 'ear', finding: 'wax', ready: 'always', aim: 'umbo',
      title: 'Blocked hearing aid',
      who: '74-year-old hearing-aid user. The ear feels blocked. Wax fills the canal and the drum is not seen. You do not yet know about previous perforation or ear surgery.',
      setup: { age: 'adult', traction: 'up', depth: 50, side: 'right', light: 50, battery: false, zoom: 1.2, speculum: 4 },
      options: [
        'The drum has not been examined. Soften the wax. Do not syringe until perforation, a grommet, and ear surgery are excluded',
        'Syringe now, without asking about the drum',
        'This is attic cholesteatoma. Review in a year'
      ],
      answer: 0,
      guideline: 'NICE Clinical Knowledge Summary: earwax.',
      explain: 'An unseen drum is an incomplete exam, so acute otitis media and a perforation are not excluded. NICE advises softening drops, and irrigation is not appropriate if the drum is perforated, there is a grommet, or there has been ear surgery. A button battery is an emergency, not wax. Cholesteatoma is white keratin in the attic, not a brown plug.' },
    { id: 'dr-review', organ: 'eye', finding: 'dr-mac', ready: 'eye', aim: 'fovea',
      title: 'Diabetic annual review',
      who: '58-year-old with type 2 diabetes, no visual complaint, attending for annual review. Hard exudates sit at the macula.',
      setup: { approach: 12, dioptre: 4, dilated: false, side: 'right', hand: 'right', light: 70, battery: false, zoom: 1.2 },
      options: [
        'Referable maculopathy. Do not leave this to the next routine screening recall',
        'Normal fundus. Recall in two years',
        'Start steroid eye drops and discharge'
      ],
      answer: 0,
      guideline: 'NICE NG28 (type 2 diabetes: adults should be in a retinal screening programme) and the NHS Diabetic Eye Screening Programme, where maculopathy (M1) and proliferative disease (R3) are referable.',
      explain: 'Exudates at the macula can threaten reading vision without any new vessels. That is referable maculopathy, not a routine recall. Proliferative disease is more urgent still. Optimise glucose, blood pressure, and lipids, and do not invent a recall interval if you are not the screening service.' },
    { id: 'htn-head', organ: 'eye', finding: 'papilloedema', ready: 'eye', aim: 'disc',
      title: 'Headache and a very high blood pressure',
      who: '46-year-old with a headache. Blood pressure is 210/120. The disc is swollen, with blurred margins and haemorrhages.',
      setup: { approach: 14, dioptre: 3, dilated: false, side: 'right', hand: 'left', light: 75, battery: false, zoom: 1.15 },
      options: [
        'Same-day emergency care. This pressure with papilloedema or retinal haemorrhage is a hypertensive emergency',
        'Routine ophthalmology in six weeks',
        'Diagnose migraine and send the patient home'
      ],
      answer: 0,
      guideline: 'NICE NG136 (hypertension in adults): clinic blood pressure of 180/120 or higher with retinal haemorrhage or papilloedema needs same-day assessment.',
      explain: 'Measure the blood pressure before you name a swollen disc. At 210/120 with papilloedema this is a hypertensive emergency, not a routine eye clinic. If the pressure were normal, bilateral disc swelling would still be same-day for possible raised intracranial pressure. The hand warning is on because this setup starts you on the wrong hand: right eye, left hand.' },
    { id: 'crao-sudden', organ: 'eye', finding: 'crao', ready: 'eye', aim: 'fovea',
      title: 'Sudden painless loss of vision',
      who: '67-year-old, vision in the left eye dropped suddenly one hour ago. No pain. The retina is pale and the fovea is cherry red.',
      setup: { approach: 16, dioptre: 2, dilated: false, side: 'left', hand: 'left', light: 60, battery: false, zoom: 1.2 },
      options: [
        'Emergency stroke pathway. Write down the time the vision went',
        'Optician appointment next week',
        'Antibiotic eye drops'
      ],
      answer: 0,
      guideline: 'AHA/ASA scientific statement, 2021 (Mac Grory et al., Stroke): central retinal artery occlusion is an acute ischemic stroke. Use the local stroke pathway (NICE NG128 in the UK).',
      explain: 'A pale retina and a cherry-red spot with sudden painless monocular loss is central retinal artery occlusion until proved otherwise. That is a stroke pathway, and the onset time matters. This simulator cannot time a treatment window. A vein occlusion is haemorrhagic, not pale. No licence-clear CRAO photograph was bundled; the scope view is an illustration.' }
  ],

  credits: [
    { id: 'hawke-normal', file: 'assets/img/tm-normal-hawke.jpg', what: 'Normal right tympanic membrane', author: 'Michael Hawke MD', licence: 'CC BY 4.0', commercial: 'Yes, with attribution', url: 'https://commons.wikimedia.org/wiki/File:Normal_Tympanic_Membrane_Chorda_Tympani_Nerve_Visible.jpg', note: 'Local copy. Wikimedia thumbnail at about 1400 px wide. Not otherwise altered.' },
    { id: 'hawke-aom', file: 'assets/img/tm-aom-hawke.jpg', what: 'Bulging drum with mucopurulent exudate (file title: acute otitis media, stage of resolution)', author: 'Michael Hawke MD', licence: 'CC BY 4.0', commercial: 'Yes, with attribution', url: 'https://commons.wikimedia.org/wiki/File:Acute_Otitis_Media_Stage_of_Resolution.jpg', note: 'Local copy, about 1400 px wide. The simulator uses the author’s caption, not only the file title.' },
    { id: 'hawke-perf', file: 'assets/img/tm-perf-hawke.jpg', what: 'Traumatic perforation of the tympanic membrane', author: 'Michael Hawke MD', licence: 'CC BY 4.0', commercial: 'Yes, with attribution', url: 'https://commons.wikimedia.org/wiki/File:Traumatic_Perforation_of_the_Tympanic_Membrane.jpg', note: 'Local copy, about 1400 px wide.' },
    { id: 'hawke-chol', file: 'assets/img/tm-cholesteatoma-hawke.jpg', what: 'Cholesteatoma and large perforation, left ear', author: 'Michael Hawke MD', licence: 'CC BY 4.0', commercial: 'Yes, with attribution', url: 'https://commons.wikimedia.org/wiki/File:Cholesteatoma_and_large_perforation_left_ear.jpg', note: 'Local copy, about 1400 px wide.' },
    { id: 'hawke-attic', file: 'assets/img/tm-attic-hawke.jpg', what: 'Attic granulation suggesting cholesteatoma', author: 'Michael Hawke MD', licence: 'CC BY 4.0', commercial: 'Yes, with attribution', url: 'https://commons.wikimedia.org/wiki/File:Attic_Cholesteatoma.jpg', note: 'Local copy, about 1400 px wide. Caption kept as the author’s: granulation suggesting underlying cholesteatoma.' },
    { id: 'otomatch', file: 'assets/img/tm-ome-amber.jpg, tm-ome-retracted.jpg, tm-normal-otomatch.jpg, tm-grommet.jpg', what: 'OtoMatch eardrum set: effusion AM199L.jpg and AM186L.jpg, normal AM107L.jpg, tube AM115R.jpg', author: 'Seda Camalan, M. Khalid Khan Niazi, Aaron C. Moberly, Theodoros Teknos, Garth Essig, Charles Elmaraghy, Nazhat Taj-Schaal, Metin N. Gurcan', licence: 'CC BY 4.0', commercial: 'Yes, with attribution', url: 'https://zenodo.org/records/3595566', note: 'Four original JPEG files from the Zenodo record (concept DOI 10.5281/zenodo.3595566). Labels from “Image Names and Labels.xlsx”. The rest of the 445-image set was not bundled.' },
    { id: 'heilman-oe', file: 'assets/img/oe-heilman.jpg', what: 'Severe otitis externa, external photograph (not otoscopy)', author: 'James Heilman, MD', licence: 'CC BY 3.0', commercial: 'Yes, with attribution', url: 'https://commons.wikimedia.org/wiki/File:OtitisExterna10.JPG', note: 'Local copy, about 1400 px wide. Shown as an external view. The canal view in the scope is an illustration.' },
    { id: 'nei-normal', file: 'assets/img/fundus-normal-nei.jpg', what: 'Normal fundus, NEI EDA06', author: 'National Eye Institute, National Institutes of Health, USA', licence: 'Public domain (US government work)', commercial: 'Yes', url: 'https://commons.wikimedia.org/wiki/File:Fundus_photograph-normal_retina_EDA06.JPG', note: 'Original file is already small (900×630).' },
    { id: 'nei-bg', file: 'assets/img/fundus-dr-bg-nei.jpg', what: 'Background diabetic retinopathy, NEI EDA03', author: 'National Eye Institute, NIH', licence: 'Public domain (US government work)', commercial: 'Yes', url: 'https://commons.wikimedia.org/wiki/File:Fundus_retinopathy_EDA03.JPG', note: 'Changes in this still are subtle. The library says so.' },
    { id: 'nei-pdr', file: 'assets/img/fundus-dr-pdr-nei.jpg', what: 'Proliferative diabetic retinopathy, NEI EDA01', author: 'National Eye Institute, NIH', licence: 'Public domain (US government work)', commercial: 'Yes', url: 'https://commons.wikimedia.org/wiki/File:Fundus_Proliferative_retinopathy_EDA01.JPG', note: 'Used with the NEI caption.' },
    { id: 'nei-mac', file: 'assets/img/fundus-dr-mac-nei.jpg', what: 'Diabetic macular edema, NEI EDA04', author: 'National Eye Institute, NIH', licence: 'Public domain (US government work)', commercial: 'Yes', url: 'https://commons.wikimedia.org/wiki/File:Fundus_Diabetic_macular_edema_EDA04.JPG', note: 'The word PRETREATMENT is part of the original image.' },
    { id: 'hao-dr', file: 'assets/img/fundus-dr-hao.jpg', what: 'Diabetic retinopathy with hard exudates, microaneurysms, and small haemorrhages', author: 'Shaofeng Hao, Changyan Liu, Na Li, Yanrong Wu, Dongdong Li, Qingyue Gao, Ziyou Yuan, Guanyan Li, Huilin Li, Jianzhou Yang, Shengfu Fan', licence: 'CC BY 4.0', commercial: 'Yes, with attribution', url: 'https://commons.wikimedia.org/wiki/File:Fundus_-_diabetic_retinopathy.png', note: 'Panel letter A kept. Local copy scaled to 1200 px and JPEG-compressed. Not cropped or retouched.' },
    { id: 'wood-htn', file: 'assets/img/fundus-htn-wood.jpg', what: 'Photograph published as hypertensive retinopathy', author: 'Frank Wood', licence: 'CC BY 3.0', commercial: 'Yes, with attribution', url: 'https://commons.wikimedia.org/wiki/File:Hypertensiveretinopathy.jpg', note: 'Local copy, about 1400 px wide. Chronic signs on this still are subtle; florid signs are illustrated separately and labelled as such.' },
    { id: 'trobe-pap', file: 'assets/img/fundus-papilloedema-trobe.jpg', what: 'Papilloedema', author: 'Jonathan Trobe, M.D., University of Michigan Kellogg Eye Center', licence: 'CC BY 3.0', commercial: 'Yes, with attribution', url: 'https://commons.wikimedia.org/wiki/File:Papilledema.jpg', note: 'Original file is only 277×266 pixels.' },
    { id: 'bansal-pap', file: 'assets/img/fundus-papilloedema-bansal.jpg', what: 'Severe papilloedema, right eye', author: 'Shveta Bansal, Timothy Dabbs, Vernon Long. Journal of Medical Case Reports 2008;2:86', licence: 'CC BY 2.0', commercial: 'Yes, with attribution', url: 'https://commons.wikimedia.org/wiki/File:Fundal_photograph_showing_severe_papilloedema_in_the_right_eye.jpg', note: 'Hazy peripheral view. Included to show that a real photograph is not always a textbook frame.' },
    { id: 'werner-crvo', file: 'assets/img/fundus-crvo-werner.jpg', what: 'Central retinal vein occlusion, colour fundus and fluorescein angiogram', author: 'Jens U. Werner, Felix Böhm, Gabriele E. Lang, Jens Dreyhaupt, Gerhard K. Lang, Christian Enders', licence: 'CC BY 4.0', commercial: 'Yes, with attribution', url: 'https://commons.wikimedia.org/wiki/File:Fondo_de_ojo_Ostrucci%C3%B3n_Vena_central.png', note: 'Two-panel figure. Panel b is fluorescein angiography. Local copy scaled to 1200 px and JPEG-compressed. Not cropped.' },
    { id: 'fonts', file: 'assets/fonts/', what: 'Noto Sans and Noto Naskh Arabic', author: 'Google', licence: 'SIL Open Font License 1.1', commercial: 'Yes. The fonts may be bundled with software. They may not be sold by themselves.', url: 'https://github.com/notofonts/noto-fonts', note: 'Files copied unmodified. Full text in assets/fonts/OFL.txt.' },
    { id: 'illustrations', file: 'drawn in the browser by assets/draw.js', what: 'All scope views, technique icons, and any finding without a photograph', author: 'Original work for this simulator', licence: 'Original illustration, not a photograph of a patient', commercial: 'These drawings were made for this project.', url: '', note: 'Labelled “Original illustration” on screen. They are teaching diagrams, not diagnostic images.' }
  ]
};

function findingById(id) {
  for (var i = 0; i < CONTENT.findings.length; i++) if (CONTENT.findings[i].id === id) return CONTENT.findings[i];
  return null;
}
