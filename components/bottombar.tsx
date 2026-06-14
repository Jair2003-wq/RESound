import { useThemeCustom } from '@/components/context/themecontext';
import Feather from '@expo/vector-icons/Feather';
import { useRouter } from "expo-router";
import { useRef } from 'react'; // useRef para mantener las referencias de las animaciones
import { Animated, Easing, StyleSheet, TouchableOpacity, View } from 'react-native'; // animated y Easing
import { useSafeAreaInsets } from 'react-native-safe-area-context';
export default function BottomBar(){
    const {theme}=useThemeCustom();
    const insets = useSafeAreaInsets(); 
    const router=useRouter();
    // CONFIGURACIÓN DE ANIMACIONES
    
    // Crear valores animados para la escala de cada botón empiezan en 1 = tamaño normal
    const scaleHome = useRef(new Animated.Value(1)).current;
    const scaleSearch = useRef(new Animated.Value(1)).current;
    const scaleHeart = useRef(new Animated.Value(1)).current;

    // Función para ejecutar la animación de escala
    const animateButton = (animatedValue: Animated.Value, toValue: number) => {
        Animated.timing(animatedValue, {
            toValue: toValue,         // El valor final como 1.2 para agrandar, 1 para normal
            duration: 150,            // Duración muy corta para que se sienta normal
            easing: Easing.out(Easing.quad), // Suavizado para que se vea natural
            useNativeDriver: true,    // Usar el driver para mejor rendimiento
        }).start();
    };

    // Funciones para cuando se PRESIONA agrandar
    const onPressInHome = () => animateButton(scaleHome, 1.2);     // Agranda un 20%
    const onPressInSearch = () => animateButton(scaleSearch, 1.2); // Agranda un 20%
    const onPressInHeart = () => animateButton(scaleHeart, 1.2);   // Agranda un 20%

    // Funciones para cuando se SUELTA Volver a normal
    const onPressOutHome = () => animateButton(scaleHome, 1);     // Vuelve a tamaño normal
    const onPressOutSearch = () => animateButton(scaleSearch, 1); // Vuelve a tamaño normal
    const onPressOutHeart = () => animateButton(scaleHeart, 1);   // Vuelve a tamaño normal

    // ---------------------------------------------------

    return(
        <View style={[styles.container, { bottom: Math.max(insets.bottom, 16) + 20 },{backgroundColor:theme.card},{borderColor:theme.border}]}>
            
            {/* BOTÓN HOME CON ANIMACIÓN */}
            {/* Se envuelve el Feather en un Animated.View para que se aplique la escala */}
            <TouchableOpacity 
                style={styles.button}
                activeOpacity={1} // Desactiva la opacidad de TouchableOpacity para que solo se vea la escala
                onPressIn={onPressInHome}   // Llama a la función de agrandar al tocar
                onPressOut={onPressOutHome}
                onPress={()=> router.replace('/main_menu')} // Llama a la función de normalizar al soltar
            >
                <Animated.View style={{ transform: [{ scale: scaleHome }] }}>
                    <Feather name='home' size={28} color={theme.text}></Feather>
                </Animated.View>
            </TouchableOpacity>

            {/* BOTÓN SEARCH CON ANIMACIÓN */}
            {/* Se envuelve el Feather en un Animated.View para que se aplique la escala */}
            <TouchableOpacity 
                style={styles.button}
                activeOpacity={1} 
                onPressIn={onPressInSearch}   
                onPressOut={onPressOutSearch} 
                onPress={()=> router.replace('/search')}
            >
                <Animated.View style={{ transform: [{ scale: scaleSearch }] }}>
                    <Feather name='search' size={28} color={theme.text}></Feather>
                </Animated.View>
            </TouchableOpacity>

            {/* BOTÓN HEART CON ANIMACIÓN */}
            {/* Se envuelve el Feather en un Animated.View para que se aplique la escala */}
            <TouchableOpacity 
                style={styles.button}
                activeOpacity={1} 
                onPressIn={onPressInHeart}   
                onPressOut={onPressOutHeart}
                onPress={()=> router.replace('/likes')}
            >
                <Animated.View style={{ transform: [{ scale: scaleHeart }] }}>
                    <Feather name='heart' size={28} color={theme.text}></Feather>
                </Animated.View>
            </TouchableOpacity>

        </View>
    )
}

const styles=StyleSheet.create({
    container:{
        position:'absolute',
        top:760,
        left:10,
        right:10,    
        height:50,
        width:350,
        borderWidth:1, 
        borderRadius:10, 
        flexDirection:'row',
        justifyContent:'space-around',
        alignItems:'center',
        elevation:4, 

    },
    button:{
        padding:10,

    },
})