import mTwinsnap from './assets/m-twinsnap.webp';
import mKural from './assets/m-kural.webp';
import mNexus from './assets/m-nexus.webp';
import mN8n from './assets/m-n8n.webp';
import mConcierge from './assets/m-concierge.webp';
import mAws from './assets/m-aws.webp';
import mCode from './assets/m-code.webp';
import mBlender from './assets/m-blender.webp';
import pTwinsnap from './assets/p-twinsnap.webp';
import pKural from './assets/p-kural.webp';
import pNexus from './assets/p-nexus.webp';
import dTwinMap from './assets/d-twin-map.webp';
import dTwinPanel from './assets/d-twin-panel.webp';
import dKuralChart from './assets/d-kural-chart.webp';
import dKuralGst from './assets/d-kural-gst.webp';
import dNexusLeads from './assets/d-nexus-leads.webp';
import dNexusFlow from './assets/d-nexus-flow.webp';

export const EMAIL = 'sathyaops01@gmail.com';
export const HANDLE = '@sathya.ops';
export const HANDLE_URL = 'https://www.instagram.com/sathya.ops'; // change if the handle lives elsewhere
export const LIVE_DEMO_URL = 'https://palm-crest-dubai.vercel.app/?brand=Aeon%20and%20Trisl';
export const GITHUB_URL = 'https://github.com/sathya-ops-01';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/sathya-sri-a6057330a/';
export const PHONE = '+91 93616 93865';
export const WHATSAPP_URL = `https://wa.me/919361693865?text=${encodeURIComponent('Hi SathyaOps, I would like to discuss a project.')}`;

export const TOPICS = ['TwinSnap3D Demo', 'Kural Ledger Early Access', 'NexusGTM AI Agent', 'Custom 3D Web + AI Build'] as const;
export type Topic = (typeof TOPICS)[number];

export const ROW_1 = [mTwinsnap, mKural, mNexus, mN8n];
export const ROW_2 = [mConcierge, mAws, mCode, mBlender];

export interface Project {
  name: string; label: string; description: string;
  topic?: Topic; // set => "Preview Concept", otherwise "Live Project"
  images: [string, string, string]; alts: [string, string, string];
}

export const PROJECTS: Project[] = [
  {
    name: 'TwinSnap3D', label: 'Flagship Suite • Live Demo',
    description: 'Real Estate Suite — Interactive 3D Visual Property Showcase + Live Inventory CRM & AI Concierge.',
    images: [dTwinMap, dTwinPanel, pTwinsnap],
    alts: ['TwinSnap3D 3D plot layout', 'Plot availability panel', 'TwinSnap3D concept dashboard'],
  },
  {
    name: 'Kural Ledger', label: 'FinTech Product • In Development',
    description: 'Smart Finance & Business Accounting Tool — Automated expense tracking, GST/tax clarity, and real-time cashflow insights.',
    topic: 'Kural Ledger Early Access',
    images: [dKuralChart, dKuralGst, pKural],
    alts: ['Cashflow chart', 'GST summary', 'Kural Ledger concept dashboard'],
  },
  {
    name: 'NexusGTM', label: 'AI Growth Engine • In Development',
    description: 'AI Sales & Lead Automation Agent — Autonomous multi-channel outreach, lead scoring, and 24/7 meeting booking powered by n8n & LLMs.',
    topic: 'NexusGTM AI Agent',
    images: [dNexusLeads, dNexusFlow, pNexus],
    alts: ['Scored lead list', 'Automation workflow', 'NexusGTM concept dashboard'],
  },
];

export const SKILLS = ['Java', 'Python', 'Blender 3D', 'Three.js / WebGL', 'React & Next.js', 'TypeScript', 'Tailwind & GSAP', 'AWS Cloud', 'DevOps & CI/CD', 'Docker', 'AI & Machine Learning', 'Autonomous AI Agents', 'n8n Workflow Automation', 'Prompt Engineering'];

export const CAPABILITIES = [
  ['3D Web & Blender Visualization', 'Interactive Three.js, WebGL, and Blender 3D environments engineered to captivate buyers in 3 seconds.'],
  ['Autonomous AI Agents & ML', 'Custom AI sales concierges and intelligent agents built with Python, LLMs, and vector knowledge bases.'],
  ['n8n Workflow Automation', 'End-to-end automated pipelines connecting WhatsApp, Email, CRM, and databases with zero manual work.'],
  ['Full-Stack Web & Software', 'Scalable web applications and business tools built with React, Next.js, TypeScript, Java, and Python.'],
  ['AWS Cloud & DevOps', 'High-availability cloud architecture, containerized deployments, and automated CI/CD pipelines.'],
];
