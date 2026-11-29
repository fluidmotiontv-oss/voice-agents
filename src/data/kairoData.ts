export interface VoiceDemo {
  id: string;
  agentName: string;
  buttonLabel: string;
  sector: string;
  title: string;
  description: string;
  durationSeconds: number;
  voicePitch: number;
  voiceRate: number;
  transcript: {
    speaker: 'Agent' | 'Caller';
    name: string;
    time: string;
    startSec: number;
    text: string;
  }[];
}

export interface ComparisonRow {
  capability: string;
  kairo: 'check';
  typical: 'cross' | 'limited' | 'check';
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  initials: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HERO_IMAGE_PATH = '/src/assets/images/kairo_hero_architecture_1795567420047.jpg';

export const PROBLEM_ITEMS = [
  'Inflated usage fees',
  'Vendor lock-in',
  'Limited customisation & control',
  'Generic AI experiences',
  'Data trapped inside third-party platforms',
];

export const OWNERSHIP_PILLARS = [
  {
    title: 'Your prompts.',
    description: 'Edit and improve them whenever you like.',
  },
  {
    title: 'Your workflows.',
    description: 'Designed around your business, not ours.',
  },
  {
    title: 'Your data.',
    description: 'Stays inside infrastructure you control.',
  },
  {
    title: 'Your stack.',
    description: 'Connect the AI models & services you choose.',
  },
];

export const MODEL_FREEDOM_ITEMS = [
  {
    title: 'Choose your AI model',
    description: 'Use the model that best suits your business — not your provider.',
  },
  {
    title: 'Upgrade whenever you want',
    description: 'Adopt the latest AI models as they become available.',
  },
  {
    title: 'Optimise for cost',
    description: 'Run lower-cost models for simple tasks and premium models where quality matters most.',
  },
  {
    title: 'Future-proof your investment',
    description: 'Your infrastructure evolves with AI instead of becoming obsolete.',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  { capability: 'Customer-owned infrastructure', kairo: 'check', typical: 'cross' },
  { capability: 'Customer-owned & customisable dashboard', kairo: 'check', typical: 'cross' },
  { capability: 'Transparent infrastructure costs', kairo: 'check', typical: 'cross' },
  { capability: 'Enterprise-grade security & encryption', kairo: 'check', typical: 'cross' },
  { capability: 'Intelligent human handoff', kairo: 'check', typical: 'cross' },
  { capability: 'Kiwi voice & tone and custom AI personality', kairo: 'check', typical: 'cross' },
  { capability: 'Long-term system ownership', kairo: 'check', typical: 'cross' },
  { capability: 'Flexible migration paths', kairo: 'check', typical: 'cross' },
  { capability: 'Integrations with CRM, Calendar, SMS, Email, Microsoft, Google', kairo: 'check', typical: 'cross' },
  { capability: 'Call analytics, conversation insights & performance reporting', kairo: 'check', typical: 'limited' },
  { capability: 'Call recording & conversation history', kairo: 'check', typical: 'limited' },
  { capability: 'Knowledge-driven conversations', kairo: 'check', typical: 'limited' },
  { capability: 'Inbound AI phone answering', kairo: 'check', typical: 'check' },
  { capability: 'Outbound AI calling', kairo: 'check', typical: 'limited' },
  { capability: 'Multi-language AI support', kairo: 'check', typical: 'check' },
];

export const WHY_KAIRO_PILLARS = [
  {
    index: '01',
    title: 'Commercial strategy',
    description: 'Customer acquisition and operational thinking baked into every deployment.',
  },
  {
    index: '02',
    title: 'Automation expertise',
    description: 'Workflow architecture and integrations designed for real operational environments.',
  },
  {
    index: '03',
    title: 'Operational practicality',
    description: 'Built around how businesses actually work and tailored to your own ecosystem.',
  },
];

export const SWITCHING_STATS = [
  {
    value: '85%',
    title: 'of unanswered callers won’t call back.',
    detail: 'Captured before competitors get the opportunity.',
  },
  {
    value: '24/7',
    title: 'Every call answered.',
    detail: 'No missed opportunities.',
  },
  {
    value: '10+',
    title: 'Simultaneous conversations.',
    detail: 'No queues. No busy signals.',
  },
  {
    value: '70%',
    title: 'Reduce operating costs.',
    detail: 'From $0.30 per interaction.',
  },
  {
    value: '3–9',
    title: 'months to typical ROI.',
    detail: 'Investment that pays back fast.',
  },
];

export const VOICE_DEMOS: VoiceDemo[] = [
  {
    id: 'cam',
    agentName: 'Cam',
    buttonLabel: 'Play Cam',
    sector: 'Sales Outreach',
    title: 'Outbound follow-up after a proposal',
    description:
      'Sales agent Cam follows up on a proposal, answers questions and books the next meeting.',
    durationSeconds: 34,
    voicePitch: 0.94,
    voiceRate: 1.02,
    transcript: [
      {
        speaker: 'Agent',
        name: 'Cam',
        time: '00:02',
        startSec: 2,
        text: "Kia ora Mark, it's Cam calling from Apex Commercial in Auckland. Just following up on the solar fleet proposal we sent across on Tuesday — have you got a quick minute?",
      },
      {
        speaker: 'Caller',
        name: 'Mark',
        time: '00:10',
        startSec: 10,
        text: 'Oh hey Cam, yeah I looked through it yesterday. Looks solid, just wondering how the installation timeline works across our three regional depots.',
      },
      {
        speaker: 'Agent',
        name: 'Cam',
        time: '00:18',
        startSec: 18,
        text: 'Good question — we stage each depot over a single weekend so your fleet stays operational on Monday morning. Would Thursday at 10:30am work for a 20-minute walkthrough with our lead engineer?',
      },
      {
        speaker: 'Caller',
        name: 'Mark',
        time: '00:28',
        startSec: 28,
        text: 'Thursday 10:30am works well. Send the calendar invite through.',
      },
      {
        speaker: 'Agent',
        name: 'Cam',
        time: '00:31',
        startSec: 31,
        text: "Done — I've locked that in and emailed the invite straight to your inbox. Speak Thursday, Mark.",
      },
    ],
  },
  {
    id: 'tui',
    agentName: 'Tui',
    buttonLabel: 'Play Tui',
    sector: 'Charities',
    title: 'Outbound fundraising campaign',
    description:
      'AI agent Tui engages supporters, shares a fundraising campaign and encourages donations.',
    durationSeconds: 32,
    voicePitch: 1.08,
    voiceRate: 1.0,
    transcript: [
      {
        speaker: 'Agent',
        name: 'Tui',
        time: '00:02',
        startSec: 2,
        text: "Kia ora Aroha, this is Tui calling on behalf of Aotearoa Youth Lifeline. Thank you so much for supporting our winter appeal last year — do you have two minutes?",
      },
      {
        speaker: 'Caller',
        name: 'Aroha',
        time: '00:10',
        startSec: 10,
        text: "Hi Tui, yes sure. What's the appeal focused on this season?",
      },
      {
        speaker: 'Agent',
        name: 'Tui',
        time: '00:14',
        startSec: 14,
        text: "This month we're funding free regional counselling sessions for 400 secondary students across Northland and Waikato. Every $45 covers one full confidential session.",
      },
      {
        speaker: 'Caller',
        name: 'Aroha',
        time: '00:24',
        startSec: 24,
        text: "I'd love to contribute $90 again this year.",
      },
      {
        speaker: 'Agent',
        name: 'Tui',
        time: '00:28',
        startSec: 28,
        text: "Ngā mihi nui, Aroha. I've texted a secure donation link to your mobile so you can complete that in under thirty seconds.",
      },
    ],
  },
  {
    id: 'marama',
    agentName: 'Marama',
    buttonLabel: 'Play Marama',
    sector: 'Customer Care',
    title: 'Inbound customer enquiries',
    description:
      'AI agent Marama answers common questions, provides information and routes callers to the right team when needed.',
    durationSeconds: 30,
    voicePitch: 1.04,
    voiceRate: 0.99,
    transcript: [
      {
        speaker: 'Agent',
        name: 'Marama',
        time: '00:02',
        startSec: 2,
        text: "Kia ora, you've reached Southern Cross Freight customer care. My name's Marama — how can I help you today?",
      },
      {
        speaker: 'Caller',
        name: 'Sam',
        time: '00:08',
        startSec: 8,
        text: "Hi, I'm checking on consignment 4829 headed down to Christchurch. Is it still arriving before 3pm?",
      },
      {
        speaker: 'Agent',
        name: 'Marama',
        time: '00:14',
        startSec: 14,
        text: "Let me check our live dispatch board for you. Consignment 4829 cleared the Picton ferry this morning and is scheduled for Hornby depot delivery at 1:45pm today.",
      },
      {
        speaker: 'Caller',
        name: 'Sam',
        time: '00:23',
        startSec: 23,
        text: 'Awesome, can I update the unloading bay contact before the driver arrives?',
      },
      {
        speaker: 'Agent',
        name: 'Marama',
        time: '00:27',
        startSec: 27,
        text: "No problem — I'm transferring you directly to our South Island dispatch coordinator now with your consignment details already on their screen.",
      },
    ],
  },
  {
    id: 'isla',
    agentName: 'Isla',
    buttonLabel: 'Play Isla',
    sector: 'Medical & Clinics',
    title: 'Appointments & promotional campaigns',
    description:
      'AI agent Isla books appointments from inbound enquiries and proactively contacts patients about new offers.',
    durationSeconds: 33,
    voicePitch: 1.1,
    voiceRate: 1.0,
    transcript: [
      {
        speaker: 'Agent',
        name: 'Isla',
        time: '00:02',
        startSec: 2,
        text: "Good morning, Ponsonby Dental Studio, Isla speaking. Are you calling to book an appointment or ask about our treatments?",
      },
      {
        speaker: 'Caller',
        name: 'Liam',
        time: '00:09',
        startSec: 9,
        text: "Hi Isla, I'm hoping to book a hygiene check and exam sometime next week after 4pm.",
      },
      {
        speaker: 'Agent',
        name: 'Isla',
        time: '00:15',
        startSec: 15,
        text: 'I can see Dr. Patel has an opening next Wednesday at 4:30pm or Thursday at 5:15pm. We also have our autumn whitening check-up package running — would you like Wednesday at 4:30pm?',
      },
      {
        speaker: 'Caller',
        name: 'Liam',
        time: '00:25',
        startSec: 25,
        text: 'Wednesday at 4:30pm is ideal, thanks.',
      },
      {
        speaker: 'Agent',
        name: 'Isla',
        time: '00:29',
        startSec: 29,
        text: "You're all booked in for Wednesday at 4:30pm, Liam. I've sent an SMS confirmation with parking details.",
      },
    ],
  },
];

export const REAL_RESULTS = [
  {
    industry: 'Hospitality',
    metric: '47%',
    headline: 'more after-hours bookings*',
    description: 'AI answered calls that previously went to voicemail.',
  },
  {
    industry: 'Financial Services',
    metric: '156k',
    headline: 'calls handled monthly*',
    description: 'AI achieved 94% first-call resolution and $7.7M annual savings.',
  },
  {
    industry: 'Property & Real Estate',
    metric: '34x ROI',
    headline: 'from faster lead response*',
    description:
      'Responding to new enquiries within 90sec increases conversion rates & maximises every sales opportunity.',
  },
  {
    industry: 'Trades & Home Services',
    metric: '37%',
    headline: 'higher lead conversion*',
    description:
      'AI responds to enquiries immediately, helping trades and service businesses convert more leads into booked jobs.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Struan Abernethy',
    role: 'Chief Executive',
    bio: 'Leads the growth and strategic direction of KAIRO — empowering businesses with AI capabilities that deliver practical commercial outcomes.',
    image: '/src/assets/images/kairo_team_struan_1795567419980.jpg',
    initials: 'SA',
  },
  {
    name: 'Sarah Whitehouse',
    role: 'Head of Innovation & Strategic Clients',
    bio: 'Bridges strategy and execution — ensuring KAIRO projects move quickly, clearly and with strong communication throughout implementation and beyond.',
    image: '/src/assets/images/kairo_team_sarah_1795567421121.jpg',
    initials: 'SW',
  },
  {
    name: 'Gemma Ede',
    role: 'Head of Marketing',
    bio: "Leads KAIRO's brand and customer experience — helping businesses understand the opportunity AI Voice Agents can create.",
    image: '/src/assets/images/kairo_team_gemma_1795567420158.jpg',
    initials: 'GE',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is an AI voice agent?',
    answer:
      'An AI voice agent is a conversational software system that handles real phone calls in natural spoken language. Unlike rigid keypad menus or scripted bots, it listens, understands context from your business knowledge base, answers questions, books appointments, and updates your internal systems in real time.',
  },
  {
    question: 'What can KAIRO voice agent actually do?',
    answer:
      'KAIRO voice agents handle inbound customer support, qualify leads, book and reschedule calendar appointments, follow up proposals or overdue invoices outbound, capture structured intake details into your CRM, send follow-up SMS or email confirmations, and transfer complex calls seamlessly to the right team member.',
  },
  {
    question: 'How does AI phone answering work?',
    answer:
      'Calls route through your existing New Zealand phone numbers into your dedicated voice pipeline. Speech is transcribed in milliseconds, processed against your approved prompts, business documents, and live CRM or calendar APIs, and spoken back in a natural Kiwi-tuned voice — all with full logging inside your dashboard.',
  },
  {
    question: 'What does customer-owned infrastructure actually mean?',
    answer:
      'Instead of renting seats inside a closed third-party SaaS platform, your voice workflows, prompt architecture, call recordings, transcripts, analytics dashboard, and model connections are deployed inside cloud infrastructure you control. You hold the keys, the data, and the long-term asset.',
  },
  {
    question: 'How is KAIRO different from other NZ AI voice providers?',
    answer:
      'Most providers resell white-labelled SaaS platforms with recurring per-minute markups and zero architectural ownership. KAIRO designs and builds custom systems directly into your ecosystem with transparent pass-through infrastructure costs, genuine Kiwi voice tuning, and complete freedom to swap AI models as technology evolves.',
  },
  {
    question: 'Can KAIRO integrate with our CRM?',
    answer:
      'Yes. We connect directly with HubSpot, Salesforce, Pipedrive, Zoho, Microsoft Dynamics, ServiceM8, Cliniko, Xero, Google Workspace, Microsoft 365, and custom REST or webhook APIs so every call reads and writes live customer records automatically.',
  },
  {
    question: 'Can KAIRO book appointments automatically?',
    answer:
      'Yes. Your voice agent checks real-time availability across Google Calendar, Outlook, Cliniko, or job-dispatch calendars, proposes suitable times, confirms booking details, and dispatches instant SMS or email calendar invites without manual back-and-forth.',
  },
  {
    question: 'Can calls be transferred to a human?',
    answer:
      'Yes. Intelligent human handoff is built into every deployment. When a caller requests a specialist, raises a sensitive issue, or hits a defined escalation rule, the agent warm-transfers the call to the right staff member along with a concise summary of the conversation.',
  },
  {
    question: 'How long does deployment take?',
    answer:
      'Most KAIRO Voice Agents are scoped, built, integrated into your workflows, tested, and ready to launch in as little as 2 weeks, depending on the complexity of your internal system integrations.',
  },
  {
    question: 'Do you offer managed services?',
    answer:
      'Yes. While you own the deployed system outright, our Auckland team offers optional ongoing optimisation, prompt refinement, call-quality auditing, and model upgrades as your business grows.',
  },
  {
    question: 'Can a KAIRO Voice Agent make calls?',
    answer:
      'Yes. Beyond 24/7 inbound reception, KAIRO builds compliant outbound agents for proposal follow-ups, appointment reminders, charity supporter outreach, speed-to-lead callbacks, and post-service check-ins.',
  },
  {
    question: 'What visibility do I have over my KAIRO Voice Agent?',
    answer:
      'You get a customisable, customer-owned dashboard featuring full call recordings, searchable transcripts, outcome tagging, sentiment and resolution analytics, and transparent direct infrastructure usage costs.',
  },
];

export const DEPLOYMENT_STEPS = [
  {
    step: '01',
    title: 'Discovery Meeting',
    description: 'We learn about your business, goals, customer journey and existing systems.',
  },
  {
    step: '02',
    title: 'Tailored Business Case & Demo',
    description:
      'We help you prepare a business case and build a Voice Agent demo using your business context.',
  },
  {
    step: '03',
    title: 'Solution Design Workshop',
    description:
      'Together we refine workflows, voice, tone, integrations and knowledge before development begins.',
  },
  {
    step: '04',
    title: 'Build & Integration',
    description: 'We build, test and integrate your Voice Agent into your existing infrastructure.',
  },
  {
    step: '05',
    title: 'Launch & Handover',
    description:
      'Go live with training, documentation and ongoing optimisation available as your business evolves.',
  },
];
