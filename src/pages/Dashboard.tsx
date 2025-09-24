import React, { useState, useEffect } from 'react';
import {
    Card,
    Row,
    Col,
    Statistic,
    Table,
    Tag,
    Progress,
    List,
    Typography,
    Space
} from 'antd';
import {
    UserOutlined,
    MessageOutlined,
    HeartOutlined,
    CalendarOutlined
} from '@ant-design/icons';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { DashboardService } from '../api';
import { ChartData, DashboardStats } from '../api/types';

const { Title, Text } = Typography;

const Dashboard: React.FC = () => {
    const [stats, setStats] = useState<DashboardStats>({
        totalUsers: 1234,
        todayConsultations: 28,
        completedConsultations: 156,
        satisfactionRate: 93.5
    });
    const [chartData, setChartData] = useState<ChartData[]>([]);
    const [loading, setLoading] = useState(false);

    const sampleChartData: ChartData[] = [
        { name: '월', consultations: 120, users: 89 },
        { name: '화', consultations: 95, users: 76 },
        { name: '수', consultations: 145, users: 102 },
        { name: '목', consultations: 110, users: 85 },
        { name: '금', consultations: 160, users: 115 },
        { name: '토', consultations: 85, users: 65 },
        { name: '일', consultations: 70, users: 45 },
    ];

    const recentConsultations = [
        { id: '1', patientName: '홍길동', topic: '건강 상담', status: 'pending', date: '2024-01-15', duration: '30분' },
        { id: '2', patientName: '김영희', topic: '약물 상담', status: 'completed', date: '2024-01-14', duration: '25분' },
        { id: '3', patientName: '이철수', topic: '증상 상담', status: 'in-progress', date: '2024-01-15', duration: '40분' },
    ];

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            setLoading(true);
            // API 호출 대신 샘플 데이터 사용
            setChartData(sampleChartData);
        } catch (error) {
            console.error('Dashboard data loading error:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Title level={2}>대시보드</Title>

            {/* 통계 카드 */}
            <Row gutter={16} style={{ marginBottom: 24 }}>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="총 사용자"
                            value={stats.totalUsers}
                            prefix={<UserOutlined />}
                            valueStyle={{ color: '#3f8600' }}
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="오늘 상담"
                            value={stats.todayConsultations}
                            prefix={<MessageOutlined />}
                            valueStyle={{ color: '#1890ff' }}
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="완료된 상담"
                            value={stats.completedConsultations}
                            prefix={<HeartOutlined />}
                            valueStyle={{ color: '#cf1322' }}
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="만족도"
                            value={stats.satisfactionRate}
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
                            dataSource={recentConsultations}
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
};

export default Dashboard;