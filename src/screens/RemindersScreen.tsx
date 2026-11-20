import React, { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Screen, Card, AppText, Button, Loader } from '../components/ui';
import { reminderService } from '../services/reminderService';
import type { Reminder } from '../types';
import { useTheme } from '../theme/ThemeContext';
export default function RemindersScreen() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [items, setItems] = useState<Reminder[]>([]);
  const [loading, setLoading] = useState(true);
  const load = () => {
    setLoading(true);
    reminderService
      .list()
      .then(setItems)
      .finally(() => setLoading(false));
  };
  useFocusEffect(
    useCallback(() => {
      load();
    }, []),
  );
  const remove = async (item: Reminder) => {
    await reminderService.cancel(item);
    load();
  };
  if (loading)
    return (
      <Screen>
        <Loader />
      </Screen>
    );
  return (
    <Screen style={{ padding: 16 }}>
      <ScrollView>
        {items.length ? (
          items.map(r => (
            <Card key={r.id}>
              <AppText bold>{r.medicine}</AppText>
              <AppText>
                {r.dose} · {t(r.timing)} · {t('daily')} · {r.days} days
              </AppText>
              <Button
                title={t('disable')}
                secondary
                onPress={() => remove(r)}
              />
            </Card>
          ))
        ) : (
          <Card>
            <AppText bold>{t('reminders')}</AppText>
            <AppText>{t('notificationPermission')}</AppText>
            <AppText color={colors.textSecondary}>{t('reminderHelp')}</AppText>
          </Card>
        )}
      </ScrollView>
    </Screen>
  );
}
