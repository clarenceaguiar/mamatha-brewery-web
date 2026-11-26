import React from 'react';
import styles from './EstoqueModal.module.css'; 

const EstoqueModal = ({ show, onClose, insumos }) => {
    if (!show) {
        return null;
    }
    
    const displayQtd = (qtd) => {
        return parseInt(String(qtd) || '0', 10) || 0;
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        try {
            return new Date(dateString).toLocaleDateString('pt-BR');
        } catch (e) {
            return 'Data Inválida';
        }
    };

    return (
        <div className={styles.modalOverlay} onClick={onClose}>
            <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
                <header className={styles.modalHeader}>
                    <h2>Produtos com Menor Estoque</h2>
                    <button onClick={onClose} className={styles.closeButton}>&times;</button>
                </header>
                
                <div className={styles.modalBody}>
                    {insumos.length === 0 ? (
                        <p>Nenhum produto em estoque crítico encontrado.</p>
                    ) : (
                        <table className={styles.estoqueTable}>
                            <thead>
                                <tr>
                                    <th>Produto</th>
                                    <th>Quantidade</th>
                                    <th>Tipo</th>
                                    <th>Fornecedor</th>
                                    <th>Validade</th>
                                </tr>
                            </thead>
                            <tbody>
                                {insumos.map((insumo) => (
                                    <tr key={insumo.id}>
                                        <td>{insumo.nome}</td> 
                                        <td className={styles.quantidadeCritica}>
                                            {displayQtd(insumo.quantidade)}
                                        </td> 
                                        <td>{insumo.tipo}</td>
                                        <td>{insumo.fornecedor}</td>
                                        <td>{formatDate(insumo.validade)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EstoqueModal;