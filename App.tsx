import React, { useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import UserMaps from './src/user_maps';
import UserProfile from './src/user_profile';


const Stack = createNativeStackNavigator();

/* ================= APP ================= */
function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />

      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          
          {/* LOGIN SCREEN */}
          <Stack.Screen name="Login" component={LoginScreen} />

          {/* MAP SCREEN */}
          <Stack.Screen name="Map" component={UserMaps} />

        {/* PROFILE SCREEN */}
          <Stack.Screen name="UserProfile" component={UserProfile} />

        </Stack.Navigator>
      </NavigationContainer>

    </SafeAreaProvider>
  );
}

/* ================= LOGIN SCREEN ================= */
function LoginScreen({ navigation }: any) {

  const [id, setId] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!id || !password) {
      alert('Please fill in all fields');
      return;
    }

    // 👉 GO TO MAP SCREEN
    navigation.replace('Map');
  };

  return (
    <View style={styles.container}>

      {/* TOP GRADIENT BACKGROUND */}
      <LinearGradient
        colors={['#ffffff', '#7b6cf6']}
        style={styles.topGradient}
      />

      {/* BOTTOM RIGHT GRADIENT */}
      <LinearGradient
        colors={['#7b6cf6', '#ffffff']}
        style={styles.bottomRightAccent}
      />

      <Text style={styles.title}>Login</Text>

      <Text style={styles.subtitle}>
        Don't have an account? <Text style={styles.signup}>sign up</Text>
      </Text>

      {/* ID INPUT */}
      <View style={styles.inputBox}>
        <TextInput
          placeholder="ID"
          placeholderTextColor="#999"
          style={styles.input}
          value={id}
          onChangeText={setId}
        />
      </View>

      {/* PASSWORD INPUT */}
      <View style={styles.inputBox}>
        <Icon name="lock-outline" size={18} color="#999" />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#999"
          style={[styles.input, { marginLeft: 8 }]}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Text style={styles.forgotInside}>FORGOT</Text>
      </View>

      {/* LOGIN BUTTON */}
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

    </View>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 25,
    justifyContent: 'center',
  },

  topGradient: {
    position: 'absolute',
    width: 300,
    height: 300,
    top: -90,
    left: -60,
    borderRadius: 150,
    opacity: 0.6,
    transform: [{ rotate: '330deg' }],
  },

  bottomRightAccent: {
    position: 'absolute',
    width: 350,
    height: 350,
    bottom: -120,
    right: -120,
    borderRadius: 200,
    opacity: 0.6,
    transform: [{ rotate: '320deg' }],
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 5,
  },

  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 30,
  },

  signup: {
    color: '#2d2da8',
    fontWeight: 'bold',
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 15,
    backgroundColor: '#fff',
    justifyContent: 'space-between',
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: '#000',
  },

  forgotInside: {
    fontSize: 11,
    color: '#2d2da8',
    fontWeight: 'bold',
    marginLeft: 10,
  },

  button: {
    backgroundColor: '#2d2da8',
    paddingVertical: 12,
    paddingHorizontal: 50,
    borderRadius: 20,
    alignItems: 'center',
    alignSelf: 'center',

    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 20,
  },
});

export default App;

function alert(arg0: string) {
  throw new Error('Function not implemented.');
}
