import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import styles from './EditInsumosModal.module.css';
import { fornecedorService } from "../../services/FornecedoresService";
import tipoInsumoService from '../../services/TipoInsumoService';
import unidadeInsumoService from '../../services/UnidadeInsumoService';

const EditInsumosModal = ({ isOpen, onClose, insumo, onSave }) => {
    const [formData, setFormData] = useState(null);
    const [fornecedores, setFornecedores] = useState([]);
    const [tiposOptions, setTiposOptions] = useState([]);
    const [unidadesOptions, setUnidadesOptions] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
    if (insumo && fornecedores.length > 0) {
      
      let fornecedorId = insumo.fornecedor || "";

      const fornecedorEncontrado = fornecedores.find(f => 
        f.id === insumo.fornecedor || 
        f.razaoSocial === insumo.fornecedor || 
        f.nomeFantasia === insumo.fornecedor 
      );

      if (fornecedorEncontrado) {
        fornecedorId = fornecedorEncontrado.id;
      }

      setFormData({
        ...insumo,
        valor: parseFloat(insumo.valor) || 0,
        quantidade: String(insumo.quantidade) || "0",
        tipo: insumo.tipo || "",
        unidade: insumo.unidade || "",
        fornecedor: fornecedorId,
      });
    }
  }, [insumo, fornecedores]);

    useEffect(() => {
      const fetchData = async () => {
        if (isOpen) {
          try {
            setIsLoading(true);
            const [fornData, tiposData, unidadesData] = await Promise.all([
              fornecedorService.getAll(),
              tipoInsumoService.getAll(),
              unidadeInsumoService.getAll(),
            ]);

            setFornecedores(fornData);

            setTiposOptions(
              tiposData.sort((a, b) => a.tipo.localeCompare(b.tipo))
            );

            setUnidadesOptions(
              unidadesData.sort((a, b) => a.tipo.localeCompare(b.tipo))
            );
          } catch (error) {
            console.error("Erro ao carregar dados:", error);
          } finally {
            setIsLoading(false);
          }
        }
      };
      fetchData();
    }, [isOpen]);

    const handleChange = (e) => {
        const { name, value, type } = e.target;

        let newValue = value;

        if (type === "number") {
            if (value.includes("-") || Number(value) < 0) return;
            newValue = value;
        }

        if (name === "quantidade") {
            newValue = value.replace(/,/g, ".");
        }

        setFormData(prev => ({
            ...prev,
            [name]: newValue
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.tipo === "") {
            alert("Por favor, selecione um Tipo de Insumo válido.");
            return;
        }

        if (formData.fornecedor === "" || formData.fornecedor === "0") {
            alert("Por favor, selecione um Fornecedor.");
            return;
        }

        onSave(formData);
    };

    const formatDateForInput = (dateString) => {
        if (!dateString) return "";
        return dateString.split("T")[0];
    };

    if (!formData) return null;

    if (isLoading && isOpen && !fornecedores.length) {
        return (
            <Modal isOpen={isOpen} onClose={onClose}>
                <div className={styles.loadData}>Carregando dados...</div>
            </Modal>
        );
    }

    

    return (
      <Modal isOpen={isOpen} onClose={onClose}>
        <form onSubmit={handleSubmit} className={styles.editInsumoForm}>
          <h2>Editar Insumo</h2>

          <div className={styles.formGroup}>
            <label htmlFor="nome">Nome do Insumo</label>
            <input
              type="text"
              id="nome"
              name="nome"
              value={formData.nome || ""}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="tipo">Tipo</label>
            <select
              id="tipo"
              name="tipo"
              value={formData.tipo}
              onChange={handleChange}
              required
            >
              <option value="">Selecione</option>
              {tiposOptions.map((tipo) => (
                <option key={tipo.id} value={tipo.tipo}>
                  {tipo.tipo}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="fornecedor">Fornecedor</label>
            <select
              id="fornecedor"
              name="fornecedor"
              value={formData.fornecedor}
              onChange={handleChange}
              required
            >
              <option value="">Selecione um Fornecedor</option>
              {fornecedores.map((forn) => (
                <option key={forn.id} value={forn.id}>
                  {forn.razaoSocial}
                </option>
              ))}
            </select>
          </div>
        
        <div className={styles.row}>
          <div className={styles.formGroup} style={{flex: 1}}>
            <label htmlFor="quantidade">Quantidade</label>
            <input
              type="text"
              id="quantidade"
              name="quantidade"
              value={formData.quantidade}
              onChange={handleChange}
              required
            />
          </div>
            <div className={styles.formGroup} style={{flex: 1}}>
                <label htmlFor="unidade">Unidade</label>
                <select
                    id="unidade"
                    name="unidade"
                    value={formData.unidade}
                    onChange={handleChange}
                    required
                >
                    <option value="">Selecione</option>
                    {unidadesOptions.map(u => (
                        <option key={u.id} value={`${u.tipo} (${u.unidade})`}>
                            {u.tipo} ({u.unidade})
                        </option>
                    ))}
                </select>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="valor">Valor (R$)</label>
            <input
              type="number"
              step="0.01"
              id="valor"
              name="valor"
              value={formData.valor}
              min="0"
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="descricao">Descrição</label>
            <input
              type="text"
              id="descricao"
              name="descricao"
              value={formData.descricao || ""}
              onChange={handleChange}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="validade">Data de Validade</label>
            <input
              type="date"
              id="validade"
              name="validade"
              value={formatDateForInput(formData.validade)}
              onChange={handleChange}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="dataRegistro">Data de Registro</label>
            <input
              type="date"
              id="dataRegistro"
              name="dataRegistro"
              value={formatDateForInput(formData.dataRegistro)}
              onChange={handleChange}
            />
          </div>

          <div className={styles.modalActions}>
            <button
              type="button"
              onClick={onClose}
              className={styles.btnSecondary}
            >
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

export default EditInsumosModal;
