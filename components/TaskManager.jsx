import { StyleSheet, Text, View } from 'react-native'
import React from 'react'



const TaskManager = () => {
  return (
    <View>
      <Text>TaskManager</Text>
    </View>
  )
}

const deleteTask = async (taskId) => {
  try{
    const updated = tasks.filter((task) => task.id !== taskId)
    setTasks(updated)
    await AsyncStorage.setItem('tasks', JSON.stringify(updated))
  }
}

export default TaskManager

const styles = StyleSheet.create({})