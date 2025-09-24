import React, { useState } from 'react';
import {
    Card,
    Row,
    Col,
    Avatar,
    Typography,
    Descriptions,
    Button,
    Space,
    Form,
    Input,
    message,
    Modal,
    Upload,
    Divider
} from 'antd';
import {
    UserOutlined,
    EditOutlined,
    LockOutlined,
    CameraOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;

const Profile: React.FC = () => {
    const [editModalVisible, setEditModalVisible] = useState(false);
    const [passwordModalVisible, setPasswordModalVisible] = useState(false);
    const [form] = Form.useForm();
    const [passwordForm] = Form.useForm();

    const adminProfile = {
        id: 'admin1',
        name: '관리자',
        email: 'admin@carebot.com',
        role: '시스템 관리자',
        department: '운영팀',
        phone: '010-1234-5678',
        joinDate: '2023-01-15',
        lastLogin: '2024-01-15 14:30:00',
        avatar: ''
    };

    const handleEditProfile = async (values: any) => {
        try {
            message.success('프로필이 수정되었습니다.');
            setEditModalVisible(false);
        } catch (error) {
            message.error('프로필 수정 중 오류가 발생했습니다.');
        }
    };

    const handleChangePassword = async (values: any) => {
        try {
            if (values.newPassword !== values.confirmPassword) {
                message.error('새 비밀번호가 일치하지 않습니다.');
                return;
            }
            message.success('비밀번호가 변경되었습니다.');
            setPasswordModalVisible(false);
            passwordForm.resetFields();
        } catch (error) {
            message.error('비밀번호 변경 중 오류가 발생했습니다.');
        }
    };

    return (
        <div>
            <Title level={2}>내 프로필</Title>

            <Row gutter={16}>
                <Col span={24}>
                    <Card>
                        <Row gutter={16}>
                            <Col span={6}>
                                <div style={{ textAlign: 'center' }}>
                                    <Avatar size={120} icon={<UserOutlined />} style={{ marginBottom: 16 }} />
                                    <div>
                                        <Button icon={<CameraOutlined />} size="small">
                                            사진 변경
                                        </Button>
                                    </div>
                                </div>
                            </Col>
                            <Col span={18}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div>
                                        <Title level={3} style={{ marginTop: 0 }}>{adminProfile.name}</Title>
                                        <Text type="secondary">{adminProfile.role}</Text>
                                    </div>
                                    <Space>
                                        <Button icon={<EditOutlined />} onClick={() => setEditModalVisible(true)}>
                                            프로필 수정
                                        </Button>
                                        <Button icon={<LockOutlined />} onClick={() => setPasswordModalVisible(true)}>
                                            비밀번호 변경
                                        </Button>
                                    </Space>
                                </div>
                                <Divider />
                                <Descriptions column={2}>
                                    <Descriptions.Item label="이메일">{adminProfile.email}</Descriptions.Item>
                                    <Descriptions.Item label="부서">{adminProfile.department}</Descriptions.Item>
                                    <Descriptions.Item label="연락처">{adminProfile.phone}</Descriptions.Item>
                                    <Descriptions.Item label="가입일">{adminProfile.joinDate}</Descriptions.Item>
                                    <Descriptions.Item label="마지막 로그인">{adminProfile.lastLogin}</Descriptions.Item>
                                </Descriptions>
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>

            <Row gutter={16} style={{ marginTop: 16 }}>
                <Col span={12}>
                    <Card title="활동 통계">
                        <Space direction="vertical" style={{ width: '100%' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Text>총 로그인 횟수</Text>
                                <Text strong>247회</Text>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Text>처리한 상담</Text>
                                <Text strong>156건</Text>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Text>관리한 사용자</Text>
                                <Text strong>89명</Text>
                            </div>
                        </Space>
                    </Card>
                </Col>
                <Col span={12}>
                    <Card title="계정 정보">
                        <Space direction="vertical" style={{ width: '100%' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Text>계정 ID</Text>
                                <Text strong>{adminProfile.id}</Text>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Text>권한 레벨</Text>
                                <Text strong>관리자</Text>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Text>2단계 인증</Text>
                                <Text type="success" strong>활성화</Text>
                            </div>
                        </Space>
                    </Card>
                </Col>
            </Row>

            <Modal
                title="프로필 수정"
                open={editModalVisible}
                onCancel={() => setEditModalVisible(false)}
                footer={null}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleEditProfile}
                    initialValues={adminProfile}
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
                        label="부서"
                        name="department"
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        label="연락처"
                        name="phone"
                    >
                        <Input />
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

            <Modal
                title="비밀번호 변경"
                open={passwordModalVisible}
                onCancel={() => {
                    setPasswordModalVisible(false);
                    passwordForm.resetFields();
                }}
                footer={null}
            >
                <Form
                    form={passwordForm}
                    layout="vertical"
                    onFinish={handleChangePassword}
                >
                    <Form.Item
                        label="현재 비밀번호"
                        name="currentPassword"
                        rules={[{ required: true, message: '현재 비밀번호를 입력하세요!' }]}
                    >
                        <Input.Password />
                    </Form.Item>
                    <Form.Item
                        label="새 비밀번호"
                        name="newPassword"
                        rules={[
                            { required: true, message: '새 비밀번호를 입력하세요!' },
                            { min: 8, message: '비밀번호는 최소 8자 이상이어야 합니다!' }
                        ]}
                    >
                        <Input.Password />
                    </Form.Item>
                    <Form.Item
                        label="새 비밀번호 확인"
                        name="confirmPassword"
                        rules={[{ required: true, message: '비밀번호를 다시 입력하세요!' }]}
                    >
                        <Input.Password />
                    </Form.Item>
                    <Form.Item>
                        <Space>
                            <Button type="primary" htmlType="submit">
                                변경
                            </Button>
                            <Button onClick={() => {
                                setPasswordModalVisible(false);
                                passwordForm.resetFields();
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

export default Profile;