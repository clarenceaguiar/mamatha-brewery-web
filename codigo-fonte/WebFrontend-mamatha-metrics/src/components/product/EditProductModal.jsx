import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal';
import styles from './EditProductModal.module.css';
import TipoProdutoService from '../../services/TipoProdutoService';
import UnidadeProdutoService from '../../services/UnidadeProdutoService';

const EditProductModal = ({ isOpen, onClose, product, onSave }) => {
  const [formData, setFormData] = useState(null);
  const [tiposOptions, setTiposOptions] = useState([]);
  const [unidadesOptions, setUnidadesOptions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (isOpen) {
        try {
          setIsLoading(true);
          const [tiposData, unidadesData] = await Promise.all([
            TipoProdutoService.getAll(),
            UnidadeProdutoService.getAll(),
          ]);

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

  useEffect(() => {
    if (product && tiposOptions.length > 0) {
      setFormData({
        ...product,
        tipo: product.tipo || "",
        unidade: product.unidade || "",
      });
    }
  }, [product, tiposOptions]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prevFormData => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.tipo || formData.tipo === "") {
      alert("Por favor, selecione um tipo de produto válido.");
      return;
    }

    if (!formData.unidade || formData.unidade === "") {
      alert("Por favor, selecione uma unidade de produto válida.");
      return;
    }

    const produtoParaSalvar = {
      id: formData.id,
      nome: formData.nome,
      tipo: formData.tipo,
      descricao: formData.descricao,
      lote: formData.lote,
      unidade: formData.unidade,
      quantidade: formData.quantidade,
      validade: formData.validade ? formData.validade : null,
      dataRegistro: formData.dataRegistro ? formData.dataRegistro : null
    };

    onSave(produtoParaSalvar);
  };

  const formatDateForInput = (dateString) => {
    if (!dateString) return '';
    return dateString.split('T')[0];
  };

  if (!formData) return null;

  if (isLoading && isOpen) {
    return (
      <Modal isOpen={isOpen} onClose={onClose}>
        <div className={styles.loadData}>Carregando dados...</div>
      </Modal>
    );
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className={styles.editProductForm}>
        <h2>Editar Produto</h2>

        <div className={styles.formGroup}>
          <label htmlFor="lote">Lote</label>
          <input
            type="text"
            id="lote"
            name="lote"
            value={formData.lote || ''}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="nome">Nome do Produto</label>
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
          <label htmlFor="descricao">Descrição</label>
          <input
            type="text"
            id="descricao"
            name="descricao"
            value={formData.descricao || ''}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="quantidade">Quantidade</label>
          <input
            type="number"
            id="quantidade"
            name="quantidade"
            step="any"
            value={formData.quantidade || ''}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="unidade">Unidade</label>
          <select
            id="unidade"
            name="unidade"
            value={formData.unidade}
            onChange={handleChange}
            required
          >
            <option value="">Selecione</option>
            {unidadesOptions.map((u) => (
              <option key={u.id} value={`${u.tipo} (${u.unidade})`}>
                {u.tipo} ({u.unidade})
              </option>
            ))}
          </select>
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

export default EditProductModal;