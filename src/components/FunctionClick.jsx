function FunctionClick() {

  function clickHandler() {
    console.log("Function Button Clicked!");
  }

  return (
    <div>
      <h2>Functional Component</h2>

      <button onClick={clickHandler}>
        Click Me
      </button>
    </div>
  );
}

export default FunctionClick;