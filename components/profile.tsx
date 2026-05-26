import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import Feather from "@expo/vector-icons/Feather";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Animated, Dimensions, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { supabase } from "../app/lib/supabase";

const WIDTH = Dimensions.get('window').width;

export default function Profile() {
  const router = useRouter();
  const [visible, setVisible] = useState(false);
  const [fontsLoaded] = useFonts({ Montserrat_400Regular });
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
    const interval = setInterval(getUserData, 3000);
    return () => clearInterval(interval);
  }, []);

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

  const handleCerrarSesion = async () => {
    await supabase.auth.signOut();
    router.push("../login");
  };

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.perfil} onPress={() => setVisible(true)}>
        {fotoPerfil ? (
          <Image source={{ uri: fotoPerfil }} style={styles.perfilImg} />
        ) : (
          <Feather name='user' size={28} color='black' />
        )}
      </TouchableOpacity>

      <Modal transparent={true} visible={visible} animationType="none">
        <View style={styles.overlay}>
          <TouchableOpacity style={styles.background} activeOpacity={1} onPress={() => setVisible(false)} />
          <Animated.View style={[styles.drawer, { transform: [{ translateX: slideAnim }] }]}>

            <View style={styles.profileSection}>
              <View style={styles.avatarRow}>
                <View style={styles.avatar}>
                  {fotoPerfil ? (
                    <Image source={{ uri: fotoPerfil }} style={styles.avatarImg} />
                  ) : (
                    <Feather name="user" size={35} color="black" />
                  )}
                </View>
                <View style={styles.userInfo}>
                  <Text style={styles.name} numberOfLines={2}>{nombre}</Text>
                  <Text style={styles.user} numberOfLines={1}>{correo}</Text>
                </View>
              </View>
            </View>

            <TouchableOpacity style={styles.option1} onPress={() => { setVisible(false); router.push("/editprofile" as any); }}>
              <Text style={styles.optionText}>Editar perfil</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.option2}>
              <Text style={styles.optionText}>Favoritos</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.option3} onPress={() => router.push("../changepassword")}>
              <Text style={styles.optionText}>Cambiar contraseña</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.option4} onPress={handleCerrarSesion}>
              <Text style={styles.optionText}>Cerrar sesión</Text>
            </TouchableOpacity>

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
  perfil: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    overflow: 'hidden',
  },
  perfilImg: {
    width: 50,
    height: 50,
    borderRadius: 25,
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
    marginBottom: 30,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#EEE',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  avatarImg: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  userInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 20,
    fontFamily: "Montserrat_400Regular",
    fontWeight: 'bold',
    flexWrap: 'wrap',
  },
  user: {
    color: 'gray',
    marginTop: 4,
    fontFamily: "Montserrat_400Regular",
    fontSize: 11,
  },
  option1: {
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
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
  optionText: {
    fontSize: 22,
    fontWeight: '600',
    fontFamily: "Montserrat_400Regular",
  },
});