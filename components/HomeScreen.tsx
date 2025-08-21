import React, { useEffect, useState } from "react";
import {
  Alert,
  EmitterSubscription,
  NativeModules,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { generateJwt } from "../utils/jwt-generator";
const { RNZendeskMessagingModule } = NativeModules;

function HomeScreen() {
  const [externalId, setExternalId] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    let eventListener: EmitterSubscription;
    const key =
      Platform.OS === "ios"
        ? "eyJzZXR0aW5nc191cmwiOiJodHRwczovL21hdHJpeGJjcDE2NzIyNDUxMTMuemVuZGVzay5jb20vbW9iaWxlX3Nka19hcGkvc2V0dGluZ3MvMDFHVk42QVFUVzFRRjFEQjhFMEZUUTlRODIuanNvbiJ9"
        : "eyJzZXR0aW5nc191cmwiOiJodHRwczovL21hdHJpeGJjcDE2NzIyNDUxMTMuemVuZGVzay5jb20vbW9iaWxlX3Nka19hcGkvc2V0dGluZ3MvMDFHVkpTOENSQllTS1FYQ01DRzZSQVJZRUEuanNvbiJ9";
    console.log("KEY PE: ", process.env.EXPO_PUBLIC_ZENDESK_IOS);
    console.log("EXISTE???", RNZendeskMessagingModule);
    RNZendeskMessagingModule.initMessaging(key);

    return () => {
      if (eventListener != null) {
        eventListener.remove();
      }
    };
  }, [RNZendeskMessagingModule]);

  const startChat = async () => {
    if (!externalId || !email) {
      Alert.alert("Error", "Por favor, completa todos los campos.");
      return;
    }

    const token = generateJwt({ external_id: externalId, name, email });

    RNZendeskMessagingModule.startMessaging({});
    RNZendeskMessagingModule.loginUser(token);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.title}>Zendesk Messaging</Text>
        <TextInput
          style={styles.input}
          placeholder="Name"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="External ID"
          value={externalId}
          onChangeText={setExternalId}
        />
        <TouchableOpacity style={styles.button} onPress={startChat}>
          <Text style={styles.buttonText}>Abrir Zendesk</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  formContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    borderRadius: 20,
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    width: "80%",
    marginBottom: 10,
    paddingLeft: 8,
  },
  button: {
    backgroundColor: "#007bff",
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginVertical: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
  },
});

export default HomeScreen;
