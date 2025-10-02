import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    DashboardOutlined,
    UserOutlined,
    MessageOutlined,
    SettingOutlined,
    HeartOutlined,
    BellOutlined,
    LogoutOutlined,
    RobotOutlined,
    HomeOutlined,
} from '@ant-design/icons';
import {
    Layout as AntLayout,
    Menu,
    Avatar,
    Dropdown,
    Badge,
    Space,
} from 'antd';

const { Header, Sider, Content } = AntLayout;

const Layout: React.FC = () => {
    const [collapsed, setCollapsed] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const menuItems = [
        {
            key: '/',
            icon: <DashboardOutlined />,
            label: '대시보드',
        },
        {
            key: '/users',
            icon: <UserOutlined />,
            label: '사용자 관리',
        },
        {
            key: '/consultations',
            icon: <MessageOutlined />,
            label: '상담 관리',
        },
        {
            key: '/farms',
            icon: <HomeOutlined />,
            label: '농장 관리',
        },
        {
            key: '/robots',
            icon: <RobotOutlined />,
            label: '로봇 관리',
        },
        {
            key: '/settings',
            icon: <SettingOutlined />,
            label: '설정',
        },
    ];

    const handleMenuClick = (key: string) => {
        if (key === 'profile') {
            navigate('/profile');
        } else if (key === 'settings') {
            navigate('/settings');
        } else if (key === 'logout') {
            navigate('/');
        }
    };

    const userMenuItems = [
        {
            key: 'profile',
            label: '프로필',
            icon: <UserOutlined />,
            onClick: () => handleMenuClick('profile'),
        },
        {
            key: 'settings',
            label: '설정',
            icon: <SettingOutlined />,
            onClick: () => handleMenuClick('settings'),
        },
        {
            key: 'logout',
            label: '로그아웃',
            icon: <LogoutOutlined />,
            danger: true,
            onClick: () => handleMenuClick('logout'),
        },
    ];

    const getCurrentMenuKey = () => {
        const path = location.pathname;
        if (path.startsWith('/users')) return '/users';
        if (path.startsWith('/consultations')) return '/consultations';
        if (path.startsWith('/farms')) return '/farms';
        if (path.startsWith('/robots')) return '/robots';
        if (path.startsWith('/settings')) return '/settings';
        return '/';
    };

    return (
        <AntLayout style={{ minHeight: '100vh', background: '#e0e5ec' }}>
            <Sider trigger={null} collapsible collapsed={collapsed} style={{ 
                background: 'linear-gradient(180deg, #2d3748 0%, #1a202c 100%)',
                boxShadow: '8px 0 16px rgba(0, 0, 0, 0.1)'
            }}>
                <div 
                    className="neu-logo"
                    style={{
                        height: 40,
                        margin: 16,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 600,
                        cursor: 'pointer',
                        fontSize: '16px'
                    }}
                    onClick={() => navigate('/')}
                >
                    <HeartOutlined style={{ marginRight: collapsed ? 0 : 8, fontSize: '18px' }} />
                    {!collapsed && 'CareBot'}
                </div>
                <Menu
                    theme="dark"
                    mode="inline"
                    selectedKeys={[getCurrentMenuKey()]}
                    items={menuItems}
                    onClick={({ key }) => navigate(key)}
                />
            </Sider>
            <AntLayout>
                <Header style={{
                    padding: '0 24px',
                    background: '#e0e5ec',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
                }}>
                    <div className="neu-icon-wrapper" onClick={() => setCollapsed(!collapsed)} style={{ 
                        cursor: 'pointer',
                        width: '44px',
                        height: '44px'
                    }}>
                        {collapsed ? <MenuUnfoldOutlined style={{ fontSize: '18px', color: '#4a5568' }} /> : <MenuFoldOutlined style={{ fontSize: '18px', color: '#4a5568' }} />}
                    </div>

                    <Space size="large">
                        <div className="neu-icon-wrapper" style={{ width: '44px', height: '44px', position: 'relative' }}>
                            <Badge count={5} size="small" offset={[-8, 8]}>
                                <BellOutlined style={{ fontSize: '18px', color: '#4a5568' }} />
                            </Badge>
                        </div>
                        <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
                            <Space style={{ cursor: 'pointer' }}>
                                <Avatar icon={<UserOutlined />} className="neu-avatar" style={{ background: 'linear-gradient(145deg, #7c93f5, #667eea)' }} />
                                <span style={{ fontWeight: 500, color: '#4a5568' }}>관리자</span>
                            </Space>
                        </Dropdown>
                    </Space>
                </Header>
                <Content
                    style={{
                        margin: '24px',
                        padding: 0,
                        minHeight: 280,
                        background: 'transparent',
                    }}
                >
                    <Outlet />
                </Content>
            </AntLayout>
        </AntLayout>
    );
};

export default Layout;