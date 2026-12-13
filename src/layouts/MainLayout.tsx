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
      items={items}
      selectedKeys={[`/${pathname.split('/')[1]}`]}
      onClick={() => setOpen(false)}
      style={{ borderInlineEnd: 0 }}
    />
  )

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {!isMobile && (
        <Layout.Sider theme="light" width={230}>
          <Typography.Title level={4} style={{ padding: '0 24px' }}>
            IT Support
          </Typography.Title>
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
        <Layout.Header style={{ background: '#fff', padding: '0 16px' }}>
          <Flex justify="space-between" align="center" gap={8} style={{ height: '100%' }}>
            {isMobile ? (
              <Button icon={<MenuOutlined />} aria-label="Цэс" onClick={() => setOpen(true)} />
            ) : (
              <span />
            )}
            <Flex align="center" gap={12}>
              <Typography.Text ellipsis>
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
