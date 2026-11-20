import React, { useEffect, useState } from 'react';
import { Alert, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Screen, Card, AppText, Button, Loader } from '../components/ui';
import { prescriptionService } from '../services';
import type { Medicine, Prescription } from '../types';
import { storage } from '../services/storage';
import { reminderService } from '../services/reminderService';
export default function PrescriptionDetailsScreen({ route }: any) {
  const { t } = useTranslation();
  const [item, setItem] = useState<Prescription | null>(null);
  const [done, setDone] = useState<string[]>([]);
  useEffect(() => {
    Promise.all([
      prescriptionService.list(),
      storage.get<string[]>('doses-taken', []),
    ])
      .then(([ps, ds]) => {
        setItem(ps.find(p => p.id === route.params.prescriptionId) || null);
        setDone(ds);
      })
      .catch(() => {});
  }, [route.params.prescriptionId]);
  if (!item)
    return (
      <Screen>
        <Loader />
      </Screen>
    );
  const mark = async (m: Medicine) => {
    const next = done.includes(m.id)
      ? done.filter(x => x !== m.id)
      : [...done, m.id];
    setDone(next);
    await storage.set('doses-taken', next);
  };
  const schedule = async (
    m: Medicine,
    timing: 'morning' | 'afternoon' | 'night',
  ) => {
    try {
      await reminderService.schedule(m, timing);
      Alert.alert(t('reminderSaved'));
    } catch (e) {
      Alert.alert('Notification unavailable', (e as Error).message);
    }
  };
  const labels = ['morning', 'afternoon', 'night'] as const;
  return (
    <Screen style={{ padding: 16 }}>
      <ScrollView>
        <Card>
          <AppText size={20} bold>
            {item.diagnosis}
          </AppText>
          <AppText>
            {item.doctorName} · {item.issuedAt}
          </AppText>
          <AppText>{item.clinicName}</AppText>
        </Card>
        {labels.map(period => (
          <React.Fragment key={period}>
            <AppText bold size={19} style={{ marginVertical: 8 }}>
              {t(period)}
            </AppText>
            {item.medicines
              .filter(m => m.timing.includes(period))
              .map(m => (
                <Card key={m.id}>
                  <AppText bold>{m.name}</AppText>
                  <AppText>
                    {m.dose} · {m.days} days
                  </AppText>
                  <Button
                    title={
                      done.includes(`${m.id}-${period}`)
                        ? 'Dose taken'
                        : t('markTaken')
                    }
                    secondary
                    onPress={() => mark({ ...m, id: `${m.id}-${period}` })}
                  />
                  <Button
                    title={t('setReminder')}
                    onPress={() => schedule(m, period)}
                  />
                </Card>
              ))}
          </React.Fragment>
        ))}
      </ScrollView>
    </Screen>
  );
}
