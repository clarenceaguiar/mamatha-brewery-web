import React, { useEffect } from 'react';
import styles from './SuccessModal.module.css';
import { FiCheckCircle } from 'react-icons/fi';

const SuccessModal = ({ show, onClose, title, message, duration = 2000 }) => {
    // Fecha o modal automaticamente após a 'duration'
    useEffect(() => {
        if (show) {
            const timer = setTimeout(() => {
                onClose();
            }, duration);

            return () => clearTimeout(timer);
        }
    }, [show, onClose, duration]);

    if (!show) {
        return null;
    }

    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modalContainer}>
                <FiCheckCircle className={styles.successIcon} />
                <h2 className={styles.title}>{title}</h2>
                <p className={styles.message}>{message}</p>
            </div>
        </div>
    );
};

export default SuccessModal;