import type React from 'react';
import { useNavigate } from 'react-router-dom';

const ContactInfoPage: React.FC = () => {
  const navigate = useNavigate();

  const contactInfo = {
    name: '王小明',
    qq: '123456789',
    status: '在线',
    avatar: 'https://static-dev.paraflowcontent.com/public/resource/image/6ddbee5b-743b-46af-8cb0-e1e1c62a8d15.jpeg',
    signature: '今天是个好天气 ☀️',
    region: '北京 · 朝阳区',
    gender: '男',
    age: '25岁'
  };

  const handleSendMessage = () => {
    navigate('/chat');
  };

  return (
    <div className="flex justify-center w-full min-h-screen bg-[#1a1d21] font-sans text-[#f0f4f8]">
      <div className="flex flex-col w-full max-w-[480px] bg-[#24282f]">
        {/* Header */}
        <header className="flex justify-between items-center h-[60px] px-6 bg-[#24282f] border-b border-[#3c424d]">
          <div className="flex items-center">
            <button 
              onClick={() => navigate('/')}
              className="flex justify-center items-center w-8 h-8 mr-4"
            >
              <i className="fas fa-arrow-left text-[#f0f4f8]"></i>
            </button>
            <h1 className="text-[18px] font-medium text-[#f0f4f8]">联系人信息</h1>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 bg-[#1a1d21]">
          {/* Profile Overview */}
          <div className="bg-[#24282f] p-6 border-b border-[#3c424d]">
            <div className="flex items-center mb-4">
              <div className="overflow-hidden w-16 h-16 mr-4 rounded-full">
                <img 
                  alt={contactInfo.name}
                  src={contactInfo.avatar}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h2 className="text-[20px] font-medium text-[#f0f4f8] mb-1">{contactInfo.name}</h2>
                <p className="text-[14px] text-[#a8b2bf] mb-2">QQ: {contactInfo.qq}</p>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#89b4fa] rounded-full mr-2"></div>
                  <span className="text-[12px] text-[#89b4fa]">{contactInfo.status}</span>
                </div>
              </div>
            </div>
            
            {/* Signature */}
            <div className="bg-[#1a1d21] p-3 rounded-lg">
              <p className="text-[14px] text-[#a8b2bf] italic">{contactInfo.signature}</p>
            </div>
          </div>

          {/* Detail Information List */}
          <div className="p-4">
            <div className="bg-[#24282f] rounded-lg overflow-hidden">
              {/* Region */}
              <div className="flex items-center justify-between p-4 border-b border-[#3c424d]">
                <div className="flex items-center">
                  <i className="fas fa-map-marker-alt text-[#a8b2bf] text-[16px] mr-3 w-4"></i>
                  <span className="text-[14px] text-[#f0f4f8]">地区</span>
                </div>
                <span className="text-[14px] text-[#a8b2bf]">{contactInfo.region}</span>
              </div>

              {/* Gender */}
              <div className="flex items-center justify-between p-4 border-b border-[#3c424d]">
                <div className="flex items-center">
                  <i className="fas fa-venus-mars text-[#a8b2bf] text-[16px] mr-3 w-4"></i>
                  <span className="text-[14px] text-[#f0f4f8]">性别</span>
                </div>
                <span className="text-[14px] text-[#a8b2bf]">{contactInfo.gender}</span>
              </div>

              {/* Age */}
              <div className="flex items-center justify-between p-4 border-b border-[#3c424d]">
                <div className="flex items-center">
                  <i className="fas fa-birthday-cake text-[#a8b2bf] text-[16px] mr-3 w-4"></i>
                  <span className="text-[14px] text-[#f0f4f8]">年龄</span>
                </div>
                <span className="text-[14px] text-[#a8b2bf]">{contactInfo.age}</span>
              </div>

              {/* More Info Button */}
              <button className="flex items-center justify-between w-full p-4 hover:bg-[#3c424d] transition-colors">
                <div className="flex items-center">
                  <i className="fas fa-info-circle text-[#a8b2bf] text-[16px] mr-3 w-4"></i>
                  <span className="text-[14px] text-[#f0f4f8]">更多资料</span>
                </div>
                <i className="fas fa-chevron-right text-[#a8b2bf] text-[12px]"></i>
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="p-4">
            <button 
              onClick={handleSendMessage}
              className="w-full h-12 bg-[#89b4fa] text-[#1a1d21] text-[16px] font-medium rounded-lg hover:bg-[#7aa2f7] transition-colors mb-3"
            >
              发送消息
            </button>
            
            <button className="w-full h-12 bg-transparent border border-[#dc2626] text-[#dc2626] text-[16px] font-medium rounded-lg hover:bg-[#dc2626] hover:text-[#f0f4f8] transition-colors">
              删除好友
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfoPage;