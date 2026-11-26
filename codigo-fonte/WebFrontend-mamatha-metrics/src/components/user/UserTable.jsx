import React from 'react';
import styles from './UserTable.module.css';

const UserTable = ({ users, onEdit, onDelete, requestSort, sortConfig }) => {
      const getClassNamesFor = (name) => {
          if (!sortConfig) {
            return;
          }
          return sortConfig.key === name ? styles[sortConfig.direction] : undefined;
        };
    return (
        <table className={styles.userTable}>
            <thead>
                <tr>
                    <th onClick={() => requestSort('nome')} className={getClassNamesFor('nome')}>Nome</th>
                    <th onClick={() => requestSort('role')} className={getClassNamesFor('role')}>Perfil</th>
                    <th onClick={() => requestSort('email')} className={getClassNamesFor('email')}>E-mail</th>
                    <th onClick={() => requestSort('phone')} className={getClassNamesFor('phone')}>Telefone</th>
                    {/* <th>Data de Registro</th> */}
                    <th>Opções</th>
                </tr>
            </thead>
            <tbody>
                {users.map((user) => (
                    <tr key={user.id}>
                        <td>{user.name}</td>
                        <td>{user.role}</td>
                        <td>{user.email}</td>
                        <td>{user.phone}</td>
                        {/* <td>{new Date(user.dataRegistro).toLocaleDateString('pt-BR')}</td> */}
                        <td>
                            <div className={styles.actionButtons}>
                                <button onClick={() => onEdit(user)} title="Editar">✏️</button>
                                <button onClick={() => onDelete(user.id)} title="Excluir">🗑️</button>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default UserTable;
