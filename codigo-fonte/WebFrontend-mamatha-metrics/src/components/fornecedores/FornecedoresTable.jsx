import React from 'react';
import styles from './FornecedoresTable.module.css';

const FornecedorTable = ({ fornecedores, onEdit, onDelete, requestSort, sortConfig }) => {
    const getClassNamesFor = (name) => {
        if (!sortConfig) {
            return;
        }
        return sortConfig.key === name ? styles[sortConfig.direction] : undefined;
    };

    return (
        <table className={styles.fornecedorTable}>
            <thead>
                <tr>
                    <th onClick={() => requestSort('razaoSocial')} className={getClassNamesFor('razaoSocial')}>Razão Social</th>
                    <th onClick={() => requestSort('nomeFantasia')} className={getClassNamesFor('nomeFantasia')}>Nome Fantasia</th>
                    <th onClick={() => requestSort('cnpj')} className={getClassNamesFor('cnpj')}>CNPJ</th>
                    <th onClick={() => requestSort('inscricaoMunicipal')} className={getClassNamesFor('inscricaoMunicipal')}>Incriçao Municipal</th>
                    <th onClick={() => requestSort('endereco')} className={getClassNamesFor('endereco')}>Endereço</th>
                    <th onClick={() => requestSort('telefone')} className={getClassNamesFor('telefone')}>Telefone</th>
                    <th onClick={() => requestSort('email')} className={getClassNamesFor('email')}>Email</th>
                    <th onClick={() => requestSort('representante')} className={getClassNamesFor('representante')}>Representante</th>
                    <th onClick={() => requestSort('telefoneRepresentante')} className={getClassNamesFor('telefoneRepresentante')}>Telefone Representante</th>
                    <th onClick={() => requestSort('emailRepresentante')} className={getClassNamesFor('emailRepresentante')}>Email Representante</th>
                    <th>Opções</th>
                </tr>
            </thead>
            <tbody>
                {fornecedores.map((fornecedor) => (
                    <tr key={fornecedor.id}>
                        <td>{fornecedor.razaoSocial}</td>
                        <td>{fornecedor.nomeFantasia}</td>
                        <td>{fornecedor.cnpj}</td>
                        <td>{fornecedor.inscricaoMunicipal}</td>
                        <td>{fornecedor.endereco}</td>
                        <td>{fornecedor.telefone}</td>
                        <td>{fornecedor.email}</td>
                        <td>{fornecedor.representante}</td>
                        <td>{fornecedor.telefoneRepresentante}</td>
                        <td>{fornecedor.emailRepresentante}</td>
                        <td>
                            <div className={styles.actionButtons}>
                                <button onClick={() => onEdit(fornecedor)} title="Editar">✏️</button>
                                <button onClick={() => onDelete(fornecedor.id)} title="Excluir">🗑️</button>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default FornecedorTable;
