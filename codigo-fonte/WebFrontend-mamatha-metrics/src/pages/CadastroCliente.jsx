import React, { useState } from "react";
import styles from "./CadastroCliente.module.css";
import BarraLogo from "../components/BarraLogo/BarraLogo";
import { FaArrowLeft } from "react-icons/fa";
import { clienteService } from "../services/ClienteService";
import { useNavigate } from "react-router";
import Toast from "../components/common/Toast";

const CadastroCliente = () => {
  const navigate = useNavigate();
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const [formData, setFormData] = useState({
    nome: "",
    cpfCnpj: "",
    endereco: "",
    telefone: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.nome.trim()) {
      newErrors.nome = "O nome é obrigatório.";
    }
    if (!formData.cpfCnpj.trim()) {
      newErrors.cpfCnpj = "O CPF/CNPJ é obrigatório.";
    }
    if (!formData.telefone.trim()) {
      newErrors.telefone = "O telefone é obrigatório.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const onlyNumbers = (value) => value.replace(/\D/g, "");

  // Formata CPF (000.000.000-00)
  const formatCPF = (value) => {
    const digits = onlyNumbers(value).slice(0, 11);
    return digits
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  };

  // Formata CNPJ (00.000.000/0000-00)
  const formatCNPJ = (value) => {
    const digits = onlyNumbers(value).slice(0, 14);
    return digits
      .replace(/(\d{2})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1/$2")
      .replace(/(\d{4})(\d{1,2})$/, "$1-$2");
  };

  // CPF ou CNPJ
  const formatCpfCnpj = (value) => {
    const digits = onlyNumbers(value);
    if (digits.length <= 11) return formatCPF(digits);
    return formatCNPJ(digits);
  };

  // Formata telefone ((00) 0000-0000 ou (00) 00000-0000)
  const formatTelefone = (value) => {
    const digits = onlyNumbers(value).slice(0, 11);
    if (digits.length <= 10) {
      return digits.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
    } else {
      return digits.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === "cpfCnpj") {
      formattedValue = formatCpfCnpj(value);
    }

    if (name === "telefone") {
      formattedValue = formatTelefone(value);
    }

    setFormData({ ...formData, [name]: formattedValue });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    try {
      const clientePayload = {
        nome: formData.nome,
        cpfCnpj: formData.cpfCnpj.replace(/\D/g, ""), // só números
        endereco: formData.endereco,
        telefone: formData.telefone.replace(/\D/g, ""), // só números
      };

      await clienteService.create(clientePayload);

      setToast({
        show: true,
        message: "Cliente cadastrado com sucesso!",
        type: "success",
      });
      setFormData({
        nome: "",
        cpfCnpj: "",
        endereco: "",
        telefone: "",
      });
      setErrors({});
    } catch (error) {
      console.error(
        "Erro ao cadastrar cliente:",
        error.response?.data || error.message
      );
      setToast({
        show: true,
        message:
          error.response?.data?.message ||
          "Erro ao cadastrar cliente. Verifique os dados e tente novamente.",
        type: "error",
      });
    }
  };

  return (
    <>
      <div className={styles.pageContainer}>
        <header className={styles.pageHeader}>
          <button className={styles.backButton}>
            <FaArrowLeft onClick={() => navigate(-1)} />
          </button>
          <h1>Cadastrar Cliente</h1>
          <div style={{ width: "170px" }} />
        </header>
        <main className={styles.content}>
          <form className={styles.formContainer} onSubmit={handleSubmit}>
            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <input
                  type="text"
                  name="nome"
                  placeholder="Nome"
                  value={formData.nome}
                  onChange={handleChange}
                />
                <p
                  className={`${styles.errorMessage} ${
                    !errors.nome ? styles.hidden : ""
                  }`}
                >
                  {errors.nome || "O nome é obrigatório."}
                </p>
              </div>

              <div className={styles.inputGroup}>
                <input
                  type="text"
                  name="cpfCnpj"
                  placeholder="CPF/CNPJ"
                  value={formData.cpfCnpj}
                  onChange={handleChange}
                />
                <p
                  className={`${styles.errorMessage} ${
                    !errors.cpfCnpj ? styles.hidden : ""
                  }`}
                >
                  {errors.cpfCnpj || "O CPF/CNPJ é obrigatório."}
                </p>
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <input
                  type="text"
                  name="endereco"
                  placeholder="Endereço"
                  value={formData.endereco}
                  onChange={handleChange}
                />
                <p className={`${styles.errorMessage} ${styles.hidden}`}>
                  &nbsp;
                </p>
              </div>

              <div className={styles.inputGroup}>
                <input
                  type="tel"
                  name="telefone"
                  placeholder="Telefone"
                  value={formData.telefone}
                  onChange={handleChange}
                />
                <p
                  className={`${styles.errorMessage} ${
                    !errors.telefone ? styles.hidden : ""
                  }`}
                >
                  {errors.telefone || "O telefone é obrigatório."}
                </p>
              </div>
            </div>

            <button type="submit" className={styles.saveButton}>
              SALVAR
            </button>
          </form>
        </main>{" "}
        {toast.show && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() =>
              setToast({ show: false, message: "", type: "success" })
            }
          />
        )}
      </div>
    </>
  );
};

export default CadastroCliente;
