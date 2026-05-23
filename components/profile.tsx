import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import Feather from "@expo/vector-icons/Feather";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Animated, Dimensions, Modal, StyleSheet, Text, TouchableOpacity, View, } from "react-native";
const WIDTH = Dimensions.get('window').width;


export default function Profile(){
  const router = useRouter();
  

  const [visible,setVisible]=useState(false);
  const[fontsLoaded]=useFonts({
        Montserrat_400Regular });

  const slideAnim=useRef(new Animated.Value(WIDTH)).current;
  useEffect (() =>{
    if(visible) {
      Animated.timing(slideAnim,{
        toValue:0,
        duration:300,
        useNativeDriver:true,
      }).start();
    }
    else {
      Animated.timing(slideAnim,{
        toValue:WIDTH,
        duration:300,
        useNativeDriver:true,
      }).start();
    }
  },[visible]);

  return(
    <View style={styles.container}>
      <TouchableOpacity style={styles.perfil} onPress={() =>setVisible(true)}>
        <Feather name='user' size={28} color='black'></Feather>
      </TouchableOpacity>

      <Modal transparent={true} visible={visible} animationType="none">
        <View style={styles.overlay}>
          {/*Este TouchableOpacity cierra el menú/modal cuando se toca la pantalla afuera del menú */}
          <TouchableOpacity style={styles.background} activeOpacity={1} onPress={()=> setVisible(false)}/>
            <Animated.View 
            style={[
              styles.drawer,
              {transform: [{translateX:slideAnim}],}
            ]}
            >

               <View style={styles.profileSection}>

              <View style={styles.avatar}>
                <Feather name="user" size={35} color="black" />
              </View>

              <Text style={styles.name}>
                Jair
              </Text>

              <Text style={styles.user}>
                @kadkadkjljdkajdkjak
              </Text>

            </View>

            <TouchableOpacity style={styles.option1}>
              <Text style={styles.optionText}>
                Editar perfil
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.option2}>
              <Text style={styles.optionText}>
                Favoritos
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.option3} onPress={()=>{router.push("/changepassword")}}>
              <Text style={styles.optionText}>
                Cambiar contraseña
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.option4}>
              <Text style={styles.optionText} onPress={()=>{router.push("/login")}}>
                Cerrar sesión
              </Text>
            </TouchableOpacity>

          </Animated.View>
        </View>
      </Modal>

    </View>


  );

}
const styles=StyleSheet.create({
    container: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 100,
  },

  perfil: {
    width: 50,
    height: 50,
    borderRadius: 25,

    backgroundColor: 'white',

    justifyContent: 'center',
    alignItems: 'center',

    borderWidth: 2,
  },

  overlay: {
    flex: 1,
    flexDirection: 'row',
  },

  background: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },

  drawer: {

    position: 'absolute',
    right: 0,

    width: WIDTH * 0.75,
    height: '100%',

    backgroundColor: 'white',

    paddingTop: 60,
    paddingHorizontal: 20,
  },

  profileSection: {
    marginBottom: 40,
  },

  avatar: {

    width: 70,
    height: 70,

    borderRadius: 35,

    backgroundColor: '#EEE',
    position:'absolute',
    top:0,
    right:90,

    justifyContent: 'center',
    alignItems: 'center',

    marginBottom: 15,
  },

  name: {
    position:'absolute',
    top:70,
    right:110,
    fontSize: 24,
    fontFamily:"Montserrat_400Regular",
  },

  user: {
    position:'absolute',
    top:90,
    right:70,
    color: 'gray',
    marginTop: 5,
    fontFamily:"Montserrat_400Regular"
  },

  option1: {
    marginTop:90,
    padding:15,
  },
  option2: {
    padding:15,
  },
  option3: {
    padding:15,
  },
  option4: {
    padding:15,
  },


  optionText: {
    fontSize: 22,
    fontWeight: '600',
    fontFamily:"Montserrat_400Regular",
  },

});