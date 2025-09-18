import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { auth, db } from "../firebase/firebaseConfig";
import { doc, getDoc, updateDoc } from "firebase/firestore";

export default function SettingsScreen() {
  const [time, setTime] = useState("19:00");

  useEffect(() => {
    const loadData = async () => {
      const user = auth.currentUser;
      if (!user) return;
      const snap = await getDoc(doc(db, "users", user.uid));
      if (snap.exists()) {
        setTime(snap.data().dailyNotificationTime || "19:00");
      }
    };
    loadData();
  }, []);

  const handleSave = async () => {
    const user = auth.currentUser;
    if (!user) return;
    await updateDoc(doc(db, "users", user.uid), { dailyNotificationTime: time });
  };

  return (
    <View style={{ flex:1, justifyContent:"center", padding:20 }}>
      <Text style={{ fontSize:20 }}>Settings</Text>
      <Text>Daily Notification Time (HH:mm)</Text>
      <TextInput value={time} onChangeText={setTime} style={{ borderWidth:1, marginVertical:10, padding:8 }} />
      <Button title="Save" onPress={handleSave} />
    </View>
  );
}
