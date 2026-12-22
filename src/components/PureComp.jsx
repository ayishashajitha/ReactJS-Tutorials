import React, { PureComponent } from 'react';

class PureComp extends PureComponent {
  renderCount = 0;

  render() {
    this.renderCount++;

    return (
      <div className="component-card pure-card">
        <div className="card-icon">💎</div>

        <span className="card-badge pure-badge">
          OPTIMIZED COMPONENT
        </span>

        <h2>Pure Component</h2>

        <p className="card-description">
          Skips unnecessary renders when props stay the same.
        </p>

        <div className="stat-box">
          <span>Received Prop</span>
          <strong>{this.props.name}</strong>
        </div>

        <div className="stat-box">
          <span>Render Count</span>
          <strong className="pure-count">
            {this.renderCount}
          </strong>
        </div>
      </div>
    );
  }
}

export default PureComp;