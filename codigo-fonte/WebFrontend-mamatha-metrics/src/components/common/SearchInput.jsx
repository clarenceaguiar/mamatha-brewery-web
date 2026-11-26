import React from 'react';
import styles from './SearchInput.module.css';

const SearchInput = ({ searchTerm, onSearchChange, onSearchKeyDown }) => {
    return (
        <div className={styles.searchBox}>
            <input
                type="text"
                placeholder="Pesquisar ..."
                value={searchTerm}
                onChange={onSearchChange}
                onKeyDown={onSearchKeyDown}
                className={styles.searchInput}
            />
        </div>
    );
};

export default SearchInput;