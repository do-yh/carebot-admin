import React, { useState, useEffect } from 'react';
import {
    Card,
    Table,
    Typography,
    Button,
    Space,
    Input,
    Select,
    message,
    Modal,
    Form
} from 'antd';
import {
    PlusOutlined,
    EyeOutlined,
    DeleteOutlined
} from '@ant-design/icons';
import { Consultation, CreateConsultationRequest } from '../api/types';

const { Title } = Typography;
const { Search } = Input;
const { Option } = Select;
const { TextArea } = Input;

const Consultations: React.FC = () => {
    const [consultations, setConsultations] = useState<Consultation[]>([]);
    const [loading, setLoading] = useState(false);
    const [createModalVisible, setCreateModalVisible] = useState(false);
    const [searchText, setSearchText] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [form] = Form.useForm();

    const sampleConsultations: Consultation[] = [
        { id: '1', patientName: '홍길동', topic: '건강 상담', status: 'pending', date: '2024-01-15', duration: '30분', description: '일반적인 건강 상담 요청' },
        { id: '2', patientName: '김영희', topic: '약물 상담', status: 'completed', date: '2024-01-14', duration: '25분', description: '복용 중인 약물에 대한 문의' },
        { id: '3', patientName: '이철수', topic: '증상 상담', status: 'in-progress', date: '2024-01-15', duration: '40분', description: '지속적인 증상에 대한 상담' },
        { id: '4', patientName: '박미영', topic: '예방 접종', status: 'pending', date: '2024-01-16', duration: '15분', description: '독감 예방접종 관련 문의' },
        { id: '5', patientName: '정수진', topic: '영양 상담', status: 'completed', date: '2024-01-13', duration: '35분', description: '다이어트 및 영양 관리 상담' },
    ];

    useEffect(() => {
        loadConsultations();
    }, []);

    const loadConsultations = async () => {
        try {
            setLoading(true);
            // API 호출 대신 샘플 데이터 사용
            setConsultations(sampleConsultations);
        } catch (error) {
            message.error('상담 목록을 불러오는 중 오류가 발생했습니다.');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateConsultation = async (values: CreateConsultationRequest) => {
        try {
            const newConsultation: Consultation = {
                id: String(Date.now()),
                patientName: values.patientName,
                topic: values.topic,
                status: 'pending',
                date: new Date().toISOString().split('T')[0],
                duration: '예정',
                description: values.description
            };
            setConsultations([...consultations, newConsultation]);
            message.success('상담이 생성되었습니다.');
            setCreateModalVisible(false);
            form.resetFields();
        } catch (error) {
            message.error('상담 생성 중 오류가 발생했습니다.');
        }
    };

    const handleDeleteConsultation = (consultationId: string) => {
        Modal.confirm({
            title: '상담 삭제',
            content: '정말로 이 상담을 삭제하시겠습니까?',
            okText: '삭제',
            okType: 'danger',
            cancelText: '취소',
            onOk: () => {
                setConsultations(consultations.filter(consultation => consultation.id !== consultationId));
                message.success('상담이 삭제되었습니다.');
            }
        });
    };

    const handleStatusChange = (consultationId: string, newStatus: 'pending' | 'in-progress' | 'completed') => {
        setConsultations(consultations.map(consultation => 
            consultation.id === consultationId 
                ? { ...consultation, status: newStatus }
                : consultation
        ));
        message.success('상담 상태가 변경되었습니다.');
    };

    const filteredConsultations = consultations.filter(consultation => {
        const matchesSearch = consultation.patientName.toLowerCase().includes(searchText.toLowerCase()) ||
                            consultation.topic.toLowerCase().includes(searchText.toLowerCase());
        const matchesStatus = statusFilter === 'all' || consultation.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const columns = [
        {
            title: '환자명',
            dataIndex: 'patientName',
            key: 'patientName',
        },
        {
            title: '상담 주제',
            dataIndex: 'topic',
            key: 'topic',
        },
        {
            title: '상태',
            dataIndex: 'status',
            key: 'status',
            render: (status: string, record: Consultation) => {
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
                return (
                    <Select
                        value={status as 'pending' | 'in-progress' | 'completed'}
                        style={{ width: 100 }}
                        size="small"
                        onChange={(value: 'pending' | 'in-progress' | 'completed') => handleStatusChange(record.id, value)}
                    >
                        <Option value="pending">대기 중</Option>
                        <Option value="in-progress">진행 중</Option>
                        <Option value="completed">완료</Option>
                    </Select>
                );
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
        {
            title: '액션',
            key: 'action',
            render: (text: any, record: Consultation) => (
                <Space size="middle">
                    <Button
                        size="small"
                        icon={<EyeOutlined />}
                        onClick={() => {
                            Modal.info({
                                title: `${record.patientName} - ${record.topic}`,
                                content: (
                                    <div>
                                        <p><strong>상태:</strong> {record.status === 'pending' ? '대기 중' : record.status === 'in-progress' ? '진행 중' : '완료'}</p>
                                        <p><strong>날짜:</strong> {record.date}</p>
                                        <p><strong>소요 시간:</strong> {record.duration}</p>
                                        <p><strong>상세 내용:</strong></p>
                                        <p>{record.description}</p>
                                    </div>
                                ),
                                width: 600,
                            });
                        }}
                    >
                        상세
                    </Button>
                    <Button
                        size="small"
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() => handleDeleteConsultation(record.id)}
                    >
                        삭제
                    </Button>
                </Space>
            ),
        },
    ];

    return (
        <div>
            <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Title level={2} style={{ margin: 0 }}>상담 관리</Title>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => setCreateModalVisible(true)}>
                    상담 추가
                </Button>
            </div>

            <Card>
                <div style={{ marginBottom: 16, display: 'flex', gap: 16 }}>
                    <Search
                        placeholder="환자명 또는 상담 주제로 검색"
                        allowClear
                        style={{ width: 300 }}
                        onSearch={setSearchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />
                    <Select
                        style={{ width: 120 }}
                        value={statusFilter}
                        onChange={setStatusFilter}
                    >
                        <Option value="all">전체</Option>
                        <Option value="pending">대기 중</Option>
                        <Option value="in-progress">진행 중</Option>
                        <Option value="completed">완료</Option>
                    </Select>
                </div>

                <Table
                    dataSource={filteredConsultations}
                    columns={columns}
                    rowKey="id"
                    loading={loading}
                    pagination={{ 
                        pageSize: 10,
                        showSizeChanger: true,
                        showQuickJumper: true,
                        showTotal: (total) => `총 ${total}건의 상담`
                    }}
                />
            </Card>

            <Modal
                title="새 상담 추가"
                open={createModalVisible}
                onCancel={() => {
                    setCreateModalVisible(false);
                    form.resetFields();
                }}
                footer={null}
                width={600}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleCreateConsultation}
                >
                    <Form.Item
                        label="환자명"
                        name="patientName"
                        rules={[{ required: true, message: '환자명을 입력하세요!' }]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        label="상담 주제"
                        name="topic"
                        rules={[{ required: true, message: '상담 주제를 입력하세요!' }]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        label="상세 내용"
                        name="description"
                    >
                        <TextArea rows={4} placeholder="상담에 대한 상세 내용을 입력하세요..." />
                    </Form.Item>
                    <Form.Item>
                        <Space>
                            <Button type="primary" htmlType="submit">
                                추가
                            </Button>
                            <Button onClick={() => {
                                setCreateModalVisible(false);
                                form.resetFields();
                            }}>
                                취소
                            </Button>
                        </Space>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
};

export default Consultations;