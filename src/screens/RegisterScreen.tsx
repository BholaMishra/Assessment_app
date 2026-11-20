import React, { useState } from 'react';
import { Alert, ScrollView, Pressable, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useTranslation } from 'react-i18next';
import { Screen, Card, AppText, Field, Button } from '../components/ui';
import { storage } from '../services/storage';
import type { PatientProfile } from '../types';
import { useTheme } from '../theme/ThemeContext';

export default function RegisterScreen({ onComplete }: any) {
  const { t } = useTranslation();
  const { colors } = useTheme();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (
      !fullName.trim() ||
      phone.replace(/\D/g, '').length < 10 ||
      !address.trim() ||
      !dob.trim()
    ) {
      Alert.alert(t('registerRequired'));
      return;
    }

    try {
      setBusy(true);

      const profile: PatientProfile = {
        fullName: fullName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        dateOfBirth: dob.trim(),
        gender,
        language: 'en',
      };

      await storage.set('patient-profile', profile);
      onComplete(profile);
    } catch (error) {
      Alert.alert('Error', 'Unable to save your profile. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen style={{ padding: 16 }}>
      <View style={{ marginTop: 20, marginBottom: 15 }}>
        <AppText size={30} bold color={colors.primary}>
          Tapza Care
        </AppText>

        <AppText size={22} bold style={{ marginTop: 12 }}>
          {t('registerTitle')}
        </AppText>

        <AppText color={colors.textSecondary} style={{ marginTop: 6 }}>
          {t('registerSubtitle')}
        </AppText>
      </View>

      <Card
        style={{
          flex: 1,
          padding: 16,
          overflow: 'hidden',
        }}
      >
        <KeyboardAwareScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}
          enableOnAndroid
          enableAutomaticScroll
          extraScrollHeight={20}
          keyboardOpeningTime={0}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          nestedScrollEnabled
          keyboardDismissMode="none"
        >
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

          <AppText bold>{t('dob')} *</AppText>
          <Field
            value={dob}
            onChangeText={value => {
              const digits = value.replace(/\D/g, '').slice(0, 8);

              let formatted = digits;

              if (digits.length > 2) {
                formatted = `${digits.slice(0, 2)}-${digits.slice(2)}`;
              }

              if (digits.length > 4) {
                formatted = `${digits.slice(0, 2)}-${digits.slice(2, 4)}-${digits.slice(4)}`;
              }

              setDob(formatted);
            }}
            placeholder="DD-MM-YYYY"
            keyboardType="number-pad"
            maxLength={10}
          />

          <AppText bold>{t('gender')}</AppText>

          <View style={{ flexDirection: 'row', gap: 8, marginVertical: 10 }}>
            {(['Male', 'Female', 'Other'] as const).map(g => (
              <Pressable
                key={g}
                onPress={() => setGender(g)}
                style={{
                  padding: 12,
                  borderRadius: 12,
                  backgroundColor:
                    gender === g ? colors.primary : colors.secondary,
                }}
              >
                <AppText
                  color={gender === g ? colors.onPrimary : colors.primary}
                >
                  {t(g.toLowerCase())}
                </AppText>
              </Pressable>
            ))}
          </View>

          <AppText bold>{t('address')} *</AppText>
          <Field
            value={address}
            onChangeText={setAddress}
            placeholder={t('addressPlaceholder')}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
            style={{
              height: 70,
              minHeight: 70,
              paddingTop: 10,
            }}
          />

          <Button
            title={busy ? 'Saving…' : t('save')}
            onPress={submit}
            disabled={busy}
          />
        </KeyboardAwareScrollView>
      </Card>
    </Screen>
  );
}
