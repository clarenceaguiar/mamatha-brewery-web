import React from "react";
import styles from "./BarraLogo.module.css";
import { FaUserCircle } from "react-icons/fa"; // ícone de usuário
import MamathaLogo from "../../assets/Images/MamathaLogo-removebg.png";

function BarraLogo() {
  return (
    <header className={styles.barraLogo}>
      <div className={styles.barraEsquerda}>
        <img
          src={MamathaLogo}
          alt="Logo Mamatha Metrics"
          className={styles.logo}
        />
        <h1 className={styles.titulo}>Mamatha Metrics</h1>
      </div>
      <div className={styles.barraDireita}>
        <FaUserCircle className={styles.iconeUsuario} />
      </div>
    </header>
  );
}

export default BarraLogo;
