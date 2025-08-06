import React from 'react';

interface StatusIndicatorProps {
  isConnected: boolean;
}

const StatusIndicator: React.FC<StatusIndicatorProps> = ({ isConnected }) => (
  <p style={{ fontWeight: 'bold', color: isConnected ? 'green' : 'red', marginTop: 10 }}>
    Status: {isConnected ? '✅ Connected' : '❌ Disconnected'}
  </p>
);

export default StatusIndicator;