import { QUESTION_TYPE } from "./question.type";

type Question = {
  id: string;
  text: string;
  type: QUESTION_TYPE;
  correctAnswer: string;
  options: string[];
  correctAnswers: number[];
};
export type { Question };
