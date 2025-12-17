import Card from '../components/Card';
import { moviesData } from '../data/movieData';

const Home = () => {
  return (
    <section className="container hero">
      <div className="hero-top">
        <button>Сегодня</button>
        <button>Завтра</button>
        <button>Воскресенье, 10 сент.</button>
        <button>Понедельник, 11 сент.</button>
        <button>Вторник, 12 сент. </button>
        <button>Среда, 13 сент.</button>
      </div>
      <div className="hero-content">
        {moviesData.map((movie) => (
          <Card key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
};

export default Home;
