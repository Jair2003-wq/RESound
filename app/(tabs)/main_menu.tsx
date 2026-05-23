import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import { Image, StyleSheet, Text, TouchableOpacity, View, Animated, Easing, ScrollView, SafeAreaView } from "react-native"; 
import { useRouter } from "expo-router";
import { useRef, useEffect } from "react"; // Se agrega useEffect para controlar el bucle del del fondo musical
import Feather from '@expo/vector-icons/Feather';
import MiniPlayer from "@/components/ui/miniplayer";

export default function MainMenu (navigation : any){
    const router=useRouter();

    const[fontsLoaded]=useFonts({
        Montserrat_400Regular
    });

    // MANTIENE LAS ANIMACIONES DE ESCALA PARA CADA BOTÓN MÓDULO
    const scaleArtist = useRef(new Animated.Value(1)).current;
    const scaleGenero = useRef(new Animated.Value(1)).current;
    const scaleMusic = useRef(new Animated.Value(1)).current;
    const scaleAsist = useRef(new Animated.Value(1)).current;

    const animateScale = (animatedValue: Animated.Value, toValue: number) => {
        Animated.timing(animatedValue, {
            toValue: toValue,
            duration: 150,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
        }).start();
    };
    // -----------------------------------------------------------------

    // ANIMACIONES PARA LAS NOTAS FLOTANTES Y LAS OLAS DEE ABAJO
    const noteAnim1 = useRef(new Animated.Value(0)).current;
    const noteAnim2 = useRef(new Animated.Value(0)).current;
    const noteAnim3 = useRef(new Animated.Value(0)).current;
    const noteAnim4 = useRef(new Animated.Value(0)).current;
    const noteAnim5 = useRef(new Animated.Value(0)).current;
    const noteAnim6 = useRef(new Animated.Value(0)).current;
    const noteAnim7 = useRef(new Animated.Value(0)).current;
    const noteAnim8 = useRef(new Animated.Value(0)).current;
    const noteAnim9 = useRef(new Animated.Value(0)).current;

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
        // ACTIVACIÓN DE LOS TEMPORIZADORES DE FLUJO DE OLAS Y LLUVIA MUSICAL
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

        // Tiempos y animación
        startWaves(waveAnim1, 14000); 
        startWaves(waveAnim2, 10000); 
    }, []);

    // Convierte los tiempos en desplazamientos y rotaciones fluidas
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

    // rotación de 360 grados limpia
    const spinWave1 = waveAnim1.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
    const spinWave2 = waveAnim2.interpolate({ inputRange: [0, 1], outputRange: ['360deg', '0deg'] });

    if (!fontsLoaded) return null;
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#0a0914' }}>
            {/* CAPA DE FONDO OSCURO CON NOTAS EN TODOS LADOS Y OLAS */}
            <View style={StyleSheet.absoluteFillObject}>
                <View style={styles.darkBackground} />
                
                {/* Lluvia de Notas altas */}
                <Animated.View style={[styles.floatingNote, { top: 70, left: 35, transform: [{ translateY: float1 }] }]}>
                    <Feather name="music" size={26} color="rgba(227, 47, 236, 0.35)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { top: 40, right: 120, transform: [{ translateY: float11 }] }]}>
                    <Feather name="music" size={20} color="rgba(108, 47, 235, 0.22)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { top: 110, right: 40, transform: [{ translateY: float3 }] }]}>
                    <Feather name="music" size={32} color="rgba(227, 47, 236, 0.4)" />
                </Animated.View>

                {/* Notas flotantes donde esta medio/alta */}
                <Animated.View style={[styles.floatingNote, { top: 180, left: 70, transform: [{ translateY: float2 }] }]}>
                    <Feather name="music" size={20} color="rgba(108, 47, 235, 0.3)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { top: 150, left: 140, transform: [{ translateY: float12 }] }]}>
                    <Feather name="music" size={21} color="rgba(227, 47, 236, 0.26)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { top: 220, right: 80, transform: [{ translateY: float4 }] }]}>
                    <Feather name="music" size={22} color="rgba(108, 47, 235, 0.3)" />
                </Animated.View>

                {/* notas repartidas en huecos vacios para que se vea lleno */}
                <Animated.View style={[styles.floatingNote, { top: 290, left: 30, transform: [{ translateY: float7 }] }]}>
                    <Feather name="music" size={22} color="rgba(227, 47, 236, 0.3)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { top: 310, right: 135, transform: [{ translateY: float16 }] }]}>
                    <Feather name="music" size={19} color="rgba(108, 47, 235, 0.24)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { top: 380, right: 35, transform: [{ translateY: float8 }] }]}>
                    <Feather name="music" size={25} color="rgba(108, 47, 235, 0.28)" />
                </Animated.View>

                {/* Notas EXTRAS PUESTAS por todo el espacio vacio */}
                <Animated.View style={[styles.floatingNote, { top: 460, left: 40, transform: [{ translateY: float13 }] }]}>
                    <Feather name="music" size={24} color="rgba(227, 47, 236, 0.28)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { top: 520, right: 45, transform: [{ translateY: float14 }] }]}>
                    <Feather name="music" size={26} color="rgba(108, 47, 235, 0.32)" />
                </Animated.View>
                <Animated.View style={[styles.floatingNote, { bottom: 320, right: 60, transform: [{ translateY: float15 }] }]}>
                    <Feather name="music" size={22} color="rgba(227, 47, 236, 0.25)" />
                </Animated.View>

                {/* SATELLITE DE OLAS FLUIDAS EN LA PARTE de ARRIBA DE LA PANTALLA */}
                <View style={styles.waveContainer}>
                    <Animated.View style={[styles.waveBack, { transform: [{ rotate: spinWave1 }] }]}/ >
                    <Animated.View style={[styles.waveFront, { transform: [{ rotate: spinWave2 }] }]} />
                </View>
            </View>
            {/* -------------------------------------------------------------------------------------- */}

            <ScrollView contentContainerStyle={styles.container}>
                
                <View style={styles.headerContainer}>
                    <Text style={styles.title}>Hola a todos gente de youtube</Text>
                </View>
                
                <View style={styles.menuWrapper}>
                    {/* Contenedor en fila con espacio que es justa */}
                    <View style={styles.rowContainer}>
                        <Animated.View style={{ transform: [{ scale: scaleArtist }] }}>
                            <TouchableOpacity 
                            style={styles.buttonArtist}
                            activeOpacity={1}
                            onPressIn={() => animateScale(scaleArtist, 1.1)}
                            onPressOut={() => animateScale(scaleArtist, 1)}
                            onPress={()=> router.push('/reproducer')}>
                                <Image
                                source={require("@/assets/images/paleta.png")}
                                style={styles.artistIcon}
                                />
                                <Text style={styles.text}>Artista</Text>
                            </TouchableOpacity>
                        </Animated.View>

                        <Animated.View style={{ transform: [{ scale: scaleGenero }] }}>
                            <TouchableOpacity 
                            style={styles.buttonGenero}
                            activeOpacity={1}
                            onPressIn={() => animateScale(scaleGenero, 1.1)}
                            onPressOut={() => animateScale(scaleGenero, 1)}>
                                <Image
                                source={require("@/assets/images/genero.png")}
                                style={styles.generoIcon}
                                />
                                <Text style={styles.text}>Género</Text>
                            </TouchableOpacity>
                        </Animated.View>
                    </View>

                    <Animated.View style={{ transform: [{ scale: scaleMusic }], alignItems: 'center' }}>
                        <TouchableOpacity 
                        style={styles.buttonMusic}
                        activeOpacity={1}
                        onPressIn={() => animateScale(scaleMusic, 1.1)}
                        onPressOut={() => animateScale(scaleMusic, 1)}>
                            <Image
                            source={require("@/assets/images/musica.png")}
                            style={styles.musicIcon}
                            />
                            <Text style={styles.text}>Canción</Text>
                        </TouchableOpacity>
                    </Animated.View>

                    <Animated.View style={{ transform: [{ scale: scaleAsist }], alignItems: 'center' }}>
                        <TouchableOpacity 
                        style={styles.buttonAsist}
                        activeOpacity={1}
                        onPressIn={() => animateScale(scaleAsist, 1.1)}
                        onPressOut={() => animateScale(scaleAsist, 1)}>
                            <Image
                            source={require("@/assets/images/logonegro.png")}
                            style={styles.asistIcon}
                            />
                        </TouchableOpacity>
                    </Animated.View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
        
    return(
        <View>

            <Text style={styles.title}>Hola uwu</Text>
            <TouchableOpacity style={styles.buttonArtist} onPress={()=>router.push("/reproducer")}>
                <Image
                source={require("@/assets/images/paleta.png")}
                style={styles.artistIcon}
                />
                <Text style={styles.text}>Artista</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonGenero}>
                <Image
                source={require("@/assets/images/genero.png")}
                style={styles.generoIcon}
                />
                <Text style={styles.text}>Género</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonMusic}>
                <Image
                source={require("@/assets/images/musica.png")}
                style={styles.musicIcon}
                />
                <Text style={styles.text}>Canción</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonAsist}>
                <Image
                source={require("@/assets/images/logonegro.png")}
                style={styles.asistIcon}
                />
            </TouchableOpacity>
        </View>
    )
       
} 

const styles=StyleSheet.create({
    container:{
        backgroundColor:'transparent', // fondo trasparente
        flexGrow: 1,               
        justifyContent: 'center',  
        alignItems:'center',
        paddingHorizontal: 20,
        paddingTop: 60,            
        paddingBottom: 110,        
    },
    // CAPAS DE ESTILOS PARA ENTORNO OSCURO, LLUVIA Y ANIMACIÓN DE OLAS INFERIORES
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
    // radios de las olas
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
    headerContainer: {
        width: '100%',
        alignItems: 'center',
        marginBottom: 25,          
    },
    title:{
        fontSize:24,
        fontFamily:"Montserrat_400Regular",
        textAlign:'center',
        color: '#ffffff', // titulo color blanco
    },
    menuWrapper: {
        width: '100%',
        alignItems: 'center',      
    },
    rowContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        width: '100%', 
        gap: 20,        
        maxWidth: 360,        
        paddingHorizontal: 5, 
        marginBottom: 25,     
    },
    buttonArtist:{
        width:150,
        height:100,
        borderWidth:1,
        borderColor: '#e32fec', 
        borderRadius: 20,       
        backgroundColor: 'rgba(255, 255, 255, 0.04)', // fondo trasparente
        alignItems:'center',
        justifyContent:'center',
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    artistIcon:{
        width:50,
        height:50,
        tintColor: '#ffffff',
    },
    text:{
        fontSize:24,
        fontFamily:"Montserrat_400Regular",
        marginTop: 5,
        color: '#ffffff', // texto blanco
    },
    buttonGenero:{
        width:150,
        height:100,
        borderWidth:1,
        borderColor: '#e32fec',
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.04)', // fondo trasparente
        alignItems:'center',
        justifyContent:'center',
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    generoIcon:{
        width:50,
        height:50,
        tintColor: '#ffffff',
    },
    buttonMusic:{
        width:150,
        height:100,
        borderWidth:1,
        borderColor: '#e32fec',
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.04)', // fondo trasparente
        alignItems:'center',
        justifyContent:'center',
        marginBottom: 35,     
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    musicIcon:{
        width:50,
        height:50,
        tintColor: '#ffffff',
    },
    buttonAsist:{
        width:140,
        height:140,
        borderRadius:70,       
        borderWidth:2,
        borderColor: '#e32fec',
        backgroundColor: 'rgba(255, 255, 255, 0.04)', // fondo como trasparente
        alignItems:'center',
        justifyContent:'center',
        elevation: 4,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
    },
    asistIcon:{
        width:70,
        height:70,
        resizeMode:'contain',
        tintColor: '#ffffff', // Cambia el logo negro a blanco para que se vea
    },
})