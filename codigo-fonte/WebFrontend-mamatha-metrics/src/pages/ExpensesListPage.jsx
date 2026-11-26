import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router";
import despesasService from "../services/DespesasService";
import { fornecedorService } from "../services/FornecedoresService"; 
import ExpensesTable from "../components/despesas/ExpensesTable";
import ConfirmDeleteModal from "../components/product/ConfirmDeleteModal";
import EditExpenseModal from "../components/despesas/EditExpensesModal";
import SearchInput from "../components/common/SearchInput";
import Toast from "../components/common/Toast";
import styles from "./ExpensesListPage.module.css";

const formatCurrency = (value) => {
  if (value === null || value === undefined) return 'R$ 0,00';
  
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

const ExpensesListPage = () => {
  const [originalExpenses, setOriginalExpenses] = useState([]);
  const [fornecedorMap, setFornecedorMap] = useState({});
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [expenseToDelete, setExpenseToDelete] = useState(null);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [expenseToEdit, setExpenseToEdit] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'dataDespesa', direction: 'ascending' });
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: 'success' });
    }, 3000);
  };

  const loadFornecedores = async () => {
    try {
      const data = await fornecedorService.getAll();
      const map = data.reduce((acc, fornecedor) => {
        acc[fornecedor.id] = fornecedor.razaoSocial || fornecedor.nomeFantasia || `ID: ${fornecedor.id}`;
        return acc;
      }, {});
      setFornecedorMap(map);
    } catch (error) {
      console.error("Erro ao carregar fornecedores:", error);
    }
  };

  const loadExpenses = async () => {
    try {
      setLoading(true);
      const data = await despesasService.getAll();
      setOriginalExpenses(data);
    } catch (error) {
      console.error("Erro ao carregar despesas:", error);
      showToast('Erro ao carregar despesas. Tente novamente.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExpenses();
    loadFornecedores();
  }, []);

  const mappedExpenses = useMemo(() => {
    if (Object.keys(fornecedorMap).length === 0) return originalExpenses; 
  
    return originalExpenses.map(expense => {
      const fornecedorId = expense.fornecedor; 
      const razaoSocial = fornecedorMap[fornecedorId] || `ID: ${fornecedorId} (Não encontrado)`;
  
      return {
        ...expense,
        fornecedorNome: razaoSocial,
        valorFormatado: formatCurrency(expense.valor),
      };
    });
  }, [originalExpenses, fornecedorMap]);


  const filteredExpenses = useMemo(() => {
    if (!searchTerm) return mappedExpenses;
    const lowerCaseSearchTerm = searchTerm.toLowerCase();

    return mappedExpenses.filter(expense =>
      Object.values(expense).some(value =>
        String(value ?? '').toLowerCase().includes(lowerCaseSearchTerm)
      )
    );
  }, [mappedExpenses, searchTerm]);


  const sortedExpenses = useMemo(() => {
    let sortableItems = [...filteredExpenses];
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [filteredExpenses, sortConfig]);


  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const openEditModal = (expense) => {
    setExpenseToEdit(expense);
    setEditModalOpen(true);
  };

  const closeEditModal = () => {
    setExpenseToEdit(null);
    setEditModalOpen(false);
  };

  const handleSaveExpense = async (updatedExpense) => {
    try {
      const expenseId = updatedExpense.id || updatedExpense.Id;
      
      const payload = { ...updatedExpense };
      delete payload.fornecedorNome;
      delete payload.valorFormatado; 

      await despesasService.update(expenseId, payload);
      
      loadExpenses(); 

      closeEditModal();
      showToast('Despesa atualizada com sucesso!', 'success');
    } catch (error) {
      console.error("Erro ao salvar despesa:", error);
      showToast('Erro ao salvar a despesa.', 'error');
    }
  };

  const openDeleteModal = (expenseId) => {
    setExpenseToDelete(expenseId);
    setDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setExpenseToDelete(null);
    setDeleteModalOpen(false);
  };

  const confirmDelete = async () => {
    try {
      await despesasService.remove(expenseToDelete);
      
      setOriginalExpenses(currentExpenses =>
        currentExpenses.filter(e => (e.id || e.Id) !== expenseToDelete)
      );

      closeDeleteModal();
      showToast('Despesa excluída com sucesso!', 'success');
    } catch (error) {
      console.error("Erro ao excluir despesa:", error);
      showToast('Erro ao excluir a despesa.', 'error');
    }
  };

  const handleSearchChange = (event) => setSearchTerm(event.target.value); 

  if (loading) {
    return <div className={styles.centeredMessage}>Carregando despesas e fornecedores...</div>;
  }

  return (
    <>
      <div className={styles.pageContainer}>
        <header className={styles.pageHeader}>
          <div className={styles.leftControls}>
          </div>
          <h1>Lista de Despesas</h1>
          <div className={styles.controls}>
            <SearchInput
              searchTerm={searchTerm}
              onSearchChange={handleSearchChange}
            />
            <button className={styles.addButton} onClick={() => navigate("/cadastroDespesas")} title="Adicionar despesa">{'+'}</button>
          </div>
        </header>

        <main className={styles.content}>
          <ExpensesTable
            expenses={sortedExpenses}
            onEdit={openEditModal}
            onDelete={openDeleteModal}
            requestSort={requestSort}
            sortConfig={sortConfig}
            formatCurrency={formatCurrency} 
          />
        </main>

        <ConfirmDeleteModal
          isOpen={isDeleteModalOpen}
          onClose={closeDeleteModal}
          onConfirm={confirmDelete}
        />

        <EditExpenseModal
          isOpen={isEditModalOpen}
          onClose={closeEditModal}
          expense={expenseToEdit}
          onSave={handleSaveExpense}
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

export default ExpensesListPage;