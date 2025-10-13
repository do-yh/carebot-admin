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
    Timeline,
    Modal,
    Alert,
    Divider,
    Form,
    Input,
    Select,
    message
} from 'antd';
import {
    ArrowLeftOutlined,
    MessageOutlined,
    UserOutlined,
    ClockCircleOutlined,
    CheckCircleOutlined,
    WarningOutlined,
    EditOutlined,
    DeleteOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;
const { Option } = Select;

interface Consultation {
    id: string;
    patientName: string;
    topic: string;
    status: 'pending' | 'in-progress' | 'completed';
    date: string;
    duration: string;
    description: string;
}

interface ConsultationHistory {
    id: string;
    timestamp: string;
    action: string;
    description: string;
    user: string;
}

const ConsultationDetail: React.FC = () => {
    const { consultationId } = useParams<{ consultationId: string }>();
    const navigate = useNavigate();
    const [consultation, setConsultation] = useState<Consultation | null>(null);
    const [loading, setLoading] = useState(true);
    const [editModalVisible, setEditModalVisible] = useState(false);
    const [form] = Form.useForm();

    const sampleConsultations: Consultation[] = [
        { id: '1', patientName: '홍길동', topic: '건강 상담', status: 'pending', date: '2024-01-15', duration: '30분', description: '일반적인 건강 상담 요청' },
        { id: '2', patientName: '김영희', topic: '약물 상담', status: 'completed', date: '2024-01-14', duration: '25분', description: '복용 중인 약물에 대한 문의' },
        { id: '3', patientName: '이철수', topic: '증상 상담', status: 'in-progress', date: '2024-01-15', duration: '40분', description: '지속적인 증상에 대한 상담' },
        { id: '4', patientName: '박미영', topic: '예방 접종', status: 'pending', date: '2024-01-16', duration: '15분', description: '독감 예방접종 관련 문의' },
        { id: '5', patientName: '정수진', topic: '영양 상담', status: 'completed', date: '2024-01-13', duration: '35분', description: '다이어트 및 영양 관리 상담' },
    ];

    const consultationHistory: ConsultationHistory[] = [
        {
            id: '1',
            timestamp: '2024-01-15 10:30:00',
            action: '문의 생성',
            description: '새로운 문의가 접수되었습니다.',
            user: '시스템'
        },
        {
            id: '2',
            timestamp: '2024-01-15 11:00:00',
            action: '상태 변경',
            description: '대기 중 → 진행 중',
            user: '관리자'
        },
        {
            id: '3',
            timestamp: '2024-01-15 11:30:00',
            action: '메모 추가',
            description: '환자와 전화 상담 진행',
            user: '상담사 김철수'
        },
        {
            id: '4',
            timestamp: '2024-01-15 12:00:00',
            action: '상태 변경',
            description: '진행 중 → 완료',
            user: '상담사 김철수'
        }
    ];

    const loadConsultationData = async () => {
        try {
            setLoading(true);
            const foundConsultation = sampleConsultations.find(c => c.id === consultationId);
            if (foundConsultation) {
                setConsultation(foundConsultation);
                form.setFieldsValue(foundConsultation);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (consultationId) {
            void loadConsultationData();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [consultationId]);

    const getStatusBadge = (status: Consultation['status']) => {
        const statusMap = {
            pending: { color: 'orange', text: '대기 중', icon: <ClockCircleOutlined /> },
            'in-progress': { color: 'blue', text: '진행 중', icon: <MessageOutlined /> },
            completed: { color: 'green', text: '완료', icon: <CheckCircleOutlined /> }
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
            title: '문의 삭제',
            content: '정말로 이 문의를 삭제하시겠습니까?',
            okText: '삭제',
            okType: 'danger',
            cancelText: '취소',
            onOk: () => {
                message.success('문의가 삭제되었습니다.');
                navigate('/consultations');
            }
        });
    };

    const handleUpdate = async (values: Partial<Consultation>) => {
        try {
            if (consultation) {
                setConsultation({ ...consultation, ...values });
                message.success('문의 정보가 수정되었습니다.');
                setEditModalVisible(false);
            }
        } catch (error) {
            message.error('수정 중 오류가 발생했습니다.');
        }
    };

    const handleStatusChange = (newStatus: Consultation['status']) => {
        if (consultation) {
            setConsultation({ ...consultation, status: newStatus });
            message.success('문의 상태가 변경되었습니다.');
        }
    };

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '50px' }}>
                <Spin size="large" />
            </div>
        );
    }

    if (!consultation) {
        return (
            <div style={{ textAlign: 'center', padding: '50px' }}>
                <Text>문의를 찾을 수 없습니다.</Text>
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
                    <Title level={2} style={{ margin: 0 }}>문의 상세 정보</Title>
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

            {consultation.status === 'pending' && (
                <Alert
                    message="대기 중인 문의"
                    description="이 문의는 아직 처리되지 않았습니다."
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
                                    <MessageOutlined style={{ color: '#1890ff' }} />
                                    <div style={{ marginTop: 8, fontSize: '14px' }}>
                                        {getStatusBadge(consultation.status)}
                                    </div>
                                </div>
                            </Col>
                            <Col span={20}>
                                <Descriptions title="기본 정보" bordered column={2}>
                                    <Descriptions.Item label="문의 ID">{consultation.id}</Descriptions.Item>
                                    <Descriptions.Item label="환자명">
                                        <Space>
                                            <UserOutlined />
                                            {consultation.patientName}
                                        </Space>
                                    </Descriptions.Item>
                                    <Descriptions.Item label="문의 주제">{consultation.topic}</Descriptions.Item>
                                    <Descriptions.Item label="상태">{getStatusBadge(consultation.status)}</Descriptions.Item>
                                    <Descriptions.Item label="접수일">{consultation.date}</Descriptions.Item>
                                    <Descriptions.Item label="예상 소요 시간">{consultation.duration}</Descriptions.Item>
                                    <Descriptions.Item label="상세 내용" span={2}>
                                        <Paragraph>{consultation.description}</Paragraph>
                                    </Descriptions.Item>
                                </Descriptions>
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>

            <Row gutter={16} style={{ marginTop: 16 }}>
                <Col span={12}>
                    <Card title="상태 변경">
                        <Space direction="vertical" style={{ width: '100%' }}>
                            <Text>현재 상태: {getStatusBadge(consultation.status)}</Text>
                            <Divider />
                            <Select
                                style={{ width: '100%' }}
                                value={consultation.status}
                                onChange={handleStatusChange}
                            >
                                <Option value="pending">대기 중</Option>
                                <Option value="in-progress">진행 중</Option>
                                <Option value="completed">완료</Option>
                            </Select>
                        </Space>
                    </Card>
                </Col>
                <Col span={12}>
                    <Card title="빠른 동작">
                        <Space direction="vertical" style={{ width: '100%' }}>
                            <Button type="primary" block onClick={() => handleStatusChange('in-progress')}>
                                진행 중으로 변경
                            </Button>
                            <Button block onClick={() => handleStatusChange('completed')}>
                                완료로 변경
                            </Button>
                            <Button block onClick={handleEdit}>
                                정보 수정
                            </Button>
                        </Space>
                    </Card>
                </Col>
            </Row>

            <Row gutter={16} style={{ marginTop: 16 }}>
                <Col span={24}>
                    <Card title="처리 기록">
                        <Timeline>
                            {consultationHistory.map(history => (
                                <Timeline.Item
                                    key={history.id}
                                    color={
                                        history.action === '문의 생성' ? 'blue' :
                                        history.action === '상태 변경' ? 'green' :
                                        'gray'
                                    }
                                >
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                            <strong>{history.action}</strong>
                                            <Text type="secondary" style={{ fontSize: '12px' }}>
                                                {history.user}
                                            </Text>
                                        </div>
                                        <div style={{ fontSize: '12px', color: '#666', marginTop: 4 }}>
                                            {history.description}
                                        </div>
                                        <div style={{ fontSize: '12px', color: '#999' }}>
                                            {history.timestamp}
                                        </div>
                                    </div>
                                </Timeline.Item>
                            ))}
                        </Timeline>
                    </Card>
                </Col>
            </Row>

            <Modal
                title="문의 정보 수정"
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
                        label="환자명"
                        name="patientName"
                        rules={[{ required: true, message: '환자명을 입력하세요!' }]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        label="문의 주제"
                        name="topic"
                        rules={[{ required: true, message: '문의 주제를 입력하세요!' }]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        label="상태"
                        name="status"
                    >
                        <Select>
                            <Option value="pending">대기 중</Option>
                            <Option value="in-progress">진행 중</Option>
                            <Option value="completed">완료</Option>
                        </Select>
                    </Form.Item>
                    <Form.Item
                        label="예상 소요 시간"
                        name="duration"
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        label="상세 내용"
                        name="description"
                    >
                        <TextArea rows={4} />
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

export default ConsultationDetail;