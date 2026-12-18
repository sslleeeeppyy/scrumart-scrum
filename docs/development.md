# Разработка
Используйте Node.js 20 и Docker Compose v2. Выполните из корня ветки lab7 на отдельном стенде со свободным портом 8080.
```sh
docker build -t nikitavrazhkin/mispisit-lab1:0.0.7 .
docker compose -p scrumdev up -d
docker compose -p scrumdev logs app
```
Откройте http://localhost:8080. После правок повторите сборку и запуск. Для остановки выполните `docker compose -p scrumdev down`.

server.js подключает маршруты routes и шаблоны views. Стили в public, SQL в data/db.js. Knex 3.1.0 выполняет новые файлы migrations по порядку. Не редактируйте применённые миграции. Проверяйте чистую установку и переход с предыдущей схемы.

Сообщите об ошибке в [Issues](https://github.com/sslleeeeppyy/scrumart-scrum/issues) с версией, шагами, ожидаемым и фактическим результатом без личных данных. Для задачи создайте ветку feature/номер-тема или fix/номер-тема. Один коммит — одно изменение, в заголовке глагол и предмет. В PR в main укажите номер задачи, результат [проверки](testing.md), снимок интерфейса и откат. Обновите CHANGELOG и документацию. Опубликованные теги не заменяйте.
