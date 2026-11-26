import React, { useState, useEffect, useCallback } from 'react';
import Select from 'react-select';
import { FaArrowLeft } from 'react-icons/fa';
import styles from './CadastroInsumos.module.css';
import insumosService from '../services/InsumosService';
import { fornecedorService } from '../services/FornecedoresService';
import { useNavigate } from "react-router";
import ConfirmRegistrationModal from '../components/insumos/ConfirmRegistrationModal';
import Toast from '../components/common/Toast';
import { Tag, PackagePlus } from 'lucide-react';
import tipoInsumoService from '../services/TipoInsumoService';
import unidadeInsumoService from '../services/UnidadeInsumoService';
import TipoInsumoModal from '../components/insumos/TipoInsumoModal';
import UnidadeInsumoModal from '../components/insumos/UnidadeInsumoModal';


const CadastroInsumos = () => {
    
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        nome: '',
        tipo: '',
        unidade: '',
        descricao: '',
        quantidade: '', 
        fornecedor: '',
        fornecedorId: '',
        valor: '',      
        validade: '',
        dataRegistro: ''
    });

    const [fornecedoresOptions, setFornecedoresOptions] = useState([]);
    const [isLoadingFornecedores, setIsLoadingFornecedores] = useState(true);

    const [showConfirmModal, setShowConfirmModal] = useState(false);

    const [showTipoModal, setShowTipoModal] = useState(false);
    const [showUnidadeModal, setShowUnidadeModal] = useState(false);
    const [tiposInsumo, setTiposInsumo] = useState([]);
    const [unidadesInsumo, setUnidadesInsumo] = useState([]);

    const [toast, setToast] = useState(null);

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3500);
    };

    const closeToast = () => setToast(null);

    const fetchTipos = useCallback(async () => {
        try {
            const data = await tipoInsumoService.getAll();
            setTiposInsumo(data);
        } catch {
            showToast("Erro ao carregar tipos de insumo.", 'error');
        }
    }, []);

    const fetchUnidades = useCallback(async () => {
        try {
            const data = await unidadeInsumoService.getAll();
            setUnidadesInsumo(data);
        } catch {
            showToast("Erro ao carregar unidades de insumo.", 'error');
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

    useEffect(() => {
        const loadFornecedores = async () => {
            try {
                setIsLoadingFornecedores(true);
                const data = await fornecedorService.getAll();
                console.log("Fornecedores carregados:", data);

                const options = data.map((fornecedor) => ({
                    value: fornecedor.id,
                    label: fornecedor.razaoSocial || fornecedor.representante || fornecedor.nomeFantasia || fornecedor.nome || 'Sem nome',
                }));

                setFornecedoresOptions(options);
            } catch (error) {
                console.error("Erro ao carregar fornecedores:", error);
                showToast("Não foi possível carregar a lista de fornecedores.", "error");
                setFornecedoresOptions([]);
            } finally {
                setIsLoadingFornecedores(false);
            }
        };

        loadFornecedores();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
      
        if (["quantidade", "valor"].includes(name)) {
            if (Number(value) < 0) return;
        }

        setFormData({ ...formData, [name]: value });
    };

    const handleFornecedorChange = (selectedOption) => {
        setFormData((prev) => ({
            ...prev,
            fornecedor: selectedOption ? selectedOption.label : "",
            fornecedorId: selectedOption ? selectedOption.value : "",
        }));
    };

    const confirmRegistration = async () => {
        setShowConfirmModal(false); 
        
        try {
            const payload = {
                Nome: formData.nome,
                Tipo: formData.tipo,
                Unidade: formData.unidade,
                Descricao: formData.descricao,
                Quantidade: Number(formData.quantidade) || 0,
                Fornecedor: formData.fornecedorId, 
                Valor: Number(formData.valor) || 0, 
                Validade: formData.validade,      
                DataRegistro: formData.dataRegistro 
            };

            await insumosService.create(payload);

            showToast('Insumo cadastrado com sucesso!', 'success');
            
            setFormData({
                nome: '',
                tipo: '',
                unidade: '',
                descricao: '',
                quantidade: '',
                fornecedor: '',
                fornecedorId: '',
                valor: '',
                validade: '',
                dataRegistro: ''
            });

        } catch (error) {
            console.error('Erro ao cadastrar insumo:', error.response?.data || error.message);
            
            showToast(
                `Erro ao cadastrar insumo: ${
                    error.response?.data?.message || 'Verifique os campos e tente novamente.'
                }`,
                'error'
            );
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const requiredFields = ['nome', 'tipo', 'unidade', 'quantidade', 'fornecedorId', 'valor', 'validade', 'dataRegistro'];
        const isFormValid = requiredFields.every(field => formData[field]);

        if (isFormValid) {
            setShowConfirmModal(true);
        } else {
            showToast('Por favor, preencha todos os campos obrigatórios.', 'error');
        }
    };

    const handleCancel = () => setShowConfirmModal(false);

    const handleOpenTipoModal = () => setShowTipoModal(true);
    const handleCloseTipoModal = () => setShowTipoModal(false);

    const handleSaveTipo = async (nomeTipo) => {
        try {
            if (nomeTipo) {
            await tipoInsumoService.create({ tipo: nomeTipo });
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
                await unidadeInsumoService.create(unidadeData);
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
            <h1>Cadastro de Insumos</h1>
            <div className={styles.actionButtons}>
              <button
                type="button"
                className={styles.iconButton}
                title="Adicionar novo tipo"
                onClick={handleOpenTipoModal}
              >
                <Tag size={20} />
              </button>

              <button
                type="button"
                className={styles.iconButton}
                title="Adicionar nova unidade"
                onClick={handleOpenUnidadeModal}
              >
                <PackagePlus size={20} />
              </button>
            </div>
          </header>

          
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label htmlFor="nome">Nome *</label>
                  <input
                    id="nome"
                    type="text"
                    name="nome"
                    value={formData.nome}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label htmlFor="tipo">Tipo</label>
                  <select
                    id="tipo"
                    name="tipo"
                    value={formData.tipo}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecione</option>
                    {tiposInsumo.map((tipo) => (
                      <option key={tipo.id} value={tipo.tipo}>
                        {tipo.tipo}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.allLineRow}>
                <div className={styles.inputGroup}>
                  <label htmlFor="descricao">Descrição</label>
                  <input
                    id="descricao"
                    type="text"
                    name="descricao"
                    value={formData.descricao}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label htmlFor="quantidade">Quantidade *</label>
                  <input
                    id="quantidade"
                    type="number"
                    step="0.01"
                    name="quantidade"
                    min="0"
                    value={formData.quantidade}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label htmlFor="unidade">Unidade</label>
                  <select
                    id="unidade"
                    name="unidade"
                    value={formData.unidade}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecione</option>
                    {unidadesInsumo.map((unidade) => (
                      <option
                        key={unidade.id}
                        value={`${unidade.tipo} (${unidade.unidade})`}
                      >
                        {unidade.tipo} ({unidade.unidade})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label htmlFor="fornecedor">Fornecedor *</label>
                  <Select
                    id="fornecedor"
                    name="fornecedor"
                    options={fornecedoresOptions}
                    isLoading={isLoadingFornecedores}
                    isClearable
                    placeholder="Selecione..."
                    onChange={handleFornecedorChange}
                    value={
                      fornecedoresOptions.find(
                        (option) =>
                          option.value === formData.fornecedorId ||
                          option.label === formData.fornecedor
                      ) || null
                    }
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label htmlFor="valor">Valor Unitário (R$) *</label>
                  <input
                    id="valor"
                    type="number"
                    step="0.01"
                    name="valor"
                    min="0"
                    value={formData.valor}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label htmlFor="validade">Validade *</label>
                  <input
                    id="validade"
                    type="date"
                    name="validade"
                    value={formData.validade}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={styles.inputGroup}>
                  <label htmlFor="dataRegistro">Data de Registro *</label>
                  <input
                    id="dataRegistro"
                    type="date"
                    name="dataRegistro"
                    value={formData.dataRegistro}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className={styles.saveButtonLine}>
              <button type="submit" className={styles.saveButton}>
                SALVAR
              </button>
              </div>
            </form>
      
            <ConfirmRegistrationModal
              showModal={showConfirmModal}
              onConfirm={confirmRegistration}
              onCancel={() => setShowConfirmModal(false)}
            />

            <TipoInsumoModal
                    isOpen={showTipoModal}
                    onClose={handleCloseTipoModal}
                    onSave={handleSaveTipo}
                />

                <UnidadeInsumoModal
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

export default CadastroInsumos;