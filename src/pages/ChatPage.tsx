import type React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface Message {
  id: string;
  text: string;
  timestamp: string;
  isOwnMessage: boolean;
  avatar: string;
}

const ChatPage: React.FC = () => {
  const navigate = useNavigate();
  const [messages] = useState<Message[]>([
    {
      id: '1',
      text: '嘿，最近怎么样？好久不见了！',
      timestamp: '10:15',
      isOwnMessage: false,
      avatar: 'https://static-dev.paraflowcontent.com/public/resource/image/ee8d6632-95c3-47a0-926a-f91cf043e0ed.jpeg'
    },
    {
      id: '2', 
      text: '我很好啊！最近在忙什么呢？',
      timestamp: '10:16',
      isOwnMessage: true,
      avatar: ''
    },
    {
      id: '3',
      text: '最近在准备一个项目，下周要交付了，有点紧张。',
      timestamp: '10:17',
      isOwnMessage: false,
      avatar: 'https://static-dev.paraflowcontent.com/public/resource/image/3d52718e-8d70-40b8-8285-046a418f66db.jpeg'
    },
    {
      id: '4',
      text: '周末有空一起吃个饭吗？',
      timestamp: '10:18',
      isOwnMessage: false,
      avatar: 'https://static-dev.paraflowcontent.com/public/resource/image/a3cf087a-113e-4599-bf1b-c206d56dd09a.jpeg'
    },
    {
      id: '5',
      text: '没问题！你的项目一定会顺利的。周末我有空，约个地方吧。',
      timestamp: '10:20',
      isOwnMessage: true,
      avatar: ''
    }
  ]);

  const [newMessage, setNewMessage] = useState('');
  const [isTyping] = useState(true);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Here you would add the message to the messages array
      setNewMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="flex justify-center w-full min-h-screen bg-[#1a1d21] font-sans text-[#f0f4f8]">
      <div className="flex flex-col w-full h-[800px] max-w-[480px] mt-8 mb-8 rounded-lg bg-[#24282f] overflow-hidden">
        {/* Header */}
        <header className="flex justify-between items-center h-[60px] px-6 bg-[#24282f] border-b border-[#3c424d]">
          <div className="flex items-center">
            <button 
              onClick={() => navigate('/')}
              className="flex justify-center items-center w-8 h-8 mr-4"
            >
              <i className="fas fa-arrow-left text-[#f0f4f8]"></i>
            </button>
            <div className="flex items-center">
              <div className="overflow-hidden w-10 h-10 mr-3 rounded-full">
                <img 
                  alt="帅气的年轻男性头像，短发，微笑" 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/6ddbee5b-743b-46af-8cb0-e1e1c62a8d15.jpeg" 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div>
                <h3 className="text-[14px] font-medium text-[#f0f4f8]">王小明</h3>
                <p className="text-[10px] text-[#a8b2bf]">在线</p>
              </div>
            </div>
          </div>
          <div className="flex justify-center items-center w-8 h-8">
            <i className="fas fa-ellipsis-vertical text-[#f0f4f8]"></i>
          </div>
        </header>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto bg-[#1a1d21] p-4">
          {/* Date Separator */}
          <div className="flex justify-center mb-4">
            <span className="px-3 py-1 bg-[#24282f] text-[#a8b2bf] text-[10px] rounded-full">
              2023年10月15日
            </span>
          </div>

          {/* Messages */}
          {messages.map((message) => (
            <div key={message.id} className={`flex mb-4 ${message.isOwnMessage ? 'justify-end' : ''}`}>
              {!message.isOwnMessage && (
                <div className="overflow-hidden shrink-0 w-8 h-8 mr-2 rounded-full">
                  <img 
                    alt="用户头像" 
                    src={message.avatar} 
                    className="w-full h-full object-cover" 
                  />
                </div>
              )}
              <div style={{ maxWidth: '70%' }}>
                <div 
                  className={`mb-1 px-3 py-2 text-[12px] ${
                    message.isOwnMessage 
                      ? 'bg-[#89b4fa] text-[#1a1d21] rounded-t-2xl rounded-bl-2xl rounded-br-none' 
                      : 'bg-[#3c424d] text-[#f0f4f8] rounded-t-2xl rounded-br-2xl rounded-bl-none'
                  }`}
                >
                  <p>{message.text}</p>
                </div>
                <span 
                  className={`text-[10px] text-[#a8b2bf] ${
                    message.isOwnMessage ? 'block text-right mr-1' : 'ml-1'
                  }`}
                >
                  {message.timestamp}
                </span>
              </div>
            </div>
          ))}

          {/* Today separator */}
          <div className="flex justify-center my-4">
            <span className="px-3 py-1 bg-[#24282f] text-[#a8b2bf] text-[10px] rounded-full">
              今天
            </span>
          </div>

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex mb-2">
              <div className="overflow-hidden shrink-0 w-8 h-8 mr-2 rounded-full">
                <img 
                  alt="用户头像" 
                  src="https://static-dev.paraflowcontent.com/public/resource/image/91436fb4-3699-4eee-ad61-c4bf83af23ed.jpeg" 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="px-3 py-1 bg-[#3c424d] rounded-full">
                <p className="text-[10px] text-[#a8b2bf]">正在输入...</p>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="flex items-center h-[70px] px-4 bg-[#24282f] border-t border-[#3c424d]">
          <button className="flex justify-center items-center w-10 h-10 mr-2">
            <i className="far fa-smile text-[20px] text-[#a8b2bf]"></i>
          </button>
          <button className="flex justify-center items-center w-10 h-10 mr-2">
            <i className="fas fa-paperclip text-[20px] text-[#a8b2bf]"></i>
          </button>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="输入消息..."
            className="flex-1 h-10 mx-2 px-4 py-2 bg-[#3c424d] text-[#f0f4f8] border-none rounded-full focus:outline-none"
          />
          <button 
            onClick={handleSendMessage}
            className="flex justify-center items-center w-10 h-10 ml-2 bg-[#89b4fa] rounded-full"
          >
            <i className="fas fa-paper-plane text-[#1a1d21]"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;