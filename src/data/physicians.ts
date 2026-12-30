export interface Physician {
  id: string;
  slug: string;
  name: string;
  role: string;
  title: string;
  photo: string;
  bio: string;
  credentials: string[];
  location: string;
  categories: string[];
  featured?: boolean;
  /** Public CV in /public/cv. Add only with the doctor's own OK, after contact details are removed. */
  cv?: string;
}

export const SPECIALTIES = [
  { slug: 'anesthesiology', name: 'Anesthesiology' },
  { slug: 'critical-care', name: 'Critical Care' },
  { slug: 'emergency-medicine', name: 'Emergency Medicine' },
  { slug: 'epilepsy', name: 'Epilepsy' },
  { slug: 'family-medicine', name: 'Family Medicine' },
  { slug: 'gastroenterology', name: 'Gastroenterology' },
  { slug: 'internal-medicine', name: 'Internal Medicine' },
  { slug: 'interventional-spine', name: 'Interventional Spine' },
  { slug: 'neurocritical-care', name: 'Neurocritical Care' },
  { slug: 'neuroimmunology', name: 'Neuroimmunology' },
  { slug: 'neurology', name: 'Neurology' },
  { slug: 'neuromuscular-medicine', name: 'Neuromuscular Medicine' },
  { slug: 'neurosurgery', name: 'Neurosurgery' },
  { slug: 'orthopedic-surgery', name: 'Orthopedic Surgery' },
  { slug: 'pediatric-neurology', name: 'Pediatric Neurology' },
  { slug: 'pharmacy', name: 'Pharmacy' },
  { slug: 'physical-medicine-rehabilitation', name: 'Physical Medicine and Rehabilitation' },
  { slug: 'radiology', name: 'Radiology' },
  { slug: 'spinal-cord-injury', name: 'Spinal Cord Injury' },
  { slug: 'spine-surgery', name: 'Spine Surgery' },
  { slug: 'stroke-vascular-neurology', name: 'Stroke and Vascular Neurology' },
  { slug: 'urology', name: 'Urology' },
  { slug: 'vascular-surgery', name: 'Vascular Surgery' },
  { slug: 'wilderness-medicine', name: 'Wilderness Medicine' },
] as const;

export type SpecialtySlug = (typeof SPECIALTIES)[number]['slug'];

export const US_STATES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA',
  'HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
  'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ',
  'NM','NY','NC','ND','OH','OK','OR','PA','RI','SC',
  'SD','TN','TX','UT','VT','VA','WA','WV','WI','WY','DC',
] as const;

export const CASE_TYPE_OPTIONS = [
  'Medical Malpractice',
  'Personal Injury',
  'IME (Independent Medical Examination)',
  'Workers\' Compensation',
  'Product Liability',
  'Criminal',
] as const;

export const physicians: Physician[] = [
  {
    id: '1',
    slug: 'abhi-kapuria',
    name: 'Abhi Kapuria, MD',
    role: 'Neurologist',
    title: 'CEO & Co-founder',
    photo: '/team_kapuria.png',
    cv: '/cv/abhi-kapuria-cv.pdf',
    bio: `Dr. Kapuria is a double board-certified neurologist in general neurology and clinical neurophysiology/epilepsy. He completed his residency and fellowship training at Duke University after completing medical school at Emory. His bachelor's degree is in Cognitive Neuroscience from Washington University in St. Louis.

He is uniquely qualified to provide expert witness testimony and consultations on a wide range of neurological disorders with research on topics related to epilepsy and neurophysiology in peer-reviewed journals. He is also currently a director for graduate medical education and physician development.

His expertise ranges from emergency medicine to ICU-level care including advanced techniques used for diagnosis, treatment, and prognostication.`,
    credentials: ['Duke University Fellowship', 'Emory Medical School', 'Double Board Certified'],
    location: 'North Carolina',
    categories: ['neurology', 'epilepsy'],
    featured: true,
  },
  {
    id: '2',
    slug: 'ovais-inamullah',
    name: 'Ovi Inamullah, MD',
    role: 'Neurologist',
    title: 'CMO & Co-founder',
    photo: '/team_inamullah.png',
    bio: `Dr. Inamullah is a double board-certified vascular neuro-hospitalist with legal expertise and numerous grant, research, and writing awards. He completed his post-graduate training at Duke University.

He has extensive experience in managing patients with acute neurological emergencies, including stroke, hemorrhage, seizures, head injury, migraine, neuroinflammation, and spinal cord issues.

His legal expertise allows him to better understand patients' rights and ensure that they are fully informed about their treatment options. His research and writing awards demonstrate his commitment to advancing the field of neurology.`,
    credentials: ['Duke University Training', 'Double Board Certified', 'Vascular Neurology'],
    location: 'North Carolina',
    categories: ['neurology', 'stroke-vascular-neurology'],
    featured: true,
  },
  {
    id: '3',
    slug: 'jordan-newmark',
    name: 'Jordan Newmark, MD QME',
    role: 'Anesthesiologist',
    title: 'Ancillary Physician Partner for IME',
    photo: '/team_newmark.png',
    bio: `Dr. Newmark is an ABA, double board certified Anesthesiologist and Pain Medicine Physician with 10 years of medicolegal experience. He is President & CEO of E&S Newmark Consulting and remains an Adjunct Clinical Associate Professor at Stanford University. He has authored multiple journal articles and book chapters with numerous awards from the American Academy of Pain Medicine, Stanford University, and Alameda Health System.

Dr. Newmark received his MD from Temple University (Katz) School of Medicine, completed an internal medicine internship at Drexel, anesthesiology residency at Harvard Medical School/Massachusetts General Hospital, and pain medicine fellowship at Stanford University where he served as Chief Fellow. He performs qualified medical evaluations (QME) and independent medical evaluations (IME) within California, utilizing the AMA Guides 5th edition.`,
    credentials: ['QME Certified', 'Stanford Fellowship', 'Harvard/MGH Residency'],
    location: 'California',
    categories: ['anesthesiology'],
  },
  {
    id: '4',
    slug: 'laura-caligiuri',
    name: 'Laura Caligiuri, MD',
    role: 'Pediatric Neurologist',
    title: 'Ancillary Physician Partner',
    photo: '/team_caligiuri.png',
    bio: `Dr. Laura Caligiuri completed her Neurocritical Care Fellowship at Lurie Children's Hospital in Chicago, following a Child Neurology Residency at Duke University. She earned her M.D. from Lewis Katz SOM at Temple University and a B.S. in Neuroscience with magna cum laude honors from The College of William and Mary. She is ABPN Board Certified in Child Neurology and licensed across multiple states, with numerous awards, scholarly contributions, and leadership roles in pediatric neurology.`,
    credentials: ['Duke Residency', 'Lurie Fellowship', 'ABPN Certified'],
    location: 'Multiple States',
    categories: ['pediatric-neurology'],
  },
  {
    id: '5',
    slug: 'gene-weinstein',
    name: 'Gene Weinstein, MD',
    role: 'Neuroradiologist',
    title: 'Ancillary Physician Partner',
    photo: '/team_weinstein.png',
    cv: '/cv/gene-weinstein-cv.pdf',
    bio: `Dr. Weinstein is a double-board certified radiologist in diagnostic radiology and neuroradiology. He obtained a bachelor's degree with honors in neurobiology and behavior from Cornell University and his medical degree from Tufts University. He completed his diagnostic radiology training at Tufts Medical Center, where he served as chief resident, and his neuroradiology fellowship at Massachusetts General Hospital/Harvard Medical School. He is currently a neuroradiologist at Mass General Brigham in Boston, with expertise in stroke, hemorrhage, traumatic injury, cancer, and degenerative spine conditions.`,
    credentials: ['MGH/Harvard Fellowship', 'Double Board Certified', 'Tufts Chief Resident'],
    location: 'Massachusetts',
    categories: ['radiology'],
  },
  {
    id: '6',
    slug: 'justin-shafa',
    name: 'Justin Shafa, MD',
    role: 'Radiology and Neuroradiology',
    title: 'Ancillary Physician Partner',
    photo: '/team_shafa.png',
    bio: `Dr. Shafa graduated from The George Washington University's 7-year accelerated B.A./M.D. program in 2016. He completed a surgical internship at UCLA, a 4-year radiology residency at Jacobi Medical Center/Albert Einstein College of Medicine in New York, and a neuroradiology fellowship at Cedars Sinai in Los Angeles, with advanced expertise in diagnosing and treating CSF leaks. He has contributed through on-site and teleradiology roles across Los Angeles, San Diego, and New York.`,
    credentials: ['Cedars Sinai Fellowship', 'Einstein Residency', 'GWU Medical School'],
    location: 'California / New York',
    categories: ['radiology'],
  },
  {
    id: '7',
    slug: 'arjun-ramesh',
    name: 'Arjun Ramesh, MD',
    role: 'Anesthesiology and Pain Medicine',
    title: 'Ancillary Physician Partner',
    photo: '/team_ramesh.png',
    cv: '/cv/arjun-ramesh-cv.pdf',
    bio: `Dr. Ramesh is a board-certified physician specializing in anesthesiology and pain medicine. He trained at Rush University Medical Center in Chicago for anesthesiology and completed his pain medicine fellowship at the Cleveland Clinic in Ohio. His education began at the University of Virginia for both medical school and undergraduate studies. He offers expert witness testimony and consultation in anesthesiology and pain medicine and has authored several papers in peer-reviewed journals and book chapters.`,
    credentials: ['Cleveland Clinic Fellowship', 'Rush University Residency', 'UVA Medical School'],
    location: 'Illinois',
    categories: ['anesthesiology'],
  },
  {
    id: '8',
    slug: 'ahmad-elakil',
    name: 'Ahmad Elakil, MD, MBA, FRCSC',
    role: 'Neurosurgeon',
    title: 'Ancillary Physician Partner',
    photo: '/team_elakil.png',
    bio: `Dr. Ahmad Elakil is the chief of the division of neurosurgery at Insight Hospital and Medical Center in Chicago, IL. He is a board-certified neurosurgeon who completed his neurosurgical residency at the University of Calgary and postgraduate training at the University of Miami. During his residency, he completed his MBA at Cornell University. He is expert in traumatic brain injury, spinal injury, spine surgery, cervical surgery, lumbar fusion, craniotomy, and spinal cord injury. Dr. Elakil has been cited in prestigious national and international neurosurgical journals and has received more than twenty awards at national and international neurosurgical meetings.`,
    credentials: ['Cornell MBA', 'University of Calgary Residency', 'Board Certified Neurosurgeon'],
    location: 'Illinois',
    categories: ['neurosurgery', 'spine-surgery'],
  },
  {
    id: '9',
    slug: 'jung-hyun-ko',
    name: 'Jung Hyun Ko, MD, MPH',
    role: 'Neurologist',
    title: 'Ancillary Physician Partner',
    photo: '/team_ko.png',
    bio: `Dr. Jung Hyun Ko is a board-certified neurologist currently practicing at ECU Health in Greenville, North Carolina. He holds both an MD and an MPH from the University of North Carolina at Chapel Hill and completed his residency and fellowship training in neurology and clinical neurophysiology at Duke University. Specializing in epilepsy, Dr. Ko is deeply committed to utilizing machine learning and advanced technology to improve epilepsy care. He is fluent in both English and Korean and has contributed to clinical trials and research in neurology.`,
    credentials: ['Duke Fellowship', 'UNC Chapel Hill', 'MPH'],
    location: 'North Carolina',
    categories: ['neurology', 'epilepsy'],
  },
  {
    id: '10',
    slug: 'jorge-torres',
    name: 'Jorge Torres, MD',
    role: 'Neurologist Physician Scientist',
    title: 'Ancillary Physician Partner',
    photo: '/team_torres.png',
    bio: `Dr. Torres is a Harvard-trained, board-certified neurologist and leader in clinical neurology and advanced therapeutic development. He has dual fellowship training in the Harvard Multiple Sclerosis and Neuroimmunology Fellowship at MGH and Brigham and Women's Hospital. He was awarded the Sylvia Lawry Fellowship from the National MS Society and the AAN Minority Scholar of the Year Award. He earned his medical degree from UCLA and completed his neurology residency in the combined MGH/BWH/Harvard Medical School program. He has served as an investigator for numerous NIH and industry-sponsored clinical trials and actively practices across multiple states.`,
    credentials: ['Harvard Trained', 'MGH Fellowship', 'MS Specialist'],
    location: 'Massachusetts',
    categories: ['neurology', 'neuroimmunology'],
  },
  {
    id: '12',
    slug: 'ellia-ciammaichella',
    name: 'Ellia Ciammaichella, DO, JD, FCLM',
    role: 'Physical Medicine and Rehabilitation',
    title: 'Ancillary Physician Partner',
    photo: '/team_ciammaichella.png',
    bio: `Dr. Ciammaichella is triple board certified in physical medicine and rehabilitation, spinal cord injury medicine, and brain injury medicine. Her combination of legal and medical expertise provides a unique perspective on complications of injuries and anticipated quality of life after SCI, brain injury, and stroke. She completed her PM&R residency at the University of Texas at Houston with significant time at TIRR, and a spinal cord injury fellowship at the University of Utah Craig H. Neilsen Rehabilitation Hospital. She is a clinical assistant professor at the University of Nevada, Reno, School of Medicine.`,
    credentials: ['Triple Board Certified', 'TIRR Training', 'SCI Fellowship Utah'],
    location: 'Nevada',
    categories: ['physical-medicine-rehabilitation'],
  },
  {
    id: '14',
    slug: 'ravi-shah',
    name: 'Ravi Shah, MD',
    role: 'Internal Medicine and Gastroenterologist',
    title: 'Ancillary Physician Partner',
    photo: '/team_ravi_shah.png',
    bio: `Dr. Ravi Shah is a board-certified internal medicine physician and fellowship-trained gastroenterologist, currently Assistant Professor of Gastroenterology at Atrium Wake Forest Baptist Hospital in North Carolina. He provides expert witness services in medical malpractice cases involving gastrointestinal diseases, procedural complications, delayed diagnosis, and improper management of complex GI conditions. He has specialized expertise in IBD, Crohn's disease, ulcerative colitis, GI bleeding, and colon cancer. Dr. Shah completed his residency and fellowship at the Cleveland Clinic and has authored over 25 peer-reviewed publications.`,
    credentials: ['Cleveland Clinic Fellowship', 'Board Certified GI', 'Wake Forest Faculty'],
    location: 'North Carolina',
    categories: ['gastroenterology', 'internal-medicine'],
  },
  {
    id: '15',
    slug: 'jhanvi-shah',
    name: 'Jhanvi Shah, Pharm.D, BCPS, BCCCP',
    role: 'Pharmacotherapy Specialist',
    title: 'Ancillary Physician Partner',
    photo: '/team_jhanvi_shah.png',
    bio: `Dr. Jhanvi Shah is a board-certified pharmacotherapy specialist and board-certified critical care pharmacist with over eight years of clinical experience in hospital, ICU, and emergency medicine settings. She currently serves as a Critical Care Pharmacist at Northwestern Palos Hospital. Her expertise spans pharmacy malpractice, medication error, drug overdose, adverse drug reactions, improper dosing, and delayed administration of critical medications. She regularly provides expert reviews for cases involving opioid prescribing, anticoagulant errors, insulin overdoses, and breaches in pharmacy standard of care. She is licensed in Illinois and maintains ACLS and PALS certifications.`,
    credentials: ['BCPS', 'BCCCP', 'Critical Care Pharmacy'],
    location: 'Illinois',
    categories: ['pharmacy'],
  },
  {
    id: '16',
    slug: 'colleen-marie-stack',
    name: 'Colleen Marie Stack, MD',
    role: 'Neurologist',
    title: 'Ancillary Physician Partner',
    photo: '/team_stack.png',
    bio: `Dr. Colleen Marie Stack is a board-certified neurologist and clinical neurophysiologist. She serves as a Neurohospitalist at Cone Health System in Greensboro, NC, managing inpatient neurologic emergencies, neurocritical care, and telestroke services. She earned her MD from Duke University School of Medicine, followed by internship, residency in neurology, and fellowship in clinical neurophysiology (epilepsy and EEG) at Duke University Medical Center. She also holds an MBA in Health Sector Management from Duke's Fuqua School of Business. She has presented at national and international conferences and serves as a consultant and expert witness in neurology-related cases.`,
    credentials: ['Duke Medical School', 'Clinical Neurophysiology', 'ACN, AES'],
    location: 'North Carolina',
    categories: ['neurology', 'epilepsy'],
  },
  {
    id: '17',
    slug: 'maarij-baig',
    name: 'Maarij Baig, DO, MS',
    role: 'Critical Care Medicine / Internal Medicine',
    title: 'Ancillary Physician Partner',
    photo: '/team_baig.png',
    bio: `Dr. Maarij Baig is double board-certified in Critical Care Medicine and Internal Medicine by the American Board of Internal Medicine. He currently serves as an Intensivist and ICU Assistant Medical Director at MedStar Southern Maryland Hospital Center. He earned his DO and MS in Biomedical Sciences from the Philadelphia College of Osteopathic Medicine and completed his residency in Internal Medicine at Inspira Medical Center in New Jersey, where he served as Chief Medicine Resident, followed by fellowship in Critical Care Medicine at Rutgers New Jersey Medical School. He has authored publications in CHEST and Critical Care Medicine.`,
    credentials: ['Double Board Certified', 'Rutgers Critical Care Fellowship', 'Chief Resident'],
    location: 'Maryland',
    categories: ['critical-care', 'internal-medicine'],
  },
  {
    id: '18',
    slug: 'jay-yasen',
    name: 'Jay Yasen, MD',
    role: 'Neurologist',
    title: 'Ancillary Physician Partner',
    photo: '/team_yasen.png',
    bio: `Dr. Jay Yasen is a board-certified vascular neurologist with more than 25 years of experience. He currently serves as Assistant Attending in Neurology and Director of Neurology Education at New York-Presbyterian Queens, and is an Assistant Professor of Clinical Neurology at Weill Cornell Medical College. He completed his neurology residency at Albert Einstein College of Medicine and a Stroke fellowship at Beth Israel Medical Center in New York City. He is board certified in Neurology and Vascular Neurology. He has been named a New York Magazine "Top Doctor" and has contributed to numerous NIH- and industry-funded multicenter stroke trials.`,
    credentials: ['Vascular Neurology', 'Weill Cornell Faculty'],
    location: 'New York',
    categories: ['neurology', 'stroke-vascular-neurology'],
  },
  {
    id: '19',
    slug: 'santoshi-billakota',
    name: 'Santoshi Billakota, MD',
    role: 'Neurologist',
    title: 'Ancillary Physician Partner',
    photo: '/team_billakota.png',
    bio: `Dr. Santoshi Billakota is a board-certified neurologist with expertise in epilepsy, traumatic brain injury, post-traumatic epilepsy, stroke, and complex neurological disorders. She is experienced in EEG interpretation and the evaluation of neurological injury and disease. She currently serves as an attending neurologist and epileptologist at Wyckoff Hospital Center and Queens Hospital Center in New York, and as a neurohospitalist and tele-neurologist with Vituity Healthcare in California. She has held appointments at NYU Langone's Comprehensive Epilepsy Center, Columbia University, and Bellevue Medical Center. She conducts IMEs and disability reviews and is board certified in Neurology, Clinical Neurophysiology, and Epilepsy.`,
    credentials: ['Epilepsy Certified', 'NYU Langone', 'Multiple State Licenses'],
    location: 'New York / California',
    categories: ['neurology', 'epilepsy'],
  },
  {
    id: '20',
    slug: 'franklyn-rocha-cabrero',
    name: 'Franklyn Rocha-Cabrero, MD',
    role: 'Neurologist',
    title: 'Ancillary Physician Partner',
    photo: '/team_rocha_cabrero.png',
    bio: `Dr. Franklyn Rocha-Cabrero is a board-certified neurologist with subspecialty training in clinical neurophysiology. He completed his Adult Neurology residency at the University of Miami/Jackson Memorial Hospital and a Clinical Neurophysiology fellowship at the University of California, Irvine. He is board certified by the American Board of Psychiatry and Neurology in both Neurology and Clinical Neurophysiology. He has extensive experience in epilepsy, seizure disorders, EEG interpretation, and neurodiagnostic testing. He has authored peer-reviewed publications and medical reference texts and provides objective, evidence-based medical record review and expert opinions for neurologic litigation.`,
    credentials: ['UC Irvine Fellowship', 'Double Board Certified', 'Clinical Neurophysiology'],
    location: 'California',
    categories: ['neurology', 'epilepsy'],
  },
  {
    id: '22',
    slug: 'terrell-swanson',
    name: 'Terrell E. J. Swanson, MD, FAWM',
    role: 'Emergency Medicine Physician',
    title: 'Ancillary Physician Partner',
    photo: '/team_swanson.png',
    bio: `Dr. Terrell Swanson is a board-certified Emergency Medicine physician with nearly 18 years of continuous full-time active clinical practice. His clinical experience spans trauma centers, academic institutions, community settings, freestanding emergency departments, and rural hospitals.

He serves as Assistant Director of Litigation Support and was an initial SWAT case reviewer for TeamHealth, the largest national physician staffing agency in the country. He is fellowship trained by the Academy of Wilderness Medicine (FAWM), with expertise in hypothermia, drowning, frostbite, heat stroke, altitude illness, and venomous animal bites. Dr. Swanson is currently a candidate for the Diploma in Dive & Marine Medicine (DiDMM), with a further focus on dive injuries such as decompression sickness ("the bends").

Dr. Swanson is a co-inventor of a novel endotracheal device (RSI Prime, LLC; patent pending) that incorporates an adapted carbon dioxide detector with a modified bougie as an adjunct for difficult airways. He is an experienced expert witness at both deposition and trial, and currently practices at HCA Florida Orange Park Hospital (Level 2 trauma center) and HCA Florida Capital Hospital in Tallahassee.`,
    credentials: [
      'Board-Certified Emergency Medicine',
      'FAWM — Academy of Wilderness Medicine',
      'TeamHealth Litigation Support',
      'Co-Inventor, RSI Prime (Patent Pending)',
    ],
    location: 'Florida',
    categories: ['emergency-medicine', 'wilderness-medicine'],
  },
  {
    id: '21',
    slug: 'eric-huh',
    name: 'Eric Huh, MD',
    role: 'Diagnostic Neuroradiologist',
    title: 'Ancillary Physician Partner',
    photo: '/team_huh.jpg',
    bio: `Dr. Eric Huh is a diagnostic radiologist with subspecialization in neuroradiology, currently practicing with Quantum Radiology in Atlanta, GA. He is certified by the American Board of Radiology and holds the ABR Certificate of Added Qualification in Neuroradiology.

He completed his ACGME-accredited diagnostic neuroradiology fellowship at the Johns Hopkins Neuroradiology Fellowship Program and his four-year diagnostic radiology residency at the Johns Hopkins Radiology Residency Program in Baltimore, MD. Prior to that, he completed a preliminary internal medicine internship at the Morehouse Internal Medicine Residency Program in Atlanta, GA.

Dr. Huh earned his medical degree from the Medical College of Georgia and his Bachelor of Arts in Neuroscience and Behavior from Columbia University. His expertise spans CT, MRI, and advanced neuroimaging, with particular focus on brain and spine pathology including stroke, hemorrhage, traumatic injury, tumor, and degenerative disease.`,
    credentials: [
      'Johns Hopkins Neuroradiology Fellowship',
      'Johns Hopkins Radiology Residency',
      'ABR Board Certified',
      'ABR Neuroradiology CAQ',
    ],
    location: 'Georgia',
    categories: ['radiology'],
  },
  {
    id: '24',
    slug: 'sommer-philips',
    name: 'Sommer Ebdlahad Philips, MD',
    role: 'Neurologist / Neuromuscular Medicine Specialist',
    title: 'Ancillary Physician Partner',
    photo: '/team_philips.png',
    bio: `Dr. Sommer Ebdlahad Philips is a board-certified neurologist and neuromuscular medicine specialist with advanced training from Duke Health, including residency in neurology and fellowship in neuromuscular medicine. He currently practices at Raleigh Neurology Associates, where he performs a high volume of EMG, nerve conduction studies, and neuromuscular ultrasound, along with therapeutic procedures including botulinum toxin injections and nerve blocks.

His clinical expertise is in the evaluation and management of complex nerve and muscle disorders, with particular focus on peripheral nerve injury related to chronic disease, environmental and chemical exposure, autoimmune conditions, trauma, chemotherapeutic toxicity, and hereditary syndromes.

Dr. Philips earned his M.D. from the University of Pittsburgh School of Medicine and his B.S. summa cum laude from the University of Pittsburgh with majors in Neuroscience and Psychology and a minor in Chemistry. He completed his internal medicine internship, neurology residency, and neuromuscular medicine fellowship at Duke Health. He is a Diplomate of the American Board of Psychiatry and Neurology, the American Board of Electrodiagnostic Medicine, and holds ABPN certification in Neuromuscular Medicine.`,
    credentials: [
      'Duke Health Residency & Fellowship',
      'ABPN Board Certified',
      'ABPN Neuromuscular Medicine Certified',
      'American Board of Electrodiagnostic Medicine',
    ],
    location: 'North Carolina',
    categories: ['neurology', 'neuromuscular-medicine'],
  },
  {
    id: '25',
    slug: 'casey-jeffries',
    name: 'Casey F. Jeffreys, MD',
    role: 'Neurologist / Multiple Sclerosis and Neuroimmunology Specialist',
    title: 'Ancillary Physician Partner',
    photo: '/team_jeffries.png',
    cv: '/cv/casey-jeffries-cv.pdf',
    bio: `Dr. Casey Jeffreys is a board-certified adult neurologist with fellowship training in Multiple Sclerosis and Neuroimmunology from Duke University Health System. She specializes in the management of patients with multiple sclerosis and other immune-mediated neurologic conditions.

She currently practices at Raleigh Neurology Associates, P.A., one of the largest private neurology practices in North Carolina, where she serves as a Physician Owner and EHR Director, advising the Practice Operations Workgroup on workflow efficiency and EHR optimization.

Dr. Jeffreys also serves as Principal Investigator and sub-investigator at Velocity Clinical Research, leading multiple Phase II and Phase III clinical trials investigating new treatments for multiple sclerosis.

She completed her neurology residency, internal medicine internship, and MS/Neuroimmunology fellowship at Duke University Health System. She earned her medical degree from the University of North Carolina School of Medicine and her B.S. Cum Laude with Honors in Neural Science from New York University College of Arts and Science.`,
    credentials: [
      'Duke MS & Neuroimmunology Fellowship',
      'Duke Neurology Residency',
      'UNC School of Medicine',
      'Principal Investigator — MS Clinical Trials',
    ],
    location: 'North Carolina',
    categories: ['neurology', 'neuroimmunology'],
  },
  {
    id: '26',
    slug: 'dominique-crain',
    name: 'Dominique J. Crain, MD',
    role: 'Family Medicine / Hospitalist',
    title: 'Ancillary Physician Partner',
    photo: '/team_crain.jpg',
    bio: `Dr. Dominique Crain is a clinically active, board-certified Family Medicine physician and the Founder and CEO of Dominique Crain Locums and Medical Legal Consulting LLC. Her primary focus is high acuity hospital medicine as a hospitalist, with current experience across multiple hospital settings in multiple states.

She currently serves as a Locums Attending Physician Hospitalist at CHI Georgia / Chattanooga Memorial Hospital, overseeing the admission, assessment, and management of acutely ill adult patients from the emergency department, referring facilities, and outpatient sources. She delivers evidence-based medical care across medical-surgical, intermediate/step-down, and intensive care units, making informed clinical decisions related to escalation of care, interfacility transfer, and discharge planning.

Prior to her current role, Dr. Crain practiced in primary and urgent care settings across multiple states and was a former affiliated staff member of Stanford University. She was nominated as a Georgia Top Doc in 2021.`,
    credentials: [
      'Board-Certified Family Medicine',
      'Hospital Medicine',
      'Former Stanford University Affiliate',
      'GA Top Doc Nominee 2021',
    ],
    location: 'Georgia / Tennessee',
    categories: ['family-medicine'],
  },
  {
    id: '23',
    slug: 'nickul-jain',
    name: 'Nickul S. Jain, MD',
    role: 'Orthopedic Spine Surgeon',
    title: 'Ancillary Physician Partner',
    photo: '/team_jain.jpg',
    bio: `Dr. Nickul (Nick) Jain is a fellowship-trained, board-certified orthopedic spine surgeon practicing in Newport Beach, California. He completed a Combined Orthopaedic and Neurosurgical Spine Surgery Fellowship at the University of Southern California Spine Center under Drs. Jeffrey Wang and John Liu, providing him with comprehensive expertise across the full spectrum of cervical, thoracic, and lumbar spine pathology.

He completed his orthopedic surgery internship and residency at the University of California, Irvine Medical Center. He earned his Doctor of Medicine from the UC Irvine School of Medicine, conferred with Distinction in Research, and his Bachelor of Science in Biological Sciences from Stanford University, conferred with Departmental Honors.

Dr. Jain provides expert witness testimony and case review on a wide range of orthopedic and spine surgery matters, including cervical and lumbar fusion, disc herniation and nerve compression, post-surgical complications, spinal trauma, and orthopedic standard of care.`,
    credentials: [
      'USC Combined Ortho/Neurosurgery Spine Fellowship',
      'Board-Certified Orthopedic Surgeon',
      'UC Irvine Residency',
      'Stanford University',
    ],
    location: 'California',
    categories: ['orthopedic-surgery', 'spine-surgery'],
  },
  {
    id: '27',
    slug: 'anita-mallya',
    name: 'Anita Mallya, MD',
    role: 'Neurologist / Neurointensivist',
    title: 'Ancillary Physician Partner',
    photo: '/team_mallya.jpg',
    bio: `Dr. Anita Mallya is a board-certified neurologist and neurocritical care specialist, certified by the American Board of Psychiatry and Neurology in both Neurology and Neurocritical Care. She has extensive experience as a NeuroCritical Care and NeuroHospitalist attending physician, managing acute neurological emergencies including ischemic and hemorrhagic stroke, subarachnoid hemorrhage, status epilepticus, and complex ICU-level neurologic injury across numerous hospital systems.

She completed her NeuroCritical Care fellowship at Emory University Hospital and Grady Memorial Hospital in Atlanta, following an internal medicine internship and neurology residency at Albany Medical Center, where she served as Chief Resident. She earned her M.D. from the University of Toledo College of Medicine and a B.A. in Neuroscience from Kenyon College.

Dr. Mallya serves as a Medical Expert Reviewer for the South Carolina Board of Medical Examiners, providing independent, impartial medical expertise in neurology and neurocritical care for the evaluation of medical records, standards of care, and compliance. She is licensed across multiple states and is an active member of the Neurocritical Care Society, the American Academy of Neurology, the Society of Critical Care Medicine, and the American Heart Association.`,
    credentials: [
      'Emory/Grady NeuroCritical Care Fellowship',
      'ABPN — Neurology & Neurocritical Care',
      'Albany Medical Center Chief Resident',
      'SC Board of Medical Examiners Reviewer',
    ],
    location: 'Multiple States',
    categories: ['neurocritical-care', 'stroke-vascular-neurology'],
  },
  {
    id: '28',
    slug: 'sudeep-mehta',
    name: 'Sudeep Mehta, MD',
    role: 'Physical Medicine & Rehabilitation / Interventional Spine & Pain',
    title: 'Ancillary Physician Partner',
    photo: '/team_mehta.png',
    cv: '/cv/sudeep-mehta-cv.pdf',
    bio: `Dr. Sudeep Mehta is a physiatrist specializing in Physical Medicine & Rehabilitation, interventional spine care, electrodiagnostic medicine, and musculoskeletal & pain management. He currently practices electrodiagnostic and musculoskeletal medicine at EmergeOrtho in Greensboro, North Carolina, and serves as Medical Director of Inpatient Rehabilitation Services at Encompass Health Rehabilitation in Winston-Salem.

He completed his residency in Physical Medicine & Rehabilitation at East Carolina University and Vidant Medical Center, where he served as Administrative Chief Resident, followed by advanced training in interventional spine and musculoskeletal medicine at the Medical University of South Carolina. Dr. Mehta currently serves as President of the North Carolina Society of PM&R and was named Encompass Health's Medical Director of the Region for the Mid-Atlantic in 2025.

A prolific academic contributor, Dr. Mehta has co-authored a chapter in Braddom's Physical Medicine and Rehabilitation and published peer-reviewed work on interventional spine care, electrodiagnostics, and traumatic neuropathies. His clinical expertise — spanning EMG/nerve conduction studies, spinal injuries, chronic pain, and traumatic brain injury rehabilitation — makes him a strong expert witness for cases involving spine injury, nerve damage, rehabilitation outcomes, and musculoskeletal trauma.`,
    credentials: [
      'Board-Eligible in Physical Medicine & Rehabilitation',
      'East Carolina University PM&R Residency — Administrative Chief Resident',
      'MUSC Interventional Spine & Musculoskeletal Training',
      'President, North Carolina Society of PM&R',
    ],
    location: 'North Carolina',
    categories: ['physical-medicine-rehabilitation', 'interventional-spine', 'spinal-cord-injury'],
  },
  {
    id: '29',
    slug: 'autumn-ivy',
    name: 'Autumn Ivy, MD, PhD',
    role: 'Pediatric Neurologist',
    title: 'Ancillary Physician Partner',
    photo: '/team_ivy.png',
    bio: `Dr. Autumn Ivy is a board-certified pediatric neurologist and physician-scientist specializing in child neurology, pediatric epilepsy, and neurodevelopmental disorders. She serves as an Assistant Professor in the Departments of Neurology and Neurodevelopmental Medicine at the Kennedy Krieger Institute and Johns Hopkins School of Medicine, where she is an attending pediatric neurologist and directs the BRAVE2 Neuroscience Research Lab.

She completed her combined Pediatric and Child Neurology residency at Lucile Packard Children's Hospital, Stanford, and earned her MD and PhD through the Medical Scientist Training Program at the University of California, Irvine. She is certified by the American Board of Psychiatry and Neurology with Special Qualifications in Child Neurology and is licensed in both California and Maryland.

A nationally funded physician-scientist, Dr. Ivy has led NIH- and foundation-supported research on the neurobiology of early-life stress, epilepsy, and cognitive development, with an extensive record of peer-reviewed publications. Her clinical and scientific expertise — spanning pediatric epilepsy, neonatal encephalopathy, neurodevelopmental disorders, and the developing brain — makes her a strong expert witness for cases involving childhood neurological injury, seizure disorders, developmental outcomes, and the standard of neurological care in children.`,
    credentials: [
      'ABPN Board Certified — Child Neurology',
      'Johns Hopkins / Kennedy Krieger Institute — Attending Pediatric Neurologist',
      'Stanford Combined Pediatric & Child Neurology Residency',
      'UC Irvine MD/PhD — Medical Scientist Training Program',
    ],
    location: 'Maryland',
    categories: ['pediatric-neurology', 'epilepsy'],
  },
  {
    id: '30',
    slug: 'abhishek-shenoy',
    name: 'Abhishek Shenoy, MD, MSc',
    role: 'Internal Medicine, Gastroenterology & Transplant Hepatology',
    title: 'Ancillary Physician Partner',
    photo: '/team_shenoy.png',
    bio: `Dr. Abhishek Shenoy is a board-certified gastroenterologist and transplant hepatologist, also board-certified in internal medicine. He serves as Assistant Professor of Medicine in the Division of Gastroenterology and Hepatology at Virginia Commonwealth University School of Medicine and as a staff physician at the Richmond VA Medical Center.

He completed his gastroenterology fellowship and an additional transplant hepatology fellowship at the University of Michigan Hospitals, following an internal medicine residency at the University of Virginia Health System. He earned his MD from SUNY Downstate Medical Center and a Master of Science in Health and Healthcare Research from the University of Michigan through the Robert Wood Johnson Program.

Dr. Shenoy provides expert witness services in medical malpractice and standard-of-care matters involving gastrointestinal disease, endoscopic and colonoscopy complications, inflammatory bowel disease and Crohn's disease, and liver and transplant hepatology. His combined clinical and health-services research background makes him a strong reviewer of complex GI and hepatology cases.`,
    credentials: [
      'Board Certified — Gastroenterology, Transplant Hepatology & Internal Medicine',
      'University of Michigan — GI & Transplant Hepatology Fellowship',
      'VCU School of Medicine — Assistant Professor of Medicine',
      'University of Virginia — Internal Medicine Residency',
    ],
    location: 'Virginia',
    categories: ['gastroenterology', 'internal-medicine'],
  },
  {
    id: '31',
    slug: 'arun-chervu',
    name: 'Arun Chervu, MD, MBA, MHA, FACS, RVT',
    role: 'Vascular Surgeon',
    title: 'Ancillary Physician Partner',
    photo: '/team_chervu.png',
    bio: `Dr. Arun Chervu is a board-certified vascular surgeon with more than 30 years of clinical experience. He is a Fellow of the American College of Surgeons and a Registered Vascular Technologist, with expertise spanning lower-extremity wound care, dialysis access, deep vein thrombosis, venous insufficiency, amputation and limb salvage, carotid disease (including TCAR and carotid stenting), and both open and endovascular peripheral vascular procedures.

He completed his general surgery residency and vascular surgery fellowship at UCLA School of Medicine, earned his MD from Cornell University Medical College, and holds a BSE in Chemical Engineering from Princeton University along with an MBA/MHA from Georgia State University. He has served as Chief of Surgery and Chief of Medical Staff at Wellstar Cobb Hospital, and as President of both the Georgia Vascular Society and the Georgia Vascular Foundation.

Handling over 1,000 vascular cases per year across his career, with extensive medical-staff governance and peer-review experience and academic appointments including Clinical Faculty at the Medical College of Georgia, Dr. Chervu provides expert witness services in vascular surgery standard-of-care, peripheral vascular disease, dialysis access, venous thromboembolism, amputation, and wound-care matters.`,
    credentials: [
      'Board Certified — Vascular Surgery (American Board of Surgery)',
      'Fellow, American College of Surgeons (FACS) & Registered Vascular Technologist (RVT)',
      'UCLA — General Surgery Residency & Vascular Surgery Fellowship',
      'Cornell University Medical College, MD; Princeton University, BSE',
    ],
    location: 'Georgia',
    categories: ['vascular-surgery'],
  },
  {
    id: '32',
    slug: 'parth-shah',
    name: 'Parth D. Shah, MD',
    role: 'Internal Medicine Physician',
    title: 'Managing Partner & Director of Clinical Quality',
    photo: '/team_parth_shah.jpg',
    bio: `Dr. Parth Shah is a board-certified internal medicine physician and Equity & Managing Partner at Maniya Health, a three-site primary and urgent care group in New Jersey. As Director of Clinical Quality, he holds direct quality oversight and peer-review responsibility for 15 physicians and advanced practice providers across the group, including routine review of clinical care, documentation and E/M coding standards, and standard-of-care adherence.

His full-time outpatient practice spans adult primary care and urgent/walk-in care — acute complaint evaluation, chronic disease management (hypertension, diabetes, hyperlipidemia, anticoagulation), and preventive medicine — alongside oversight of remote patient monitoring and chronic care management programs serving roughly 1,500 patients. He previously served as a Hospitalist and Medical Director at Lehigh Valley Health Network, covering general medical, step-down, and trauma co-management services, and completed his internal medicine residency at the University of Pittsburgh Medical Center.

Dr. Shah is available for medical records review and written expert opinions in outpatient primary care and urgent care standard-of-care matters, with particular depth in chronic disease management, preventive care and screening guidelines, and E/M documentation and coding compliance.`,
    credentials: [
      'Board Certified — Internal Medicine (American Board of Internal Medicine)',
      'University of Pittsburgh Medical Center — Internal Medicine Residency',
      'American University of Antigua College of Medicine, MD',
      'Active New Jersey Medical License',
    ],
    location: 'New Jersey',
    categories: ['internal-medicine'],
  },
  {
    id: '33',
    slug: 'darshan-shah',
    name: 'Darshan Shah, DO',
    role: 'Physical Medicine & Rehabilitation',
    title: 'Ancillary Physician Partner',
    photo: '/team_darshan_shah.jpg',
    bio: `Dr. Darshan Shah is a physiatrist with medrina, specializing in Physical Medicine & Rehabilitation across inpatient rehabilitation hospitals, skilled nursing facilities, and acute care consults. He currently practices as an attending physiatrist at Encompass Health North Tampa, a 60+ bed inpatient rehabilitation hospital, where he oversees medical management and rehabilitation care for complex neurologic and musculoskeletal patients, and provides consultative rehab expertise across multiple skilled nursing facilities on mobility, spasticity, pain, and functional restoration. He will become Medical Director at Encompass Health Wesley Chapel next year.

He completed his residency in Physical Medicine & Rehabilitation at Penn State Hershey Medical Center, where he served as a departmental Quality Improvement Champion and Wellness Champion. He earned his Doctor of Osteopathic Medicine from the Edward Via College of Osteopathic Medicine and his B.S. in Biology, with Honors and Distinction in Biology Research, from Temple University.

Dr. Shah has presented case reports and research at national conferences of the Association of Academic Physiatrists and the American Academy of Physical Medicine & Rehabilitation, including work on brain injury, spasticity, and diabetic amyotrophy.`,
    credentials: ['Penn State Hershey PM&R Residency', 'Edward Via College of Osteopathic Medicine', 'Encompass Health Attending Physiatrist'],
    location: 'Florida',
    categories: ['physical-medicine-rehabilitation'],
  },
  {
    id: '34',
    slug: 'shahdeen-alam',
    name: 'Shahdeen S. Alam, DO, MBA',
    role: 'Internal Medicine',
    title: 'Ancillary Physician Partner',
    photo: '/team_shahdeen_alam.png',
    cv: '/cv/shahdeen-alam-cv.pdf',
    bio: `Dr. Shahdeen S. Alam is a board-certified internal medicine physician practicing in Birmingham, Alabama. Since 2021 he has practiced concurrently as a hospitalist at Grandview Medical Center and Cullman Regional Medical Center, managing adult inpatient admissions, cross-coverage, and discharge planning, alongside an outpatient internal medicine practice in chronic disease management. Since 2025 he has served as Hospice Medical Director for ExpectCare Hospice, leading physician oversight of interdisciplinary teams, certification review, and care planning. He is the founder of Alam Pinnacle Health Services in Cullman, Alabama.

Dr. Alam completed his internal medicine residency at Brookwood Baptist Health in Birmingham, where he served as Administrative Chief Resident, and earned his DO and MBA (magna cum laude) from Lincoln Memorial University. He received the Arnold P. Gold Foundation Humanism and Excellence in Teaching Award in 2020. His medical-legal work centers on hospital medicine standard of care, medical necessity, documentation and care transitions, and hospice and end-of-life care.`,
    credentials: ['Board Certified — Internal Medicine', 'Brookwood Baptist Health — Administrative Chief Resident', 'Lincoln Memorial University DO/MBA'],
    location: 'Alabama',
    categories: ['internal-medicine'],
  },
  {
    id: '35',
    slug: 'ankur-shah',
    name: 'Ankur A. Shah, MD, MBA',
    role: 'Urology',
    title: 'Ancillary Physician Partner',
    photo: '/team_ankur_shah.jpg',
    bio: `Dr. Ankur Shah is a board-certified urologist practicing as an attending urologist at Florida Urology Partners in Tampa/St. Petersburg, FL, with clinical privileges at Tampa General Hospital, Orlando Health Bayfront Hospital, and St. Anthony's Hospital. His clinical focus spans urologic oncology and complex reconstruction, with comprehensive expertise across general urology, and he holds Surgeon of Excellence in Robotic Surgery accreditation from the Surgical Review Corporation.

Dr. Shah completed his Urologic Surgery residency and General Surgery internship at Penn Medicine, University of Pennsylvania, and earned his MD, Cum Laude with Alpha Omega Alpha honors, from Albany Medical College through the combined 8-year BS/MBA/MD program with Union College and Clarkson University's Wharton-affiliated MBA in Healthcare Management. He serves as Principal Investigator on an active real-world outcomes study for Adstiladrin (Ferring Pharmaceuticals) and has authored numerous peer-reviewed publications and textbook chapters on urologic oncology, reconstruction, and patient safety.

Dr. Shah is available for medical records review and expert opinions in general urology, urologic oncology, and robotic/reconstructive urologic surgery standard-of-care matters.`,
    credentials: [
      'Diplomate — American Board of Urology',
      'Surgeon of Excellence in Robotic Surgery (Surgical Review Corporation)',
      'Penn Medicine (University of Pennsylvania) — Urologic Surgery Residency',
      'Albany Medical College, MD, Cum Laude — Alpha Omega Alpha',
    ],
    location: 'Florida',
    categories: ['urology'],
  },
  {
    id: '36',
    slug: 'dalia-saha',
    name: 'Dalia Saha, MD',
    role: 'Internal Medicine',
    title: 'Ancillary Physician Partner',
    photo: '/team_dalia_saha.png',
    cv: '/cv/dalia-saha-cv.pdf',
    bio: `Dr. Dalia Saha is a board-certified internal medicine physician and hospitalist practicing in the Washington, DC/Maryland region. Since 2018 she has served as a hospitalist at St. Agnes Hospital in Baltimore, with prior hospitalist and nocturnist roles at Anne Arundel Medical Center, Johnston Memorial Hospital, and Sibley Memorial Hospital/Johns Hopkins, providing inpatient care, consultation, and resident and medical student instruction across general medicine, chronic disease management, and inpatient emergency procedures. She has held a Hospice Medical Director Certification since 2024 and brings extensive experience in hospice, palliative, and pain management care and regulatory compliance.

Dr. Saha also has over a decade of experience in chart auditing, peer review, and medical-legal consulting. Since 2013 she has served as a Medical Consultant for Maximus Federal Consulting, performing independent case file review and arbitration for Medicare and Medicaid appeals, including Medicare Part D and Part B determinations, VAMC mediation, and California Medical Appeals insurance casework. She is President of ARAV Enterprises, PLLC, overseeing remote medical services, licensing, and medical writing for a nationwide group of physicians.

Dr. Saha earned her MD from Brown University Medical School and completed her internal medicine residency at Georgetown University Hospital. She holds active medical licenses across eleven states, including DC, MD, VA, PA, NC, SC, GA, CA, RI, MA, and NM, and has been named a Washington DC Top Doctor annually since 2021. Her medical-legal work centers on hospital medicine standard of care, chart auditing and peer review, Medicare/Medicaid appeals, and hospice and end-of-life care.`,
    credentials: [
      'Board Certified — Internal Medicine (ABIM)',
      'Brown University Medical School, MD',
      'Georgetown University Hospital — Internal Medicine Residency',
      'Hospice Medical Director Certification',
    ],
    location: 'Washington, DC',
    categories: ['internal-medicine'],
  },
  {
    id: '37',
    slug: 'robert-cai',
    name: 'Robert Cai, MD',
    role: 'Neurologist / Epilepsy Specialist',
    title: 'Ancillary Physician Partner',
    photo: '/team_cai.jpg',
    bio: `Dr. Robert Cai is a board-certified neurologist with fellowship training in epilepsy from the University of Maryland Medical Center. He currently provides neurology and epilepsy patient care at the Reno VA Medical Center, with additional clinical roles in remote EEG interpretation at Renown Health and telehealth neurology consultations with MS Medical Group. He also serves as Fractional Medical Director at LUX Infusion in Henderson, NV, and as Community Faculty at the University of Nevada, Reno School of Medicine.

Dr. Cai completed his neurology residency at MedStar Georgetown University Hospital and earned his MD from Western Michigan University Homer Stryker School of Medicine. He is board certified in Neurology by the American Board of Psychiatry and Neurology (ABPN), with board eligibility in Epilepsy, and holds unrestricted medical licenses in Nevada and California.

As a medicolegal expert and EEG consultant through Cai Neurology and Epilepsy, LLC, Dr. Cai provides independent medical examinations, medical record review, and expert reports for civil litigation, with particular expertise in EEG interpretation and epilepsy-related cases.`,
    credentials: [
      'ABPN Board Certified — Neurology',
      'University of Maryland Medical Center — Epilepsy Fellowship',
      'MedStar Georgetown University Hospital — Neurology Residency',
      'Licensed in Nevada and California',
    ],
    location: 'Nevada',
    categories: ['neurology', 'epilepsy'],
  },
  {
    id: '38',
    slug: 'vyas-viswanathan',
    name: 'Vyas Viswanathan, MD',
    role: 'Neurologist / Neurointensivist / Epileptologist',
    title: 'Ancillary Physician Partner',
    photo: '/team_viswanathan.png',
    bio: `Dr. Vyas Viswanathan is a triple board-certified neurologist, certified by the American Board of Psychiatry and Neurology in Neurology (2020), Neurocritical Care (2022), and Epilepsy (2024). He completed his neurology residency at the University of Florida, a Neurocritical Care fellowship at Duke University, and an Epilepsy fellowship at the University of North Carolina at Chapel Hill.

He currently practices as a Neurocritical Care Physician in the 10-bed Neurocritical Care Unit at UNC REX Hospital, where he manages acute neurological emergencies and performs neurology consults in the Cardiac and Medical ICUs. He also serves as Adjunct Assistant Professor in Neurology at UNC Chapel Hill, reading and reporting routine and continuous long-term EEG studies, and works part-time as a tele-neurologist with Access Telecare. He holds active medical licenses in North Carolina, Indiana, West Virginia, Kentucky, Delaware, and Ohio.

His research and clinical focus spans acute symptomatic seizures and status epilepticus, EEG as a prognostic biomarker in acute brain injury, and acute ischemic stroke management, with peer-reviewed publications and conference presentations in each area. He serves on the Business Management Committee of the American Clinical Neurophysiology Society.`,
    credentials: [
      'ABPN Triple Board Certified — Neurology, Neurocritical Care, Epilepsy',
      'Duke University Neurocritical Care Fellowship',
      'UNC Chapel Hill Epilepsy Fellowship',
      'UNC REX Hospital Neurointensivist',
    ],
    location: 'North Carolina',
    categories: ['neurocritical-care', 'epilepsy', 'neurology'],
  },
];

export function getPhysicianBySlug(slug: string): Physician | undefined {
  return physicians.find((p) => p.slug === slug);
}

export function getPhysiciansBySpecialty(specialtySlug: string): Physician[] {
  return physicians.filter((p) => p.categories.includes(specialtySlug));
}

export function getSpecialtyName(slug: string): string | undefined {
  return SPECIALTIES.find((s) => s.slug === slug)?.name;
}
