
export enum Section {
  English = 'English Language',
  LogicalQuantitative = 'Logical & Quantitative Ability',
  Personality = 'Personality Test',
  SalesAptitude = 'Sales Aptitude',
}

export interface Question {
  question: string;
  options: string[];
  correctAnswer?: string;
  explanation?: string;
}

export interface UserAnswer {
  question: string;
  answer: string;
}
