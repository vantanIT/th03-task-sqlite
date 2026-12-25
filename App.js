
import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Alert,
  StyleSheet,
  Keyboard,
} from 'react-native';

import {
  initDatabase,
  loadTasks,
  insertTask,
  updateTask,
  deleteTask,
} from './src/db/tasksDb';

import TaskRow from './src/components/TaskRow';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [title, setTitle] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    initialize();
  }, []);

  async function initialize() {
    setLoading(true);
    setError('');

    try {
      await initDatabase();
      await refreshTasks();
    } catch (e) {
      setError('Không thể mở cơ sở dữ liệu. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  }

  async function refreshTasks() {
    try {
      const data = await loadTasks();
      setTasks(data);
      setError('');
    } catch (e) {
      setError('Không thể đọc danh sách công việc.');
      throw e;
    }
  }

  async function handleSave() {
    const cleanTitle = title.trim();

    if (!cleanTitle) {
      Alert.alert('Thiếu thông tin', 'Vui lòng nhập tên công việc.');
      return;
    }

    if (cleanTitle.length > 200) {
      Alert.alert('Quá dài', 'Tên công việc tối đa 200 ký tự.');
      return;
    }

    if (saving) return;

    setSaving(true);

    try {
      if (editingTask) {
        await updateTask(
          editingTask.id,
          cleanTitle,
          editingTask.completed
        );
      } else {
        await insertTask(cleanTitle);
      }

      setTitle('');
      setEditingTask(null);
      Keyboard.dismiss();
      await refreshTasks();
    } catch (e) {
      Alert.alert('Lỗi', e.message || 'Không thể lưu công việc.');
    } finally {
      setSaving(false);
    }
  }

  function handleEdit(task) {
    setEditingTask(task);
    setTitle(task.title);
  }

  function confirmDelete(task) {
    Alert.alert(
      'Xác nhận xóa',
      `Bạn có chắc muốn xóa "${task.title}" không?`,
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTask(task.id);
              await refreshTasks();
            } catch (e) {
              Alert.alert('Lỗi', 'Không thể xóa công việc.');
            }
          },
        },
      ]
    );
  }

  async function handleToggle(task) {
    try {
      await updateTask(
        task.id,
        task.title,
        !task.completed
      );
      await refreshTasks();
    } catch (e) {
      Alert.alert('Lỗi', 'Không thể cập nhật trạng thái.');
    }
  }

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(keyword.trim().toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>TH03 - QUẢN LÝ CÔNG VIỆC</Text>
        <Text style={styles.subtitle}>SQLite • CRUD • Tìm kiếm</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.sectionTitle}>
          {editingTask ? 'Sửa công việc' : 'Thêm công việc mới'}
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập tên công việc..."
          value={title}
          onChangeText={setTitle}
          maxLength={200}
          editable={!saving}
          onSubmitEditing={handleSave}
        />

        <View style={styles.formActions}>
          <TouchableOpacity
            style={[styles.saveButton, saving && styles.disabled]}
            onPress={handleSave}
            disabled={saving}
          >
            <Text style={styles.buttonText}>
              {saving ? 'Đang lưu...' : editingTask ? 'Lưu sửa' : '＋ Thêm'}
            </Text>
          </TouchableOpacity>

          {editingTask && (
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => {
                setEditingTask(null);
                setTitle('');
              }}
            >
              <Text style={styles.buttonText}>Hủy sửa</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Tìm kiếm công việc..."
        value={keyword}
        onChangeText={setKeyword}
      />

      <View style={styles.listHeader}>
        <Text style={styles.sectionTitle}>Danh sách công việc</Text>
        <TouchableOpacity
          onPress={refreshTasks}
          style={styles.reloadButton}
        >
          <Text style={styles.reloadText}>Tải lại</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2563EB" />
          <Text style={styles.hint}>Đang khởi tạo SQLite...</Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>
          <TouchableOpacity style={styles.saveButton} onPress={initialize}>
            <Text style={styles.buttonText}>Thử lại</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <TaskRow
              task={item}
              onToggle={handleToggle}
              onEdit={handleEdit}
              onDelete={confirmDelete}
            />
          )}
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <Text style={styles.empty}>
              {keyword.trim()
                ? 'Không tìm thấy công việc phù hợp.'
                : 'Chưa có công việc. Hãy thêm công việc đầu tiên!'}
            </Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FB',
  },
  header: {
    backgroundColor: '#1D4ED8',
    padding: 20,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#DBEAFE',
    marginTop: 5,
  },
  form: {
    backgroundColor: '#FFFFFF',
    margin: 12,
    padding: 14,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
    backgroundColor: '#FFFFFF',
  },
  formActions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  saveButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 8,
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
  cancelButton: {
    backgroundColor: '#64748B',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  search: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    padding: 12,
    marginHorizontal: 12,
    marginBottom: 12,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 12,
    marginBottom: 10,
  },
  reloadButton: {
    padding: 8,
  },
  reloadText: {
    color: '#2563EB',
    fontWeight: 'bold',
  },
  list: {
    paddingHorizontal: 12,
    paddingBottom: 20,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  hint: {
    marginTop: 10,
    color: '#64748B',
  },
  error: {
    color: '#B91C1C',
    textAlign: 'center',
    marginBottom: 12,
  },
  empty: {
    color: '#64748B',
    textAlign: 'center',
    marginTop: 30,
    padding: 16,
  },
});
