import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import styles from './EditFornecedorModal.module.css';

const EditFornecedorModal = ({ isOpen, onClose, fornecedor, onSave }) => {
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    setFormData(fornecedor);
  }, [fornecedor]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!formData) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className={styles.editUserForm}>
        <h2>Editar Fornecedor</h2>

         <div className={styles.formGroup}>
          <label htmlFor="razaoSocial">Razão Social</label>
          <input type="text" id="razaoSocial" name="razaoSocial" value={formData.razaoSocial} onChange={handleChange} />
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="nomeFantasia">Nome Fantasia</label>
          <input type="text" id="nomeFantasia" name="nomeFantasia" value={formData.nomeFantasia} onChange={handleChange} required />
        </div>
        
        <div className={styles.formGroup}>
          <label htmlFor="cnpj">CNPJ</label>
          <input type="text" id="cnpj" name="cnpj" value={formData.cnpj} onChange={handleChange} required />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="inscricaoMunicipal">Incriçao Municipal</label>
          <input type="text" id="inscricaoMunicipal" name="inscricaoMunicipal" value={formData.inscricaoMunicipal} onChange={handleChange} required />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="endereco">Endereço</label>
          <input type="text" id="endereco" name="endereco" value={formData.endereco} onChange={handleChange} required />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="telefone">Telefone</label>
          <input type="text" id="telefone" name="telefone" value={formData.telefone} onChange={handleChange} required />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="representante">Representante</label>
          <input type="text" id="representante" name="representante" value={formData.representante} onChange={handleChange} required />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="telefoneRepresentante">Telefone Representante</label>
          <input type="text" id="telefoneRepresentante" name="telefoneRepresentante" value={formData.telefoneRepresentante} onChange={handleChange} required />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="emailRepresentante">Email Representante</label>
          <input type="email" id="emailRepresentante" name="emailRepresentante" value={formData.emailRepresentante} onChange={handleChange} required />
        </div>

        {/* <div className={styles.formGroup}>
          <label htmlFor="dataRegistro">Data de Registro</label>
          <input type="date" id="dataRegistro" name="dataRegistro"
            value={formData.dataRegistro.split('T')[0]} onChange={handleChange} />
        </div> */}

        <div className={styles.modalActions}>
          <button type="button" onClick={onClose} className={styles.btnSecondary}>Cancelar</button>
          <button type="submit" className={styles.btnPrimary}>Salvar Alterações</button>
        </div>
      </form>
    </Modal>
  );
};

export default EditFornecedorModal;
