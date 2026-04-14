import { Outlet } from "react-router-dom";
import Navbar from "../pages/Navbar";
import Footer from "../shared/Footer";


const MainLayout = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default MainLayout;