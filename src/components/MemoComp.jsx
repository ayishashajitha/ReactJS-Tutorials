import React from 'react';

function MemoComp({ name }) {
  console.log('Rendering Memo Component');

  return (
    <div>
      <h2>Memo Component</h2>
      <p>Name: {name}</p>
    </div>
  );
}

export default MemoComp;