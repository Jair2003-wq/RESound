import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import Feather from "@expo/vector-icons/Feather";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Animated, Dimensions, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { supabase } from "@/app/lib/supabase"; // Ruta limpia relativa dentro de app
import { Switch } from "react-native";
import { useThemeCustom } from "./context/themecontext";

const WIDTH = Dimensions.get('window').width;

export default function Profile() {
  const {darkMode,setDarkMode,theme}=useThemeCustom();
  const router = useRouter();
  const [visible, setVisible] = useState(false);
  const [fontsLoaded] = useFonts({ Montserrat_400Regular });
  
  // ESTADOS ASÍNCRONOS DE HÉCTOR CONSERVADOS
  const [nombre, setNombre] = useState("Usuario");
  const [correo, setCorreo] = useState("");
  const [fotoPerfil, setFotoPerfil] = useState<string | null>(null);

  const slideAnim = useRef(new Animated.Value(WIDTH)).current;

  useEffect(() => {
    const getUserData = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setCorreo(session.user.email || "");
        const { data } = await supabase
          .from("usuarios")
          .select("nombre, foto_perfil")
          .eq("id_usuario", session.user.id)
          .single();
        if (data?.nombre) setNombre(data.nombre);
        if (data?.foto_perfil) setFotoPerfil(`${data.foto_perfil}?t=${Date.now()}`);
      }
    };

    // Cargar al montar
    getUserData();

    // Recargar cada vez que el componente se hace visible
    //const interval = setInterval(getUserData, 3000);
    //return () => clearInterval(interval);
  }, []);

  // CONTROL DE LA ANIMACIÓN SLIDE DEL MENU LATERAL
  useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: WIDTH,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  // CERRAR SESIÓN REAL EN SUPABASE
  const handleCerrarSesion = async () => {
    await supabase.auth.signOut();
    setVisible(false);
    router.replace("/login");
  };

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <TouchableOpacity style={[styles.perfil,{borderColor:theme.border}]} onPress={() => setVisible(true)}>
        {fotoPerfil ? (
          <Image source={{ uri: fotoPerfil }} style={styles.perfilImg} />
        ) : (
          <Feather name='user' size={28} color={theme.text} />
        )}
      </TouchableOpacity>

      <Modal transparent={true} visible={visible} animationType="none">
        <View style={styles.overlay}>
          {/* Este TouchableOpacity cierra el menú/modal cuando se toca la pantalla afuera */}
          <TouchableOpacity style={styles.background} activeOpacity={1} onPress={() => setVisible(false)} />
          
          <Animated.View 
            style={[
              styles.drawer, 
              { 
                backgroundColor:theme.background,
                borderColor:theme.border,
              },
              {
                transform: [{ translateX: slideAnim }] },
            ]}
          >
            <View style={styles.profileSection}>
              {/* Se eliminó el View avatarRow duplicado para limpiar el flujo de tus estilos fijos */}
              <View style={[styles.avatar,{borderColor:theme.border}]}>
                {fotoPerfil ? (
                  <Image source={{ uri: fotoPerfil }} style={styles.avatarImg} />
                ) : (
                  <Feather name="user" size={35} color="white" />
                )}
              </View>

              {/* Nombre dinámico de la base de datos con tu estilo estricto y posición absoluta */}
              <Text style={[styles.name, {color:theme.text}]} numberOfLines={1}>
                {nombre}
              </Text>

              {/* Correo dinámico de la base de datos con tu estilo estricto y posición absoluta */}
              <Text style={[styles.user,{color:theme.text}]} numberOfLines={1}>
                {correo ? `${correo}` : `@usuario`}
              </Text>
            </View>

            <TouchableOpacity style={styles.option1} onPress={() => { setVisible(false); router.push("/editprofile" as any); }}>
              <Text style={[styles.optionText,{color:theme.text},]}>Editar perfil</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.option2}>
              <Text style={[styles.optionText,{color:theme.text}]}>Favoritos</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.option3} onPress={() => { setVisible(false); router.push("/changepassword" as any); }}>
              <Text style={[styles.optionText,{color:theme.text}]}>Cambiar contraseña</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.option4} onPress={handleCerrarSesion}>
              <Text style={[styles.optionText,{color:theme.text}]}>Cerrar sesión</Text>
            </TouchableOpacity>
            <View style={{
              flexDirection:"row",
              justifyContent:"space-between",
              alignItems:"center",
              padding:15,
              marginTop:200,
            }}>
              <Text
              style={[styles.optionText,
                {
                  color:theme.text,
                  fontSize:20,
                },
              ]}>Cambiar modo</Text>
              <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{
                false:"#999",
                true:"#d5346f",
              }}
              thumbColor="#ffffff"/>
            </View>
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 100,
  },

  // Botón circular con el tema transparente y borde magenta original
  perfil: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    overflow: 'hidden',
  },
  
  perfilImg: {
    width: '100%',
    height: '100%',
    borderRadius: 25,
  },

  overlay: {
    flex: 1,
    flexDirection: 'row',
  },

  background: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)', 
  },

  // Tu cajón lateral con fondo oscuro y división magenta estricta
  drawer: {
    position: 'absolute',
    right: 0,
    width: WIDTH * 0.75,
    height: '100%',
    backgroundColor: '#0a0914', 
    paddingTop: 60,
    paddingHorizontal: 20,
    borderLeftWidth: 4,
    borderColor: '#D5346F', 
  },

  profileSection: {
    marginBottom: 40,
    height: 140, // Espacio controlado para evitar encimamientos con los estilos absolutos
  },

  // Avatar estilizado de Alejandro conservado perfectamente centrado
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    position: 'absolute',
    top: 0,
    left: '50%',
    marginLeft: -35, // Centrado exacto horizontal para un avatar de ancho 70
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 1,
    overflow: 'hidden',
  },

  avatarImg: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },

  // Nombre en color blanco con tu posición top: 75 intacta
  name: {
    position: 'absolute',
    top: 75,
    right: 15,
    left: 15,
    fontSize: 22,
    fontFamily: "Montserrat_400Regular",
    textAlign: 'center',
  },

  // Nombre de usuario en gris claro con tu posición top: 105 intacta
  user: {
    position: 'absolute',
    top: 105,
    right: 15,
    left: 15,
    color: 'rgba(255, 255, 255, 0.5)',
    fontFamily: "Montserrat_400Regular",
    textAlign: 'center',
    fontSize: 14,
  },

  // Opciones de menú con tus márgenes y rellenos exactos
  option1: {
    marginTop: 20, 
    padding: 15,
  },
  option2: {
    padding: 15,
  },
  option3: {
    padding: 15,
  },
  option4: {
    padding: 15,
  },

  // Textos de las opciones en color blanco e idéntica tipografía
  optionText: {
    fontSize: 22,
    fontWeight: '600',
    fontFamily: "Montserrat_400Regular",
  },
});