import React, { useState, useEffect } from "react";
import Select from "react-select";
import { FaArrowLeft, FaPlus, FaTrash } from "react-icons/fa";
import styles from "./CadastroVendas.module.css";
import { vendasService } from "../services/VendasService";
import { clienteService } from "../services/ClienteService";
import produtosService from "../services/ProdutoService";
import { useNavigate } from "react-router";
import ConfirmRegistrationModal from "../components/Sells/ConfirmRegistrationModal";
import Toast from "../components/common/Toast";

const CadastroVendas = () => {
  const navigate = useNavigate();

  const [saleData, setSaleData] = useState({
    dataVenda: "",
    nomeCliente: "",
    formaDePgto: "",
    vendedor: "",
    transportadora: "",
    status: "",
    totalVenda: 0,
  });

  const [currentItem, setCurrentItem] = useState({
    produtoId: "",
    produtoNome: "",
    quantidade: "",
    precoUnit: "",
    desconto: "",
    unidadeMedida: "",
    totalItem: 0,
  });

  const [items, setItems] = useState([]);

  const [clientesOptions, setClientesOptions] = useState([]);
  const [produtosOptions, setProdutosOptions] = useState([]);
  const [isLoadingClientes, setIsLoadingClientes] = useState(true);
  const [isLoadingProdutos, setIsLoadingProdutos] = useState(true);

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };
  const closeToast = () => setToast(null);

  useEffect(() => {
    const loadClientes = async () => {
      try {
        setIsLoadingClientes(true);
        const data = await clienteService.getAll();
        const options = data.map((cliente) => ({
          value: cliente.id,
          label:
            cliente.nome ||
            cliente.nomeFantasia ||
            cliente.razaoSocial ||
            "Sem nome",
        }));
        setClientesOptions(options);
      } catch (error) {
        console.error("Erro ao carregar clientes:", error);
        showToast("Não foi possível carregar a lista de clientes.", "error");
      } finally {
        setIsLoadingClientes(false);
      }
    };
    loadClientes();
  }, []);

  useEffect(() => {
    const loadProdutos = async () => {
      try {
        setIsLoadingProdutos(true);
        const allProducts = await produtosService.getAll();
        const options = allProducts.map((p) => ({
          value: p.id,
          label: `${p.nome} (${p.unidadeMedida || p.unidade || "-"})`,
          precoUnit: p.precoUnit || p.preco || 0,
          unidadeMedida: p.unidadeMedida || p.unidade || "",
        }));
        setProdutosOptions(options);
      } catch (error) {
        console.error("Erro ao carregar produtos:", error);
        showToast("Não foi possível carregar a lista de produtos.", "error");
      } finally {
        setIsLoadingProdutos(false);
      }
    };
    loadProdutos();
  }, []);

  const handleSaleChange = (e) => {
    const { name, value } = e.target;
    setSaleData({ ...saleData, [name]: value });
  };

  const handleClienteChange = (selectedOption) => {
    setSaleData((prev) => ({
      ...prev,
      nomeCliente: selectedOption ? selectedOption.label : "",
    }));
  };

  const handleItemChange = (e) => {
    const { name, value } = e.target;
    if (Number(value) < 0) return;

    const nextItem = { ...currentItem, [name]: value };

    const q = Number(nextItem.quantidade) || 0;
    const p = Number(nextItem.precoUnit) || 0;
    const d = Number(nextItem.desconto) || 0;
    nextItem.totalItem = q * p - d;

    setCurrentItem(nextItem);
  };

  const handleProdutoChange = (selectedOption) => {
    if (!selectedOption) {
      setCurrentItem((prev) => ({
        ...prev,
        produtoId: "",
        produtoNome: "",
        precoUnit: "",
        unidadeMedida: "",
        totalItem: 0,
      }));
      return;
    }

    setCurrentItem((prev) => {
      const novoPreco = selectedOption.precoUnit;
      const novaQtd = Number(prev.quantidade) || 0;
      const novoDesc = Number(prev.desconto) || 0;

      return {
        ...prev,
        produtoId: selectedOption.value,
        produtoNome: selectedOption.label,
        precoUnit: novoPreco,
        unidadeMedida: selectedOption.unidadeMedida,
        totalItem: novaQtd * novoPreco - novoDesc,
      };
    });
  };

  const addItem = () => {
    if (
      !currentItem.produtoId ||
      !currentItem.quantidade ||
      Number(currentItem.quantidade) <= 0
    ) {
      showToast("Selecione um produto e uma quantidade válida.", "error");
      return;
    }

    const novosItens = [...items, currentItem];
    setItems(novosItens);

    const novoTotalVenda = novosItens.reduce(
      (acc, item) => acc + item.totalItem,
      0
    );
    setSaleData((prev) => ({ ...prev, totalVenda: novoTotalVenda }));

    setCurrentItem({
      produtoId: "",
      produtoNome: "",
      quantidade: "",
      precoUnit: "",
      desconto: "",
      unidadeMedida: "",
      totalItem: 0,
    });
  };

  const removeItem = (indexToRemove) => {
    const novosItens = items.filter((_, idx) => idx !== indexToRemove);
    setItems(novosItens);

    const novoTotalVenda = novosItens.reduce(
      (acc, item) => acc + item.totalItem,
      0
    );
    setSaleData((prev) => ({ ...prev, totalVenda: novoTotalVenda }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!saleData.dataVenda || !saleData.nomeCliente) {
      showToast("Preencha a data e o cliente.", "error");
      return;
    }
    if (items.length === 0) {
      showToast("Adicione pelo menos um produto à venda.", "error");
      return;
    }

    setShowConfirmModal(true);
  };

  const confirmRegistration = async () => {
    setShowConfirmModal(false);

    try {
      const payload = {
        dataVenda: saleData.dataVenda,
        nomeCliente: saleData.nomeCliente,
        formaDePgto: saleData.formaDePgto,
        vendedor: saleData.vendedor,
        transportadora: saleData.transportadora,
        status: saleData.status,
        total: saleData.totalVenda,

        itens: items.map((item) => ({
          produtoId: item.produtoId,
          produto: item.produtoNome,
          quantidade: Number(item.quantidade),
          precoUnit: Number(item.precoUnit),
          desconto: Number(item.desconto),
          total: Number(item.totalItem),
          unidadeMedida: item.unidadeMedida,
        })),
      };

      await vendasService.create(payload);

      showToast("Venda cadastrada com sucesso!", "success");

      setSaleData({
        dataVenda: "",
        nomeCliente: "",
        formaDePgto: "",
        vendedor: "",
        transportadora: "",
        status: "",
        totalVenda: 0,
      });
      setItems([]);
    } catch (error) {
      console.error(
        "Erro ao cadastrar venda:",
        error.response?.data || error.message
      );
      showToast(
        `Erro: ${
          error.response?.data?.message ||
          "Verifique os dados e tente novamente."
        }`,
        "error"
      );
    }
  };

  return (
    <>
      <div className={styles.pageContainer}>
        <header className={styles.pageHeader}>
          <button className={styles.backButton} onClick={() => navigate(-1)}>
            <FaArrowLeft />
          </button>
          <h1>Cadastrar Venda</h1>
          <div className={styles.headerSpacer} />
        </header>

        <main className={styles.content}>
          <form className={styles.formContainer} onSubmit={handleSubmit}>
            <h3 className={styles.sectionTitle}>Dados da Venda</h3>

            <div className={styles.formRow}>
              <div className={`${styles.inputGroup} ${styles.flexGrow1}`}>
                <label htmlFor="dataVenda">Data da Venda *</label>
                <input
                  id="dataVenda"
                  type="date"
                  name="dataVenda"
                  value={saleData.dataVenda}
                  onChange={handleSaleChange}
                  required
                />
              </div>

              <div className={`${styles.inputGroup} ${styles.flexGrow2}`}>
                <label htmlFor="nomeCliente">Nome do Cliente *</label>
                <Select
                  id="nomeCliente"
                  name="nomeCliente"
                  options={clientesOptions}
                  isLoading={isLoadingClientes}
                  isClearable
                  placeholder="Selecione..."
                  onChange={handleClienteChange}
                  value={
                    clientesOptions.find(
                      (opt) => opt.label === saleData.nomeCliente
                    ) || null
                  }
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={`${styles.inputGroup} ${styles.flexGrow1}`}>
                <label htmlFor="vendedor">Vendedor</label>
                <input
                  id="vendedor"
                  name="vendedor"
                  value={saleData.vendedor}
                  onChange={handleSaleChange}
                />
              </div>
              <div className={`${styles.inputGroup} ${styles.flexGrow1}`}>
                <label htmlFor="status">Status</label>
                <select
                  id="status"
                  name="status"
                  value={saleData.status}
                  onChange={handleSaleChange}
                >
                  <option value="">Selecione</option>
                  <option value="pendente">Pendente</option>
                  <option value="pago">Pago</option>
                  <option value="cancelado">Cancelado</option>
                </select>
              </div>
            </div>

            <hr className={styles.divider} />

            <h3 className={styles.sectionTitle}>Produtos</h3>

            <div className={`${styles.formRow} ${styles.itemsRow}`}>
              <div className={`${styles.inputGroup} ${styles.flexGrow3}`}>
                <label>Produto</label>
                <Select
                  options={produtosOptions}
                  isLoading={isLoadingProdutos}
                  isClearable
                  placeholder="Buscar produto..."
                  onChange={handleProdutoChange}
                  value={
                    produtosOptions.find(
                      (opt) => opt.value === currentItem.produtoId
                    ) || null
                  }
                />
              </div>

              <div className={`${styles.inputGroup} ${styles.flexGrow1}`}>
                <label>Qtd</label>
                <input
                  type="number"
                  name="quantidade"
                  min="0"
                  value={currentItem.quantidade}
                  onChange={handleItemChange}
                />
              </div>

              <div className={`${styles.inputGroup} ${styles.flexGrow1_5}`}>
                <label>Preço Unit.(R$)</label>
                <input
                  type="number"
                  name="precoUnit"
                  step="0.01"
                  min="0"
                  value={currentItem.precoUnit}
                  onChange={handleItemChange}
                />
              </div>

              <div className={`${styles.inputGroup} ${styles.flexGrow1}`}>
                <label>Desconto(R$)</label>
                <input
                  type="number"
                  name="desconto"
                  min="0"
                  value={currentItem.desconto}
                  onChange={handleItemChange}
                />
              </div>

              <div className={`${styles.inputGroup} ${styles.flexGrow1_5}`}>
                <label>Total Item</label>
                <input
                  type="text"
                  value={currentItem.totalItem.toFixed(2)}
                  readOnly
                  className={styles.inputReadOnly}
                />
              </div>

              <div
                className={`${styles.inputGroup} ${styles.flexAuto}`}
                style={{ width: "50px" }}
              >
                <button
                  type="button"
                  className={styles.btnAdd}
                  onClick={addItem}
                  title="Adicionar Item"
                >
                  <FaPlus />
                </button>
              </div>
            </div>

            {items.length > 0 ? (
              <div className={styles.tableWrapper}>
                <table className={styles.itemsTable}>
                  <thead>
                    <tr>
                      <th>Produto</th>
                      <th className={styles.textCenter}>Qtd</th>
                      <th className={styles.textRight}>Preço</th>
                      <th className={styles.textRight}>Desc.</th>
                      <th className={styles.textRight}>Subtotal</th>
                      <th className={styles.textCenter}>Ação</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item, index) => (
                      <tr key={index}>
                        <td>{item.produtoNome}</td>
                        <td className={styles.textCenter}>
                          {item.quantidade} {item.unidadeMedida}
                        </td>
                        <td className={styles.textRight}>
                          R$ {Number(item.precoUnit).toFixed(2)}
                        </td>
                        <td className={styles.textRight}>
                          R$ {Number(item.desconto).toFixed(2)}
                        </td>
                        <td
                          className={`${styles.textRight} ${styles.textBold}`}
                        >
                          R$ {Number(item.totalItem).toFixed(2)}
                        </td>
                        <td className={styles.textCenter}>
                          <button
                            type="button"
                            onClick={() => removeItem(index)}
                            className={styles.btnRemove}
                          >
                            <FaTrash />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className={styles.emptyMessage}>
                Nenhum item adicionado à venda.
              </div>
            )}

            <hr className={styles.divider} />

            <div className={styles.formRow}>
              <div className={`${styles.inputGroup} ${styles.flexGrow1}`}>
                <label htmlFor="formaDePgto">Forma de Pagamento</label>
                <select
                  id="formaDePgto"
                  name="formaDePgto"
                  value={saleData.formaDePgto}
                  onChange={handleSaleChange}
                >
                  <option value="">Selecione</option>
                  <option value="dinheiro">Dinheiro</option>
                  <option value="cartaoCredito">Cartão de Crédito</option>
                  <option value="cartaoDebito">Cartão de Débito</option>
                  <option value="pix">PIX</option>
                  <option value="boleto">Boleto</option>
                </select>
              </div>

              <div className={`${styles.inputGroup} ${styles.flexGrow1}`}>
                <label htmlFor="transportadora">Transportadora</label>
                <input
                  id="transportadora"
                  name="transportadora"
                  value={saleData.transportadora}
                  onChange={handleSaleChange}
                />
              </div>

              <div className={`${styles.inputGroup} ${styles.flexGrow1}`}>
                <label htmlFor="totalVenda" className={styles.labelTotal}>
                  TOTAL DA VENDA (R$)
                </label>
                <input
                  id="totalVenda"
                  type="text"
                  value={saleData.totalVenda.toFixed(2)}
                  readOnly
                  className={styles.inputTotal}
                />
              </div>
            </div>

            <button type="submit" className={styles.saveButton}>
              FINALIZAR VENDA
            </button>
          </form>

          <ConfirmRegistrationModal
            showModal={showConfirmModal}
            onConfirm={confirmRegistration}
            onCancel={() => setShowConfirmModal(false)}
            confirmationText={`Confirmar venda de ${
              items.length
            } itens no valor total de R$ ${saleData.totalVenda.toFixed(2)}?`}
          />
        </main>
      </div>

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={closeToast} />
      )}
    </>
  );
};

export default CadastroVendas;
