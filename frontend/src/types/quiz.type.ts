

export interface QuizDetail {
  id: string;
  title: string;
  createdAt: string;
  questions: Question[];
}

export interface Option {
  id: string;
  value: string;
  label: string;
  questionId: string;
}

export interface Question {
  id: string;
  quizId: string;
  text: string;
  type: 'BOOLEAN' | 'INPUT' | 'CHECKBOX';
  correct: string[];
  options: Option[];
}

