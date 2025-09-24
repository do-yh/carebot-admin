import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Card,
    Table,
    Button,
    Space,
    Modal,
    Form,
    Input,
    Select,
    Progress,
    Typography,
    Tooltip,
    Popconfirm,
    Badge
} from 'antd';
import {
    MobileOutlined,
    TabletOutlined,
    LaptopOutlined,
    DesktopOutlined,
    SoundOutlined,
    PlayCircleOutlined,
    LockOutlined,
    UnlockOutlined,
    EnvironmentOutlined,
    DeleteOutlined,
    ReloadOutlined,
    BellOutlined,
} from '@ant-design/icons';
import { Device, DeviceControl } from '../api/types';

const { Text, Title } = Typography;
const { Option } = Select;
const { TextArea } = Input;

interface DeviceControlListProps {
    userId: string;
}

const DeviceControlList: React.FC<DeviceControlListProps> = ({ userId }) => {
    const navigate = useNavigate();
    const [devices, setDevices] = useState<Device[]>([]);
    const [controlModalVisible, setControlModalVisible] = useState(false);
    const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
    const [form] = Form.useForm();

    // 샘플 디바이스 데이터
    const sampleDevices: Device[] = [
        {
            id: 'dev1',
            name: 'iPhone 15 Pro',
            type: 'smartphone',
            status: 'online',
            lastSeen: '2024-01-15 14:30:00',
            userId: userId,
            batteryLevel: 85,
            location: '서울시 강남구',
            model: 'iPhone 15 Pro',
            osVersion: 'iOS 17.2',
            appVersion: '1.0.5'
        },
        {
            id: 'dev2',
            name: 'iPad Air',
            type: 'tablet',
            status: 'offline',
            lastSeen: '2024-01-15 10:15:00',
            userId: userId,
            batteryLevel: 45,
            location: '서울시 서초구',
            model: 'iPad Air (5th generation)',
            osVersion: 'iPadOS 17.2',
            appVersion: '1.0.5'
        },
        {
            id: 'dev3',
            name: 'Apple Watch',
            type: 'smartwatch',
            status: 'online',
            lastSeen: '2024-01-15 14:25:00',
            userId: userId,
            batteryLevel: 92,
            location: '서울시 강남구',
            model: 'Apple Watch Series 9',
            osVersion: 'watchOS 10.2',
            appVersion: '1.0.3'
        },
        {
            id: 'dev4',
            name: 'MacBook Pro',
            type: 'computer',
            status: 'online',
            lastSeen: '2024-01-15 14:28:00',
            userId: userId,
            location: '서울시 강남구',
            model: 'MacBook Pro 16"',
            osVersion: 'macOS 14.2',
            appVersion: '1.0.5'
        }
    ];

    React.useEffect(() => {
        setDevices(sampleDevices);
    }, []);

    const getDeviceIcon = (type: Device['type']) => {
        switch (type) {
            case 'smartphone':
                return <MobileOutlined />;
            case 'tablet':
                return <TabletOutlined />;
            case 'smartwatch':
                return <MobileOutlined />;
            case 'smart_speaker':
                return <SoundOutlined />;
            case 'tv':
                return <PlayCircleOutlined />;
            case 'computer':
                return <LaptopOutlined />;
            default:
                return <DesktopOutlined />;
        }
    };

    const getStatusColor = (status: Device['status']) => {
        switch (status) {
            case 'online':
                return 'green';
            case 'offline':
                return 'orange';
            case 'disconnected':
                return 'red';
            default:
                return 'default';
        }
    };

    const getStatusText = (status: Device['status']) => {
        switch (status) {
            case 'online':
                return '온라인';
            case 'offline':
                return '오프라인';
            case 'disconnected':
                return '연결 끊김';
            default:
                return status;
        }
    };

    const handleDeviceControl = (device: Device, action: DeviceControl['action']) => {
        if (action === 'notification') {
            setSelectedDevice(device);
            setControlModalVisible(true);
            form.setFieldsValue({ action });
        } else {
            executeDeviceAction(device, action);
        }
    };

    const executeDeviceAction = (device: Device, action: DeviceControl['action'], message?: string) => {
        const actionTexts = {
            lock: '잠금',
            unlock: '잠금 해제',
            locate: '위치 찾기',
            wipe: '데이터 삭제',
            restart: '재시작',
            notification: '알림 전송'
        };

        console.log(`${device.name}에 ${actionTexts[action]} 명령을 전송했습니다.`);
        
        // 디바이스 상태 업데이트 시뮬레이션
        if (action === 'locate') {
            Modal.info({
                title: `${device.name} 위치`,
                content: (
                    <div>
                        <p><strong>현재 위치:</strong> {device.location}</p>
                        <p><strong>마지막 확인:</strong> {new Date().toLocaleString()}</p>
                        <p><strong>정확도:</strong> ±5m</p>
                    </div>
                ),
            });
        }
    };

    const handleControlSubmit = (values: any) => {
        if (selectedDevice) {
            executeDeviceAction(selectedDevice, values.action, values.message);
            setControlModalVisible(false);
            setSelectedDevice(null);
            form.resetFields();
        }
    };

    const columns = [
        {
            title: '디바이스',
            key: 'device',
            render: (record: Device) => (
                <Space>
                    {getDeviceIcon(record.type)}
                    <div>
                        <div style={{ fontWeight: 'bold' }}>{record.name}</div>
                        <Text type="secondary" style={{ fontSize: '12px' }}>
                            {record.model}
                        </Text>
                    </div>
                </Space>
            ),
        },
        {
            title: '상태',
            dataIndex: 'status',
            key: 'status',
            render: (status: Device['status'], record: Device) => (
                <Space direction="vertical" size="small">
                    <Badge
                        status={status === 'online' ? 'success' : status === 'offline' ? 'warning' : 'error'}
                        text={getStatusText(status)}
                    />
                    <Text type="secondary" style={{ fontSize: '11px' }}>
                        {record.lastSeen}
                    </Text>
                </Space>
            ),
        },
        {
            title: '배터리',
            dataIndex: 'batteryLevel',
            key: 'battery',
            render: (batteryLevel?: number) => (
                batteryLevel !== undefined ? (
                    <Space>
                        <span style={{ 
                            color: batteryLevel > 50 ? '#52c41a' : batteryLevel > 20 ? '#faad14' : '#ff4d4f'
                        }}>🔋</span>
                        <Progress
                            percent={batteryLevel}
                            size="small"
                            style={{ width: 60 }}
                            strokeColor={batteryLevel > 50 ? '#52c41a' : batteryLevel > 20 ? '#faad14' : '#ff4d4f'}
                            showInfo={false}
                        />
                        <Text style={{ fontSize: '12px' }}>{batteryLevel}%</Text>
                    </Space>
                ) : (
                    <Text type="secondary">-</Text>
                )
            ),
        },
        {
            title: '위치',
            dataIndex: 'location',
            key: 'location',
            render: (location?: string) => (
                location ? (
                    <Space>
                        <EnvironmentOutlined />
                        <Text style={{ fontSize: '12px' }}>{location}</Text>
                    </Space>
                ) : (
                    <Text type="secondary">-</Text>
                )
            ),
        },
        {
            title: '컨트롤',
            key: 'actions',
            render: (record: Device) => (
                <Space size="small" wrap>
                    <Tooltip title="잠금">
                        <Button
                            size="small"
                            icon={<LockOutlined />}
                            onClick={() => handleDeviceControl(record, 'lock')}
                            disabled={record.status === 'disconnected'}
                        />
                    </Tooltip>
                    <Tooltip title="잠금 해제">
                        <Button
                            size="small"
                            icon={<UnlockOutlined />}
                            onClick={() => handleDeviceControl(record, 'unlock')}
                            disabled={record.status === 'disconnected'}
                        />
                    </Tooltip>
                    <Tooltip title="위치 찾기">
                        <Button
                            size="small"
                            icon={<EnvironmentOutlined />}
                            onClick={() => handleDeviceControl(record, 'locate')}
                            disabled={record.status === 'disconnected'}
                        />
                    </Tooltip>
                    <Tooltip title="알림 전송">
                        <Button
                            size="small"
                            icon={<BellOutlined />}
                            onClick={() => handleDeviceControl(record, 'notification')}
                            disabled={record.status === 'disconnected'}
                        />
                    </Tooltip>
                    <Tooltip title="재시작">
                        <Button
                            size="small"
                            icon={<ReloadOutlined />}
                            onClick={() => handleDeviceControl(record, 'restart')}
                            disabled={record.status === 'disconnected'}
                        />
                    </Tooltip>
                    <Popconfirm
                        title="데이터 삭제"
                        description="정말로 이 디바이스의 모든 데이터를 삭제하시겠습니까?"
                        onConfirm={() => handleDeviceControl(record, 'wipe')}
                        okText="삭제"
                        cancelText="취소"
                        okType="danger"
                    >
                        <Tooltip title="데이터 삭제">
                            <Button
                                size="small"
                                danger
                                icon={<DeleteOutlined />}
                                disabled={record.status === 'disconnected'}
                            />
                        </Tooltip>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div>
            <Title level={4}>등록된 디바이스</Title>
            <Card>
                <Table
                    dataSource={devices}
                    columns={columns}
                    rowKey="id"
                    size="small"
                    pagination={false}
                    onRow={(record) => ({
                        onClick: () => navigate(`/devices/${record.id}`),
                        style: { cursor: 'pointer' }
                    })}
                />
            </Card>

            <Modal
                title="알림 전송"
                open={controlModalVisible}
                onCancel={() => {
                    setControlModalVisible(false);
                    setSelectedDevice(null);
                    form.resetFields();
                }}
                footer={null}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleControlSubmit}
                >
                    <Form.Item
                        label="디바이스"
                        name="device"
                    >
                        <Input value={selectedDevice?.name} disabled />
                    </Form.Item>
                    <Form.Item
                        label="작업"
                        name="action"
                        rules={[{ required: true, message: '작업을 선택하세요!' }]}
                    >
                        <Select>
                            <Option value="notification">알림 전송</Option>
                        </Select>
                    </Form.Item>
                    <Form.Item
                        label="메시지"
                        name="message"
                        rules={[{ required: true, message: '메시지를 입력하세요!' }]}
                    >
                        <TextArea rows={3} placeholder="디바이스로 전송할 메시지를 입력하세요..." />
                    </Form.Item>
                    <Form.Item>
                        <Space>
                            <Button type="primary" htmlType="submit">
                                전송
                            </Button>
                            <Button onClick={() => {
                                setControlModalVisible(false);
                                setSelectedDevice(null);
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

export default DeviceControlList;