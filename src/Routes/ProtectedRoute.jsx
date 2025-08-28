import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // If logged in → show protected page; else → go to login
  return localStorage.getItem('uid') 
    ? <Outlet /> 
    : <Navigate to="/login" />;
};

export default ProtectedRoute;
