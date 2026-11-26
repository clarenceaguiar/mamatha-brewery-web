import React from "react";
import styles from "./ExpensesTable.module.css";

const ExpensesTable = ({ expenses, onEdit, onDelete, requestSort, sortConfig, formatCurrency }) => {
  const getClassNamesFor = (name) => {
    if (!sortConfig) return;
    return sortConfig.key === name ? styles[sortConfig.direction] : undefined;
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR", {
      timeZone: "UTC",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const formatFormaPagamento = (value) => {
    if (!value) return "-";

    const parts = value.split("_");

    if (parts.length === 2) {
      return `${capitalize(parts[0])} de ${capitalize(parts[1])}`;
    }

    return value
      .replace(/_/g, " ")
      .replace(/\b\w/g, (l) => l.toUpperCase());
  };

  const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

  return (
    <table className={styles.expensesTable}>
      <thead>
        <tr>
          <th onClick={() => requestSort("tipo")} className={getClassNamesFor("tipo")}>Tipo</th>
          <th onClick={() => requestSort("valor")} className={getClassNamesFor("valor")}>Valor</th>
          <th onClick={() => requestSort("fornecedorNome")} className={getClassNamesFor("fornecedorNome")}>Fornecedor</th>
          <th onClick={() => requestSort("formaPagamento")} className={getClassNamesFor("formaPagamento")}>Forma de Pagamento</th>
          <th onClick={() => requestSort("statusPagamento")} className={getClassNamesFor("statusPagamento")}>Status</th>
          <th onClick={() => requestSort("dataDespesa")} className={getClassNamesFor("dataDespesa")}>Data da Despesa</th>
          <th onClick={() => requestSort("dataVencimento")} className={getClassNamesFor("dataVencimento")}>Vencimento</th>
          <th onClick={() => requestSort("dataPagamento")} className={getClassNamesFor("dataPagamento")}>Pagamento</th>
          <th onClick={() => requestSort("numeroNota")} className={getClassNamesFor("numeroNota")}>Nº Nota</th>
          <th onClick={() => requestSort("observacoes")} className={getClassNamesFor("observacoes")}>Observações</th>
          <th onClick={() => requestSort("chaveNota")} className={getClassNamesFor("chaveNota")}>Chave da Nota</th>
          <th>Opções</th>
        </tr>
      </thead>

      <tbody>
        {expenses.map((expense) => (
          <tr key={expense.id || expense.Id}>
            <td>{expense.tipo}</td>
            <td>{formatCurrency(expense.valor)}</td>
            <td>{expense.fornecedorNome}</td>
            <td>{formatFormaPagamento(expense.formaPagamento)}</td>
            <td>{expense.statusPagamento}</td>
            <td>{formatDate(expense.dataDespesa)}</td>
            <td>{formatDate(expense.dataVencimento)}</td>
            <td>{formatDate(expense.dataPagamento)}</td>
            <td>{expense.numeroNota}</td>
            <td>{expense.observacoes}</td>
            <td>{expense.chaveNota}</td>

            <td>
              <div className={styles.actionButtons}>
                <button onClick={() => onEdit(expense)} title="Editar">✏️</button>
                <button onClick={() => onDelete(expense.id || expense.Id)} title="Excluir">🗑️</button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ExpensesTable;
