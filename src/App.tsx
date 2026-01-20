import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';

import {
  DownOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  SmileOutlined,
  UploadOutlined,
  UserOutlined,
  VideoCameraOutlined,
} from '@ant-design/icons';

import {
  Button,
  Dropdown,
  Layout,
  Menu,
  Space,
  theme,
  type MenuProps,
} from 'antd';

const { Header, Sider, Content } = Layout;

import AppRoutes from './routes/routes';

import GoBackButton from './components/go-back-button';

const App: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const navigate = useNavigate();
  const location = useLocation();

  // const handleChangePage = (to: string) => {
  //   navigate(to);
  // };

  const handleAuth = (to: string) => {
    navigate(to);
  };

  const getSelectedKey = () => {
    switch (location.pathname) {
      case '/':
        return ['1'];
      case '/orders':
        return ['2'];
      case '/delivery':
        return ['3'];
      default:
        // return ["1"]; // всегда горит главная
        return [];
    }
  };

  const items: MenuProps['items'] = [
    {
      key: '1',
      label: <Link to="/my-profile/es324-312gfd-432gf-gfdsas">My profile</Link>,
    },
    {
      key: '2',
      label: 'Settings',
      onClick: () => navigate('/settings'),
      icon: <SmileOutlined />,
    },
    {
      key: '3',
      label: 'Login',
      onClick: () => handleAuth('/login'),
    },
  ];

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider trigger={null} collapsible collapsed={collapsed}>
        <div className="demo-logo-vertical" />
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={['1']}
          selectedKeys={getSelectedKey()}
          items={[
            {
              key: '1',
              icon: <UserOutlined />,
              label: 'Main page',
              onClick: () => navigate('/'),
            },
            {
              key: '2',
              icon: <VideoCameraOutlined />,
              label: 'Orders',
              // onClick: () => handleChangePage('/orders'),
              // label: <Link to="/orders">Заказы</Link>
              onClick: () => navigate('/orders?sort=desc'),
            },
            {
              key: '3',
              icon: <UploadOutlined />,
              label: 'Delivery',
              onClick: () => navigate('/delivery'),
            },
          ]}
        />
      </Sider>
      <Layout>
        <Header
          style={{
            width: '100%',
            display: 'flex',
            padding: 0,
            background: colorBgContainer,
            justifyContent: 'space-between',
            paddingRight: '20px',
          }}
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: '16px',
              width: 64,
              height: 64,
            }}
          />
          <Dropdown menu={{ items }}>
            <a onClick={(e) => e.preventDefault()}>
              <Space>
                Menu
                <DownOutlined />
              </Space>
            </a>
          </Dropdown>
        </Header>
        <GoBackButton />
        <Content
          style={{
            margin: '24px 16px',
            padding: 24,
            minHeight: 280,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        >
          <AppRoutes />
        </Content>
      </Layout>
    </Layout>
  );
};

export default App;
