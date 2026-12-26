import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { ToTheTop } from "../components/ToTheTop";

const Auth = () => {
    const { user, login, logout } = useAuth()
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        const success = login(username, password)

        if (success) {
            setError("")
            navigate("/breeds")
        } else {
            setError("Invalid username or password.")
        }
    }

    return <>
    <Header />
        <main className="main-container">
            <div className="contact-banner"><h1 className="auth-h1">{user ? "My account" : "Log In"}</h1></div>

            {user ? (
                <section>
                    <h2>Welcome back, {user.username}!</h2>
                    <p>Signed in as: {user.email}</p>
                    <button type="button" onClick={logout}>
                        Log Out
                    </button>
                </section>
            ) : (
                <form className="auth-form" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="auth-password">Password</label>
                        <input
                            type="password"
                            id="auth-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                {error && <p>{error}</p>}
                    <button className="btn btn-primary" type="submit">Log In</button>

                </form>
            )}
        </main>
        <ToTheTop />
        <Footer />
    </>

}

export { Auth }