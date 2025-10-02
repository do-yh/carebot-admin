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
    Table,
    Input,
    Select,
    DatePicker,
    Form,
    Tabs
} from 'antd';
import {
    ArrowLeftOutlined,
    HomeOutlined,
    EnvironmentOutlined,
    ClockCircleOutlined,
    SettingOutlined,
    WarningOutlined,
    CheckCircleOutlined,
    RobotOutlined,
    EyeOutlined,
    UserOutlined,
    PhoneOutlined,
    PlusOutlined
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;
const { RangePicker } = DatePicker;
const { TabPane } = Tabs;

interface Farm {
    id: string;
    name: string;
    location: string;
    address: string;
    status: 'active' | 'inactive' | 'maintenance' | 'error';
    area: number;
    cropType: string;
    robotCount: number;
    activeRobots: number;
    temperature: number;
    humidity: number;
    soilMoisture: number;
    lastInspection: string;
    ownerName: string;
    ownerPhone: string;
    manager: string;
    phone: string;
    establishedDate: string;
    totalHarvest: string;
    monthlyHarvest: string;
    efficiency: number;
    livestockCount: number;
}

interface Robot {
    id: string;
    name: string;
    model: string;
    status: 'online' | 'offline' | 'maintenance' | 'error';
    batteryLevel: number;
    taskStatus: 'idle' | 'working' | 'charging' | 'error';
    location: string;
    lastActive: string;
    purchaseDate: string;
    warrantyExpiry: string;
    serialNumber: string;
}

interface MaintenanceRecord {
    id: string;
    robotId: string;
    robotName: string;
    type: 'scheduled' | 'repair' | 'upgrade';
    description: string;
    date: string;
    status: 'completed' | 'in_progress' | 'scheduled';
    technician: string;
    cost: number;
}

interface Inquiry {
    id: string;
    title: string;
    type: 'technical' | 'billing' | 'general' | 'complaint';
    status: 'open' | 'in_progress' | 'resolved' | 'closed';
    priority: 'low' | 'medium' | 'high' | 'urgent';
    createdDate: string;
    lastUpdated: string;
    assignedTo?: string;
    description: string;
}

interface ActivityLog {
    id: string;
    activity: string;
    timestamp: string;
    status: 'completed' | 'in_progress' | 'error';
    details: string;
}

const FarmDetail: React.FC = () => {
    const { farmId } = useParams<{ farmId: string }>();
    const navigate = useNavigate();
    const [farm, setFarm] = useState<Farm | null>(null);
    const [loading, setLoading] = useState(true);
    const [controlModalVisible, setControlModalVisible] = useState(false);
    const [selectedAction, setSelectedAction] = useState<string>('');
    const [robotModalVisible, setRobotModalVisible] = useState(false);
    const [robotFilter, setRobotFilter] = useState<string>('all');
    const [robotSearchText, setRobotSearchText] = useState('');
    const [maintenanceFilter, setMaintenanceFilter] = useState<string>('all');
    const [inquiryFilter, setInquiryFilter] = useState<string>('all');
    const [inquiryStatusFilter, setInquiryStatusFilter] = useState<string>('all');
    const [inquirySearchText, setInquirySearchText] = useState('');
    const [newRobotForm] = Form.useForm();

    const sampleFarms: Farm[] = [
        {
            id: 'farm001',
            name: '스마트 농장 A',
            location: '경기도 화성시',
            address: '경기도 화성시 동탄면 농장로 123',
            status: 'active',
            area: 2500,
            cropType: '토마토',
            robotCount: 3,
            activeRobots: 2,
            temperature: 24.5,
            humidity: 65,
            soilMoisture: 75,
            lastInspection: '2024-01-15 10:30:00',
            ownerName: '김농장주',
            ownerPhone: '010-1111-2222',
            manager: '김농장',
            phone: '010-1234-5678',
            establishedDate: '2023-03-15',
            totalHarvest: '15,420kg',
            monthlyHarvest: '1,280kg',
            efficiency: 92,
            livestockCount: 1200
        },
        {
            id: 'farm002',
            name: '스마트 농장 B',
            location: '경기도 평택시',
            address: '경기도 평택시 서탄면 농업로 456',
            status: 'active',
            area: 3200,
            cropType: '딸기',
            robotCount: 4,
            activeRobots: 4,
            temperature: 22.8,
            humidity: 70,
            soilMoisture: 82,
            lastInspection: '2024-01-14 16:45:00',
            ownerName: '이농장주',
            ownerPhone: '010-2222-3333',
            manager: '이농부',
            phone: '010-2345-6789',
            establishedDate: '2023-01-20',
            totalHarvest: '8,950kg',
            monthlyHarvest: '890kg',
            efficiency: 88,
            livestockCount: 800
        },
        {
            id: 'farm003',
            name: '스마트 농장 C',
            location: '충청남도 천안시',
            address: '충청남도 천안시 동남구 농장길 789',
            status: 'maintenance',
            area: 1800,
            cropType: '상추',
            robotCount: 2,
            activeRobots: 1,
            temperature: 23.2,
            humidity: 68,
            soilMoisture: 45,
            lastInspection: '2024-01-13 14:20:00',
            ownerName: '박농장주',
            ownerPhone: '010-3333-4444',
            manager: '박재배',
            phone: '010-3456-7890',
            establishedDate: '2023-05-10',
            totalHarvest: '6,720kg',
            monthlyHarvest: '560kg',
            efficiency: 75,
            livestockCount: 500
        }
    ];

    const farmRobots: Robot[] = [
        {
            id: 'robot001',
            name: 'CareBot-001',
            model: 'CB-Pro-2024',
            status: 'online',
            batteryLevel: 85,
            taskStatus: 'working',
            location: 'A동 1구역',
            lastActive: '2024-01-15 14:30:25',
            purchaseDate: '2023-03-20',
            warrantyExpiry: '2025-03-20',
            serialNumber: 'CB001-20230320'
        },
        {
            id: 'robot002',
            name: 'CareBot-002',
            model: 'CB-Standard-2024',
            status: 'offline',
            batteryLevel: 12,
            taskStatus: 'charging',
            location: 'A동 2구역',
            lastActive: '2024-01-15 09:15:10',
            purchaseDate: '2023-04-10',
            warrantyExpiry: '2025-04-10',
            serialNumber: 'CB002-20230410'
        },
        {
            id: 'robot003',
            name: 'CareBot-003',
            model: 'CB-Pro-2024',
            status: 'online',
            batteryLevel: 67,
            taskStatus: 'idle',
            location: 'B동 1구역',
            lastActive: '2024-01-15 14:28:45',
            purchaseDate: '2023-06-15',
            warrantyExpiry: '2025-06-15',
            serialNumber: 'CB003-20230615'
        }
    ];

    const maintenanceRecords: MaintenanceRecord[] = [
        {
            id: 'maint001',
            robotId: 'robot001',
            robotName: 'CareBot-001',
            type: 'scheduled',
            description: '정기 점검 및 청소',
            date: '2024-01-10',
            status: 'completed',
            technician: '김기술자',
            cost: 150000
        },
        {
            id: 'maint002',
            robotId: 'robot002',
            robotName: 'CareBot-002',
            type: 'repair',
            description: '배터리 교체 및 센서 수리',
            date: '2024-01-05',
            status: 'completed',
            technician: '이수리자',
            cost: 320000
        },
        {
            id: 'maint003',
            robotId: 'robot003',
            robotName: 'CareBot-003',
            type: 'upgrade',
            description: '소프트웨어 업그레이드 v2.1.3',
            date: '2024-01-12',
            status: 'completed',
            technician: '박업그레이드',
            cost: 80000
        },
        {
            id: 'maint004',
            robotId: 'robot001',
            robotName: 'CareBot-001',
            type: 'scheduled',
            description: '월례 점검 예정',
            date: '2024-02-10',
            status: 'scheduled',
            technician: '김기술자',
            cost: 150000
        }
    ];

    const inquiries: Inquiry[] = [
        {
            id: 'inq001',
            title: '로봇 오류 문제 해결 요청',
            type: 'technical',
            status: 'in_progress',
            priority: 'high',
            createdDate: '2024-01-14',
            lastUpdated: '2024-01-15',
            assignedTo: '김기술자',
            description: 'CareBot-002가 주기적으로 오류를 발생시키고 있습니다.'
        },
        {
            id: 'inq002',
            title: '월간 유지보수 비용 문의',
            type: 'billing',
            status: 'resolved',
            priority: 'medium',
            createdDate: '2024-01-10',
            lastUpdated: '2024-01-12',
            assignedTo: '이청구자',
            description: '지난달 유지보수 비용이 예상보다 높게 청구되었습니다.'
        },
        {
            id: 'inq003',
            title: '새로운 로봇 추가 구매 상담',
            type: 'general',
            status: 'open',
            priority: 'low',
            createdDate: '2024-01-13',
            lastUpdated: '2024-01-13',
            description: '농장 확장에 따른 추가 로봇 구매를 검토 중입니다.'
        },
        {
            id: 'inq004',
            title: '서비스 지연 및 불만 사항',
            type: 'complaint',
            status: 'closed',
            priority: 'urgent',
            createdDate: '2024-01-08',
            lastUpdated: '2024-01-11',
            assignedTo: '박고객서비스',
            description: '예정된 유지보수 시간이 지연되어 농장 운영에 차질이 발생했습니다.'
        }
    ];

    const activityLogs: ActivityLog[] = [
        {
            id: '1',
            activity: '자동 급수 시스템 가동',
            timestamp: '2024-01-15 14:00:00',
            status: 'completed',
            details: 'A동 전체 구역 급수 완료'
        },
        {
            id: '2',
            activity: '환경 데이터 수집',
            timestamp: '2024-01-15 13:30:00',
            status: 'in_progress',
            details: '온도, 습도, 토양수분 측정 중'
        },
        {
            id: '3',
            activity: '해충 모니터링',
            timestamp: '2024-01-15 12:00:00',
            status: 'completed',
            details: '해충 발견되지 않음'
        },
        {
            id: '4',
            activity: '시설 점검',
            timestamp: '2024-01-15 11:00:00',
            status: 'error',
            details: 'B동 환기 시스템 오류 발견'
        }
    ];

    const loadFarmData = async () => {
        try {
            setLoading(true);
            const foundFarm = sampleFarms.find(f => f.id === farmId);
            if (foundFarm) {
                setFarm(foundFarm);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (farmId) {
            loadFarmData();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [farmId]);

    const getStatusBadge = (status: Farm['status']) => {
        const statusMap = {
            active: { color: 'green', text: '운영중' },
            inactive: { color: 'orange', text: '비활성' },
            maintenance: { color: 'blue', text: '점검중' },
            error: { color: 'red', text: '문제발생' }
        };
        const { color, text } = statusMap[status] || { color: 'default', text: status };
        return <Tag color={color}>{text}</Tag>;
    };

    const getRobotStatusBadge = (status: Robot['status']) => {
        const statusMap = {
            online: { color: 'green', text: '온라인' },
            offline: { color: 'orange', text: '오프라인' },
            maintenance: { color: 'blue', text: '점검중' },
            error: { color: 'red', text: '오류' }
        };
        const { color, text } = statusMap[status] || { color: 'default', text: status };
        return <Tag color={color}>{text}</Tag>;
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

    const getActivityStatusBadge = (status: ActivityLog['status']) => {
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

    const handleFarmControl = (action: string) => {
        setSelectedAction(action);
        setControlModalVisible(true);
    };

    const executeFarmAction = () => {
        Modal.success({
            title: '명령 실행됨',
            content: `농장에 ${selectedAction} 명령을 전송했습니다.`,
        });
        setControlModalVisible(false);
    };

    const handleAddRobot = () => {
        setRobotModalVisible(true);
    };

    const handleRobotRegistration = (values: any) => {
        console.log('새 로봇 등록:', values);
        Modal.success({
            title: '로봇 등록 완료',
            content: '새 로봇이 성공적으로 등록되었습니다.',
        });
        setRobotModalVisible(false);
        newRobotForm.resetFields();
    };

    const filteredRobots = farmRobots.filter(robot => {
        const matchesSearch = robot.name.toLowerCase().includes(robotSearchText.toLowerCase()) ||
                            robot.model.toLowerCase().includes(robotSearchText.toLowerCase()) ||
                            robot.serialNumber.toLowerCase().includes(robotSearchText.toLowerCase());
        const matchesFilter = robotFilter === 'all' || robot.status === robotFilter;
        return matchesSearch && matchesFilter;
    });

    const filteredMaintenance = maintenanceRecords.filter(record => {
        return maintenanceFilter === 'all' || record.status === maintenanceFilter;
    });

    const filteredInquiries = inquiries.filter(inquiry => {
        const matchesSearch = inquiry.title.toLowerCase().includes(inquirySearchText.toLowerCase()) ||
                            inquiry.description.toLowerCase().includes(inquirySearchText.toLowerCase());
        const matchesTypeFilter = inquiryFilter === 'all' || inquiry.type === inquiryFilter;
        const matchesStatusFilter = inquiryStatusFilter === 'all' || inquiry.status === inquiryStatusFilter;
        return matchesSearch && matchesTypeFilter && matchesStatusFilter;
    });

    const robotColumns: ColumnsType<Robot> = [
        {
            title: '로봇명',
            dataIndex: 'name',
            key: 'name',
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
            key: 'model'
        },
        {
            title: '시리얼 번호',
            dataIndex: 'serialNumber',
            key: 'serialNumber',
            render: (text) => <Text code>{text}</Text>
        },
        {
            title: '구매일',
            dataIndex: 'purchaseDate',
            key: 'purchaseDate'
        },
        {
            title: '보증 만료일',
            dataIndex: 'warrantyExpiry',
            key: 'warrantyExpiry',
            render: (date) => {
                const isExpiringSoon = new Date(date) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
                return (
                    <Text type={isExpiringSoon ? 'warning' : 'secondary'}>
                        {date}
                    </Text>
                );
            }
        },
        {
            title: '상태',
            dataIndex: 'status',
            key: 'status',
            render: (status) => getRobotStatusBadge(status)
        },
        {
            title: '배터리',
            dataIndex: 'batteryLevel',
            key: 'batteryLevel',
            render: (level) => (
                <Space>
                    <Text>{level}%</Text>
                    <Progress
                        percent={level}
                        size="small"
                        showInfo={false}
                        strokeColor={level > 50 ? '#52c41a' : level > 20 ? '#faad14' : '#ff4d4f'}
                    />
                </Space>
            )
        },
        {
            title: '작업 상태',
            dataIndex: 'taskStatus',
            key: 'taskStatus',
            render: (taskStatus) => getTaskStatusBadge(taskStatus)
        },
        {
            title: '위치',
            dataIndex: 'location',
            key: 'location'
        },
        {
            title: '제어',
            key: 'actions',
            render: (_, record) => (
                <Button
                    size="small"
                    icon={<EyeOutlined />}
                    onClick={() => navigate(`/robots/${record.id}`)}
                >
                    상세보기
                </Button>
            )
        }
    ];

    const maintenanceColumns: ColumnsType<MaintenanceRecord> = [
        {
            title: '로봇명',
            dataIndex: 'robotName',
            key: 'robotName'
        },
        {
            title: '유형',
            dataIndex: 'type',
            key: 'type',
            render: (type: string) => {
                const typeMap: Record<string, { color: string; text: string }> = {
                    scheduled: { color: 'blue', text: '정기점검' },
                    repair: { color: 'orange', text: '수리' },
                    upgrade: { color: 'green', text: '업그레이드' }
                };
                const { color, text } = typeMap[type] || { color: 'default', text: type };
                return <Tag color={color}>{text}</Tag>;
            }
        },
        {
            title: '설명',
            dataIndex: 'description',
            key: 'description'
        },
        {
            title: '일시',
            dataIndex: 'date',
            key: 'date',
            sorter: (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
        },
        {
            title: '상태',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => {
                const statusMap: Record<string, { color: string; text: string }> = {
                    completed: { color: 'green', text: '완료' },
                    in_progress: { color: 'blue', text: '진행중' },
                    scheduled: { color: 'orange', text: '예정' }
                };
                const { color, text } = statusMap[status] || { color: 'default', text: status };
                return <Tag color={color}>{text}</Tag>;
            }
        },
        {
            title: '담당자',
            dataIndex: 'technician',
            key: 'technician'
        },
        {
            title: '비용',
            dataIndex: 'cost',
            key: 'cost',
            render: (cost) => `${cost.toLocaleString()}원`
        }
    ];

    const inquiryColumns: ColumnsType<Inquiry> = [
        {
            title: '제목',
            dataIndex: 'title',
            key: 'title',
            render: (text) => (
                <Text style={{ cursor: 'pointer', color: '#1890ff' }}>
                    {text}
                </Text>
            )
        },
        {
            title: '유형',
            dataIndex: 'type',
            key: 'type',
            render: (type: string) => {
                const typeMap: Record<string, { color: string; text: string }> = {
                    technical: { color: 'blue', text: '기술' },
                    billing: { color: 'green', text: '청구' },
                    general: { color: 'default', text: '일반' },
                    complaint: { color: 'red', text: '불만' }
                };
                const { color, text } = typeMap[type] || { color: 'default', text: type };
                return <Tag color={color}>{text}</Tag>;
            }
        },
        {
            title: '상태',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => {
                const statusMap: Record<string, { color: string; text: string }> = {
                    open: { color: 'red', text: '접수' },
                    in_progress: { color: 'blue', text: '처리중' },
                    resolved: { color: 'green', text: '해결' },
                    closed: { color: 'default', text: '종료' }
                };
                const { color, text } = statusMap[status] || { color: 'default', text: status };
                return <Tag color={color}>{text}</Tag>;
            }
        },
        {
            title: '우선순위',
            dataIndex: 'priority',
            key: 'priority',
            render: (priority: string) => {
                const priorityMap: Record<string, { color: string; text: string }> = {
                    low: { color: 'green', text: '낮음' },
                    medium: { color: 'orange', text: '보통' },
                    high: { color: 'red', text: '높음' },
                    urgent: { color: 'magenta', text: '긴급' }
                };
                const { color, text } = priorityMap[priority] || { color: 'default', text: priority };
                return <Tag color={color}>{text}</Tag>;
            }
        },
        {
            title: '생성일',
            dataIndex: 'createdDate',
            key: 'createdDate',
            sorter: (a, b) => new Date(a.createdDate).getTime() - new Date(b.createdDate).getTime()
        },
        {
            title: '담당자',
            dataIndex: 'assignedTo',
            key: 'assignedTo',
            render: (assignedTo) => assignedTo || '-'
        }
    ];

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '50px' }}>
                <Spin size="large" />
            </div>
        );
    }

    if (!farm) {
        return (
            <div style={{ textAlign: 'center', padding: '50px' }}>
                <Text>농장을 찾을 수 없습니다.</Text>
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
                    <Title level={2} style={{ margin: 0 }}>농장 상세 정보</Title>
                </Space>
                <Space>
                    <Button type="primary" onClick={() => handleFarmControl('활성화')}>
                        활성화
                    </Button>
                    <Button onClick={() => handleFarmControl('비활성화')}>
                        비활성화
                    </Button>
                    <Button onClick={() => handleFarmControl('점검모드')}>
                        점검모드
                    </Button>
                </Space>
            </div>

            {farm.status === 'error' && (
                <Alert
                    message="농장 오류"
                    description="농장에 문제가 발생했습니다. 점검이 필요합니다."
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
                                    <HomeOutlined style={{ color: '#1890ff' }} />
                                    <div style={{ marginTop: 8, fontSize: '14px' }}>
                                        {getStatusBadge(farm.status)}
                                        <div style={{ marginTop: 4 }}>
                                            <Tag color="green">{farm.cropType}</Tag>
                                        </div>
                                    </div>
                                </div>
                            </Col>
                            <Col span={20}>
                                <Descriptions title="기본 정보" bordered column={2}>
                                    <Descriptions.Item label="농장 ID">{farm.id}</Descriptions.Item>
                                    <Descriptions.Item label="농장명">{farm.name}</Descriptions.Item>
                                    <Descriptions.Item label="농장주 이름">
                                        <Space>
                                            <UserOutlined />
                                            {farm.ownerName}
                                        </Space>
                                    </Descriptions.Item>
                                    <Descriptions.Item label="농장주 연락처">
                                        <Space>
                                            <PhoneOutlined />
                                            {farm.ownerPhone}
                                        </Space>
                                    </Descriptions.Item>
                                    <Descriptions.Item label="농장 주소" span={2}>
                                        <Space>
                                            <EnvironmentOutlined />
                                            {farm.address}
                                        </Space>
                                    </Descriptions.Item>
                                    <Descriptions.Item label="사육수">
                                        {farm.livestockCount.toLocaleString()}마리
                                    </Descriptions.Item>
                                    <Descriptions.Item label="상태">{getStatusBadge(farm.status)}</Descriptions.Item>
                                    <Descriptions.Item label="면적">{farm.area.toLocaleString()}㎡</Descriptions.Item>
                                    <Descriptions.Item label="재배 작물">
                                        <Tag color="green">{farm.cropType}</Tag>
                                    </Descriptions.Item>
                                    <Descriptions.Item label="관리자">{farm.manager}</Descriptions.Item>
                                    <Descriptions.Item label="관리자 연락처">{farm.phone}</Descriptions.Item>
                                    <Descriptions.Item label="설립일">{farm.establishedDate}</Descriptions.Item>
                                    <Descriptions.Item label="최근 점검">{farm.lastInspection}</Descriptions.Item>
                                    <Descriptions.Item label="총 수확량">{farm.totalHarvest}</Descriptions.Item>
                                    <Descriptions.Item label="월간 수확량">{farm.monthlyHarvest}</Descriptions.Item>
                                </Descriptions>
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>

            <Row gutter={16} style={{ marginTop: 16 }}>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="생산 효율성"
                            value={farm.efficiency}
                            suffix="%"
                            valueStyle={{
                                color: farm.efficiency > 80 ? '#52c41a' : farm.efficiency > 60 ? '#faad14' : '#ff4d4f'
                            }}
                        />
                        <Progress
                            percent={farm.efficiency}
                            strokeColor={farm.efficiency > 80 ? '#52c41a' : farm.efficiency > 60 ? '#faad14' : '#ff4d4f'}
                            style={{ marginTop: 16 }}
                            showInfo={false}
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="토양 수분"
                            value={farm.soilMoisture}
                            suffix="%"
                            valueStyle={{ color: '#1890ff' }}
                        />
                        <Progress
                            percent={farm.soilMoisture}
                            strokeColor="#1890ff"
                            style={{ marginTop: 16 }}
                            showInfo={false}
                        />
                    </Card>
                </Col>
                <Col span={12}>
                    <Card title="환경 센서 데이터">
                        <Row gutter={16}>
                            <Col span={8}>
                                <Statistic
                                    title="온도"
                                    value={farm.temperature}
                                    suffix="°C"
                                    valueStyle={{ color: '#ff7875' }}
                                />
                            </Col>
                            <Col span={8}>
                                <Statistic
                                    title="습도"
                                    value={farm.humidity}
                                    suffix="%"
                                    valueStyle={{ color: '#1890ff' }}
                                />
                            </Col>
                            <Col span={8}>
                                <Statistic
                                    title="활성 로봇"
                                    value={`${farm.activeRobots}/${farm.robotCount}`}
                                    valueStyle={{ color: '#52c41a' }}
                                    prefix={<RobotOutlined />}
                                />
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>

            <Row gutter={16} style={{ marginTop: 16 }}>
                <Col span={24}>
                    <Card>
                        <Tabs defaultActiveKey="robots">
                            <TabPane tab="구매 로봇 목록" key="robots">
                                <div style={{ marginBottom: 16 }}>
                                    <Row gutter={16} align="middle">
                                        <Col flex="auto">
                                            <Search
                                                placeholder="로봇명, 모델, 시리얼 번호로 검색"
                                                allowClear
                                                value={robotSearchText}
                                                onChange={(e) => setRobotSearchText(e.target.value)}
                                                style={{ maxWidth: '300px' }}
                                            />
                                        </Col>
                                        <Col>
                                            <Select
                                                value={robotFilter}
                                                onChange={setRobotFilter}
                                                style={{ width: '120px' }}
                                            >
                                                <Option value="all">모든 상태</Option>
                                                <Option value="online">온라인</Option>
                                                <Option value="offline">오프라인</Option>
                                                <Option value="maintenance">점검중</Option>
                                                <Option value="error">오류</Option>
                                            </Select>
                                        </Col>
                                        <Col>
                                            <Button
                                                type="primary"
                                                icon={<PlusOutlined />}
                                                onClick={handleAddRobot}
                                            >
                                                로봇 등록
                                            </Button>
                                        </Col>
                                    </Row>
                                </div>
                                <Table
                                    columns={robotColumns}
                                    dataSource={filteredRobots}
                                    rowKey="id"
                                    pagination={{
                                        pageSize: 10,
                                        showSizeChanger: true,
                                        showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} 로봇`
                                    }}
                                    size="small"
                                />
                            </TabPane>

                            <TabPane tab="유지보수 이력" key="maintenance">
                                <div style={{ marginBottom: 16 }}>
                                    <Row gutter={16} align="middle">
                                        <Col>
                                            <Select
                                                value={maintenanceFilter}
                                                onChange={setMaintenanceFilter}
                                                style={{ width: '120px' }}
                                            >
                                                <Option value="all">모든 상태</Option>
                                                <Option value="completed">완료</Option>
                                                <Option value="in_progress">진행중</Option>
                                                <Option value="scheduled">예정</Option>
                                            </Select>
                                        </Col>
                                        <Col>
                                            <RangePicker
                                                placeholder={['시작일', '종료일']}
                                                style={{ width: '240px' }}
                                            />
                                        </Col>
                                    </Row>
                                </div>
                                <Table
                                    columns={maintenanceColumns}
                                    dataSource={filteredMaintenance}
                                    rowKey="id"
                                    pagination={{
                                        pageSize: 10,
                                        showSizeChanger: true,
                                        showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} 기록`
                                    }}
                                    size="small"
                                />
                            </TabPane>

                            <TabPane tab="문의 목록" key="inquiries">
                                <div style={{ marginBottom: 16 }}>
                                    <Row gutter={16} align="middle">
                                        <Col flex="auto">
                                            <Search
                                                placeholder="제목 또는 내용으로 검색"
                                                allowClear
                                                value={inquirySearchText}
                                                onChange={(e) => setInquirySearchText(e.target.value)}
                                                style={{ maxWidth: '300px' }}
                                            />
                                        </Col>
                                        <Col>
                                            <Select
                                                value={inquiryFilter}
                                                onChange={setInquiryFilter}
                                                style={{ width: '100px' }}
                                            >
                                                <Option value="all">모든 유형</Option>
                                                <Option value="technical">기술</Option>
                                                <Option value="billing">청구</Option>
                                                <Option value="general">일반</Option>
                                                <Option value="complaint">불만</Option>
                                            </Select>
                                        </Col>
                                        <Col>
                                            <Select
                                                value={inquiryStatusFilter}
                                                onChange={setInquiryStatusFilter}
                                                style={{ width: '100px' }}
                                            >
                                                <Option value="all">모든 상태</Option>
                                                <Option value="open">접수</Option>
                                                <Option value="in_progress">처리중</Option>
                                                <Option value="resolved">해결</Option>
                                                <Option value="closed">종료</Option>
                                            </Select>
                                        </Col>
                                    </Row>
                                </div>
                                <Table
                                    columns={inquiryColumns}
                                    dataSource={filteredInquiries}
                                    rowKey="id"
                                    pagination={{
                                        pageSize: 10,
                                        showSizeChanger: true,
                                        showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} 문의`
                                    }}
                                    size="small"
                                />
                            </TabPane>

                            <TabPane tab="활동 로그" key="activities">
                                <Timeline>
                                    {activityLogs.map(log => (
                                        <Timeline.Item
                                            key={log.id}
                                            color={log.status === 'completed' ? 'green' : log.status === 'in_progress' ? 'blue' : 'red'}
                                        >
                                            <div>
                                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                                    <strong>{log.activity}</strong>
                                                    {getActivityStatusBadge(log.status)}
                                                </div>
                                                <div style={{ fontSize: '12px', color: '#666', marginTop: 4 }}>
                                                    {log.details}
                                                </div>
                                                <div style={{ fontSize: '12px', color: '#666' }}>
                                                    {log.timestamp}
                                                </div>
                                            </div>
                                        </Timeline.Item>
                                    ))}
                                </Timeline>
                            </TabPane>
                        </Tabs>
                    </Card>
                </Col>
            </Row>

            <Row gutter={16} style={{ marginTop: 16 }}>
                <Col span={24}>
                    <Card title="농장 설정">
                        <Row gutter={16}>
                            <Col span={6}>
                                <Space direction="vertical" style={{ width: '100%' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Text>자동 급수</Text>
                                        <Switch defaultChecked />
                                    </div>
                                    <Divider />
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Text>자동 환기</Text>
                                        <Switch defaultChecked />
                                    </div>
                                </Space>
                            </Col>
                            <Col span={6}>
                                <Space direction="vertical" style={{ width: '100%' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Text>온도 제어</Text>
                                        <Switch defaultChecked />
                                    </div>
                                    <Divider />
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Text>해충 모니터링</Text>
                                        <Switch defaultChecked />
                                    </div>
                                </Space>
                            </Col>
                            <Col span={6}>
                                <Space direction="vertical" style={{ width: '100%' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Text>야간 조명</Text>
                                        <Switch />
                                    </div>
                                    <Divider />
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Text>긴급 알림</Text>
                                        <Switch defaultChecked />
                                    </div>
                                </Space>
                            </Col>
                            <Col span={6}>
                                <Button
                                    type="primary"
                                    icon={<SettingOutlined />}
                                    style={{ width: '100%' }}
                                >
                                    고급 설정
                                </Button>
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>

            <Modal
                title="농장 제어"
                open={controlModalVisible}
                onOk={executeFarmAction}
                onCancel={() => setControlModalVisible(false)}
                okText="실행"
                cancelText="취소"
            >
                <p>농장을 <strong>{selectedAction}</strong> 상태로 변경하시겠습니까?</p>
                <Alert
                    message="주의"
                    description="농장 제어 명령은 실제 시설에 영향을 줄 수 있습니다."
                    type="warning"
                    showIcon
                    style={{ marginTop: 16 }}
                />
            </Modal>

            <Modal
                title="새 로봇 등록"
                open={robotModalVisible}
                onCancel={() => {
                    setRobotModalVisible(false);
                    newRobotForm.resetFields();
                }}
                footer={null}
                width={600}
            >
                <Form
                    form={newRobotForm}
                    layout="vertical"
                    onFinish={handleRobotRegistration}
                >
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="로봇명"
                                name="name"
                                rules={[{ required: true, message: '로봇명을 입력하세요' }]}
                            >
                                <Input placeholder="예: CareBot-004" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="모델"
                                name="model"
                                rules={[{ required: true, message: '모델을 선택하세요' }]}
                            >
                                <Select placeholder="모델 선택">
                                    <Option value="CB-Pro-2024">CB-Pro-2024</Option>
                                    <Option value="CB-Standard-2024">CB-Standard-2024</Option>
                                    <Option value="CB-Basic-2024">CB-Basic-2024</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="시리얼 번호"
                                name="serialNumber"
                                rules={[{ required: true, message: '시리얼 번호를 입력하세요' }]}
                            >
                                <Input placeholder="예: CB004-20240115" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="구매일"
                                name="purchaseDate"
                                rules={[{ required: true, message: '구매일을 선택하세요' }]}
                            >
                                <DatePicker style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="보증 만료일"
                                name="warrantyExpiry"
                                rules={[{ required: true, message: '보증 만료일을 선택하세요' }]}
                            >
                                <DatePicker style={{ width: '100%' }} />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="설치 위치"
                                name="location"
                                rules={[{ required: true, message: '설치 위치를 입력하세요' }]}
                            >
                                <Input placeholder="예: A동 3구역" />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item>
                        <div style={{ textAlign: 'right' }}>
                            <Space>
                                <Button onClick={() => {
                                    setRobotModalVisible(false);
                                    newRobotForm.resetFields();
                                }}>
                                    취소
                                </Button>
                                <Button type="primary" htmlType="submit">
                                    등록
                                </Button>
                            </Space>
                        </div>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default FarmDetail;