import React from 'react';

function Footer() {
  return (
    <footer className="footer_wrapper">
      <div className="footer">
        <div className="footer_info">
          <div className="case_up">
            <a href="">О НАС</a>
            <a href="">ДОСТАВКА</a>
          </div>
          <div className="case_down">
            <a href="">ПОДДЕРЖКА</a>
            <a href="">ВОЗВРАТ</a>
          </div>
        </div>
        <div className="footer_logo">
          <a href="/">
            <img src="/images/svg/FNTS_logo.svg" alt="FNTS" />
          </a>
        </div>
        <div className="footer_contascts">
          <a href="/">
            <img src="/images/svg/vk.svg" alt="VK" />
          </a>
          <a href="/">
            <img src="/images/svg/telegram.svg" alt="Telegram" />
          </a>
          <a href="/">
            <img src="/images/svg/tiktok.svg" alt="TikTok" />
          </a>
          <a href="/">
            <img src="/images/svg/instagram.svg" alt="Instagram" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer; 