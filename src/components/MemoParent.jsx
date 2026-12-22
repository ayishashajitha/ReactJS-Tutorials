import React, { Component } from 'react';
import MemoComp from './MemoComp';

class MemoParent extends Component {
  constructor(props) {
    super(props);

    this.state = {
      name: 'Shajj',
      count: 0
    };

    this.interval = null;
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState(prevState => ({
        count: prevState.count + 1
      }));
    }, 2000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    console.log('Parent Component Rendering');

    return (
      <div className="memo-container">
        <h1>React.memo Tutorial</h1>

        <div className="memo-box">
          <h2>Parent Component</h2>
          <p>Parent Updates: {this.state.count}</p>
        </div>

        <div className="memo-box">
          <MemoComp name={this.state.name} />
        </div>

        <p className="memo-note">
          The parent updates every 2 seconds, but the name stays the same.
        </p>
      </div>
    );
  }
}

export default MemoParent;