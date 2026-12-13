// Group identifiers follow the scientific interests in the supplied site.
// Neurology AI and neurotechnology share a group but have separate teams.
window.topics = {
  stimulation: 'Stimulation', epilepsy: 'Epilepsy', cancer: 'Cancer neuroscience',
  sleep: 'Sleep', cognition: 'Cognition', neurotech: 'Neurotechnology', ai: 'Artificial intelligence'
}
window.groups = [
  {
    id: 'stimulation', name: 'Stimulation', icon: 'Zap', color: '#ac9aff',
    focus: 'Mapping connections with electrical pulses and timing stimulation to brain activity.',
    question: 'When does a pulse change a network?',
    intro: 'A brief pulse at one recording site can evoke a response at another. We measure the timing and shape of these cortico-cortical evoked potentials (CCEPs) to study how signals travel between brain regions.',
    methods: 'Single-pulse electrical stimulation, CCEPs, closed-loop stimulation and responsive neurostimulation (RNS)',
    papers: ['39143083','35247646','32882382'], art: 'probe'
  },
  {
    id: 'epilepsy', name: 'Epilepsy', icon: 'Activity', color: '#85b6ff',
    focus: 'Tracking where seizures start, how they spread, and why they stop.',
    question: 'Why do seizures take different paths?',
    intro: 'We compare seizures within the same person to see which cortical and thalamic regions become active, and in what order. Recordings from individual neurons add detail to the patterns we see across an entire network.',
    methods: 'Stereo-EEG (sEEG), electrocorticography (ECoG), single-unit recordings and thalamic network analysis',
    papers: ['40404918','38886376','35104646'], art: 'brain'
  },
  {
    id: 'cancer', name: 'Cancer Neuroscience', icon: 'Microscope', color: '#ffa38d',
    focus: 'Studying how gliomas interact with the neural circuits around them.',
    question: 'How does a tumor change its neighboring circuits?',
    intro: 'In collaboration with neurosurgical teams, we study electrical signals near the margins of brain tumors. Registering electrode locations to imaging helps us ask how local activity relates to tumor location and seizures.',
    methods: 'Intraoperative electrophysiology, imaging, electrode reconstruction and spectral analysis',
    papers: ['42358667','41551154','37138086','31534222'], art: 'neuron'
  },
  {
    id: 'sleep', name: 'Sleep', icon: 'Moon', color: '#8cd2ce',
    focus: 'Following the rhythms that coordinate the sleeping brain and support memory.',
    question: 'How do distant regions keep time during sleep?',
    intro: 'We look for short bursts of activity called spindles and ripples in recordings from the cortex, thalamus and hippocampus. We also compare patterns during learning with those that return during sleep.',
    methods: 'Intracranial and scalp EEG, sleep staging, spindle and ripple detection, and neural replay analysis',
    papers: ['39561183','35589391','19461004'], art: 'brain'
  },
  {
    id: 'cognition', name: 'Cognition', icon: 'Brain', color: '#f3bc86',
    focus: 'Linking neural signals to language, memory and the choices people make.',
    question: 'How does a neuron represent meaning?',
    intro: 'We follow individual neurons while participants listen to speech, retrieve memories and make decisions. Comparing responses across words or choices lets us test what those neurons encode and how their activity relates to behavior.',
    methods: 'Single-neuron recordings, language tasks, neuroeconomics and computational models of behavior',
    papers: ['42310453','38961302','38297120'], art: 'neuron'
  },
  {
    id: 'neuroai', name: 'Neurotechnology & NeuroAI', icon: 'CircuitBoard', color: '#d2a5f8',
    focus: 'Building neural interfaces and testing AI models against human recordings.',
    question: 'What can a new interface reveal?',
    intro: 'Our engineers build tools for recording many neurons at once. Our computational teams use the resulting signals to study how neural networks process information and to test what machine learning models learn from EEG.',
    methods: 'Neuropixels probes, microelectrode arrays, neural decoding and interpretable machine learning',
    papers: ['35102333','37697108','40204693'], art: 'probe'
  }
]
window.teams = [
  {
    id: 'epilepsy-neuromodulation', name: 'Epilepsy & Neuromodulation', groups: ['epilepsy','stimulation'],
    labs: ['cash','paulk','salami','zelmann','hadar'], art: 'brain',
    focus: 'Can the sequence of activity across a seizure network help identify when and where to stimulate?',
    intro: 'The team combines recordings from the epilepsy monitoring unit with responses to electrical stimulation. Comparing spontaneous and evoked activity helps us study how seizure pathways vary between events and between people.',
    papers: ['40404918','39052021','39143083']
  },
  {
    id: 'cognition-sleep', name: 'Cognition & Sleep', groups: ['cognition','sleep'],
    labs: ['cash','paulk','zelmann','hadar'], art: 'neuron',
    focus: 'Which neural patterns recur during sleep after a person learns a task?',
    intro: 'We compare recordings made during wakefulness with activity during sleep. The team studies the timing of cortical rhythms and looks for traces of specific actions in the activity of individual neurons.',
    papers: ['35589391','39561183','37659409']
  },
  {
    id: 'neurotechnology', name: 'Neurotechnology', groups: ['neurotech','stimulation'],
    labs: ['cash','paulk','zelmann','hadar'], art: 'probe',
    focus: 'How can we record individual neurons and communicate with a network in real time?',
    intro: 'This team brings together electrode design, operating room recordings and real-time signal processing. We develop tools to locate electrodes, separate signals from neighboring cells and deliver stimulation in response to ongoing activity.',
    papers: ['41588011','37697108','35044788','32882382']
  },
  {
    id: 'cancer-neuroscience', name: 'Cancer Neuroscience', groups: ['cancer'],
    labs: ['paulk','hadar'], art: 'neuron',
    focus: 'How does electrical activity change across the boundary of an infiltrating glioma?',
    intro: 'Researchers and surgeons combine high-density recordings with images collected around surgery. The goal is to relate the electrical behavior of cortical tissue to its position relative to the tumor.',
    papers: ['42358667','41551154','37138086']
  },
  {
    id: 'ai-neurology', name: 'AI in Neurology & Neuroscience of AI', groups: ['ai','cognition'],
    labs: ['cash','hadar'], art: 'brain',
    focus: 'What do language models and human neurons have in common?',
    intro: 'We compare models of language with recordings from people speaking and listening. A parallel line of work evaluates how AI handles clinical text and EEG, including where a model fails or requires human review.',
    papers: ['42310453','43109142','39668843']
  }
]
window.labFocus = {
  cash: 'Human brain rhythms across scales',
  paulk: 'Neural interfaces and cortical circuits',
  salami: 'Seizure dynamics and propagation',
  zelmann: 'Brain states and closed-loop stimulation',
  hadar: 'Epilepsy therapeutics, AI and neuroeconomics'
}
