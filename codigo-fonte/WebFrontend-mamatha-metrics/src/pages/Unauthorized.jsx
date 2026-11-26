import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Unauthorized.module.css";

const Unauthorized = ({ message }) => {
  const navigate = useNavigate();

  return (
    <div className={styles.wrapper}>
      <div className={styles.card} role="alert" aria-labelledby="unauth-title">
        
        <div className={styles.icon} aria-hidden>
          <svg viewBox="0 0 24 24" width="48" height="48" fill="none">
            <path d="M12 2C9.79 2 8 3.79 8 6v3H6a2 2 0 00-2 2v7a2 2 0 002 2h12a2 2 0 002-2v-7a2 2 0 00-2-2h-2V6c0-2.21-1.79-4-4-4z"
              stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 12v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
          </svg>
        </div>

        <h1 id="unauth-title" className={styles.title}>Acesso não autorizado</h1>

        <p className={styles.message}>
          {message ?? "Você não tem permissão para acessar esta página."}
        </p>

        <button
          className={styles.primary}
          onClick={() => navigate(-1)}
        >
          Voltar
        </button>
      </div>
    </div>
  );
};

export default Unauthorized;
