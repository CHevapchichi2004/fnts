import React, { useEffect } from 'react';

interface HeaderProps {
  show: boolean;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

function Header({ show, setShow, currentPage, setCurrentPage }: HeaderProps) {
  

  useEffect(() => {
    const appElement = document.querySelector('.App');
    const bodyElement = document.body;
    
    if (show) {

      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      

      appElement?.classList.add('blur');
      bodyElement.classList.add('burger-open');
      

      if (scrollbarWidth > 0) {
        bodyElement.style.paddingRight = `${scrollbarWidth}px`;
      }
    } else {
      appElement?.classList.remove('blur');
      bodyElement.classList.remove('burger-open');
      bodyElement.style.paddingRight = '';
    }
    

    return () => {
      appElement?.classList.remove('blur');
      bodyElement.classList.remove('burger-open');
      bodyElement.style.paddingRight = '';
    };
  }, [show]);

  return (
    <header className="header">
      <div className="wrapper">
        <div className="header_wrapper">
          <div className="burger" onClick={() => {
            setShow(!show)
          }}>
            <img src="/images/svg/burger.svg" alt="Меню" />
          </div>

          <div className="logo">
            <button onClick={() => setCurrentPage('home')}>
              <img src="/images/svg/FNTS_logo.svg" alt="FNTS" />
            </button>
          </div>
          <div className="lang">
            <button>
              <img src="/images/svg/language.svg" alt="Язык" />
            </button>
          </div>
          <div className="basket">
            <button onClick={() => setCurrentPage('cart')}>
              <img src="/images/svg/basket.svg" alt="Корзина" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header; 