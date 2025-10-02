import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Table,
    Button,
    Tag,
    Space,
    Typography,
    Row,
    Col,
    Statistic,
    Input,
    Select,
    Modal,
    Descriptions,
    Progress,
    Badge,
    Tooltip
} from 'antd';
import {
    HomeOutlined,
    ReloadOutlined,
    SettingOutlined,
    EyeOutlined,
    PoweroffOutlined,
    CheckCircleOutlined,
    ClockCircleOutlined,
    WarningOutlined,
    FireOutlined,
    EnvironmentOutlined
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;

interface Farm {
    id: string;
    name: string;
    location: string;
    status: 'active' | 'inactive' | 'maintenance' | 'error';
    area: number;
    cropType: string;
    robotCount: number;
    activeRobots: number;
    temperature: number;
    humidity: number;
    soilMoisture: number;
    lastInspection: string;
    manager: string;
    phone: string;
    establishedDate: string;
}

const FarmManagement: React.FC = () => {
    const navigate = useNavigate();
    const [farms, setFarms] = useState<Farm[]>([]);
    const [loading, setLoading] = useState(false);
    const [selectedFarm, setSelectedFarm] = useState<Farm | null>(null);
    const [detailModalVisible, setDetailModalVisible] = useState(false);
    const [searchText, setSearchText] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');

    const sampleFarms: Farm[] = [
        {
            id: 'farm001',
            name: '스마트 농장 A',
            location: '경기도 화성시',
            status: 'active',
            area: 2500,
            cropType: '토마토',
            robotCount: 3,
            activeRobots: 2,
            temperature: 24.5,
            humidity: 65,
            soilMoisture: 75,
            lastInspection: '2024-01-15 10:30:00',
            manager: '김농장',
            phone: '010-1234-5678',
            establishedDate: '2023-03-15'
        },
        {
            id: 'farm002',
            name: '스마트 농장 B',
            location: '경기도 평택시',
            status: 'active',
            area: 3200,
            cropType: '딸기',
            robotCount: 4,
            activeRobots: 4,
            temperature: 22.8,
            humidity: 70,
            soilMoisture: 82,
            lastInspection: '2024-01-14 16:45:00',
            manager: '이농부',
            phone: '010-2345-6789',
            establishedDate: '2023-01-20'
        },
        {
            id: 'farm003',
            name: '스마트 농장 C',
            location: '충청남도 천안시',
            status: 'maintenance',
            area: 1800,
            cropType: '상추',
            robotCount: 2,
            activeRobots: 1,
            temperature: 23.2,
            humidity: 68,
            soilMoisture: 45,
            lastInspection: '2024-01-13 14:20:00',
            manager: '박재배',
            phone: '010-3456-7890',
            establishedDate: '2023-05-10'
        },
        {
            id: 'farm004',
            name: '스마트 농장 D',
            location: '전라북도 전주시',
            status: 'error',
            area: 4100,
            cropType: '오이',
            robotCount: 5,
            activeRobots: 2,
            temperature: 26.1,
            humidity: 58,
            soilMoisture: 35,
            lastInspection: '2024-01-12 09:15:00',
            manager: '최원예',
            phone: '010-4567-8901',
            establishedDate: '2022-11-05'
        },
        {
            id: 'farm005',
            name: '스마트 농장 E',
            location: '경상남도 창원시',
            status: 'inactive',
            area: 2900,
            cropType: '호박',
            robotCount: 3,
            activeRobots: 0,
            temperature: 21.5,
            humidity: 72,
            soilMoisture: 88,
            lastInspection: '2024-01-11 11:30:00',
            manager: '정농업',
            phone: '010-5678-9012',
            establishedDate: '2023-07-22'
        }
    ];

    const loadFarms = async () => {
        setLoading(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            setFarms(sampleFarms);
        } catch (error) {
            console.error('농장 목록 로딩 실패:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadFarms();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const getStatusBadge = (status: Farm['status']) => {
        const statusMap = {
            active: { color: 'green', text: '운영중', icon: <CheckCircleOutlined /> },
            inactive: { color: 'orange', text: '비활성', icon: <ClockCircleOutlined /> },
            maintenance: { color: 'blue', text: '점검중', icon: <SettingOutlined /> },
            error: { color: 'red', text: '문제발생', icon: <WarningOutlined /> }
        };
        const { color, text, icon } = statusMap[status];
        return (
            <Badge status={color as any} text={
                <Space size={4}>
                    {icon}
                    {text}
                </Space>
            } />
        );
    };

    const getSoilMoistureColor = (level: number) => {
        if (level > 70) return '#52c41a';
        if (level > 40) return '#faad14';
        return '#ff4d4f';
    };

    const handleFarmControl = (farmId: string, action: 'activate' | 'deactivate' | 'maintenance') => {
        Modal.confirm({
            title: `농장 ${action === 'activate' ? '활성화' : action === 'deactivate' ? '비활성화' : '점검모드'}`,
            content: `정말로 이 농장을 ${action === 'activate' ? '활성화' : action === 'deactivate' ? '비활성화' : '점검모드로 전환'}하시겠습니까?`,
            onOk: () => {
                console.log(`농장 ${farmId} ${action} 명령 실행`);
            }
        });
    };

    const columns: ColumnsType<Farm> = [
        {
            title: '농장 ID',
            dataIndex: 'id',
            key: 'id',
            width: 100,
            render: (text) => <Text code>{text}</Text>
        },
        {
            title: '농장명',
            dataIndex: 'name',
            key: 'name',
            width: 150,
            render: (text, record) => (
                <Space>
                    <HomeOutlined style={{ color: '#667eea' }} />
                    <Text
                        strong
                        style={{ cursor: 'pointer', color: '#1890ff' }}
                        onClick={() => navigate(`/farms/${record.id}`)}
                    >
                        {text}
                    </Text>
                </Space>
            )
        },
        {
            title: '위치',
            dataIndex: 'location',
            key: 'location',
            width: 120,
            render: (text) => (
                <Space>
                    <EnvironmentOutlined />
                    {text}
                </Space>
            )
        },
        {
            title: '상태',
            dataIndex: 'status',
            key: 'status',
            width: 100,
            render: (status) => getStatusBadge(status),
            filters: [
                { text: '운영중', value: 'active' },
                { text: '비활성', value: 'inactive' },
                { text: '점검중', value: 'maintenance' },
                { text: '문제발생', value: 'error' }
            ],
            onFilter: (value, record) => record.status === value
        },
        {
            title: '면적',
            dataIndex: 'area',
            key: 'area',
            width: 100,
            render: (area) => `${area.toLocaleString()}㎡`,
            sorter: (a, b) => a.area - b.area
        },
        {
            title: '작물',
            dataIndex: 'cropType',
            key: 'cropType',
            width: 80,
            render: (crop) => <Tag color="green">{crop}</Tag>
        },
        {
            title: '로봇 현황',
            key: 'robotStatus',
            width: 100,
            render: (_, record) => (
                <Space direction="vertical" size={0}>
                    <Text style={{ fontSize: '12px' }}>
                        활성: {record.activeRobots}/{record.robotCount}
                    </Text>
                    <Progress
                        percent={Math.round((record.activeRobots / record.robotCount) * 100)}
                        size="small"
                        showInfo={false}
                        strokeColor={record.activeRobots === record.robotCount ? '#52c41a' : '#faad14'}
                    />
                </Space>
            )
        },
        {
            title: '환경정보',
            key: 'environment',
            width: 120,
            render: (_, record) => (
                <Space direction="vertical" size={2}>
                    <Text style={{ fontSize: '11px' }}>🌡️ {record.temperature}°C</Text>
                    <Text style={{ fontSize: '11px' }}>💧 {record.humidity}%</Text>
                    <Text style={{ fontSize: '11px', color: getSoilMoistureColor(record.soilMoisture) }}>
                        🌱 {record.soilMoisture}%
                    </Text>
                </Space>
            )
        },
        {
            title: '관리자',
            dataIndex: 'manager',
            key: 'manager',
            width: 100
        },
        {
            title: '최근 점검',
            dataIndex: 'lastInspection',
            key: 'lastInspection',
            width: 140,
            render: (time) => <Text type="secondary" style={{ fontSize: '12px' }}>{time}</Text>
        },
        {
            title: '제어',
            key: 'actions',
            width: 150,
            fixed: 'right',
            render: (_, record) => (
                <Space size={4}>
                    <Tooltip title="상세보기">
                        <Button
                            size="small"
                            icon={<EyeOutlined />}
                            onClick={() => {
                                setSelectedFarm(record);
                                setDetailModalVisible(true);
                            }}
                        />
                    </Tooltip>
                    <Tooltip title="상태변경">
                        <Button
                            size="small"
                            icon={<PoweroffOutlined />}
                            type={record.status === 'active' ? 'primary' : 'default'}
                            danger={record.status === 'active'}
                            onClick={() => handleFarmControl(record.id, record.status === 'active' ? 'deactivate' : 'activate')}
                        />
                    </Tooltip>
                    <Tooltip title="점검모드">
                        <Button
                            size="small"
                            icon={<SettingOutlined />}
                            onClick={() => handleFarmControl(record.id, 'maintenance')}
                        />
                    </Tooltip>
                </Space>
            )
        }
    ];

    const filteredFarms = farms.filter(farm => {
        const matchesSearch = farm.name.toLowerCase().includes(searchText.toLowerCase()) ||
                            farm.id.toLowerCase().includes(searchText.toLowerCase()) ||
                            farm.location.toLowerCase().includes(searchText.toLowerCase()) ||
                            farm.manager.toLowerCase().includes(searchText.toLowerCase());
        const matchesStatus = statusFilter === 'all' || farm.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const stats = {
        total: farms.length,
        active: farms.filter(f => f.status === 'active').length,
        inactive: farms.filter(f => f.status === 'inactive').length,
        error: farms.filter(f => f.status === 'error' || f.status === 'maintenance').length,
        totalArea: farms.reduce((sum, f) => sum + f.area, 0),
        totalRobots: farms.reduce((sum, f) => sum + f.robotCount, 0),
        activeRobots: farms.reduce((sum, f) => sum + f.activeRobots, 0)
    };

    return (
        <div style={{ padding: '0' }}>
            <div style={{ marginBottom: '32px' }}>
                <Title level={1} style={{ margin: 0, color: '#4a5568', fontSize: '32px', fontWeight: 600 }}>
                    농장 관리
                </Title>
                <Text type="secondary" style={{ fontSize: '16px' }}>스마트 농장 모니터링 및 관리</Text>
            </div>

            <Row gutter={[24, 24]} style={{ marginBottom: '32px' }}>
                <Col xs={24} sm={6}>
                    <div className="neu-stat-card">
                        <Statistic
                            title="총 농장"
                            value={stats.total}
                            suffix="개"
                            prefix={<HomeOutlined style={{ color: '#667eea' }} />}
                            valueStyle={{ color: '#4a5568', fontSize: '24px', fontWeight: 600 }}
                        />
                    </div>
                </Col>
                <Col xs={24} sm={6}>
                    <div className="neu-stat-card">
                        <Statistic
                            title="운영중"
                            value={stats.active}
                            suffix="개"
                            prefix={<CheckCircleOutlined style={{ color: '#48bb78' }} />}
                            valueStyle={{ color: '#4a5568', fontSize: '24px', fontWeight: 600 }}
                        />
                    </div>
                </Col>
                <Col xs={24} sm={6}>
                    <div className="neu-stat-card">
                        <Statistic
                            title="총 면적"
                            value={stats.totalArea}
                            suffix="㎡"
                            prefix={<EnvironmentOutlined style={{ color: '#38b2ac' }} />}
                            valueStyle={{ color: '#4a5568', fontSize: '24px', fontWeight: 600 }}
                        />
                    </div>
                </Col>
                <Col xs={24} sm={6}>
                    <div className="neu-stat-card">
                        <Statistic
                            title="활성 로봇"
                            value={`${stats.activeRobots}/${stats.totalRobots}`}
                            prefix={<FireOutlined style={{ color: '#f56565' }} />}
                            valueStyle={{ color: '#4a5568', fontSize: '24px', fontWeight: 600 }}
                        />
                    </div>
                </Col>
            </Row>

            <div className="neu-card" style={{ marginBottom: '24px' }}>
                <Row gutter={16} align="middle">
                    <Col flex="auto">
                        <Search
                            placeholder="농장명, ID, 위치, 관리자로 검색"
                            allowClear
                            size="large"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            style={{ maxWidth: '400px' }}
                        />
                    </Col>
                    <Col>
                        <Select
                            value={statusFilter}
                            onChange={setStatusFilter}
                            size="large"
                            style={{ width: '120px' }}
                        >
                            <Option value="all">모든 상태</Option>
                            <Option value="active">운영중</Option>
                            <Option value="inactive">비활성</Option>
                            <Option value="maintenance">점검중</Option>
                            <Option value="error">문제발생</Option>
                        </Select>
                    </Col>
                    <Col>
                        <Button
                            type="primary"
                            icon={<ReloadOutlined />}
                            size="large"
                            loading={loading}
                            onClick={loadFarms}
                        >
                            새로고침
                        </Button>
                    </Col>
                </Row>
            </div>

            <div className="neu-card">
                <Table
                    columns={columns}
                    dataSource={filteredFarms}
                    rowKey="id"
                    loading={loading}
                    pagination={{
                        pageSize: 10,
                        showSizeChanger: true,
                        showQuickJumper: true,
                        showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} 농장`
                    }}
                    scroll={{ x: 1400 }}
                    size="middle"
                />
            </div>

            <Modal
                title={`농장 상세 정보 - ${selectedFarm?.name}`}
                open={detailModalVisible}
                onCancel={() => {
                    setDetailModalVisible(false);
                    setSelectedFarm(null);
                }}
                footer={null}
                width={800}
            >
                {selectedFarm && (
                    <div>
                        <Row gutter={24}>
                            <Col span={12}>
                                <Descriptions title="기본 정보" bordered size="small">
                                    <Descriptions.Item label="농장 ID" span={2}>
                                        <Text code>{selectedFarm.id}</Text>
                                    </Descriptions.Item>
                                    <Descriptions.Item label="농장명" span={2}>
                                        {selectedFarm.name}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="위치" span={2}>
                                        {selectedFarm.location}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="설립일" span={2}>
                                        {selectedFarm.establishedDate}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="상태" span={2}>
                                        {getStatusBadge(selectedFarm.status)}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="면적" span={2}>
                                        {selectedFarm.area.toLocaleString()}㎡
                                    </Descriptions.Item>
                                    <Descriptions.Item label="재배 작물" span={2}>
                                        <Tag color="green">{selectedFarm.cropType}</Tag>
                                    </Descriptions.Item>
                                    <Descriptions.Item label="관리자" span={2}>
                                        {selectedFarm.manager}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="연락처" span={2}>
                                        {selectedFarm.phone}
                                    </Descriptions.Item>
                                </Descriptions>
                            </Col>
                            <Col span={12}>
                                <Space direction="vertical" style={{ width: '100%' }} size="large">
                                    <div>
                                        <Text strong>토양 수분</Text>
                                        <div style={{ marginTop: '8px' }}>
                                            <Progress
                                                percent={selectedFarm.soilMoisture}
                                                strokeColor={getSoilMoistureColor(selectedFarm.soilMoisture)}
                                                format={percent => `${percent}%`}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <Text strong>환경 정보</Text>
                                        <div style={{ marginTop: '8px' }}>
                                            <Text>온도: {selectedFarm.temperature}°C</Text><br/>
                                            <Text>습도: {selectedFarm.humidity}%</Text><br/>
                                            <Text>로봇 현황: {selectedFarm.activeRobots}/{selectedFarm.robotCount}대</Text><br/>
                                            <Text>최근 점검: {selectedFarm.lastInspection}</Text>
                                        </div>
                                    </div>
                                </Space>
                            </Col>
                        </Row>
                        <div style={{ marginTop: '24px', textAlign: 'center' }}>
                            <Space>
                                <Button
                                    type="primary"
                                    icon={<PoweroffOutlined />}
                                    onClick={() => handleFarmControl(selectedFarm.id, selectedFarm.status === 'active' ? 'deactivate' : 'activate')}
                                >
                                    {selectedFarm.status === 'active' ? '비활성화' : '활성화'}
                                </Button>
                                <Button
                                    icon={<SettingOutlined />}
                                    onClick={() => handleFarmControl(selectedFarm.id, 'maintenance')}
                                >
                                    점검모드
                                </Button>
                            </Space>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default FarmManagement;