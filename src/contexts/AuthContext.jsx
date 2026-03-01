import React, { createContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { getUserLogged, putAccessToken } from '../utils/network-data';

const AuthContext = createContext();

function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initAuth = async () => {
            const { error, data } = await getUserLogged();
            if (!error) {
                setUser(data);
            }
            setLoading(false);
        };

        initAuth();
    }, []);

    const onLoginSuccess = async (accessToken) => {
        putAccessToken(accessToken);
        const { error, data } = await getUserLogged();
        if (!error) {
            setUser(data);
        }
    };

    const onLogout = () => {
        setUser(null);
        putAccessToken('');
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                onLoginSuccess,
                onLogout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

AuthProvider.propTypes = {
    children: PropTypes.node.isRequired,
};

export { AuthContext, AuthProvider };