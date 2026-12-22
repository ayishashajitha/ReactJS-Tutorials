function ChildComponent(props) {
  return (
    <div>
      <h3>Child Component</h3>

      <button onClick={() => props.greetHandler("Child")}>
        Greet Parent
      </button>
    </div>
  );
}

export default ChildComponent;