import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal'; 
import styles from './TipoProductModal.module.css';
import TipoProdutoService from '../../services/TipoProdutoService';
import NovoTipoProductModal from './NovoTipoProductModal'; 
import ConfirmDeleteModal from './ConfirmDeleteModal'; 
import Toast from '../common/Toast'; 

const TipoProductModal = ({ isOpen, onClose, onTipoSelecionado, onUpdateList }) => { 
    const [tiposExistentes, setTiposExistentes] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    
    const [isNovoTipoModalOpen, setIsNovoTipoModalOpen] = useState(false); 
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false); 
    const [tipoParaAcao, setTipoParaAcao] = useState(null);
    const [toast, setToast] = useState(null); 

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
    };

    const closeToast = () => {
        setToast(null);
    };

    const fetchTipos = async () => {
        setIsLoading(true);
        try {
            const data = await TipoProdutoService.getAll();
            setTiposExistentes(data);
        } catch (error) {
            console.error("Erro ao buscar tipos de produto:", error);
            showToast("Erro ao buscar tipos de produto.", 'error');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (isOpen) {
            fetchTipos();
        } 
    }, [isOpen]);
    
    const handleOperationComplete = (message, type) => {
        showToast(message, type);
    }

    const handleTipoAlterado = () => {
        setIsNovoTipoModalOpen(false); 
        setIsDeleteModalOpen(false);
        fetchTipos(); 
        if (onUpdateList) {
            onUpdateList(); 
        }
        setTipoParaAcao(null); 
    };

    const handleOpenCreateModal = () => {
        setTipoParaAcao(null);
        setIsNovoTipoModalOpen(true);
    };

    const handleOpenEditModal = (tipo) => {
        setTipoParaAcao(tipo);
        setIsNovoTipoModalOpen(true);
    };

    const handleOpenDeleteModal = (tipo) => {
        setTipoParaAcao(tipo);
        setIsDeleteModalOpen(true);
    };

    const handleConfirmDelete = async () => {
        if (!tipoParaAcao) return;

        const tipoExcluidoNome = tipoParaAcao.tipo; 
        
        try {
            await TipoProdutoService.remove(tipoParaAcao.id); 
            setIsDeleteModalOpen(false);

            showToast(`Tipo excluído com sucesso!`, 'success');

            handleTipoAlterado(); 
        } catch (error) {
            console.error("Erro ao excluir tipo:", error.response?.data || error);
            
            showToast("Erro ao excluir. O tipo pode estar em uso em produtos.", 'error');

            setIsDeleteModalOpen(false);
        }
    };
    
    const handleSelectTipo = (tipo) => {
        if (onTipoSelecionado) {
            onTipoSelecionado(tipo);
            onClose();
        }
    };

    return (
        <>
            <Modal isOpen={isOpen} onClose={onClose}>
                <div className={styles.tipoProductContainer}>
                    
                    <div className={styles.header}>
                        <h2>Tipos de Produto Existentes</h2>
                        <button 
                            type="button" 
                            className={styles.btnAdd} 
                            onClick={handleOpenCreateModal}
                            title="Adicionar Novo Tipo"
                        >
                            +
                        </button>
                    </div>

                    {isLoading ? (
                        <p>Carregando tipos...</p>
                    ) : (
                        <ul className={styles.tipoList}>
                            {tiposExistentes.map(tipo => (
                                <li 
                                    key={tipo.id} 
                                    className={styles.tipoItem} 
                                >
                                    <span 
                                        className={styles.tipoName} 
                                        onClick={() => handleSelectTipo(tipo)}
                                        title="Clique para selecionar este tipo"
                                    >
                                        {tipo.tipo}
                                    </span>
                                    
                                    <div className={styles.actions}>
                                        <button 
                                            className={styles.btnAction} 
                                            onClick={(e) => { e.stopPropagation(); handleOpenEditModal(tipo); }}
                                            title="Editar Tipo"
                                        >
                                            ✏️
                                        </button>
                                        <button 
                                            className={`${styles.btnAction} ${styles.btnDelete}`}
                                            onClick={(e) => { e.stopPropagation(); handleOpenDeleteModal(tipo); }}
                                            title="Excluir Tipo"
                                        >
                                            🗑️
                                        </button>
                                    </div>
                                </li>
                            ))}
                            {tiposExistentes.length === 0 && <p>Nenhum tipo encontrado. Clique no **+** para adicionar.</p>}
                        </ul>
                    )}
                    
                    <div className={styles.modalActions}>
                    </div>
                </div>
            </Modal>
            
            <NovoTipoProductModal 
                isOpen={isNovoTipoModalOpen} 
                onClose={() => setIsNovoTipoModalOpen(false)} 
                onSaveSuccess={handleTipoAlterado} 
                tipoParaEdicao={tipoParaAcao} 
                onOperationComplete={handleOperationComplete}
            />
            
            {tipoParaAcao && (
                <ConfirmDeleteModal 
                    isOpen={isDeleteModalOpen}
                    onClose={() => setIsDeleteModalOpen(false)}
                    onConfirm={handleConfirmDelete}
                    message={`Tem certeza que deseja excluir o tipo "${tipoParaAcao.tipo}"?`}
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

export default TipoProductModal;