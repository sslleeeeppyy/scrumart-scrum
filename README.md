# ScrumArt — модуль Scrum
## Описание
Продюсер видеостудии собирает план ролика на один спринт. Режиссёр, оператор и монтажёр видят очередь работ и загрузку на общей доске.
## Функции
- Главная показывает цель, даты, загрузку и размер бэклога. Продюсер создаёт задачи и отправляет их из бэклога в спринт.
- Участники переводят карточки из «К выполнению» в «В работе», затем в «Готово». В «Отказах» доступна последняя неудачная попытка переноса и её расчёт.
- При создании задачи команда получает одно общее уведомление. Откройте «Уведомления» и нажмите «Отметить прочитанным», чтобы изменить статус для всех.
## Правила
Название от 1 до 120 символов после обрезки пробелов, приоритет высокий, средний или низкий, оценка 1, 2, 3, 5, 8, 13 или 21 SP. Исполнитель из команды или не назначен. В спринте максимум 21 SP с учётом готовых задач. При превышении лимита задача остаётся в бэклоге.

Этап производства в форме и бэклоге — «Подготовка», «Съёмка», «Монтаж» или «Не указан» (по умолчанию). Knex 3.1.0 применяет миграции при старте.
В бэклоге выберите этап и нажмите «Применить». Ссылка «Сбросить» возвращает весь список.

## Стек и компоненты
Компонент | Технология и версия | Назначение
---|---|---
app | Node.js 20, Express 4.21.2, EJS 3.1.10 | Обработка запросов и страницы
Интерфейс | Bootstrap 5.3.3, Icons 1.11.3 | Стили и иконки без CDN
db | PostgreSQL 16, pg 8.16.3 | Хранение данных в dbdata
backup, restore | PostgreSQL 16 | pg_dump и psql по запросу

## Ограничения версии 0.0.7
Один проект, один спринт, четыре вымышленных участника. Входа и разграничения прав нет. Используйте только тестовые данные в изолированной среде.

## Быстрая установка
Нужны Git, Docker с Compose v2 и свободный порт 8080.

```text
Репозиторий: https://github.com/sslleeeeppyy/scrumart-scrum
Ветка: lab7
Pull Request: https://github.com/sslleeeeppyy/scrumart-scrum/pull/7
Образ: nikitavrazhkin/mispisit-lab1:0.0.7
Адрес: http://localhost:8080

git clone -b lab7 https://github.com/sslleeeeppyy/scrumart-scrum
cd scrumart-scrum
docker compose up -d
```

## Резервная копия
Выполните `docker compose run --rm backup`. Храните backup/app.sql отдельно от сервера. Для замены тестовой базы остановите приложение командой `docker compose stop app`, выполните `docker compose run --rm restore`, затем `docker compose up -d`.
## Версии
[История изменений](CHANGELOG.md)

## Документация
- [docs/user-guide.md](docs/user-guide.md)
- [docs/operations.md](docs/operations.md)
- [docs/development.md](docs/development.md)
- [docs/testing.md](docs/testing.md)
- [CONTRIBUTING.md](CONTRIBUTING.md)
- [AGENTS.md](AGENTS.md)
- [LICENSE](LICENSE)
[Образ на Docker Hub](https://hub.docker.com/r/nikitavrazhkin/mispisit-lab1/tags?name=0.0.7)

## Задачи на развитие
- [Права студии и заказчика](https://github.com/sslleeeeppyy/scrumart-scrum/issues/8)
- [Проверка резервных копий](https://github.com/sslleeeeppyy/scrumart-scrum/issues/9)
