import React from 'react';
import styles from './InsumosTable.module.css';

const InsumosTable = ({ insumos, onEdit, onDelete }) => {
    return (
        <table className={styles.insumosTable}>
            <thead>
                <tr>
                    <th>Nome</th>
                    <th>Tipo</th>
                    <th>Unidade</th>
                    <th>Descrição</th>
                    <th>Quantidade</th>
                    <th>Fornecedor</th>
                    <th>Valor</th>
                    <th>Validade</th>
                    <th>Data de Registro</th>
                    <th>Opções</th>
                </tr>
            </thead>
            <tbody>
                {insumos.map((insumo) => (
                    <tr key={insumo.id}>
                        <td>{insumo.nome}</td>
                        <td>{insumo.tipo}</td>
                        <td>{insumo.unidade}</td>
                        <td className={styles.descricaoCell}>{insumo.descricao}</td> 
                        <td>{insumo.quantidade}</td> 
                        <td>{insumo.fornecedor}</td>
                        <td>{`R$ ${parseFloat(insumo.valor || 0).toFixed(2)}`}</td>
                        <td>{new Date(insumo.validade).toLocaleDateString('pt-BR')}</td>
                        <td>{new Date(insumo.dataRegistro).toLocaleDateString('pt-BR')}</td>
                        <td>
                            <div className={styles.actionButtons}>
                                <button onClick={() => onEdit(insumo)} title="Editar">✏️</button>
                                <button onClick={() => onDelete(insumo.id)} title="Excluir">🗑️</button>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default InsumosTable;