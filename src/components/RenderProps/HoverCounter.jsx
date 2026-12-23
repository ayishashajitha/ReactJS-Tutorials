function HoverCounter({ count, incrementCount }) {
  return (
    <div className="rp-card">
      <h2>Hover Counter</h2>

      <h1>{count}</h1>

      <div
        className="rp-hover"
        onMouseEnter={incrementCount}
      >
        Hover Here
      </div>
    </div>
  );
}

export default HoverCounter;