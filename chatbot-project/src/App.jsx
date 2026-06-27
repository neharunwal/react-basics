import { useEffect, useState } from 'react'
import { ChatInput } from './components/ChatInput';
import  ChatMessages from './components/ChatMessages';
import { Chatbot } from 'supersimpledev';
import './App.css'
import dayjs from 'dayjs';


function App() {
  const time = dayjs().valueOf();
  console.log(JSON.parse(localStorage.getItem('messages')));
  const [chatMessages, setChatMessages] = useState(JSON.parse(localStorage.getItem('messages')) || [
      {
          message: "Hello chatbot!",
          sender: "user",
          key: crypto.randomUUID(),
          time: dayjs(time).format("h:mma")
      },
      {
          message: "Hello! How can I help you?",
          sender: "robot",
          key: crypto.randomUUID(),
          time: dayjs(time).format("h:mma")
      },
      {
          message: "Can you get me today's date?",
          sender: "user",
          key: crypto.randomUUID(),
          time: dayjs(time).format("h:mma")
      },
      {
          message: "Today is September 27",
          sender: "robot",
          key: crypto.randomUUID(),
          time: dayjs(time).format("h:mma")
      }
  ]);

  useEffect(() => {
    Chatbot.addResponses({
        'goodbye': 'Goodbye. Have a great day!',
        'give me a unique id': function() {
            return `Sure! Here is a unique ID: ${crypto.randomUUID()}`;
        }
    });
  }, []);

  useEffect(() => {
    localStorage.setItem('messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  return (
      <div className="app-container">
          <ChatMessages 
              chatMessages={chatMessages}
              setChatMessages={setChatMessages}
          />
          <ChatInput 
              chatMessages={chatMessages}
              setChatMessages={setChatMessages}
          />
      </div>
  );
}

export default App
