import React, { useEffect, useState } from 'react';
import { Alert, Pressable, View, Switch } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';

import {
  Screen,
  Card,
  AppText,
  Button,
  Field,
  AppIcon,
} from '../components/ui';

import { storage } from '../services/storage';
import type { PatientProfile, Language } from '../types';
import { useTheme } from '../theme/ThemeContext';
import { getMockSettings, setMockSettings } from '../services/mockApi';

export default function ProfileScreen({ navigation, onLogout }: any) {
  const { t } = useTranslation();
  const { colors, mode, setMode } = useTheme();

  const [profile, setProfile] = useState<PatientProfile | null>(null);
  const [editing, setEditing] = useState(false);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Other');

  const [mock, setMock] = useState(getMockSettings());

  useEffect(() => {
    const loadProfile = async () => {
      const stored = await storage.get<any>('patient-profile', null);

      if (stored) {
        // Support profiles saved using the old fullName/lastName format.
        const migrated: PatientProfile = {
          fullName:
            stored.fullName?.trim() ||
            [stored.fullName].filter(Boolean).join(' ').trim(),
          phone: stored.phone || '',
          address: stored.address || '',
          dateOfBirth: stored.dateOfBirth || '',
          gender: stored.gender || 'Other',
          language: stored.language || 'en',
        };

        setProfile(migrated);
        setFullName(migrated.fullName);
        setPhone(migrated.phone);
        setDob(migrated.dateOfBirth);
        setGender(migrated.gender);

        await storage.set('patient-profile', migrated);

        if (migrated.language) {
          await i18n.changeLanguage(migrated.language);
        }
      }
    };

    void loadProfile();
  }, []);

  const save = async () => {
    if (!profile) return;

    if (!fullName.trim() || phone.replace(/\D/g, '').length < 10) {
      Alert.alert(t('registerRequired'));
      return;
    }

    const next: PatientProfile = {
      ...profile,
      fullName: fullName.trim(),
      phone: phone.trim(),
      dateOfBirth: dob.trim(),
      gender,
    };

    try {
      await storage.set('patient-profile', next);
      setProfile(next);
      setEditing(false);
      Alert.alert(t('profileSaved'));
    } catch {
      Alert.alert('Error', 'Unable to save your profile. Please try again.');
    }
  };

  const changeLanguage = async (lang: Language) => {
    await i18n.changeLanguage(lang);

    if (profile) {
      const next = { ...profile, language: lang };
      setProfile(next);
      await storage.set('patient-profile', next);
    }
  };

  const logout = async () => {
    await storage.remove('patient-profile');
    onLogout?.();
  };

  const updateMockSetting = (
    key: 'latencyMs' | 'failure' | 'emptyLists',
    value: boolean,
  ) => {
    if (key === 'latencyMs') {
      const next = { ...mock, latencyMs: value ? 1800 : 350 };
      setMock(next);
      setMockSettings({ latencyMs: next.latencyMs });
    } else if (key === 'failure') {
      const next = { ...mock, failure: value };
      setMock(next);
      setMockSettings({ failure: value });
    } else {
      const next = { ...mock, emptyLists: value };
      setMock(next);
      setMockSettings({ emptyLists: value });
    }
  };

  return (
    <Screen style={{ flex: 1, padding: 16 }}>
      <KeyboardAwareScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 30 }}
        enableOnAndroid
        enableAutomaticScroll
        extraScrollHeight={30}
        keyboardOpeningTime={0}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="none"
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled
      >
        {/* Profile Information */}
        <Card>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <View style={{ flex: 1 }}>
              <AppText bold size={22}>
                {profile?.fullName || t('profile')}
              </AppText>
              <AppText color={colors.textSecondary}>{t('member')}</AppText>
            </View>

            <Pressable onPress={() => setEditing(value => !value)}>
              <AppIcon name="edit" color={colors.primary} />
            </Pressable>
          </View>

          <AppText style={{ marginTop: 12 }}>
            📱 {profile?.phone || '—'}
          </AppText>

          <AppText>
            {profile?.dateOfBirth || ''} ·{' '}
            {profile?.gender ? t(profile.gender.toLowerCase()) : ''}
          </AppText>

          <AppText>{profile?.address || ''}</AppText>
        </Card>

        {/* Edit Profile */}
        {editing && (
          <Card>
            <AppText bold size={18} style={{ marginBottom: 12 }}>
              {t('editProfile')}
            </AppText>

            <AppText bold>{t('fullName')} *</AppText>
            <Field
              value={fullName}
              onChangeText={setFullName}
              placeholder={t('fullNamePlaceholder')}
              autoCapitalize="words"
            />

            <AppText bold>{t('phone')} *</AppText>
            <Field
              value={phone}
              onChangeText={setPhone}
              placeholder={t('phone')}
              keyboardType="phone-pad"
            />

            <AppText bold>{t('dob')}</AppText>
            <Field value={dob} onChangeText={setDob} placeholder={t('dob')} />

            <AppText bold>{t('gender')}</AppText>
            <View style={{ flexDirection: 'row', gap: 8, marginVertical: 8 }}>
              {(['Male', 'Female', 'Other'] as const).map(g => (
                <Pressable
                  key={g}
                  onPress={() => setGender(g)}
                  style={{
                    padding: 10,
                    borderRadius: 10,
                    backgroundColor:
                      gender === g ? colors.primary : colors.secondary,
                  }}
                >
                  <AppText
                    color={gender === g ? colors.onPrimary : colors.textPrimary}
                  >
                    {t(g.toLowerCase())}
                  </AppText>
                </Pressable>
              ))}
            </View>

            <Button title={t('save')} onPress={save} />
          </Card>
        )}

        {/* Quick Actions */}
        <Card>
          <AppText bold size={18}>
            {t('quickActions')}
          </AppText>

          <Button
            title={t('bookings')}
            secondary
            onPress={() => navigation.navigate('Bookings')}
            icon="calendar-check"
          />

          <Button
            title={t('prescriptions')}
            secondary
            onPress={() => navigation.navigate('Prescriptions')}
            icon="pill"
          />

          <Button
            title={t('reminders')}
            secondary
            onPress={() => navigation.navigate('Reminders')}
            icon="bell"
          />
        </Card>

        {/* Appearance */}
        <Card>
          <AppText bold size={18}>
            {t('appearance')}
          </AppText>

          <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
            {(['light', 'dark', 'system'] as const).map(x => (
              <Pressable
                key={x}
                onPress={() => setMode(x)}
                style={{
                  padding: 12,
                  borderRadius: 12,
                  backgroundColor:
                    mode === x ? colors.primary : colors.secondary,
                }}
              >
                <AppText
                  color={mode === x ? colors.onPrimary : colors.textPrimary}
                >
                  {t(x)}
                </AppText>
              </Pressable>
            ))}
          </View>
        </Card>

        {/* Language */}
        <Card>
          <AppText bold size={18}>
            {t('language')}
          </AppText>

          <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
            {(
              [
                { id: 'en', label: 'English' },
                { id: 'hi', label: 'हिन्दी' },
                { id: 'te', label: 'తెలుగు' },
              ] as const
            ).map(x => (
              <Pressable
                key={x.id}
                onPress={() => changeLanguage(x.id)}
                style={{
                  padding: 12,
                  borderRadius: 12,
                  backgroundColor:
                    i18n.language === x.id ? colors.primary : colors.secondary,
                }}
              >
                <AppText
                  color={
                    i18n.language === x.id
                      ? colors.onPrimary
                      : colors.textPrimary
                  }
                >
                  {x.label}
                </AppText>
              </Pressable>
            ))}
          </View>
        </Card>

        {/* Mock Settings */}
        <Card>
          <AppText bold size={18}>
            {t('mockSettings')}
          </AppText>

          {(
            [
              { key: 'latencyMs', label: t('slowNetwork') },
              { key: 'failure', label: t('failRequests') },
              { key: 'emptyLists', label: t('emptyLists') },
            ] as const
          ).map(item => (
            <View
              key={item.key}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingVertical: 8,
              }}
            >
              <AppText>{item.label}</AppText>

              <Switch
                value={
                  item.key === 'latencyMs'
                    ? mock.latencyMs > 350
                    : mock[item.key]
                }
                onValueChange={value => updateMockSetting(item.key, value)}
                trackColor={{ true: colors.primary }}
              />
            </View>
          ))}
        </Card>

        <Button title={t('logout')} secondary onPress={logout} />
      </KeyboardAwareScrollView>
    </Screen>
  );
}
