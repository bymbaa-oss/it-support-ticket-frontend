import { App as AntApp, ConfigProvider, theme } from 'antd'
import mnMN from 'antd/locale/mn_MN'
import { AppRoutes } from '@/app/router/AppRoutes'

export default function App() {
  return (
    <ConfigProvider locale={mnMN} theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: '#6f58e7',
          colorLink: '#aba2ff',
          colorLinkHover: '#c9c3ff',
          colorBgBase: '#191c3a',
          colorBgLayout: '#262942',
          colorBgContainer: '#191c3a',
          colorBgElevated: '#202442',
          colorBorder: '#3b4265',
          colorBorderSecondary: '#303455',
          colorText: '#e3e5f7',
          colorTextHeading: '#f5f5ff',
          colorTextSecondary: '#b3b8d5',
          fontFamily: "Inter, -apple-system, 'Segoe UI', Roboto, sans-serif",
          borderRadius: 7,
        },
      }}>
      <AntApp>
        <AppRoutes />
      </AntApp>
    </ConfigProvider>
  )
}
