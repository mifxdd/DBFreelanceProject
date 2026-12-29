# BD_FREELANCE_PROJECT (БД «Интернет-платформа для фрилансеров»)

Информационная система для автоматизации работы биржи фриланса: ведение каталога категорий услуг и справочника навыков, регистрация заказчиков и исполнителей, публикация проектов и приём откликов. Бэкенд реализован на Node.js и Express с использованием ORM Sequelize и СУБД PostgreSQL в Docker.

## Инструкции по установке

1. Клонируйте репозиторий:
   ```bash
   git clone https://github.com
   cd BD_FREELANCE_PROJECT
   ```
2. Проверьте переменные окружения в `.env` (порты PostgreSQL и Node.js).
3. Запустите PostgreSQL и приложение в Docker Compose:
   ```bash
   docker compose up -d --build
   ```

## Использование

Приложение доступно по адресу `http://localhost:6868` (PostgreSQL проброшен на порт `5433`).

Примеры запросов:

```powershell
Invoke-RestMethod -Uri "http://localhost:6868/api/categories/" -Method Post -ContentType "application/json" -Body '{"name":"Web Development","description":"Root category","baseCategoryId":null}'

Invoke-RestMethod -Uri "http://localhost:6868/api/projects/1/categoryname" -Method Get
```

## Документация

* Интерактивная спецификация OpenAPI 3.0 (Swagger UI): `http://localhost:6868/api-docs/`
* Основные эндпоинты: `/api/categories`, `/api/clients`, `/api/projects`, `/api/projects/paged`, `/api/projects/:id/categoryname`, `/api/projects/:id/category`

## Вклад

Форкните репозиторий, создайте ветку под задачу (`git checkout -b feature/new-endpoint`), зафиксируйте изменения и откройте Pull Request.

## Лицензия

Учебный проект распространяется под лицензией MIT.

## Контактная информация

Автор: Маткаримов Бехруз (группа И-3-25) — вопросы и предложения принимаются через раздел Issues репозитория.

## Благодарности

Проект построен на базе стека с открытым исходным кодом: Node.js, Express, Sequelize, PostgreSQL, Swagger UI Express и Docker.
