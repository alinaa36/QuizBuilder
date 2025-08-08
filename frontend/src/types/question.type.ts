export const QUESTION_TYPES = {
  BOOLEAN: "BOOLEAN",
  INPUT: "INPUT",
  CHECKBOX: "CHECKBOX",
} as const;

export type QUESTION_TYPE = typeof QUESTION_TYPES[keyof typeof QUESTION_TYPES];
