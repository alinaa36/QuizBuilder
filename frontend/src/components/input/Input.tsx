import { useState, FC, InputHTMLAttributes } from "react";
import styles from "./Input.module.css";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  required?: boolean;
}

const Input: FC<InputProps> = ({
  label,
  required,
  value,
  onChange,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className={styles["form-group"]}>
      {label && (
        <label className={styles["form-label"]}>
          {label} {required && "*"}
        </label>
      )}
      <input
        className={styles["form-input"]}
        value={value}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...props}
      />
    </div>
  );
};

export default Input;
