// Бэклог: просмотр, создание задачи, перенос задачи в спринт (с проверкой ёмкости)
const express = require('express');
const db = require('../data/db');
const { ah } = require('./util');

const router = express.Router();

// Просмотр бэклога
router.get('/backlog', ah(async (req, res) => {
  const created = Number(req.query.created) || null;
  const filter = db.stages.includes(req.query.stage) ? req.query.stage : '';
  const tasks = await db.backlogTasks();
  res.render('backlog', {
    filter, total: tasks.length,
    title: 'Бэклог',
    tasks: filter ? tasks.filter(t => t.stage === filter) : tasks,
    created,
    createdTask: created ? await db.findTask(created) : null,
  });
}));

// Форма новой задачи
router.get('/tasks/new', (req, res) => {
  res.render('task-new', { title: 'Новая задача', errors: {}, form: {} });
});

// Создание задачи в бэклоге (изменение данных)
router.post('/tasks', ah(async (req, res) => {
  const form = {
    title: (req.body.title || '').trim(),
    assigneeId: req.body.assigneeId ? Number(req.body.assigneeId) : null,
    storyPoints: Number(req.body.storyPoints),
    priority: req.body.priority,
    stage: req.body.stage ?? db.stages[0],
  };

  // Ошибки по полям — чтобы показать каждую под своим полем формы
  const errors = {};
  if (!db.stages.includes(form.stage)) errors.stage = 'Выберите этап производства.';
  if (!form.title) errors.title = 'Укажите название задачи.';
  else if (form.title.length > 120) errors.title = 'Название задачи — не длиннее 120 символов.';
  if (!db.FIBONACCI.includes(form.storyPoints)) {
    errors.storyPoints = `Оценка в story points должна быть числом из шкалы Фибоначчи: ${db.FIBONACCI.join(', ')}.`;
  }
  if (!db.PRIORITIES.includes(form.priority)) errors.priority = 'Выберите приоритет задачи.';
  if (form.assigneeId !== null && !res.locals.users.some((u) => u.id === form.assigneeId)) {
    errors.assigneeId = 'Выбранный исполнитель не входит в команду проекта.';
  }

  if (Object.keys(errors).length) {
    return res.status(422).render('task-new', { title: 'Новая задача', errors, form: req.body });
  }

  const id = await db.addTask(form);
  res.redirect(303, `/backlog?created=${id}`);
}));

// Перенос задачи из бэклога в текущий спринт
router.post('/backlog/:id/to-sprint', ah(async (req, res, next) => {
  const result = await db.moveToSprint(Number(req.params.id), res.locals.sprint.id, res.locals.currentUser.id);
  if (!result) return next(); // нет такой задачи в бэклоге → 404
  if (result.refusalId) return res.redirect(303, `/sprint-overload?id=${result.refusalId}`);
  res.redirect(303, `/sprint?added=${req.params.id}`);
}));

router.get('/notifications', ah(async (req, res) => {
  const { rows } = await db.pool.query(`SELECT n.*, t.title, t.story_points
    FROM notifications n JOIN tasks t ON n.task_id=t.id ORDER BY n.id DESC`);
  res.render('notifications', { title: 'Уведомления', items: rows });
}));

router.post('/notifications/:id(\\d+)/read', ah(async (req, res) => {
  await db.pool.query('UPDATE notifications SET read_at=now() WHERE id=$1 AND read_at IS NULL', [req.params.id]);
  res.redirect(303, '/notifications');
}));

module.exports = router;
