import { api, isUnauthorizedError } from "../../../services/api"

export async function register({ username, email, password }) {
    try {
        const response = await api.post('/api/auth/register', {
            username, email, password
        })
        return response.data
    } catch (err) {
        console.error("Register API error:", err)
        throw err.response?.data || { message: "Registration failed" }
    }
}

export async function login({ email, password }) {
    try {
        const response = await api.post("/api/auth/login", {
            email, password
        })
        return response.data
    } catch (err) {
        console.error("Login API error:", err)
        throw err.response?.data || { message: "Login failed" }
    }
}

export async function logout() {
    try {

        const response = await api.get("/api/auth/logout")

        return response.data

    } catch (err) {
        console.error("Logout API error:", err)
        throw err.response?.data || { message: "Logout failed" }
    }
}

export async function getMe() {
    try {
        const response = await api.get("/api/auth/get-me")
        return response.data
    } catch (err) {
        if (isUnauthorizedError(err)) {
            throw { message: "Not authenticated", status: 401 }
        }

        console.error("GetMe API error:", err)
        throw err.response?.data || { message: "Failed to get user" }
    }
}
