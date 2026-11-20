import React, { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Screen, Card, AppText, Loader } from '../components/ui';
import { bookingService } from '../services';
import type { Booking } from '../types';
import { useTheme } from '../theme/ThemeContext';
export default function BookingsScreen() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [items, setItems] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useFocusEffect(
    useCallback(() => {
      let alive = true;
      setLoading(true);
      bookingService
        .list()
        .then(x => {
          if (alive) setItems(x);
        })
        .catch(e => setError(e.message))
        .finally(() => {
          if (alive) setLoading(false);
        });
      return () => {
        alive = false;
      };
    }, []),
  );
  if (loading)
    return (
      <Screen>
        <Loader />
      </Screen>
    );
  return (
    <Screen style={{ padding: 16 }}>
      <ScrollView>
        {error ? (
          <Card>
            <AppText>{error}</AppText>
          </Card>
        ) : null}
        {items.length ? (
          items.map(b => (
            <Card key={b.id}>
              <AppText bold size={18}>
                {b.doctorName}
              </AppText>
              <AppText>
                {b.date} ·{' '}
                {new Date(b.startsAt).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </AppText>
              <AppText color={colors.primary}>{t(b.status)}</AppText>
            </Card>
          ))
        ) : (
          <Card>
            <AppText bold>{t('noBookings')}</AppText>
            <AppText color={colors.textSecondary}>
              Your confirmed appointments will appear here.
            </AppText>
          </Card>
        )}
      </ScrollView>
    </Screen>
  );
}
