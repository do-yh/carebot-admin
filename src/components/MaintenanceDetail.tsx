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
    Typography,
    Spin,
    Modal,
    Alert,
    Form,
    Input,
    Select,
    message
} from 'antd';
import {
    ArrowLeftOutlined,
    ToolOutlined,
    UserOutlined,
    ClockCircleOutlined,
    CheckCircleOutlined,
    EditOutlined,
    DeleteOutlined,
    DollarOutlined,
    CalendarOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;
const { Option } = Select;

interface MaintenanceRecord {
    id: string;
    date: string;
    type: string;
    description: string;
    technician: string;
    status: 'completed' | 'scheduled' | 'in_progress';
    cost?: string;
    robotId?: string;
    robotName?: string;
}

const MaintenanceDetail: React.FC = () => {
    const { maintenanceId } = useParams<{ maintenanceId: string }>();
    const navigate = useNavigate();
    const [maintenance, setMaintenance] = useState<MaintenanceRecord | null>(null);
    const [loading, setLoading] = useState(true);
    const [editModalVisible, setEditModalVisible] = useState(false);
    const [form] = Form.useForm();

    const sampleMaintenances: MaintenanceRecord[] = [
        {
            id: '1',
            date: '2024-01-10',
            type: '정기 점검',
            description: '배터리 상태 점검 및 센서 캘리브레이션',
            technician: '김기술',
            status: 'completed',
            cost: '150,000원',
            robotId: 'robot001',
            robotName: 'CareBot-001'
        },
        {
            id: '2',
            date: '2024-01-05',
            type: '부품 교체',
            description: '구동 모터 베어링 교체',
            technician: '이정비',
            status: 'completed',
            cost: '320,000원',
            robotId: 'robot001',
            robotName: 'CareBot-001'
        },
        {
            id: '3',
            date: '2023-12-20',
            type: '소프트웨어 업데이트',
            description: '펌웨어 v2.1.3 업데이트',
            technician: '박개발',
            status: 'completed',
            cost: '무료',
            robotId: 'robot001',
            robotName: 'CareBot-001'
        },
        {
            id: '4',
            date: '2023-12-15',
            type: '긴급 수리',
            description: '센서 모듈 고장 수리',
            technician: '최수리',
            status: 'completed',
            cost: '280,000원',
            robotId: 'robot001',
            robotName: 'CareBot-001'
        },
        {
            id: '5',
            date: '2024-01-25',
            type: '정기 점검',
            description: '분기별 종합 점검',
            technician: '김기술',
            status: 'scheduled',
            robotId: 'robot001',
            robotName: 'CareBot-001'
        }
    ];

    const loadMaintenanceData = async () => {
        try {
            setLoading(true);
            const foundMaintenance = sampleMaintenances.find(m => m.id === maintenanceId);
            if (foundMaintenance) {
                setMaintenance(foundMaintenance);
                form.setFieldsValue(foundMaintenance);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (maintenanceId) {
            void loadMaintenanceData();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [maintenanceId]);

    const getStatusBadge = (status: MaintenanceRecord['status']) => {
        const statusMap = {
            completed: { color: 'green', text: '완료', icon: <CheckCircleOutlined /> },
            scheduled: { color: 'blue', text: '예정', icon: <ClockCircleOutlined /> },
            in_progress: { color: 'orange', text: '진행중', icon: <ToolOutlined /> }
        };
        const { color, text, icon } = statusMap[status] || { color: 'default', text: status, icon: null };
        return (
            <Tag color={color} icon={icon}>
                {text}
            </Tag>
        );
    };

    const handleEdit = () => {
        setEditModalVisible(true);
    };

    const handleDelete = () => {
        Modal.confirm({
            title: '유지보수 기록 삭제',
            content: '정말로 이 유지보수 기록을 삭제하시겠습니까?',
            okText: '삭제',
            okType: 'danger',
            cancelText: '취소',
            onOk: () => {
                message.success('유지보수 기록이 삭제되었습니다.');
                navigate(-1);
            }
        });
    };

    const handleUpdate = async (values: Partial<MaintenanceRecord>) => {
        try {
            if (maintenance) {
                setMaintenance({ ...maintenance, ...values });
                message.success('유지보수 정보가 수정되었습니다.');
                setEditModalVisible(false);
            }
        } catch (error) {
            message.error('수정 중 오류가 발생했습니다.');
        }
    };

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '50px' }}>
                <Spin size="large" />
            </div>
        );
    }

    if (!maintenance) {
        return (
            <div style={{ textAlign: 'center', padding: '50px' }}>
                <Text>유지보수 기록을 찾을 수 없습니다.</Text>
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
                    <Title level={2} style={{ margin: 0 }}>유지보수 상세 정보</Title>
                </Space>
                <Space>
                    <Button icon={<EditOutlined />} onClick={handleEdit}>
                        수정
                    </Button>
                    <Button danger icon={<DeleteOutlined />} onClick={handleDelete}>
                        삭제
                    </Button>
                </Space>
            </div>

            {maintenance.status === 'scheduled' && (
                <Alert
                    message="예정된 유지보수"
                    description="이 유지보수는 아직 진행되지 않았습니다."
                    type="info"
                    showIcon
                    style={{ marginBottom: 16 }}
                />
            )}

            {maintenance.status === 'in_progress' && (
                <Alert
                    message="진행 중인 유지보수"
                    description="이 유지보수가 현재 진행 중입니다."
                    type="warning"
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
                                    <ToolOutlined style={{ color: '#1890ff' }} />
                                    <div style={{ marginTop: 8, fontSize: '14px' }}>
                                        {getStatusBadge(maintenance.status)}
                                    </div>
                                </div>
                            </Col>
                            <Col span={20}>
                                <Descriptions title="유지보수 정보" bordered column={2}>
                                    <Descriptions.Item label="유지보수 내용" span={2}>
                                        <Paragraph style={{ margin: 0 }}>{maintenance.description}</Paragraph>
                                    </Descriptions.Item>
                                    <Descriptions.Item label="유지보수 일시">
                                        <Space>
                                            <CalendarOutlined />
                                            {maintenance.date}
                                        </Space>
                                    </Descriptions.Item>
                                    <Descriptions.Item label="작업 유형">
                                        {maintenance.type}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="유지보수 담당자">
                                        <Space>
                                            <UserOutlined />
                                            {maintenance.technician}
                                        </Space>
                                    </Descriptions.Item>
                                    <Descriptions.Item label="비용">
                                        <Space>
                                            <DollarOutlined />
                                            <Text strong>{maintenance.cost || '-'}</Text>
                                        </Space>
                                    </Descriptions.Item>
                                    <Descriptions.Item label="상태">
                                        {getStatusBadge(maintenance.status)}
                                    </Descriptions.Item>
                                    <Descriptions.Item label="로봇">
                                        {maintenance.robotName || '-'}
                                    </Descriptions.Item>
                                </Descriptions>
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>

            <Modal
                title="유지보수 정보 수정"
                open={editModalVisible}
                onCancel={() => setEditModalVisible(false)}
                footer={null}
                width={600}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleUpdate}
                >
                    <Form.Item
                        label="유지보수 내용"
                        name="description"
                        rules={[{ required: true, message: '유지보수 내용을 입력하세요!' }]}
                    >
                        <TextArea rows={4} />
                    </Form.Item>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="유지보수 일시"
                                name="date"
                                rules={[{ required: true, message: '유지보수 일시를 입력하세요!' }]}
                            >
                                <Input type="date" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="작업 유형"
                                name="type"
                                rules={[{ required: true, message: '작업 유형을 입력하세요!' }]}
                            >
                                <Input />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="유지보수 담당자"
                                name="technician"
                                rules={[{ required: true, message: '담당자를 입력하세요!' }]}
                            >
                                <Input />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="비용"
                                name="cost"
                            >
                                <Input />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Form.Item
                        label="상태"
                        name="status"
                    >
                        <Select>
                            <Option value="scheduled">예정</Option>
                            <Option value="in_progress">진행중</Option>
                            <Option value="completed">완료</Option>
                        </Select>
                    </Form.Item>
                    <Form.Item>
                        <Space>
                            <Button type="primary" htmlType="submit">
                                저장
                            </Button>
                            <Button onClick={() => setEditModalVisible(false)}>
                                취소
                            </Button>
                        </Space>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default MaintenanceDetail;