// App.tsx
import React, { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import ProfileSetupScreen from "./src/screens/ProfileSetupScreen";
import MemeChallengeScreen from "./src/screens/MemeChallengeScreen";

import { auth, db } from "./src/firebase/firebaseConfig";
import { onAuthStateChanged, User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

type StackParamList = {
  Login: undefined;
  Register: undefined;
  ProfileSetup: undefined;
  MemeChallenge: undefined;
};

const Stack = createNativeStackNavigator<StackParamList>();

export default function App() {
  const [loading, setLoading] = useState(true);
  const [initialRoute, setInitialRoute] = useState<keyof StackParamList>("Login");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user: User | null) => {
      if (!user) {
        setInitialRoute("Login");
        setLoading(false);
        return;
      }

      // Check if users/{uid} exists
      try {
        const snap = await getDoc(doc(db, "users", user.uid));
        setInitialRoute(snap.exists() ? "MemeChallenge" : "ProfileSetup");
      } catch (e) {
        setInitialRoute("Login");
      } finally {
        setLoading(false);
      }
    });

    return () => unsub();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={initialRoute}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} options={{ title: "Set up profile" }} />
        <Stack.Screen name="MemeChallenge" component={MemeChallengeScreen} options={{ title: "Today's Meme" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
