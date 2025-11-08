import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"

const Layout = ()=>{
    return <>
    <Navbar></Navbar>
        <main>
            <Outlet></Outlet>
        </main>
    </>
}

export default Layout