import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import styles from "./SidebarLayout.module.css";
import MamathaLogo from '../../assets/Images/MamathaLogo-removebg.png';
import { useUser } from "../../Contexts/UserContext";
import { userService } from "../../services/UserService";

import { library } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faCube,
  faChartBar,
  faCog,
  faSignOutAlt,
  faBars,
  faTimes,
  faQuestionCircle
} from "@fortawesome/free-solid-svg-icons";

library.add(faHome, faCube, faChartBar, faCog, faSignOutAlt, faBars, faTimes, faQuestionCircle);

const ICONS = {
  home: faHome,
  fahome: faHome,
  "fa-home": faHome,

  cube: faCube,

  chartbar: faChartBar,
  fachartbar: faChartBar,
  "chart-bar": faChartBar,

  cog: faCog,

  signoutalt: faSignOutAlt,
  signout: faSignOutAlt,
  "sign-out-alt": faSignOutAlt,

  bars: faBars,
  times: faTimes,

  question: faQuestionCircle,
  questioncircle: faQuestionCircle,
};

const defaultMenu = [
  { to: "/", label: "Home", icon: faHome },
  { to: "/projetos", label: "Projetos", icon: faCube },
  { to: "/relatorios", label: "Relatórios", icon: faChartBar },
  { to: "/config", label: "Configurações", icon: faCog },
];

function normalizeIconKey(s) {
  if (!s) return "";
  return String(s).replace(/[^a-zA-Z0-9]/g, "").toLowerCase().replace(/^fa/, "");
}

function resolveIcon(icon) {
  if (React.isValidElement(icon)) {
    return icon;
  }

  if (typeof icon === "string") {
    const key = normalizeIconKey(icon);
    return ICONS[key] ?? ICONS["question"];
  }

  if (typeof icon === "object" && icon !== null) {
    if (icon.iconName || icon.prefix) {
      return icon;
    }
  }

  return ICONS["question"];
}

export default function SidebarLayout({ items, title = "Meu Dashboard", children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setToken, setUserId, setRole } = useUser();
  const navigate = useNavigate();

  const menuRaw = items ?? defaultMenu;
  const menu = menuRaw.map((m) => ({
    ...m,
    _resolvedIcon: resolveIcon(m.icon),
  }));

  const toggle = () => setCollapsed((v) => !v);

  const handleLogout = async () => {
    try {
      await userService.logout();
    } catch (error) {
      console.warn("Falha ao fazer logout no servidor:", error);
    }

    localStorage.removeItem("token");

    setToken(null);
    setUserId(null);
    setRole(null);

    navigate("/login");
  };


  return (
    <div className={styles.layout}>
      {/* SIDEBAR */}
      <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ""}`}>
        <div className={styles.sidebarHeader}>
          <button onClick={toggle} className={styles.toggleBtn}>
            <FontAwesomeIcon icon={faBars} size="lg" />
          </button>
          <span className={`${styles.logoArea} ${collapsed ? styles.hiddenText : ""}`}>
            <img
              src={MamathaLogo}
              alt="Mamatha Brewery Logo"
              className={styles.sidebarLogo}
            />
          </span>
        </div>

        <nav className={styles.sidebarMenu}>
          {menu.map((m) => (
            <NavLink
              key={`${m.to}-${m.label}`}
              to={m.to}
              end={m.to === "/"}
              className={({ isActive }) =>
                `${styles.menuItem} ${isActive ? styles.active : ""}`
              }
              title={collapsed ? m.label : ""}
            >
              <span className={styles.icon}>
                {React.isValidElement(m._resolvedIcon) ? (
                  m._resolvedIcon
                ) : (
                  <FontAwesomeIcon icon={m._resolvedIcon} size="lg" />
                )}
              </span>

              <span className={`${styles.label} ${collapsed ? styles.hiddenText : ""}`}>
                {m.label}
              </span>
              <span className={styles.activeIndicator}></span>
            </NavLink>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <button className={styles.logoutBtn} onClick={handleLogout}>
            <FontAwesomeIcon icon={faSignOutAlt} size="lg" />
          </button>
        </div>
      </aside>

      {/* MOBILE HEADER */}
      <header className={styles.mobileHeader}>
        <button onClick={() => setMobileOpen(true)} className={styles.toggleBtn}>
          <FontAwesomeIcon icon={faBars} size="lg" />
        </button>
        <span className={styles.logoArea}>
          <img
            src={MamathaLogo}
            alt="Mamatha Brewery Logo"
            className={styles.sidebarLogo}
          />
        </span>
      </header>

      {/* MOBILE DRAWER */}
      {mobileOpen && (
        <div className={styles.mobileDrawer}>
          <div className={styles.backdrop} onClick={() => setMobileOpen(false)} />
          <aside className={styles.drawer}>
            <div className={styles.drawerHeader}>
              <span className={styles.logoArea}>
                <img
                  src={MamathaLogo}
                  alt="Mamatha Brewery Logo"
                  className={styles.sidebarLogo}
                />
              </span>
              <button onClick={() => setMobileOpen(false)} className={styles.toggleBtn}>
                <FontAwesomeIcon icon={faTimes} size="lg" />
              </button>
            </div>
            <nav className={styles.drawerMenu}>
              {menu.map((m) => (
                <NavLink
                  key={`${m.to}-drawer-${m.label}`}
                  to={m.to}
                  end={m.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `${styles.menuItem} ${isActive ? styles.active : ""}`
                  }
                >
                  <span className={styles.icon}>
                    {React.isValidElement(m._resolvedIcon) ? (
                      m._resolvedIcon
                    ) : (
                      <FontAwesomeIcon icon={m._resolvedIcon} size="lg" />
                    )}
                  </span>
                  <span className={styles.label}>{m.label}</span>
                </NavLink>
              ))}
            </nav>
          </aside>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className={styles.content}>
        {children}
      </main>
    </div>
  );
}
