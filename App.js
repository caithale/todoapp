import React, {useState} from 'react';
import {StyleSheet, FlatList, SafeAreaView, View, Text, TextInput, TouchableOpacity} from 'react-native-web';
import {CheckBox} from '@rneui/themed';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#90D5FF',
  },

  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },

  input: {
    flex: 1,
    borderColor: '#517891',
    borderRadius: 6,
    padding: 10,
    borderRadius: 1,
  },

  addButton: {
    bacgkroundColor: '#517891',
    padding: 10,
    borderRadius: 6,
  },

  addButtonText: {
    color: '#fff',
    fontSize: 18,
  },

  taskContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginBotton: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: '#517891',
    borderRadius: 6,
  },

  taskText: {
    fontSize: 18,
    marginLeft: 10,
  },

  completedTask: {
    fontSize: 18,
    textDecorationLine: 'line-through',
    fontStyle: 'italic',
  },

  deleteButton: {
    backgroundColor: '#952a26',
    padding: 10,
    borderRadius: 5,
  },

  deleteButtonText: {
    color: '#fff',
    fontSize: 18,
  },

});

export default function App() {

  const [tasks, doTask] = useState([
    {key: '1', title: 'Finish Laundry', completed: false, description: ' Wash Uniform'},
    {key: '2', title: 'Complete Assignment', completed: false, description: ' Mobile Development Lab'},
    {key: '3', title: 'Make Dinner', completed: false, description: ' Taco Night'}
  ]);

  const [doNewTask, setNewTask] = useState('');
  const [doNewDescription, setNewDescription] = useState('');

  const addTask = () => {
    if (doNewTask.trim() !== '') {
      doTask([...tasks, {key: Date.now().toString(), title: doNewTask, completed: false, description: doNewDescription}]);
      setNewTask('');
      setNewDescription('');
      }
    };

  const toggleTodo = (taskKey) => {
    doTask(tasks.map(task =>
      task.key === taskKey ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (taskKey) => {
    doTask(tasks.filter(task => task.key !== taskKey));
  };



const renderTodo = ({ item }) => (
    <View style={styles.taskContainer}>
      <CheckBox checked={item.completed} onPress={() => toggleTodo(item.key)} />
      <Text style={[styles.taskText, item.completed && styles.completedTask]}>
        {item.title}
      </Text>
      <Text style={styles.descriptionText}>{item.description}</Text>

      <TouchableOpacity style={styles.deleteButton} onPress={() => deleteTask(item.key)}>
        <Text style={styles.deleteButtonText}>Delete Task</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type new task"
          value={doNewTask}
          onChangeText={setNewTask}
        />
        <TextInput
          style={styles.input}
          placeholder="Type task description"
          value={doNewDescription}
          onChangeText={setNewDescription}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>Add Task</Text>
        </TouchableOpacity>
      </View>

      <FlatList data={tasks} renderItem={renderTodo} />
    </SafeAreaView>
  );
}
