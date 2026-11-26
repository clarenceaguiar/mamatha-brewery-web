import React from "react";
import { Navigate, Outlet } from "react-router";
import SidebarLayout from "../components/Sidebar/Sidebar";
import { useUser } from "../Contexts/UserContext";

import {
  faCube,
  faCubesStacked,
  faDollar,
  faHouse,
  faTruckDroplet,
  faUser,
  faUsers,
  faArrowTrendDown
} from "@fortawesome/free-solid-svg-icons";

const ProtectedLayout = () => {
  const { token, role } = useUser();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // menus diferentes
  const adminMenu = [
    { to: "/homePage", label: "Home", icon: faHouse },
    { to: "/product-list-page", label: "Produtos", icon: faCube },
    { to: "/client-list-page", label: "Clientes", icon: faUser },
    { to: "/insumosListPage", label: "Insumos", icon: faCubesStacked },
    { to: "/sellsListPage", label: "Vendas", icon: faDollar },
    { to: "/fornecedoresListPage", label: "Fornecedores", icon: faTruckDroplet },
    { to: "/user-list-page", label: "Usuários", icon: faUsers },
    { to: "/expensesListPage", label: "Despesas", icon: faArrowTrendDown },
  ];

  const vendasMenu = [
    { to: "/sellsListPage", label: "Vendas", icon: faDollar },
    { to: "/client-list-page", label: "Clientes", icon: faUser },
  ];

  const operacaoMenu = [
    { to: "/product-list-page", label: "Produtos", icon: faCube },
    { to: "/insumosListPage", label: "Insumos", icon: faCubesStacked },
    { to: "/fornecedoresListPage", label: "Fornecedores", icon: faTruckDroplet },
  ];


  const menu =
    role === "Admin"
      ? adminMenu
      : role === "Vendas"
        ? vendasMenu : operacaoMenu;

  return (
    <SidebarLayout
      title="Painel de Controle"
      items={menu}
    >
      <Outlet />
    </SidebarLayout>
  );
};

export default ProtectedLayout;
