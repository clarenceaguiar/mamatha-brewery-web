import React, { useState, useEffect } from "react";
import Modal from "../common/Modal";
import styles from "./EditSellsModal.module.css";
import produtosService from "../../services/ProdutoService";
import { clienteService } from "../../services/ClienteService";

const limparNomeProduto = (nomeCompleto) => {
  if (!nomeCompleto) return "";
  return nomeCompleto.split(" (")[0];
};

const EditSellsModal = ({ isOpen, onClose, sells, onSave }) => {
  const [formData, setFormData] = useState(null);
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({
    produtoId: "",
    produtoNome: "",
    quantidade: "",
    precoUnit: "",
    desconto: "",
    unidadeMedida: "",
    totalItem: 0,
  });

  const [produtos, setProdutos] = useState([]);
  const [clientes, setClientes] = useState([]);

  const formaPgtoStatic = ["Dinheiro", "Cartão de Crédito", "Cartão de Débito", "Pix", "Boleto"];
  const statusStatic = ["Pendente", "Pago", "Cancelado"];

  useEffect(() => {
    if (isOpen) {
      const loadData = async () => {
        try {
          const [prodResponse, cliResponse] = await Promise.all([
            produtosService.getAll(),
            clienteService.getAll(),
          ]);
          setProdutos(
            prodResponse.sort((a, b) => a.nome.localeCompare(b.nome))
          );
          setClientes(
            cliResponse.sort((a, b) =>
              (a.nome || a.razaoSocial).localeCompare(b.nome || b.razaoSocial)
            )
          );
        } catch (err) {
          console.error("Erro ao buscar dados:", err);
        }
      };
      loadData();
    }
  }, [isOpen]);

  useEffect(() => {
    if (sells && sells.id) {
      setFormData({
        id: sells.id,
        dataVenda: sells.dataVenda ? sells.dataVenda.split("T")[0] : "",
        nomeCliente: sells.nomeCliente,
        formaDePgto: sells.formaDePgto,
        total: sells.total,
        vendedor: sells.vendedor,
        transportadora: sells.transportadora,
        status: sells.status,
      });

      if (sells.itens && Array.isArray(sells.itens)) {
        setItems(
          sells.itens.map((i) => ({
            produtoId: i.produtoId,
            produtoNome: i.produto,
            quantidade: i.quantidade,
            precoUnit: i.precoUnit,
            desconto: i.desconto,
            unidadeMedida: i.unidadeMedida,
            totalItem: i.total,
          }))
        );
      } else {
        setItems([]);
      }
    }
  }, [sells]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNewItemChange = (e) => {
    const { name, value } = e.target;
    if (
      ["quantidade", "precoUnit", "desconto"].includes(name) &&
      Number(value) < 0
    )
      return;

    const updatedItem = { ...newItem, [name]: value };

    const q = Number(updatedItem.quantidade) || 0;
    const p = Number(updatedItem.precoUnit) || 0;
    const d = Number(updatedItem.desconto) || 0;
    updatedItem.totalItem = q * p - d;

    setNewItem(updatedItem);
  };

  const handleProdutoSelect = (e) => {
    const prodNome = e.target.value;
    if (!prodNome) {
      setNewItem({
        produtoId: "",
        produtoNome: "",
        quantidade: "",
        precoUnit: "",
        desconto: "",
        unidadeMedida: "",
        totalItem: 0,
      });
      return;
    }

    const prod = produtos.find((p) => p.nome === prodNome);

    if (prod) {
      setNewItem((prev) => {
        const novoPreco = prod.precoUnit || prod.preco || 0;
        const novaQtd = Number(prev.quantidade) || 0;
        const novoDesc = Number(prev.desconto) || 0;

        return {
          ...prev,
          produtoId: prod.id,
          produtoNome: prod.nome,
          precoUnit: novoPreco,
          unidadeMedida: prod.unidadeMedida || prod.unidade || "",
          totalItem: novaQtd * novoPreco - novoDesc,
        };
      });
    }
  };

  const addItem = () => {
    if (
      !newItem.produtoId ||
      !newItem.quantidade ||
      Number(newItem.quantidade) <= 0
    )
      return;
    const newItemsList = [...items, newItem];
    setItems(newItemsList);
    updateTotalVenda(newItemsList);

    setNewItem({
      produtoId: "",
      produtoNome: "",
      quantidade: "",
      precoUnit: "",
      desconto: "",
      unidadeMedida: "",
      totalItem: 0,
    });
  };

  const removeItem = (index) => {
    const newItemsList = items.filter((_, i) => i !== index);
    setItems(newItemsList);
    updateTotalVenda(newItemsList);
  };

  const updateTotalVenda = (listaItens) => {
    const total = listaItens.reduce((acc, i) => acc + Number(i.totalItem), 0);
    setFormData((prev) => ({ ...prev, total: total }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      itens: items.map((i) => ({
        produtoId: i.produtoId,
        produto: i.produtoNome,
        quantidade: Number(i.quantidade),
        precoUnit: Number(i.precoUnit),
        desconto: Number(i.desconto),
        total: Number(i.totalItem),
        unidadeMedida: i.unidadeMedida,
      })),
    };
    onSave(payload);
  };

  if (!formData) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className={styles.editSellsForm}>
        <h2>Editar Venda</h2>

        <h4 className={styles.sectionSubtitle}>Dados Gerais</h4>
        <div className={styles.formRow}>
          <div className={`${styles.inputGroup} ${styles.flexGrow1}`}>
            <label>Data</label>
            <input
              type="date"
              name="dataVenda"
              value={formData.dataVenda}
              onChange={handleChange}
              required
            />
          </div>
          <div className={`${styles.inputGroup} ${styles.flexGrow2}`}>
            <label>Cliente</label>
            <select
              name="nomeCliente"
              value={formData.nomeCliente}
              onChange={handleChange}
            >
              <option value="">Selecione</option>
              {clientes.map((c) => (
                <option key={c.id} value={c.nome}>
                  {c.nome || c.razaoSocial}
                </option>
              ))}
            </select>
          </div>
        </div>

        <hr className={styles.divider} />

        <h4 className={styles.sectionSubtitle}>Itens</h4>
        <div className={`${styles.formRow} ${styles.itemsRow}`}>
          <div className={`${styles.inputGroup} ${styles.flexGrow3}`}>
            <label>Produto</label>
            <select value={newItem.produtoNome} onChange={handleProdutoSelect}>
              <option value="">Selecione...</option>
              {produtos.map((p) => (
                <option key={p.id} value={p.nome}>
                  {p.nome} ({p.unidadeMedida || p.unidade})
                </option>
              ))}
            </select>
          </div>
          <div className={`${styles.inputGroup} ${styles.flexGrow1}`}>
            <label>Qtd</label>
            <input
              type="number"
              name="quantidade"
              value={newItem.quantidade}
              onChange={handleNewItemChange}
              placeholder="0"
              min="0"
            />
          </div>
          <div className={`${styles.inputGroup} ${styles.flexGrow1}`}>
            <label>Unid.</label>
            <input
              type="text"
              value={newItem.unidadeMedida}
              readOnly
              className={styles.inputReadOnly}
            />
          </div>
          <div className={`${styles.inputGroup} ${styles.flexGrow1_5}`}>
            <label>Preço</label>
            <input
              type="number"
              name="precoUnit"
              value={newItem.precoUnit}
              onChange={handleNewItemChange}
              placeholder="0.00"
            />
          </div>
          <div className={`${styles.inputGroup} ${styles.flexAuto}`}>
            <button
              type="button"
              onClick={addItem}
              className={styles.btnAdd}
              title="Adicionar"
            >
              +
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
                  <th className={styles.textRight}>Total</th>
                  <th className={styles.textCenter}>Ação</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, idx) => (
                  <tr key={idx}>
                    <td>{limparNomeProduto(item.produtoNome)}</td>
                    <td className={styles.textCenter}>
                      {item.quantidade} {item.unidadeMedida}
                    </td>
                    <td className={styles.textRight}>
                      R$ {Number(item.precoUnit).toFixed(2)}
                    </td>
                    <td className={`${styles.textRight} ${styles.textBold}`}>
                      R$ {Number(item.totalItem).toFixed(2)}
                    </td>
                    <td className={styles.textCenter}>
                      <button
                        type="button"
                        onClick={() => removeItem(idx)}
                        className={styles.btnRemove}
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className={styles.emptyMessage}>Nenhum item na venda.</div>
        )}

        <hr className={styles.divider} />

        <div className={styles.formRow}>
          <div className={`${styles.inputGroup} ${styles.flexGrow1}`}>
            <label>Forma Pgto</label>
            <select
              name="formaDePgto"
              value={formData.formaDePgto}
              onChange={handleChange}
            >
              {formaPgtoStatic.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>
          <div className={`${styles.inputGroup} ${styles.flexGrow1}`}>
            <label>Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              {statusStatic.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div className={`${styles.inputGroup} ${styles.flexGrow1}`}>
            <label className={styles.labelTotal}>Total (R$)</label>
            <input
              type="text"
              name="total"
              value={Number(formData.total).toFixed(2)}
              readOnly
              className={styles.inputTotal}
            />
          </div>
        </div>

        <div className={styles.modalActions}>
          <button
            type="button"
            onClick={onClose}
            className={styles.btnSecondary}
          >
            Cancelar
          </button>
          <button type="submit" className={styles.btnPrimary}>
            Salvar Alterações
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default EditSellsModal;
