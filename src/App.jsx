import ComponentA from './components/ContextDemo/ComponentA';
import './components/ContextDemo/ContextDemo.css';

function App() {
  return (
    <div className="context-page">
      <h1>React Tutorial #38</h1>

      <p>Understanding Prop Drilling</p>

      <ComponentA name="Shajj" />
    </div>
  );
}

export default App;