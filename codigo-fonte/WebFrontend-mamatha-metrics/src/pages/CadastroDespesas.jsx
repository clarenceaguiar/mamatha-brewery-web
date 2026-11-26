import React, { useState, useEffect } from "react";
import Select from "react-select";
import { FaArrowLeft } from "react-icons/fa";
import styles from "./CadastroDespesas.module.css";
import despesasService from "../services/DespesasService";
import { fornecedorService } from "../services/FornecedoresService";
import { useNavigate } from "react-router";
import ConfirmRegistrationModal from "../components/despesas/ConfirmRegistrationModal";
import Toast from "../components/common/Toast";

const CadastroDespesas = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    tipo: "",
    valor: "",
    dataDespesa: "",
    fornecedor: "",
    formaPagamento: "",
    statusPagamento: "",
    dataVencimento: "",
    dataPagamento: "",
    numeroNota: "",
    observacoes: "",
    chaveNota: "",
  });

  const [fornecedoresOptions, setFornecedoresOptions] = useState([]);
  const [isLoadingFornecedores, setIsLoadingFornecedores] = useState(true);

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [toast, setToast] = useState(null);

  const observacoesMaxLength = 80;

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };
  const closeToast = () => setToast(null);

  useEffect(() => {
    const loadFornecedores = async () => {
      try {
        setIsLoadingFornecedores(true);
        const data = await fornecedorService.getAll();

        const options = data.map((f) => ({
          value: f.id,
          label: f.nomeFantasia || f.razaoSocial,
        }));

        setFornecedoresOptions(options);
      } catch (error) {
        console.error("Falha ao carregar fornecedores:", error);
        showToast(
          "Não foi possível carregar a lista de fornecedores.",
          "error"
        );
      } finally {
        setIsLoadingFornecedores(false);
      }
    };

    loadFornecedores();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "chaveNota") {
      const numericValue = value.replace(/\D/g, "");
      setFormData({ ...formData, [name]: numericValue });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleFornecedorChange = (selectedOption) => {
    setFormData((prev) => ({
      ...prev,
      fornecedor: selectedOption ? selectedOption.value : "",
    }));
  };

  const confirmRegistration = async () => {
    setShowConfirmModal(false);

    try {
      const payload = {
        tipo: formData.tipo,
        valor: String(formData.valor) || "0",
        dataDespesa: formData.dataDespesa,
        fornecedor: formData.fornecedor,
        formaPagamento: formData.formaPagamento,
        statusPagamento: formData.statusPagamento,
        dataVencimento: formData.dataVencimento,
        dataPagamento: formData.dataPagamento || null,
        observacoes: formData.observacoes,
        numeroNota: formData.numeroNota,
        chaveNota: formData.chaveNota,
      };

      await despesasService.create(payload);

      showToast("Despesa cadastrada com sucesso!", "success");

      setFormData({
        tipo: "",
        valor: "",
        dataDespesa: "",
        fornecedor: "",
        formaPagamento: "",
        statusPagamento: "",
        dataVencimento: "",
        dataPagamento: "",
        numeroNota: "",
        observacoes: "",
        chaveNota: "",
      });
    } catch (error) {
      console.error(
        "Erro ao cadastrar despesa:",
        error.response?.data || error.message
      );
      showToast(
        `Erro ao cadastrar despesa: ${
          error.response?.data?.message ||
          "Verifique os campos e tente novamente."
        }`,
        "error"
      );
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const requiredFields = [
      "tipo",
      "valor",
      "dataDespesa",
      "fornecedor",
      "statusPagamento",
      "formaPagamento",
      "dataVencimento",
    ];
    const isFormValid = requiredFields.every((field) => formData[field]);

    if (!isFormValid) {
      showToast("Por favor, preencha todos os campos obrigatórios.", "error");
      return;
    }
    const valorNumerico = parseFloat(formData.valor);
    if (valorNumerico <= 0) {
      showToast("O valor deve ser maior que zero.", "error");
      return;
    }
    const chaveNotaLimpa = formData.chaveNota.trim();
    if (chaveNotaLimpa.length > 0 && chaveNotaLimpa.length !== 44) {
      showToast("A chave da nota deve ter exatamente 44 dígitos.", "error");
      return;
    }
    setShowConfirmModal(true);
  };

  return (
    <>
      <div className={styles.pageContainer}>
        <header className={styles.pageHeader}>
          <button
            className={styles.backButton}
            onClick={() => {
              navigate(-1);
            }}
          >
            {FaArrowLeft()}
          </button>
          <h1>Cadastrar Despesa</h1>
          <div style={{ width: "170px" }} />
        </header>

        <main className={styles.content}>
          <form className={styles.formContainer} onSubmit={handleSubmit}>
            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <label htmlFor="tipo">Tipo</label>
                <select
                  id="tipo"
                  type="text"
                  name="tipo"
                  value={formData.tipo}
                  onChange={handleChange}
                >
                  <option value="">Selecione</option>
                  <option value="Água">Água</option>
                  <option value="Luz">Luz</option>
                  <option value="Telefone">Telefone</option>
                  <option value="Internet">Internet</option>
                  <option value="Aluguel">Aluguel</option>
                  <option value="MaterialEscritório">
                    Material de Escritório
                  </option>
                  <option value="Fornecedores">Fornecedores</option>
                  <option value="ServiçosDiversos">Serviços Diversos</option>
                  <option value="Outros">Outros</option>
                </select>
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="valor">Valor (R$) *</label>
                <input
                  id="valor"
                  type="number"
                  step="0.01"
                  min="0.01"
                  name="valor"
                  value={formData.valor}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <label htmlFor="fornecedor">Fornecedor *</label>
                <Select
                  id="fornecedor"
                  name="fornecedor"
                  options={fornecedoresOptions}
                  isLoading={isLoadingFornecedores}
                  isClearable
                  isSearchable
                  placeholder="Selecione ou digite para buscar..."
                  onChange={handleFornecedorChange}
                  value={fornecedoresOptions.find(
                    (option) => option.value === formData.fornecedor
                  )}
                  noOptionsMessage={() => "Nenhum fornecedor encontrado"}
                />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="dataDespesa">Data da Despesa *</label>
                <input
                  id="dataDespesa"
                  type="date"
                  name="dataDespesa"
                  value={formData.dataDespesa}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <label htmlFor="formaPagamento">Forma de Pagamento *</label>
                <select
                  id="formaPagamento"
                  name="formaPagamento"
                  value={formData.formaPagamento}
                  onChange={handleChange}
                >
                  <option value="">Selecione</option>
                  <option value="Pix">Pix</option>
                  <option value="Boleto">Boleto</option>
                  <option value="Cartao_Credito">Cartão de Crédito</option>
                  <option value="Cartao_Debito">Cartão de Débito</option>
                  <option value="Dinheiro">Dinheiro</option>
                </select>
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="statusPagamento">Status do Pagamento *</label>
                <select
                  id="statusPagamento"
                  name="statusPagamento"
                  value={formData.statusPagamento}
                  onChange={handleChange}
                >
                  <option value="">Selecione</option>
                  <option value="Pendente">Pendente</option>
                  <option value="Pago">Pago</option>
                </select>
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <label htmlFor="dataVencimento">Data de Vencimento *</label>
                <input
                  id="dataVencimento"
                  type="date"
                  name="dataVencimento"
                  value={formData.dataVencimento}
                  onChange={handleChange}
                />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="dataPagamento">Data de Pagamento</label>
                <input
                  id="dataPagamento"
                  type="date"
                  name="dataPagamento"
                  value={formData.dataPagamento}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <label htmlFor="numeroNota">Número da Nota (Opcional)</label>
                <input
                  id="numeroNota"
                  type="text"
                  name="numeroNota"
                  value={formData.numeroNota}
                  onChange={handleChange}
                />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="chaveNota">Chave da Nota (Opcional)</label>
                <input
                  id="chaveNota"
                  type="text"
                  name="chaveNota"
                  value={formData.chaveNota}
                  onChange={handleChange}
                  maxLength={44}
                  inputMode="numeric"
                  placeholder="Apenas números (44 dígitos)"
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div
                className={`${styles.inputGroup} ${styles.fullWidth} ${styles.textareaGroup}`}
              >
                {" "}
                <label htmlFor="observacoes">Observações (Opcional)</label>
                <textarea
                  id="observacoes"
                  name="observacoes"
                  value={formData.observacoes}
                  onChange={handleChange}
                  maxLength={observacoesMaxLength}
                />
                <span className={styles.charCount}>
                  {formData.observacoes.length}/{observacoesMaxLength}
                </span>
              </div>
            </div>

            <button type="submit" className={styles.saveButton}>
              SALVAR
            </button>
          </form>

          <ConfirmRegistrationModal
            showModal={showConfirmModal}
            onConfirm={confirmRegistration}
            onCancel={() => setShowConfirmModal(false)}
            confirmationText="Confirmar cadastro da despesa?"
          />
        </main>
      </div>

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={closeToast} />
      )}
    </>
  );
};

export default CadastroDespesas;
