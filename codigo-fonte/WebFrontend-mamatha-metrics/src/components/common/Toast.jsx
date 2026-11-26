import React, { useEffect } from 'react';
import styles from './Toast.module.css';

const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000); // 3000ms = 3 segundos

    return () => {
      clearTimeout(timer);
    };
  }, [onClose]);

  const toastClasses = `${styles.toast} ${styles[type]}`;

  return (
    <div className={toastClasses}>
      <p>{message}</p>
      <button onClick={onClose} className={styles.closeButton}>×</button>
    </div>
  );
};

export default Toast;