import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Card,
    Table,
    Tag,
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
    SearchOutlined,
    EyeOutlined,
    EditOutlined,
    DeleteOutlined
} from '@ant-design/icons';
import { UserService } from '../api';
import { User, CreateUserRequest } from '../api/types';

const { Title } = Typography;
const { Search } = Input;
const { Option } = Select;

const Users: React.FC = () => {
    const navigate = useNavigate();
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const [createModalVisible, setCreateModalVisible] = useState(false);
    const [searchText, setSearchText] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [form] = Form.useForm();

    const sampleUsers: User[] = [
        { id: '1', name: '김민수', email: 'kim@example.com', status: 'active', lastLogin: '2024-01-15', consultations: 25 },
        { id: '2', name: '이영희', email: 'lee@example.com', status: 'active', lastLogin: '2024-01-14', consultations: 18 },
        { id: '3', name: '박철수', email: 'park@example.com', status: 'inactive', lastLogin: '2024-01-10', consultations: 12 },
        { id: '4', name: '정수진', email: 'jung@example.com', status: 'active', lastLogin: '2024-01-15', consultations: 35 },
        { id: '5', name: '최동훈', email: 'choi@example.com', status: 'inactive', lastLogin: '2024-01-12', consultations: 8 },
    ];

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {
        try {
            setLoading(true);
            // API 호출 대신 샘플 데이터 사용
            // const response = await UserService.getUsers();
            // if (response.success) {
            //     setUsers(response.data.data);
            // }
            setUsers(sampleUsers);
        } catch (error) {
            message.error('사용자 목록을 불러오는 중 오류가 발생했습니다.');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateUser = async (values: CreateUserRequest) => {
        try {
            // API 호출 대신 샘플 데이터에 추가
            const newUser: User = {
                id: String(Date.now()),
                name: values.name,
                email: values.email,
                status: 'active',
                lastLogin: new Date().toISOString().split('T')[0],
                consultations: 0
            };
            setUsers([...users, newUser]);
            message.success('사용자가 생성되었습니다.');
            setCreateModalVisible(false);
            form.resetFields();
        } catch (error) {
            message.error('사용자 생성 중 오류가 발생했습니다.');
        }
    };

    const handleDeleteUser = (userId: string) => {
        Modal.confirm({
            title: '사용자 삭제',
            content: '정말로 이 사용자를 삭제하시겠습니까?',
            okText: '삭제',
            okType: 'danger',
            cancelText: '취소',
            onOk: () => {
                setUsers(users.filter(user => user.id !== userId));
                message.success('사용자가 삭제되었습니다.');
            }
        });
    };

    const filteredUsers = users.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(searchText.toLowerCase()) ||
                            user.email.toLowerCase().includes(searchText.toLowerCase());
        const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const columns = [
        {
            title: '이름',
            dataIndex: 'name',
            key: 'name',
            render: (text: string, record: User) => (
                <Button 
                    type="link" 
                    onClick={() => navigate(`/users/${record.id}`)}
                    style={{ padding: 0, height: 'auto' }}
                >
                    {text}
                </Button>
            ),
        },
        {
            title: '이메일',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: '상태',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => (
                <Tag color={status === 'active' ? 'green' : 'red'}>
                    {status === 'active' ? '활성' : '비활성'}
                </Tag>
            ),
        },
        {
            title: '마지막 로그인',
            dataIndex: 'lastLogin',
            key: 'lastLogin',
        },
        {
            title: '상담 횟수',
            dataIndex: 'consultations',
            key: 'consultations',
        },
        {
            title: '액션',
            key: 'action',
            render: (text: any, record: User) => (
                <Space size="middle">
                    <Button
                        size="small"
                        icon={<EyeOutlined />}
                        onClick={() => navigate(`/users/${record.id}`)}
                    >
                        보기
                    </Button>
                    <Button
                        size="small"
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() => handleDeleteUser(record.id)}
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
                <Title level={2} style={{ margin: 0 }}>사용자 관리</Title>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => setCreateModalVisible(true)}>
                    사용자 추가
                </Button>
            </div>

            <Card>
                <div style={{ marginBottom: 16, display: 'flex', gap: 16 }}>
                    <Search
                        placeholder="이름 또는 이메일로 검색"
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
                        <Option value="active">활성</Option>
                        <Option value="inactive">비활성</Option>
                    </Select>
                </div>

                <Table
                    dataSource={filteredUsers}
                    columns={columns}
                    rowKey="id"
                    loading={loading}
                    pagination={{ 
                        pageSize: 10,
                        showSizeChanger: true,
                        showQuickJumper: true,
                        showTotal: (total) => `총 ${total}명의 사용자`
                    }}
                    onRow={(record) => ({
                        onDoubleClick: () => navigate(`/users/${record.id}`)
                    })}
                />
            </Card>

            <Modal
                title="새 사용자 추가"
                open={createModalVisible}
                onCancel={() => {
                    setCreateModalVisible(false);
                    form.resetFields();
                }}
                footer={null}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleCreateUser}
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
                        label="비밀번호"
                        name="password"
                        rules={[{ required: true, message: '비밀번호를 입력하세요!' }]}
                    >
                        <Input.Password />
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

export default Users;