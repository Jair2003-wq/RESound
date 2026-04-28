<<<<<<< Updated upstream
import { useState } from "react";
import { Image } from "react-native";
import {View,Text,TextInput,TouchableOpacity,StyleSheet} from "react-native";
import {useFonts, Montserrat_400Regular } from "@expo-google-fonts/montserrat";
import { useRouter } from "expo-router";
export default function Login( {navigation} : any){
    const router = useRouter();
    const[email,setEmail]=useState("");
    const[password, setPassword]=useState("");
    const[fontsLoaded]=useFonts({
        Montserrat_400Regular
    });
    if (!fontsLoaded) return null;
=======
import { useState, useRef, useEffect } from "react"; // Añadimos useEffect
import { Image, Animated, Easing } from "react-native";
// Mantenemos Pressable para las animaciones suaves de click
import {View,Text,TextInput,Pressable,StyleSheet} from "react-native";

export default function Login(){
    const[email,setEmail]=useState("");
    const[password, setPassword]=useState("");

    // --- CONFIGURACIÓN DE ANIMACIONES ---
    
    // 1. ANIMACIÓN DEL LOGO (NUEVA: Entrada y Latido)
    // Empieza un poco más arriba (-50) para deslizarse hacia abajo
    const logoTranslateY = useRef(new Animated.Value(-50)).current; 
    // Empieza invisible (0) para aparecer suavemente
    const logoOpacity = useRef(new Animated.Value(0)).current;
    // Valor para el latido (1 = normal, 1.05 = expandido)
    const logoBeatScale = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        // A. Secuencia de ENTRADA del logo (se ejecuta una vez al abrir)
        Animated.parallel([
            Animated.timing(logoTranslateY, {
                toValue: 0, // Llega a su posición original
                duration: 800,
                easing: Easing.out(Easing.back(1)), // Efecto rebote suave al llegar
                useNativeDriver: true, // TranslateY es nativo
            }),
            Animated.timing(logoOpacity, {
                toValue: 1, // Se vuelve totalmente visible
                duration: 800,
                useNativeDriver: true,
            }),
        ]).start(() => {
            // B. Cuando termina la entrada, inicia el LATIDO infinito
            Animated.loop(
                Animated.sequence([
                    Animated.timing(logoBeatScale, {
                        toValue: 1.05, // Se expande un 5%
                        duration: 1000, // Lento y suave (un beat bajo)
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    }),
                    Animated.timing(logoBeatScale, {
                        toValue: 1, // Vuelve al tamaño normal
                        duration: 1000,
                        easing: Easing.inOut(Easing.ease),
                        useNativeDriver: true,
                    }),
                ])
            ).start();
        });
    }, []); // El array vacío asegura que esto solo corra al montar la pantalla


    // 2. ANIMACIONES DE INTERACCIÓN (TUS ANIMACIONES PERFECTAS MANTENIDAS)
    const emailScale = useRef(new Animated.Value(1)).current;
    const passwordScale = useRef(new Animated.Value(1)).current;
    const buttonScale = useRef(new Animated.Value(1)).current;

    // Función genérica para animar la escala (sin cambios)
    const animateScale = (animatedValue: Animated.Value, toValue: number) => {
        Animated.timing(animatedValue, {
            toValue: toValue,
            duration: 200, 
            easing: Easing.out(Easing.quad),
            useNativeDriver: false, // Requerido para Web en transforms de interaccion
        }).start();
    };

>>>>>>> Stashed changes
    const handleLogin = () => {
        if(!email || !password){
            alert("Completa los campos");
            return;
        }
        alert("Login exitoso");
    }

<<<<<<< Updated upstream
    return(
=======
    return (
>>>>>>> Stashed changes
        <View style={styles.container}>
            <Text style={styles.title}>Bienvenido a RESound</Text>

            {/* LOGO ANIMADO (Entrada + Latido) */}
            <Animated.Image
                source={require("@/assets/images/logo.png")}
                style={[
                    styles.logo,
                    {
                        // Combinamos las tres animaciones: aparecer, deslizar y latir
                        opacity: logoOpacity,
                        transform: [
                            { translateY: logoTranslateY }, // Entrada desde arriba
                            { scale: logoBeatScale }       // Latido infinito
                        ]
                    }
                ]}
            />
<<<<<<< Updated upstream
            <TextInput
            placeholder="Correo"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            />
            <TextInput
            placeholder="Contraseña"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.input}
            />
            <TouchableOpacity style={styles.button}onPress={handleLogin}>
                <Text style={styles.buttonText}>Entrar</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/register")}>
                <Text style={styles.linkText}>Crear cuenta</Text>
            </TouchableOpacity>
=======

            <Text style={styles.title}>Login</Text>
            
            {/* INPUT CORREO ANIMADO (MANTENIDO) */}
            <Animated.View style={{ transform: [{ scale: emailScale }] }}>
                <TextInput
                    placeholder="Correo"
                    value={email}
                    onChangeText={setEmail}
                    onFocus={() => animateScale(emailScale, 1.05)}
                    onBlur={() => animateScale(emailScale, 1)}
                    style={[styles.input, { outlineStyle: 'none' } as any]} // Sin outline feo
                />
            </Animated.View>
            
            {/* INPUT CONTRASEÑA ANIMADO (MANTENIDO) */}
            <Animated.View style={{ transform: [{ scale: passwordScale }] }}>
                <TextInput
                    placeholder="Contraseña"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    onFocus={() => animateScale(passwordScale, 1.05)}
                    onBlur={() => animateScale(passwordScale, 1)}
                    style={[styles.input, { outlineStyle: 'none' } as any]} // Sin outline feo
                />
            </Animated.View>

            {/* BOTÓN ENTRAR ANIMADO (MANTENIDO) */}
            <Pressable 
                onPress={handleLogin}
                onPressIn={() => animateScale(buttonScale, 1.08)}
                onPressOut={() => animateScale(buttonScale, 1)}
                style={styles.buttonContainer}
            >
                <Animated.View style={[styles.button, { transform: [{ scale: buttonScale }] }]}>
                    <Text style={styles.buttonText}>Entrar</Text>
                </Animated.View>
            </Pressable>
>>>>>>> Stashed changes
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
        marginBottom: 20,
        // No necesita posición absoluta, Animated.View maneja el transform
    },
    title: {
        fontSize:24,
        marginBottom:20,
<<<<<<< Updated upstream
        fontFamily:"Montserrat_400Regular",

=======
>>>>>>> Stashed changes
    },
    input: {
        width: 250,
        height: 40,
        borderWidth: 1,
        borderColor: '#000',
        marginBottom: 10,
        paddingHorizontal: 10,
        backgroundColor:"#ffffff",
<<<<<<< Updated upstream
        fontFamily:"Montserrat_400Regular",
=======
        borderRadius: 8,
    },
    buttonContainer: {
        width: 250,
        alignItems: "center",
>>>>>>> Stashed changes
    },
    button: {
        backgroundColor: "#f285f8",
        padding: 10,
        width: '100%',
        alignItems: "center",
        borderRadius: 20,
        // Sombra suave
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
    },
    buttonText: {
        color:"white",
<<<<<<< Updated upstream
        fontFamily:"Montserrat_400Regular",
    },
    linkText:{
        marginTop:15,
        color:"#003366",
        textDecorationLine:"underline",
        fontFamily:"Montserrat_400Regular",

    }


})
=======
        fontWeight: 'bold',
    },
})
>>>>>>> Stashed changes
