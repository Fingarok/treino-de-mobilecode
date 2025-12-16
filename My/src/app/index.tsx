import { useState } from "react"
import { Alert, StyleSheet, Text, View } from "react-native"
import { Button } from "../components/button"
import { Input } from "../components/input"


export default function Index(){

    const [name,setName] = useState("")

    function handleMessage() {
        const name = "EU"
        return Alert.alert(`test,${name}`)
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                app teste
            </Text>

            <Input onChangeText={setName}/>

            <Button title="Entrar" onPress={handleMessage} />

        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor: "fff",
        padding:32,
        justifyContent:"center" ,
        gap:16,
    },
    
    title:{
        color: "red",
        fontSize: 30,      
    },

})
