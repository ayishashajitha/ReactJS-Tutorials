function Greet({ name, heroName, children }) {
  return (
    <div>
      <h2>Hello {name}!</h2>
      <h3>Hero Name: {heroName}</h3>
      {children}
    </div>
  );
}

export default Greet;