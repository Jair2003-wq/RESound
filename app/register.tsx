import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import { useState } from "react";
import { ActivityIndicator, Image, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from "react-native";
import { useRouter } from "expo-router";
import { supabase } from "./lib/supabase";

export default function Register( {navigation} : any){
    const router=useRouter();
    const[nombre,setNombre]=useState("");
    const[apellidos,setApellidos]=useState("");
    const[email,setEmail]=useState("");
    const[password, setPassword]=useState("");
    const[passwordConfirm,setPasswordConfirm]=useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const[fontsLoaded]=useFonts({
        Montserrat_400Regular
    });
    const[codigo,setCodigo]=useState("");
    const[mostratModal,setMostrarModal]=useState(false);
    const[loading,setLoading]=useState(false);

    if (!fontsLoaded) return null;

    const handleLogin = async () => {
        if(!nombre || !email || !password){
            alert("Completa los campos");
            return;
        }
        if(password !== passwordConfirm){
            alert("Tu contraseña no coincide");
            return;
        }
        if(password.length < 6){
            alert("La contraseña debe tener al menos 6 caracteres");
            return;
        }

        setLoading(true);

        // 1. Crear usuario en Supabase Auth
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: { nombre: `${nombre} ${apellidos}` }
            }
        });

        if(error){
            setLoading(false);
            Alert.alert("Error", error.message);
            return;
        }

        // 2. Insertar en tabla usuarios
        if(data.user){
            const { error: dbError } = await supabase.from("usuarios").insert({
                id_usuario: data.user.id,
                nombre: `${nombre} ${apellidos}`,
                correo: email,
                email_verificado: false,
            });

            if(dbError){
                setLoading(false);
                Alert.alert("Error", dbError.message);
                return;
            }
        }

        setLoading(false);
        // Mostrar modal para que ingrese el código de verificación
        setMostrarModal(true);
    };

    const confirmarCodigo = async () => {
        if(!codigo) {
            alert("Ingresa el código que se envió a tu correo");
            return;
        }

        setLoading(true);

        // Verificar el OTP que llegó al correo
        const { error } = await supabase.auth.verifyOtp({
            email,
            token: codigo,
            type: "signup",
        });

        setLoading(false);

        if(error){
            Alert.alert("Error", "Código incorrecto o expirado");
            return;
        }

        // Actualizar email_verificado en la tabla usuarios
        await supabase
            .from("usuarios")
            .update({ email_verificado: true })
            .eq("correo", email);

        alert("¡Cuenta creada exitosamente!");
        setMostrarModal(false);
        router.push("/login");
    };

    return(
        <View style={styles.container}>
            <Text style={styles.title}>Ingresa los datos para crear la cuenta</Text>

            <Image
             source={require("@/assets/images/logo.png")}
             style={styles.logo}
            />
            <TextInput
            placeholder="Nombre"
            value={nombre}
            onChangeText={setNombre}
            style={styles.input}
            />
             <TextInput
            placeholder="Apellidos"
            value={apellidos}
            onChangeText={setApellidos}
            style={styles.input}
            />
            <TextInput
            placeholder="Correo"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            autoCapitalize="none"
            keyboardType="email-address"
            />
            <TextInput
            placeholder="Contraseña"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.input}
            />
            <TextInput
            placeholder="Confirmar contraseña"
            value={passwordConfirm}
            onChangeText={setPasswordConfirm}
            secureTextEntry
            style={styles.input}
            />
            <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
                {loading ? (
                    <ActivityIndicator color="white"/>
                ) : (
                    <Text style={styles.buttonText}>Crear usuario</Text>
                )}
            </TouchableOpacity>

            <Modal visible={mostratModal} transparent animationType="fade">
                <View style={styles.overlay}>
                    <View style={styles.modalBox}>
                        <Text style={styles.modalTitle}>
                            Ingresa el código de confirmación
                        </Text>
                        <TextInput
                        placeholder="Código"
                        value={codigo}
                        onChangeText={setCodigo}
                        style={styles.input}
                        keyboardType="number-pad"
                        />
                        <TouchableOpacity 
                            style={styles.button} 
                            onPress={confirmarCodigo}
                            disabled={loading}>
                            {loading ?(
                                <ActivityIndicator color="blue"/>
                            ): (
                                <Text style={styles.buttonText}>Confirmar</Text>
                            )}
                        </TouchableOpacity>

                        <TouchableOpacity onPress={()=> setMostrarModal(false)}>
                            <Text style={{marginTop:10,color:"red"}}>Cancelar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#fff",
        flex: 1,
        justifyContent: "center",
        alignItems:"center",
    },
    logo: {
        width: 120,
        height: 120,
        marginBottom: 30,
    },
    title: {
        fontSize:20,
        marginBottom:18,
        fontFamily:"Montserrat_400Regular",
    },
    input: {
        width: 250,
        height: 40,
        borderWidth: 1,
        marginBottom: 10,
        paddingHorizontal: 10,
        backgroundColor:"#ffffff",
        fontFamily:"Montserrat_400Regular",
    },
    button: {
        backgroundColor: "#f285f8",
        padding: 10,
        width:250,
        alignItems: "center",
    },
    buttonText: {
        color:"white",
        fontFamily:"Montserrat_400Regular",
    },
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalBox: {
        width: 300,
        backgroundColor: "white",
        padding: 20,
        borderRadius: 10,
        alignItems: "center",
    },
    modalTitle: {
        fontSize: 18,
        marginBottom: 15,
        fontFamily: "Montserrat_400Regular",
        textAlign: "center"
    },
    eye1:{
      position:'absolute',
      top:8,
      left:260,

    },
    eye2:{
      position:'absolute',
      top:8,
      left:260,


    },
})