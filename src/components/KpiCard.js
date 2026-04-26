import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

export default function KpiCard({ title, value, subtitle, icon, color, bgColor, trend }) {
  const cardColor = color || colors.primary;
  const cardBg = bgColor || colors.card;
  return (
    <View style={[styles.card, { backgroundColor: cardBg }]}>
      <View style={[styles.iconWrap, { backgroundColor: cardColor + '22' }]}>
        <Ionicons name={icon} size={22} color={cardColor} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={[styles.value, { color: cardColor }]}>{value}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      {trend != null && (
        <View style={styles.trendRow}>
          <Ionicons
            name={trend >= 0 ? 'trending-up' : 'trending-down'}
            size={13}
            color={trend >= 0 ? colors.success : colors.danger}
          />
          <Text style={[styles.trendText, { color: trend >= 0 ? colors.success : colors.danger }]}>
            {trend >= 0 ? '+' : ''}{trend}%
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    minWidth: 140,
    flex: 1,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  title: { fontSize: 11, color: colors.textMuted, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.8 },
  value: { fontSize: 22, fontWeight: '800', marginTop: 4, marginBottom: 2 },
  subtitle: { fontSize: 12, color: colors.textSecondary },
  trendRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 4 },
  trendText: { fontSize: 12, fontWeight: '600' },
});
