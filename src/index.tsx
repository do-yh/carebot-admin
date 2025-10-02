import React from 'react';
import ReactDOM from 'react-dom/client';
import { ConfigProvider } from 'antd';
import koKR from 'antd/locale/ko_KR';
import App from './App';
import 'antd/dist/reset.css';
import './styles/neumorphism.css';

const root = ReactDOM.createRoot(
    document.getElementById('root') as HTMLElement
);

root.render(
    <React.StrictMode>
        <ConfigProvider
            locale={koKR}
            theme={{
                token: {
                    colorPrimary: '#667eea',
                    borderRadius: 20,
                    colorBgContainer: '#e0e5ec',
                    colorText: '#4a5568',
                    colorTextSecondary: '#718096',
                    boxShadow: '9px 9px 16px #a3b1c6, -9px -9px 16px #ffffff',
                },
                components: {
                    Card: {
                        borderRadiusLG: 20,
                        boxShadowTertiary: '9px 9px 16px #a3b1c6, -9px -9px 16px #ffffff',
                    },
                    Button: {
                        borderRadius: 12,
                        controlHeight: 40,
                    },
                    Input: {
                        borderRadius: 12,
                        controlHeight: 40,
                    },
                },
            }}
        >
            <App />
        </ConfigProvider>
    </React.StrictMode>
);