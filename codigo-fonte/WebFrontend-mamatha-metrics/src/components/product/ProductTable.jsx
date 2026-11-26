import React from 'react';
import styles from './ProductTable.module.css';

const ProductTable = ({ products, onEdit, onDelete, requestSort, sortConfig }) => {
    const getClassNamesFor = (name) => {
    if (!sortConfig) {
      return;
    }
    return sortConfig.key === name ? styles[sortConfig.direction] : undefined;
    };
    return (
        <div className={styles.tableWrapper}>
        <table className={styles.productTable}>
            <thead>
                <tr>
                    <th onClick={() => requestSort('lote')} className={getClassNamesFor('lote')}>Lote</th>
                    <th onClick={() => requestSort('nome')} className={getClassNamesFor('nome')}>Nome</th>
                    <th onClick={() => requestSort('tipo')} className={getClassNamesFor('tipo')}>Tipo</th>
                    <th onClick={() => requestSort('descricao')} className={getClassNamesFor('descricao')}>Descrição</th>
                    <th onClick={() => requestSort('quantidade')} className={getClassNamesFor('quantidade')}>Quantidade</th>
                    <th onClick={() => requestSort('unidade')} className={getClassNamesFor('unidade')}>Unidade</th>
                    <th onClick={() => requestSort('validade')} className={getClassNamesFor('validade')}>Validade</th>
                    <th onClick={() => requestSort('dataRegistro')} className={getClassNamesFor('dataRegistro')}>Data de Registro</th>
                    <th>Opções</th>
                </tr>
            </thead>
            <tbody>
                {products.map((product) => (
                    <tr key={product.id}>
                        <td>{product.lote}</td>
                        <td>{product.nome}</td>
                        <td>{product.tipo}</td>
                        <td>{product.descricao}</td>
                        <td>{product.quantidade}</td>
                        <td>{product.unidade}</td>
                        <td>{new Date(product.validade).toLocaleDateString('pt-BR')}</td>
                        <td>{new Date(product.dataRegistro).toLocaleDateString('pt-BR')}</td>
                        <td>
                            <div className={styles.actionButtons}>
                                <button onClick={() => onEdit(product)} title="Editar">✏️</button>
                                <button onClick={() => onDelete(product.id)} title="Excluir">🗑️</button>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
        </div>
    );
};

export default ProductTable;