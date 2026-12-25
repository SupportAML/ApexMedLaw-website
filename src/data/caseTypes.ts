/** Content for the national landing pages by case type, shown by CaseTypePage. */
export interface CaseType {
  /** Page address, also sent as the source of an inquiry. */
  slug: string;
  /** Short name for links. */
  name: string;
  title: string;
  description: string;
  /** First line of the headline. The second is always "Get the right experts". */
  heading: string;
  intro: string;
  experts: { photo: string; name: string; field: string; question: string }[];
  cases: { title: string; detail: string }[];
  records: string[];
}

export const CASE_TYPES: CaseType[] = [
  {
    slug: "missed-stroke-expert-witness",
    name: "Missed Stroke",
    title: "Missed Stroke Expert Witnesses",
    description: "Physician experts for missed and delayed stroke cases nationwide: vascular neurology, emergency medicine, neuroradiology and critical care.",
    heading: "Missed stroke?",
    intro: "A stroke case usually needs more than one specialty. Our national physician group covers the emergency room, the scan, the stroke team and the ICU. Within one business day, we reply with a named expert, a CV and a fee schedule.",
    experts: [
      { photo: '/team_inamullah.png', name: "Ovi Inamullah, MD", field: "Vascular neurology", question: "Was it a stroke, was it missed, and would treatment have changed the outcome?" },
      { photo: '/team_swanson.png', name: "Terrell Swanson, MD", field: "Emergency medicine", question: "Did triage and the emergency team act on the symptoms in time?" },
      { photo: '/team_weinstein.png', name: "Gene Weinstein, MD", field: "Neuroradiology", question: "What did the CT, CT angiogram or MRI show, and was it read correctly?" },
      { photo: '/team_baig.png', name: "Maarij Baig, DO", field: "Critical care", question: "Was the patient watched and treated properly after admission?" },
    ],
    cases: [
      { title: "Sent home from the emergency room", detail: "Dizziness, headache, confusion or weakness put down to vertigo, migraine or intoxication." },
      { title: "Treatment given too late, or not at all", detail: "Clot-dissolving medicine or clot removal was possible, but nobody ordered it, or the transfer came too late." },
      { title: "A scan read as normal", detail: "A blocked artery or an early stroke was on the images and not in the report." },
      { title: "A stroke in the hospital", detail: "New symptoms after surgery or on the ward, and a slow response." },
      { title: "Warning signs ignored", detail: "A mini-stroke with no urgent work-up, followed by a full stroke." },
      { title: "A bleed on blood thinners", detail: "Bleeding in the brain, and a delay in finding it or reversing the medicine." },
    ],
    records: [
      "Ambulance report",
      "Emergency triage and nursing notes, with times",
      "The time the patient was last known to be well",
      "CT, CT angiogram and MRI images, not just the reports",
      "Medication record and stroke team notes",
      "Transfer request and acceptance times",
    ],
  },
  {
    slug: "brain-injury-expert-witness",
    name: "Brain Injury",
    title: "Brain Injury Expert Witnesses",
    description: "Physician experts for traumatic brain injury and concussion cases nationwide: neurology, neurosurgery, neuroradiology and brain injury medicine.",
    heading: "Brain injury case?",
    intro: "A brain injury case turns on what the scans show, what the exam shows and what changed after the injury. Our national physician group covers all three. Within one business day, we reply with a named expert, a CV and a fee schedule.",
    experts: [
      { photo: '/team_billakota.png', name: "Santoshi Billakota, MD", field: "Neurology and epilepsy", question: "Did the injury cause these symptoms, including any seizures?" },
      { photo: '/team_elakil.png', name: "Ahmad Elakil, MD", field: "Neurosurgery", question: "Was a brain bleed or swelling found and treated in time?" },
      { photo: '/team_weinstein.png', name: "Gene Weinstein, MD", field: "Neuroradiology", question: "What do the CT and MRI show, and is it new or old?" },
      { photo: '/team_ciammaichella.png', name: "Ellia Ciammaichella, DO", field: "Brain injury medicine", question: "What care will this person need, and for how long?" },
    ],
    cases: [
      { title: "A concussion that did not clear", detail: "Months of headache, memory or mood problems, often with a normal scan." },
      { title: "A bleed found too late", detail: "Sent home after a head injury, then brought back worse." },
      { title: "Seizures after a head injury", detail: "Whether the injury caused them, and what they mean for work and driving." },
      { title: "New injury or old problem?", detail: "Earlier concussions, migraine or depression that the other side blames." },
      { title: "A crash, a fall or a blow at work", detail: "How the event fits the symptoms, the exam and the scans." },
      { title: "Lasting disability", detail: "What the person can still do, and the treatment and support ahead." },
    ],
    records: [
      "Ambulance and emergency notes, with times",
      "Glasgow Coma Scale scores",
      "CT and MRI images, not just the reports",
      "Records from before the injury",
      "Neuropsychological test results",
      "Work or school records, before and after",
    ],
  },
  {
    slug: "spine-injury-expert-witness",
    name: "Spine Injury",
    title: "Spine Injury Expert Witnesses",
    description: "Physician experts for spine and spinal cord injury cases nationwide: spine surgery, neurosurgery, neuroradiology and spinal cord injury medicine.",
    heading: "Spine injury case?",
    intro: "Spine cases turn on timing, imaging and whether surgery was needed or done well. Our national physician group covers the surgeon, the scan and the recovery. Within one business day, we reply with a named expert, a CV and a fee schedule.",
    experts: [
      { photo: '/team_jain.jpg', name: "Nickul Jain, MD", field: "Spine surgery", question: "Was the surgery needed, done well and followed up properly?" },
      { photo: '/team_elakil.png', name: "Ahmad Elakil, MD", field: "Neurosurgery", question: "Was pressure on the spinal cord or nerves relieved in time?" },
      { photo: '/team_weinstein.png', name: "Gene Weinstein, MD", field: "Neuroradiology", question: "What do the images show, and is it from the injury or from wear?" },
      { photo: '/team_ciammaichella.png', name: "Ellia Ciammaichella, DO", field: "Spinal cord injury medicine", question: "What function was lost, and what care comes next?" },
    ],
    cases: [
      { title: "Cauda equina syndrome caught late", detail: "Back pain with numbness or bladder trouble, and no urgent MRI." },
      { title: "A spinal infection missed", detail: "Back pain and fever treated as a strain until weakness set in." },
      { title: "A fracture that was not seen", detail: "Neck or back pain after a crash or fall, cleared too soon." },
      { title: "Worse after spine surgery", detail: "New weakness, a misplaced screw or a slow response to bleeding." },
      { title: "A disc injury after a crash", detail: "Whether the event caused it, or it was there before." },
      { title: "Lasting paralysis or weakness", detail: "Expected recovery, daily function and lifetime care." },
    ],
    records: [
      "Exam notes on strength, feeling and reflexes, with times",
      "MRI, CT and X-ray images, not just the reports",
      "Operative report and nerve monitoring record",
      "Consent forms and clinic notes before surgery",
      "Imaging from before the injury",
      "Therapy and rehabilitation notes",
    ],
  },
  {
    slug: "nerve-injury-expert-witness",
    name: "Nerve Injury",
    title: "Nerve Injury Expert Witnesses",
    description: "Physician experts for nerve injury cases nationwide: neuromuscular medicine, anesthesiology and pain, spine surgery and rehabilitation medicine.",
    heading: "Nerve injury case?",
    intro: "A nerve case turns on where the nerve was hurt, when it happened and whether it will recover. Our national physician group covers nerve testing, anesthesia, spine surgery and recovery. Within one business day, we reply with a named expert, a CV and a fee schedule.",
    experts: [
      { photo: '/team_philips.png', name: "Sommer Ebdlahad Philips, MD", field: "Neuromuscular medicine", question: "Which nerve was hurt, how badly, and what caused it?" },
      { photo: '/team_newmark.png', name: "Jordan Newmark, MD", field: "Anesthesiology and pain", question: "Was the block, injection or positioning done with proper care?" },
      { photo: '/team_jain.jpg', name: "Nickul Jain, MD", field: "Spine surgery", question: "Was a nerve in the neck or back injured or compressed, and was it treated in time?" },
      { photo: '/team_ciammaichella.png', name: "Ellia Ciammaichella, DO", field: "Rehabilitation medicine", question: "What function was lost, and what care comes next?" },
    ],
    cases: [
      { title: "Nerve damage after surgery", detail: "New weakness or numbness from a cut, a stretch or poor positioning." },
      { title: "A needle or nerve block injury", detail: "Sharp pain, numbness or weakness after a blood draw, injection or block." },
      { title: "Compression found too late", detail: "A tight cast, swelling or bleeding pressed on a nerve, and the warning signs were missed." },
      { title: "A crash or work injury", detail: "How the event fits the exam, the scans and the nerve tests." },
      { title: "Pain that did not go away", detail: "Burning pain, swelling or skin changes long after the injury, and a dispute over the cause." },
      { title: "New injury or old problem?", detail: "Diabetes, earlier neck or back trouble, or another nerve disease that the other side blames." },
    ],
    records: [
      "Nerve conduction and EMG results, with dates",
      "Operative and anesthesia records, including positioning",
      "Notes on the injection, blood draw or nerve block",
      "Exam notes on strength, feeling and reflexes, with times",
      "MRI or nerve ultrasound images, not just the reports",
      "Records from before the injury",
    ],
  },
  {
    slug: "seizure-epilepsy-expert-witness",
    name: "Seizure and Epilepsy",
    title: "Seizure and Epilepsy Expert Witnesses",
    description: "Physician experts for seizure and epilepsy cases nationwide: epilepsy, neurology, emergency medicine and clinical pharmacy.",
    heading: "Seizure case?",
    intro: "A seizure case turns on what the event really was, what set it off and what should have been done. Our national physician group covers epilepsy, the emergency room and the medicines. Within one business day, we reply with a named expert, a CV and a fee schedule.",
    experts: [
      { photo: '/team_billakota.png', name: "Santoshi Billakota, MD", field: "Epilepsy", question: "Was it a seizure, and what caused it?" },
      { photo: '/team_kapuria.png', name: "Abhi Kapuria, MD", field: "Neurology and epilepsy", question: "What does the EEG show, and did treatment meet the standard?" },
      { photo: '/team_swanson.png', name: "Terrell Swanson, MD", field: "Emergency medicine", question: "Did the emergency team recognize and treat it in time?" },
      { photo: '/team_jhanvi_shah.png', name: "Jhanvi Shah, PharmD", field: "Clinical pharmacy", question: "Did a dose, a missed dose or a drug interaction play a part?" },
    ],
    cases: [
      { title: "A seizure mistaken for something else", detail: "Staring, confusion or collapse put down to fainting, panic or intoxication." },
      { title: "A long seizure treated too late", detail: "Seizures that did not stop, and a delay in giving the right medicine or getting an EEG." },
      { title: "A medication error", detail: "A wrong dose, a missed dose, a sudden stop or an interaction that set off seizures." },
      { title: "A crash after a seizure", detail: "What the driver knew, what the doctor advised and whether it could be foreseen." },
      { title: "Seizures after an injury", detail: "Whether the injury caused them, and what they mean for work and daily life." },
      { title: "Told it was epilepsy when it was not", detail: "Years of seizure medicine for events that had another cause." },
    ],
    records: [
      "EEG recordings, not just the reports",
      "Witness accounts and any video of the event",
      "Medication list, pharmacy fills and drug levels",
      "Ambulance and emergency notes, with times",
      "Brain MRI and CT images",
      "Driving advice in the chart, and the crash report",
    ],
  },
];
