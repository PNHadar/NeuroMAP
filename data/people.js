// Roster and portrait names follow the supplied directory. Selected credentials and titles follow CNTR and MGB. Topic tags describe
// research interests from both directories, not formal lab appointments.
// Cross-checks for operations and fellows:
// https://www.cntr.mgh.harvard.edu/ourteam
// https://cashlab.mgh.harvard.edu/welcome-two-new-lab-members-dr-tamir-avigdor-and-dr-andrew-sho-perley/
window.people = [
  {
    name: "Sydney Cash",
    degree: "MD, PhD",
    role: "Epilepsy Division Chief, Mass General Brigham",
    lab: "cash",
    bio: "Sydney Cash studies how activity in individual neurons gives rise to coordinated brain rhythms. His lab compares recordings during sleep, cognitive tasks and seizures to understand how the brain moves between these states.",
    groups: ["epilepsy", "sleep", "cognition", "stimulation", "neurotech", "ai"],
    photo: "SydneyCash_headshot_cropped.jpg"
  },
  {
    name: "Angelique Paulk",
    degree: "PhD",
    role: "Assistant Professor of Neurology",
    lab: "paulk",
    bio: "Angelique Paulk uses Neuropixels probes and thin-film electrode arrays to record how human cortical circuits respond to electrical stimulation. Her team also studies how neural activity changes where brain tumors infiltrate the cortex.",
    groups: ["neurotech", "cancer", "stimulation", "epilepsy", "cognition", "sleep"],
    photo: "AngeliquePaulk_headshot.png"
  },
  {
    name: "Pariya Salami",
    degree: "PhD",
    role: "Instructor in Neurology",
    lab: "salami",
    bio: "Pariya Salami uses intracranial EEG to trace how seizures begin, spread and end. She studies why different seizures in the same person can recruit different parts of the thalamus.",
    groups: ["epilepsy", "stimulation"],
    photo: "PariyaSalami_headshot.png"
  },
  {
    name: "Rina Zelmann",
    degree: "PhD",
    role: "Assistant Professor of Neurology",
    lab: "zelmann",
    bio: "Rina Zelmann studies sleep spindles and high-frequency oscillations in intracranial EEG. Her team develops closed-loop systems that time electrical stimulation to ongoing brain activity.",
    groups: ["stimulation", "sleep", "epilepsy", "cognition", "neurotech"],
    photo: "RinaZelmann_headshot.png"
  },
  {
    name: "Peter Hadar",
    degree: "MD, MS",
    role: "Instructor in Neurology",
    lab: "hadar",
    bio: "Peter Hadar combines brain imaging, intracranial EEG and stimulation mapping to study how to personalize neurostimulation for drug-resistant epilepsy. His team also studies clinical AI and the brain networks involved in decision-making.",
    groups: ["epilepsy", "stimulation", "ai", "cognition", "neurotech", "cancer", "sleep"],
    photo: "PeterHadar_headshot.png"
  },
  {
    name: "Yangling Chou",
    degree: "PhD",
    role: "CNTR Program Director & Laboratory Manager",
    lab: "",
    bio: "Yangling Chou directs research operations at the Center for Neurotechnology and Neurorecovery and manages the laboratory’s day-to-day work.",
    groups: [],
    photo: "YanglingChou_headshot.png"
  },
  {
    name: "Andrew Sho Perley",
    degree: "PhD",
    role: "Postdoctoral Fellow",
    lab: "",
    bio: "Andrew Sho Perley develops statistical methods for studying how neural signals interact across brain regions and between the brain and body.",
    groups: ["neurotech"],
    photo: "AndrewShoPerley_Headshot.jpg"
  },
  {
    name: "Tamir Avigdor",
    degree: "PhD",
    role: "Postdoctoral Fellow",
    lab: "",
    bio: "Tamir Avigdor compares the rhythms of sleep with epileptic spikes to study how the thalamus and cortex interact.",
    groups: ["sleep", "epilepsy"],
    photo: "TamirAvigdor_headshot.jpeg"
  },
  {
    name: "Tommy Wilson",
    degree: "MD, PhD",
    role: "Fellow",
    lab: "",
    bio: "Tommy Wilson models how seizures spread through cortical networks and how those networks respond to electrical stimulation.",
    groups: ["epilepsy", "stimulation"],
    photo: "TommyWilson_headshot.jpg"
  },
  // https://pubmed.ncbi.nlm.nih.gov/43059796/
  {
    name: "Devang Sehgal",
    degree: "",
    role: "Graduate Student",
    lab: "",
    bio: "Devang Sehgal studies how brain activity changes when researchers stimulate several sites at once. His computational work applies self-supervised learning to intracranial recordings.",
    groups: ["stimulation", "ai"],
    photo: "DevangSehgal_headshot.jpg"
  },
  // https://pubmed.ncbi.nlm.nih.gov/42926606/
  {
    name: "Jasmine Zou",
    degree: "",
    role: "Graduate Student",
    lab: "",
    bio: "Jasmine Zou studies the timing of sleep spindles and slow waves across the cortex. Her work also includes recordings at the boundary between brain tumors and surrounding tissue.",
    groups: ["sleep", "cognition", "cancer"],
    photo: "JasmineZou_headshot.jpeg"
  },
  // https://doi.org/10.3389/fncir.2026.1814667
  {
    name: "Haziq Rabbani",
    degree: "",
    role: "Graduate Student",
    lab: "",
    bio: "Haziq Rabbani develops tools to reconstruct electrode positions from operating room images and identify individual spikes in high-density recordings.",
    groups: ["neurotech"],
    photo: "HaziqRabbani_headshot.jpeg"
  },
  {
    name: "Ipsita Das",
    degree: "",
    role: "Clinical Research Coordinator",
    lab: "",
    bio: "Ipsita Das coordinates clinical studies and pairs intracranial recordings with imaging to locate electrodes on each participant’s brain.",
    groups: ["neurotech"],
    photo: "IpsitaDas_headshot.jpg"
  },
  {
    name: "Brian Coughlin",
    degree: "",
    role: "Senior Clinical Research Technician",
    lab: "",
    bio: "Brian Coughlin uses Neuropixels probes to record individual neurons across the layers of the human cortex during surgery.",
    groups: ["neurotech"],
    photo: "BrianCoughlin_headshot.png"
  },
  {
    name: "Emory Peng",
    degree: "",
    role: "Clinical Research Technician",
    lab: "",
    bio: "Emory Peng supports high-density recordings in the operating room and closed-loop stimulation studies in the epilepsy monitoring unit.",
    groups: ["neurotech", "stimulation", "epilepsy"],
    photo: "EmoryPeng_headshot.jpg"
  },
  // https://pubmed.ncbi.nlm.nih.gov/42779681/
  {
    name: "Krishma Shenoy",
    degree: "",
    role: "Clinical Research Technician",
    lab: "",
    bio: "Krishma Shenoy analyzes intracranial EEG to study sleep spindles and patterns of electrical activity during and between seizures.",
    groups: ["epilepsy", "sleep"],
    photo: "KrishmaShenoy_headshot.jpeg"
  },
  // https://pubmed.ncbi.nlm.nih.gov/42428137/
  {
    name: "Brian Ji",
    degree: "",
    role: "Clinical Research Technician",
    lab: "",
    bio: "Brian Ji studies how the involvement of specific thalamic nuclei in seizure networks relates to outcomes after responsive neurostimulation.",
    groups: ["epilepsy", "stimulation", "ai"],
    photo: "BrianJi_headshot.jpg"
  },
  {
    name: "Sophia Sherzai",
    degree: "",
    role: "Clinical Research Technician",
    lab: "",
    bio: "Sophia Sherzai helps participants complete behavioral tasks while the team records brain activity in the epilepsy monitoring unit.",
    groups: ["epilepsy", "cognition"],
    photo: "SophiaSherzai_headshot.jpg"
  }
];
