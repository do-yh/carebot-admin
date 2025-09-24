import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Card,
    Descriptions,
    Button,
    Tag,
    Space,
    Avatar,
    Row,
    Col,
    Statistic,
    Table,
    Typography,
    Spin,
    message,
    Modal,
    Form,
    Input,
    Select
} from 'antd';
import {
    UserOutlined,
    EditOutlined,
    DeleteOutlined,
    ArrowLeftOutlined,
    MessageOutlined,
    CalendarOutlined
} from '@ant-design/icons';
import { UserService, ConsultationService } from '../api';
import { User, Consultation } from '../api/types';
import DeviceControlList from './DeviceControlList';

const { Title, Text } = Typography;
const { Option } = Select;

const UserDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [user, setUser] = useState<User | null>(null);
    const [consultations, setConsultations] = useState<Consultation[]>([]);
    const [loading, setLoading] = useState(true);
    const [editModalVisible, setEditModalVisible] = useState(false);
    const [form] = Form.useForm();

    useEffect(() => {
        if (id) {
            loadUserData();
        }
    }, [id]);

    const sampleDevices = [
        { id: 'dev1', name: 'iPhone 15 Pro', type: 'smartphone', status: 'online' },
        { id: 'dev2', name: 'iPad Air', type: 'tablet', status: 'offline' },
        { id: 'dev3', name: 'Apple Watch', type: 'smartwatch', status: 'online' },
        { id: 'dev4', name: 'MacBook Pro', type: 'computer', status: 'online' },
    ];

    const loadUserData = async () => {
        try {
            setLoading(true);
            
            // 샘플 사용자 데이터
            const sampleUsers: User[] = [
                { id: '1', name: '김민수', email: 'kim@example.com', status: 'active', lastLogin: '2024-01-15', consultations: 25, createdAt: '2023-12-01', updatedAt: '2024-01-15' },
                { id: '2', name: '이영희', email: 'lee@example.com', status: 'active', lastLogin: '2024-01-14', consultations: 18, createdAt: '2023-11-15', updatedAt: '2024-01-14' },
                { id: '3', name: '박철수', email: 'park@example.com', status: 'inactive', lastLogin: '2024-01-10', consultations: 12, createdAt: '2023-10-20', updatedAt: '2024-01-10' },
                { id: '4', name: '정수진', email: 'jung@example.com', status: 'active', lastLogin: '2024-01-15', consultations: 35, createdAt: '2023-09-05', updatedAt: '2024-01-15' },
                { id: '5', name: '최동훈', email: 'choi@example.com', status: 'inactive', lastLogin: '2024-01-12', consultations: 8, createdAt: '2023-12-10', updatedAt: '2024-01-12' },
            ];

            const sampleConsultations: Consultation[] = [
                { id: '1', patientName: '홍길동', topic: '건강 상담', status: 'pending', date: '2024-01-15', duration: '30분', description: '일반적인 건강 상담 요청' },
                { id: '2', patientName: '김영희', topic: '약물 상담', status: 'completed', date: '2024-01-14', duration: '25분', description: '복용 중인 약물에 대한 문의' },
                { id: '3', patientName: '이철수', topic: '증상 상담', status: 'in-progress', date: '2024-01-15', duration: '40분', description: '지속적인 증상에 대한 상담' },
            ];

            const foundUser = sampleUsers.find(u => u.id === id);
            
            if (foundUser) {
                setUser(foundUser);
                form.setFieldsValue(foundUser);
                setConsultations(sampleConsultations);
            } else {
                message.error('사용자 정보를 불러올 수 없습니다.');
            }
        } catch (error) {
            message.error('데이터를 불러오는 중 오류가 발생했습니다.');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = async (values: any) => {
        try {
            const response = await UserService.updateUser(id!, values);
            if (response.success) {
                message.success('사용자 정보가 수정되었습니다.');
                setUser(response.data);
                setEditModalVisible(false);
            } else {
                message.error(response.error || '수정에 실패했습니다.');
            }
        } catch (error) {
            message.error('수정 중 오류가 발생했습니다.');
        }
    };

    const handleDelete = () => {
        Modal.confirm({
            title: '사용자 삭제',
            content: '정말로 이 사용자를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.',
            okText: '삭제',
            okType: 'danger',
            cancelText: '취소',
            onOk: async () => {
                try {
                    const response = await UserService.deleteUser(id!);
                    if (response.success) {
                        message.success('사용자가 삭제되었습니다.');
                        navigate('/users');
                    } else {
                        message.error(response.error || '삭제에 실패했습니다.');
                    }
                } catch (error) {
                    message.error('삭제 중 오류가 발생했습니다.');
                }
            }
        });
    };

    const consultationColumns = [
        {
            title: '상담 주제',
            dataIndex: 'topic',
            key: 'topic',
        },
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
        {
            title: '날짜',
            dataIndex: 'date',
            key: 'date',
        },
        {
            title: '소요 시간',
            dataIndex: 'duration',
            key: 'duration',
        },
    ];

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '50px' }}>
                <Spin size="large" />
            </div>
        );
    }

    if (!user) {
        return (
            <div style={{ textAlign: 'center', padding: '50px' }}>
                <Text>사용자를 찾을 수 없습니다.</Text>
            </div>
        );
    }

    return (
        <div>
            <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Space>
                    <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/users')}>
                    </Button>
                    <Title level={2} style={{ margin: 0 }}>사용자 상세 정보</Title>
                </Space>
                <Space>
                    <Button icon={<EditOutlined />} onClick={() => setEditModalVisible(true)}>
                        수정
                    </Button>
                    <Button danger icon={<DeleteOutlined />} onClick={handleDelete}>
                        삭제
                    </Button>
                </Space>
            </div>

            <Row gutter={16}>
                <Col span={24}>
                    <Card>
                        <Row gutter={16}>
                            <Col span={4}>
                                <div style={{ textAlign: 'center' }}>
                                    <Avatar size={80} icon={<UserOutlined />} />
                                    <div style={{ marginTop: 8 }}>
                                        <Tag color={user.status === 'active' ? 'green' : 'red'}>
                                            {user.status === 'active' ? '활성' : '비활성'}
                                        </Tag>
                                    </div>
                                </div>
                            </Col>
                            <Col span={20}>
                                <Descriptions title="기본 정보" bordered column={2}>
                                    <Descriptions.Item label="사용자 ID">{user.id}</Descriptions.Item>
                                    <Descriptions.Item label="이름">{user.name}</Descriptions.Item>
                                    <Descriptions.Item label="이메일">{user.email}</Descriptions.Item>
                                    <Descriptions.Item label="상태">
                                        <Tag color={user.status === 'active' ? 'green' : 'red'}>
                                            {user.status === 'active' ? '활성' : '비활성'}
                                        </Tag>
                                    </Descriptions.Item>
                                    <Descriptions.Item label="마지막 로그인">{user.lastLogin}</Descriptions.Item>
                                    <Descriptions.Item label="총 상담 횟수">{user.consultations}회</Descriptions.Item>
                                    <Descriptions.Item label="등록된 기기">{sampleDevices.length}대</Descriptions.Item>
                                    {user.createdAt && (
                                        <Descriptions.Item label="가입일">{user.createdAt}</Descriptions.Item>
                                    )}
                                    {user.updatedAt && (
                                        <Descriptions.Item label="최종 수정일">{user.updatedAt}</Descriptions.Item>
                                    )}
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
                            title="총 상담 횟수"
                            value={user.consultations}
                            prefix={<MessageOutlined />}
                            valueStyle={{ color: '#1890ff' }}
                        />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card>
                        <Statistic
                            title="완료된 상담"
                            value={consultations.filter(c => c.status === 'completed').length}
                            prefix={<MessageOutlined />}
                            valueStyle={{ color: '#52c41a' }}
                        />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card>
                        <Statistic
                            title="진행 중인 상담"
                            value={consultations.filter(c => c.status === 'in-progress').length}
                            prefix={<CalendarOutlined />}
                            valueStyle={{ color: '#faad14' }}
                        />
                    </Card>
                </Col>
            </Row>

            <Card title="상담 이력" style={{ marginTop: 16 }}>
                <Table
                    dataSource={consultations}
                    columns={consultationColumns}
                    rowKey="id"
                    pagination={{ pageSize: 10 }}
                />
            </Card>

            <div style={{ marginTop: 16 }}>
                <DeviceControlList userId={user.id} />
            </div>

            <Modal
                title="사용자 정보 수정"
                open={editModalVisible}
                onCancel={() => setEditModalVisible(false)}
                footer={null}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleEdit}
                >
                    <Form.Item
                        label="이름"
                        name="name"
                        rules={[{ required: true, message: '이름을 입력하세요!' }]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        label="이메일"
                        name="email"
                        rules={[
                            { required: true, message: '이메일을 입력하세요!' },
                            { type: 'email', message: '올바른 이메일 형식이 아닙니다!' }
                        ]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        label="상태"
                        name="status"
                        rules={[{ required: true, message: '상태를 선택하세요!' }]}
                    >
                        <Select>
                            <Option value="active">활성</Option>
                            <Option value="inactive">비활성</Option>
                        </Select>
                    </Form.Item>
                    <Form.Item>
                        <Space>
                            <Button type="primary" htmlType="submit">
                                수정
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

export default UserDetail;