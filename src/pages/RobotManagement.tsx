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
    RobotOutlined,
    ReloadOutlined,
    SettingOutlined,
    EyeOutlined,
    PoweroffOutlined,
    CheckCircleOutlined,
    ClockCircleOutlined,
    WarningOutlined
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;

interface Robot {
    id: string;
    name: string;
    model: string;
    status: 'online' | 'offline' | 'maintenance' | 'error';
    batteryLevel: number;
    location: string;
    farmId: string;
    farmName: string;
    lastActive: string;
    temperature: number;
    workingHours: number;
    taskStatus: 'idle' | 'working' | 'charging' | 'error';
    version: string;
}

const RobotManagement: React.FC = () => {
    const navigate = useNavigate();
    const [robots, setRobots] = useState<Robot[]>([]);
    const [loading, setLoading] = useState(false);
    const [selectedRobot, setSelectedRobot] = useState<Robot | null>(null);
    const [detailModalVisible, setDetailModalVisible] = useState(false);
    const [searchText, setSearchText] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');

    // 샘플 로봇 데이터
    const sampleRobots: Robot[] = [
        {
            id: 'robot001',
            name: 'CareBot-001',
            model: 'CB-Pro-2024',
            status: 'online',
            batteryLevel: 85,
            location: 'A동 1구역',
            farmId: 'farm001',
            farmName: '스마트 농장 A',
            lastActive: '2024-01-15 14:30:25',
            temperature: 23.5,
            workingHours: 156,
            taskStatus: 'working',
            version: '2.1.3'
        },
        {
            id: 'robot002',
            name: 'CareBot-002',
            model: 'CB-Standard-2024',
            status: 'offline',
            batteryLevel: 12,
            location: 'A동 2구역',
            farmId: 'farm001',
            farmName: '스마트 농장 A',
            lastActive: '2024-01-15 09:15:10',
            temperature: 24.1,
            workingHours: 298,
            taskStatus: 'charging',
            version: '2.1.2'
        },
        {
            id: 'robot003',
            name: 'CareBot-003',
            model: 'CB-Pro-2024',
            status: 'online',
            batteryLevel: 67,
            location: 'B동 1구역',
            farmId: 'farm002',
            farmName: '스마트 농장 B',
            lastActive: '2024-01-15 14:28:45',
            temperature: 22.8,
            workingHours: 89,
            taskStatus: 'idle',
            version: '2.1.3'
        },
        {
            id: 'robot004',
            name: 'CareBot-004',
            model: 'CB-Standard-2024',
            status: 'maintenance',
            batteryLevel: 0,
            location: '정비소',
            farmId: 'farm002',
            farmName: '스마트 농장 B',
            lastActive: '2024-01-14 18:20:00',
            temperature: 0,
            workingHours: 445,
            taskStatus: 'error',
            version: '2.0.8'
        },
        {
            id: 'robot005',
            name: 'CareBot-005',
            model: 'CB-Pro-2024',
            status: 'error',
            batteryLevel: 45,
            location: 'C동 1구역',
            farmId: 'farm003',
            farmName: '스마트 농장 C',
            lastActive: '2024-01-15 12:45:30',
            temperature: 25.2,
            workingHours: 201,
            taskStatus: 'error',
            version: '2.1.3'
        },
        {
            id: 'robot006',
            name: 'CareBot-006',
            model: 'CB-Standard-2024',
            status: 'online',
            batteryLevel: 92,
            location: 'C동 2구역',
            farmId: 'farm003',
            farmName: '스마트 농장 C',
            lastActive: '2024-01-15 14:32:15',
            temperature: 23.9,
            workingHours: 67,
            taskStatus: 'working',
            version: '2.1.2'
        }
    ];

    const loadRobots = async () => {
        setLoading(true);
        try {
            // API 호출 시뮬레이션
            await new Promise(resolve => setTimeout(resolve, 1000));
            setRobots(sampleRobots);
        } catch (error) {
            console.error('로봇 목록 로딩 실패:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadRobots();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const getStatusBadge = (status: Robot['status']) => {
        const statusMap = {
            online: { color: 'green', text: '온라인', icon: <CheckCircleOutlined /> },
            offline: { color: 'orange', text: '오프라인', icon: <ClockCircleOutlined /> },
            maintenance: { color: 'blue', text: '정비중', icon: <SettingOutlined /> },
            error: { color: 'red', text: '오류', icon: <WarningOutlined /> }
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

    const getTaskStatusBadge = (taskStatus: Robot['taskStatus']) => {
        const taskMap = {
            idle: { color: 'default', text: '대기' },
            working: { color: 'processing', text: '작업중' },
            charging: { color: 'warning', text: '충전중' },
            error: { color: 'error', text: '오류' }
        };
        const { color, text } = taskMap[taskStatus];
        return <Tag color={color}>{text}</Tag>;
    };

    const getBatteryColor = (level: number) => {
        if (level > 50) return '#52c41a';
        if (level > 20) return '#faad14';
        return '#ff4d4f';
    };

    const handleRobotControl = (robotId: string, action: 'start' | 'stop' | 'restart') => {
        Modal.confirm({
            title: `로봇 ${action === 'start' ? '시작' : action === 'stop' ? '정지' : '재시작'}`,
            content: `정말로 이 로봇을 ${action === 'start' ? '시작' : action === 'stop' ? '정지' : '재시작'}하시겠습니까?`,
            onOk: () => {
                console.log(`로봇 ${robotId} ${action} 명령 실행`);
                // API 호출 로직
            }
        });
    };

    const columns: ColumnsType<Robot> = [
        {
            title: '로봇 ID',
            dataIndex: 'id',
            key: 'id',
            width: 100,
            render: (text) => <Text code>{text}</Text>
        },
        {
            title: '로봇명',
            dataIndex: 'name',
            key: 'name',
            width: 120,
            render: (text, record) => (
                <Space>
                    <RobotOutlined style={{ color: '#667eea' }} />
                    <Text 
                        strong 
                        style={{ cursor: 'pointer', color: '#1890ff' }}
                        onClick={() => navigate(`/robots/${record.id}`)}
                    >
                        {text}
                    </Text>
                </Space>
            )
        },
        {
            title: '모델',
            dataIndex: 'model',
            key: 'model',
            width: 120
        },
        {
            title: '상태',
            dataIndex: 'status',
            key: 'status',
            width: 100,
            render: (status) => getStatusBadge(status),
            filters: [
                { text: '온라인', value: 'online' },
                { text: '오프라인', value: 'offline' },
                { text: '정비중', value: 'maintenance' },
                { text: '오류', value: 'error' }
            ],
            onFilter: (value, record) => record.status === value
        },
        {
            title: '배터리',
            dataIndex: 'batteryLevel',
            key: 'batteryLevel',
            width: 120,
            render: (level) => (
                <Space direction="vertical" size={4} style={{ width: '100%' }}>
                    <Text style={{ fontSize: '12px', color: getBatteryColor(level) }}>
                        🔋 {level}%
                    </Text>
                    <Progress
                        percent={level}
                        size="small"
                        strokeColor={getBatteryColor(level)}
                        showInfo={false}
                    />
                </Space>
            ),
            sorter: (a, b) => a.batteryLevel - b.batteryLevel
        },
        {
            title: '작업 상태',
            dataIndex: 'taskStatus',
            key: 'taskStatus',
            width: 100,
            render: (taskStatus) => getTaskStatusBadge(taskStatus)
        },
        {
            title: '위치',
            dataIndex: 'location',
            key: 'location',
            width: 120
        },
        {
            title: '농장',
            dataIndex: 'farmName',
            key: 'farmName',
            width: 120
        },
        {
            title: '마지막 활동',
            dataIndex: 'lastActive',
            key: 'lastActive',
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
                                setSelectedRobot(record);
                                setDetailModalVisible(true);
                            }}
                        />
                    </Tooltip>
                    <Tooltip title="시작/정지">
                        <Button
                            size="small"
                            icon={<PoweroffOutlined />}
                            type={record.status === 'online' ? 'primary' : 'default'}
                            danger={record.status === 'online'}
                            onClick={() => handleRobotControl(record.id, record.status === 'online' ? 'stop' : 'start')}
                        />
                    </Tooltip>
                    <Tooltip title="재시작">
                        <Button
                            size="small"
                            icon={<ReloadOutlined />}
                            onClick={() => handleRobotControl(record.id, 'restart')}
                        />
                    </Tooltip>
                </Space>
            )
        }
    ];

    const filteredRobots = robots.filter(robot => {
        const matchesSearch = robot.name.toLowerCase().includes(searchText.toLowerCase()) ||
                            robot.id.toLowerCase().includes(searchText.toLowerCase()) ||
                            robot.farmName.toLowerCase().includes(searchText.toLowerCase());
        const matchesStatus = statusFilter === 'all' || robot.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const stats = {
        total: robots.length,
        online: robots.filter(r => r.status === 'online').length,
        offline: robots.filter(r => r.status === 'offline').length,
        error: robots.filter(r => r.status === 'error' || r.status === 'maintenance').length
    };

    return (
        <div style={{ padding: '0' }}>
            <div style={{ marginBottom: '32px' }}>
                <Title level={1} style={{ margin: 0, color: '#4a5568', fontSize: '32px', fontWeight: 600 }}>
                    로봇 관리
                </Title>
                <Text type="secondary" style={{ fontSize: '16px' }}>농장 로봇 모니터링 및 제어</Text>
            </div>

            {/* 통계 카드 */}
            <Row gutter={[24, 24]} style={{ marginBottom: '32px' }}>
                <Col xs={24} sm={6}>
                    <div className="neu-stat-card">
                        <Statistic
                            title="총 로봇"
                            value={stats.total}
                            suffix="대"
                            prefix={<RobotOutlined style={{ color: '#667eea' }} />}
                            valueStyle={{ color: '#4a5568', fontSize: '24px', fontWeight: 600 }}
                        />
                    </div>
                </Col>
                <Col xs={24} sm={6}>
                    <div className="neu-stat-card">
                        <Statistic
                            title="온라인"
                            value={stats.online}
                            suffix="대"
                            prefix={<CheckCircleOutlined style={{ color: '#48bb78' }} />}
                            valueStyle={{ color: '#4a5568', fontSize: '24px', fontWeight: 600 }}
                        />
                    </div>
                </Col>
                <Col xs={24} sm={6}>
                    <div className="neu-stat-card">
                        <Statistic
                            title="오프라인"
                            value={stats.offline}
                            suffix="대"
                            prefix={<ClockCircleOutlined style={{ color: '#faad14' }} />}
                            valueStyle={{ color: '#4a5568', fontSize: '24px', fontWeight: 600 }}
                        />
                    </div>
                </Col>
                <Col xs={24} sm={6}>
                    <div className="neu-stat-card">
                        <Statistic
                            title="문제 발생"
                            value={stats.error}
                            suffix="대"
                            prefix={<WarningOutlined style={{ color: '#f56565' }} />}
                            valueStyle={{ color: '#4a5568', fontSize: '24px', fontWeight: 600 }}
                        />
                    </div>
                </Col>
            </Row>

            {/* 검색 및 필터 */}
            <div className="neu-card" style={{ marginBottom: '24px' }}>
                <Row gutter={16} align="middle">
                    <Col flex="auto">
                        <Search
                            placeholder="로봇명, ID, 농장명으로 검색"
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
                            <Option value="online">온라인</Option>
                            <Option value="offline">오프라인</Option>
                            <Option value="maintenance">정비중</Option>
                            <Option value="error">오류</Option>
                        </Select>
                    </Col>
                    <Col>
                        <Button
                            type="primary"
                            icon={<ReloadOutlined />}
                            size="large"
                            loading={loading}
                            onClick={loadRobots}
                        >
                            새로고침
                        </Button>
                    </Col>
                </Row>
            </div>

            {/* 로봇 목록 테이블 */}
            <div className="neu-card">
                <Table
                    columns={columns}
                    dataSource={filteredRobots}
                    rowKey="id"
                    loading={loading}
                    pagination={{
                        pageSize: 10,
                        showSizeChanger: true,
                        showQuickJumper: true,
                        showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} 로봇`
                    }}
                    scroll={{ x: 1200 }}
                    size="middle"
                />
            </div>

            {/* 로봇 상세 모달 */}
            <Modal
                title={`로봇 상세 정보 - ${selectedRobot?.name}`}
                open={detailModalVisible}
                onCancel={() => {
                    setDetailModalVisible(false);
                    setSelectedRobot(null);
                }}
                footer={null}
                width={800}
            >
                {selectedRobot && (
                    <div>
                        <Row gutter={24}>
                            <Col span={12}>
                                <Descriptions title="기본 정보" bordered size="small">
                                    <Descriptions.Item label="로봇 ID" span={2}>
                                        <Text code>{selectedRobot.id}</Text>
                                    </Descriptions.Item>
                                    <Descriptions.Item label="로봇명" span={2}>
                                        {selectedRobot.name}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="모델" span={2}>
                                        {selectedRobot.model}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="펌웨어 버전" span={2}>
                                        {selectedRobot.version}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="상태" span={2}>
                                        {getStatusBadge(selectedRobot.status)}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="작업 상태" span={2}>
                                        {getTaskStatusBadge(selectedRobot.taskStatus)}
                                    </Descriptions.Item>
                                </Descriptions>
                            </Col>
                            <Col span={12}>
                                <Space direction="vertical" style={{ width: '100%' }} size="large">
                                    <div>
                                        <Text strong>배터리 상태</Text>
                                        <div style={{ marginTop: '8px' }}>
                                            <Progress
                                                percent={selectedRobot.batteryLevel}
                                                strokeColor={getBatteryColor(selectedRobot.batteryLevel)}
                                                format={percent => `${percent}%`}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <Text strong>운영 정보</Text>
                                        <div style={{ marginTop: '8px' }}>
                                            <Text>온도: {selectedRobot.temperature}°C</Text><br/>
                                            <Text>누적 작업시간: {selectedRobot.workingHours}시간</Text><br/>
                                            <Text>위치: {selectedRobot.location}</Text><br/>
                                            <Text>소속 농장: {selectedRobot.farmName}</Text>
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
                                    onClick={() => handleRobotControl(selectedRobot.id, selectedRobot.status === 'online' ? 'stop' : 'start')}
                                >
                                    {selectedRobot.status === 'online' ? '정지' : '시작'}
                                </Button>
                                <Button
                                    icon={<ReloadOutlined />}
                                    onClick={() => handleRobotControl(selectedRobot.id, 'restart')}
                                >
                                    재시작
                                </Button>
                            </Space>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default RobotManagement;