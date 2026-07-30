"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import "../app/globals.css";
import {
  Layout,
  Menu,
  Card,
  Typography,
  Space,
  Button,
  Avatar,
  Tag,
  Row,
  Col,
  Statistic,
  message,
} from "antd";
import {
  UserOutlined,
  IdcardOutlined,
  BookOutlined,
  TrophyOutlined,
  CheckCircleOutlined,
  LogoutOutlined,
  HomeOutlined,
  DashboardOutlined,
} from "@ant-design/icons";

const { Header, Content, Footer } = Layout;
const { Title, Text, Paragraph } = Typography;

export default function Dashboard() {
  useEffect(() => {
    message.success("Welcome back!");
  }, []);

  const handleProfileClick = () => {
    message.info("Here is the dashboard!");
  };

  const handleLogoutClick = () => {
    message.warning("Logged out successfully.");
  };

  const menuItems = [
    {
      key: "1",
      icon: <HomeOutlined />,
      label: <Link href="/">Home</Link>,
    },
    {
      key: "2",
      icon: <DashboardOutlined />,
      label: <Link href="/dashboard">Dashboard</Link>,
    },
  ];

  return (
    <Layout className="dashboard-layout">
      <Header className="dashboard-header">
        <div className="dashboard-logo">Dashboard</div>
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={["2"]}
          items={menuItems}
          className="dashboard-menu"
        />
      </Header>

      <Content className="dashboard-content">
        <div className="dashboard-container">
          <div className="dashboard-header-banner">
            <Title level={2} className="dashboard-title">
              Student Dashboard
            </Title>
            <Paragraph type="secondary">
              This is my dashboard.
            </Paragraph>
          </div>

          <Card className="dashboard-card">
            <Space size={20} align="center" className="student-header-space">
              <Space size={16}>
                <Avatar
                  size={72}
                  src="/draw2.png"
                  alt="Cheryl Faith"
                  className="avatar-blue"
                />
                <div>
                  <Title level={3} className="title-reset">
                    Cheryl Faith
                  </Title>
                  <Text type="secondary">
                    <IdcardOutlined /> Student ID: 2026-1234
                  </Text>
                </div>
              </Space>

              <Tag
                color="success"
                icon={<CheckCircleOutlined />}
                className="tag-status"
              >
                Active Student
              </Tag>
            </Space>

            <Row gutter={[16, 16]} className="metrics-grid">
              <Col xs={24} sm={12} md={8}>
                <Card type="inner" title="Full Name">
                  <Text strong className="text-name">
                    <UserOutlined className="icon-blue" />
                    Cheryl Faith
                  </Text>
                </Card>
              </Col>

              <Col xs={24} sm={12} md={8}>
                <Card type="inner" title="Current Semester">
                  <Statistic
                    value="Semester 3"
                    className="statistic-semester"
                    prefix={<BookOutlined className="icon-purple" />}
                  />
                </Card>
              </Col>

              <Col xs={24} sm={12} md={8}>
                <Card type="inner" title="GPA">
                  <Statistic
                    value={3.45}
                    precision={2}
                    className="statistic-gpa"
                    prefix={<TrophyOutlined />}
                    suffix="/ 4.00"
                  />
                </Card>
              </Col>
            </Row>

            <div className="action-divider">
              <Space size="middle">
                <Button
                  type="primary"
                  icon={<UserOutlined />}
                  onClick={handleProfileClick}
                >
                  View Profile
                </Button>
                <Link href="/">
                  <Button
                    type="default"
                    danger
                    icon={<LogoutOutlined />}
                    onClick={handleLogoutClick}
                  >
                    Log Out
                  </Button>
                </Link>
              </Space>
            </div>
          </Card>
        </div>
      </Content>

      <Footer className="dashboard-footer">
        Copyright ©2026 Cheryl Faith Next.js & Ant Design
      </Footer>
    </Layout>
  );
}