import type React from 'react';
import { useNavigate } from 'react-router-dom';

const SettingsPage: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Here you would handle the actual logout logic
    navigate('/login');
  };

  const settingSections = [
    {
      title: '账户设置',
      items: [
        { icon: 'fas fa-user-circle', label: '头像设置', value: '', hasArrow: true },
        { icon: 'fas fa-edit', label: '昵称修改', value: '王小明', hasArrow: true },
        { icon: 'fas fa-id-card', label: 'QQ号码', value: '123456789', hasArrow: false },
        { icon: 'fas fa-key', label: '密码修改', value: '', hasArrow: true }
      ]
    },
    {
      title: '隐私设置',
      items: [
        { icon: 'fas fa-user-friends', label: '好友权限', value: '允许任何人', hasArrow: true },
        { icon: 'fas fa-envelope', label: '消息接收', value: '接收所有消息', hasArrow: true },
        { icon: 'fas fa-eye-slash', label: '隐身设置', value: '', hasArrow: true }
      ]
    },
    {
      title: '通知设置', 
      items: [
        { icon: 'fas fa-bell', label: '新消息通知', value: '开启', hasArrow: true },
        { icon: 'fas fa-volume-up', label: '消息声音', value: '开启', hasArrow: true },
        { icon: 'fas fa-mobile-alt', label: '震动提醒', value: '开启', hasArrow: true }
      ]
    },
    {
      title: '通用设置',
      items: [
        { icon: 'fas fa-font', label: '字体大小', value: '标准', hasArrow: true },
        { icon: 'fas fa-broom', label: '清理缓存', value: '2.3MB', hasArrow: true },
        { icon: 'fas fa-info-circle', label: '关于应用', value: 'v1.0.0', hasArrow: true }
      ]
    }
  ];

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
            <h1 className="text-[18px] font-medium text-[#f0f4f8]">设置</h1>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 bg-[#1a1d21] p-4">
          {/* Settings Sections */}
          {settingSections.map((section, sectionIndex) => (
            <div key={section.title} className={`mb-6 ${sectionIndex === settingSections.length - 1 ? 'mb-0' : ''}`}>
              <h2 className="text-[12px] text-[#a8b2bf] font-medium mb-3 px-2">{section.title.toUpperCase()}</h2>
              <div className="bg-[#24282f] rounded-lg overflow-hidden">
                {section.items.map((item, itemIndex) => (
                  <button
                    key={item.label}
                    className={`flex items-center justify-between w-full p-4 hover:bg-[#3c424d] transition-colors ${
                      itemIndex < section.items.length - 1 ? 'border-b border-[#3c424d]' : ''
                    }`}
                  >
                    <div className="flex items-center">
                      <i className={`${item.icon} text-[#a8b2bf] text-[16px] mr-3 w-4`}></i>
                      <span className="text-[14px] text-[#f0f4f8]">{item.label}</span>
                    </div>
                    <div className="flex items-center">
                      {item.value && (
                        <span className="text-[14px] text-[#a8b2bf] mr-2">{item.value}</span>
                      )}
                      {item.hasArrow && (
                        <i className="fas fa-chevron-right text-[#a8b2bf] text-[12px]"></i>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Logout Button */}
          <div className="mt-8">
            <button
              onClick={handleLogout}
              className="w-full h-12 bg-transparent border border-[#dc2626] text-[#dc2626] text-[16px] font-medium rounded-lg hover:bg-[#dc2626] hover:text-[#f0f4f8] transition-colors"
            >
              退出登录
            </button>
          </div>

          {/* App Version Footer */}
          <div className="mt-8 text-center">
            <p className="text-[12px] text-[#a8b2bf]">
              老式QQ聊天室 v1.0.0
            </p>
            <p className="text-[12px] text-[#a8b2bf] mt-1">
              © 2023 致敬经典 · 重温回忆
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;