import ComponentB from './ComponentB';

function ComponentA({ name }) {
  return (
    <div className="context-card">
      <h2>Component A</h2>
      <ComponentB name={name} />
    </div>
  );
}

export default ComponentA;