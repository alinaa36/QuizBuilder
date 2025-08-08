import React, { FC } from "react";
import styles from "./ProgresBar.module.css";

interface ProgressBarProps {
  progress: number; 
  text: string;
}

const ProgressBar: FC<ProgressBarProps> = ({ progress, text }) => {
  return (
    <div className={styles.progress}>
      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          
        />
      </div>
      <p className={styles.progressText}>{text}</p>
    </div>
  );
};

export default ProgressBar;
