# IT Support Ticket System (Frontend MVP)

IT-д хүсэлт илгээж, шийдэгдэх хүртэл нь хянах вэб систем. Backend-гүй, MSW-ээр хийсэн mock API дээр ажиллана. Доторх бүх өгөгдөл зохиомол.

## Ажиллуулах

Node.js 22 дээр шалгасан.

```bash
npm ci
npm run dev        # http://localhost:5173
```

| Команд | Зориулалт |
|---|---|
| `npm test` | Unit, component тест |
| `npm run lint` | ESLint |
| `npm run build` | Төрөл шалгаад production build |
| `npm run preview` | Build-ийг локал дээр шалгах |

## Туршилтын бүртгэл

Нууц үг бүгдэд `demo1234`.

| И-мэйл | Эрх |
|---|---|
| employee@demo.mn, employee2@demo.mn | Employee |
| support@demo.mn, support2@demo.mn | IT Support |
| admin@demo.mn | Admin |

Mock өгөгдөл `localStorage`-д хадгалагдана. Анхны байдалд оруулах бол `it-support-mock-db` түлхүүрийг устгана.

## Технологи

React 18, TypeScript, Vite, Ant Design, React Router, Zustand, Axios, React Hook Form, Zod, MSW, Vitest, React Testing Library, ESLint, Prettier.

## Бүтэц

```
src/
  app/         store, router (эрхийн хамгаалалт)
  layouts/     sidebar, header
  pages/       хуудас бүр
  features/    auth, dashboard, tickets, users
  components/  дахин ашиглах компонент
  services/    API client, service layer
  mocks/       MSW handler, туршилтын өгөгдөл
  hooks/ utils/ types/ constants/
```

Өгөгдлийн урсгал: `Page → hook → service → apiClient → MSW (дараа нь бодит API)`

## Эрхийн дүрэм (`src/utils/permissions.ts`)

| Үйлдэл | Employee | IT Support | Admin |
|---|---|---|---|
| Хүсэлт харах | Өөрийнх | Бүгд | Бүгд |
| Үүсгэх | Тийм | Үгүй | Үгүй |
| Засах | Өөрийн OPEN | CLOSED биш бүгд | Үгүй |
| Хуваарилах | Үгүй | Тийм | Үгүй |
| Төлөв өөрчлөх | Өөрийн RESOLVED: хаах, дахин нээх | Тийм | Үгүй |
| Сэтгэгдэл | Өөрийн хүсэлт | Тийм | Тийм |
| Хэрэглэгчийн жагсаалт харах | Үгүй | Үгүй | Тийм |

CLOSED хүсэлтэд өөрчлөлт, сэтгэгдэл нэмэхгүй. Эдгээр нь **таамаглал** тул удирдагчаар батлуулна.

Frontend-ийн эрхийн шалгалт бодит аюулгүй байдлын хамгаалалт биш. Бодит backend сервер талд заавал шалгана.

## API contract (эхний хувилбар)

Хариу: `{ "data": ... }`, жагсаалт: `{ "data": [], "meta": { "page", "pageSize", "total" } }`, алдаа: `{ "error": { "code", "message" } }`

| Method | Endpoint | Тайлбар |
|---|---|---|
| POST | /auth/login | `{ email, password }` → `{ token, user }` |
| GET | /auth/me | Нэвтэрсэн хэрэглэгч |
| GET | /tickets | `page, pageSize, search, status, priority, category` |
| GET | /tickets/:id | Дэлгэрэнгүй |
| POST | /tickets | `{ title, description, category, priority }` |
| PATCH | /tickets/:id | Засах |
| PATCH | /tickets/:id/status | `{ status }` |
| PATCH | /tickets/:id/assign | `{ assignedTo }` |
| GET, POST | /tickets/:id/comments | `{ body }` |
| GET | /tickets/:id/history | Өөрчлөлтийн түүх (даалгаврын жишигт нэмсэн) |
| GET | /users | Employee-д и-мэйл, нэгжийг хоосон буцаана |
| GET | /dashboard | Эрхэд харагдах хүсэлтийн статистик |

Алдааны код: 401, 403, 404, 409 (буруу төлөв шилжилт), 422 (validation).

## Бодит API холбох

`.env`-д `VITE_API_URL=<хаяг>`, `VITE_ENABLE_MOCK=false` болгоно. Backend энэ contract-ийг дагавал UI код өөрчлөхгүй. Бодит нэвтрэлтэд token хадгалах аргыг дахин шийднэ.

## Deployment

`npm run build` → `dist/` хавтсыг static hosting-д байрлуулна. SPA тул бүх хаягийг `index.html` рүү чиглүүлнэ (`vercel.json`, `public/_redirects` бэлэн). Mock API service worker ашигладаг тул HTTPS эсвэл localhost шаардлагатай.

Figma холбоос: https://www.figma.com/design/tPJluicjKfvaawCG2MkHog

- Нууц үг, token бүгд туршилтынх.
- Хэрэглэгч нэмэх, засах боломжгүй (зөвхөн жагсаалт).
- `/auth/me` service бичигдсэн ч session сэргээхэд хараахан ашиглаагүй.
- Хуудас lazy load хийгээгүй.
- Гар утсан дээр хүсэлтийн хүснэгтийг хөндлөн гүйлгэж үзнэ.
