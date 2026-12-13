import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { loginAs, renderApp } from '@/test/utils'

const wait = { timeout: 5000 }

describe('нэвтрэлт ба routing', () => {
  it('нэвтрээгүй хэрэглэгчийг login руу чиглүүлнэ', () => {
    renderApp('/tickets')
    expect(screen.getByRole('button', { name: 'Нэвтрэх' })).toBeInTheDocument()
  })

  it('хоосон form-д validation алдаа харуулна', async () => {
    renderApp('/login')
    await userEvent.click(screen.getByRole('button', { name: 'Нэвтрэх' }))
    expect(await screen.findByText('И-мэйлээ оруулна уу')).toBeInTheDocument()
    expect(screen.getByText('Нууц үг дор хаяж 8 тэмдэгт байна')).toBeInTheDocument()
  })

  it('буруу нууц үгэнд алдаа харуулна', async () => {
    renderApp('/login')
    await userEvent.type(screen.getByLabelText('И-мэйл'), 'admin@demo.mn')
    await userEvent.type(screen.getByLabelText('Нууц үг'), 'wrongpassword')
    await userEvent.click(screen.getByRole('button', { name: 'Нэвтрэх' }))
    expect(
      await screen.findByText('И-мэйл эсвэл нууц үг буруу байна.', {}, wait),
    ).toBeInTheDocument()
  })

  it('зөв мэдээллээр нэвтэрч dashboard руу орно', async () => {
    renderApp('/login')
    await userEvent.type(screen.getByLabelText('И-мэйл'), 'admin@demo.mn')
    await userEvent.type(screen.getByLabelText('Нууц үг'), 'demo1234')
    await userEvent.click(screen.getByRole('button', { name: 'Нэвтрэх' }))
    expect(await screen.findByText('Нийт хүсэлт', {}, wait)).toBeInTheDocument()
  })

  it('ажилтан хэрэглэгчийн хуудсанд орвол 403', () => {
    loginAs('u1')
    renderApp('/users')
    expect(screen.getByText('Танд энэ хуудсыг үзэх эрх байхгүй.')).toBeInTheDocument()
  })

  it('байхгүй хаягт 404', () => {
    renderApp('/baihgui')
    expect(screen.getByText('Хуудас олдсонгүй.')).toBeInTheDocument()
  })

  it('гараад өөр хэрэглэгчээр нэвтрэхэд өмнөх хуудас руу буцахгүй', async () => {
    loginAs('u3')
    renderApp('/users')
    await userEvent.click(screen.getByRole('button', { name: 'Гарах' }))
    await userEvent.type(screen.getByLabelText('И-мэйл'), 'employee@demo.mn')
    await userEvent.type(screen.getByLabelText('Нууц үг'), 'demo1234')
    await userEvent.click(screen.getByRole('button', { name: 'Нэвтрэх' }))
    expect(await screen.findByText('Нийт хүсэлт', {}, wait)).toBeInTheDocument()
  })
})
