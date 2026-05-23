import { StyleSheet, Text, TextInput, TouchableOpacity, View ,Image} from "react-native";
import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import { useRouter} from "expo-router";
import { useState } from "react";
export default function RecoverPassword( {navigation} : any){
    const[fontsLoaded]=useFonts({Montserrat_400Regular});
    const router=useRouter();
    const[user,setUser]=useState("");
    const[newPassword, setNewPassword]=useState("");
    const[confirmNewPassword,setConfirmNewPassword]=useState("");
    const handleModify =() =>{
        if (!user||!newPassword||!confirmNewPassword){
            alert("Completa todos los campos");
            return false;
        }return true;

    };
    const verifyNewPassword=() =>{
        if(newPassword !== confirmNewPassword){
            alert("Las contraseñas no coinciden");
            return false ;
        }return true;
    };

    return(
        <View style={styles.container}>
            <Image
            source={require("@/assets/images/logo.png")} style={styles.logo}/>
            <TextInput style={styles.input1} 
            placeholder="Usuario"
            value={user}
            onChangeText={setUser}
            />
            <TextInput style={styles.input2} 
            placeholder="Nueva contraseña" 
            secureTextEntry
            value={newPassword}
            onChangeText={setNewPassword}/>
            <TextInput style={styles.input3} 
            placeholder="Confirmar nueva contraseña" 
            secureTextEntry
            value={confirmNewPassword}
            onChangeText={setConfirmNewPassword}/>
            <TouchableOpacity style={styles.button1} 
            onPress={() =>{
                const modified=handleModify();
                const verified=verifyNewPassword();
                if (modified && verified){
                    router.push('/login')}
                }}>
                <Text style={styles.textbut1}>Validar</Text>
            </TouchableOpacity>
        </View>

    );
}
const styles=StyleSheet.create({
    container:{
        backgroundColor: "#fff",
        flex: 1,
        justifyContent: "center",
        alignItems:"center",

    },
     logo: {
        width: 120,
        height: 120,
        marginBottom: 20,
        position: 'absolute',
        top: 120,
        alignSelf:'center'

    },
    input1:{
        width: 250,
        height: 40,
        borderWidth: 1,
        paddingHorizontal:10,
        backgroundColor:"#ffffff",
        fontFamily:"Montserrat_400Regular",
        marginVertical:10,

    },
    input2:{
        width: 250,
        height: 40,
        borderWidth: 1,
        padding:8,
        paddingHorizontal: 10,
        backgroundColor:"#ffffff",
        fontFamily:"Montserrat_400Regular",
        marginVertical:10,

    },
    input3:{
        width: 250,
        height: 40,
        borderWidth: 1,
        paddingTop:10,
        paddingHorizontal: 10,
        backgroundColor:"#ffffff",
        fontFamily:"Montserrat_400Regular",
        marginVertical:10,

    },
    button1:{
        backgroundColor: "#f285f8",
        padding: 10,
        width:250,
        position:'absolute',
        top:520,
        paddingHorizontal:10,
        alignItems: "center",
        fontFamily:'Montserrat_400Regular'

    },
    textbut1:{
        fontFamily:'Montserrat_400Regular'
    },

});