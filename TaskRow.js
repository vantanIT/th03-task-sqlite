
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function TaskRow({
  task,
  onToggle,
  onEdit,
  onDelete,
}) {
  return (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.taskInfo}
        onPress={() => onToggle(task)}
      >
        <Text style={styles.checkbox}>
          {task.completed ? '☑' : '☐'}
        </Text>

        <Text
          style={[
            styles.title,
            task.completed && styles.completed,
          ]}
        >
          {task.title}
        </Text>
      </TouchableOpacity>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => onEdit(task)}
        >
          <Text style={styles.buttonText}>Sửa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(task)}
        >
          <Text style={styles.buttonText}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 2,
  },
  taskInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  checkbox: {
    fontSize: 23,
    marginRight: 10,
    color: '#2563EB',
  },
  title: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
  },
  completed: {
    textDecorationLine: 'line-through',
    color: '#9CA3AF',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  editButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  deleteButton: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
