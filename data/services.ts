export type Service = {
  id: string;
  title: string;
  teaser: string;
  description?: string;
  icon?: string;
};

export const SERVICES: Service[] = [
  {
    id: 'appointment-setting',
    title: 'Appointment Setting',
    teaser: 'High-intent appointments delivered using conversational AI'
  },
  {
    id: 'lead-generation',
    title: 'Lead Generation',
    teaser: 'Data-driven pipelines and automated outreach'
  },
  {
    id: 'cold-calling',
    title: 'Cold Calling',
    teaser: 'Scale your outbound with natural-sounding AI agents'
  },
  {
    id: 'customer-support',
    title: 'Customer Support',
    teaser: 'Multichannel AI with escalation to human agents'
  },
  {
    id: 'ai-voice-agents',
    title: 'AI Voice Agents',
    teaser: 'State-of-the-art TTS and real-time telephony interfaces'
  }
];
