import { FC, ReactNode, useState } from "react";
import Burger from "./burger/Burger";
import Footer from "./footer/Footer";
import Header from "./header/Header";
import { ToastContainer } from "react-toastify";

interface HeaderProps {
    show: boolean;
    setShow: React.Dispatch<React.SetStateAction<boolean>>;
}

export const MainLayout: FC<{ children: ReactNode }> = ({ children }) => {
    const [show, setShow] = useState<boolean>(false)

    return (
        <>
            <Header show={show} setShow={setShow} />
            <main className='main'>
                <ToastContainer />
                <Burger show={show} setShow={setShow} />
                {children}
                <Footer />
            </main>
        </>
    )
}