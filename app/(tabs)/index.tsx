import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Button,
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import Icon from "react-native-vector-icons/MaterialIcons";

interface Todo {
  id: string;
  task: string;
  isCompleted: boolean;
  dueDate?: string;
}

export default function App() {
  const [task, setTask] = useState<string>("");
  const [dueDate, setDueDate] = useState<Date | undefined>(undefined);
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [todos, setTodos] = useState<Todo[]>([]);

  // Add a new todo
  const addTodo = () => {
    if (task.trim() !== "") {
      setTodos([
        ...todos,
        {
          id: Date.now().toString(),
          task,
          isCompleted: false,
          dueDate: dueDate ? dueDate.toDateString() : undefined,
        },
      ]);
      setTask("");
      setDueDate(undefined);
    }
  };

  // Toggle completed
  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
      )
    );
  };

  // Remove todo
  const removeTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Date picker handlers
  const showDatePicker = () => setDatePickerVisibility(true);
  const hideDatePicker = () => setDatePickerVisibility(false);
  const handleConfirm = (date: Date) => {
    setDueDate(date);
    hideDatePicker();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Background */}
      <View style={[styles.topBackground, { backgroundColor: "#6a11cb" }]}>
        <View style={styles.header}>
          <View>
            <Text style={styles.helloText}>Hello!</Text>
            <Text style={styles.nameText}>Keerthi</Text>
          </View>
          <View style={styles.rightHeader}>
            <TouchableOpacity style={styles.iconWrapper}>
              <Ionicons name="notifications-outline" size={24} color="#fff" />
            </TouchableOpacity>
            <Image
              source={{ uri: "https://randomuser.me/api/portraits/women/44.jpg" }}
              style={styles.avatar}
            />
          </View>
        </View>
      </View>

      {/* Bottom Section */}
      <View style={styles.bottomContainer}>
        <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Todo List</Text>

        {/* Task Input + Calendar */}
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Enter task"
            value={task}
            onChangeText={setTask}
          />
          <TouchableOpacity onPress={showDatePicker} style={{ marginLeft: 10 }}>
            <Ionicons name="calendar-outline" size={28} color="#00796b" />
          </TouchableOpacity>
        </View>

        {/* Show selected due date */}
        {dueDate && (
          <Text style={{ marginVertical: 5, color: "#555" }}>
            Due: {dueDate.toDateString()}
          </Text>
        )}

        {/* Date Picker Modal */}
        <DateTimePickerModal
          isVisible={isDatePickerVisible}
          mode="date"
          onConfirm={handleConfirm}
          onCancel={hideDatePicker}
        />

        <Button title="Add Task" onPress={addTodo} />

        {/* Todo List */}
        <FlatList
          style={{ marginTop: 10 }}
          data={todos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Pressable onPress={() => toggleTodo(item.id)}>
                <Text style={styles.checkbox}>
                  {item.isCompleted ? "☑️" : "⬜"}
                </Text>
              </Pressable>
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text
                  style={[styles.text, item.isCompleted && styles.completedText]}
                >
                  {item.task}
                </Text>
                {item.dueDate && (
                  <Text style={{ color: "#555", fontSize: 12 }}>
                    Due: {item.dueDate}
                  </Text>
                )}
              </View>
              <Text style={styles.delete} onPress={() => removeTodo(item.id)}>
                <Icon name="delete" size={20} color="red" />
              </Text>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  topBackground: {
    height: "30%",
    paddingHorizontal: 20,
    paddingTop: 50,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  helloText: { fontSize: 16, color: "#fff" },
  nameText: { fontSize: 22, fontWeight: "bold", color: "#fff" },
  rightHeader: { flexDirection: "row", alignItems: "center" },
  iconWrapper: { marginRight: 15 },
  avatar: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: "#fff" },
  bottomContainer: {
    flex: 1,
    backgroundColor: "#fff",
    marginTop: -20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
  },
  sectionTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 15 },
  input: {
    borderWidth: 1,
    borderColor: "#00796b",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 5,
    marginBottom: 10,
  },
  checkbox: { fontSize: 20, marginRight: 10 },
  text: { fontSize: 16, flex: 1 },
  completedText: { textDecorationLine: "line-through", color: "gray" },
  delete: { color: "red", fontWeight: "bold", marginLeft: 10 },
});
