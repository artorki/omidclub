export type DisciplineId =
  | 'visual-arts'
  | 'cinema-photo'
  | 'theater'
  | 'music'
  | 'literature'
  | 'graphic-design';

export interface Discipline {
  id: DisciplineId;
  code: string;
  title: string;
  shortDesc: string;
  focusAreas: string[];
  formatNote: string;
  accentColor: 'blue' | 'green' | 'orange';
  isSample: boolean;
}

export type ProgramType = 'course' | 'workshop' | 'event' | 'call';
export type ProgramStatus = 'open' | 'upcoming' | 'full';

export interface ProgramItem {
  id: string;
  title: string;
  disciplineId: DisciplineId;
  type: ProgramType;
  status: ProgramStatus;
  ageRange: string;
  scheduleLabel: string;
  sessionsCount: string;
  locationLabel: string;
  summary: string;
  outcomes: string[];
  capacityRemaining?: number;
  isSample: boolean;
}

export interface ArtworkItem {
  id: string;
  title: string;
  artistDisplay: string;
  ageLabel: string;
  disciplineId: DisciplineId;
  medium: string;
  yearLabel: string;
  statement: string;
  plateVariant: 1 | 2 | 3 | 4 | 5 | 6;
  featured?: boolean;
  isSample: boolean;
}

export type ArticleCategory = 'call' | 'news' | 'essay' | 'report';

export interface ArticleItem {
  slug: string;
  title: string;
  category: ArticleCategory;
  publishedLabel: string;
  readingTimeLabel: string;
  authorLabel: string;
  excerpt: string;
  bodyParagraphs: string[];
  pullQuote?: string;
  isSample: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  isSample: boolean;
}

export interface PreRegistrationPayload {
  programId: string;
  programTitle: string;
  fullName: string;
  age: number;
  phone: string;
  guardianPhone: string;
  city: string;
  note?: string;
}

export interface MembershipPayload {
  fullName: string;
  age: number;
  phone: string;
  guardianPhone: string;
  city: string;
  disciplines: DisciplineId[];
  experienceLevel: 'beginner' | 'intermediate' | 'advanced';
  motivation: string;
}

export interface SubmissionReceipt {
  trackingCode: string;
  submittedAtIso: string;
  mode: 'demo' | 'api';
  message: string;
}
