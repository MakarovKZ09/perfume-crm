# Perfume CRM — CRM-система для парфюмерного бизнеса

Веб-приложение для управления парфюмерным бизнесом: учёт товаров, управление продажами, складом, сменами и клиентской базой.

## Возможности

- **Управление продажами** — интерфейс оформления продаж с отслеживанием статусов сделок
- **Учёт склада** — контроль остатков в миллилитрах, оповещение при достижении минимального остатка
- **Управление сменами** — открытие/закрытие рабочих смен с фиксацией времени
- **Клиентская база** — хранение данных о клиентах и истории покупок
- **Мультитенантность** — поддержка нескольких компаний в одной системе
- **Ролевая модель** — разграничение доступа (admin / employee)
- **Миграции БД** — управление схемой базы данных через Alembic

## Технологии

### Backend
- **Python 3.11+**
- **FastAPI** — асинхронный REST API
- **SQLAlchemy** — ORM для работы с базой данных
- **Alembic** — миграции базы данных
- **Pydantic** — валидация данных
- **Uvicorn** — ASGI-сервер

### Frontend
- **React 18** — пользовательский интерфейс
- **Vite 5** — сборка и dev-сервер
- **JavaScript (JSX)** — компоненты и логика

### Инфраструктура
- **PostgreSQL 15** — реляционная база данных
- **Docker / Docker Compose** — контейнеризация и оркестрация

## Структура проекта

```
perfume-crm/
├── backend/
│   ├── main.py              # Точка входа FastAPI
│   ├── database.py          # Подключение к PostgreSQL
│   ├── models.py            # SQLAlchemy-модели (Company, User, Deal)
│   ├── requirements.txt     # Python-зависимости
│   ├── Dockerfile           # Docker-образ backend
│   └── alembic/             # Миграции базы данных
│       ├── env.py
│       └── versions/
├── frontend/
│   ├── src/
│   │   ├── main.jsx         # Точка входа React
│   │   └── App.jsx          # Основной компонент
│   ├── index.html           # HTML-шаблон
│   ├── package.json         # Node.js-зависимости
│   ├── vite.config.js       # Конфигурация Vite
│   └── Dockerfile           # Docker-образ frontend
├── docker-compose.yml       # Оркестрация сервисов
└── README.md
```

## Модели данных

### Company (Компания)
| Поле       | Тип      | Описание              |
|------------|----------|-----------------------|
| id         | Integer  | Первичный ключ        |
| name       | String   | Название компании     |
| created_at | DateTime | Дата создания         |

### User (Пользователь)
| Поле            | Тип      | Описание                          |
|-----------------|----------|-----------------------------------|
| id              | Integer  | Первичный ключ                    |
| company_id      | Integer  | FK → Company                     |
| email           | String   | Уникальный email                  |
| hashed_password | String   | Хешированный пароль               |
| full_name       | String   | ФИО                               |
| role            | String   | Роль (admin / employee)           |
| is_active       | Boolean  | Активен ли аккаунт                |

### Deal (Сделка)
| Поле        | Тип      | Описание                  |
|-------------|----------|---------------------------|
| id          | Integer  | Первичный ключ            |
| company_id  | Integer  | FK → Company             |
| client_id   | Integer  | FK → Client              |
| product_id  | Integer  | FK → Product             |
| quantity    | Integer  | Количество                |
| total_price | Integer  | Итоговая стоимость        |
| profit      | Integer  | Прибыль                   |
| status      | String   | Статус сделки             |

### Product (Товар)
| Поле         | Тип   | Описание                          |
|--------------|-------|-----------------------------------|
| id           | Integer | Первичный ключ                  |
| brand        | String  | Бренд парфюмерии                |
| name         | String  | Название продукта               |
| stock_ml     | Float   | Остаток на складе (мл)          |
| min_stock_ml | Float   | Минимальный остаток для заказа  |

## Запуск

### Через Docker Compose (рекомендуется)

```bash
git clone https://github.com/MakarovKZ09/perfume-crm.git
cd perfume-crm
docker-compose up --build
```

После запуска:
- **Frontend:** http://localhost:8080
- **Backend API:** http://localhost:8000
- **API Documentation (Swagger):** http://localhost:8000/docs

### Локальный запуск (без Docker)

**Backend:**
```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Linux/Mac
# .venv\Scripts\activate         # Windows
pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

**PostgreSQL:**
Убедитесь, что PostgreSQL запущен и создана база `perfume_crm_db`.

## API Endpoints

| Метод | Путь         | Описание              |
|-------|--------------|-----------------------|
| GET   | `/`          | Проверка статуса API  |
| GET   | `/products/` | Список товаров        |
| GET   | `/shifts/active/` | Активная смена   |

## Автор

**Кусаинов Арслан Ерболатович**
- Email: kussainov.ars@gmail.com
- GitHub: [MakarovKZ09](https://github.com/MakarovKZ09)
