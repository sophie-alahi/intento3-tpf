/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useState } from "react"

export const AuthContext = createContext(null)

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("appUser")
        return savedUser ? JSON.parse(savedUser) : null
    })

    const login = (username, password) => {
        if (username === "admin" && password === "1234") {
            const userData = { username, password }
            setUser(userData)
            localStorage.setItem("appUser", JSON.stringify(userData))
            return true
        } return false
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem("appUser")
    }

    return <AuthContext.Provider value={{ user, login, logout }}>
        {children}
    </AuthContext.Provider>
}

