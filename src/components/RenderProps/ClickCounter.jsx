function ClickCounter({ count, incrementCount }) {
  return (
    <div className="rp-card">
      <h2>Click Counter</h2>

      <h1>{count}</h1>

      <button onClick={incrementCount}>
        Click Me
      </button>
    </div>
  );
}

export default ClickCounter;