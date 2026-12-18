exports.up = knex => knex.raw(`ALTER TABLE tasks ADD COLUMN stage TEXT NOT NULL DEFAULT 'Не указан'
 CHECK (stage IN ('Не указан','Подготовка','Съёмка','Монтаж'))`);
exports.down = knex => knex.schema.alterTable('tasks', t => t.dropColumn('stage'));
