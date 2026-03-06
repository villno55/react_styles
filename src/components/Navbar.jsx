import { Link } from "react-router-dom"
import "../styles/navbar.css"

function Navbar(){

    return(
        <nav className="menu">

            <Link to="/">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/usuarios">Usuarios</Link>

        </nav>
    )

}

export default Navbar