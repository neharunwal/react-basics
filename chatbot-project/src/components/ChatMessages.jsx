import { useRef, useEffect } from 'react';
import { ChatMessage } from './ChatMessage';
import './ChatMessages.css';

function ChatMessages({chatMessages, setChatMessages}) {
    const chatMessagesRef = useRef(null);
    useEffect(() => {
        const containerElem = chatMessagesRef.current;
        containerElem.scrollTop = containerElem.scrollHeight;
    }, [chatMessages]);
    if(chatMessages) {
        return(
            <div className="chat-messages-container" ref={chatMessagesRef}>
                {chatMessages.map((chatMessage) => {        
                    return (
                        <ChatMessage 
                            message={chatMessage.message}
                            sender={chatMessage.sender}
                            key={chatMessage.key}
                            time={chatMessage.time}
                        />
                    );
                })}
            </div>
        );
    }
    else {
        return(
            <div className='chat-messages-container' ref={chatMessagesRef}></div>
        );
    }
  }

  export default ChatMessages;