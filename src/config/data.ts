export interface Media {
  type: 'image' | 'video';
  url: string;
}

export interface Link {
  type: 'linkedin' | 'github';
  url: string;
}

export interface Project {
  id: string;
  title: string;
  date: string;
  description: string;
  tech: string[];
  isTextLogoOnly?: boolean;
  media?: Media[];
  aspectRatio?: 'mobile' | 'desktop';
  links?: Link[];
}

export const PORTFOLIO_DATA = {
  hero: {
    name: "Isa Shaikh",
    role: "Full-Stack & AI Engineer",
  },
  experience: [
    // Keeping your experience array exactly as you provided
    {
      id: "ecell",
      company: "E-cell",
      role: "Technical Core Member",
      period: "2025",
      summary: "Built digital touchpoints for entrepreneurship programs, event workflows, and technical operations.",
      stack: ["React", "Automation", "Event Systems"],
    },
    {
      id: "mak-tutorials",
      company: "Mak Tutorials",
      role: "Web Developer",
      period: "2025",
      summary: "Shipped responsive learning interfaces and streamlined content delivery for student-facing academic resources.",
      stack: ["Next.js", "Tailwind CSS", "UX"],
    },
    {
      id: "elevate-labs",
      company: "Elevate Labs",
      role: "AI Engineering Intern",
      period: "2025",
      summary: "Worked on applied AI prototypes, model-assisted workflows, and production-minded experimentation loops.",
      stack: ["AI", "Python", "Prototyping"],
    },
    {
      id: "alley-solutions",
      company: "Alley Solutions",
      role: "Full-Stack Developer",
      period: "2026",
      summary: "Developed full-stack utilities with a focus on robust data flows, operational dashboards, and reliable delivery.",
      stack: ["Full Stack", "APIs", "Dashboards"],
    },
  ],
  projects: [
    {
      id: "justicemind",
      title: "JusticeMind",
      date: "March 2026",
      description: "FastAPI + RAG pipeline benchmarking Indian laws using React TSX and Tailwind CSS.",
      tech: ["FastAPI", "RAG", "React TSX", "Tailwind"],
      media: [
        { type: 'image', url: '/projects/Justicemind/initial-jm.png' },
        { type: 'image', url: '/projects/Justicemind/compare-jm.png' },
        { type: 'image', url: '/projects/Justicemind/pdf-ref-jm.png' },
        { type: 'image', url: '/projects/Justicemind/temp-chat-jm.png' }
      ],
      aspectRatio: 'desktop',
      links: [{ type: 'linkedin', url: 'https://www.linkedin.com/posts/isa-shaikh-exe_buildinpublic-legaltech-ai-activity-7457768714826825728-4jFP' }]
    },
    {
      id: "gymcrm",
      title: "GymCRM",
      date: "November 2025",
      description: "Strictly admin-focused ERP utility for shop/gym management. Designed exclusively for backend operational control with zero customer-facing booking features.",
      tech: ["React TSX", "Node.js", "Express", "pgAdmin"],
      media: [
        { type: 'video', url: '/projects/gym-crm.mp4' } // Assuming 1 or 2 videos here based on your files
      ],
      aspectRatio: 'desktop',
    },
    {
      id: "learnexa",
      title: "LearnExa",
      date: "April 2025",
      description: "Spring Boot + React TSX full-stack educational platform.",
      tech: ["Spring Boot", "React TSX", "Full Stack"],
      media: [{ type: 'video', url: '/projects/LearnExa.mp4' }],
      aspectRatio: 'desktop',
      links: [{ type: 'github', url: 'https://github.com/IsaShaikh/smartedu-platform' }]
    },
    {
      id: "notable",
      title: "Notable",
      date: "December 2025",
      description: "React Native note-taking app with fluid iOS-like UI/UX, slide-to-delete animations, and rich text formatting.",
      tech: ["React Native", "Animations", "Mobile"],
      media: [{ type: 'video', url: '/projects/Notable.mp4' }],
      aspectRatio: 'mobile',
      links: [{ type: 'linkedin', url: 'https://www.linkedin.com/posts/isa-shaikh-exe_reactnative-typescript-notable-activity-7458495581125206016-nFNT' }]
    },
    {
      id: "mathsheet",
      title: "MathSheet",
      date: "June 2026",
      description: "Flutter app generating dynamic worksheets for BODMAS and basic mathematical operations.",
      tech: ["Flutter", "Dart", "Mobile"],
      media: [{ type: 'video', url: '/projects/Mathsheet.mp4' }],
      aspectRatio: 'mobile',
      links: [{ type: 'linkedin', url: 'https://www.linkedin.com/posts/isa-shaikh-exe_flutter-softwareengineering-buildinpublic-activity-7475430961413996545-m5fY' }]
    },
    {
      id: "voicemind",
      title: "VOICEMIND",
      date: "October 2025",
      description: "Python speech emotion detector identifying Angry, Happy, Sad, or Neutral states.",
      tech: ["Python", "Audio Processing", "Machine Learning"],
      media: [{ type: 'video', url: '/projects/voicemind.mp4' }],
      aspectRatio: 'desktop', // Ya 'mobile' agar portrait video hai
    }
  ]
};
