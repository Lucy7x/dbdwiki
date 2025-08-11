import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    // Enquanto verifica a autenticação, pode mostrar um loader global
    // ou simplesmente não renderizar nada para evitar um flash de conteúdo.
    return <div>Carregando...</div>; 
  }

  if (!isAuthenticated) {
    // Se não estiver autenticado, redireciona para a página de login
    return <Navigate to="/login" replace />;
  }

  // Se estiver autenticado, renderiza a página solicitada (ex: Perfil)
  return <Outlet />;
};

export default ProtectedRoute;