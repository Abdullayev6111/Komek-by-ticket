import { Link, NavLink } from 'react-router-dom';
import headerTopImg from '../assets/images/header-top-img.png';
import Logo from '../assets/images/logo.svg';
import Instagram from '../assets/images/instagram.svg';
import Facebook from '../assets/images/facebook.svg';
import Youtube from '../assets/images/youtube.svg';
import Wk from '../assets/images/wk.svg';

const Header = () => {
  return (
    <header className="container">
      <img className="header-top-img" src={headerTopImg} alt="" />
      <div className="header-info">
        <img className="logo-img" src={Logo} alt="" />
        <div className="header-info-contacts">
          <h3>Казахстан</h3>
          <p>улица Тестовая 1</p>
        </div>
        <div className="header-info-contacts">
          <h3>+7 (775) 000 00 01</h3>
          <p>Касса</p>
        </div>
        <div className="header-info-links header-links">
          <Link to="https://www.facebook.com">
            <img className="header-info-links-img" src={Facebook} alt="" />
          </Link>
          <Link to="https://www.instagram.com">
            <img className="header-info-links-img" src={Instagram} alt="" />
          </Link>
          <Link to="https://www.youtube.com">
            <img className="header-info-links-img" src={Youtube} alt="" />
          </Link>
          <Link to="https://vk.com">
            <img className="header-info-links-img" src={Wk} alt="" />
          </Link>
          <button className="ticket-info-btn">Мне пришёл билет</button>
        </div>
      </div>
      <div className="header-content">
        <NavLink to="/">Афиша</NavLink>
        <NavLink to="/sessions">Сеансы</NavLink>
        <NavLink to="/cinema">Кинотеатр</NavLink>
        <NavLink to="/contats">Контакты</NavLink>
        <button className="login-btn">Войти</button>
        <button className="review-btn">Написать отзыв</button>
      </div>
    </header>
  );
};

export default Header;
