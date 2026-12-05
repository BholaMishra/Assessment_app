import React, { useEffect, useState } from 'react';

import { View, ActivityIndicator, StyleSheet, StatusBar } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { SafeAreaProvider } from 'react-native-safe-area-context';

import LoginScreen from '../srcc/src/components/LoginScreen';
import UsersScreen from '../srcc/src/components/UserScreen';

import { getToken } from './storage/authStorage';

const Stack = createNativeStackNavigator();

const App = () => {
  const [token, setToken] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      const savedToken = await getToken();
      setToken(savedToken);
    } catch (error) {
      console.log('Session check failed:', error);
    } finally {
      setCheckingSession(false);
    }
  };

  if (checkingSession) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />

      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            animation: 'fade',
          }}
        >
          {token ? (
            <Stack.Screen name="Users">
              {() => <UsersScreen onLogout={() => setToken(null)} />}
            </Stack.Screen>
          ) : (
            <Stack.Screen name="Login">
              {() => (
                <LoginScreen
                  onLogin={accessToken => {
                    setToken(accessToken);
                  }}
                />
              )}
            </Stack.Screen>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
});

export default App;
