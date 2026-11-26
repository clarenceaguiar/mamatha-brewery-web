// MainRoute.jsx
import React, { useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import { jwtDecode } from "jwt-decode";

import { useUser } from "../Contexts/UserContext";
import ProtectedLayout from "./ProtectedLayout";

import LandingPage from "../pages/LandingPage";
import LoginUsuario from "../pages/LoginUsuario";
import HomePage from "../pages/HomePage";
import ProductListPage from "../pages/ProductListPage";
import ClientListPage from "../pages/ClientListPage";
import UserListPage from "../pages/UserListPage";
import CadastroUsuario from "../pages/CadastroUsuario";
import ProductRegistrationPage from "../pages/ProductRegistrationPage";
import CadastroCliente from "../pages/CadastroCliente";
import InsumosListPage from "../pages/InsumosListPage";
import CadastroInsumos from "../pages/CadastroInsumos";
import SellsListPage from "../pages/SellsListPage";
import CadastroVendas from "../pages/CadastroVendas";
import FornecedoresListPage from "../pages/FornecedoresListPage";
import CadastroForcedor from "../pages/CadastroFornecedor";
import CadastroDespesas from "../pages/CadastroDespesas";
import ExpensesListPage from "../pages/ExpensesListPage";
import Unauthorized from "../pages/Unauthorized";

const Routes = () => {
    const { token, setRole, role, setUserId, loading } = useUser();

    if (loading) {
        return <div>Carregando...</div>;
    }

    useEffect(() => {
        if (!token) {
            setRole("");
            setUserId("");
            return;
        }

        try {
            const decoded = jwtDecode(token);
            setRole(decoded.role);
            setUserId(decoded.nameid);
        } catch (err) {
            console.error("Erro ao decodificar token:", err);
            setRole("");
            setUserId("");
        }
    }, [token, setRole, setUserId]);

    

    const router = createBrowserRouter([
        { path: "/", element: <LandingPage /> },
        { path: "/login", element: <LoginUsuario /> },
        {
            path: "/",
            element: <ProtectedLayout />,
            children: [
                { path: "homePage", element: role === "Admin"? <HomePage />: role === "Vendas"? <Unauthorized /> : <Unauthorized /> },
                { path: "product-list-page", element: role === "Admin"? <ProductListPage />: role === "Vendas"? <Unauthorized /> : <ProductListPage /> },
                { path: "client-list-page", element: role === "Admin"? <ClientListPage />: role === "Vendas"? <ClientListPage /> : <Unauthorized /> },
                { path: "user-list-page", element: role === "Admin"? <UserListPage />: role === "Vendas"? <Unauthorized /> : <Unauthorized /> },
                { path: "cadastro-usuario", element: role === "Admin"? <CadastroUsuario />: role === "Vendas"? <Unauthorized /> : <Unauthorized /> },
                { path: "productRegistrationPage", element: role === "Admin"? <ProductRegistrationPage />: role === "Vendas"? <Unauthorized /> : <ProductRegistrationPage /> },
                { path: "cadastroCliente", element: role === "Admin"? <CadastroCliente />: role === "Vendas"? <CadastroCliente />: <Unauthorized /> },
                { path: "insumosListPage", element: role === "Admin"? <InsumosListPage />: role === "Vendas"? <Unauthorized /> : <InsumosListPage /> },
                { path: "cadastroInsumos", element: role === "Admin"? <CadastroInsumos />: role === "Vendas"? <Unauthorized /> : <CadastroInsumos /> },
                { path: "sellsListPage", element: role === "Admin"? <SellsListPage />: role === "Vendas"? <SellsListPage /> : <Unauthorized /> },
                { path: "cadastroVendas", element: role === "Admin"? <CadastroVendas />: role === "Vendas"? <CadastroVendas /> : <Unauthorized /> },
                { path: "fornecedoresListPage", element: role === "Admin"? <FornecedoresListPage />: role === "Vendas"? <Unauthorized /> : <FornecedoresListPage /> },
                { path: "cadastroFornecedor", element: role === "Admin"? <CadastroForcedor />: role === "Vendas"? <Unauthorized /> : <CadastroForcedor /> },
                { path: "cadastroDespesas", element: role === "Admin"? <CadastroDespesas />: role === "Vendas"? <Unauthorized /> : <Unauthorized /> },
                { path: "expensesListPage", element: role === "Admin"? <ExpensesListPage />: role === "Vendas"? <Unauthorized /> : <Unauthorized /> },
            ],
        },
    ]);

    return <RouterProvider router={router} />;
};

export default Routes;
