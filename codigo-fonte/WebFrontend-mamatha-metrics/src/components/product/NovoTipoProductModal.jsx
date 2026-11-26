import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal'; 
import styles from './NovoTipoProductModal.module.css';
import TipoProdutoService from '../../services/TipoProdutoService';
import Toast from '../common/Toast'; 

const NovoTipoProductModal = ({ isOpen, onClose, onSaveSuccess, tipoParaEdicao, onOperationComplete }) => { 
    const [nomeTipo, setNomeTipo] = useState('');
    const [tiposExistentes, setTiposExistentes] = useState([]); 
    const [tipoDuplicado, setTipoDuplicado] = useState(null); 
    const [toast, setToast] = useState(null); 

    const isEditing = !!tipoParaEdicao;
    const modalTitle = isEditing ? 'Editar Tipo de Produto' : 'Adicionar Novo Tipo de Produto';

    const showLocalToast = (message, type = 'warning') => {
        setToast({ message, type });
    };

    const closeLocalToast = () => {
        setToast(null);
    };

    useEffect(() => {
        if (isOpen) {
            if (isEditing) {
                setNomeTipo(tipoParaEdicao.tipo);
            } else {
                setNomeTipo('');
            }
            
            const fetchTipos = async () => {
                try {
                    const data = await TipoProdutoService.getAll();
                    setTiposExistentes(data);
                } catch (error) {
                    console.error("Erro ao buscar tipos para checagem de duplicidade:", error);
                    showLocalToast("Erro ao carregar tipos para checagem de duplicidade.", 'error');
                }
            };
            fetchTipos();
        } else {
            setNomeTipo('');
            setTipoDuplicado(null);
            setToast(null); 
        }
    }, [isOpen, isEditing, tipoParaEdicao]); 

    const handleChange = (e) => {
        const novoNome = e.target.value;
        setNomeTipo(novoNome);
        
        const nomeUpper = novoNome.trim().toUpperCase();
        
        const duplicado = tiposExistentes.find(t => 
            t.tipo.toUpperCase() === nomeUpper && 
            t.id !== (isEditing ? tipoParaEdicao.id : null) 
        );

        setTipoDuplicado(duplicado || null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const nomeParaSalvar = nomeTipo.trim();
        
        if (nomeParaSalvar === '') {
            showLocalToast("Por favor, digite o nome do tipo.", 'warning');
            return;
        }
        
        if (tipoDuplicado) {
            showLocalToast(`O tipo "${tipoDuplicado.tipo}" já existe. Por favor, escolha outro nome.`, 'warning');
            return; 
        }
        
        try {
            let successMessage = '';
            
            if (isEditing) {
                const idDoTipo = tipoParaEdicao.id;
                
                await TipoProdutoService.update(
                    idDoTipo, 
                    { tipo: nomeParaSalvar } 
                ); 
                
                successMessage = `Tipo atualizado com sucesso!`;
            } else {
                await TipoProdutoService.create({ tipo: nomeParaSalvar }); 
                successMessage = `Tipo criado com sucesso!`;
            }
            
            if (onOperationComplete) {
                onOperationComplete(successMessage, 'success');
            }

            onSaveSuccess(); 
            onClose(); 
            
        } catch (error) {
            console.error(`Erro ao ${isEditing ? 'atualizar' : 'salvar'} tipo:`, error.response?.data || error);
            const erroMsg = error.response?.data?.message || `Erro ao ${isEditing ? 'atualizar' : 'salvar'}. Verifique o console.`;
            
            if (onOperationComplete) {
                onOperationComplete(erroMsg, 'error');
            } else {
                showLocalToast(erroMsg, 'error');
            }
        }
    };
    
    return (
        <>
            <Modal isOpen={isOpen} onClose={onClose}>
                <form onSubmit={handleSubmit} className={styles.novoTipoProductForm}>
                    <h2>{modalTitle}</h2>

                    <div className={styles.formGroup}>
                        <label htmlFor="nomeNovoTipo">Nome do Tipo</label>
                        <input
                            type="text"
                            id="nomeNovoTipo"
                            name="nomeNovoTipo"
                            value={nomeTipo}
                            onChange={handleChange}
                            required
                            placeholder="Ex: Cerveja Artesanal, Refrigerante, Suco..."
                        />
                    </div>

                    {tipoDuplicado && (
                        <div className={styles.statusDuplicado}>
                            <p>Conflito: "{tipoDuplicado.tipo}" já existe!</p>
                        </div>
                    )}
                    
                    <div className={styles.modalActions}>
                        <button type="button" onClick={onClose} className={styles.btnSecondary}>
                            Cancelar
                        </button>
                        <button 
                            type="submit" 
                            className={styles.btnPrimary}
                            disabled={!!tipoDuplicado || nomeTipo.trim() === ''} 
                        >
                            {isEditing ? 'Salvar Alterações' : 'Salvar Tipo'}
                        </button>
                    </div>
                </form>
            </Modal>

            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={closeLocalToast}
                />
            )}
        </>
    );
};

export default NovoTipoProductModal;