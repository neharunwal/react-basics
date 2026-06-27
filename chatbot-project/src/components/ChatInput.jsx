import { useState } from 'react';
import { Chatbot } from 'supersimpledev';
import  './ChatInput.css';
import dayjs from 'dayjs';

export function ChatInput({chatMessages, setChatMessages}) {
    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
  
    function saveInputText() {
        setInputText(event.target.value);
    }
    function sendMessage() {
        if (inputText === '') {
            return;
        }
        console.log(inputText);
        const time = dayjs().valueOf();
        const newMsg= [
            ...(chatMessages || []),
            {
                message:inputText,
                sender: "user",
                key: crypto.randomUUID(),
                time: dayjs(time).format("h:mma")
            }
        ];
        
        setChatMessages(newMsg);
        const response = Chatbot.getResponse(inputText);
        setChatMessages([
            ...newMsg,
            {
                message:response,
                sender:"robot",
                key: crypto.randomUUID(),
                time: dayjs(time).format("h:mma")
            }
        ]);
        setInputText('');
    }
  
    async function sendDelayedMessage() {
        if (isLoading || inputText === '') {
            return;
        }
        const time = dayjs().valueOf();
        console.log(inputText);
        const newMsg= [
            ...(chatMessages || []),
            {
                message:inputText,
                sender: "user",
                key: crypto.randomUUID(),
                time: dayjs(time).format("h:mma")
            },
            {
                message:'Loading ...',
                sender: "robot",
                key: crypto.randomUUID(),
                time: dayjs(time).format("h:mma")
            }
        ];
        setChatMessages(newMsg);
        setIsLoading(true);
        const response = await Chatbot.getResponseAsync(inputText);
        const currTime = dayjs().valueOf();
        setChatMessages(prev => prev.slice(0, -1));
        setChatMessages(prev => [
            ...prev,
            {
                message:response,
                sender:"robot",
                key: crypto.randomUUID(),
                time: dayjs(currTime).format("h:mma")
            }
        ]);
        setIsLoading(false);
        setInputText('');
    }
  
    function clearInput() {
        setInputText('');
    }
  
    function enterKey(){
        if (event.key === 'Enter') {
            sendMessage();
        }
        if (event.key === 'Escape') {
            clearInput();
        }
  
    }
    function clearMessages() {
        localStorage.setItem('messages',null);
        setChatMessages(null);
        
    }
    return(
        <div className="chat-input-container">
            <input placeholder="Enter your message here" 
                size="30"
                onChange={saveInputText}
                onKeyDown={enterKey}
                value={inputText}
                className='text-input'
            />
            <button
                onClick={sendMessage}
                className='send-button'
            >Send</button>
            <button
                onClick={sendDelayedMessage}
                className='send-button'
            >Send Delayed</button>
            <button
                onClick={clearMessages}
                className='clear-button'
            >Clear</button>
        </div>
    );
  }