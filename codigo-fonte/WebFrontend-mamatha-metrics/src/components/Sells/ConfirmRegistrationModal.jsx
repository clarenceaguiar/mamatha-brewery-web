import React from 'react';
import styles from './ConfirmRegistrationModal.module.css';

const ConfirmRegistrationModal = ({ showModal, onConfirm, onCancel }) => {
  if (!showModal) {
    return null;
  }

  
  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <h2>Confirmar cadastro</h2>
        <p>Deseja salvar esta venda?</p>
        <div className={styles.modalButtons}>
          <button className={styles.confirmButton} onClick={onConfirm}>Confirmar</button>
          <button className={styles.cancelButton} onClick={onCancel}>Cancelar</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmRegistrationModal;