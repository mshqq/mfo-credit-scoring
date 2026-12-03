import { Menu, Layout, type MenuProps, Collapse } from 'antd';
import { Content } from 'antd/es/layout/layout';
import Sider from 'antd/es/layout/Sider';
import { Link, Outlet, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';
import { Cog, CreditCard, FileText, LayoutDashboard, User, Wallet } from 'lucide-react';
import { useState } from 'react';

const armMenuItems: MenuProps['items'] = [
  { key: '/arm', icon: <LayoutDashboard size={18} />, label: <Link to="/arm">Обзор</Link> },
  {
    key: '/arm/applications',
    icon: <FileText size={18} />,
    label: <Link to="/arm/applications">Заявки</Link>,
  },
  {
    key: '/arm/clients',
    icon: <User size={18} />,
    label: <Link to="/arm/clients">Клиенты</Link>,
  },
  { key: '/arm/loans', icon: <Wallet size={18} />, label: <Link to="/arm/loans">Займы</Link> },
  {
    key: '/arm/payments',
    icon: <CreditCard size={18} />,
    label: <Link to="/arm/payments">Платежи</Link>,
  },
  {
    key: '/arm/settings',
    icon: <Cog size={18} />,
    label: <Link to="/arm/settings">Настройки</Link>,
  },
];

export default function ARMLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { pathname } = useLocation();
  const activeKey = pathname.split('/').slice(0, 3).join('/').replace(/\/$/, '');
  return (
    <Layout hasSider className="min-h-dvh bg-gray-50">
      <Sider
        width={260}
        theme="light"
        className="h-dvh border-r border-gray-100"
        style={{ background: '#fff', position: 'sticky', top: 0 }}
        collapsible
        collapsed={isCollapsed}
        onCollapse={collapsed => setIsCollapsed(collapsed)}
      >
        <div className="flex flex-col h-full">
          <a href="#overview" className="flex items-center gap-3 px-6 py-8">
            <img src={logo} className="w-16 h-full flex items-center justify-center"></img>
            {isCollapsed ? null : (
              <div className="flex flex-col leading-none">
                <strong className="text-2xl font-bold text-gray-900">FINO</strong>
              </div>
            )}
          </a>
          <div className="flex-1 overflow-y-auto custom-menu">
            <Menu mode="inline" selectedKeys={[activeKey]} items={armMenuItems} />
          </div>
        </div>
      </Sider>

      <Content>
        <main className="p-8 bg-pink-300/30 min-h-dvh">
          <Outlet />
        </main>
      </Content>
    </Layout>
  );
}
