import React, { useState, useEffect } from 'react';
import Modal from '../common/Modal'; 
import styles from './NovaUnidadeProductModal.module.css'; 
import UnidadeProdutoService from '../../services/UnidadeProdutoService'; 

const initialUnidadeData = {
    tipo: '', 
    unidade: '',
    id: null, 
};

const NovaUnidadeProductModal = ({ isOpen, onClose, onSaveSuccess, unidadeParaEdicao, onOperationComplete }) => {
    const [unidadeData, setUnidadeData] = useState(initialUnidadeData);
    const [unidadesExistentes, setUnidadesExistentes] = useState([]);
    const [unidadeDuplicada, setUnidadeDuplicada] = useState(null); 

    const isEditing = !!unidadeParaEdicao;
    const modalTitle = isEditing ? 'Editar Unidade de Produto' : 'Cadastrar Nova Unidade de Produto';

    useEffect(() => {
        if (isOpen) {
            if (isEditing && unidadeParaEdicao) {
                setUnidadeData(unidadeParaEdicao);
            } else {
                setUnidadeData(initialUnidadeData);
            }

            const fetchUnidades = async () => {
                try {
                    const data = await UnidadeProdutoService.getAll();
                    setUnidadesExistentes(data);
                } catch (error) {
                    console.error("Erro ao buscar unidades para checagem de duplicidade:", error);
                    if (onOperationComplete) {
                        onOperationComplete("Erro ao carregar unidades para checagem de duplicidade.", 'error');
                    }
                }
            };
            fetchUnidades();
        } else {
            setUnidadeData(initialUnidadeData);
            setUnidadeDuplicada(null);
        }
    }, [isOpen, isEditing, unidadeParaEdicao]);


    const handleChange = (e) => {
        const { name, value } = e.target;
        
        const novosDados = { ...unidadeData, [name]: value };
        setUnidadeData(novosDados);

        const tipoUpper = novosDados.tipo.trim().toUpperCase();
        const unidadeUpper = novosDados.unidade.trim().toUpperCase();
        
        const duplicada = unidadesExistentes.find(u => 
            u.tipo.toUpperCase() === tipoUpper && 
            u.unidade.toUpperCase() === unidadeUpper &&
            u.id !== (isEditing ? unidadeParaEdicao.id : null) 
        );

        setUnidadeDuplicada(duplicada || null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const tipoParaSalvar = unidadeData.tipo.trim();
        const unidadeParaSalvar = unidadeData.unidade.trim();

        if (tipoParaSalvar === '' || unidadeParaSalvar === '') {
            if (onOperationComplete) {
                onOperationComplete("Por favor, preencha o Tipo e a Unidade.", 'warning');
            }
            return;
        }

        if (unidadeDuplicada) {
            if (onOperationComplete) {
                onOperationComplete(`A unidade "${unidadeDuplicada.tipo} (${unidadeDuplicada.unidade})" já existe.`, 'warning');
            }
            return;
        }

        const dataToSend = {
            tipo: tipoParaSalvar,
            unidade: unidadeParaSalvar,
        };

        try {
            let successMessage = '';
            
            if (isEditing) {
                await UnidadeProdutoService.update(unidadeParaEdicao.id, dataToSend); 
                successMessage = 'Unidade atualizada com sucesso!';
            } else {
                await UnidadeProdutoService.create(dataToSend); 
                successMessage = 'Unidade cadastrada com sucesso!';
            }

            if (onOperationComplete) {
                onOperationComplete(successMessage, 'success');
            }

            onSaveSuccess(); 
            onClose(); 
        } catch (error) {
            console.error(`Erro ao ${isEditing ? 'atualizar' : 'salvar'} unidade:`, error.response?.data || error);
            const erroMsg = error.response?.data?.message || `Erro ao ${isEditing ? 'atualizar' : 'salvar'}. Verifique o console.`;
            
            if (onOperationComplete) {
                onOperationComplete(erroMsg, 'error');
            }
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <form onSubmit={handleSubmit} className={styles.novoTipoProductForm}>
                <h2>{modalTitle}</h2>

                <div className={`${styles.formGroup} ${styles.primeiro}`}> 
                    <label htmlFor="tipo">Tipo de Unidade</label>
                    <input
                        type="text"
                        id="tipo" 
                        name="tipo" 
                        value={unidadeData.tipo}
                        onChange={handleChange}
                        required
                        placeholder="Ex: Garrafa, Barril, Saco, Caixa..."
                    />
                </div>
                
                <div className={styles.formGroup}>
                    <label htmlFor="unidade">Unidade de Medida</label>
                    <input
                        type="text"
                        id="unidade" 
                        name="unidade" 
                        value={unidadeData.unidade}
                        onChange={handleChange}
                        required
                        placeholder="Ex: Un, 30 Litros, Kg, L..."
                    />
                </div>

                {unidadeDuplicada && (
                    <div className={styles.statusDuplicado}>
                        <p>Conflito: "{unidadeDuplicada.tipo} ({unidadeDuplicada.unidade})" já existe!</p>
                    </div>
                )}

                <div className={styles.modalActions}>
                    <button type="button" onClick={onClose} className={styles.btnSecondary}>
                        Cancelar
                    </button>
                    <button 
                        type="submit" 
                        className={styles.btnPrimary}
                        disabled={!!unidadeDuplicada || unidadeData.tipo.trim() === '' || unidadeData.unidade.trim() === ''}
                        title={unidadeDuplicada ? "Não pode salvar, pois a unidade já existe." : (isEditing ? "Salvar Alterações" : "Salvar Unidade")}
                    >
                        {isEditing ? 'Salvar Alterações' : 'Salvar Unidade'}
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default NovaUnidadeProductModal;