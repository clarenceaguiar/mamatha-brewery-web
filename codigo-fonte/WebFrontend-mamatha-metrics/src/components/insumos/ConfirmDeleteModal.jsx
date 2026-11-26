import React from 'react';
import Modal from '../common/Modal';
import styles from './ConfirmDeleteModal.module.css';
import Button from '../common/Button';

const ConfirmDeleteModal = ({ isOpen, onClose, onConfirm }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2>Confirmar Exclusão</h2>
      <p>Você tem certeza que deseja excluir? <br/> Esta ação não poderá ser desfeita.</p>
      <div className={styles.modalActions}>
        <Button onClick={onClose} variant="secondary">Cancelar</Button>
        <Button onClick={onConfirm} variant="danger">Excluir</Button>
      </div>
    </Modal>
  );
};

export default ConfirmDeleteModal;