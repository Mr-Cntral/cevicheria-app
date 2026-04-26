import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { compras, kpiData } from '../data/mockData';
import ScreenHeader from '../components/ScreenHeader';

export default function ComprasScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const resumen = [
    { label: 'Hoy', value: `S/ ${kpiData.comprasHoy.toFixed(2)}`, icon: 'today-outline', color: colors.warning },
    { label: 'Semana', value: `S/ ${kpiData.comprasSemana.toFixed(2)}`, icon: 'calendar-outline', color: colors.primary },
    { label: 'Mes', value: `S/ ${kpiData.comprasMes.toLocaleString()}`, icon: 'stats-chart-outline', color: colors.secondary },
  ];

  const renderCompra = ({ item }) => (
    <TouchableOpacity style={styles.compraCard} activeOpacity={0.7}>
      <View style={[styles.compraIconWrap, { backgroundColor: colors.warning + '22' }]}>
        <Ionicons name="cart" size={20} color={colors.warning} />
      </View>
      <View style={styles.compraInfo}>
        <Text style={styles.compraProveedor}>{item.proveedor}</Text>
        <Text style={styles.compraMeta}>{item.fecha} · {item.items} ítems</Text>
      </View>
      <View style={styles.compraRight}>
        <Text style={styles.compraTotal}>S/ {item.total.toFixed(2)}</Text>
        <View style={[styles.estadoBadge, { backgroundColor: colors.successBg }]}>
          <Text style={[styles.estadoText, { color: colors.success }]}>{item.estado}</Text>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <ScreenHeader title="Compras" subtitle="Gestión de abastecimiento" icon="cart-outline" />

      <FlatList
        data={compras}
        keyExtractor={i => String(i.id)}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <View style={styles.listHeader}>
            {/* Summary cards */}
            <View style={styles.resumenRow}>
              {resumen.map((r, i) => (
                <View key={i} style={[styles.resCard, { borderColor: r.color + '44' }]}>
                  <View style={[styles.resIcon, { backgroundColor: r.color + '22' }]}>
                    <Ionicons name={r.icon} size={18} color={r.color} />
                  </View>
                  <Text style={[styles.resVal, { color: r.color }]}>{r.value}</Text>
                  <Text style={styles.resLbl}>{r.label}</Text>
                </View>
              ))}
            </View>

            {/* Nueva compra button */}
            <TouchableOpacity style={styles.newBtn} activeOpacity={0.8}>
              <Ionicons name="add-circle" size={20} color={colors.white} />
              <Text style={styles.newBtnText}>Nueva Compra</Text>
            </TouchableOpacity>

            <Text style={styles.listTitle}>HISTORIAL DE COMPRAS</Text>
          </View>
        )}
        renderItem={renderCompra}
        contentContainerStyle={{ paddingBottom: 24 }}
        ItemSeparatorComponent={() => <View style={{ height: 8, marginHorizontal: 16 }} />}
      />
    </View>
  );
}

const getStyles = (colors) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  listHeader: { padding: 16 },
  resumenRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  resCard: { flex: 1, backgroundColor: colors.card, borderRadius: 14, padding: 14, alignItems: 'center', gap: 6, borderWidth: 1, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  resIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  resVal: { fontSize: 16, fontWeight: '800', color: colors.textPrimary },
  resLbl: { fontSize: 10, color: colors.textMuted, fontWeight: '700', textTransform: 'uppercase' },
  newBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: colors.primary, borderRadius: 14, paddingVertical: 14, marginBottom: 20 },
  newBtnText: { color: colors.white, fontSize: 15, fontWeight: '700' },
  listTitle: { fontSize: 11, fontWeight: '700', color: colors.textMuted, letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 4 },
  compraCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.card, borderRadius: 14, padding: 14, marginHorizontal: 16, borderWidth: 1, borderColor: colors.cardBorder, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  compraIconWrap: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  compraInfo: { flex: 1 },
  compraProveedor: { fontSize: 14, fontWeight: '700', color: colors.textPrimary },
  compraMeta: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  compraRight: { alignItems: 'flex-end', gap: 4 },
  compraTotal: { fontSize: 16, fontWeight: '800', color: colors.textPrimary },
  estadoBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  estadoText: { fontSize: 11, fontWeight: '700' },
});
