import React, { useState } from 'react';
import styles from './CadastroUsuario.module.css';
import { FaArrowLeft } from 'react-icons/fa';
import { userService } from '../services/UserService';
import { useNavigate } from "react-router";
import ConfirmRegistrationModal from '../components/user/ConfirmRegistrationModal';
import Toast from '../components/common/Toast';

const CadastroUsuario = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nome: '',
    perfil: '',
    email: '',
    telefone: '',
    senha: '',
    repetirSenha: ''
  });

  const [showConfirmModal, setShowConfirmModal] = useState(false);


  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const closeToast = () => {
    setToast(null);
  };

  // --- Funções de formatação ---
  const onlyNumbers = (value) => value.replace(/\D/g, '');

  const formatTelefone = (value) => {
    const digits = onlyNumbers(value).slice(0, 11);
    if (digits.length <= 10) {
      return digits.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
    } else {
      return digits.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
    }
  };

  // --- Captura das mudanças dos inputs ---
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'telefone') {
      setFormData({ ...formData, [name]: formatTelefone(value) });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const confirmRegistration = async () => {
    setShowConfirmModal(false);

    try {
      const userPayload = {
        name: formData.nome.trim(),
        role: formData.perfil,
        email: formData.email.trim(),
        phone: formData.telefone.trim(),
        password: formData.senha,
      };

      await userService.create(userPayload);

      showToast('Usuário cadastrado com sucesso!', 'success');

      setFormData({
        nome: '',
        perfil: '',
        email: '',
        telefone: '',
        senha: '',
        repetirSenha: ''
      });
    } catch (error) {
      console.error('Erro ao cadastrar usuário:', error.response?.data || error.message);
      showToast(
        `Erro ao cadastrar usuário: ${error.response?.data?.message || "Verifique os dados e tente novamente."
        }`,
        'error'
      );
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.senha !== formData.repetirSenha) {
      showToast('As senhas não coincidem!', 'error');
      return;
    }

    const requiredFields = ['nome', 'perfil', 'email', 'telefone', 'senha', 'repetirSenha'];
    const isFormValid = requiredFields.every(field => formData[field].trim() !== '');

    if (isFormValid) {
      setShowConfirmModal(true);
    } else {
      showToast('Por favor, preencha todos os campos obrigatórios.', 'error');
    }
  };

  return (
    <>
      <div className={styles.pageContainer}>
        <header className={styles.pageHeader}>
          <button className={styles.backButton} onClick={() => { navigate(-1) }}>
            <FaArrowLeft />
          </button>
          <h1>Cadastrar Usuário</h1>
          <div style={{ width: "170px" }} />
        </header>

        <main className={styles.content}>
          <form className={styles.formContainer} onSubmit={handleSubmit}>
            <div className={styles.formRow}>
              <input
                type="text"
                name="nome"
                placeholder="Nome"
                value={formData.nome}
                onChange={handleChange}
                required
              />
              <select
                name="perfil"
                value={formData.perfil}
                onChange={handleChange}
                required
              >
                <option value="">Perfil</option>
                <option value="admin">Administrador</option>
                <option value="vendas">Vendas</option>
                <option value="operacao">Operação</option>
              </select>
            </div>

            <div className={styles.formRow}>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="telefone"
                placeholder="Telefone"
                value={formData.telefone}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.formRow}>
              <input
                type="password"
                name="senha"
                placeholder="Senha"
                value={formData.senha}
                onChange={handleChange}
                required
              />
              <input
                type="password"
                name="repetirSenha"
                placeholder="Repetir senha"
                value={formData.repetirSenha}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className={styles.saveButton}>
              SALVAR
            </button>
          </form>

          <ConfirmRegistrationModal
            showModal={showConfirmModal}
            onConfirm={confirmRegistration}
            onCancel={() => setShowConfirmModal(false)}
          />
        </main>
      </div>


      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={closeToast}
        />
      )}
    </>
  );
};

export default CadastroUsuario;
