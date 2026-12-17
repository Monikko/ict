import React from 'react';
import { NetworkPacketTrace } from './NetworkPacketTrace';

const Loading = ({ message = "Loading...", state = "active" }) => {
  return (
    <div className="loading-overlay">
      <div className="loading-content">
        <NetworkPacketTrace state={state} className="loading-network" />
        <div className="loading-text">
          <div className="loading-message">{message}</div>
          <div className="loading-state">
            STATE: <span className={`loading-state-${state}`}>{state.toUpperCase()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loading;
