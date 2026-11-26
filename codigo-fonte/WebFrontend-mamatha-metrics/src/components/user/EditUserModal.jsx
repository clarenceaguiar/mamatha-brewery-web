import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import styles from './EditUserModal.module.css';

const EditUserModal = ({ isOpen, onClose, user, onSave }) => {
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    setFormData(user);
  }, [user]);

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
        <h2>Editar Usuário</h2>

        <div className={styles.formGroup}>
          <label htmlFor="name">Nome</label>
          <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="role">Perfil</label>
          <select name="role" id="role" value={formData.role} onChange={handleChange}required>
                <option value="">Perfil</option>
                <option value="admin">Administrador</option>
                <option value="user">Vendas</option>
                <option value="user">Operação</option>
          </select>
          {/*<input type="text" id="role" name="role" value={formData.role} onChange={handleChange} required />*/}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="email">Nova senha</label>
          <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} placeholder='Insira uma nova senha caso queira altera-la'/>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="phone">Telefone</label>
          <input type="text" id="phone" name="phone" value={formData.phone} onChange={handleChange} />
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

export default EditUserModal;
