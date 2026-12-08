import { Outlet } from "react-router-dom";
import Header from './Header';
import Footer from './Footer';
import { useAuth } from "../Context/AuthContext";
function Layout() {
    
    return (
        <>
            <Header />
            <main className="contenido">
                <Outlet />
            </main>
            <Footer />
        </>
    )
}
export default Layout 