import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const Header = () => {
    const { user, logout } = useAuth()
    return <header>
        <nav>
            <a className="full-logo" href="/">
                <span className="logo-emoji">🐶</span>
                <span className="logo-text">Fetch!</span>
            </a>
            <ul>
                <li><Link to="/" >Home</Link></li>
                <li><Link to="/breeds" >Breeds catalogue</Link></li>
                <li><Link to="/about-us" >About us</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                {
                    !user ? (
                        <Link to="/auth">Log In</Link>
                    ) : (
                        <Link type="button" onClick={logout}>
                            Log Out
                        </Link>
                    )
                }
            </ul>
        </nav>
    </header>
}

export { Header }