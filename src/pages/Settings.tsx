import React, { useState } from 'react';
import {
    Card,
    Typography,
    Form,
    Input,
    Button,
    Switch,
    Select,
    Divider,
    Space,
    message,
    Row,
    Col,
    Upload
} from 'antd';
import {
    SaveOutlined,
    UploadOutlined,
    SettingOutlined,
    SecurityScanOutlined,
    BellOutlined,
    GlobalOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;
const { TextArea } = Input;

const Settings: React.FC = () => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);

    const handleSave = async (values: any) => {
        try {
            setLoading(true);
            // API 호출 시뮬레이션
            await new Promise(resolve => setTimeout(resolve, 1000));
            message.success('설정이 저장되었습니다.');
        } catch (error) {
            message.error('설정 저장 중 오류가 발생했습니다.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Title level={2}>설정</Title>

            <Row gutter={16}>
                <Col span={16}>
                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={handleSave}
                        initialValues={{
                            siteName: 'CareBot 관리자',
                            siteDescription: 'AI 기반 건강 상담 서비스 관리 시스템',
                            maxUsers: 1000,
                            sessionTimeout: 30,
                            emailNotifications: true,
                            smsNotifications: false,
                            autoBackup: true,
                            language: 'ko',
                            timezone: 'Asia/Seoul'
                        }}
                    >
                        {/* 기본 설정 */}
                        <Card title={<><SettingOutlined /> 기본 설정</>} style={{ marginBottom: 16 }}>
                            <Form.Item
                                label="사이트 이름"
                                name="siteName"
                                rules={[{ required: true, message: '사이트 이름을 입력하세요!' }]}
                            >
                                <Input />
                            </Form.Item>
                            <Form.Item
                                label="사이트 설명"
                                name="siteDescription"
                            >
                                <TextArea rows={3} />
                            </Form.Item>
                            <Row gutter={16}>
                                <Col span={12}>
                                    <Form.Item
                                        label="언어"
                                        name="language"
                                    >
                                        <Select>
                                            <Option value="ko">한국어</Option>
                                            <Option value="en">English</Option>
                                            <Option value="ja">日本語</Option>
                                        </Select>
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item
                                        label="시간대"
                                        name="timezone"
                                    >
                                        <Select>
                                            <Option value="Asia/Seoul">서울 (GMT+9)</Option>
                                            <Option value="UTC">UTC (GMT+0)</Option>
                                            <Option value="America/New_York">뉴욕 (GMT-5)</Option>
                                        </Select>
                                    </Form.Item>
                                </Col>
                            </Row>
                        </Card>

                        {/* 시스템 설정 */}
                        <Card title={<><SecurityScanOutlined /> 시스템 설정</>} style={{ marginBottom: 16 }}>
                            <Row gutter={16}>
                                <Col span={12}>
                                    <Form.Item
                                        label="최대 사용자 수"
                                        name="maxUsers"
                                    >
                                        <Input type="number" />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item
                                        label="세션 타임아웃 (분)"
                                        name="sessionTimeout"
                                    >
                                        <Input type="number" />
                                    </Form.Item>
                                </Col>
                            </Row>
                            <Form.Item
                                label="자동 백업"
                                name="autoBackup"
                                valuePropName="checked"
                            >
                                <Switch />
                            </Form.Item>
                        </Card>

                        {/* 알림 설정 */}
                        <Card title={<><BellOutlined /> 알림 설정</>} style={{ marginBottom: 16 }}>
                            <Form.Item
                                label="이메일 알림"
                                name="emailNotifications"
                                valuePropName="checked"
                            >
                                <Switch />
                            </Form.Item>
                            <Form.Item
                                label="SMS 알림"
                                name="smsNotifications"
                                valuePropName="checked"
                            >
                                <Switch />
                            </Form.Item>
                        </Card>

                        {/* API 설정 */}
                        <Card title={<><GlobalOutlined /> API 설정</>} style={{ marginBottom: 16 }}>
                            <Form.Item
                                label="API 베이스 URL"
                                name="apiBaseUrl"
                            >
                                <Input placeholder="https://api.carebot.com" />
                            </Form.Item>
                            <Form.Item
                                label="API 키"
                                name="apiKey"
                            >
                                <Input.Password placeholder="API 키를 입력하세요" />
                            </Form.Item>
                            <Form.Item
                                label="요청 타임아웃 (초)"
                                name="apiTimeout"
                            >
                                <Input type="number" placeholder="30" />
                            </Form.Item>
                        </Card>

                        <Form.Item>
                            <Button 
                                type="primary" 
                                htmlType="submit" 
                                icon={<SaveOutlined />}
                                loading={loading}
                                size="large"
                            >
                                설정 저장
                            </Button>
                        </Form.Item>
                    </Form>
                </Col>

                <Col span={8}>
                    {/* 로고 업로드 */}
                    <Card title="로고 설정" style={{ marginBottom: 16 }}>
                        <Upload
                            name="logo"
                            listType="picture-card"
                            showUploadList={false}
                            beforeUpload={() => false}
                        >
                            <div>
                                <UploadOutlined />
                                <div style={{ marginTop: 8 }}>로고 업로드</div>
                            </div>
                        </Upload>
                        <Text type="secondary">
                            권장 크기: 200x50px<br/>
                            지원 형식: PNG, JPG, SVG
                        </Text>
                    </Card>

                    {/* 시스템 정보 */}
                    <Card title="시스템 정보">
                        <Space direction="vertical" style={{ width: '100%' }}>
                            <div>
                                <Text strong>버전:</Text>
                                <Text style={{ float: 'right' }}>v1.0.0</Text>
                            </div>
                            <Divider style={{ margin: '8px 0' }} />
                            <div>
                                <Text strong>빌드:</Text>
                                <Text style={{ float: 'right' }}>2024.01.15</Text>
                            </div>
                            <Divider style={{ margin: '8px 0' }} />
                            <div>
                                <Text strong>환경:</Text>
                                <Text style={{ float: 'right' }}>Production</Text>
                            </div>
                            <Divider style={{ margin: '8px 0' }} />
                            <div>
                                <Text strong>업타임:</Text>
                                <Text style={{ float: 'right' }}>7일 12시간</Text>
                            </div>
                        </Space>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Settings;