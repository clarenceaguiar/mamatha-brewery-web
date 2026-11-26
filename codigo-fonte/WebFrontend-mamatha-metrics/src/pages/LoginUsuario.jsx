import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import styles from './LoginUsuario.module.css';
import SuccessModal from '../components/login/SuccessModal';
import MamathaLogo from '../assets/Images/MamathaLogo-removebg.png';
import { useUser } from '../Contexts/UserContext';
import LoadingButton from '../components/loadingButton/LoadingButton';

const LoginUsuario = () => {
  const { login, setUserId, setRole } = useUser();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [error, setError] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [redirectTarget, setRedirectTarget] = useState(null);

  useEffect(() => {

    if (!showSuccessModal && redirectTarget) {
      navigate(redirectTarget);
    }
  }, [showSuccessModal, redirectTarget, navigate]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await login(formData.email, formData.password);

      if (data?.jwtToken) {
        const decodedToken = jwtDecode(data.jwtToken);

        setUserId(decodedToken.nameid);
        setRole(decodedToken.role);

        const path = decodedToken.role === "Admin" ? "/homePage" :  decodedToken.role === "Vendas" ? "/sellsListPage" : "/product-list-page";
        setRedirectTarget(path);

        setShowSuccessModal(true);
        return;
      }

      setError("Erro ao autenticar. Tente novamente.");

    } catch (err) {
      if (err.response?.status === 401) {
        setError("Email ou senha inválidos!");
      } else {
        setError("Erro de conexão com o servidor. Tente novamente mais tarde.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCloseModal = () => {
    setShowSuccessModal(false);
  };


  return (
    <>
      <SuccessModal
        show={showSuccessModal}
        onClose={handleCloseModal}
        title="Login Realizado!"
        message="Redirecionando você para o painel de controle."
      />

      <div className={styles.loginPage}>
        <div className={styles.wrapper}>
          <div className={styles.logoOutsideContainer}>
            <img
              src={MamathaLogo}
              alt="Mamatha Brewery Logo"
              className={styles.mamathaLogo}
            />
          </div>
          <div className={styles.pageContainer}>
            <header className={styles.pageHeader}>
              <h1>Login</h1>
            </header>
            <h4 className={styles.pageSubtitle}>Insira suas credenciais para continuar</h4>
            <main className={styles.content}>
              <form className={styles.formContainer} onSubmit={handleSubmit}>
                <div className={styles.formRow}>
                  <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className={styles.formRow}>
                  <input type="password" name="password" placeholder="Senha" value={formData.password} onChange={handleChange} required />
                </div>
                <LoadingButton
                  type="submit"
                  isLoading={loading}
                  className={styles.saveButton}
                >
                  LOGAR
                </LoadingButton>
                {/*<p className={styles.recoveryLink}>
                            <Link to="/forgot-password">Esqueceu sua senha?</Link>
                        </p>*/}
                {error && <p className={styles.errorMessage}>{error}</p>}
              </form>
            </main>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginUsuario;