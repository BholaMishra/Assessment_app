import React from 'react';
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  TextInputProps,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Home,
  CalendarCheck,
  Pill,
  UserRound,
  Bell,
  HeartPulse,
  Stethoscope,
  TestTube,
  Syringe,
  CalendarPlus,
  FileText,
  Users,
  Sun,
  Moon,
  Search,
  ChevronRight,
  Star,
  MapPin,
  Clock,
  Check,
  X,
  ArrowLeft,
  Edit3,
  Languages,
} from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import { useTheme } from '../theme/ThemeContext';
import { radius, spacing } from '../theme/tokens';
import type { ViewStyle } from 'react-native';
const icons: Record<string, LucideIcon> = {
  home: Home,
  'calendar-check': CalendarCheck,
  pill: Pill,
  'user-round': UserRound,
  bell: Bell,
  'heart-pulse': HeartPulse,
  stethoscope: Stethoscope,
  'test-tube': TestTube,
  syringe: Syringe,
  'calendar-plus': CalendarPlus,
  'file-text': FileText,
  users: Users,
  sun: Sun,
  moon: Moon,
  search: Search,
  'chevron-right': ChevronRight,
  star: Star,
  'map-pin': MapPin,
  clock: Clock,
  check: Check,
  x: X,
  'arrow-left': ArrowLeft,
  edit: Edit3,
  languages: Languages,
};
export function AppIcon({
  name,
  size = 22,
  color,
}: {
  name: string;
  size?: number;
  color?: string;
}) {
  const Icon = icons[name] || HeartPulse;
  const { colors } = useTheme();
  return (
    <Icon size={size} color={color || colors.textPrimary} strokeWidth={2} />
  );
}
export function Screen({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  const { colors } = useTheme();
  return (
    <SafeAreaView
      style={[{ flex: 1, backgroundColor: colors.background }, style]}
      edges={['left', 'right', 'bottom']}
    >
      {children}
    </SafeAreaView>
  );
}
export function AppText({
  children,
  size = 15,
  bold = false,
  color,
  style,
  numberOfLines,
}: any) {
  const { colors } = useTheme();
  return (
    <Text
      allowFontScaling
      numberOfLines={numberOfLines}
      style={[
        {
          fontSize: size,
          fontWeight: bold ? '700' : '400',
          color: color || colors.textPrimary,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
export function Card({ children, style }: any) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.secondary },
        style,
      ]}
    >
      {children}
    </View>
  );
}
export function Button({
  title,
  onPress,
  secondary = false,
  disabled = false,
  icon,
}: any) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: secondary ? colors.secondary : colors.primary,
          opacity: disabled ? 0.5 : pressed ? 0.82 : 1,
        },
      ]}
    >
      {icon ? (
        <AppIcon
          name={icon}
          size={18}
          color={secondary ? colors.primary : colors.onPrimary}
        />
      ) : null}
      <Text
        allowFontScaling
        style={{
          color: secondary ? colors.primary : colors.onPrimary,
          fontWeight: '700',
        }}
      >
        {title}
      </Text>
    </Pressable>
  );
}

export function Field({
  value,
  onChangeText,
  placeholder,
  ...props
}: TextInputProps) {
  const { colors } = useTheme();

  return (
    <TextInput
      allowFontScaling
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={colors.textSecondary}
      {...props}
      style={[
        styles.field,
        {
          color: colors.textPrimary,
          borderColor: colors.secondary,
          backgroundColor: colors.surface,
          minHeight: props.multiline ? 90 : 48,
        },
        props.style,
      ]}
    />
  );
}

export function Loader() {
  const { colors } = useTheme();
  return (
    <View style={{ padding: 32, alignItems: 'center' }}>
      <ActivityIndicator color={colors.primary} size="large" />
    </View>
  );
}
export function SectionTitle({ title, action, onAction }: any) {
  const { colors } = useTheme();
  return (
    <View style={styles.sectionTitle}>
      <AppText size={19} bold>
        {title}
      </AppText>
      {action ? (
        <Pressable onPress={onAction} hitSlop={10}>
          <AppText color={colors.primary} bold>
            {action}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}
export function SectionBackground({ kind, value, children }: any) {
  const { colors } = useTheme();
  if (kind === 'gradient') {
    const gradient = (value || `${colors.primary}|${colors.secondary}`)
      .split('|')
      .filter(Boolean);
    if (gradient.length === 1) gradient.push(gradient[0]);
    return (
      <LinearGradient colors={gradient} style={styles.sectionBand}>
        {children}
      </LinearGradient>
    );
  }
  if (kind === 'image')
    return <ImageBackgroundBand uri={value}>{children}</ImageBackgroundBand>;
  return (
    <View
      style={[
        styles.sectionBand,
        { backgroundColor: value || colors.background },
      ]}
    >
      {children}
    </View>
  );
}
function ImageBackgroundBand({ uri, children }: any) {
  return (
    <ImageBackground
      source={{ uri }}
      resizeMode="cover"
      style={styles.sectionBand}
    >
      {children}
    </ImageBackground>
  );
}
export function DoctorPhoto({ uri, size = 68 }: any) {
  const { colors } = useTheme();
  return (
    <Image
      source={{ uri }}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: colors.secondary,
      }}
    />
  );
}
export function Skeleton({ height = 100 }: any) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        height,
        backgroundColor: colors.secondary,
        borderRadius: radius.md,
        marginBottom: 12,
        opacity: 0.7,
      }}
    />
  );
}
export const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    marginBottom: spacing.md,
  },
  button: {
    minHeight: 48,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  field: {
    borderWidth: 1,
    borderRadius: radius.md,
    padding: 14,
    marginVertical: 6,
    minHeight: 48,
  },
  sectionTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 8,
  },
  sectionBand: { padding: 16, marginBottom: 8 },
});
