import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const GetAuth = () => {
  const uid = localStorage.getItem('uid');
  const role = localStorage.getItem('role'); // e.g., 'admin', 'user', 'branchManager'

  if (!uid) {
    // Not logged in → show public routes (login/register)
    return <Outlet />;
  }

  // Redirect based on role
  if (role === 'admin') {
    return <Navigate to="/Admin/dashboard/branch" />;
  } else if (role === 'branchManager') {
    return <Navigate to="/branch/inventory" />;
  } else if (role === 'user') {
    return <Navigate to="/home/products" />;
  }

  // Default fallback (if role is missing or unrecognized)
  return <Navigate to="/home/products" />;
};

export default GetAuth;
