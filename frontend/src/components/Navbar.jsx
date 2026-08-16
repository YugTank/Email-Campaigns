import { Link, NavLink, useNavigate } from "react-router-dom";

function Navbar(){
    const navigate=useNavigate();

    const logout=()=>{
        localStorage.removeItem("token");
        navigate("/");
    }
    return(
        <nav className="navbar">
            <div className="navbar-inner">
                <Link className="brand" to="/dashboard">MailFlow</Link>
                <div className="nav-links">
                    <NavLink to="/dashboard">Dashboard</NavLink>
                    <NavLink to="/contacts">Contacts</NavLink>
                    <NavLink to="/templates">Templates</NavLink>
                    <NavLink to="/campaigns">Campaigns</NavLink>
                    <NavLink to="/logs">Logs</NavLink>
                </div>
                <button className="button button-quiet logout" onClick={logout}>Logout</button>
            </div>
        </nav>
    )
}
export default Navbar;
