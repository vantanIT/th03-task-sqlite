
import * as SQLite from 'expo-sqlite';

let db;

export async function initDatabase() {
  try {
    db = await SQLite.openDatabaseAsync('tasks.db');

    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        completed INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL
      );
    `);

    return true;
  } catch (error) {
    console.error('Lỗi khởi tạo SQLite:', error);
    throw error;
  }
}

function getDatabase() {
  if (!db) {
    throw new Error('Cơ sở dữ liệu chưa được khởi tạo.');
  }
  return db;
}

export async function loadTasks() {
  return await getDatabase().getAllAsync(
    'SELECT * FROM tasks ORDER BY id DESC'
  );
}

export async function insertTask(title) {
  const cleanTitle = title.trim();

  if (!cleanTitle) {
    throw new Error('Tên công việc không được để trống.');
  }

  await getDatabase().runAsync(
    'INSERT INTO tasks (title, completed, created_at) VALUES (?, 0, ?)',
    cleanTitle,
    new Date().toISOString()
  );
}

export async function updateTask(id, title, completed) {
  const cleanTitle = title.trim();

  if (!cleanTitle) {
    throw new Error('Tên công việc không được để trống.');
  }

  await getDatabase().runAsync(
    'UPDATE tasks SET title = ?, completed = ? WHERE id = ?',
    cleanTitle,
    completed ? 1 : 0,
    id
  );
}

export async function deleteTask(id) {
  await getDatabase().runAsync(
    'DELETE FROM tasks WHERE id = ?',
    id
  );
}
