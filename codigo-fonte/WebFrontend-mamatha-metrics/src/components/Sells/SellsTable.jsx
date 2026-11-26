import React from "react";
import styles from "./SellsTable.module.css";
import pageStyles from "../../pages/SellsListPage.module.css";

const formatarMoeda = (valor) => {
  if (valor === undefined || valor === null) return "R$ 0,00";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valor);
};

const formatarData = (dataString) => {
  if (!dataString || new Date(dataString).toString() === "Invalid Date") {
    return "-";
  }
  return new Date(dataString).toLocaleDateString("pt-BR", {
    timeZone: "UTC",
  });
};

const limparNomeProduto = (nomeCompleto) => {
  if (!nomeCompleto) return "";
  return nomeCompleto.split(" (")[0];
};

const formatarPagamento = (tipoRaw) => {
  if (!tipoRaw) return "-";
  const mapa = {
    "dinheiro": "Dinheiro",
    "cartaoCredito": "Cartão de Crédito",
    "cartaoDebito": "Cartão de Débito",
    "pix": "Pix",
    "boleto": "Boleto"
  };

  return mapa[tipoRaw.toLowerCase()] || 
         (tipoRaw.charAt(0).toUpperCase() + tipoRaw.slice(1));
};

const formatarStatus = (tipoRaw) => {
  if (!tipoRaw) return "-";
  const mapa = {
    "pendente": "Pendente",
    "pago": "Pago",
    "cancelado": "Cancelado"
  };

  return mapa[tipoRaw.toLowerCase()] || 
         (tipoRaw.charAt(0).toUpperCase() + tipoRaw.slice(1));
};

const SellsTable = ({ sells, onEdit, onDelete, requestSort, sortConfig }) => {
  const getClassNamesFor = (name) => {
    if (!sortConfig) return;
    if (sortConfig.key === name) {
      return sortConfig.direction === "ascending"
        ? styles.ascending
        : styles.descending;
    }
    return undefined;
  };

  return (
    <div className={pageStyles.tableWrapper}>
      <table className={styles.sellsTable}>
        <thead>
          <tr>
            <th
              onClick={() => requestSort("dataVenda")}
              className={getClassNamesFor("dataVenda")}
            >
              Data
            </th>
            <th
              onClick={() => requestSort("nomeCliente")}
              className={getClassNamesFor("nomeCliente")}
            >
              Cliente
            </th>

            <th className={styles.colItens}>Itens / Produtos</th>

            <th
              onClick={() => requestSort("total")}
              className={getClassNamesFor("total")}
            >
              Total
            </th>
            <th
              onClick={() => requestSort("formaDePgto")}
              className={getClassNamesFor("formaDePgto")}
            >
              Pagamento
            </th>
            <th
              onClick={() => requestSort("vendedor")}
              className={getClassNamesFor("vendedor")}
            >
              Vendedor
            </th>
            <th
              onClick={() => requestSort("transportadora")}
              className={getClassNamesFor("transportadora")}
            >
              Transp.
            </th>
            <th
              onClick={() => requestSort("status")}
              className={getClassNamesFor("status")}
            >
              Status
            </th>
            <th>Opções</th>
          </tr>
        </thead>

        <tbody>
          {sells.map((s) => (
            <tr key={s.id}>
              <td>{formatarData(s.dataVenda)}</td>
              <td>{s.nomeCliente}</td>

              <td className={styles.colItens}>
                {s.itens && s.itens.length > 0 ? (
                  <div className={styles.itemsList}>
                    {s.itens.map((item, index) => (
                      <div key={index} className={styles.itemRow}>
                        <span className={styles.itemName}>
                          {limparNomeProduto(item.produto)}
                        </span>
                        <span className={styles.itemQtd}>
                          {item.quantidade} {item.unidadeMedida}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <span className={styles.emptyItems}>-</span>
                )}
              </td>

              <td className={styles.fontBold}>{formatarMoeda(s.total)}</td>
              <td>{formatarPagamento(s.formaDePgto)}</td>
              <td>{s.vendedor}</td>
              <td>{s.transportadora}</td>
              <td>
                <span
                  className={`${styles.statusBadge} ${
                    styles[s.status ? s.status.toLowerCase() : ""]
                  }`}
                >
                  {formatarStatus(s.status)}
                </span>
              </td>

              <td>
                <div className={styles.actionButtons}>
                  <button onClick={() => onEdit(s)} title="Editar">
                    ✏️
                  </button>
                  <button onClick={() => onDelete(s.id)} title="Excluir">
                    🗑️
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SellsTable;
