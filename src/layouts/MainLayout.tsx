import {
  DashboardOutlined,
  FileTextOutlined,
  LogoutOutlined,
  MenuOutlined,
  TeamOutlined,
} from '@ant-design/icons'
import { Button, Drawer, Flex, Grid, Layout, Menu, Typography } from 'antd'
import { useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/app/store/authStore'
import { ROLE_LABEL } from '@/constants'
import { BrandMark } from '@/components/BrandMark'
import { useCurrentUser } from '@/hooks/useCurrentUser'
import type { Role } from '@/types'

const MENU: { path: string; label: string; icon: React.ReactNode; roles?: Role[] }[] = [
  { path: '/dashboard', label: 'Хяналтын самбар', icon: <DashboardOutlined /> },
  { path: '/tickets', label: 'Хүсэлтүүд', icon: <FileTextOutlined /> },
  { path: '/users', label: 'Хэрэглэгчид', icon: <TeamOutlined />, roles: ['ADMIN'] },
]

export function MainLayout() {
  const user = useCurrentUser()
  const logout = useAuthStore((s) => s.logout)
  const { pathname } = useLocation()
  const screens = Grid.useBreakpoint()
  const [open, setOpen] = useState(false)
  const isMobile = !screens.md

  const items = MENU.filter((m) => !m.roles || m.roles.includes(user.role)).map((m) => ({
    key: m.path,
    icon: m.icon,
    label: <Link to={m.path}>{m.label}</Link>,
  }))
  const menu = (
    <Menu
      mode="inline"
      theme="dark"
      items={items}
      selectedKeys={[`/${pathname.split('/')[1]}`]}
      onClick={() => setOpen(false)}
      style={{ borderInlineEnd: 0 }}
    />
  )

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {!isMobile && (
        <Layout.Sider theme="dark" width={220} className="app-sider">
          <Flex align="center" gap={10} style={{ padding: '22px 23px 20px' }}>
            <BrandMark size={34} />
            <Typography.Text strong style={{ fontSize: 19, color: '#f5f5ff' }}>
              IT Support
            </Typography.Text>
          </Flex>
          {menu}
        </Layout.Sider>
      )}
      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        placement="left"
        width={260}
        title="IT Support"
      >
        {menu}
      </Drawer>
      <Layout>
        <Layout.Header className="app-header" style={{ padding: '0 20px' }}>
          <Flex justify="space-between" align="center" gap={8} style={{ height: '100%' }}>
            {isMobile ? (
              <Button icon={<MenuOutlined />} aria-label="Цэс" onClick={() => setOpen(true)} />
            ) : (
              <span />
            )}
            <Flex align="center" gap={12}>
              <span className="app-avatar" aria-hidden>
                {user.name.charAt(0)}
              </span>
              <Typography.Text ellipsis type="secondary">
                {user.name} · {ROLE_LABEL[user.role]}
              </Typography.Text>
              <Button icon={<LogoutOutlined />} onClick={logout} aria-label="Гарах">
                {isMobile ? null : 'Гарах'}
              </Button>
            </Flex>
          </Flex>
        </Layout.Header>
        <Layout.Content style={{ padding: isMobile ? 16 : 24 }}>
          <Outlet />
        </Layout.Content>
      </Layout>
    </Layout>
  )
}
