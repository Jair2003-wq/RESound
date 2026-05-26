import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import { BlurView } from "expo-blur";
import { useState, useRef, useEffect } from "react"; // Se agrega useEffect para controlar el bucle del fondo musical
import { Modal, StyleSheet, Text, TouchableOpacity, View, Animated, Easing } from "react-native"; 
import MainMenu from "./(tabs)/main_menu";
import { useRouter} from "expo-router";
import Feather from '@expo/vector-icons/Feather'; // Importacion correcta para los iconos de las mini notas del fondo

export default function Preferences (){
    const[fontsLoaded]=useFonts({
        Montserrat_400Regular
    });
    const router=useRouter();
    const[visible,setVisible]=useState(false);

    // CONFIGURACIÓN DE ANIMACIONES DE ESCALA
    const scaleGen1 = useRef(new Animated.Value(1)).current;
    const scaleGen2 = useRef(new Animated.Value(1)).current;
    const scaleGen3 = useRef(new Animated.Value(1)).current;
    const scaleGen4 = useRef(new Animated.Value(1)).current;
    const scaleNext = useRef(new Animated.Value(1)).current;
    const scaleOver = useRef(new Animated.Value(1)).current;

    const animateScale = (animatedValue: Animated.Value, toValue: number) => {
        Animated.timing(animatedValue, {
            toValue: toValue,
            duration: 150,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true, 
        }).start();
    };
    // --------------------------------------------------------

    // ANIMACIONES PARA LAS NOTAS FLOTANTES Y LAS OLAS DE ABAJO
    const noteAnim1 = useRef(new Animated.Value(0)).current;
    const noteAnim2 = useRef(new Animated.Value(0)).current;
    const noteAnim3 = useRef(new Animated.Value(0)).current;
    const noteAnim4 = useRef(new Animated.Value(0)).current;
    const noteAnim5 = useRef(new Animated.Value(0)).current;
    const noteAnim6 = useRef(new Animated.Value(0)).current;
    
    // Más notas agregadas para que quede el fondo de la pantalla mas lleno
    const noteAnim7 = useRef(new Animated.Value(0)).current;
    const noteAnim8 = useRef(new Animated.Value(0)).current;
    const noteAnim9 = useRef(new Animated.Value(0)).current;

    // Notas extras puestas por todo el espacio disponible
    const noteAnim11 = useRef(new Animated.Value(0)).current;
    const noteAnim12 = useRef(new Animated.Value(0)).current;
    const noteAnim13 = useRef(new Animated.Value(0)).current;
    const noteAnim14 = useRef(new Animated.Value(0)).current;
    const noteAnim15 = useRef(new Animated.Value(0)).current;
    const noteAnim16 = useRef(new Animated.Value(0)).current;

    const waveAnim1 = useRef(new Animated.Value(0)).current;
    const waveAnim2 = useRef(new Animated.Value(0)).current;
    // -----------------------------------------------------------------------------------

    useEffect(() => {
        // Esto ACTIVA LOS TEMPORIZADORES DE OLAS Y LLUVIA de las notas
        const startFloating = (value: Animated.Value, duration: number) => {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(value, { toValue: 1, duration: duration, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
                    Animated.timing(value, { toValue: 0, duration: duration, easing: Easing.inOut(Easing.ease), useNativeDriver: true })
                ])
            ).start();
        };

        const startWaves = (value: Animated.Value, duration: number) => {
            Animated.loop(
                Animated.timing(value, { toValue: 1, duration: duration, easing: Easing.linear, useNativeDriver: true })
            ).start();
        };

        startFloating(noteAnim1, 3000);
        startFloating(noteAnim2, 4200);
        startFloating(noteAnim3, 3500);
        startFloating(noteAnim4, 4800);
        startFloating(noteAnim5, 3800);
        startFloating(noteAnim6, 5200);
        startFloating(noteAnim7, 4500);
        startFloating(noteAnim8, 3100);
        startFloating(noteAnim9, 4900);
        
        startFloating(noteAnim11, 4100);
        startFloating(noteAnim12, 3300);
        startFloating(noteAnim13, 4700);
        startFloating(noteAnim14, 3900);
        startFloating(noteAnim15, 5300);
        startFloating(noteAnim16, 2900);

        startWaves(waveAnim1, 14000); 
        startWaves(waveAnim2, 10000); 
    }, []);

    // INTERPOLACIONES  que convierte los tiempos en desplazamientos y rotaciones que son fluidas
    const float1 = noteAnim1.interpolate({ inputRange: [0, 1], outputRange: [0, -40] });
    const float2 = noteAnim2.interpolate({ inputRange: [0, 1], outputRange: [0, 50] });
    const float3 = noteAnim3.interpolate({ inputRange: [0, 1], outputRange: [0, -60] });
    const float4 = noteAnim4.interpolate({ inputRange: [0, 1], outputRange: [0, 40] });
    const float5 = noteAnim5.interpolate({ inputRange: [0, 1], outputRange: [0, -55] });
    const float6 = noteAnim6.interpolate({ inputRange: [0, 1], outputRange: [0, 45] });
    const float7 = noteAnim7.interpolate({ inputRange: [0, 1], outputRange: [0, -45] });
    const float8 = noteAnim8.interpolate({ inputRange: [0, 1], outputRange: [0, 55] });
    const float9 = noteAnim9.interpolate({ inputRange: [0, 1], outputRange: [0, -35] });
    
    const float11 = noteAnim11.interpolate({ inputRange: [0, 1], outputRange: [0, -50] });
    const float12 = noteAnim12.interpolate({ inputRange: [0, 1], outputRange: [0, 45] });
    const float13 = noteAnim13.interpolate({ inputRange: [0, 1], outputRange: [0, -40] });
    const float14 = noteAnim14.interpolate({ inputRange: [0, 1], outputRange: [0, 60] });
    const float15 = noteAnim15.interpolate({ inputRange: [0, 1], outputRange: [0, -30] });
    const float16 = noteAnim16.interpolate({ inputRange: [0, 1], outputRange: [0, 50] });

    const spinWave1 = waveAnim1.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
    const spinWave2 = waveAnim2.interpolate({ inputRange: [0, 1], outputRange: ['360deg', '0deg'] });

    return(
    <View style={styles.container}>
        {/* CAPA DE FONDO OSCURO CON NOTAS EN TODOS LADOS Y OLAS */}
        <View style={StyleSheet.absoluteFillObject}>
            <View style={styles.darkBackground} />
            
            {/* Lluvia de notas superiores */}
            <Animated.View style={[styles.floatingNote, { top: 70, left: 35, transform: [{ translateY: float1 }] }]}>
                <Feather name="music" size={26} color="rgba(227, 47, 236, 0.35)" />
            </Animated.View>
            <Animated.View style={[styles.floatingNote, { top: 40, right: 120, transform: [{ translateY: float11 }] }]}>
                <Feather name="music" size={20} color="rgba(108, 47, 235, 0.22)" />
            </Animated.View>
            <Animated.View style={[styles.floatingNote, { top: 110, right: 40, transform: [{ translateY: float3 }] }]}>
                <Feather name="music" size={32} color="rgba(227, 47, 236, 0.4)" />
            </Animated.View>

            {/* Notas flotantes en zona media/alta */}
            <Animated.View style={[styles.floatingNote, { top: 180, left: 70, transform: [{ translateY: float2 }] }]}>
                <Feather name="music" size={20} color="rgba(108, 47, 235, 0.3)" />
            </Animated.View>
            <Animated.View style={[styles.floatingNote, { top: 150, left: 140, transform: [{ translateY: float12 }] }]}>
                <Feather name="music" size={21} color="rgba(227, 47, 236, 0.26)" />
            </Animated.View>
            <Animated.View style={[styles.floatingNote, { top: 220, right: 80, transform: [{ translateY: float4 }] }]}>
                <Feather name="music" size={22} color="rgba(108, 47, 235, 0.3)" />
            </Animated.View>

            {/* nuevas notas repartidas en huecos vacios para verse mejor visual */}
            <Animated.View style={[styles.floatingNote, { top: 290, left: 30, transform: [{ translateY: float7 }] }]}>
                <Feather name="music" size={22} color="rgba(227, 47, 236, 0.3)" />
            </Animated.View>
            {/* para qye la nota hacia la derecha y arriba para evitar que se junten cerca del botón que esta en el centro */}
            <Animated.View style={[styles.floatingNote, { top: 310, right: 135, transform: [{ translateY: float16 }] }]}>
                <Feather name="music" size={19} color="rgba(108, 47, 235, 0.24)" />
            </Animated.View>
            <Animated.View style={[styles.floatingNote, { top: 380, right: 35, transform: [{ translateY: float8 }] }]}>
                <Feather name="music" size={25} color="rgba(108, 47, 235, 0.28)" />
            </Animated.View>

            {/* Notas extras por todo el espacio que esta libre */}
            <Animated.View style={[styles.floatingNote, { top: 460, left: 40, transform: [{ translateY: float13 }] }]}>
                <Feather name="music" size={24} color="rgba(227, 47, 236, 0.28)" />
            </Animated.View>
            <Animated.View style={[styles.floatingNote, { top: 520, right: 45, transform: [{ translateY: float14 }] }]}>
                <Feather name="music" size={26} color="rgba(108, 47, 235, 0.32)" />
            </Animated.View>
            <Animated.View style={[styles.floatingNote, { bottom: 320, right: 60, transform: [{ translateY: float15 }] }]}>
                <Feather name="music" size={22} color="rgba(227, 47, 236, 0.25)" />
            </Animated.View>

            {/* SATELLITE DE OLAS FLUIDAS EN LA PARTE DE ARRIBA DE LA PANTALLA */}
            <View style={styles.waveContainer}>
                <Animated.View style={[styles.waveBack, { transform: [{ rotate: spinWave1 }] }]}/ >
                <Animated.View style={[styles.waveFront, { transform: [{ rotate: spinWave2 }] }]} />
            </View>
        </View>
        {/* -------------------------------------------------------------------------------------- */}

        <Text style={styles.title}>Selecciona los géneros que más te gusten :)</Text>

        <Animated.View style={{ transform: [{ scale: scaleGen1 }] }}>
            <TouchableOpacity 
            style={[styles.button,styles.buttonGen1]}
            activeOpacity={1} 
            onPressIn={() => animateScale(scaleGen1, 1.1)} 
            onPressOut={() => animateScale(scaleGen1, 1)}   
            onPress={() => setVisible(true)}>
                <Text style={styles.buttonText}>Rock</Text>
            </TouchableOpacity>
        </Animated.View>

        <Animated.View style={{ transform: [{ scale: scaleGen2 }] }}>
            <TouchableOpacity 
            style={[styles.button,styles.buttonGen2]}
            activeOpacity={1} 
            onPressIn={() => animateScale(scaleGen2, 1.1)} 
            onPressOut={() => animateScale(scaleGen2, 1)}   
            onPress={() => setVisible(true)}>
                <Text style={styles.buttonText}>Pop</Text>
            </TouchableOpacity>
        </Animated.View>

        <Animated.View style={{ transform: [{ scale: scaleGen3 }] }}>
            <TouchableOpacity 
            style={[styles.button,styles.buttonGen3]}
            activeOpacity={1} 
            onPressIn={() => animateScale(scaleGen3, 1.1)} 
            onPressOut={() => animateScale(scaleGen3, 1)}   
            onPress={() => setVisible(true)}>
                <Text style={styles.buttonText}>Rap</Text>
            </TouchableOpacity>
        </Animated.View>

        <Animated.View style={{ transform: [{ scale: scaleGen4 }] }}>
            <TouchableOpacity 
            style={[styles.button,styles.buttonGen4]}
            activeOpacity={1} 
            onPressIn={() => animateScale(scaleGen4, 1.1)} 
            onPressOut={() => animateScale(scaleGen4, 1)}   
            onPress={() => setVisible(true)}>
                <Text style={styles.buttonText}>Cumbia</Text>
            </TouchableOpacity>
        </Animated.View>

         <Animated.View style={{ transform: [{ scale: scaleNext }] }}>
             <TouchableOpacity 
             style={[styles.button,styles.buttonNext]} 
             activeOpacity={1} 
             onPressIn={() => animateScale(scaleNext, 1.1)} 
             onPressOut={() => animateScale(scaleNext, 1)}   
             onPress={() => router.replace("../main_menu")}>
                <Text style={styles.buttonText}>Continuar</Text>
            </TouchableOpacity>
         </Animated.View>

        <Modal 
        transparent={true}
        animationType="fade"
        visible={visible}
        >
            <View style={styles.overlay}>
                {/* BlurView con intensidad máxima */}
                <BlurView intensity={100} style={StyleSheet.absoluteFillObject}>
                    {/* Se usa overlayBlur que tiene el fondo lechoso denso incorporado */}
                    <View style={styles.overlayBlur}>
                        <View style={styles.modalBox}>
                            <Text style={styles.modalText}>¡Que buen gusto tienes!</Text>
                        </View>
                        <Animated.View style={{ transform: [{ scale: scaleOver }] }}>
                            <TouchableOpacity 
                            style={[styles.button,styles.buttonOver]} 
                            activeOpacity={1} 
                            onPressIn={() => animateScale(scaleOver, 1.1)} 
                            onPressOut={() => animateScale(scaleOver, 1)}   
                            onPress={() => setVisible(false)}> 
                                <Text style={styles.buttonText}>Continuar</Text>
                            </TouchableOpacity>
                        </Animated.View>
                    </View>
                </BlurView>
            </View>
        </Modal>

    </View>

    )
}
const styles=StyleSheet.create({
    container: {
        backgroundColor: "#fff",
        flex: 1,
        justifyContent: "center",
        alignItems:"center",
    },
    // CAPAS DE ESTILOS PARA TEMA OSCURO, LLUVIA Y ANIMACIÓN DE OLAS DE ABAJO
    darkBackground: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#0a0914', 
    },
    floatingNote: {
        position: 'absolute',
    },
    waveContainer: {
        position: 'absolute',
        bottom: -330, 
        width: '100%',
        height: 450,
        alignItems: 'center',
    },
    // radios ondulados cruzado diferentes
    waveBack: {
        position: 'absolute',
        width: 610,
        height: 540,
        borderTopLeftRadius: 280,   
        borderTopRightRadius: 160,  
        borderBottomLeftRadius: 220,
        borderBottomRightRadius: 250,
        backgroundColor: 'rgba(108, 47, 235, 0.22)', 
        bottom: 0,
    },
    waveFront: {
        position: 'absolute',
        width: 570,
        height: 510,
        borderTopLeftRadius: 150,   
        borderTopRightRadius: 290,  
        borderBottomLeftRadius: 260,
        borderBottomRightRadius: 180,
        backgroundColor: 'rgba(227, 47, 236, 0.25)', 
        bottom: -15,
    },
    // ----------------------------------------------------------------------------------------
    title: {
        marginLeft:30,
        marginRight:30,
        fontSize:24,
        marginBottom:20,
        fontFamily:"Montserrat_400Regular",
        color: '#ffffff', // blanco para ver bien sobre la base oscura
        textAlign: 'center'
    },
     button: {
        padding: 10,
        width:250,
        alignItems: "center",
        marginTop:10,
        marginBottom:10,
        borderRadius: 20, 
        elevation: 3, 
        shadowColor: "#000", 
        shadowOffset: { width: 0, height: 2 }, 
        shadowOpacity: 0.2, 
        shadowRadius: 3, 
    },
      buttonGen1: {
        backgroundColor:"#003366"
    },
      buttonGen2: {
        backgroundColor:"#D5346f"
    },
      buttonGen3: {
        backgroundColor:"#e32fec" 
    },
      buttonGen4: {
        backgroundColor:"#496dfc"
    },
      buttonNext: {
        backgroundColor:"#e32fec", 
        width:200,
        height:40,
        marginTop:30,
        borderRadius: 20, 
    },
    buttonOver:{
        backgroundColor:"#e32fec", 
        width:120,
        height:40,
        borderRadius: 20, 
    },
    buttonText: {
        color:"white",
        fontWeight: 'bold', 
        fontFamily:"Montserrat_400Regular",
    },
    overlay:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
    },
    // Capa de respaldo blanca translúcida
    overlayBlur: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(255, 255, 255, 0.65)", 
    },
    modalBox:{
        padding:20,
        borderRadius:20, 
        alignItems:"center",
        width:250,
        backgroundColor: "rgba(255, 255, 255, 0.75)", 
        borderWidth: 1,                                           
        borderColor: "rgba(5, 5, 5, 0.6)", 
        marginBottom: 20,                                          
    },
    modalText:{
        fontFamily:"Montserrat_400Regular"
    },
})