import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ChatPage from './pages/ChatPage';
import LoginPage from './pages/LoginPage';
import ContactInfoPage from './pages/ContactInfoPage';
import GroupChatPage from './pages/GroupChatPage';
import SettingsPage from './pages/SettingsPage';

// 获取基础路径，处理生产环境的子路径
// 在生成应用时，这个值会被替换为实际的仓库名
const basename = import.meta.env.PROD ? '/paraflow-f55b7fa0' : '';

function App() {
  return (
    <Router basename={basename}>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/group-chat" element={<GroupChatPage />} />
          <Route path="/contact-info" element={<ContactInfoPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          {/* 路由将基于提供的 HTML 文件自动生成 */}
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;