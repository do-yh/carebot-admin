import React, { useState } from 'react';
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
    Layout,
    Menu,
    Button,
    theme,
    Avatar,
    Dropdown,
    Badge,
    Space,
    Card,
    Row,
    Col,
    Statistic,
    Table,
    Tag,
    Progress,
    List,
    Typography
} from 'antd';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;

// 타입 정의
interface User {
    id: string;
    name: string;
    email: string;
    status: 'active' | 'inactive';
    lastLogin: string;
    consultations: number;
}

interface Consultation {
    id: string;
    patientName: string;
    topic: string;
    status: 'pending' | 'completed' | 'in-progress';
    date: string;
    duration: string;
}

interface ChartData {
    name: string;
    consultations: number;
    users: number;
}

const App: React.FC = () => {
    const [collapsed, setCollapsed] = useState(false);
    const [selectedMenu, setSelectedMenu] = useState('dashboard');
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

    // 샘플 데이터
    const chartData: ChartData[] = [
        { name: '월', consultations: 120, users: 89 },
        { name: '화', consultations: 95, users: 76 },
        { name: '수', consultations: 145, users: 102 },
        { name: '목', consultations: 110, users: 85 },
        { name: '금', consultations: 160, users: 115 },
        { name: '토', consultations: 85, users: 65 },
        { name: '일', consultations: 70, users: 45 },
    ];

    const users: User[] = [
        { id: '1', name: '김민수', email: 'kim@example.com', status: 'active', lastLogin: '2024-01-15', consultations: 25 },
        { id: '2', name: '이영희', email: 'lee@example.com', status: 'active', lastLogin: '2024-01-14', consultations: 18 },
        { id: '3', name: '박철수', email: 'park@example.com', status: 'inactive', lastLogin: '2024-01-10', consultations: 12 },
    ];

    const consultations: Consultation[] = [
        { id: '1', patientName: '홍길동', topic: '건강 상담', status: 'pending', date: '2024-01-15', duration: '30분' },
        { id: '2', patientName: '김영희', topic: '약물 상담', status: 'completed', date: '2024-01-14', duration: '25분' },
        { id: '3', patientName: '이철수', topic: '증상 상담', status: 'in-progress', date: '2024-01-15', duration: '40분' },
    ];

    const userColumns = [
        { title: '이름', dataIndex: 'name', key: 'name' },
        { title: '이메일', dataIndex: 'email', key: 'email' },
        {
            title: '상태',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => (
                <Tag color={status === 'active' ? 'green' : 'red'}>
                    {status === 'active' ? '활성' : '비활성'}
                </Tag>
            ),
        },
        { title: '마지막 로그인', dataIndex: 'lastLogin', key: 'lastLogin' },
        { title: '상담 횟수', dataIndex: 'consultations', key: 'consultations' },
    ];

    const consultationColumns = [
        { title: '환자명', dataIndex: 'patientName', key: 'patientName' },
        { title: '상담 주제', dataIndex: 'topic', key: 'topic' },
        {
            title: '상태',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => {
                let color = 'default';
                let text = status;
                switch (status) {
                    case 'pending':
                        color = 'orange';
                        text = '대기 중';
                        break;
                    case 'completed':
                        color = 'green';
                        text = '완료';
                        break;
                    case 'in-progress':
                        color = 'blue';
                        text = '진행 중';
                        break;
                }
                return <Tag color={color}>{text}</Tag>;
            },
        },
        { title: '날짜', dataIndex: 'date', key: 'date' },
        { title: '소요 시간', dataIndex: 'duration', key: 'duration' },
    ];

    const menuItems = [
        {
            key: 'dashboard',
            icon: <DashboardOutlined />,
            label: '대시보드',
        },
        {
            key: 'users',
            icon: <UserOutlined />,
            label: '사용자 관리',
        },
        {
            key: 'consultations',
            icon: <MessageOutlined />,
            label: '상담 관리',
        },
        {
            key: 'analytics',
            icon: <BarChartOutlined />,
            label: '분석',
        },
        {
            key: 'settings',
            icon: <SettingOutlined />,
            label: '설정',
        },
    ];

    const userMenuItems = [
        {
            key: 'profile',
            label: '프로필',
            icon: <UserOutlined />,
        },
        {
            key: 'settings',
            label: '설정',
            icon: <SettingOutlined />,
        },
        {
            key: 'logout',
            label: '로그아웃',
            icon: <LogoutOutlined />,
            danger: true,
        },
    ];

    const renderDashboard = () => (
        <div>
            <Title level={2}>대시보드</Title>

            {/* 통계 카드 */}
            <Row gutter={16} style={{ marginBottom: 24 }}>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="총 사용자"
                            value={1234}
                            prefix={<UserOutlined />}
                            valueStyle={{ color: '#3f8600' }}
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="오늘 상담"
                            value={28}
                            prefix={<MessageOutlined />}
                            valueStyle={{ color: '#1890ff' }}
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="완료된 상담"
                            value={156}
                            prefix={<HeartOutlined />}
                            valueStyle={{ color: '#cf1322' }}
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="만족도"
                            value={93.5}
                            precision={1}
                            suffix="%"
                            valueStyle={{ color: '#722ed1' }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* 차트 */}
            <Row gutter={16}>
                <Col span={12}>
                    <Card title="주간 상담 현황">
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Line type="monotone" dataKey="consultations" stroke="#1890ff" strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </Card>
                </Col>
                <Col span={12}>
                    <Card title="사용자 활동">
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Area type="monotone" dataKey="users" stroke="#52c41a" fill="#52c41a" fillOpacity={0.3} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </Card>
                </Col>
            </Row>

            {/* 최근 활동 */}
            <Row gutter={16} style={{ marginTop: 24 }}>
                <Col span={12}>
                    <Card title="최근 상담">
                        <List
                            dataSource={consultations.slice(0, 3)}
                            renderItem={item => (
                                <List.Item>
                                    <List.Item.Meta
                                        title={`${item.patientName} - ${item.topic}`}
                                        description={`${item.date} | ${item.duration}`}
                                    />
                                    <Tag color={item.status === 'completed' ? 'green' : item.status === 'in-progress' ? 'blue' : 'orange'}>
                                        {item.status === 'completed' ? '완료' : item.status === 'in-progress' ? '진행 중' : '대기 중'}
                                    </Tag>
                                </List.Item>
                            )}
                        />
                    </Card>
                </Col>
                <Col span={12}>
                    <Card title="시스템 상태">
                        <Space direction="vertical" style={{ width: '100%' }}>
                            <div>
                                <Text>서버 상태</Text>
                                <Progress percent={95} status="active" strokeColor="#52c41a" />
                            </div>
                            <div>
                                <Text>메모리 사용량</Text>
                                <Progress percent={68} strokeColor="#1890ff" />
                            </div>
                            <div>
                                <Text>응답 시간</Text>
                                <Progress percent={85} strokeColor="#722ed1" />
                            </div>
                        </Space>
                    </Card>
                </Col>
            </Row>
        </div>
    );

    const renderUsers = () => (
        <div>
            <Title level={2}>사용자 관리</Title>
            <Card>
                <Table
                    dataSource={users}
                    columns={userColumns}
                    rowKey="id"
                    pagination={{ pageSize: 10 }}
                />
            </Card>
        </div>
    );

    const renderConsultations = () => (
        <div>
            <Title level={2}>상담 관리</Title>
            <Card>
                <Table
                    dataSource={consultations}
                    columns={consultationColumns}
                    rowKey="id"
                    pagination={{ pageSize: 10 }}
                />
            </Card>
        </div>
    );

    const renderAnalytics = () => (
        <div>
            <Title level={2}>분석</Title>
            <Row gutter={16}>
                <Col span={24}>
                    <Card title="상담 트렌드 분석">
                        <ResponsiveContainer width="100%" height={400}>
                            <LineChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Line type="monotone" dataKey="consultations" stroke="#1890ff" strokeWidth={3} />
                                <Line type="monotone" dataKey="users" stroke="#52c41a" strokeWidth={3} />
                            </LineChart>
                        </ResponsiveContainer>
                    </Card>
                </Col>
            </Row>
        </div>
    );

    const renderSettings = () => (
        <div>
            <Title level={2}>설정</Title>
            <Card title="시스템 설정">
                <p>시스템 설정 페이지입니다.</p>
            </Card>
        </div>
    );

    const renderContent = () => {
        switch (selectedMenu) {
            case 'dashboard':
                return renderDashboard();
            case 'users':
                return renderUsers();
            case 'consultations':
                return renderConsultations();
            case 'analytics':
                return renderAnalytics();
            case 'settings':
                return renderSettings();
            default:
                return renderDashboard();
        }
    };

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sider trigger={null} collapsible collapsed={collapsed} theme="dark">
                <div style={{
                    height: 32,
                    margin: 16,
                    background: 'rgba(255, 255, 255, 0.3)',
                    borderRadius: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 'bold'
                }}>
                    <HeartOutlined style={{ marginRight: 8 }} />
                    {!collapsed && 'CareBot'}
                </div>
                <Menu
                    theme="dark"
                    mode="inline"
                    selectedKeys={[selectedMenu]}
                    items={menuItems}
                    onClick={({ key }) => setSelectedMenu(key)}
                />
            </Sider>
            <Layout>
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
                    {renderContent()}
                </Content>
            </Layout>
        </Layout>
    );
};

export default App;