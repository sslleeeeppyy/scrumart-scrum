const TEAM = [
  ['Анна Смирнова', 'Продюсер'],
  ['Илья Котов', 'Режиссёр'],
  ['Денис Орлов', 'Оператор'],
  ['Мария Лебедева', 'Монтажёр'],
];
// Ёмкость 21 SP — velocity команды из второй работы
const SPRINT = { number: 1, goal: 'Пре-продакшн: сценарий, раскадровка, подготовка к съёмке', start: '2026-11-16', end: '2026-11-27', capacity: 21 };

const SCHEMA = `
-- USER третьего курса без email и password_hash: входа в систему в этой версии нет
CREATE TABLE IF NOT EXISTS users (
  id    SERIAL PRIMARY KEY,
  name  TEXT NOT NULL UNIQUE,
  role  TEXT NOT NULL CHECK (role IN ('Продюсер', 'Режиссёр', 'Оператор', 'Монтажёр'))
);

-- SPRINT третьего курса без project_id: проект в этой версии один
CREATE TABLE IF NOT EXISTS sprints (
  id          SERIAL PRIMARY KEY,
  number      INTEGER NOT NULL UNIQUE,
  goal        TEXT NOT NULL,
  start_date  DATE NOT NULL,
  end_date    DATE NOT NULL,
  capacity    INTEGER NOT NULL CHECK (capacity > 0)
);

-- TASK третьего курса: признак «в спринте» заменён ссылкой sprint_id (NULL — задача в бэклоге)
CREATE TABLE IF NOT EXISTS tasks (
  id            SERIAL PRIMARY KEY,
  title         TEXT NOT NULL CHECK (title <> '' AND length(title) <= 120),
  assignee_id   INTEGER REFERENCES users(id) ON DELETE SET NULL,
  story_points  INTEGER NOT NULL CHECK (story_points IN (1, 2, 3, 5, 8, 13, 21)),
  priority      TEXT NOT NULL CHECK (priority IN ('Высокий', 'Средний', 'Низкий')),
  status        TEXT NOT NULL DEFAULT 'К выполнению' CHECK (status IN ('К выполнению', 'В работе', 'Готово')),
  sprint_id     INTEGER REFERENCES sprints(id) ON DELETE SET NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Новая таблица: отказ по ёмкости спринта сохраняется и переживает перезапуск
CREATE TABLE IF NOT EXISTS sprint_refusals (
  id            SERIAL PRIMARY KEY,
  task_id       INTEGER NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  sprint_id     INTEGER NOT NULL REFERENCES sprints(id) ON DELETE CASCADE,
  attempted_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  sprint_load   INTEGER NOT NULL,
  capacity      INTEGER NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS notifications (
 id SERIAL PRIMARY KEY,
 task_id INTEGER NOT NULL UNIQUE REFERENCES tasks(id) ON DELETE CASCADE,
 created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
 read_at TIMESTAMPTZ
);
`;


exports.up = async knex => {
  await knex.raw(SCHEMA);
  for (const [name, role] of TEAM) await knex('users').insert({name, role}).onConflict('name').ignore();
  const {number, goal, start, end, capacity} = SPRINT;
  await knex('sprints').insert({number, goal, start_date:start, end_date:end, capacity}).onConflict('number').ignore();
};
exports.down = async () => { throw Error('Для отката используйте резервную копию'); };
