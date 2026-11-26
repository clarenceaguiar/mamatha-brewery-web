import React, { useState, useEffect, useMemo } from "react";
import UserTable from "../components/user/UserTable";
import ConfirmDeleteModal from "../components/product/ConfirmDeleteModal";
import EditUserModal from "../components/user/EditUserModal";
import { useNavigate } from "react-router";
import { userService } from "../services/UserService";
import styles from "./UserListPage.module.css";
import SearchInput from "../components/common/SearchInput";
import Toast from "../components/common/Toast";

const UserListPage = () => {
  const [users, setUsers] = useState([]);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState(null);

  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await userService.getAll();
      setUsers(data);
    } catch (error) {
      console.error("Erro ao carregar usuários:", error);
    }
  };

  const [sortConfig, setSortConfig] = useState({
    key: "nome",
    direction: "ascending",
  });

  const filteredAndSortedUsers = useMemo(() => {
    let items = [...users];

    if (searchTerm) {
      const lowerCaseSearchTerm = searchTerm.toLowerCase();
      items = items.filter((user) =>
        Object.values(user).some((value) =>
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
  }, [users, sortConfig, searchTerm]);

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

  const openEditModal = (user) => {
    setUserToEdit(user);
    setEditModalOpen(true);
  };

  const closeEditModal = () => {
    setUserToEdit(null);
    setEditModalOpen(false);
  };

  const handleSaveUser = async (updatedUser) => {
    try {
      const userId = updatedUser.id || updatedUser.Id;

      delete updatedUser.id;

      await userService.update(userId, updatedUser);
      await loadUsers();
      closeEditModal();

      setToast({
        show: true,
        message: "Usuário salvo com sucesso!",
        type: "success",
      });

    } catch (error) {
      console.error("Erro ao salvar usuário:", error);
      setToast({
        show: true,
        message: "Erro ao salvar usuário.",
        type: "error",
      });
    }
  };

  const openDeleteModal = (userId) => {
    setUserToDelete(userId);
    setDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setUserToDelete(null);
    setDeleteModalOpen(false);
  };

  const confirmDelete = async () => {
    try {
      await userService.remove(userToDelete);
      await loadUsers();
      closeDeleteModal();

      setToast({
        show: true,
        message: "Usuário excluído com sucesso!",
        type: "success",
      });

    } catch (error) {
      console.error("Erro ao excluir usuário:", error);

      setToast({
        show: true,
        message: "Erro ao excluir o usuário.",
        type: "error",
      });
    }
  };

  return (
    <>
      <div className={styles.pageContainer}>
        <header className={styles.pageHeader}>
          <div></div>

          <div className={styles.leftControls}>
            <h1>Lista de Usuários</h1>
          </div>

          <div className={styles.rightControls}>
            <SearchInput
              searchTerm={searchTerm}
              onSearchChange={handleSearchChange}
            />
            <button
              className={styles.addButton}
              onClick={() => navigate("/cadastro-usuario")}
            >
              {"+"}
            </button>
          </div>
        </header>

        <main className={styles.content}>
          <UserTable
            users={filteredAndSortedUsers}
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

        <EditUserModal
          isOpen={isEditModalOpen}
          onClose={closeEditModal}
          user={userToEdit}
          onSave={handleSaveUser}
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

export default UserListPage;
