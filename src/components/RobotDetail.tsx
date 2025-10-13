import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Card,
    Descriptions,
    Button,
    Tag,
    Space,
    Row,
    Col,
    Statistic,
    Typography,
    Spin,
    Timeline,
    Progress,
    Modal,
    Switch,
    Alert,
    Divider,
    Table
} from 'antd';
import {
    ArrowLeftOutlined,
    RobotOutlined,
    PlayCircleOutlined,
    PauseCircleOutlined,
    EnvironmentOutlined,
    ClockCircleOutlined,
    SettingOutlined,
    WarningOutlined,
    CheckCircleOutlined,
    ThunderboltOutlined,
    HomeOutlined,
    ToolOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;

interface Robot {
    id: string;
    name: string;
    model: string;
    status: 'online' | 'offline' | 'maintenance' | 'error';
    farmName: string;
    farmLocation: string;
    batteryLevel: number;
    lastSeen: string;
    workStatus: 'working' | 'idle' | 'charging' | 'error';
    totalWorkTime: string;
    todayWorkTime: string;
    createdAt: string;
    updatedAt: string;
    temperature?: number;
    humidity?: number;
    ammonia?: number;
}

interface WorkLog {
    id: string;
    task: string;
    startTime: string;
    endTime?: string;
    status: 'completed' | 'in_progress' | 'error';
    area: string;
}

interface MaintenanceRecord {
    id: string;
    date: string;
    type: string;
    description: string;
    technician: string;
    status: 'completed' | 'scheduled' | 'in_progress';
    cost?: string;
}

const RobotDetail: React.FC = () => {
    const { robotId } = useParams<{ robotId: string }>();
    const navigate = useNavigate();
    const [robot, setRobot] = useState<Robot | null>(null);
    const [loading, setLoading] = useState(true);
    const [controlModalVisible, setControlModalVisible] = useState(false);
    const [selectedAction, setSelectedAction] = useState<string>('');

    const sampleRobots: Robot[] = [
        {
            id: 'robot001',
            name: 'CareBot-001',
            model: 'CB-Pro-2024',
            status: 'online',
            farmName: '스마트 농장 A',
            farmLocation: 'A동 1구역',
            batteryLevel: 85,
            lastSeen: '2024-01-15 14:30:25',
            workStatus: 'working',
            totalWorkTime: '156시간',
            todayWorkTime: '6시간 30분',
            createdAt: '2023-12-01',
            updatedAt: '2024-01-15',
            temperature: 23.5,
            humidity: 65,
            ammonia: 8.1
        },
        {
            id: 'robot002',
            name: 'CareBot-002',
            model: 'CB-Standard-2024',
            status: 'offline',
            farmName: '스마트 농장 A',
            farmLocation: 'A동 2구역',
            batteryLevel: 12,
            lastSeen: '2024-01-15 09:15:10',
            workStatus: 'charging',
            totalWorkTime: '298시간',
            todayWorkTime: '3시간 15분',
            createdAt: '2023-11-15',
            updatedAt: '2024-01-15',
            temperature: 24.1,
            humidity: 62,
            ammonia: 7.8
        },
        {
            id: 'robot003',
            name: 'CareBot-003',
            model: 'CB-Pro-2024',
            status: 'online',
            farmName: '스마트 농장 B',
            farmLocation: 'B동 1구역',
            batteryLevel: 67,
            lastSeen: '2024-01-15 14:28:45',
            workStatus: 'idle',
            totalWorkTime: '89시간',
            todayWorkTime: '2시간 45분',
            createdAt: '2023-10-10',
            updatedAt: '2024-01-15',
            temperature: 22.8,
            humidity: 58,
            ammonia: 9.2
        },
        {
            id: 'robot004',
            name: 'CareBot-004',
            model: 'CB-Standard-2024',
            status: 'maintenance',
            farmName: '스마트 농장 B',
            farmLocation: '정비소',
            batteryLevel: 0,
            lastSeen: '2024-01-14 18:20:00',
            workStatus: 'error',
            totalWorkTime: '445시간',
            todayWorkTime: '0시간',
            createdAt: '2023-09-01',
            updatedAt: '2024-01-14',
            temperature: 0,
            humidity: 0,
            ammonia: 0
        },
        {
            id: 'robot005',
            name: 'CareBot-005',
            model: 'CB-Pro-2024',
            status: 'error',
            farmName: '스마트 농장 C',
            farmLocation: 'C동 1구역',
            batteryLevel: 45,
            lastSeen: '2024-01-15 12:45:30',
            workStatus: 'error',
            totalWorkTime: '201시간',
            todayWorkTime: '0시간',
            createdAt: '2023-11-20',
            updatedAt: '2024-01-15',
            temperature: 25.2,
            humidity: 55,
            ammonia: 12.1
        },
        {
            id: 'robot006',
            name: 'CareBot-006',
            model: 'CB-Standard-2024',
            status: 'online',
            farmName: '스마트 농장 C',
            farmLocation: 'C동 2구역',
            batteryLevel: 92,
            lastSeen: '2024-01-15 14:32:15',
            workStatus: 'working',
            totalWorkTime: '67시간',
            todayWorkTime: '4시간 15분',
            createdAt: '2023-12-10',
            updatedAt: '2024-01-15',
            temperature: 23.9,
            humidity: 61,
            ammonia: 7.9
        }
    ];

    const workLogs: WorkLog[] = [
        {
            id: '1',
            task: '사료 배급',
            startTime: '2024-01-20 14:00:00',
            endTime: '2024-01-20 14:25:00',
            status: 'completed',
            area: 'A구역'
        },
        {
            id: '2',
            task: '환경 모니터링',
            startTime: '2024-01-20 13:30:00',
            status: 'in_progress',
            area: 'B구역'
        },
        {
            id: '3',
            task: '청소 작업',
            startTime: '2024-01-20 12:00:00',
            endTime: '2024-01-20 12:45:00',
            status: 'completed',
            area: 'C구역'
        },
        {
            id: '4',
            task: '시설 점검',
            startTime: '2024-01-20 11:00:00',
            endTime: '2024-01-20 11:20:00',
            status: 'error',
            area: 'D구역'
        }
    ];

    const maintenanceRecords: MaintenanceRecord[] = [
        {
            id: '1',
            date: '2024-01-10',
            type: '정기 점검',
            description: '배터리 상태 점검 및 센서 캘리브레이션',
            technician: '김기술',
            status: 'completed',
            cost: '150,000원'
        },
        {
            id: '2',
            date: '2024-01-05',
            type: '부품 교체',
            description: '구동 모터 베어링 교체',
            technician: '이정비',
            status: 'completed',
            cost: '320,000원'
        },
        {
            id: '3',
            date: '2023-12-20',
            type: '소프트웨어 업데이트',
            description: '펌웨어 v2.1.3 업데이트',
            technician: '박개발',
            status: 'completed',
            cost: '무료'
        },
        {
            id: '4',
            date: '2023-12-15',
            type: '긴급 수리',
            description: '센서 모듈 고장 수리',
            technician: '최수리',
            status: 'completed',
            cost: '280,000원'
        },
        {
            id: '5',
            date: '2024-01-25',
            type: '정기 점검',
            description: '분기별 종합 점검',
            technician: '김기술',
            status: 'scheduled'
        }
    ];

    const loadRobotData = async () => {
        try {
            setLoading(true);
            const foundRobot = sampleRobots.find(r => r.id === robotId);
            if (foundRobot) {
                setRobot(foundRobot);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (robotId) {
            void loadRobotData();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [robotId]);

    const getStatusBadge = (status: Robot['status']) => {
        const statusMap = {
            online: { color: 'green', text: '온라인' },
            offline: { color: 'orange', text: '오프라인' },
            maintenance: { color: 'blue', text: '점검중' },
            error: { color: 'red', text: '오류' }
        };
        const { color, text } = statusMap[status] || { color: 'default', text: status };
        return <Tag color={color}>{text}</Tag>;
    };

    const getWorkStatusBadge = (workStatus: Robot['workStatus']) => {
        const statusMap = {
            working: { color: 'green', text: '작업중', icon: <PlayCircleOutlined /> },
            idle: { color: 'blue', text: '대기중', icon: <PauseCircleOutlined /> },
            charging: { color: 'orange', text: '충전중', icon: <ThunderboltOutlined /> },
            error: { color: 'red', text: '오류', icon: <WarningOutlined /> }
        };
        const { color, text, icon } = statusMap[workStatus] || { color: 'default', text: workStatus, icon: null };
        return (
            <Tag color={color} icon={icon}>
                {text}
            </Tag>
        );
    };

    const getWorkLogStatusBadge = (status: WorkLog['status']) => {
        const statusMap = {
            completed: { color: 'green', text: '완료', icon: <CheckCircleOutlined /> },
            in_progress: { color: 'blue', text: '진행중', icon: <ClockCircleOutlined /> },
            error: { color: 'red', text: '오류', icon: <WarningOutlined /> }
        };
        const { color, text, icon } = statusMap[status] || { color: 'default', text: status, icon: null };
        return (
            <Tag color={color} icon={icon}>
                {text}
            </Tag>
        );
    };

    const getMaintenanceStatusBadge = (status: MaintenanceRecord['status']) => {
        const statusMap = {
            completed: { color: 'green', text: '완료' },
            scheduled: { color: 'blue', text: '예정' },
            in_progress: { color: 'orange', text: '진행중' }
        };
        const { color, text } = statusMap[status] || { color: 'default', text: status };
        return <Tag color={color}>{text}</Tag>;
    };

    const handleRobotControl = (action: string) => {
        setSelectedAction(action);
        setControlModalVisible(true);
    };

    const executeRobotAction = () => {
        Modal.success({
            title: '명령 실행됨',
            content: `로봇에 ${selectedAction} 명령을 전송했습니다.`,
        });
        setControlModalVisible(false);
    };

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '50px' }}>
                <Spin size="large" />
            </div>
        );
    }

    if (!robot) {
        return (
            <div style={{ textAlign: 'center', padding: '50px' }}>
                <Text>로봇을 찾을 수 없습니다.</Text>
            </div>
        );
    }

    return (
        <div>
            <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Space>
                    <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>
                        뒤로 가기
                    </Button>
                    <Title level={2} style={{ margin: 0 }}>로봇 상세 정보</Title>
                </Space>
                <Space>
                    <Button type="primary" onClick={() => handleRobotControl('시작')}>
                        시작
                    </Button>
                    <Button onClick={() => handleRobotControl('정지')}>
                        정지
                    </Button>
                    <Button onClick={() => handleRobotControl('재시작')}>
                        재시작
                    </Button>
                </Space>
            </div>

            {robot.status === 'error' && (
                <Alert
                    message="로봇 오류"
                    description="로봇에 오류가 발생했습니다. 점검이 필요합니다."
                    type="error"
                    showIcon
                    style={{ marginBottom: 16 }}
                />
            )}

            <Row gutter={16}>
                <Col span={24}>
                    <Card>
                        <Row gutter={16}>
                            <Col span={4}>
                                <div style={{ textAlign: 'center', fontSize: '64px' }}>
                                    <RobotOutlined style={{ color: '#1890ff' }} />
                                    <div style={{ marginTop: 8, fontSize: '14px' }}>
                                        {getStatusBadge(robot.status)}
                                        <div style={{ marginTop: 4 }}>
                                            {getWorkStatusBadge(robot.workStatus)}
                                        </div>
                                    </div>
                                </div>
                            </Col>
                            <Col span={20}>
                                <Descriptions title="기본 정보" bordered column={2}>
                                    <Descriptions.Item label="로봇 ID">{robot.id}</Descriptions.Item>
                                    <Descriptions.Item label="이름">{robot.name}</Descriptions.Item>
                                    <Descriptions.Item label="모델">{robot.model}</Descriptions.Item>
                                    <Descriptions.Item label="상태">{getStatusBadge(robot.status)}</Descriptions.Item>
                                    <Descriptions.Item label="작업 상태">{getWorkStatusBadge(robot.workStatus)}</Descriptions.Item>
                                    <Descriptions.Item label="농장">
                                        <Space>
                                            <HomeOutlined />
                                            {robot.farmName}
                                        </Space>
                                    </Descriptions.Item>
                                    <Descriptions.Item label="농장 위치">
                                        <Space>
                                            <EnvironmentOutlined />
                                            {robot.farmLocation}
                                        </Space>
                                    </Descriptions.Item>
                                    <Descriptions.Item label="마지막 접속">{robot.lastSeen}</Descriptions.Item>
                                    <Descriptions.Item label="총 가동시간">{robot.totalWorkTime}</Descriptions.Item>
                                    <Descriptions.Item label="오늘 가동시간">{robot.todayWorkTime}</Descriptions.Item>
                                    <Descriptions.Item label="등록일">{robot.createdAt}</Descriptions.Item>
                                    <Descriptions.Item label="최종 수정일">{robot.updatedAt}</Descriptions.Item>
                                </Descriptions>
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>

            <Row gutter={16} style={{ marginTop: 16 }}>
                <Col span={8}>
                    <Card>
                        <Statistic
                            title="배터리 잔량"
                            value={robot.batteryLevel}
                            suffix="%"
                            valueStyle={{ 
                                color: robot.batteryLevel > 50 ? '#52c41a' : robot.batteryLevel > 20 ? '#faad14' : '#ff4d4f' 
                            }}
                        />
                        <Progress
                            percent={robot.batteryLevel}
                            strokeColor={robot.batteryLevel > 50 ? '#52c41a' : robot.batteryLevel > 20 ? '#faad14' : '#ff4d4f'}
                            style={{ marginTop: 16 }}
                            showInfo={false}
                        />
                    </Card>
                </Col>
                <Col span={16}>
                    <Card title="환경 센서 데이터">
                        <Row gutter={16}>
                            <Col span={8}>
                                <Statistic
                                    title="온도"
                                    value={robot.temperature}
                                    suffix="°C"
                                    valueStyle={{ color: '#ff7875' }}
                                />
                            </Col>
                            <Col span={8}>
                                <Statistic
                                    title="습도"
                                    value={robot.humidity}
                                    suffix="%"
                                    valueStyle={{ color: '#1890ff' }}
                                />
                            </Col>
                            <Col span={8}>
                                <Statistic
                                    title="암모니아"
                                    value={robot.ammonia}
                                    suffix="ppm"
                                    valueStyle={{ color: '#52c41a' }}
                                />
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>

            <Row gutter={16} style={{ marginTop: 16 }}>
                <Col span={12}>
                    <Card title="작업 기록">
                        <Timeline>
                            {workLogs.map(log => (
                                <Timeline.Item
                                    key={log.id}
                                    color={log.status === 'completed' ? 'green' : log.status === 'in_progress' ? 'blue' : 'red'}
                                >
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                            <strong>{log.task}</strong>
                                            {getWorkLogStatusBadge(log.status)}
                                        </div>
                                        <div style={{ fontSize: '12px', color: '#666', marginTop: 4 }}>
                                            구역: {log.area}
                                        </div>
                                        <div style={{ fontSize: '12px', color: '#666' }}>
                                            시작: {log.startTime}
                                        </div>
                                        {log.endTime && (
                                            <div style={{ fontSize: '12px', color: '#666' }}>
                                                종료: {log.endTime}
                                            </div>
                                        )}
                                    </div>
                                </Timeline.Item>
                            ))}
                        </Timeline>
                    </Card>
                </Col>
                <Col span={12}>
                    <Card title="로봇 설정">
                        <Space direction="vertical" style={{ width: '100%' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Text>자동 충전</Text>
                                <Switch defaultChecked />
                            </div>
                            <Divider />
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Text>야간 작업 모드</Text>
                                <Switch />
                            </div>
                            <Divider />
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Text>소음 저감 모드</Text>
                                <Switch defaultChecked />
                            </div>
                            <Divider />
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Text>긴급 알림</Text>
                                <Switch defaultChecked />
                            </div>
                            <Divider />
                            <Button
                                type="primary"
                                icon={<SettingOutlined />}
                                style={{ width: '100%', marginTop: 16 }}
                            >
                                고급 설정
                            </Button>
                        </Space>
                    </Card>
                </Col>
            </Row>

            <Row gutter={16} style={{ marginTop: 16 }}>
                <Col span={24}>
                    <Card
                        title={
                            <Space>
                                <ToolOutlined />
                                <span>유지보수 기록</span>
                            </Space>
                        }
                    >
                        <Table
                            dataSource={maintenanceRecords}
                            rowKey="id"
                            pagination={{ pageSize: 5 }}
                            size="small"
                            onRow={(record) => ({
                                onClick: () => navigate(`/maintenance/${record.id}`),
                                style: { cursor: 'pointer' }
                            })}
                            columns={[
                                {
                                    title: '날짜',
                                    dataIndex: 'date',
                                    key: 'date',
                                    width: 120,
                                    sorter: (a, b) => a.date.localeCompare(b.date),
                                    defaultSortOrder: 'descend'
                                },
                                {
                                    title: '유형',
                                    dataIndex: 'type',
                                    key: 'type',
                                    width: 120
                                },
                                {
                                    title: '내용',
                                    dataIndex: 'description',
                                    key: 'description'
                                },
                                {
                                    title: '담당자',
                                    dataIndex: 'technician',
                                    key: 'technician',
                                    width: 100
                                },
                                {
                                    title: '비용',
                                    dataIndex: 'cost',
                                    key: 'cost',
                                    width: 110,
                                    render: (cost) => cost || '-'
                                },
                                {
                                    title: '상태',
                                    dataIndex: 'status',
                                    key: 'status',
                                    width: 90,
                                    render: (status) => getMaintenanceStatusBadge(status),
                                    filters: [
                                        { text: '완료', value: 'completed' },
                                        { text: '예정', value: 'scheduled' },
                                        { text: '진행중', value: 'in_progress' }
                                    ],
                                    onFilter: (value, record) => record.status === value
                                }
                            ]}
                        />
                    </Card>
                </Col>
            </Row>

            <Modal
                title="로봇 제어"
                open={controlModalVisible}
                onOk={executeRobotAction}
                onCancel={() => setControlModalVisible(false)}
                okText="실행"
                cancelText="취소"
            >
                <p>로봇에 <strong>{selectedAction}</strong> 명령을 전송하시겠습니까?</p>
                <Alert
                    message="주의"
                    description="로봇 제어 명령은 실제 하드웨어에 영향을 줄 수 있습니다."
                    type="warning"
                    showIcon
                    style={{ marginTop: 16 }}
                />
            </Modal>
        </div>
    );
};

export default RobotDetail;