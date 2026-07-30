'use client';

import React from 'react';
import Link from 'next/link';
import '../app/globals.css';
import { Layout, Menu, Card, Typography, Space } from 'antd';
import { DashboardOutlined, HomeOutlined } from '@ant-design/icons';

const { Header, Content, Footer } = Layout;
const { Title, Paragraph } = Typography;

export default function Indexx() {
  const menuItems = [
    {
      key: '1',
      icon: <HomeOutlined />,
      label: <Link href="/">Home</Link>,
    },
    {
      key: '2',
      icon: <DashboardOutlined />,
      label: <Link href="/dashboard">Dashboard</Link>,
    },
  ];

  return (
    <Layout className="dashboard-layout">
      <Header className="dashboard-header">
        <div className="dashboard-logo">
          Dashboard
        </div>
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={['1']}
          items={menuItems}
          className="dashboard-menu"
        />
      </Header>

      <Content className="home-container">
        <Card className="home-card">
          <Space direction="vertical" size="large" style={{ width: '100%' }}>
            <Title level={2} className="title-reset">
              Dashboard
            </Title>
            <Paragraph type="secondary">
              Welcome! Click navigation <b>above</b> to access my personal academic dashboard.
            </Paragraph>
            
          </Space>
        </Card>
      </Content>

      <Footer className="dashboard-footer">
        Copyright ©2026 Cheryl Faith Next.js & Ant Design
      </Footer>
    </Layout>
  );
}