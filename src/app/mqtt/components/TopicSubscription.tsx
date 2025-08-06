import React from 'react';

interface TopicSubscriptionProps {
  topic: string;
  setTopic: (topic: string) => void;
  handleSubscribe: () => void;
}

const TopicSubscription: React.FC<TopicSubscriptionProps> = ({ topic, setTopic, handleSubscribe }) => (
  <div className="mt-6 p-6 bg-white dark:bg-neutral-900 rounded-xl shadow flex flex-col sm:flex-row items-center gap-4 w-full max-w-xl mx-auto border border-neutral-200 dark:border-neutral-800">
    <input
      type="text"
      placeholder="Enter topic to subscribe..."
      value={topic}
      onChange={e => setTopic(e.target.value)}
      className="flex-1 px-4 py-2 rounded-md border border-neutral-300 dark:border-neutral-700 focus:outline-none focus:ring-2 focus:ring-green-500 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 transition"
      aria-label="Topic"
    />
    <button
      onClick={handleSubscribe}
      className="px-6 py-2 rounded-md bg-green-600 text-white font-semibold hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 transition shadow"
      aria-label="Subscribe to topic"
    >
      Subscribe
    </button>
  </div>
);

export default TopicSubscription;