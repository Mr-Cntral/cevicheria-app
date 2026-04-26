import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

export default function ScreenHeader({ title, subtitle, icon, rightAction, onRight }) {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  return (
    <View style={styles.header}>
      <View style={[styles.iconWrap, { backgroundColor: colors.primary + '22' }]}>
        <Ionicons name={icon} size={20} color={colors.primary} />
      </View>
      <View style={styles.textWrap}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {rightAction && (
        <TouchableOpacity style={styles.rightBtn} onPress={onRight}>
          <Ionicons name={rightAction} size={22} color={colors.textSecondary} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const getStyles = (colors) => StyleSheet.create({
  header: {
    backgroundColor: colors.surface,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textWrap: { flex: 1 },
  title: { fontSize: 18, fontWeight: '800', color: colors.textPrimary },
  subtitle: { fontSize: 11, color: colors.textMuted, marginTop: 1 },
  rightBtn: { padding: 4 },
});
