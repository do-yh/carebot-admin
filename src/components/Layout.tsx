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
    BarChartOutlined,
    BellOutlined,
    LogoutOutlined,
} from '@ant-design/icons';
import {
    Layout as AntLayout,
    Menu,
    Button,
    theme,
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
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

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
            key: '/analytics',
            icon: <BarChartOutlined />,
            label: '분석',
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
        if (path.startsWith('/analytics')) return '/analytics';
        if (path.startsWith('/settings')) return '/settings';
        return '/';
    };

    return (
        <AntLayout style={{ minHeight: '100vh' }}>
            <Sider trigger={null} collapsible collapsed={collapsed} theme="dark">
                <div 
                    style={{
                        height: 32,
                        margin: 16,
                        background: 'rgba(255, 255, 255, 0.3)',
                        borderRadius: 8,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        transition: 'background 0.3s'
                    }}
                    onClick={() => navigate('/')}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.4)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)'}
                >
                    <HeartOutlined style={{ marginRight: 8 }} />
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
                    padding: '0 16px',
                    background: colorBgContainer,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                }}>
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

                    <Space>
                        <Badge count={5}>
                            <BellOutlined style={{ fontSize: '20px' }} />
                        </Badge>
                        <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
                            <Space style={{ cursor: 'pointer' }}>
                                <Avatar icon={<UserOutlined />} />
                                <span>관리자</span>
                            </Space>
                        </Dropdown>
                    </Space>
                </Header>
                <Content
                    style={{
                        margin: '24px 16px',
                        padding: 24,
                        minHeight: 280,
                        background: colorBgContainer,
                        borderRadius: borderRadiusLG,
                    }}
                >
                    <Outlet />
                </Content>
            </AntLayout>
        </AntLayout>
    );
};

export default Layout;