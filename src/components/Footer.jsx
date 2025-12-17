import { Link } from 'react-router-dom';
import Logo from '../assets/images/logo.svg';
import Instagram from '../assets/images/instagram.svg';
import Facebook from '../assets/images/facebook.svg';
import Youtube from '../assets/images/youtube.svg';
import Wk from '../assets/images/wk.svg';
import Visa from '../assets/images/Visa.svg';
import MasterCard from '../assets/images/MasterCard.svg';

const Footer = () => {
  return (
    <footer className="container">
      <div className="footer-info">
        <img className="logo-img" src={Logo} alt="" />
        <div className="header-info-contacts footer-contacts">
          <h3>
            admin@example.com <br />
            ticket@example.com
          </h3>
          <p>улица Тестовая 1</p>
        </div>
        <div className="header-info-contacts footer-contacts">
          <h3>+7 (775) 000 00 01</h3>
          <p>Касса</p>
        </div>
        <div className="header-info-contacts footer-contacts">
          <h3>08:00 - 22:00 с пн.-пт.</h3>
          <p>График работы</p>
        </div>
      </div>
      <div className="footer-content">
        <div className="footer-content-menu">
          <h3>Меню</h3>
          <p>Афиша</p>
          <p>Сеансы</p>
          <p>Пушкинская карта</p>
          <p>Кинотеатр</p>
          <p>Контакты</p>
        </div>
        <div className="payments">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            <h2 className="payment-method-title">Способы оплаты:</h2>
            <div style={{ display: 'flex', gap: 22, alignItems: 'center' }}>
              <img src={MasterCard} alt="" />
              <img src={Visa} alt="" />
            </div>
          </div>
          <p>
            Все сеансы начинаются с рекламно-информационного блока. Точную продолжительность сеансов
            можно уточнить в кинотеатре.
          </p>
        </div>
      </div>
      <div className="footer-links">
        <div className="header-info-links">
          <Link to="https://www.facebook.com">
            <img src={Facebook} alt="" />
          </Link>
          <Link to="https://www.instagram.com">
            <img src={Instagram} alt="" />
          </Link>
          <Link to="https://www.youtube.com">
            <img src={Youtube} alt="" />
          </Link>
          <Link to="https://vk.com">
            <img src={Wk} alt="" />
          </Link>
        </div>
        <p>© 2025 Все права защищены</p>
      </div>
    </footer>
  );
};

export default Footer;
