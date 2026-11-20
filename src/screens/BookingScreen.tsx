import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  Modal,
  PanResponder,
  Pressable,
  ScrollView,
  View,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { Screen, Card, AppText, Button, Loader } from '../components/ui';
import { doctorService, bookingService } from '../services';
import type { Booking, Doctor, Slot } from '../types';
import { storage } from '../services/storage';
import { useTheme } from '../theme/ThemeContext';
import SuccessAnimation from '../components/SuccessAnimation';
export default function BookingScreen({ route, navigation }: any) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [slots, setSlots] = useState<Slot[]>([]);
  const [selected, setSelected] = useState<Slot | null>(null);
  const [loading, setLoading] = useState(false);
  const [slotError, setSlotError] = useState('');
  const [retryKey, setRetryKey] = useState(0);
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const [sheet, setSheet] = useState(false);
  const translateY = useRef(new Animated.Value(500)).current;
  const bookingDoctorId =
    route.params.doctorId || `service-${route.params.serviceId}`;
  useEffect(() => {
    if (route.params.serviceName) {
      setDoctor({
        id: bookingDoctorId,
        name: `Tapza Clinic · ${route.params.serviceName}`,
        specialty: route.params.serviceName,
        photoUrl: '',
        feeInr: route.params.feeInr || 0,
        languages: ['English', 'Hindi', 'Telugu'],
        experience: 'Clinic service',
        rating: 5,
        about: route.params.serviceName,
      });
      return;
    }
    doctorService
      .list()
      .then(ds => setDoctor(ds.find(d => d.id === bookingDoctorId) || null));
  }, [bookingDoctorId, route.params.serviceName, route.params.feeInr]);
  useEffect(() => {
    setLoading(true);
    setSlotError('');
    setSelected(null);
    doctorService
      .slots(bookingDoctorId, date)
      .then(setSlots)
      .catch(e => {
        setSlots([]);
        setSlotError((e as Error).message);
      })
      .finally(() => setLoading(false));
  }, [date, bookingDoctorId, retryKey]);
  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d.toISOString().slice(0, 10);
  });
  const openSheet = () => {
    setSheet(true);
    translateY.setValue(500);
    Animated.spring(translateY, { toValue: 0, useNativeDriver: true }).start();
  };
  const closeSheet = () =>
    Animated.timing(translateY, {
      toValue: 500,
      duration: 180,
      useNativeDriver: true,
    }).start(() => setSheet(false));
  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => g.dy > 8,
      onPanResponderMove: (_, g) => {
        if (g.dy > 0) translateY.setValue(g.dy);
      },
      onPanResponderRelease: (_, g) => {
        if (g.dy > 100) closeSheet();
        else
          Animated.spring(translateY, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
      },
    }),
  ).current;
  const confirm = async () => {
    if (!doctor || !selected) return;
    setBusy(true);
    const optimistic: Booking = {
      id: `pending-${Date.now()}`,
      doctorId: doctor.id,
      doctorName: doctor.name,
      date,
      slotId: selected.id,
      startsAt: selected.startsAt,
      endsAt: selected.endsAt,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    await closeSheet();
    try {
      const existing = await bookingService.list();
      await storage.set('bookings', [optimistic, ...existing]);
      await bookingService.create(doctor, selected);
      const reconciled = await bookingService.list();
      await storage.set(
        'bookings',
        reconciled.filter(b => b.id !== optimistic.id),
      );
      setSuccess(true);
    } catch (e) {
      const current = await bookingService.list();
      await storage.set(
        'bookings',
        current.filter(b => !b.id.startsWith('pending-')),
      );
      Alert.alert(t('bookingFailed'), (e as Error).message);
    } finally {
      setBusy(false);
    }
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
          <AppText bold size={20}>
            {doctor.name}
          </AppText>
          <AppText>
            {doctor.specialty} · ₹{doctor.feeInr}
          </AppText>
        </Card>
        <AppText bold size={18}>
          {t('chooseDate')}
        </AppText>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginVertical: 12 }}
        >
          {dates.map(d => (
            <Pressable
              key={d}
              onPress={() => setDate(d)}
              style={{
                padding: 12,
                marginRight: 8,
                borderRadius: 14,
                backgroundColor: date === d ? colors.primary : colors.surface,
                borderWidth: 1,
                borderColor: colors.secondary,
              }}
            >
              <AppText
                color={date === d ? colors.onPrimary : colors.textPrimary}
              >
                {d.slice(5)}
              </AppText>
            </Pressable>
          ))}
        </ScrollView>
        <AppText bold size={18}>
          {t('chooseSlot')}
        </AppText>
        {loading ? (
          <Loader />
        ) : slotError ? (
          <Card>
            <AppText>{slotError}</AppText>
            <Button
              title={t('retry')}
              secondary
              onPress={() => setRetryKey(value => value + 1)}
            />
          </Card>
        ) : (
          <Card>
            <AppText>
              {slots.filter(s => s.available).length
                ? `${slots.filter(s => s.available).length} available slots`
                : t('noSlots')}
            </AppText>
            <Button
              title={
                selected
                  ? new Date(selected.startsAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                  : t('chooseTime')
              }
              secondary
              onPress={openSheet}
              disabled={!slots.some(s => s.available)}
            />
          </Card>
        )}
        <Button
          title={busy ? 'Confirming…' : t('confirm')}
          onPress={confirm}
          disabled={!selected || busy}
        />
      </ScrollView>
      <Modal
        visible={sheet}
        transparent
        animationType="none"
        onRequestClose={closeSheet}
      >
        <Pressable
          onPress={closeSheet}
          style={{
            flex: 1,
            backgroundColor: colors.overlay,
            justifyContent: 'flex-end',
          }}
        >
          <Animated.View
            {...pan.panHandlers}
            style={{
              backgroundColor: colors.surface,
              borderTopLeftRadius: 26,
              borderTopRightRadius: 26,
              padding: 22,
              transform: [{ translateY }],
            }}
          >
            <View
              style={{
                width: 42,
                height: 5,
                borderRadius: 4,
                backgroundColor: colors.textSecondary,
                alignSelf: 'center',
                marginBottom: 18,
              }}
            />
            <AppText bold size={20}>
              {t('chooseSlot')}
            </AppText>
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                gap: 10,
                marginVertical: 18,
              }}
            >
              {slots.map(s => (
                <Pressable
                  key={s.id}
                  disabled={!s.available}
                  onPress={() => {
                    setSelected(s);
                    closeSheet();
                  }}
                  style={{
                    padding: 14,
                    opacity: s.available ? 1 : 0.4,
                    borderWidth: selected?.id === s.id ? 1 : 0,
                    borderColor: colors.primary,
                    borderRadius: 12,
                    backgroundColor:
                      selected?.id === s.id ? colors.primary : colors.secondary,
                  }}
                >
                  <AppText
                    color={
                      selected?.id === s.id
                        ? colors.onPrimary
                        : colors.textPrimary
                    }
                  >
                    {new Date(s.startsAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </AppText>
                </Pressable>
              ))}
            </View>
            <Button title={t('done')} onPress={closeSheet} />
          </Animated.View>
        </Pressable>
      </Modal>
      <SuccessAnimation
        visible={success}
        title={t('success')}
        onDone={() => {
          setSuccess(false);
          navigation.navigate('Bookings');
        }}
      />
    </Screen>
  );
}
