import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useState } from "react"

const Header = () => {
    const { user, logout } = useAuth()
    const [menuOpen, setMenuOpen] = useState(false)

    return <header>
        <nav>
            <a className="full-logo" href="/">
                <span className="logo-emoji">🐶</span>
                <span className="logo-text">Fetch!</span>
            </a>
            <button
                    type="button"
                    className="hamburger-btn"
                    onClick={() => setMenuOpen((prev) => !prev)}
                    aria-expanded={menuOpen}
                    aria-label="Toggle navigation menu"
                >
                    {menuOpen ? "✕" : "☰"}
                </button>
            <ul className={menuOpen ? "nav-links open" : "nav-links"}>
                <li><Link to="/" >Home</Link></li>
                <li><Link to="/breeds" >Breeds catalogue</Link></li>
                <li><Link to="/about-us" >About us</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                {
                    !user ? (
                        <button className="btn btn-tertiary" to="/auth">Log In</button>
                    ) : (
                        <button className="btn btn-tertiary" type="button" onClick={logout}>
                            Log Out
                        </button>
                    )
                }
            </ul>
        </nav>
    </header>
}

export { Header }