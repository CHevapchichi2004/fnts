import { FC, useState } from 'react'
import './Burger.css'
import { Link } from 'react-router'
interface IBurgerProps {
    show: boolean
    setShow: React.Dispatch<React.SetStateAction<boolean>>
}
const Burger: FC<IBurgerProps> = ({ show, setShow }) => {
    return (
        <>
            <div
                className={`burger-overlay ${show ? 'show' : ''}`}
                onClick={() => setShow(false)}
            />

            <div className={`burger-menu ${show ? 'show' : ''}`}>
                <img
                    src="/images/svg/Arrow1.svg"
                    alt="arrow"
                    className='burger-hide-arrow'
                    onClick={() => {
                        setShow(!show)
                    }}
                />
                <div className='burger-container'>
                    <nav className="burger-nav" onClick={(e) => {
                        if (e.target !== e.currentTarget) {
                            setShow(false)
                        }
                    }}>
                        <ul>
                            <li>
                                <Link to="/">о нас</Link>
                                <div className="menu-line"></div>
                            </li>
                            <li>
                                <Link to="/catalog">каталог</Link>
                                <div className="menu-line"></div>
                            </li>
                            <li>
                                <Link to="/about">collections</Link>
                                <div className="menu-line"></div>
                            </li>
                            <li>
                                <Link to="/contact">контакты</Link>
                                <div className="menu-line"></div>
                            </li>
                            <li>
                                <Link to="/contact">доставка</Link>
                                <div className="menu-line"></div>
                            </li>
                        </ul>
                    </nav>
                </div>

            </div>
        </>
    )
}

export default Burger