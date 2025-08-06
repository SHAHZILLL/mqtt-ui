import React from 'react';

interface ReceivedMessagesProps {
  receivedMessages: string[];
}

const ReceivedMessages: React.FC<ReceivedMessagesProps> = ({ receivedMessages }) => (
  <div style={{ marginTop: 30 }}>
    <h3>📩 Received Messages</h3>
    <ul style={{ maxHeight: 200, overflowY: 'auto', background: '#f9f9f9', padding: 10, borderRadius: 6, border: '1px solid #eee' }}>
      {receivedMessages.map((msg, idx) => (
        <li key={idx} style={{ marginBottom: 4,color : 'black' }}>{msg}</li>
      ))}
    </ul>
  </div>
);

export default ReceivedMessages;