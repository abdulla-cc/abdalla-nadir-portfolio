export interface Experience {
  role: string
  org: string
  unit: string
  location: string
  period: string
  mode: string
  summary: string
  highlights: string[]
  tags: string[]
}

export const experience: Experience[] = [
  {
    role: 'Software Engineer Intern',
    org: 'Centre for Intelligent Cloud Computing (CICC)',
    unit: 'Faculty of Information Science and Technology, Multimedia University',
    location: 'Melaka, Malaysia',
    period: 'Jul 2026 – 17 Oct 2026',
    mode: 'On-site',
    summary:
      'An academic internship under faculty supervision covering software development, data analysis and automation.',
    highlights: [
      'Worked across the frontend, backend, scrapers and database of SuaraMY (MySuara), then helped integrate the sentiment analysis platform.',
      'Developed backend APIs and supported the integration of multilingual sentiment analysis.',
      'Built an advanced Power BI report and training guide, and helped three coworkers with their modules.',
      'Built and tested n8n workflows for appointment reminders and future time-slot generation.',
      'Contributed to backend planning and team discussions for a Leave Management System.',
    ],
    tags: ['FastAPI', 'PostgreSQL', 'Web Scraping', 'XLM-RoBERTa', 'Power BI', 'n8n'],
  },
]
