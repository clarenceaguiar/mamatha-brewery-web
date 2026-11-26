import React, { useState, useEffect, useMemo } from "react";
import ProductTable from "../components/product/ProductTable";
import ConfirmDeleteModal from "../components/product/ConfirmDeleteModal";
import EditProductModal from "../components/product/EditProductModal";
import styles from "./ProductListPage.module.css";
import Toast from "../components/common/Toast";
import produtosService from "../services/ProdutoService";
import SearchInput from "../components/common/SearchInput";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const ProductListPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);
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
        const allData = await produtosService.getAll();

        const uniqueProductsMap = new Map();
        allData.forEach((product) => {
          uniqueProductsMap.set(product.id, product);
        });
        const uniqueData = Array.from(uniqueProductsMap.values());

        setProducts(uniqueData);
      } catch (err) {
        console.error("Falha ao buscar produtos:", err);
        setError(
          "Não foi possível carregar os produtos. Tente novamente mais tarde."
        );
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const [sortConfig, setSortConfig] = useState({
    key: "lote",
    direction: "ascending",
  });

  const filteredAndSortedProducts = useMemo(() => {
    let items = [...products];
    if (searchTerm) {
      const lowerCaseSearchTerm = searchTerm.toLowerCase();
      items = items.filter((product) =>
        Object.values(product).some((value) =>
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
  }, [products, sortConfig, searchTerm]);

  const requestSort = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  const navigate = useNavigate();

  const openEditModal = (product) => {
    setProductToEdit(product);
    setEditModalOpen(true);
  };

  const closeEditModal = () => {
    setEditModalOpen(false);
  };

  const handleSaveProduct = async (updatedProduct) => {
    try {
      await produtosService.update(updatedProduct.id, updatedProduct);

      setProducts((currentProducts) =>
        currentProducts.map((p) =>
          p.id === updatedProduct.id ? updatedProduct : p
        )
      );

      closeEditModal();
      setToast({
        show: true,
        message: "Produto atualizado com sucesso!",
        type: "success",
      });
    } catch (err) {
      setToast({
        show: true,
        message: "Erro ao salvar o produto.",
        type: "error",
      });
    }
  };

  const openDeleteModal = (productId) => {
    setProductToDelete(productId);
    setDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setDeleteModalOpen(false);
  };

  const confirmDelete = async () => {
    try {
      await produtosService.remove(productToDelete);
      setProducts((currentProducts) =>
        currentProducts.filter((p) => p.id !== productToDelete)
      );
      closeDeleteModal();
      setToast({
        show: true,
        message: "Produto excluído com sucesso!",
        type: "success",
      });
    } catch (err) {
      setToast({
        show: true,
        message: "Erro ao excluir o produto.",
        type: "error",
      });
    }
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  if (loading) {
    return <div className={styles.centeredMessage}>Carregando produtos...</div>;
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
          <h1>Estoque de Produtos</h1>
          <div className={styles.rightControls}>
            <SearchInput
              searchTerm={searchTerm}
              onSearchChange={handleSearchChange}
            />
            <button
              className={styles.addButton}
              onClick={() => {
                navigate("/productRegistrationPage");
              }}
            >
              {"+"}
            </button>
          </div>
        </header>
        <main className={styles.content}>
          <ProductTable
            products={filteredAndSortedProducts}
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

        <EditProductModal
          isOpen={isEditModalOpen}
          onClose={closeEditModal}
          product={productToEdit}
          onSave={handleSaveProduct}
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

export default ProductListPage;
