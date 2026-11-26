import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import styles from './EditClientModal.module.css';

const EditClientModal = ({ isOpen, onClose, client, onSave }) => {
  const [formData, setFormData] = useState(null);

  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(client);
    setErrors({});
  }, [client]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let processedValue = value;
    let newError = null;
    if (name === 'cpfCnpj' || name === 'telefone') {
      const limit = (name === 'cpfCnpj' ? 14 : 11);
      processedValue = value.replace(/\D/g, '');
      if (value !== processedValue) {
        newError = "Apenas números são permitidos.";
      }
      if (processedValue.length > limit) {
        newError = `Limite de ${limit} caracteres excedido.`;
        processedValue = processedValue.substring(0, limit);
      }
    }
    setFormData(prev => ({ ...prev, [name]: processedValue }));
    setErrors(prev => ({ ...prev, [name]: newError }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!formData) {
    return null;
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className={styles.editClientForm}>
        <h2>Editar Cliente</h2>

        <div className={styles.formGroup}>
          <label htmlFor="nome">Nome</label>
          <input
            type="text"
            id="nome"
            name="nome"
            value={formData.nome || ''}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="cpfCnpj">CPF/CNPJ</label>
          <input
            type="text"
            id="cpfCnpj"
            name="cpfCnpj"
            value={formData.cpfCnpj || ''}
            onChange={handleChange}
            required
            inputMode="numeric"
          />
          {errors.cpfCnpj && <span className={styles.errorMessage}>{errors.cpfCnpj}</span>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="endereco">Endereço</label>
          <input
            type="text"
            id="endereco"
            name="endereco"
            value={formData.endereco || ''}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="telefone">Telefone</label>
          <input
            type="text"
            id="telefone"
            name="telefone"
            value={formData.telefone || ''}
            onChange={handleChange}
            inputMode="numeric"
          />
          {errors.telefone && <span className={styles.errorMessage}>{errors.telefone}</span>}
        </div>

        <div className={styles.modalActions}>
          <button type="button" onClick={onClose} className={styles.btnSecondary}>
            Cancelar
          </button>
          <button type="submit" className={styles.btnPrimary}>
            Salvar Alterações
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default EditClientModal;