function Hero({ heroName }) {
  if (heroName === 'Joker') {
    throw new Error('Not a hero!');
  }

  return (
    <div className="hero-card">
      <h2>{heroName}</h2>
      <p>Hero loaded successfully!</p>
    </div>
  );
}

export default Hero;