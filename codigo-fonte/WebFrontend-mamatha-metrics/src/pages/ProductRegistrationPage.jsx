import React, { useState, useEffect, useCallback } from 'react';

import styles from './ProductRegistrationPage.module.css';

import produtosService from '../services/ProdutoService';
import TipoProdutoService from '../services/TipoProdutoService';
import UnidadeProdutoService from '../services/UnidadeProdutoService';

import ConfirmRegistrationModal from '../components/product/ConfirmRegistrationModal';
import TipoProductModal from '../components/product/TipoProductModal';
import UnidadeProductModal from '../components/product/UnidadeProductModal.jsx';

import Toast from '../components/common/Toast';

import { useNavigate } from "react-router";

import { Tag, PackagePlus } from "lucide-react";
import { FaArrowLeft } from "react-icons/fa";

const initialFormData = {
    nome: '',
    tipo: '',
    descricao: '',
    quantidade: '',
    unidade: '',
    validade: '',
    registro: '',
    lote: '',
};

const ProductRegistrationPage = () => {

    const [formData, setFormData] = useState(initialFormData);
    const [showModal, setShowModal] = useState(false);
    const [showTipoModal, setShowTipoModal] = useState(false);
    const [showUnidadeModal, setShowUnidadeModal] = useState(false);

    const [toast, setToast] = useState(null);
    const [tiposProduto, setTiposProduto] = useState([]);
    const [unidadesProduto, setUnidadesProduto] = useState([]);

    const navigate = useNavigate();

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
    };

    const closeToast = () => setToast(null);

    const fetchTipos = useCallback(async () => {
        try {
            const data = await TipoProdutoService.getAll();
            setTiposProduto(data);
        } catch {
            showToast("Erro ao carregar tipos de produto.", 'error');
        }
    }, []);

    const fetchUnidades = useCallback(async () => {
        try {
            const data = await UnidadeProdutoService.getAll();
            setUnidadesProduto(data);
        } catch {
            showToast("Erro ao carregar unidades de produto.", 'error');
        }
    }, []);

    useEffect(() => {
        fetchTipos();
        fetchUnidades();
    }, [fetchTipos, fetchUnidades]);

    useEffect(() => {
        if (!showTipoModal) {
            fetchTipos();
        }
    }, [showTipoModal, fetchTipos]);

    useEffect(() => {
        if (!showUnidadeModal) {
            fetchUnidades();
        }
    }, [showUnidadeModal, fetchUnidades]);

    const handleChange = (e) => {
        const { id, value, type } = e.target;

        if (type === "number") {
            const num = Number(value);
            if (value === "-" || value.includes("-")) return;
            if (num < 0) return;
            setFormData(prev => ({ ...prev, [id]: value }));
            return;
        }

        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const { nome, tipo, descricao, quantidade, unidade, validade, registro, lote } = formData;

        if (!nome || !tipo || !descricao || !quantidade || !unidade || !validade || !registro || !lote) {
            showToast("Por favor, preencha todos os campos antes de continuar.", 'error');
            return;
        }

        setShowModal(true);
    };

    const handleConfirm = async () => {
        try {
            const novoProduto = {
                ...formData,
                validade: new Date(formData.validade),
                dataRegistro: new Date(formData.registro)
            };

            await produtosService.create(novoProduto);

            setFormData(initialFormData);
            setShowModal(false);
            showToast("Produto salvo com sucesso!", 'success');
        } catch {
            showToast("Erro ao salvar produto. Verifique os dados ou tente novamente.", 'error');
        }
    };

    const handleCancel = () => setShowModal(false);

    const handleOpenTipoModal = () => setShowTipoModal(true);
    const handleCloseTipoModal = () => setShowTipoModal(false);

    const handleSaveTipo = async (nomeTipo) => {
        try {
            if (nomeTipo) {
            await TipoProdutoService.create({ tipo: nomeTipo });
            showToast(`Tipo salvo com sucesso!`, 'success');
            }
            handleCloseTipoModal();
        } catch {
            showToast("Ocorreu um erro na operação de tipo.", 'error');
        }
    };

    const handleOpenUnidadeModal = () => setShowUnidadeModal(true);
    const handleCloseUnidadeModal = () => setShowUnidadeModal(false);

    const handleSaveUnidade = async (unidadeData) => {
        try {
            if (unidadeData) {
                await UnidadeProdutoService.create(unidadeData);
                showToast(`Unidade salva com sucesso!`, 'success');
            }
            handleCloseUnidadeModal();
        } catch {
            showToast("Ocorreu um erro na operação de unidade.", 'error');
        }
    };

    return (
        <>
            <div className={styles.pageContainer}>
                <header className={styles.pageHeader}>
                    <button className={styles.backButton} onClick={() => navigate(-1)}>
                        <FaArrowLeft />
                    </button>

                    <h1>Cadastro de Produtos</h1>

                    <div className={styles.actionButtons}>
                        <button type="button" className={styles.iconButton} title="Adicionar novo tipo" onClick={handleOpenTipoModal}>
                            <Tag size={20} />
                        </button>

                        <button type="button" className={styles.iconButton} title="Adicionar nova unidade" onClick={handleOpenUnidadeModal}>
                            <PackagePlus size={20} />
                        </button>
                    </div>
                </header>

                <form className={styles.formulario} onSubmit={handleSubmit}>
                    <div className={styles.linha}>
                        <div className={styles.inputGroup}>
                            <label htmlFor="nome">Nome</label>
                            <input id="nome" type="text" value={formData.nome} onChange={handleChange} />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="tipo">Tipo</label>
                            <select id="tipo" value={formData.tipo} onChange={handleChange}>
                                <option value="">Selecione</option>
                                {tiposProduto.map((tipo) => (
                                    <option key={tipo.id} value={tipo.tipo}>
                                        {tipo.tipo}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className={styles.linha}>
                        <div className={styles.inputGroup}>
                            <label htmlFor="descricao">Descrição</label>
                            <input id="descricao" type="text" value={formData.descricao} onChange={handleChange} />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="quantidade">Quantidade</label>
                            <input id="quantidade" type="number" value={formData.quantidade} onChange={handleChange} min="0" />
                        </div>
                    </div>

                    <div className={styles.linha}>
                        <div className={styles.inputGroup}>
                            <label htmlFor="unidade">Unidade</label>
                            <select id="unidade" value={formData.unidade} onChange={handleChange}>
                                <option value="">Selecione</option>
                                {unidadesProduto.map((unidade) => (
                                    <option key={unidade.id} value={`${unidade.tipo} (${unidade.unidade})`}>
                                        {unidade.tipo} ({unidade.unidade})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="registro">Data de registro</label>
                            <input id="registro" type="date" value={formData.registro} onChange={handleChange} />
                        </div>
                    </div>

                    <div className={styles.linha}>
                        <div className={styles.inputGroup}>
                            <label htmlFor="lote">Lote</label>
                            <input id="lote" type="text" value={formData.lote} onChange={handleChange} />
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="validade">Data Validade</label>
                            <input id="validade" type="date" value={formData.validade} onChange={handleChange} />
                        </div>
                    </div>

                    <div className={styles.salvarButtonLine}>
                        <button type="submit" className={styles.btnSalvar}>SALVAR</button>
                    </div>
                </form>

                <ConfirmRegistrationModal
                    showModal={showModal}
                    onConfirm={handleConfirm}
                    onCancel={handleCancel}
                />

                <TipoProductModal
                    isOpen={showTipoModal}
                    onClose={handleCloseTipoModal}
                    onSave={handleSaveTipo}
                />

                <UnidadeProductModal
                    isOpen={showUnidadeModal}
                    onClose={handleCloseUnidadeModal}
                    onSave={handleSaveUnidade}
                />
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

export default ProductRegistrationPage;
