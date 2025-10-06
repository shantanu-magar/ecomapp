import { NavLink } from "react-router-dom";
import { Outlet } from "react-router-dom";
function Nav(){
    return(
        <>
        <header>
        {/* <!-- Grey with black text --> */}

            <nav className="navbar navbar-expand-sm bg-light navbar-light">
                <div className="container-fluid">
                    <ul className="navbar-nav">
                    <li className="nav-item">
                        <NavLink className="nav-link active" to={"/home"}>Home</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to={"/contactus"}>Contact </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to={"/reg"}>Register</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link " to={"/login"}>Login</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link " to={"/about"}>About</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link " to={"/about1"}>About1</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link " to={"/form"}>Form</NavLink>
                    </li>
                    {/* {
                        theme === 'light'
                        ?(
                            <img src ={light}
                            onClick={()=>setTheme('dark')}
                            alt="light"/>

                        ):
                        (
                            <img src = {dark}
                            onClick={()=>setTheme('light')}
                            alt="dark"/>
                        )
                    } */}
                    </ul>
                </div>
            </nav>
        </header>

        <main>
            <Outlet/>
        </main>
        </>

    )
}
export default Nav;