import React, { Component } from 'react';
import RegularComponent from './RegularComponent';
import PureComp from './PureComp';

class PureParent extends Component {
  constructor(props) {
    super(props);

    this.state = {
      name: 'Shajj',
      updates: 0,
      running: false
    };

    this.interval = null;
  }

  startUpdates = () => {
    if (this.interval) return;

    this.setState({ running: true });

    this.interval = setInterval(() => {
      this.setState(prevState => ({
        updates: prevState.updates + 1
      }));
    }, 2000);
  };

  stopUpdates = () => {
    clearInterval(this.interval);
    this.interval = null;

    this.setState({ running: false });
  };

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    return (
      <div className="dashboard">

        <div className="hero">
          <span className="hero-label">
            REACT PERFORMANCE LAB
          </span>

          <h1>
            Pure Components
            <span> Explained.</span>
          </h1>

          <p>
            Discover how React optimizes rendering by
            comparing regular and pure components.
          </p>
        </div>

        <div className="control-panel">
          <div>
            <span className="control-label">
              PARENT COMPONENT
            </span>

            <h2>Live Render Simulation</h2>

            <p>
              Parent Updates:
              <strong> {this.state.updates}</strong>
            </p>
          </div>

          <div className="button-group">
            <button
              className="start-btn"
              onClick={this.startUpdates}
              disabled={this.state.running}
            >
              ▶ Start
            </button>

            <button
              className="stop-btn"
              onClick={this.stopUpdates}
              disabled={!this.state.running}
            >
              ■ Stop
            </button>
          </div>
        </div>

        <div className="comparison-grid">
          <RegularComponent name={this.state.name} />
          <PureComp name={this.state.name} />
        </div>

        <div className="info-panel">
          <h3>💡 What's Happening?</h3>

          <p>
            The parent updates every 2 seconds while
            passing the same name prop to both components.
          </p>

          <p>
            The regular component re-renders, while the
            pure component skips unnecessary renders.
          </p>
        </div>

      </div>
    );
  }
}

export default PureParent;