// src/screens/MemeChallengeScreen.tsx
import React, { useEffect, useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { auth, db } from "../firebase/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import { signOut } from "firebase/auth";

export default function MemeChallengeScreen() {
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const user = auth.currentUser;
      if (!user) return;
      const snap = await getDoc(doc(db, "users", user.uid));
      if (snap.exists()) {
        setUsername(snap.data().username || null);
      }
    };
    load();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome{username ? `, ${username}` : ""}!</Text>
      <Text style={{ marginTop: 12 }}>Today's meme challenge is:</Text>
      <Text style={styles.prompt}>Make a meme about Mondays</Text>
      <View style={{ height: 16 }} />
      <Button title="Log out" onPress={handleLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontWeight: "600" },
  prompt: { marginTop: 8, fontSize: 18, fontWeight: "500", textAlign: "center" },
});
