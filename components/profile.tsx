import { supabase } from "@/app/lib/supabase";
import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import Feather from "@expo/vector-icons/Feather";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Animated, Dimensions, Image, Modal, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import { useThemeCustom } from "./context/themecontext";

const WIDTH = Dimensions.get('window').width;

export default function Profile() {
  const {darkMode, setDarkMode, theme} = useThemeCustom();
  const router = useRouter();
  const [visible, setVisible] = useState(false);
  const [fontsLoaded] = useFonts({ Montserrat_400Regular });
  const [nombre, setNombre] = useState("Usuario");
  const [correo, setCorreo] = useState("");
  const [fotoPerfil, setFotoPerfil] = useState<string | null>(null);

  const slideAnim = useRef(new Animated.Value(WIDTH)).current;
  const interval = useRef<any>(null);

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
        if (data?.foto_perfil) {
          setFotoPerfil(prev => {
            if (!prev || prev.split('?')[0] !== data.foto_perfil) {
              return `${data.foto_perfil}?t=${Date.now()}`;
            }
            return prev;
          });
        }
      }
    };

    getUserData();
    interval.current = setInterval(getUserData, 3000);
    return () => clearInterval(interval.current);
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
    setVisible(false);
    clearInterval(interval.current);
    await supabase.auth.signOut();
    router.dismissAll();
    router.replace("/login" as any);
  };

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <TouchableOpacity style={[styles.perfil, {borderColor: theme.border}]} onPress={() => setVisible(true)}>
        {fotoPerfil ? (
          <Image source={{ uri: fotoPerfil }} style={styles.perfilImg} />
        ) : (
          <Feather name='user' size={28} color={theme.text} />
        )}
      </TouchableOpacity>

      <Modal transparent={true} visible={visible} animationType="none">
        <View style={styles.overlay}>
          <TouchableOpacity style={styles.background} activeOpacity={1} onPress={() => setVisible(false)} />
          <Animated.View style={[styles.drawer, { backgroundColor: theme.background, borderColor: theme.border, transform: [{ translateX: slideAnim }] }]}>
            <ScrollView showsVerticalScrollIndicator={false}>

              <View style={styles.profileSection}>
                <View style={styles.avatarRow}>
                  <View style={styles.avatar}>
                    {fotoPerfil ? (
                      <Image source={{ uri: fotoPerfil }} style={styles.avatarImg} />
                    ) : (
                      <Feather name="user" size={35} color={theme.text} />
                    )}
                  </View>
                  <View style={styles.userInfo}>
                    <Text style={[styles.name, {color: theme.text}]} numberOfLines={2}>{nombre}</Text>
                    <Text style={[styles.user, {color: theme.text}]} numberOfLines={1}>{correo}</Text>
                  </View>
                </View>
              </View>

              <TouchableOpacity style={styles.option1} onPress={() => { setVisible(false); router.push("/editprofile" as any); }}>
                <Feather name="camera" size={18} color={theme.text} style={{marginRight:10}} />
                <Text style={[styles.optionText, {color: theme.text}]}>Editar foto de perfil</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.option2} onPress={() => { setVisible(false); router.push("/editnombre" as any); }}>
                <Feather name="user" size={18} color={theme.text} style={{marginRight:10}} />
                <Text style={[styles.optionText, {color: theme.text}]}>Editar nombre</Text>
              </TouchableOpacity>

              

              

              <TouchableOpacity style={styles.option2} onPress={() => { setVisible(false); router.push("/changepassword" as any); }}>
                <Feather name="lock" size={18} color={theme.text} style={{marginRight:10}} />
                <Text style={[styles.optionText, {color: theme.text}]}>Cambiar contraseña</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.option2} onPress={() => { setVisible(false); router.push("/historial" as any); }}>
                <Feather name="clock" size={18} color={theme.text} style={{marginRight:10}} />
                <Text style={[styles.optionText, {color: theme.text}]}>Historial de reproducción</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.option2} onPress={handleCerrarSesion}>
                <Feather name="log-out" size={18} color="#e32fec" style={{marginRight:10}} />
                <Text style={[styles.optionText, {color: "#e32fec"}]}>Cerrar sesión</Text>
              </TouchableOpacity>

              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 15, marginTop: 20 }}>
                <Text style={[styles.optionText, {color: theme.text, fontSize: 20}]}>Cambiar modo</Text>
                <Switch
                  value={darkMode}
                  onValueChange={setDarkMode}
                  trackColor={{ false: "#999", true: "#d5346f" }}
                  thumbColor="#ffffff"
                />
              </View>

            </ScrollView>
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
    paddingTop: 60,
    paddingHorizontal: 20,
    borderLeftWidth: 4,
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
    marginTop: 4,
    fontFamily: "Montserrat_400Regular",
    fontSize: 11,
  },
  option1: {
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    flexDirection: 'row',
    alignItems: 'center',
  },
  option2: {
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionText: {
    fontSize: 18,
    fontWeight: '600',
    fontFamily: "Montserrat_400Regular",
  },
});