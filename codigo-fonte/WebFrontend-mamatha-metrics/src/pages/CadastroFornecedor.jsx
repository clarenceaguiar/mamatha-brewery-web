import React, { useState } from "react";
import styles from "./CadastroFornecedor.module.css";
import { FaArrowLeft } from "react-icons/fa";
import { fornecedorService } from "../services/FornecedoresService";
import { useNavigate } from "react-router";
import Toast from "../components/common/Toast";

const CadastroFornecedor = () => {
  const navigate = useNavigate();
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const [formData, setFormData] = useState({
    razaoSocial: "",
    nomeFantasia: "",
    cnpj: "",
    inscricaoMunicipal: "",
    endereco: "",
    telefone: "",
    email: "",
    representante: "",
    cpfRepresentante: "",
    telefoneRepresentante: "",
    emailRepresentante: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.razaoSocial.trim()) {
      newErrors.razaoSocial = "A razão social é obrigatória.";
    }
    if (!formData.cnpj.trim()) {
      newErrors.cnpj = "O cnpj é obrigatório.";
    }
    if (!formData.inscricaoMunicipal.trim()) {
      newErrors.inscricaoMunicipal = "A inscrição municipal é obrigatória.";
    }
    if (!formData.endereco.trim()) {
      newErrors.endereco = "O endereço é obrigatório.";
    }
    if (!formData.telefone.trim()) {
      newErrors.telefone = "O telefone é obrigatório.";
    }
    if (!formData.email.trim()) {
      newErrors.email = "O email é obrigatório.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Formato de email inválido.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const onlyNumbers = (value) => value.replace(/\D/g, "");

  const formatCPF = (value) => {
    const digits = onlyNumbers(value).slice(0, 11);
    return digits
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  };

  const formatCNPJ = (value) => {
    const digits = onlyNumbers(value).slice(0, 14);
    return digits
      .replace(/(\d{2})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1/$2")
      .replace(/(\d{4})(\d{1,2})$/, "$1-$2");
  };

  const formatCpfCnpj = (value) => {
    const digits = onlyNumbers(value);
    if (digits.length <= 11) return formatCPF(digits);
    return formatCNPJ(digits);
  };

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

    setErrors((prevErrors) => ({ ...prevErrors, [name]: undefined }));

    if (name === "cnpj") {
      formattedValue = formatCpfCnpj(value);
    }

    if (name === "cpfRepresentante") {
      formattedValue = formatCpfCnpj(value);
    }

    if (name === "telefone" || name === "telefoneRepresentante") {
      formattedValue = formatTelefone(value);
    }

    setFormData({ ...formData, [name]: formattedValue });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      setToast({
        show: true,
        message:
          "Por favor, preencha todos os campos obrigatórios corretamente.",
        type: "error",
      });
      return;
    }

    try {
      const fornecedorPayload = {
        razaoSocial: formData.razaoSocial.trim(),
        nomeFantasia: formData.nomeFantasia.trim(),
        cnpj: formData.cnpj.replace(/\D/g, ""),
        inscricaoMunicipal: formData.inscricaoMunicipal.trim(),
        endereco: formData.endereco.trim(),
        telefone: formData.telefone.replace(/\D/g, ""),
        email: formData.email.trim(),
        representante: formData.representante.trim(),
        cpfRepresentante: formData.cpfRepresentante.replace(/\D/g, ""),
        telefoneRepresentante: formData.telefoneRepresentante.replace(
          /\D/g,
          ""
        ),
        emailRepresentante: formData.emailRepresentante.trim(),
      };

      await fornecedorService.create(fornecedorPayload);

      setToast({
        show: true,
        message: "Forncedor cadastrado com sucesso!",
        type: "success",
      });
      setFormData({
        razaoSocial: "",
        nomeFantasia: "",
        cnpj: "",
        inscricaoMunicipal: "",
        endereco: "",
        telefone: "",
        email: "",
        representante: "",
        cpfRepresentante: "",
        telefoneRepresentante: "",
        emailRepresentante: "",
      });
      setErrors({});
    } catch (error) {
      console.error(
        "Erro ao cadastrar Fornecedor:",
        error.response?.data || error.message
      );
      setToast({
        show: true,
        message:
          error.response?.data?.message ||
          "Erro ao cadastrar Fornecedor. Verifique os dados e tente novamente.",
        type: "error",
      });
    }
  };

  return (
    <>
      <div className={styles.pageContainer}>
        <header className={styles.pageHeader}>
          <button className={styles.backButton} onClick={() => navigate(-1)}>
            <FaArrowLeft />
          </button>
          <h1>Cadastrar fornecedor</h1>
          <div style={{ width: "170px" }} />
        </header>
        <main className={styles.content}>
          <form className={styles.formContainer} onSubmit={handleSubmit}>
            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <input
                  type="text"
                  name="razaoSocial"
                  placeholder="Razão social"
                  value={formData.razaoSocial}
                  onChange={handleChange}
                />
                {errors.razaoSocial && (
                  <p className={styles.errorMessage}>{errors.razaoSocial}</p>
                )}
              </div>

              <div className={styles.inputGroup}>
                <input
                  type="text"
                  name="nomeFantasia"
                  placeholder="Nome fantasia"
                  value={formData.nomeFantasia}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <input
                  type="text"
                  name="cnpj"
                  placeholder="CNPJ"
                  value={formData.cnpj}
                  onChange={handleChange}
                />
                {errors.cnpj && (
                  <p className={styles.errorMessage}>{errors.cnpj}</p>
                )}
              </div>

              <div className={styles.inputGroup}>
                <input
                  type="text"
                  name="inscricaoMunicipal"
                  placeholder="Inscrição Municipal"
                  value={formData.inscricaoMunicipal}
                  onChange={handleChange}
                />
                {errors.inscricaoMunicipal && (
                  <p className={styles.errorMessage}>
                    {errors.inscricaoMunicipal}
                  </p>
                )}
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
                {errors.endereco && (
                  <p className={styles.errorMessage}>{errors.endereco}</p>
                )}
              </div>

              <div className={styles.inputGroup}>
                <input
                  type="tel"
                  name="telefone"
                  placeholder="Telefone"
                  value={formData.telefone}
                  onChange={handleChange}
                />
                {errors.telefone && (
                  <p className={styles.errorMessage}>{errors.telefone}</p>
                )}
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && (
                  <p className={styles.errorMessage}>{errors.email}</p>
                )}
              </div>

              <div className={styles.inputGroup}>
                <input
                  type="text"
                  name="representante"
                  placeholder="Representante"
                  value={formData.representante}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <input
                  type="text"
                  name="cpfRepresentante"
                  placeholder="CPF Representante"
                  value={formData.cpfRepresentante}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.inputGroup}>
                <input
                  type="tel"
                  name="telefoneRepresentante"
                  placeholder="Telefone Representante"
                  value={formData.telefoneRepresentante}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <input
                  type="email"
                  name="emailRepresentante"
                  placeholder="Email representante"
                  value={formData.emailRepresentante}
                  onChange={handleChange}
                />
              </div>
              <div className={styles.inputGroup}></div>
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

export default CadastroFornecedor;
