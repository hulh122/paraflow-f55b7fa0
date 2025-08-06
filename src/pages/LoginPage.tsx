import type React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberPassword, setRememberPassword] = useState(false);

  const handleLogin = () => {
    // Here you would handle the actual login logic
    if (username.trim() && password.trim()) {
      navigate('/');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="flex justify-center w-full min-h-screen bg-[#1a1d21] font-sans text-[#f0f4f8]">
      <div className="flex flex-col justify-center items-center w-full max-w-[480px] px-8">
        {/* Logo & Title */}
        <div className="flex flex-col items-center mb-12">
          <div className="w-20 h-20 mb-4 bg-[#89b4fa] rounded-2xl flex items-center justify-center">
            <i className="fas fa-comment text-[#1a1d21] text-[40px]"></i>
          </div>
          <h1 className="text-[28px] font-bold text-[#f0f4f8] mb-2">老式QQ聊天室</h1>
          <p className="text-[14px] text-[#a8b2bf]">重温经典，简单聊</p>
        </div>

        {/* Login Form */}
        <div className="w-full max-w-[320px]">
          {/* Username Input */}
          <div className="mb-6">
            <label className="block text-[14px] text-[#a8b2bf] mb-2">用户名/手机号</label>
            <div className="relative">
              <i className="fas fa-user absolute left-4 top-1/2 transform -translate-y-1/2 text-[#a8b2bf] text-[16px]"></i>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="请输入用户名或手机号"
                className="w-full h-12 pl-12 pr-4 bg-[#24282f] border border-[#3c424d] rounded-lg text-[#f0f4f8] text-[14px] focus:outline-none focus:border-[#89b4fa] transition-colors"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="mb-4">
            <label className="block text-[14px] text-[#a8b2bf] mb-2">密码</label>
            <div className="relative">
              <i className="fas fa-lock absolute left-4 top-1/2 transform -translate-y-1/2 text-[#a8b2bf] text-[16px]"></i>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="请输入密码"
                className="w-full h-12 pl-12 pr-4 bg-[#24282f] border border-[#3c424d] rounded-lg text-[#f0f4f8] text-[14px] focus:outline-none focus:border-[#89b4fa] transition-colors"
              />
            </div>
          </div>

          {/* Remember Password */}
          <div className="flex items-center mb-8">
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={rememberPassword}
                onChange={(e) => setRememberPassword(e.target.checked)}
                className="sr-only"
              />
              <div className={`w-5 h-5 rounded border-2 mr-3 flex items-center justify-center transition-colors ${
                rememberPassword 
                  ? 'bg-[#89b4fa] border-[#89b4fa]' 
                  : 'bg-transparent border-[#3c424d]'
              }`}>
                {rememberPassword && (
                  <i className="fas fa-check text-[#1a1d21] text-[12px]"></i>
                )}
              </div>
              <span className="text-[14px] text-[#a8b2bf]">记住密码</span>
            </label>
          </div>

          {/* Login Button */}
          <button
            onClick={handleLogin}
            className="w-full h-12 bg-[#89b4fa] text-[#1a1d21] text-[16px] font-medium rounded-lg hover:bg-[#7aa2f7] transition-colors mb-6"
          >
            登录
          </button>

          {/* Register Link */}
          <div className="text-center">
            <span className="text-[14px] text-[#a8b2bf] mr-2">还没有账号？</span>
            <button className="text-[14px] text-[#89b4fa] hover:underline">
              注册账号
            </button>
          </div>

          {/* Forgot Password */}
          <div className="text-center mt-4">
            <button className="text-[14px] text-[#a8b2bf] hover:text-[#89b4fa] transition-colors">
              忘记密码？
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-[12px] text-[#a8b2bf]">
            © 2023 老式QQ聊天室 · 致敬经典
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;