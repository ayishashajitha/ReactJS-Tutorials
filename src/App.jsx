import ClickCounter from './components/ClickCounter';
import HoverCounter from './components/HoverCounter';
import './components/CounterStyle.css';

function App() {
  return (
    <div className="counter-container">
      <h1>React Tutorial #35</h1>

      <div className="counter-grid">
        <ClickCounter name="Shajj" />
        <HoverCounter name="Ayisha" />
      </div>
    </div>
  );
}

export default App;