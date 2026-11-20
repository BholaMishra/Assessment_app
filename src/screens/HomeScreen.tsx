import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  View,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AppText,
  AppIcon,
  Button,
  Card,
  DoctorPhoto,
  Field,
  Loader,
  SectionBackground,
  SectionTitle,
  Skeleton,
} from '../components/ui';
import { useTheme } from '../theme/ThemeContext';
import { configService, doctorService } from '../services';
import type {
  LayoutConfig,
  Doctor,
  PatientProfile,
  HomeSection,
} from '../types';
import { storage } from '../services/storage';
import { isSupportedSectionType } from '../utils/configValidation';
const width = Dimensions.get('window').width;
export default function HomeScreen({ navigation }: any) {
  const { t } = useTranslation();
  const { colors, dark, mode, setMode, applyConfigTheme } = useTheme();
  const [config, setConfig] = useState<LayoutConfig | null>(null);
  const [variant, setVariant] = useState<'normal' | 'diwali'>('normal');
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [profile, setProfile] = useState<PatientProfile | null>(null);
  const [query, setQuery] = useState('');
  const [scrollY] = useState(new Animated.Value(0));
  const [visible, setVisible] = useState<string[]>([]);
  const positions = useRef<Record<string, number>>({}).current;
  const height = Dimensions.get('window').height;
  const copyKey: Record<string, string> = {
    'Care that feels closer': 'heroTitle',
    'A brighter, healthier Diwali': 'festiveTitle',
    'What do you need today?': 'whatNeed',
    'Your care, simplified': 'quickActions',
    'Popular services': 'popularServices',
    'Doctors you can trust': 'trustedDoctors',
    'Your family’s health deserves a little extra care': 'familyHealth',
    "Your family's health deserves a little extra care": 'familyHealth',
    'Good health starts with small steps': 'homeGreeting',
    'Wishing your family a healthy and joyful Diwali': 'festivalGreeting',
    'Trusted doctors and thoughtful care, all in one place': 'heroSubtitle',
    'Celebrate with care, comfort and trusted doctors': 'diwaliSubtitle',
    'Festive health check-up from ₹799': 'festiveOffer',
    'Family wellness check': 'familyWellness',
    'Diabetes screening': 'diabetesScreening',
    Consult: 'consult',
    'Lab tests': 'labTests',
    Pharmacy: 'pharmacy',
    Vaccines: 'vaccines',
    'Heart care': 'heartCare',
    'Book visit': 'bookVisit',
    Prescriptions: 'prescriptions',
    Reminders: 'reminders',
    Family: 'family',
    'General consultation': 'generalConsultation',
    'Blood test package': 'bloodTestPackage',
    'Heart health check': 'heartHealthCheck',
    Vaccination: 'vaccination',
    Popular: 'popular',
    'At home': 'atHome',
    'Save 15%': 'save15',
  };
  const trContent = (value: string) => t(copyKey[value] || value);
  useEffect(() => {
    storage
      .get<PatientProfile | null>('patient-profile', null)
      .then(setProfile);
  }, []);
  useEffect(() => {
    let alive = true;
    configService
      .getHomeConfig(variant)
      .then(c => {
        if (alive) {
          setConfig(c);
          applyConfigTheme(c.theme);
        }
      })
      .catch(() => {});
    doctorService
      .list()
      .then(d => {
        if (alive) setDoctors(d);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [variant, applyConfigTheme]);
  const headerHeight = scrollY.interpolate({
    inputRange: [0, 90],
    outputRange: [94, 58],
    extrapolate: 'clamp',
  });
  const headerTitle = scrollY.interpolate({
    inputRange: [0, 90],
    outputRange: [23, 18],
    extrapolate: 'clamp',
  });
  const goTab = (screen: string) => {
    if (screen === 'home') return;
    if (screen === 'doctors') navigation.navigate('Doctors');
    else if (screen === 'reminders') navigation.navigate('Reminders');
    else navigation.navigate(screen[0].toUpperCase() + screen.slice(1));
  };
  const onScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    {
      useNativeDriver: false,
      listener: (event: any) => {
        const y = event.nativeEvent.contentOffset.y;
        const ids = Object.entries(positions)
          .filter(([, top]) => top < y + height * 0.85)
          .map(([id]) => id);
        setVisible(previous =>
          previous.length === ids.length &&
          previous.every(id => ids.includes(id))
            ? previous
            : ids,
        );
      },
    },
  );
  const renderSection = (section: HomeSection) => {
    const bg =
      dark && section.type !== 'hero_banner' && section.type !== 'offer_strip'
        ? { kind: 'color', value: colors.background }
        : section.background || { kind: 'color', value: colors.background };
    const content = () => {
      switch (section.type) {
        case 'hero_banner':
          return (
            <View
              style={{
                minHeight: 205,
                justifyContent: 'center',
                padding: 20,
                overflow: 'hidden',
              }}
            >
              <Animated.Image
                source={{ uri: config?.theme.festival.bannerImageUrl }}
                resizeMode="cover"
                style={{
                  position: 'absolute',
                  top: -12,
                  left: -12,
                  width: width + 24,
                  height: 230,
                  opacity: 0.18,
                  transform: [
                    {
                      translateY: scrollY.interpolate({
                        inputRange: [0, 300],
                        outputRange: [0, 55],
                        extrapolate: 'clamp',
                      }),
                    },
                  ],
                }}
              />
              <AppText color={colors.onPrimary} bold>
                {trContent(
                  config?.theme.festival.greeting ||
                    'Good health starts with small steps',
                )}
                , {profile?.fullName || ''}
              </AppText>
              <AppText
                color={colors.onPrimary}
                size={27}
                bold
                style={{ marginTop: 8 }}
              >
                {trContent(section.title)}
              </AppText>
              <AppText
                color={colors.onPrimary}
                style={{ marginTop: 8, marginBottom: 14 }}
              >
                {section.subtitle ? trContent(section.subtitle) : null}
              </AppText>
              <Button
                title={t('book')}
                secondary
                onPress={() => navigation.navigate('Doctors')}
              />
            </View>
          );
        case 'category_chips':
          return (
            <View style={{ paddingVertical: 14 }}>
              <SectionTitle title={trContent(section.title)} />
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {(section.items as any[]).map(item => (
                  <Pressable
                    key={item.id}
                    onPress={() =>
                      navigation.navigate('Doctors', {
                        specialty: item.specialty,
                      })
                    }
                    style={{
                      backgroundColor: colors.secondary,
                      padding: 14,
                      borderRadius: 18,
                      marginRight: 9,
                      alignItems: 'center',
                      minWidth: 88,
                    }}
                  >
                    <AppIcon name={item.icon} color={colors.primary} />
                    <AppText bold size={12} style={{ marginTop: 6 }}>
                      {trContent(item.label)}
                    </AppText>
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          );
        case 'quick_actions':
          return (
            <View style={{ paddingVertical: 14 }}>
              <SectionTitle title={trContent(section.title)} />
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
                {(section.items as any[]).map(item => (
                  <Pressable
                    key={item.id}
                    onPress={() => goTab(item.screen)}
                    style={{
                      width: '22.5%',
                      minHeight: 90,
                      backgroundColor: colors.surface,
                      borderRadius: 16,
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 8,
                    }}
                  >
                    <AppIcon
                      name={item.icon}
                      color={colors.primary}
                      size={25}
                    />
                    <AppText
                      size={11}
                      bold
                      style={{ marginTop: 8, textAlign: 'center' }}
                    >
                      {trContent(item.label)}
                    </AppText>
                  </Pressable>
                ))}
              </View>
            </View>
          );
        case 'service_grid':
          return (
            <View style={{ paddingVertical: 14 }}>
              <SectionTitle title={trContent(section.title)} />
              <View
                style={{
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                }}
              >
                {(section.items as any[]).map(item => (
                  <Pressable
                    key={item.id}
                    onPress={() =>
                      navigation.navigate('Booking', {
                        doctorId: `service-${item.id}`,
                        serviceName: item.name,
                        feeInr: item.priceInr,
                      })
                    }
                    style={{
                      width: '48%',
                      backgroundColor: colors.surface,
                      borderRadius: 16,
                      overflow: 'hidden',
                      marginBottom: 12,
                    }}
                  >
                    <Image
                      source={{ uri: item.imageUrl }}
                      style={{
                        width: '100%',
                        height: 104,
                        backgroundColor: colors.secondary,
                      }}
                    />
                    <View style={{ padding: 10 }}>
                      {item.badge ? (
                        <AppText color={colors.primary} size={11} bold>
                          {item.badge}
                        </AppText>
                      ) : null}
                      <AppText bold>{trContent(item.name)}</AppText>
                      <AppText color={colors.textSecondary}>
                        ₹{item.priceInr}
                      </AppText>
                    </View>
                  </Pressable>
                ))}
              </View>
            </View>
          );
        case 'doctor_carousel':
          return (
            <View style={{ paddingVertical: 14 }}>
              <SectionTitle
                title={trContent(section.title)}
                action={t('seeAll')}
                onAction={() => navigation.navigate('Doctors')}
              />
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {doctors.length === 0 ? (
                  <AppText color={colors.textSecondary}>
                    {t('noDoctors')}
                  </AppText>
                ) : (
                  doctors.map(d => (
                    <Pressable
                      key={d.id}
                      onPress={() =>
                        navigation.navigate('DoctorDetails', { doctorId: d.id })
                      }
                      style={{
                        width: width * 0.72,
                        backgroundColor: colors.surface,
                        borderRadius: 18,
                        padding: 14,
                        marginRight: 12,
                      }}
                    >
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: 12,
                        }}
                      >
                        <DoctorPhoto uri={d.photoUrl} size={64} />
                        <View style={{ flex: 1 }}>
                          <AppText bold>{d.name}</AppText>
                          <AppText color={colors.textSecondary}>
                            {d.specialty}
                          </AppText>
                          <AppText color={colors.accent}>
                            ★ {d.rating} · ₹{d.feeInr}
                          </AppText>
                        </View>
                      </View>
                      <AppText
                        color={colors.textSecondary}
                        style={{ marginTop: 10 }}
                      >
                        {t('nextAvailable')}: {t('today')}, 10:30 AM
                      </AppText>
                    </Pressable>
                  ))
                )}
              </ScrollView>
            </View>
          );
        case 'offer_strip':
          return (
            <View style={{ padding: 16 }}>
              <AppText bold size={17} color={colors.onAccent}>
                {trContent(section.title)}
              </AppText>
              <AppText color={colors.onAccent}>
                {section.subtitle ? trContent(section.subtitle) : null}
              </AppText>
            </View>
          );
        default:
          return null;
      }
    };
    if (!isSupportedSectionType(section.type)) return null;
    return (
      <Animated.View
        key={section.id}
        onLayout={e => {
          positions[section.id] = e.nativeEvent.layout.y;
          if (positions[section.id] < height * 0.85)
            setVisible(v => (v.includes(section.id) ? v : [...v, section.id]));
        }}
        style={{
          opacity: visible.includes(section.id) ? 1 : 0.15,
          transform: [{ translateY: visible.includes(section.id) ? 0 : 18 }],
        }}
      >
        <SectionBackground kind={bg.kind} value={bg.value}>
          {content()}
        </SectionBackground>
      </Animated.View>
    );
  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <Animated.View
        style={{
          height: headerHeight,
          paddingHorizontal: 16,
          backgroundColor: colors.surface,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 2,
        }}
      >
        <Animated.Text
          style={{
            fontSize: headerTitle,
            fontWeight: '800',
            color: colors.primary,
          }}
        >
          Tapza Care
        </Animated.Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 18 }}>
          <Pressable
            onPress={() => setMode(dark ? 'light' : 'dark')}
            accessibilityLabel="Toggle theme"
          >
            <AppIcon name={dark ? 'sun' : 'moon'} color={colors.primary} />
          </Pressable>
          <Pressable
            onPress={() => navigation.navigate('Profile')}
            accessibilityLabel={t('profile')}
          >
            <AppIcon name="user-round" color={colors.primary} />
          </Pressable>
        </View>
      </Animated.View>
      <View style={{ paddingHorizontal: 10, paddingTop: 6 }}>
        <Field
          value={query}
          onChangeText={setQuery}
          placeholder={t('search')}
        />
        {query.length > 0 ? (
          <Pressable onPress={() => navigation.navigate('Doctors', { query })}>
            <AppText color={colors.primary} bold>
              {' '}
              {t('search')} “{query}”
            </AppText>
          </Pressable>
        ) : null}
        <View
          style={{
            flexDirection: 'row',
            gap: 10,
            marginVertical: 10,
          }}
        >
          <Button
            title={t('normal')}
            secondary
            onPress={() => setVariant('normal')}
          />
          <Button
            title={t('festival')}
            secondary
            onPress={() => setVariant('diwali')}
          />
        </View>
      </View>
      {!config ? (
        <View style={{ padding: 16 }}>
          <Skeleton height={190} />
          <Skeleton height={90} />
          <Skeleton height={150} />
        </View>
      ) : (
        <Animated.ScrollView
          showsVerticalScrollIndicator={false}
          onScroll={onScroll}
          scrollEventThrottle={16}
          contentContainerStyle={{ paddingBottom: 92 }}
        >
          {config.sections.map(renderSection)}
        </Animated.ScrollView>
      )}
      <View
        style={{
          height: 68,
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.secondary,
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
        }}
      >
        {config?.tabs.map(tab => (
          <Pressable
            key={tab.id}
            onPress={() => goTab(tab.screen)}
            style={{ alignItems: 'center', gap: 3 }}
          >
            <AppIcon
              name={tab.icon}
              size={21}
              color={
                tab.screen === 'home' ? colors.primary : colors.textSecondary
              }
            />
            <AppText
              size={11}
              color={
                tab.screen === 'home' ? colors.primary : colors.textSecondary
              }
            >
              {t(tab.screen)}
            </AppText>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}
