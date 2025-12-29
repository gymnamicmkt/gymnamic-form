export interface FormData {
  name: string;
  trainingFrequency: string;
  mainObstacle?: string;
  satisfaction?: string;
  currentMethod?: string;
  mainProblem?: string;
  usedAppBefore: string;
  whyStoppedApp?: string;
  mainGoal: string;
  topPriority: string;
  awareness: string;
  attractions: string[];
  email: string;
  whatsapp?: string;
}

export type QuestionId = 
  | 'welcome'
  | 'q1' 
  | 'q2' 
  | 'q3a' 
  | 'q3b' 
  | 'q3c' 
  | 'q3d' 
  | 'q4' 
  | 'q5a' 
  | 'q6' 
  | 'q7' 
  | 'q8' 
  | 'q9' 
  | 'q10'
  | 'q11'
  | 'testimonials'
  | 'final'
  | 'video';

export interface MicroCopy {
  condition: string;
  text: string;
  icon: string;
}

export interface Question {
  id: QuestionId;
  text: string;
  subtitle?: string;
  type: 'text' | 'email' | 'single' | 'multiple';
  placeholder?: string;
  options?: string[];
  microCopies?: MicroCopy[];
  nextQuestion?: (answer: string | string[]) => QuestionId;
}
