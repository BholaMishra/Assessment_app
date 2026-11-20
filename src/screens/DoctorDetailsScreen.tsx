import React, { useEffect, useState } from 'react';
import { Image, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Screen, Card, AppText, Button, Loader } from '../components/ui';
import { doctorService } from '../services';
import type { Doctor } from '../types';
import { useTheme } from '../theme/ThemeContext';
export default function DoctorDetailsScreen({ route, navigation }: any) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  useEffect(() => {
    doctorService
      .list()
      .then(ds =>
        setDoctor(ds.find(d => d.id === route.params.doctorId) || null),
      )
      .catch(() => setDoctor(null));
  }, [route.params.doctorId]);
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
  if (!doctor)
    return (
      <Screen>
        <Loader />
      </Screen>
    );
  return (
    <Screen style={{ padding: 16 }}>
      <ScrollView>
        <Card>
          <Image
            source={{ uri: doctor.photoUrl }}
            style={{
              height: 220,
              width: '100%',
              borderRadius: 16,
              marginBottom: 16,
            }}
          />
          <AppText size={24} bold>
            {doctor.name}
          </AppText>
          <AppText>
            {t(specialtyKeys[doctor.specialty] || doctor.specialty)} ·{' '}
            {doctor.experience}
          </AppText>
          <AppText color={colors.accent}>
            ★ {doctor.rating} · ₹{doctor.feeInr}
          </AppText>
          <AppText style={{ marginTop: 12 }}>{doctor.about}</AppText>
          <AppText style={{ marginVertical: 12 }}>
            {t('languages')}: {doctor.languages.join(', ')}
          </AppText>
          <Button
            title={t('book')}
            onPress={() =>
              navigation.navigate('Booking', { doctorId: doctor.id })
            }
          />
        </Card>
      </ScrollView>
    </Screen>
  );
}
