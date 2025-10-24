import { FC, useState } from 'react'
import './Burger.css'
interface IBurgerProps {
    show: boolean
    setShow: React.Dispatch<React.SetStateAction<boolean>>
}
const Burger: FC<IBurgerProps> = ({show, setShow}) => {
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
                    <nav className="burger-nav">
                        <ul>
                            <li>
                                <a href="/">о нас</a>
                                <div className="menu-line"></div>
                            </li>
                            <li>
                                <a href="/catalog">каталог</a>
                                <div className="menu-line"></div>
                            </li>
                            <li>
                                <a href="/about">collections</a>
                                <div className="menu-line"></div>
                            </li>
                            <li>
                                <a href="/contact">контакты</a>
                                <div className="menu-line"></div>
                            </li>
                            <li>
                                <a href="/contact">доставка</a>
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