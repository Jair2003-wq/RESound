import { StyleSheet, Text, TextInput, TouchableOpacity, View, Image, Modal, ActivityIndicator } from "react-native";
import { Montserrat_400Regular, useFonts } from "@expo-google-fonts/montserrat";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function RecoverPassword() {
  const [fontsLoaded] = useFonts({ Montserrat_400Regular });
  const router = useRouter();

  const [user, setUser] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [mostrarModal, setMostrarModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [codigo, setCodigo] = useState("");
  const [validando, setValidando] = useState(true);

  const handleModify = () => {
    if (!user || !newPassword || !confirmNewPassword) {
      alert("Completa todos los campos");
      return false;
    }
    return true;
  };

  const verifyNewPassword = () => {
    if (newPassword !== confirmNewPassword) {
      alert("Las contraseñas no coinciden");
      return false;
    }
    return true;
  };

  const confirmarCodigo = () => {
    // Aquí podrías validar el código ingresado
    // Por ahora solo cerramos el modal y navegamos
    setMostrarModal(false);
    router.push("/login");
  };

  return (
    <View style={styles.container}>
      <Image source={require("@/assets/images/logo.png")} style={styles.logo} />

      <TextInput
        style={styles.input1}
        placeholder="Usuario"
        value={user}
        onChangeText={setUser}
      />
      <TextInput
        style={styles.input2}
        placeholder="Nueva contraseña"
        secureTextEntry
        value={newPassword}
        onChangeText={setNewPassword}
      />
      <TextInput
        style={styles.input3}
        placeholder="Confirmar nueva contraseña"
        secureTextEntry
        value={confirmNewPassword}
        onChangeText={setConfirmNewPassword}
      />

      <TouchableOpacity
        style={styles.button1}
        onPress={() => {
          const modified = handleModify();
          const verified = verifyNewPassword();
          if (modified && verified) {
            setMostrarModal(true);
            setLoading(true);
            setValidando(true);

            // Simula validación de 2 segundos
            setTimeout(() => {
              setLoading(false);
              setValidando(false);
            }, 2000);
          }
        }}
      >
        <Text style={styles.textbut1}>Validar</Text>
      </TouchableOpacity>

      {/* Modal */}
      <Modal visible={mostrarModal} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>
              Ingresa el código de confirmación
            </Text>

            {validando ? (
              <>
                <ActivityIndicator size="large" color="blue" />
                <Text style={{ marginTop: 10 }}>Validando...</Text>
              </>
            ) : (
              <>
                <TextInput
                  placeholder="Código"
                  value={codigo}
                  onChangeText={setCodigo}
                  style={styles.inputModal}
                />

                <TouchableOpacity
                  style={styles.button}
                  onPress={confirmarCodigo}
                >
                  <Text style={styles.buttonText}>Confirmar</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => setMostrarModal(false)}>
                  <Text style={{ marginTop: 10, color: "red" }}>Cancelar</Text>
                </TouchableOpacity>
              </>
            )}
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
    alignItems: "center",
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
    position: "absolute",
    top: 120,
    alignSelf: "center",
  },
  input1: {
    width: 250,
    height: 40,
    borderWidth: 1,
    paddingHorizontal: 10,
    marginVertical: 10,
    fontFamily: "Montserrat_400Regular",
  },
  input2: {
    width: 250,
    height: 40,
    borderWidth: 1,
    paddingHorizontal: 10,
    marginVertical: 10,
    fontFamily: "Montserrat_400Regular",
  },
  input3: {
    width: 250,
    height: 40,
    borderWidth: 1,
    paddingHorizontal: 10,
    marginVertical: 10,
    fontFamily: "Montserrat_400Regular",
  },
  button1: {
    backgroundColor: "#f285f8",
    padding: 10,
    width: 250,
    position: "absolute",
    top: 520,
    alignItems: "center",
  },
  textbut1: {
    fontFamily: "Montserrat_400Regular",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: 300,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 18,
    marginBottom: 15,
    fontFamily: "Montserrat_400Regular",
  },
  inputModal: {
    width: 200,
    height: 40,
    borderWidth: 1,
    paddingHorizontal: 10,
    marginVertical: 10,
  },
  button: {
    backgroundColor: "#f285f8",
    padding: 10,
    width: 200,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontFamily: "Montserrat_400Regular",
  },
});
