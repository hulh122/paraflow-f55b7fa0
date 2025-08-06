import { Link } from 'react-router-dom';
import { useState } from 'react';

function Home() {
  const [activeTab, setActiveTab] = useState<'recent' | 'contacts' | 'groups'>('recent');

  const renderRecentChats = () => (
    <>
      <Link to="/chat" className="block">
        <div className="flex items-center p-3 mb-2 bg-[#24282f] rounded-lg hover:bg-[#3c424d] transition-colors">
          <div className="overflow-hidden w-12 h-12 mr-3 rounded-full">
            <img 
              alt="王小明"
              src="https://static-dev.paraflowcontent.com/public/resource/image/6ddbee5b-743b-46af-8cb0-e1e1c62a8d15.jpeg"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-[14px] font-medium text-[#f0f4f8]">王小明</h3>
              <span className="text-[10px] text-[#a8b2bf]">10:20</span>
            </div>
            <p className="text-[12px] text-[#a8b2bf] truncate">没问题！你的项目一定会顺利的。周末我有空，约个地方吧。</p>
          </div>
          <div className="flex items-center ml-2">
            <div className="w-2 h-2 bg-[#89b4fa] rounded-full"></div>
          </div>
        </div>
      </Link>

      <div className="flex items-center p-3 mb-2 bg-[#24282f] rounded-lg">
        <div className="overflow-hidden w-12 h-12 mr-3 rounded-full">
          <img 
            alt="李小红"
            src="https://static-dev.paraflowcontent.com/public/resource/image/ee8d6632-95c3-47a0-926a-f91cf043e0ed.jpeg"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-center mb-1">
            <h3 className="text-[14px] font-medium text-[#f0f4f8]">李小红</h3>
            <span className="text-[10px] text-[#a8b2bf]">昨天</span>
          </div>
          <p className="text-[12px] text-[#a8b2bf] truncate">好的，明天见！</p>
        </div>
      </div>

      <Link to="/group-chat" className="block">
        <div className="flex items-center p-3 mb-2 bg-[#24282f] rounded-lg hover:bg-[#3c424d] transition-colors">
          <div className="overflow-hidden w-12 h-12 mr-3 rounded-lg bg-[#3c424d] flex items-center justify-center">
            <i className="fas fa-users text-[#a8b2bf] text-[20px]"></i>
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-[14px] font-medium text-[#f0f4f8]">项目讨论群</h3>
              <span className="text-[10px] text-[#a8b2bf]">周三</span>
            </div>
            <p className="text-[12px] text-[#a8b2bf] truncate">张三: 今天的会议改到下午3点</p>
          </div>
          <div className="flex items-center ml-2">
            <span className="px-2 py-1 bg-[#89b4fa] text-[#1a1d21] text-[10px] rounded-full">3</span>
          </div>
        </div>
      </Link>
    </>
  );

  const renderContacts = () => (
    <>
      <Link to="/contact-info" className="block">
        <div className="flex items-center p-3 mb-2 bg-[#24282f] rounded-lg hover:bg-[#3c424d] transition-colors">
          <div className="overflow-hidden w-12 h-12 mr-3 rounded-full">
            <img 
              alt="王小明"
              src="https://static-dev.paraflowcontent.com/public/resource/image/6ddbee5b-743b-46af-8cb0-e1e1c62a8d15.jpeg"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-center">
              <h3 className="text-[14px] font-medium text-[#f0f4f8]">王小明</h3>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-[#89b4fa] rounded-full mr-2"></div>
                <span className="text-[10px] text-[#89b4fa]">在线</span>
              </div>
            </div>
            <p className="text-[12px] text-[#a8b2bf]">今天是个好天气 ☀️</p>
          </div>
        </div>
      </Link>

      <div className="flex items-center p-3 mb-2 bg-[#24282f] rounded-lg">
        <div className="overflow-hidden w-12 h-12 mr-3 rounded-full">
          <img 
            alt="李小红"
            src="https://static-dev.paraflowcontent.com/public/resource/image/ee8d6632-95c3-47a0-926a-f91cf043e0ed.jpeg"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-center">
            <h3 className="text-[14px] font-medium text-[#f0f4f8]">李小红</h3>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-[#6b7280] rounded-full mr-2"></div>
              <span className="text-[10px] text-[#6b7280]">离线</span>
            </div>
          </div>
          <p className="text-[12px] text-[#a8b2bf]">忙碌中，稍后回复</p>
        </div>
      </div>

      <div className="flex items-center p-3 mb-2 bg-[#24282f] rounded-lg">
        <div className="overflow-hidden w-12 h-12 mr-3 rounded-full">
          <img 
            alt="张三"
            src="https://static-dev.paraflowcontent.com/public/resource/image/3d52718e-8d70-40b8-8285-046a418f66db.jpeg"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-center">
            <h3 className="text-[14px] font-medium text-[#f0f4f8]">张三</h3>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-[#f59e0b] rounded-full mr-2"></div>
              <span className="text-[10px] text-[#f59e0b]">忙碌</span>
            </div>
          </div>
          <p className="text-[12px] text-[#a8b2bf]">工作中...</p>
        </div>
      </div>
    </>
  );

  const renderGroups = () => (
    <>
      <Link to="/group-chat" className="block">
        <div className="flex items-center p-3 mb-2 bg-[#24282f] rounded-lg hover:bg-[#3c424d] transition-colors">
          <div className="overflow-hidden w-12 h-12 mr-3 rounded-lg bg-[#3c424d] flex items-center justify-center">
            <i className="fas fa-users text-[#a8b2bf] text-[20px]"></i>
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-[14px] font-medium text-[#f0f4f8]">项目讨论群</h3>
              <span className="text-[10px] text-[#a8b2bf]">5人</span>
            </div>
            <p className="text-[12px] text-[#a8b2bf] truncate">张三、李小红、王五等</p>
          </div>
          <div className="flex items-center ml-2">
            <span className="px-2 py-1 bg-[#89b4fa] text-[#1a1d21] text-[10px] rounded-full">3</span>
          </div>
        </div>
      </Link>

      <div className="flex items-center p-3 mb-2 bg-[#24282f] rounded-lg">
        <div className="overflow-hidden w-12 h-12 mr-3 rounded-lg bg-[#3c424d] flex items-center justify-center">
          <i className="fas fa-users text-[#a8b2bf] text-[20px]"></i>
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-center mb-1">
            <h3 className="text-[14px] font-medium text-[#f0f4f8]">同学群</h3>
            <span className="text-[10px] text-[#a8b2bf]">15人</span>
          </div>
          <p className="text-[12px] text-[#a8b2bf] truncate">小明、小红、小刚等</p>
        </div>
      </div>

      <div className="flex items-center p-3 mb-2 bg-[#24282f] rounded-lg">
        <div className="overflow-hidden w-12 h-12 mr-3 rounded-lg bg-[#3c424d] flex items-center justify-center">
          <i className="fas fa-users text-[#a8b2bf] text-[20px]"></i>
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-center mb-1">
            <h3 className="text-[14px] font-medium text-[#f0f4f8]">技术交流群</h3>
            <span className="text-[10px] text-[#a8b2bf]">28人</span>
          </div>
          <p className="text-[12px] text-[#a8b2bf] truncate">程序员、设计师、产品经理等</p>
        </div>
      </div>
    </>
  );

  return (
    <div className="flex justify-center w-full min-h-screen bg-[#1a1d21] font-sans text-[#f0f4f8]">
      <div className="flex flex-col w-full h-screen max-w-[480px] bg-[#24282f]">
        {/* Header */}
        <header className="flex justify-between items-center h-[60px] px-6 bg-[#24282f] border-b border-[#3c424d]">
          <div className="flex items-center">
            <h1 className="text-[18px] font-medium text-[#f0f4f8]">老式QQ聊天室</h1>
          </div>
          <div className="flex items-center">
            <span className="text-[12px] text-[#89b4fa] mr-2">在线</span>
            <div className="w-3 h-3 bg-[#89b4fa] rounded-full"></div>
          </div>
        </header>

        {/* Tab Navigation */}
        <div className="flex bg-[#24282f] border-b border-[#3c424d]">
          <button 
            onClick={() => setActiveTab('recent')}
            className={`flex-1 py-3 text-[14px] ${
              activeTab === 'recent' 
                ? 'text-[#89b4fa] border-b-2 border-[#89b4fa]' 
                : 'text-[#a8b2bf]'
            }`}
          >
            最近聊天
          </button>
          <button 
            onClick={() => setActiveTab('contacts')}
            className={`flex-1 py-3 text-[14px] ${
              activeTab === 'contacts' 
                ? 'text-[#89b4fa] border-b-2 border-[#89b4fa]' 
                : 'text-[#a8b2bf]'
            }`}
          >
            联系人
          </button>
          <button 
            onClick={() => setActiveTab('groups')}
            className={`flex-1 py-3 text-[14px] ${
              activeTab === 'groups' 
                ? 'text-[#89b4fa] border-b-2 border-[#89b4fa]' 
                : 'text-[#a8b2bf]'
            }`}
          >
            群组
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto bg-[#1a1d21] p-4">
          {activeTab === 'recent' && renderRecentChats()}
          {activeTab === 'contacts' && renderContacts()}
          {activeTab === 'groups' && renderGroups()}
        </div>

        {/* Bottom Navigation */}
        <div className="flex bg-[#24282f] border-t border-[#3c424d]">
          <button className="flex-1 flex flex-col items-center py-2">
            <i className="fas fa-comment text-[#89b4fa] text-[18px] mb-1"></i>
            <span className="text-[10px] text-[#89b4fa]">消息</span>
          </button>
          <button className="flex-1 flex flex-col items-center py-2">
            <i className="fas fa-users text-[#a8b2bf] text-[18px] mb-1"></i>
            <span className="text-[10px] text-[#a8b2bf]">联系人</span>
          </button>
          <button className="flex-1 flex flex-col items-center py-2">
            <i className="fas fa-globe text-[#a8b2bf] text-[18px] mb-1"></i>
            <span className="text-[10px] text-[#a8b2bf]">动态</span>
          </button>
          <Link to="/settings" className="flex-1 flex flex-col items-center py-2">
            <i className="fas fa-user text-[#a8b2bf] text-[18px] mb-1"></i>
            <span className="text-[10px] text-[#a8b2bf]">我的</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;