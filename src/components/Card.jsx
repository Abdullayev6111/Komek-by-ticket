const Card = ({ movie }) => {
  return (
    <div className="hero-content-card">
      <div className="card-top">
        <img src={movie.image} alt="" />
        {movie.isPremiere && <span className="premier-badge">ПРЕМЬЕРА</span>}
      </div>
      <div className="card-content">
        <h1>{movie.title}</h1>
        <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
          {movie.genres.map((genre, index) => (
            <span key={index} className="card-span">
              {genre}
            </span>
          ))}
        </div>
        {movie.hasTomorrowSessions ? (
          <button className="tomorrow-session-btn">Сеансы на Завтра</button>
        ) : (
          <div className="ticket-cards">
            {movie.sessions.map((session, index) => (
              <div key={index} className="price-card">
                <div
                  style={{
                    width: '100%',
                    height: 50,
                    borderRadius: 3,
                    border: '2px solid #E92B43',
                  }}
                >
                  <div className="price-card-top">{session.time}</div>
                  <div className="price-card-center">
                    <p>{session.format}</p>
                    <p>{session.price}</p>
                  </div>
                </div>
                <div className="price-card-bottom">{session.hall}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
