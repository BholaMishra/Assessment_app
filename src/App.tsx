import React, { useEffect, useState } from 'react';
import { StatusBar, View, ActivityIndicator, Pressable } from 'react-native';

import { useTranslation } from 'react-i18next';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
} from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AppIcon } from './components/ui';

import './i18n';
import i18n from './i18n';

import { ThemeProvider, useTheme } from './theme/ThemeContext';
import { storage } from './services/storage';

import type { PatientProfile } from './types';

import RegisterScreen from './screens/RegisterScreen';
import HomeScreen from './screens/HomeScreen';
import DoctorsScreen from './screens/DoctorsScreen';
import DoctorDetailsScreen from './screens/DoctorDetailsScreen';
import BookingScreen from './screens/BookingScreen';
import BookingsScreen from './screens/BookingsScreen';
import PrescriptionsScreen from './screens/PrescriptionsScreen';
import PrescriptionDetailsScreen from './screens/PrescriptionDetailsScreen';
import ProfileScreen from './screens/ProfileScreen';
import RemindersScreen from './screens/RemindersScreen';

type RootStackParamList = {
  Register: undefined;
  Home: undefined;
  Doctors: { specialty?: string; query?: string } | undefined;
  DoctorDetails: { doctorId: string };
  Booking: {
    doctorId?: string;
    serviceId?: string;
    serviceName?: string;
    feeInr?: number;
  };
  Bookings: undefined;
  Prescriptions: undefined;
  PrescriptionDetails: { prescriptionId: string };
  Profile: undefined;
  Reminders: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function Navigator() {
  const { colors, dark } = useTheme();
  const { t } = useTranslation();

  const [profile, setProfile] = useState<PatientProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    storage
      .get<PatientProfile | null>('patient-profile', null)
      .then(async p => {
        setProfile(p);
        if (p?.language) {
          await i18n.changeLanguage(p.language);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.background,
        }}
      >
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  const navTheme = {
    ...(dark ? DarkTheme : DefaultTheme),
    dark,
    colors: {
      ...(dark ? DarkTheme.colors : DefaultTheme.colors),
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.textPrimary,
      border: colors.secondary,
      notification: colors.accent,
    },
  };

  return (
    <>
      <StatusBar
        barStyle={dark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.surface}
      />

      <NavigationContainer theme={navTheme}>
        <Stack.Navigator
          key={profile ? 'patient' : 'registration'}
          initialRouteName={profile ? 'Home' : 'Register'}
          screenOptions={({ navigation, route }) => ({
            headerStyle: {
              backgroundColor: colors.surface,
            },
            headerTintColor: colors.textPrimary,
            headerTitleStyle: {
              fontWeight: '600',
            },
            headerTitleAlign: 'left',
            headerShadowVisible: false,
            contentStyle: {
              backgroundColor: colors.background,
            },

            // Home icon on every screen except Home and Register
            headerRight: () => {
              if (route.name === 'Home' || route.name === 'Register') {
                return null;
              }

              return (
                <Pressable
                  onPress={() => navigation.navigate('Home')}
                  hitSlop={12}
                  style={{
                    padding: 8,
                    marginRight: 4,
                  }}
                  accessibilityRole="button"
                  accessibilityLabel="Go to Home"
                >
                  <AppIcon name="home" size={23} color={colors.primary} />
                </Pressable>
              );
            },
          })}
        >
          {!profile ? (
            <Stack.Screen name="Register" options={{ headerShown: false }}>
              {props => <RegisterScreen {...props} onComplete={setProfile} />}
            </Stack.Screen>
          ) : (
            <>
              <Stack.Screen
                name="Home"
                component={HomeScreen}
                options={{ headerShown: false }}
              />

              <Stack.Screen
                name="Doctors"
                component={DoctorsScreen}
                options={{ title: t('doctors') }}
              />

              <Stack.Screen
                name="DoctorDetails"
                component={DoctorDetailsScreen}
                options={{ title: t('viewProfile') }}
              />

              <Stack.Screen
                name="Booking"
                component={BookingScreen}
                options={{ title: t('book') }}
              />

              <Stack.Screen
                name="Bookings"
                component={BookingsScreen}
                options={{ title: t('bookings') }}
              />

              <Stack.Screen
                name="Prescriptions"
                component={PrescriptionsScreen}
                options={{ title: t('prescriptions') }}
              />

              <Stack.Screen
                name="PrescriptionDetails"
                component={PrescriptionDetailsScreen}
                options={{ title: t('viewPrescription') }}
              />

              <Stack.Screen name="Profile" options={{ title: t('profile') }}>
                {props => (
                  <ProfileScreen {...props} onLogout={() => setProfile(null)} />
                )}
              </Stack.Screen>

              <Stack.Screen
                name="Reminders"
                component={RemindersScreen}
                options={{ title: t('reminders') }}
              />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <Navigator />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
