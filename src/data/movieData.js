import CardImg1 from '../assets/images/card-img1.png';
import CardImg2 from '../assets/images/card-img2.png';
import CardImg3 from '../assets/images/card-img3.png';
import CardImg4 from '../assets/images/card-img4.png';
import CardImg5 from '../assets/images/card-img5.png';
import CardImg6 from '../assets/images/card-img6.png';

export const moviesData = [
  {
    id: 1,
    image: CardImg1,
    title: 'Праздники',
    genres: ['комедия'],
    isPremiere: false,
    sessions: [
      { time: '15:35', format: '2D', price: '1233 ₸', hall: 'Зал 3' },
      { time: '17:40', format: '2D', price: '3080 ₸', hall: 'Зал 6 VIP' },
      { time: '19:15', format: '2D', price: '1700 ₸', hall: 'Зал 4' },
      { time: '21:05', format: '2D', price: '1700 ₸', hall: 'Зал 3' },
      { time: '21:40', format: '2D', price: '4030 ₸', hall: 'Зал 6 VIP' },
      { time: '22:45', format: '2D', price: '1700 ₸', hall: 'Зал 3' },
    ],
  },
  {
    id: 2,
    image: CardImg2,
    title: 'Мег 2: Бездна',
    genres: ['экшен', 'триллер'],
    isPremiere: false,
    sessions: [
      { time: '15:35', format: '2D', price: '4030 ₸', hall: 'Зал 6 VIP' },
      { time: '17:40', format: '2D', price: '3080 ₸', hall: 'Зал 2 Auro' },
      { time: '19:15', format: '2D', price: '1700 ₸', hall: 'Зал 4' },
    ],
  },
  {
    id: 3,
    image: CardImg3,
    title: 'Заложники',
    genres: ['экшен', 'триллер'],
    isPremiere: false,
    sessions: [
      { time: '16:10', format: '2D', price: '4030 ₸', hall: 'Зал 1' },
      { time: '21:30', format: '2D', price: '3080 ₸', hall: 'Зал 1' },
    ],
  },
  {
    id: 4,
    image: CardImg4,
    title: 'Леди Баг и Супер-Кот: Пробуждение силы',
    genres: ['фентези', 'боевик', 'мелодрама', 'мультфильм', 'комедия'],
    isPremiere: false,
    sessions: [
      { time: '16:10', format: '2D', price: '4030 ₸', hall: 'Зал 1' },
      { time: '21:30', format: '2D', price: '3080 ₸', hall: 'Зал 1' },
    ],
  },
  {
    id: 5,
    image: CardImg5,
    title: 'Когда не загрузилась афиша',
    genres: ['комедия'],
    isPremiere: true,
    sessions: [
      { time: '15:35', format: '2D', price: '1233 ₸', hall: 'Зал 3' },
      { time: '17:40', format: '2D', price: '3080 ₸', hall: 'Зал 6 VIP' },
    ],
  },
  {
    id: 6,
    image: CardImg6,
    title: 'Руслан и Людмила. Больше, чем сказка',
    genres: ['анимационое приключение'],
    isPremiere: true,
    sessions: [],
    hasTomorrowSessions: true,
  },
];
