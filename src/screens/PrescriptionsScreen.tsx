import React, { useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import {
  Screen,
  Card,
  AppText,
  Button,
  Loader,
  Skeleton,
} from '../components/ui';
import { prescriptionService } from '../services';
import type { Prescription } from '../types';
import { useTheme } from '../theme/ThemeContext';
export default function PrescriptionsScreen({ navigation }: any) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [items, setItems] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const load = () => {
    setLoading(true);
    prescriptionService
      .list()
      .then(setItems)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  };
  useEffect(load, []);
  if (loading)
    return (
      <Screen style={{ padding: 16 }}>
        <Skeleton height={110} />
        <Skeleton height={110} />
      </Screen>
    );
  return (
    <Screen style={{ padding: 16 }}>
      <ScrollView>
        {error ? (
          <Card>
            <AppText>{error}</AppText>
            <Button title={t('retry')} onPress={load} />
          </Card>
        ) : null}
        {items.length ? (
          items.map(p => (
            <Card key={p.id}>
              <AppText bold size={18}>
                {p.diagnosis}
              </AppText>
              <AppText>
                {p.doctorName} · {p.issuedAt}
              </AppText>
              <AppText color={colors.textSecondary}>
                {p.clinicName} ·{' '}
                {t('medicineCount', { count: p.medicines.length })}
              </AppText>
              <Button
                title={t('viewPrescription')}
                onPress={() =>
                  navigation.navigate('PrescriptionDetails', {
                    prescriptionId: p.id,
                  })
                }
              />
            </Card>
          ))
        ) : (
          <Card>
            <AppText>{t('noPrescriptions')}</AppText>
          </Card>
        )}
      </ScrollView>
    </Screen>
  );
}
