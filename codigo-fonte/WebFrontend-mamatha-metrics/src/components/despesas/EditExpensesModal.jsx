import React, { useState, useEffect, useMemo } from "react";
import Modal from "../common/Modal";
import styles from "./EditExpensesModal.module.css";
import { fornecedorService } from "../../services/FornecedoresService";

const FORMA_PAGAMENTO_OPTIONS = [
  { value: "", label: "Selecione" },
  { value: "Pix", label: "Pix" },
  { value: "Boleto", label: "Boleto" },
  { value: "Cartao_Credito", label: "Cartão de Crédito" },
  { value: "Cartao_Debito", label: "Cartão de Débito" },
  { value: "Dinheiro", label: "Dinheiro" },
];

const TIPO_OPTIONS = [
  { value: "", label: "Selecione" },
  { value: "Água", label: "Água" },
  { value: "Luz", label: "Luz" },
  { value: "Telefone", label: "Telefone" },
  { value: "Internet", label: "Internet" },
  { value: "Aluguel", label: "Aluguel" },
  { value: "Material de Escritório", label: "Material de Escritório" },
  { value: "Fornecedores", label: "Fornecedores" },
  { value: "Serviços Diversos", label: "Serviços Diversos" },
  { value: "Outros", label: "Outros" },
];

const EditExpenseModal = ({ isOpen, onClose, expense, onSave }) => {
  const [formData, setFormData] = useState(null);
  const [chaveNotaError, setChaveNotaError] = useState("");
  const [fornecedoresOptions, setFornecedoresOptions] = useState([]);
  const [loadingFornecedores, setLoadingFornecedores] = useState(false);

  const loadFornecedores = async () => {
    try {
      setLoadingFornecedores(true);
      const data = await fornecedorService.getAll();

      const options = data.map(fornecedor => ({
        value: fornecedor.id,
        label: fornecedor.razaoSocial || fornecedor.nomeFantasia || `ID: ${fornecedor.id}`,
      }));

      setFornecedoresOptions(options);
    } finally {
      setLoadingFornecedores(false);
    }
  };

  useEffect(() => {
    loadFornecedores();
  }, []);

  useEffect(() => {
    if (expense) {
      const { fornecedorNome, ...rest } = expense;
      setFormData(rest);
      setChaveNotaError("");
    }
  }, [expense]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    let newValue = value;

    if (type === "number") {
      if (value === "-" || value.includes("-")) return;
      if (Number(value) < 0) return;
    }

    if (name === "chaveNota") {
      newValue = newValue.replace(/\D/g, "");
      setChaveNotaError("");
    }

    setFormData(prev => ({ ...prev, [name]: newValue }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  if (!formData) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className={styles.editExpenseForm}>
        <h2>Editar Despesa</h2>

        <div className={styles.formGroup}>
          <label htmlFor="tipo">Tipo</label>
          <select id="tipo" name="tipo" value={formData.tipo || ""} onChange={handleChange} required>
            {TIPO_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="valor">Valor (R$)</label>
          <input 
            type="number" 
            step="0.01" 
            id="valor" 
            name="valor" 
            value={formData.valor || ""} 
            onChange={handleChange} 
            required 
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="fornecedor">Fornecedor</label>
          <select
            id="fornecedor"
            name="fornecedor"
            value={formData.fornecedor || ""}
            onChange={handleChange}
            disabled={loadingFornecedores}
          >
            <option value="">{loadingFornecedores ? "Carregando..." : "Selecione um Fornecedor"}</option>
            {fornecedoresOptions.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="formaPagamento">Forma de Pagamento</label>
          <select 
            id="formaPagamento" 
            name="formaPagamento" 
            value={formData.formaPagamento || ""} 
            onChange={handleChange}
          >
            {FORMA_PAGAMENTO_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="statusPagamento">Status do Pagamento</label>
          <select id="statusPagamento" name="statusPagamento" value={formData.statusPagamento || ""} onChange={handleChange}>
            <option value="">Selecione</option>
            <option value="Pendente">Pendente</option>
            <option value="Pago">Pago</option>
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="dataDespesa">Data da Despesa</label>
          <input 
            type="date" 
            id="dataDespesa" 
            name="dataDespesa"
            value={formData.dataDespesa ? formData.dataDespesa.split("T")[0] : ""} 
            onChange={handleChange} 
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="dataVencimento">Data de Vencimento</label>
          <input 
            type="date" 
            id="dataVencimento" 
            name="dataVencimento"
            value={formData.dataVencimento ? formData.dataVencimento.split("T")[0] : ""} 
            onChange={handleChange} 
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="dataPagamento">Data de Pagamento</label>
          <input 
            type="date" 
            id="dataPagamento" 
            name="dataPagamento"
            value={formData.dataPagamento ? formData.dataPagamento.split("T")[0] : ""} 
            onChange={handleChange} 
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="numeroNota">Número da Nota</label>
          <input 
            type="text" 
            id="numeroNota" 
            name="numeroNota" 
            value={formData.numeroNota || ""} 
            onChange={handleChange} 
          />
        </div>

        <div className={`${styles.formGroup} ${chaveNotaError ? styles.hasError : ""}`}>
          <label htmlFor="chaveNota">Chave da Nota</label>
          <input 
            type="text" 
            id="chaveNota" 
            name="chaveNota" 
            value={formData.chaveNota || ""} 
            onChange={handleChange}
            inputMode="numeric"
          />
          {chaveNotaError && <p className={styles.errorMessage}>{chaveNotaError}</p>}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="observacoes">Observações</label>
          <textarea 
            id="observacoes" 
            name="observacoes" 
            value={formData.observacoes || ""} 
            onChange={handleChange} 
            rows={3} 
          />
        </div>

        <div className={styles.modalActions}>
          <button type="button" onClick={onClose} className={styles.btnSecondary}>Cancelar</button>
          <button type="submit" className={styles.btnPrimary}>Salvar Alterações</button>
        </div>
      </form>
    </Modal>
  );
};

export default EditExpenseModal;
