import React, { useState, useEffect } from 'react';
import {
    Card,
    Row,
    Col,
    Typography,
    Select,
    DatePicker,
    Space,
    Statistic
} from 'antd';
import {
    BarChartOutlined,
    RiseOutlined,
    UserOutlined,
    MessageOutlined
} from '@ant-design/icons';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import dayjs from 'dayjs';

const { Title } = Typography;
const { Option } = Select;
const { RangePicker } = DatePicker;

const Analytics: React.FC = () => {
    const [period, setPeriod] = useState<string>('week');
    const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs]>([
        dayjs().subtract(7, 'day'),
        dayjs()
    ]);

    const trendData = [
        { name: '1월', consultations: 120, users: 89, satisfaction: 4.2 },
        { name: '2월', consultations: 95, users: 76, satisfaction: 4.1 },
        { name: '3월', consultations: 145, users: 102, satisfaction: 4.4 },
        { name: '4월', consultations: 110, users: 85, satisfaction: 4.0 },
        { name: '5월', consultations: 160, users: 115, satisfaction: 4.5 },
        { name: '6월', consultations: 185, users: 135, satisfaction: 4.6 },
    ];

    const categoryData = [
        { name: '건강 상담', value: 35, color: '#8884d8' },
        { name: '약물 상담', value: 25, color: '#82ca9d' },
        { name: '증상 상담', value: 20, color: '#ffc658' },
        { name: '예방 접종', value: 12, color: '#ff7300' },
        { name: '영양 상담', value: 8, color: '#ff8042' },
    ];

    const timeData = [
        { hour: '09:00', count: 12 },
        { hour: '10:00', count: 19 },
        { hour: '11:00', count: 25 },
        { hour: '12:00', count: 8 },
        { hour: '13:00', count: 5 },
        { hour: '14:00', count: 22 },
        { hour: '15:00', count: 30 },
        { hour: '16:00', count: 28 },
        { hour: '17:00', count: 15 },
        { hour: '18:00', count: 10 },
    ];

    return (
        <div>
            <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Title level={2} style={{ margin: 0 }}>분석</Title>
                <Space>
                    <Select
                        value={period}
                        onChange={setPeriod}
                        style={{ width: 120 }}
                    >
                        <Option value="week">주간</Option>
                        <Option value="month">월간</Option>
                        <Option value="year">연간</Option>
                    </Select>
                    <RangePicker
                        value={dateRange}
                        onChange={(dates) => setDateRange(dates as [dayjs.Dayjs, dayjs.Dayjs])}
                    />
                </Space>
            </div>

            {/* 주요 지표 */}
            <Row gutter={16} style={{ marginBottom: 24 }}>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="평균 상담 시간"
                            value={32.5}
                            precision={1}
                            suffix="분"
                            prefix={<BarChartOutlined />}
                            valueStyle={{ color: '#1890ff' }}
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="상담 완료율"
                            value={87.3}
                            precision={1}
                            suffix="%"
                            prefix={<RiseOutlined />}
                            valueStyle={{ color: '#52c41a' }}
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="활성 사용자 증가율"
                            value={12.8}
                            precision={1}
                            suffix="%"
                            prefix={<UserOutlined />}
                            valueStyle={{ color: '#722ed1' }}
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="월간 상담 증가율"
                            value={15.2}
                            precision={1}
                            suffix="%"
                            prefix={<MessageOutlined />}
                            valueStyle={{ color: '#fa8c16' }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* 트렌드 분석 */}
            <Row gutter={16} style={{ marginBottom: 24 }}>
                <Col span={24}>
                    <Card title="상담 및 사용자 트렌드">
                        <ResponsiveContainer width="100%" height={400}>
                            <LineChart data={trendData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis yAxisId="left" />
                                <YAxis yAxisId="right" orientation="right" />
                                <Tooltip />
                                <Line 
                                    yAxisId="left"
                                    type="monotone" 
                                    dataKey="consultations" 
                                    stroke="#1890ff" 
                                    strokeWidth={3}
                                    name="상담 수"
                                />
                                <Line 
                                    yAxisId="left"
                                    type="monotone" 
                                    dataKey="users" 
                                    stroke="#52c41a" 
                                    strokeWidth={3}
                                    name="사용자 수"
                                />
                                <Line 
                                    yAxisId="right"
                                    type="monotone" 
                                    dataKey="satisfaction" 
                                    stroke="#722ed1" 
                                    strokeWidth={3}
                                    name="만족도"
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </Card>
                </Col>
            </Row>

            {/* 상담 분야 및 시간대 분석 */}
            <Row gutter={16}>
                <Col span={12}>
                    <Card title="상담 분야별 분포">
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </Card>
                </Col>
                <Col span={12}>
                    <Card title="시간대별 상담 현황">
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={timeData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="hour" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="count" fill="#1890ff" />
                            </BarChart>
                        </ResponsiveContainer>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Analytics;