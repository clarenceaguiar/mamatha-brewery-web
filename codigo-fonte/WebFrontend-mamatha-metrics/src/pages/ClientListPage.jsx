import React, { useState, useEffect, useMemo } from "react";
import ClientTable from "../components/client/ClientTable";
import ConfirmDeleteModal from "../components/product/ConfirmDeleteModal";
import EditClientModal from "../components/client/EditClientModal";
import styles from "./ClientListPage.module.css";
import Toast from "../components/common/Toast";
import { clienteService } from "../services/ClienteService";
import SearchInput from "../components/common/SearchInput";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const ClientListPage = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [clientToDelete, setClientToDelete] = useState(null);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [clientToEdit, setClientToEdit] = useState(null);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        const allData = await clienteService.getAll();
        const uniqueClientsMap = new Map();
        allData.forEach((client) => {
          uniqueClientsMap.set(client.id, client);
        });
        const uniqueData = Array.from(uniqueClientsMap.values());

        setClients(uniqueData);
      } catch (err) {
        console.error("Falha ao buscar clientes:", err);
        setError(
          "Não foi possível carregar os clientes. Tente novamente mais tarde."
        );
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const [sortConfig, setSortConfig] = useState({
    key: "nome",
    direction: "ascending",
  });

  const filteredAndSortedClients = useMemo(() => {
    let items = [...clients];
    if (searchTerm) {
      const lowerCaseSearchTerm = searchTerm.toLowerCase();
      items = items.filter((client) =>
        Object.values(client).some((value) =>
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
  }, [clients, sortConfig, searchTerm]);

  const requestSort = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  const navigate = useNavigate();

  const openEditModal = (client) => {
    setClientToEdit(client);
    setEditModalOpen(true);
  };

  const closeEditModal = () => {
    setEditModalOpen(false);
  };

  const handleSaveClient = async (updatedClient) => {
    try {
      await clienteService.update(updatedClient.id, updatedClient);

      setClients((currentClients) =>
        currentClients.map((c) =>
          c.id === updatedClient.id ? updatedClient : c
        )
      );

      closeEditModal();
      setToast({
        show: true,
        message: "Cliente atualizado com sucesso!",
        type: "success",
      });
    } catch (err) {
      setToast({
        show: true,
        message: "Erro ao salvar o cliente.",
        type: "error",
      });
    }
  };

  const openDeleteModal = (clientId) => {
    setClientToDelete(clientId);
    setDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setDeleteModalOpen(false);
  };

  const confirmDelete = async () => {
    try {
      await clienteService.remove(clientToDelete);
      setClients((currentClients) =>
        currentClients.filter((c) => c.id !== clientToDelete)
      );
      closeDeleteModal();
      setToast({
        show: true,
        message: "Cliente excluído com sucesso!",
        type: "success",
      });
    } catch (err) {
      setToast({
        show: true,
        message: "Erro ao excluir o cliente.",
        type: "error",
      });
    }
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  if (loading) {
    return <div className={styles.centeredMessage}>Carregando clientes...</div>;
  }

  if (error) {
    return (
      <div className={`${styles.centeredMessage} ${styles.errorMessage}`}>
        {error}
      </div>
    );
  }

  return (
    <>
      <div className={styles.pageContainer}>
        <header className={styles.pageHeader}>
          <div className={styles.leftControls}>
            {/* A LINHA DO BOTÃO DE VOLTAR FOI REMOVIDA DAQUI */}
          </div>
          <h1>Relação de Clientes</h1>
          <div className={styles.rightControls}>
            <SearchInput
              searchTerm={searchTerm}
              onSearchChange={handleSearchChange}
            />
            <button
              className={styles.addButton}
              onClick={() => navigate("/cadastroCliente")}
            >
              {"+"}
            </button>
          </div>
        </header>
        <main className={styles.content}>
          <ClientTable
            clients={filteredAndSortedClients}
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

        <EditClientModal
          isOpen={isEditModalOpen}
          onClose={closeEditModal}
          client={clientToEdit}
          onSave={handleSaveClient}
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

export default ClientListPage;
