import React, { useState, useEffect, useMemo } from 'react';
import InsumosTable from '../components/insumos/InsumosTable';
import ConfirmDeleteModal from '../components/product/ConfirmDeleteModal';
import EditInsumosModal from '../components/insumos/EditInsumosModal';
import SearchInput from '../components/common/SearchInput';
import Toast from '../components/common/Toast';
import styles from './InsumosListPage.module.css';
import insumosService from '../services/InsumosService';
import { fornecedorService } from '../services/FornecedoresService';
import { useNavigate } from "react-router";

const InsumosListPage = () => {
    const [insumos, setInsumos] = useState([]);
    const [originalInsumos, setOriginalInsumos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [insumoToDelete, setInsumoToDelete] = useState(null);
    const [isEditModalOpen, setEditModalOpen] = useState(false);
    const [insumoToEdit, setInsumoToEdit] = useState(null);
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
    const [searchTerm, setSearchTerm] = useState('');
    // NOVO ESTADO: Mapa para armazenar Fornecedor ID -> Nome
    const [fornecedoresMap, setFornecedoresMap] = useState({});

    const navigate = useNavigate();

    const showToast = (message, type = 'success') => {
        setToast({ show: true, message, type });
        setTimeout(() => {
            setToast({ show: false, message: '', type: 'success' });
        }, 3000);
    };

    const fetchInsumos = async () => {
        try {
            setLoading(true);
            setError(null);

            // 1. Carregar todos os insumos
            const allInsumosData = await insumosService.getAll();
            const uniqueData = Array.from(new Map(allInsumosData.map(insumo => [insumo.id, insumo])).values());

            // 2. Carregar todos os fornecedores (Uma única chamada)
            const allFornecedores = await fornecedorService.getAll();
            
            // 3. Criar o mapa de IDs para Razão Social
            const map = {};
            allFornecedores.forEach(f => {
                // Usa a Razão Social ou um fallback
                map[f.id] = f.razaoSocial || f.representante || f.nomeFantasia || 'Sem nome de fornecedor';
            });
            setFornecedoresMap(map); // Salva o mapa para ser usado no EditModal

            // 4. Mapear os insumos para associar o ID do fornecedor ao seu NOME
            const insumosComFornecedor = uniqueData.map((insumo) => {
                const fornecedorId = insumo.fornecedor; // insumo.fornecedor agora é o ID (se o cadastro foi corrigido)
                // Se o fornecedorId for inválido ou não existir no mapa (Fornecedor não encontrado)
                const nomeFornecedor = map[fornecedorId] || 'Fornecedor não encontrado'; 
                
                return {
                    ...insumo,
                    fornecedor: nomeFornecedor // Sobrescreve o campo com o NOME para exibição na tabela
                };
            });

            setOriginalInsumos(insumosComFornecedor);
            setInsumos(insumosComFornecedor);

        } catch (err) {
            console.error("Falha ao buscar insumos/fornecedores:", err);
            setError("Não foi possível carregar os insumos e/ou fornecedores. Verifique a API.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInsumos();
    }, []);

    const filteredInsumos = useMemo(() => {
        if (!searchTerm) return originalInsumos;
        const lowerCaseSearchTerm = searchTerm.toLowerCase();
        return originalInsumos.filter(insumo =>
            Object.values(insumo).some(value =>
                String(value).toLowerCase().includes(lowerCaseSearchTerm)
            )
        );
    }, [originalInsumos, searchTerm]);

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };

    const openEditModal = (insumo) => {
        // Envia o insumo original (que já tem o nome do fornecedor) para o modal
        setInsumoToEdit(insumo); 
        setEditModalOpen(true);
    };

    const closeEditModal = () => {
        setEditModalOpen(false);
    };

    const handleSaveInsumo = async (updatedInsumo) => {
        try {
            // Se o campo `fornecedor` no updatedInsumo for o NOME, precisamos buscar o ID. 
            // Para simplificar, assumimos que o EditInsumosModal retorna o ID ou o nome
            // e corrigimos a atualização local.

            let fornecedorNome = updatedInsumo.fornecedor; 
            
            // Se o fornecedor for um ID (código limpo no EditModal), mapeamos o nome
            if (fornecedoresMap[updatedInsumo.fornecedor]) {
                 fornecedorNome = fornecedoresMap[updatedInsumo.fornecedor];
            } 
            // Se o fornecedor for um Nome (como está no estado atual), apenas o mantemos

            // Prepara o payload para o service (o service deve receber o ID ou o nome se não houver ID)
            const payloadToSend = {
                ...updatedInsumo,
                // Assumindo que o service consegue lidar com o ID, se for alterado.
                // Se o EditModal for complexo, precisaríamos de uma lógica de mapeamento aqui.
                // Por hora, mantemos a propriedade `fornecedor` no insumo para a chamada de update
                // e ajustamos apenas a lista local.
            }
            
            await insumosService.update(updatedInsumo.id, payloadToSend);

            // Ajusta o objeto para atualização local com o NOME correto
            const insumoAtualizadoComFornecedor = {
                ...updatedInsumo,
                fornecedor: fornecedorNome
            };

            setOriginalInsumos(currentInsumos =>
                currentInsumos.map(i =>
                    i.id === updatedInsumo.id ? insumoAtualizadoComFornecedor : i
                )
            );

            // Atualiza o estado insumos também
            setInsumos(currentInsumos =>
                currentInsumos.map(i =>
                    i.id === updatedInsumo.id ? insumoAtualizadoComFornecedor : i
                )
            );

            closeEditModal();
            showToast('Insumo atualizado com sucesso!', 'success');
        } catch (err) {
            console.error("Falha ao salvar Insumo:", err);
            showToast('Erro ao salvar o insumo.', 'error');
        }
    };

    const openDeleteModal = (insumoId) => {
        setInsumoToDelete(insumoId);
        setDeleteModalOpen(true);
    };

    const closeDeleteModal = () => {
        setDeleteModalOpen(false);
    };

    const confirmDelete = async () => {
        try {
            await insumosService.remove(insumoToDelete);
            setOriginalInsumos(currentInsumos =>
                currentInsumos.filter(i => i.id !== insumoToDelete)
            );
            closeDeleteModal();
            showToast('Insumo excluído com sucesso!', 'success');
        } catch (err) {
            console.error("Falha ao deletar insumo:", err);
            showToast('Erro ao deletar o insumo.', 'error');
        }
    };

    if (loading) {
        return <div className={styles.centeredMessage}>Carregando insumos...</div>;
    }

    if (error) {
        return <div className={`${styles.centeredMessage} ${styles.errorMessage}`}>{error}</div>;
    }

    return (
        <>
            <div className={styles.pageContainer}>
                <header className={styles.pageHeader}>
                    <div className={styles.leftControls}></div>
                    <h1>Estoque de Insumos</h1>
                    <div className={styles.controls}>
                        <SearchInput
                            searchTerm={searchTerm}
                            onSearchChange={handleSearchChange}
                        />
                        <button
                            className={styles.addButton}
                            onClick={() => navigate("/cadastroInsumos")}
                            title="Adicionar Insumo"
                        >
                            {'+'}
                        </button>
                    </div>
                </header>

                <main className={styles.content}>
                    <InsumosTable
                        insumos={filteredInsumos}
                        onEdit={openEditModal}
                        onDelete={openDeleteModal}
                    />
                </main>

                <ConfirmDeleteModal
                    isOpen={isDeleteModalOpen}
                    onClose={closeDeleteModal}
                    onConfirm={confirmDelete}
                    message="Tem certeza que deseja deletar este insumo? Essa ação não pode ser desfeita."
                />

                <EditInsumosModal
                    isOpen={isEditModalOpen}
                    onClose={closeEditModal}
                    insumo={insumoToEdit}
                    onSave={handleSaveInsumo}
                />

                {toast.show && (
                    <Toast
                        message={toast.message}
                        type={toast.type}
                        onClose={() => setToast({ show: false, message: '', type: 'success' })}
                    />
                )}
            </div>
        </>
    );
};

export default InsumosListPage;