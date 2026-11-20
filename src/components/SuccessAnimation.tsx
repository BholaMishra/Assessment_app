import React, { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { AppText } from './ui';
import { useTheme } from '../theme/ThemeContext';
export default function SuccessAnimation({ visible, title, onDone }: any) {
  const scale = useRef(new Animated.Value(0.3)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const { colors } = useTheme();
  useEffect(() => {
    if (visible) {
      scale.setValue(0.3);
      opacity.setValue(0);
      Animated.parallel([
        Animated.spring(scale, {
          toValue: 1,
          useNativeDriver: true,
          damping: 9,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
      const timer = setTimeout(() => onDone?.(), 1800);
      return () => clearTimeout(timer);
    }
  }, [visible]);
  if (!visible) return null;
  return (
    <View
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: colors.overlay,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99,
      }}
    >
      <Animated.View
        style={{
          opacity,
          transform: [{ scale }],
          backgroundColor: colors.surface,
          padding: 30,
          borderRadius: 28,
          alignItems: 'center',
          minWidth: 230,
        }}
      >
        <View
          style={{
            width: 76,
            height: 76,
            borderRadius: 40,
            backgroundColor: colors.secondary,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Check color={colors.primary} size={42} />
        </View>
        <AppText bold size={20} style={{ marginTop: 16 }}>
          {title || 'Success!'}
        </AppText>
      </Animated.View>
    </View>
  );
}
