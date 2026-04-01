import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout, getMe } from "../services/auth.api";
import { isUnauthorizedError } from "../../../services/api";



export const useAuth = () => {

    const context = useContext(AuthContext)

    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider")
    }

    const { user, setUser, loading, setLoading } = context


    const handleLogin = async ({ email, password }) => {
        setLoading(true)
        try {
            const data = await login({ email, password })
            if (data && data.user) {
                setUser(data.user)
                return data
            } else {
                throw new Error("Login failed: No user data returned")
            }
        } catch (err) {
            console.error("Login error:", err)
            throw err
        } finally {
            setLoading(false)
        }
    }

    const handleRegister = async ({ username, email, password }) => {
        setLoading(true)
        try {
            const data = await register({ username, email, password })
            if (data && data.user) {
                setUser(data.user)
            } else {
                console.error("Registration failed: No user data returned")
            }
        } catch (err) {
            console.error("Registration error:", err)
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = async () => {
        setLoading(true)
        try {
            await logout()
            setUser(null)
        } catch (err) {
            console.error("Logout error:", err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        const getAndSetUser = async () => {
            try {
                const data = await getMe()
                if (data && data.user) {
                    setUser(data.user)
                }
            } catch (err) {
                if (!isUnauthorizedError(err) && err?.status !== 401) {
                    console.error("Error fetching current user:", err)
                }
            } finally {
                setLoading(false)
            }
        }

        getAndSetUser()
    }, [ setLoading, setUser ])

    return { user, loading, handleRegister, handleLogin, handleLogout }
}
