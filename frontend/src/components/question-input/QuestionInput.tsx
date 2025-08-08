import React, { FC, ChangeEvent } from 'react';
import Input from '../input/Input';
interface InputQuestionProps {
  value: string;
  onChange: (value: string) => void;
}

const InputQuestion: FC<InputQuestionProps> = ({ value, onChange }) => (
  <Input
    label="Correct Answer"
    required
    value={value}
    onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
    placeholder="Enter the correct answer..."
  />
);

export default InputQuestion;
