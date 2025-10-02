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
    List,
    Modal
} from 'antd';
import {
    ArrowLeftOutlined,
    MobileOutlined,
    TabletOutlined,
    LaptopOutlined,
    DesktopOutlined,
    SoundOutlined,
    PlayCircleOutlined,
    EnvironmentOutlined,
    DeleteOutlined
} from '@ant-design/icons';
import { Device } from '../api/types';

const { Title, Text } = Typography;

interface MapItem {
    id: string;
    name: string;
    address: string;
    imageUrl: string;
}

const DeviceDetail: React.FC = () => {
    const { deviceId } = useParams<{ deviceId: string }>();
    const navigate = useNavigate();
    const [device, setDevice] = useState<Device | null>(null);
    const [loading, setLoading] = useState(true);
    const [mapModalVisible, setMapModalVisible] = useState(false);
    const [selectedMap, setSelectedMap] = useState<MapItem | null>(null);
    const [maps, setMaps] = useState<MapItem[]>([
        { id: '1', name: '지도 1', address: '서울시 강남구 테헤란로 123', imageUrl: '/maps/map1.png' },
        { id: '2', name: '지도 2', address: '서울시 서초구 강남대로 456', imageUrl: '/maps/map2.png' },
        { id: '3', name: '지도 3', address: '서울시 송파구 올림픽로 789', imageUrl: '/maps/map3.png' },
        { id: '4', name: '지도 4', address: '서울시 종로구 세종대로 101', imageUrl: '/maps/map4.png' },
        { id: '5', name: '지도 5', address: '서울시 중구 을지로 202', imageUrl: '/maps/map5.png' },
        { id: '6', name: '지도 6', address: '서울시 마포구 월드컵로 303', imageUrl: '/maps/map6.png' },
        { id: '7', name: '지도 7', address: '서울시 영등포구 여의대로 404', imageUrl: '/maps/map7.png' },
        { id: '8', name: '지도 8', address: '서울시 성동구 왕십리로 505', imageUrl: '/maps/map8.png' },
    ]);

    const sampleDevices: Device[] = [
        {
            id: 'dev1',
            name: 'iPhone 15 Pro',
            type: 'smartphone',
            status: 'online',
            lastSeen: '2024-01-15 14:30:00',
            userId: '1',
            batteryLevel: 85,
            location: '서울시 강남구',
            model: 'iPhone 15 Pro',
            osVersion: 'iOS 17.2',
            appVersion: '1.0.5',
            createdAt: '2023-12-01',
            updatedAt: '2024-01-15'
        },
        {
            id: 'dev2',
            name: 'iPad Air',
            type: 'tablet',
            status: 'offline',
            lastSeen: '2024-01-15 10:15:00',
            userId: '1',
            batteryLevel: 45,
            location: '서울시 서초구',
            model: 'iPad Air (5th generation)',
            osVersion: 'iPadOS 17.2',
            appVersion: '1.0.5',
            createdAt: '2023-11-20',
            updatedAt: '2024-01-15'
        },
        {
            id: 'dev3',
            name: 'Apple Watch',
            type: 'smartwatch',
            status: 'online',
            lastSeen: '2024-01-15 14:25:00',
            userId: '1',
            batteryLevel: 92,
            location: '서울시 강남구',
            model: 'Apple Watch Series 9',
            osVersion: 'watchOS 10.2',
            appVersion: '1.0.3',
            createdAt: '2023-12-15',
            updatedAt: '2024-01-15'
        },
        {
            id: 'dev4',
            name: 'MacBook Pro',
            type: 'computer',
            status: 'online',
            lastSeen: '2024-01-15 14:28:00',
            userId: '1',
            location: '서울시 강남구',
            model: 'MacBook Pro 16"',
            osVersion: 'macOS 14.2',
            appVersion: '1.0.5',
            createdAt: '2023-10-10',
            updatedAt: '2024-01-15'
        }
    ];

    const handleMapClick = (map: MapItem) => {
        setSelectedMap(map);
        setMapModalVisible(true);
    };

    const handleDeleteMap = (mapId: string, e: React.MouseEvent) => {
        e.stopPropagation();
        Modal.confirm({
            title: '지도 삭제',
            content: '정말로 이 지도를 삭제하시겠습니까?',
            okText: '삭제',
            okType: 'danger',
            cancelText: '취소',
            onOk: () => {
                setMaps(maps.filter(map => map.id !== mapId));
            }
        });
    };

    const loadDeviceData = async () => {
        try {
            setLoading(true);
            const foundDevice = sampleDevices.find(d => d.id === deviceId);
            if (foundDevice) {
                setDevice(foundDevice);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (deviceId) {
            loadDeviceData();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [deviceId]);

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

    const getStatusBadge = (status: Device['status']) => {
        const statusMap = {
            online: { color: 'green', text: '온라인' },
            offline: { color: 'orange', text: '오프라인' },
            disconnected: { color: 'red', text: '연결 끊김' }
        };
        const { color, text } = statusMap[status] || { color: 'default', text: status };
        return <Tag color={color}>{text}</Tag>;
    };

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '50px' }}>
                <Spin size="large" />
            </div>
        );
    }

    if (!device) {
        return (
            <div style={{ textAlign: 'center', padding: '50px' }}>
                <Text>디바이스를 찾을 수 없습니다.</Text>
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
                    <Title level={2} style={{ margin: 0 }}>디바이스 상세 정보</Title>
                </Space>
            </div>

            <Row gutter={16}>
                <Col span={24}>
                    <Card>
                        <Row gutter={16}>
                            <Col span={4}>
                                <div style={{ textAlign: 'center', fontSize: '64px' }}>
                                    {getDeviceIcon(device.type)}
                                    <div style={{ marginTop: 8, fontSize: '14px' }}>
                                        {getStatusBadge(device.status)}
                                    </div>
                                </div>
                            </Col>
                            <Col span={20}>
                                <Descriptions title="기본 정보" bordered column={2}>
                                    <Descriptions.Item label="디바이스 ID">{device.id}</Descriptions.Item>
                                    <Descriptions.Item label="이름">{device.name}</Descriptions.Item>
                                    <Descriptions.Item label="모델">{device.model}</Descriptions.Item>
                                    <Descriptions.Item label="상태">{getStatusBadge(device.status)}</Descriptions.Item>
                                    <Descriptions.Item label="위치">
                                        <Space>
                                            <EnvironmentOutlined />
                                            {device.location}
                                        </Space>
                                    </Descriptions.Item>
                                    <Descriptions.Item label="마지막 접속">{device.lastSeen}</Descriptions.Item>
                                    {device.createdAt && (
                                        <Descriptions.Item label="등록일">{device.createdAt}</Descriptions.Item>
                                    )}
                                    {device.updatedAt && (
                                        <Descriptions.Item label="최종 수정일">{device.updatedAt}</Descriptions.Item>
                                    )}
                                </Descriptions>
                            </Col>
                        </Row>
                    </Card>
                </Col>
            </Row>

            <Row gutter={16} style={{ marginTop: 16 }}>
                {device.batteryLevel !== undefined && (
                    <Col span={12}>
                        <Card>
                            <Statistic
                                title="배터리 잔량"
                                value={device.batteryLevel}
                                suffix="%"
                                valueStyle={{ 
                                    color: device.batteryLevel > 50 ? '#52c41a' : device.batteryLevel > 20 ? '#faad14' : '#ff4d4f' 
                                }}
                            />
                            <Progress
                                percent={device.batteryLevel}
                                strokeColor={device.batteryLevel > 50 ? '#52c41a' : device.batteryLevel > 20 ? '#faad14' : '#ff4d4f'}
                                style={{ marginTop: 16 }}
                                showInfo={false}
                            />
                        </Card>
                    </Col>
                )}
                <Col span={device.batteryLevel !== undefined ? 12 : 24}>
                    <Card title="지도 리스트">
                        <List
                            dataSource={maps}
                            pagination={{
                                pageSize: 3,
                                size: 'small',
                                showSizeChanger: false
                            }}
                            renderItem={(item: MapItem) => (
                                <List.Item>
                                    <div 
                                        style={{ 
                                            width: '100%', 
                                            padding: '8px', 
                                            background: '#f5f5f5', 
                                            borderRadius: '4px',
                                            cursor: 'pointer',
                                            transition: 'background 0.3s',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center'
                                        }}
                                        onClick={() => handleMapClick(item)}
                                        onMouseEnter={(e) => e.currentTarget.style.background = '#e6e6e6'}
                                        onMouseLeave={(e) => e.currentTarget.style.background = '#f5f5f5'}
                                    >
                                        <div>
                                            <div style={{ fontWeight: 500 }}>🗺️ {item.name}</div>
                                            <div style={{ fontSize: '12px', color: '#666' }}>{item.address}</div>
                                        </div>
                                        <Button
                                            danger
                                            size="small"
                                            icon={<DeleteOutlined />}
                                            onClick={(e) => handleDeleteMap(item.id, e)}
                                        />
                                    </div>
                                </List.Item>
                            )}
                        />
                    </Card>
                </Col>
            </Row>

            <Row gutter={16} style={{ marginTop: 16 }}>
                <Col span={12}>
                    <Card title="활동 기록">
                        <Timeline
                            items={[
                                {
                                    color: 'green',
                                    children: (
                                        <div>
                                            <div><strong>마지막 접속</strong></div>
                                            <div>{device.lastSeen}</div>
                                        </div>
                                    ),
                                },
                                {
                                    color: 'blue',
                                    children: (
                                        <div>
                                            <div><strong>위치 업데이트</strong></div>
                                            <div>{device.location}</div>
                                            <div style={{ fontSize: '12px', color: '#999' }}>2024-01-15 14:00:00</div>
                                        </div>
                                    ),
                                },
                                {
                                    color: 'gray',
                                    children: (
                                        <div>
                                            <div><strong>디바이스 등록</strong></div>
                                            <div>{device.createdAt}</div>
                                        </div>
                                    ),
                                },
                            ]}
                        />
                    </Card>
                </Col>
                <Col span={12}>
                    <Card title="시스템 정보">
                        <Space direction="vertical" style={{ width: '100%' }}>
                            <div>
                                <Text type="secondary">🌡️ 온도</Text>
                                <div style={{ fontSize: '16px', fontWeight: 500 }}>23.5°C</div>
                            </div>
                            <div style={{ marginTop: 16 }}>
                                <Text type="secondary">💧 습도</Text>
                                <div style={{ fontSize: '16px', fontWeight: 500 }}>65%</div>
                            </div>
                            <div style={{ marginTop: 16 }}>
                                <Text type="secondary">💨 암모니아</Text>
                                <div style={{ fontSize: '16px', fontWeight: 500 }}>12 ppm</div>
                            </div>
                        </Space>
                    </Card>
                </Col>
            </Row>

            <Modal
                title={selectedMap?.name}
                open={mapModalVisible}
                onCancel={() => {
                    setMapModalVisible(false);
                    setSelectedMap(null);
                }}
                footer={null}
                width={800}
            >
                {selectedMap && (
                    <div>
                        <div style={{ marginBottom: 16 }}>
                            <Text strong>주소:</Text>
                            <div>{selectedMap.address}</div>
                        </div>
                        <div style={{ 
                            border: '1px solid #d9d9d9', 
                            borderRadius: '4px',
                            padding: '16px',
                            textAlign: 'center',
                            background: '#fafafa',
                            minHeight: '400px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <img 
                                src={selectedMap.imageUrl} 
                                alt={selectedMap.name}
                                style={{ 
                                    maxWidth: '100%', 
                                    maxHeight: '500px',
                                    objectFit: 'contain'
                                }}
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                    e.currentTarget.parentElement!.innerHTML = '<div style="color: #999; font-size: 48px;">🗺️<br/><span style="font-size: 14px;">지도 이미지를 여기에 배치하세요<br/>' + selectedMap.imageUrl + '</span></div>';
                                }}
                            />
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default DeviceDetail;