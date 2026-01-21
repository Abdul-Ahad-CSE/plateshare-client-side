import React, { useContext } from 'react';
import { AuthContext } from './AuthProvider';
import { Navigate, useLocation } from 'react-router';
import Loading from '../pages/Loading';

export default function PrivateRoute({ children }) {
    const { user, loading } = useContext(AuthContext); // get user and loading from context
    const location = useLocation(); // get current route location

    if (loading) {
        return <Loading />;
    }

    if (user && user.email) {
        return children;
    }

    return <Navigate to="/auth/login" state={location.pathname} />;
}
