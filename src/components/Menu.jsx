import { Link } from "react-router-dom"

function Menu() {

    return (
        <nav className="navbar navbar-expand-lg navbar-custom">
            <div className="container-fluid">
                <a className="navbar-brand navbar-brand-custom" href="#">Medico Pascualino</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav">
                        <Link to="/" className="nav-item nav-link">
                            Inicio
                        </Link>
                        <Link to="/consulta" className="nav-item nav-link">
                            Consulta
                        </Link>
                        <Link to="/medicos" className="nav-item nav-link">
                            Medicos
                        </Link>
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Menu