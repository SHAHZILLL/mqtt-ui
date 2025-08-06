import React from 'react';

interface MessagePublisherProps {
  message: string;
  setMessage: (msg: string) => void;
  handlePublish: () => void;
}

const MessagePublisher: React.FC<MessagePublisherProps> = ({ message, setMessage, handlePublish }) => (
  <div className="mt-6 p-6 bg-white dark:bg-neutral-900 rounded-xl shadow flex flex-col sm:flex-row items-center gap-4 w-full max-w-xl mx-auto border border-neutral-200 dark:border-neutral-800">
    <input
      type="text"
      placeholder="Type your message..."
      value={message}
      onChange={e => setMessage(e.target.value)}
      className="flex-1 px-4 py-2 rounded-md border border-neutral-300 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 transition"
      aria-label="Message"
    />
    <button
      onClick={handlePublish}
      className="px-6 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition shadow"
      aria-label="Publish message"
    >
      Publish
    </button>
  </div>
);

export default MessagePublisher;