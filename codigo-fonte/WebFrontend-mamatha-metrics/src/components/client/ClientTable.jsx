import React from 'react';
import styles from './ClientTable.module.css';
import { formatarTelefone, formatarCPF_CNPJ } from '../../utils/formatters';

const ClientTable = ({ clients, onEdit, onDelete, requestSort, sortConfig }) => {
  const getClassNamesFor = (name) => {
      if (!sortConfig) {
        return;
      }
      return sortConfig.key === name ? styles[sortConfig.direction] : undefined;
    };
  return (
    <table className={styles.clientTable}>
      <thead>
        <tr>
          <th onClick={() => requestSort('nome')} className={getClassNamesFor('nome')}>Nome</th>
          <th onClick={() => requestSort('cpfCnpj')} className={getClassNamesFor('cpfCnpj')}>CPF/CNPJ</th>
          <th onClick={() => requestSort('endereco')} className={getClassNamesFor('endereco')}>Endereço</th>
          <th onClick={() => requestSort('telefone')} className={getClassNamesFor('telefone')}>Telefone</th>
          <th>Opções</th>
        </tr>
      </thead>
      <tbody>
        {clients.map((client) => (
          <tr key={client.id}>
            <td>{client.nome}</td>
            <td>{formatarCPF_CNPJ(client.cpfCnpj)}</td>
            <td>{client.endereco}</td>
            <td>{formatarTelefone(client.telefone)}</td>
            <td>
              <div className={styles.actionButtons}>
                <button onClick={() => onEdit(client)} title="Editar">✏️</button>
                <button onClick={() => onDelete(client.id)} title="Excluir">🗑️</button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ClientTable;