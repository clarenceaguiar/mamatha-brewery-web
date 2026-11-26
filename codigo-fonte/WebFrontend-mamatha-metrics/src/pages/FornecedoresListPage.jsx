import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router";
import FornecedorTable from "../components/fornecedores/FornecedoresTable";
import ConfirmDeleteModal from "../components/product/ConfirmDeleteModal";
import EditFornecedorModal from "../components/fornecedores/EditFornecedorModal";
import SearchInput from "../components/common/SearchInput";
import Toast from "../components/common/Toast";
import { fornecedorService } from "../services/FornecedoresService";
import styles from "./FornecedoresListPage.module.css";

const FornecedoresListPage = () => {
  const [fornecedores, setFornecedores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [fornecedorToDelete, setFornecedorToDelete] = useState(null);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [fornecedorToEdit, setFornecedorToEdit] = useState(null);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    loadFornecedores();
  }, []);

  const loadFornecedores = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fornecedorService.getAll();
      setFornecedores(data);
    } catch (error) {
      console.error("Erro ao carregar fornecedores:", error);
      setError(
          "Não foi possível carregar os fornecedores. Tente novamente mais tarde."
        );
    } finally {
      setLoading(false);
    }
  };

  const [sortConfig, setSortConfig] = useState({
    key: "nome",
    direction: "ascending",
  });


  const filteredAndSortedFornecedores = useMemo(() => {
    let items = [...fornecedores];

    if (searchTerm) {
      const lowerCaseSearchTerm = searchTerm.toLowerCase();
      items = items.filter((fornecedor) =>
        Object.values(fornecedor).some((value) =>
          String(value).toLowerCase().includes(lowerCaseSearchTerm)
        )
      );
    }

    if (sortConfig.key !== null) {
      items.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === "ascending" ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === "ascending" ? 1 : -1;
        }
        return 0;
      });
    }
    return items;
  }, [fornecedores, sortConfig, searchTerm]);

  const requestSort = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const openEditModal = (fornecedor) => {
    setFornecedorToEdit(fornecedor);
    setEditModalOpen(true);
  };

  const closeEditModal = () => {
    setFornecedorToEdit(null);
    setEditModalOpen(false);
  };

  const handleSaveFornecedor = async (updatedFornecedor) => {
    try {
      const fornecedorId = updatedFornecedor.id || updatedFornecedor.Id;
      await fornecedorService.update(fornecedorId, updatedFornecedor);
      await loadFornecedores();
      closeEditModal();
      setToast({
        show: true,
        message: "Fornecedor atualizado com sucesso!",
        type: "success",
      });
    } catch (error) {
      console.error("Erro ao salvar fornecedor:", error);
      setToast({
        show: true,
        message: "Erro ao salvar o forncedor.",
        type: "error",
      });
    }
  };

  const openDeleteModal = (fornecedorId) => {
    setFornecedorToDelete(fornecedorId);
    setDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setFornecedorToDelete(null);
    setDeleteModalOpen(false);
  };

  const confirmDelete = async () => {
    try {
      await fornecedorService.remove(fornecedorToDelete);
      await loadFornecedores();
      closeDeleteModal();
      setToast({
        show: true,
        message: "Fornecedor excluído com sucesso!",
        type: "success",
      });
    } catch (error) {
      console.error("Erro ao excluir fornecedor:", error);
      setToast({
        show: true,
        message: "Erro ao excluir o fornecedor.",
        type: "error",
      });
    }
  };

  if (loading) {
    return <div className={styles.centeredMessage}>Carregando Fornecedores...</div>;
  }

  if (error) {
    return (
      <div className={`${styles.centeredMessage} ${styles.errorMessage}`}>
        {error}
      </div>
    );
  }

  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      loadFornecedores(searchTerm);
    }
  };

  return (
    <>
      <div className={styles.pageContainer}>
        <header className={styles.pageHeader}>
          <div className={styles.leftControls}>
            {/* A LINHA DO BOTÃO DE VOLTAR FOI REMOVIDA DAQUI */}
          </div>
          <h1>Lista de Fornecedores</h1>
          <div className={styles.controls}>
            <SearchInput
              searchTerm={searchTerm}
              onSearchChange={handleSearchChange}
              onSearchKeyDown={handleKeyPress}
            />
            <button
              className={styles.addButton}
              onClick={() => navigate("/cadastroFornecedor")}
              title="Adicionar fornecedor"
            >
              {"+"}
            </button>
          </div>
        </header>

        <main className={styles.content}>
          <FornecedorTable
            fornecedores={filteredAndSortedFornecedores}
            onEdit={openEditModal}
            onDelete={openDeleteModal}
            requestSort={requestSort}
            sortConfig={sortConfig}
          />
        </main>

        <ConfirmDeleteModal
          isOpen={isDeleteModalOpen}
          onClose={closeDeleteModal}
          onConfirm={confirmDelete}
        />

        <EditFornecedorModal
          isOpen={isEditModalOpen}
          onClose={closeEditModal}
          fornecedor={fornecedorToEdit}
          onSave={handleSaveFornecedor}
        />

        {toast.show && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() =>
              setToast({ show: false, message: "", type: "success" })
            }
          />
        )}
      </div>
    </>
  );
};

export default FornecedoresListPage;
