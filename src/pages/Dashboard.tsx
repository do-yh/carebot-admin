import React, { useEffect } from 'react';
import {
    Row,
    Col,
    Statistic,
    Typography,
    Space,
    List
} from 'antd';
import {
    MessageOutlined,
    RobotOutlined,
    HomeOutlined,
    ThunderboltOutlined,
    WarningOutlined,
    CheckCircleOutlined,
    ClockCircleOutlined,
    FireOutlined
} from '@ant-design/icons';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const { Title, Text } = Typography;

const Dashboard: React.FC = () => {

    // 문의 데이터
    const inquiryStats = {
        total: 1247,
        today: 28,
        unread: 15,
        newInquiries: 8,
        resolved: 1232,
        avgResponseTime: '2.3시간'
    };

    const inquiryData = [
        { name: '월', inquiries: 45, resolved: 42 },
        { name: '화', inquiries: 52, resolved: 48 },
        { name: '수', inquiries: 38, resolved: 35 },
        { name: '목', inquiries: 61, resolved: 58 },
        { name: '금', inquiries: 43, resolved: 40 },
        { name: '토', inquiries: 29, resolved: 26 },
        { name: '일', inquiries: 33, resolved: 31 },
    ];

    // 로봇 현황 데이터
    const robotStats = {
        totalRobots: 156,
        normalRobots: 142,
        abnormalRobots: 14,
        newRobots7Days: 8,
        operationRate7Days: 94.2
    };

    const robotStatusData = [
        { name: '정상', value: 142, color: '#52c41a' },
        { name: '오프라인', value: 14, color: '#ff7875' },
        { name: '점검 필요', value: 8, color: '#faad14' },
        { name: '배터리 부족', value: 12, color: '#ff9c6e' }
    ];

    // 농장 현황 데이터
    const farmStats = {
        totalFarms: 89,
        recentFarms7Days: 12,
        alerts: 6,
        avgTemperature: 24.5,
        avgHumidity: 62,
        avgAmmonia: 8.2
    };

    const farmEnvironmentData = [
        { name: '1구역', temperature: 23.5, humidity: 65, ammonia: 8.1 },
        { name: '2구역', temperature: 24.2, humidity: 62, ammonia: 7.8 },
        { name: '3구역', temperature: 25.1, humidity: 58, ammonia: 9.2 },
        { name: '4구역', temperature: 23.8, humidity: 67, ammonia: 8.5 },
        { name: '5구역', temperature: 24.7, humidity: 61, ammonia: 7.9 },
    ];

    const recentAlerts = [
        { id: 1, farm: 'A동 3구역', type: 'temperature', message: '온도 임계치 초과 (27.5°C)', severity: 'warning', time: '10분 전' },
        { id: 2, farm: 'B동 1구역', type: 'ammonia', message: '암모니아 농도 높음 (12.3ppm)', severity: 'error', time: '25분 전' },
        { id: 3, farm: 'C동 2구역', type: 'system', message: '환기 시스템 점검 필요', severity: 'info', time: '1시간 전' }
    ];

    useEffect(() => {
        // 데이터 로딩 로직
    }, []);

    const getSeverityColor = (severity: string) => {
        switch (severity) {
            case 'error': return '#ff4d4f';
            case 'warning': return '#faad14';
            case 'info': return '#1890ff';
            default: return '#52c41a';
        }
    };

    const getSeverityIcon = (severity: string) => {
        switch (severity) {
            case 'error': return <WarningOutlined />;
            case 'warning': return <FireOutlined />;
            case 'info': return <ClockCircleOutlined />;
            default: return <CheckCircleOutlined />;
        }
    };

    return (
        <div style={{ padding: '0' }}>
            <div style={{ marginBottom: '32px' }}>
                <Title level={1} style={{ margin: 0, color: '#4a5568', fontSize: '32px', fontWeight: 600 }}>
                    농장 관리 대시보드
                </Title>
                <Text type="secondary" style={{ fontSize: '16px' }}>실시간 농장 모니터링 및 관리</Text>
            </div>

            {/* 문의 현황 */}
            <div style={{ marginBottom: '32px' }}>
                <Title level={3} style={{ color: '#4a5568', marginBottom: '16px' }}>
                    <MessageOutlined style={{ marginRight: '8px' }} />
                    문의 현황
                </Title>
                <Row gutter={[24, 24]}>
                    <Col xs={24} sm={12} lg={6}>
                        <div className="neu-stat-card">
                            <Statistic
                                title="전체 문의"
                                value={inquiryStats.total}
                                prefix={<MessageOutlined style={{ color: '#667eea' }} />}
                                valueStyle={{ color: '#4a5568', fontSize: '24px', fontWeight: 600 }}
                            />
                        </div>
                    </Col>
                    <Col xs={24} sm={12} lg={6}>
                        <div className="neu-stat-card">
                            <Statistic
                                title="읽지않은 문의"
                                value={inquiryStats.unread}
                                prefix={<WarningOutlined style={{ color: '#ff4d4f' }} />}
                                valueStyle={{ color: '#4a5568', fontSize: '24px', fontWeight: 600 }}
                            />
                        </div>
                    </Col>
                    <Col xs={24} sm={12} lg={6}>
                        <div className="neu-stat-card">
                            <Statistic
                                title="신규문의"
                                value={inquiryStats.newInquiries}
                                prefix={<ClockCircleOutlined style={{ color: '#48bb78' }} />}
                                valueStyle={{ color: '#4a5568', fontSize: '24px', fontWeight: 600 }}
                            />
                        </div>
                    </Col>
                    <Col xs={24} sm={12} lg={6}>
                        <div className="neu-stat-card">
                            <Statistic
                                title="평균 응답시간"
                                value={inquiryStats.avgResponseTime}
                                prefix={<ThunderboltOutlined style={{ color: '#ed8936' }} />}
                                valueStyle={{ color: '#4a5568', fontSize: '24px', fontWeight: 600 }}
                            />
                        </div>
                    </Col>
                </Row>
                <Row gutter={[24, 24]} style={{ marginTop: '24px' }}>
                    <Col span={24}>
                        <div className="neu-card">
                            <Title level={4} style={{ marginBottom: '20px' }}>주간 문의 처리 현황</Title>
                            <ResponsiveContainer width="100%" height={280}>
                                <BarChart data={inquiryData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#d0d7de" />
                                    <XAxis dataKey="name" stroke="#718096" />
                                    <YAxis stroke="#718096" />
                                    <Tooltip contentStyle={{ 
                                        backgroundColor: '#e0e5ec', 
                                        border: 'none',
                                        borderRadius: '12px',
                                        boxShadow: '6px 6px 12px #a3b1c6, -6px -6px 12px #ffffff'
                                    }} />
                                    <Bar dataKey="inquiries" fill="#667eea" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="resolved" fill="#48bb78" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Col>
                </Row>
            </div>

            {/* 로봇 현황 요약 */}
            <div style={{ marginBottom: '32px' }}>
                <Title level={3} style={{ color: '#4a5568', marginBottom: '16px' }}>
                    <RobotOutlined style={{ marginRight: '8px' }} />
                    로봇 현황 요약
                </Title>
                <Row gutter={[24, 24]}>
                    <Col xs={24} sm={12} lg={6}>
                        <div className="neu-stat-card">
                            <Statistic
                                title="총 로봇수"
                                value={robotStats.totalRobots}
                                suffix="대"
                                prefix={<RobotOutlined style={{ color: '#667eea' }} />}
                                valueStyle={{ color: '#4a5568', fontSize: '24px', fontWeight: 600 }}
                            />
                        </div>
                    </Col>
                    <Col xs={24} sm={12} lg={6}>
                        <div className="neu-stat-card">
                            <Statistic
                                title="정상/비정상 로봇수"
                                value={`${robotStats.normalRobots}/${robotStats.abnormalRobots}`}
                                suffix="대"
                                prefix={<CheckCircleOutlined style={{ color: '#48bb78' }} />}
                                valueStyle={{ color: '#4a5568', fontSize: '24px', fontWeight: 600 }}
                            />
                        </div>
                    </Col>
                    <Col xs={24} sm={12} lg={6}>
                        <div className="neu-stat-card">
                            <Statistic
                                title="최근 7일 신규 로봇수"
                                value={robotStats.newRobots7Days}
                                suffix="대"
                                prefix={<FireOutlined style={{ color: '#ed8936' }} />}
                                valueStyle={{ color: '#4a5568', fontSize: '24px', fontWeight: 600 }}
                            />
                        </div>
                    </Col>
                    <Col xs={24} sm={12} lg={6}>
                        <div className="neu-stat-card">
                            <Statistic
                                title="최근 7일 가동률"
                                value={robotStats.operationRate7Days}
                                suffix="%"
                                prefix={<CheckCircleOutlined style={{ color: '#9f7aea' }} />}
                                valueStyle={{ color: '#4a5568', fontSize: '24px', fontWeight: 600 }}
                            />
                        </div>
                    </Col>
                </Row>
                <Row gutter={[24, 24]} style={{ marginTop: '24px' }}>
                    <Col span={24}>
                        <div className="neu-card">
                            <Title level={4} style={{ marginBottom: '20px' }}>로봇 상태 분포</Title>
                            <ResponsiveContainer width="100%" height={280}>
                                <PieChart>
                                    <Pie
                                        data={robotStatusData}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                        outerRadius={80}
                                        fill="#8884d8"
                                        dataKey="value"
                                    >
                                        {robotStatusData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ 
                                        backgroundColor: '#e0e5ec', 
                                        border: 'none',
                                        borderRadius: '12px',
                                        boxShadow: '6px 6px 12px #a3b1c6, -6px -6px 12px #ffffff'
                                    }} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </Col>
                </Row>
            </div>

            {/* 농장 현황 요약 */}
            <div style={{ marginBottom: '32px' }}>
                <Title level={3} style={{ color: '#4a5568', marginBottom: '16px' }}>
                    <HomeOutlined style={{ marginRight: '8px' }} />
                    농장 현황 요약
                </Title>
                <Row gutter={[24, 24]}>
                    <Col xs={24} sm={12}>
                        <div className="neu-stat-card">
                            <Statistic
                                title="총농장수"
                                value={farmStats.totalFarms}
                                suffix="개"
                                prefix={<HomeOutlined style={{ color: '#667eea' }} />}
                                valueStyle={{ color: '#4a5568', fontSize: '28px', fontWeight: 600 }}
                            />
                        </div>
                    </Col>
                    <Col xs={24} sm={12}>
                        <div className="neu-stat-card">
                            <Statistic
                                title="최근 7일 농장 수"
                                value={farmStats.recentFarms7Days}
                                suffix="개"
                                prefix={<FireOutlined style={{ color: '#48bb78' }} />}
                                valueStyle={{ color: '#4a5568', fontSize: '28px', fontWeight: 600 }}
                            />
                        </div>
                    </Col>
                </Row>
                <Row gutter={[24, 24]} style={{ marginTop: '24px' }}>
                    <Col xs={24} lg={16}>
                        <div className="neu-card">
                            <Title level={4} style={{ marginBottom: '20px' }}>구역별 환경 현황</Title>
                            <ResponsiveContainer width="100%" height={280}>
                                <LineChart data={farmEnvironmentData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#d0d7de" />
                                    <XAxis dataKey="name" stroke="#718096" />
                                    <YAxis stroke="#718096" />
                                    <Tooltip contentStyle={{ 
                                        backgroundColor: '#e0e5ec', 
                                        border: 'none',
                                        borderRadius: '12px',
                                        boxShadow: '6px 6px 12px #a3b1c6, -6px -6px 12px #ffffff'
                                    }} />
                                    <Line type="monotone" dataKey="temperature" stroke="#ff7875" strokeWidth={3} name="온도(°C)" />
                                    <Line type="monotone" dataKey="humidity" stroke="#1890ff" strokeWidth={3} name="습도(%)" />
                                    <Line type="monotone" dataKey="ammonia" stroke="#52c41a" strokeWidth={3} name="암모니아(ppm)" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </Col>
                    <Col xs={24} lg={8}>
                        <div className="neu-card" style={{ height: '328px' }}>
                            <Title level={4} style={{ marginBottom: '20px' }}>실시간 알림</Title>
                            <List
                                dataSource={recentAlerts}
                                renderItem={item => (
                                    <List.Item style={{ padding: '12px 0', borderBottom: '1px solid #e2e8f0' }}>
                                        <Space direction="vertical" style={{ width: '100%' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                                <Space>
                                                    <span style={{ color: getSeverityColor(item.severity) }}>
                                                        {getSeverityIcon(item.severity)}
                                                    </span>
                                                    <Text strong style={{ fontSize: '13px' }}>{item.farm}</Text>
                                                </Space>
                                                <Text type="secondary" style={{ fontSize: '11px' }}>{item.time}</Text>
                                            </div>
                                            <Text style={{ fontSize: '12px', color: '#4a5568' }}>{item.message}</Text>
                                        </Space>
                                    </List.Item>
                                )}
                            />
                        </div>
                    </Col>
                </Row>
            </div>
        </div>
    );
};

export default Dashboard;