import React from 'react';
import styles from './TransacoesModal.module.css';
import { FiX } from 'react-icons/fi';

const TransacoesModal = ({ show, onClose, transacoes, formatCurrency }) => {
    if (!show) {
        return null;
    }

     const formatDate = (dateString) => {
        const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
        return new Date(dateString).toLocaleDateString('pt-BR', options);
    };

    return (
        <div className={styles.modalOverlay} onClick={onClose}>
            <div 
                className={styles.modalContent} 
                onClick={e => e.stopPropagation()}
            >
                <header className={styles.modalHeader}>
                    <h2 className={styles.modalTitle}>Últimas 10 Transações</h2>
                    <button className={styles.closeButton} onClick={onClose}>
                        <FiX size={24} />
                    </button>
                </header>

                <div className={styles.modalBody}>
                    {transacoes.length === 0 ? (
                        <p>Nenhuma transação encontrada.</p>
                    ) : (
                        <table className={styles.transacoesTable}>
                            <thead>
                                <tr>
                                    <th>Cliente</th>
                                    <th>Total</th>
                                    <th>Status</th>
                                    <th>Data</th>
                                </tr>
                            </thead>
                            <tbody>
                                {transacoes.slice(0, 10).map((venda, index) => ( 
                                    <tr key={venda.Id || index}>
                                        <td>{venda.nomeCliente || 'Não informado'}</td>
                                        <td className={styles.totalValue}>{formatCurrency(venda.total)}</td>
                                        <td>{venda.status}</td>
                                        <td>{formatDate(venda.dataVenda)}</td>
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

export default TransacoesModal;