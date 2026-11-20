import React from 'react';
import { View, Pressable } from 'react-native';
import { Screen, Card, AppText } from '../components/ui';
import { useTheme } from '../theme/ThemeContext';
import i18n from '../i18n';
export default function SettingsScreen() {
  const { mode, setMode, colors } = useTheme();
  return (
    <Screen>
      <Card>
        <AppText bold size={18}>
          Appearance
        </AppText>
        {(['system', 'light', 'dark'] as const).map(x => (
          <Pressable key={x} onPress={() => setMode(x)} style={{ padding: 12 }}>
            <AppText color={mode === x ? colors.primary : colors.text}>
              {mode === x ? '● ' : '○ '}
              {x[0].toUpperCase() + x.slice(1)}
            </AppText>
          </Pressable>
        ))}
      </Card>
      <Card>
        <AppText bold size={18}>
          Language
        </AppText>
        {(['en', 'hi', 'te'] as const).map(x => (
          <Pressable
            key={x}
            onPress={() => i18n.changeLanguage(x)}
            style={{ padding: 12 }}
          >
            <AppText>
              {x === 'en' ? 'English' : x === 'hi' ? 'हिन्दी' : 'తెలుగు'}
              {i18n.language === x ? '  ✓' : ''}
            </AppText>
          </Pressable>
        ))}
      </Card>
    </Screen>
  );
}
