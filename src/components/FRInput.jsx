import React from 'react';

const FRInput = React.forwardRef((props, ref) => {
  return (
    <div>
      <input
        type="text"
        ref={ref}
        placeholder="Enter your name"
      />
    </div>
  );
});

export default FRInput;