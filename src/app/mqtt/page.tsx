'use client';

import { useEffect, useState } from 'react';
import mqtt from 'mqtt';
import StatusIndicator from './components/StatusIndicator';
import TopicSubscription from './components/TopicSubscription';
import MessagePublisher from './components/MessagePublisher';
import ReceivedMessages from './components/ReceivedMessages';

export default function MqttPage() {
  const [client, setClient] = useState<any>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [topic, setTopic] = useState('my/custom/topic');
  const [message, setMessage] = useState('');
  const [receivedMessages, setReceivedMessages] = useState<string[]>([]);

  useEffect(() => {
    const mqttClient = mqtt.connect('wss://broker.hivemq.com:8884/mqtt');

    mqttClient.on('connect', () => {
      setIsConnected(true);
      console.log('Connected to MQTT broker');
    });

    mqttClient.on('message', (topic, payload) => {
      setReceivedMessages(prev => [`${topic}: ${payload.toString()}`, ...prev]);
    });

    setClient(mqttClient);

    return () => {
      mqttClient.end();
    };
  }, []);

  const handleSubscribe = () => {
    if (client && topic) {
      client.unsubscribe('mqtt测试通道');
      client.subscribe(topic, (err: any) => {
        if (!err) {
          alert(`Subscribed to ${topic}`);
        }
      });
    }
  };

  const handlePublish = () => {
    if (client && topic && message) {
      client.publish(topic, message);
      setMessage('');
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: 'Arial' }}>
      <h1>🟢 MQTT Pub/Sub (Next.js)</h1>
      <StatusIndicator isConnected={isConnected} />
      <TopicSubscription
        topic={topic}
        setTopic={setTopic}
        handleSubscribe={handleSubscribe}
      />
      <MessagePublisher
        message={message}
        setMessage={setMessage}
        handlePublish={handlePublish}
      />
      <ReceivedMessages receivedMessages={receivedMessages} />
    </div>
  );
}
