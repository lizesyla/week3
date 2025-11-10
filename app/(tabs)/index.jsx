import { View, Text, StyleSheet, StatusBar, TextInput, TouchableOpacity, FlatList } from 'react-native'
import { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Link } from 'expo-router'

const index = () => {
    const [tasks, setTasks] = useState([])
    const [task, setTask] = useState("")

    const addTask = () => {
        if(task.trim() === "") return;

        const newTask = {id: Date.now().toString(), title: task}
        setTasks([...tasks, newTask])
        setTask('')
    }

    const renderSeparator = ()=>(
        <View style = {{height: 10}}></View>
    )

    const renderHeader = () =>(
        <Text style={styles.listHeader}>Your tasks</Text>
    )

    const renderFooter = () =>(
        <Text style={styles.listFooter}>End of the list</Text>
    )

    const renderEmpty = () =>{
        <Text style={styles.emptyText}>no tasks yet!</Text>
    }

    const deleteTask = (id) => {
        setTasks(tasks.filter((task)=> task.id !== id))
    }

  return (
    <SafeAreaView style = {styles.container}>
        <StatusBar backgroundColor="#ccc" barStyle="dark-content"/> //per android
        <View style={styles.row}>
            <TextInput style={styles.input} value={task} onChangeText={setTask} placeholder='Add a task here...'/>
            <TouchableOpacity onPress={addTask}>
                <View style={styles.addBtn}>
                    <Text style={{color: '#fff'}}>Add task</Text>
                </View>
            </TouchableOpacity>
        </View>

        <FlatList style={styles.list} data={tasks} keyExtractor={(item) => item.id} 
            renderItem={({item}) => (
                <View style={styles.taskItem}>
                    <Link href="task/22">
                        <Text>{item.title}</Text>
                    </Link>
                    <TouchableOpacity onPress={()=> deleteTask(item.id)}>
                        <Text style={{color: 'red'}}>delete</Text>
                    </TouchableOpacity>
                </View>
            )}
            ItemSeparatorComponent={renderSeparator}
            ListHeaderComponent={renderHeader}
            ListFooterComponent={renderFooter}
            ListEmptyComponent={renderEmpty}
            />
    </SafeAreaView>
  )
}

export default index

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor: '#ccc'
    },
    title:{
        fontSize: 32,
        fontWeight: 'bold',
        textAlign:'center',
        marginBottom: 15
    },
    input:{
        backgroundColor: 'white',
        padding: 10,
        borderRadius:10,
        borderWidth:1,
        borderColor: "#ccc", 
        flex:1,
        height:40
    }, 
    row:{
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        marginBottom: 20
    },
    addBtn:{
        backgroundColor: 'blue',
        paddingHorizontal: 15,
        height:40,
        flex:1,
        justifyContent: 'center',
        borderRadius: 10,
        marginLeft: 10,
        elevation: 5
    },
    taskItem:{
        backgroundColor: "#fff",
        padding:15,
        borderRadius:8,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    list:{
        paddingHorizontal: 20
    },
    listHeader:{
        fontSize: 25,
        fontWeight: '400',
        color: 'blue',
        marginBottom: 10
    },
    listFooter:{
        fontSize: 16,
        color: 'gray',
        textAlign: 'center',
        marginTop: 10
    },
    emptyText:{
        fontSize: 18,
        color: 'gray',
        textAlign: 'center'
    }
})