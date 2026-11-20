import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import {
  Screen,
  Card,
  AppText,
  Button,
  Loader,
  Field,
  DoctorPhoto,
  Skeleton,
} from '../components/ui';
import { doctorService } from '../services';
import type { Doctor } from '../types';
import { useTheme } from '../theme/ThemeContext';
export default function DoctorsScreen({ navigation, route }: any) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [items, setItems] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState(route.params?.query || '');
  const specialty = route.params?.specialty;
  useEffect(() => {
    doctorService
      .list()
      .then(setItems)
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);
  useEffect(() => {
    setQ(route.params?.query || '');
  }, [route.params?.query]);
  const specialtyKeys: Record<string, string> = {
    'General Physician': 'generalPhysician',
    Cardiologist: 'cardiologist',
    Dermatologist: 'dermatologist',
    Pediatrician: 'pediatrician',
    Gynecologist: 'gynecologist',
    Orthopedist: 'orthopedist',
    Pathologist: 'pathologist',
    Pharmacist: 'pharmacist',
  };
  const label = (value: string) => t(specialtyKeys[value] || value);
  const filtered = useMemo(
    () =>
      items.filter(
        d =>
          (!specialty ||
            d.specialty
              .toLowerCase()
              .includes(String(specialty).toLowerCase()) ||
            String(specialty)
              .toLowerCase()
              .includes(d.specialty.toLowerCase())) &&
          `${d.name} ${d.specialty}`.toLowerCase().includes(q.toLowerCase()),
      ),
    [items, q, specialty],
  );
  if (loading)
    return (
      <Screen style={{ padding: 16 }}>
        <Skeleton height={82} />
        <Skeleton height={112} />
        <Skeleton height={112} />
      </Screen>
    );
  return (
    <Screen style={{ padding: 16 }}>
      <AppText bold size={22}>
        {specialty ? label(specialty) : t('doctors')}
      </AppText>
      <Field value={q} onChangeText={setQ} placeholder={t('search')} />
      <FlatList
        data={filtered}
        keyExtractor={d => d.id}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        ListEmptyComponent={
          <Card>
            <AppText>{t('noDoctors')}</AppText>
          </Card>
        }
        renderItem={({ item: d }) => (
          <Pressable
            onPress={() =>
              navigation.navigate('DoctorDetails', { doctorId: d.id })
            }
          >
            <Card>
              <View
                style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}
              >
                <DoctorPhoto uri={d.photoUrl} />
                <View style={{ flex: 1 }}>
                  <AppText bold size={17}>
                    {d.name}
                  </AppText>
                  <AppText color={colors.textSecondary}>
                    {label(d.specialty)} · {d.experience}
                  </AppText>
                  <AppText color={colors.accent}>
                    ★ {d.rating} · ₹{d.feeInr}
                  </AppText>
                </View>
              </View>
              <AppText color={colors.textSecondary} style={{ marginTop: 10 }}>
                {t('languages')}: {d.languages.join(', ')}
              </AppText>
              <Button
                title={t('viewProfile')}
                secondary
                onPress={() =>
                  navigation.navigate('DoctorDetails', { doctorId: d.id })
                }
              />
            </Card>
          </Pressable>
        )}
      />
    </Screen>
  );
}
