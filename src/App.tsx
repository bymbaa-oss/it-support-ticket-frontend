import { App as AntApp, ConfigProvider } from 'antd'
import mnMN from 'antd/locale/mn_MN'
import { AppRoutes } from '@/app/router/AppRoutes'

export default function App() {
  return (
    <ConfigProvider locale={mnMN} theme={{ token: { colorPrimary: '#1456b8', borderRadius: 6 } }}>
      <AntApp>
        <AppRoutes />
      </AntApp>
    </ConfigProvider>
  )
}
