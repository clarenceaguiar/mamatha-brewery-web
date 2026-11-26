import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal'; 
import styles from './UnidadeProductModal.module.css'; 
import UnidadeProdutoService from '../../services/UnidadeProdutoService';
import NovaUnidadeProductModal from './NovaUnidadeProductModal';
import ConfirmDeleteModal from './ConfirmDeleteModal'; 
import Toast from '../common/Toast'; 

const UnidadeProductModal = ({ isOpen, onClose, onUnidadeSelecionada, onUpdateList }) => { 
    const [unidadesExistentes, setUnidadesExistentes] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    
    const [isNovaUnidadeModalOpen, setIsNovaUnidadeModalOpen] = useState(false); 
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false); 
    const [unidadeParaAcao, setUnidadeParaAcao] = useState(null); 
    const [toast, setToast] = useState(null); 

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
    };

    const closeToast = () => {
        setToast(null);
    };

    const fetchUnidades = async () => {
        setIsLoading(true);
        try {
            const data = await UnidadeProdutoService.getAll();
            setUnidadesExistentes(data);
        } catch (error) {
            console.error("Erro ao buscar unidades de produto:", error);
            showToast("Erro ao buscar unidades de produto.", 'error');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (isOpen) {
            fetchUnidades();
        } 
    }, [isOpen]);
    
    const handleOperationComplete = (message, type) => {
        showToast(message, type);
        setIsNovaUnidadeModalOpen(false);
        setIsDeleteModalOpen(false);
        setUnidadeParaAcao(null); 
        fetchUnidades();
        if (onUpdateList) {
            onUpdateList(); 
        }
    }

    const handleOpenCreateModal = () => {
        setUnidadeParaAcao(null); 
        setIsNovaUnidadeModalOpen(true);
    };

    const handleOpenEditModal = (unidade) => {
        setUnidadeParaAcao(unidade);
        setIsNovaUnidadeModalOpen(true);
    };

    const handleOpenDeleteModal = (unidade) => {
        setUnidadeParaAcao(unidade);
        setIsDeleteModalOpen(true);
    };

    const handleConfirmDelete = async () => {
        if (!unidadeParaAcao) return;

        const nomeCompleto = `${unidadeParaAcao.tipo} (${unidadeParaAcao.unidade})`; 
        
        try {
            await UnidadeProdutoService.remove(unidadeParaAcao.id); 
            
            handleOperationComplete(`Unidade excluída com sucesso!`, 'success');

        } catch (error) {
            console.error("Erro ao excluir unidade:", error.response?.data || error);
            
            showToast("Erro ao excluir. A unidade pode estar em uso por algum produto.", 'error');

            setIsDeleteModalOpen(false); 
            setUnidadeParaAcao(null);
        }
    };
    
    const handleSelectUnidade = (unidade) => {
        if (onUnidadeSelecionada) {
            onUnidadeSelecionada(unidade);
            onClose();
        }
    };

    return (
        <>
            <Modal isOpen={isOpen} onClose={onClose}>
                <div className={styles.unidadeProductContainer}>
                    
                    <div className={styles.header}>
                        <h2>Unidades de Produto Existentes</h2>
                        <button 
                            type="button" 
                            className={styles.btnAdd} 
                            onClick={handleOpenCreateModal}
                            title="Adicionar Nova Unidade"
                        >
                            +
                        </button>
                    </div>

                    {isLoading ? (
                        <p>Carregando unidades...</p>
                    ) : (
                        <ul className={styles.unidadeList}>
                            {unidadesExistentes.map(unidade => (
                                <li 
                                    key={unidade.id} 
                                    className={styles.unidadeItem} 
                                >
                                    <span 
                                        className={styles.unidadeName} 
                                        onClick={() => handleSelectUnidade(unidade)}
                                        title="Clique para selecionar esta unidade"
                                    >
                                        {unidade.tipo} ({unidade.unidade})
                                    </span>
                                    
                                    <div className={styles.actions}>
                                        <button 
                                            className={styles.btnAction} 
                                            onClick={(e) => { e.stopPropagation(); handleOpenEditModal(unidade); }}
                                            title="Editar Unidade"
                                        >
                                            ✏️
                                        </button>
                                        <button 
                                            className={`${styles.btnAction} ${styles.btnDelete}`}
                                            onClick={(e) => { e.stopPropagation(); handleOpenDeleteModal(unidade); }}
                                            title="Excluir Unidade"
                                        >
                                            🗑️
                                        </button>
                                    </div>
                                </li>
                            ))}
                            {unidadesExistentes.length === 0 && <p>Nenhuma unidade encontrada. Clique no **+** para adicionar.</p>}
                        </ul>
                    )}
                    
                    <div className={styles.modalActions}>
                    </div>
                </div>
            </Modal>
            
            <NovaUnidadeProductModal 
                isOpen={isNovaUnidadeModalOpen} 
                onClose={() => setIsNovaUnidadeModalOpen(false)} 
                onSaveSuccess={fetchUnidades} 
                unidadeParaEdicao={unidadeParaAcao} 
                onOperationComplete={handleOperationComplete}
            />
            
            {unidadeParaAcao && (
                <ConfirmDeleteModal 
                    isOpen={isDeleteModalOpen}
                    onClose={() => setIsDeleteModalOpen(false)}
                    onConfirm={handleConfirmDelete}
                    message={`Tem certeza que deseja excluir a unidade "${unidadeParaAcao.tipo} (${unidadeParaAcao.unidade})"?`}
                />
            )}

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

export default UnidadeProductModal;