import ComponentC from './ComponentC';

function ComponentB({ name }) {
  return (
    <div className="context-card">
      <h2>Component B</h2>
      <ComponentC name={name} />
    </div>
  );
}

export default ComponentB;