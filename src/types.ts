export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  liveUrl?: string;
  githubUrl?: string;
  liveNote?: string; // shown under the buttons
  tags: string[];
  keyHighlights: string[];
  category: 'AI Systems' | 'Full Stack' | 'Frontend' | 'Utility';
  image?: string; // screenshot in public/, shown instead of the CSS mockup
  imageSize?: [number, number];
  /** Wide screenshots that must not lose their sides are fitted inside the frame instead of cropped. */
  imageFit?: 'contain';
  imagePlaceholder: string; // descriptive content to render a premium visual card graphic
}

export interface Education {
  /** Set on school entries: they share one compact card. */
  short?: string;
  degree: string;
  institution: string;
  duration: string;
  grade: string;
  achievements?: string[];
}

export interface Achievement {
  title: string;
  organization: string;
  description: string;
  icon: string;
  year?: string;
  skills?: string[];
  keyPoints?: string[];
  certificateImage?: string;
  certificateId?: string;
  issueDate?: string;
  verificationUrl?: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  type: 'academic' | 'skill' | 'milestone';
}
