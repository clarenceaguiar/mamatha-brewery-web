import React, { useState, useEffect, useMemo } from "react";
import SellsTable from "../components/Sells/SellsTable";
import ConfirmDeleteModal from "../components/Sells/ConfirmDeleteModal";
import EditSellsModal from "../components/Sells/EditSellsModal";
import styles from "./SellsListPage.module.css";
import { vendasService } from "../services/VendasService";
import Toast from "../components/common/Toast";
import SearchInput from "../components/common/SearchInput";
import { useNavigate } from "react-router-dom";

const SellsListPage = () => {
  const [sells, setSells] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [sellsToDelete, setSellsToDelete] = useState(null);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [sellsToEdit, setSellsToEdit] = useState(null);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "ascending",
  });

  const navigate = useNavigate();

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  useEffect(() => {
    const fetchSells = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await vendasService.getAll();
        setSells(response);
      } catch (err) {
        console.error("Falha ao buscar vendas:", err);
        setError(
          "Não foi possível carregar as vendas. Tente novamente mais tarde."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSells();
  }, []);

  const handleSearchChange = (event) => setSearchTerm(event.target.value);

  const filteredSells = useMemo(() => {
    if (!searchTerm) return sells;
    const lowerTerm = searchTerm.toLowerCase();

    return sells.filter((sell) => {
      const matchMainFields = Object.values(sell).some((value) => {
        if (typeof value === "object") return false;
        return String(value ?? "")
          .toLowerCase()
          .includes(lowerTerm);
      });

      const matchItems =
        sell.itens &&
        sell.itens.some((item) =>
          item.produto.toLowerCase().includes(lowerTerm)
        );

      return matchMainFields || matchItems;
    });
  }, [sells, searchTerm]);

  const sortedSells = useMemo(() => {
    let sortableItems = [...filteredSells];
    if (sortConfig.key) {
      sortableItems.sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];

        if (aVal === null || aVal === undefined) return 1;
        if (bVal === null || bVal === undefined) return -1;

        if (typeof aVal === "number" && typeof bVal === "number") {
          return sortConfig.direction === "ascending"
            ? aVal - bVal
            : bVal - aVal;
        }

        return sortConfig.direction === "ascending"
          ? String(aVal).localeCompare(String(bVal), "pt-BR", { numeric: true })
          : String(bVal).localeCompare(String(aVal), "pt-BR", {
              numeric: true,
            });
      });
    }
    return sortableItems;
  }, [filteredSells, sortConfig]);

  const requestSort = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: "", type: "success" });
    }, 3000);
  };

  const openEditModal = (sells) => {
    setSellsToEdit(sells);
    setEditModalOpen(true);
  };

  const closeEditModal = () => {
    setEditModalOpen(false);
  };

  const handleSaveSells = async (updatedSells) => {
    try {
      if (updatedSells.id) {
        await vendasService.update(updatedSells.id, updatedSells);
        setSells((currentSells) =>
          currentSells.map((p) => (p.id === updatedSells.id ? updatedSells : p))
        );
        showToast("Venda atualizada com sucesso!");
      } else {
        const response = await vendasService.create(updatedSells);
        setSells((currentSells) => [...currentSells, response.data]);
        showToast("Venda adicionada com sucesso!");
      }
      closeEditModal();
    } catch (err) {
      console.error("Falha ao salvar Venda:", err);
      showToast("Erro ao salvar a venda.", "error");
    }
  };

  const openDeleteModal = (sellsId) => {
    setSellsToDelete(sellsId);
    setDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setDeleteModalOpen(false);
  };

  const confirmDelete = async () => {
    try {
      await vendasService.remove(sellsToDelete);
      setSells((currentSells) =>
        currentSells.filter((p) => p.id !== sellsToDelete)
      );
      closeDeleteModal();
      showToast("Venda excluída com sucesso!");
    } catch (err) {
      console.error("Falha ao deletar registro de venda:", err);
      showToast("Erro ao excluir a venda.", "error");
    }
  };

  if (loading) {
    return (
      <div className={styles.centeredMessage}>
        Carregando lista de vendas...
      </div>
    );
  }

  if (error) {
    return (
      <div className={`${styles.centeredMessage} ${styles.errorMessage}`}>
        {error}
      </div>
    );
  }

  return (
    <div className={styles.pageContainer}>
      <header className={styles.pageHeader}>
        <div className={styles.leftControls}></div>

        <h1>Lista de Vendas</h1>

        <div className={styles.rightControls}>
          <SearchInput
            searchTerm={searchTerm}
            onSearchChange={handleSearchChange}
          />

          <button
            className={styles.addButton}
            onClick={() => navigate("/cadastroVendas")}
          >
            +
          </button>
        </div>
      </header>

      <main className={styles.content}>
        <SellsTable
          sells={sortedSells}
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

      <EditSellsModal
        isOpen={isEditModalOpen}
        onClose={closeEditModal}
        sells={sellsToEdit}
        onSave={handleSaveSells}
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
  );
};

export default SellsListPage;
