import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "../views/Home";
import { Breeds } from "../views/Breeds";
import { AboutUs } from "../views/AboutUs";
import { Contact } from "../views/Contact";
import { Auth } from "../views/Auth";

const RouterApp = () => {
    return <>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/breeds" element={<Breeds />} />
                <Route path="/about-us" element={<AboutUs />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/auth" element={<Auth />} />
            </Routes>
        </BrowserRouter>
    </>
}

export { RouterApp }