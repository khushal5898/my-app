// src/screens/ProfileSetupScreen.tsx
import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity } from "react-native";
import { auth, db } from "../firebase/firebaseConfig";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  ProfileSetup: undefined;
  MemeChallenge: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, "ProfileSetup">;

const EMOJIS = ["😎", "😂", "🤖", "🔥", "🤩", "😊"];

export default function ProfileSetupScreen({ navigation }: Props) {
  const [username, setUsername] = useState("");
  const [avatar, setAvatar] = useState(EMOJIS[0]);
  const [error, setError] = useState("");
  const user = auth.currentUser;

  const handleSave = async () => {
    setError("");
    if (!username.trim()) {
      setError("Please enter a username.");
      return;
    }
    if (!user) {
      setError("No authenticated user. Please login again.");
      return;
    }

    const data = {
      uid: user.uid,
      username: username.trim(),
      avatar,
      createdAt: serverTimestamp(),
    };

    try {
      await setDoc(doc(db, "users", user.uid), data);
      navigation.replace("MemeChallenge");
    } catch (e: any) {
      setError("Failed to save profile. Try again.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Set up your profile</Text>
      <TextInput placeholder="Username" value={username} onChangeText={setUsername} style={styles.input} />
      <Text style={{ marginTop: 8 }}>Pick an avatar</Text>
      <View style={{ flexDirection: "row", marginVertical: 10 }}>
        {EMOJIS.map((e) => (
          <TouchableOpacity key={e} onPress={() => setAvatar(e)} style={[styles.emojiBtn, avatar === e && styles.emojiSelected]}>
            <Text style={{ fontSize: 24 }}>{e}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button title="Save profile" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 22, marginBottom: 12, textAlign: "center" },
  input: { borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 6 },
  emojiBtn: { padding: 8, marginRight: 8, borderRadius: 8 },
  emojiSelected: { backgroundColor: "#eee" },
  error: { color: "red", marginBottom: 8 },
});
