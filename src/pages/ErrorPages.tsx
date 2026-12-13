import { Button, Result } from 'antd'
import { Link } from 'react-router-dom'

const home = (
  <Link to="/dashboard">
    <Button type="primary">Нүүр хуудас</Button>
  </Link>
)

export const ForbiddenPage = () => (
  <Result status="403" title="403" subTitle="Танд энэ хуудсыг үзэх эрх байхгүй." extra={home} />
)

export const NotFoundPage = () => (
  <Result status="404" title="404" subTitle="Хуудас олдсонгүй." extra={home} />
)
