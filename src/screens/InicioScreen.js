import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { kpiData, topPlatos } from '../data/mockData';

export default function InicioScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const isLarge = width >= 768;
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const SECTIONS = [
    { key: 'Inventario', icon: 'cube-outline', color: colors.secondary, desc: `${kpiData.productosStockBajo} en stock bajo` },
    { key: 'Compras', icon: 'cart-outline', color: colors.warning, desc: `S/ ${kpiData.comprasHoy.toFixed(2)} hoy` },
    { key: 'Mesas', icon: 'restaurant-outline', color: colors.success, desc: `${kpiData.mesasOcupadas}/${kpiData.mesasTotal} ocupadas` },
    { key: 'Ventas', icon: 'cash-outline', color: colors.primary, desc: `S/ ${kpiData.ventasHoy.toFixed(2)} hoy` },
    { key: 'Recetas', icon: 'book-outline', color: '#9B59B6', desc: '6 platos registrados' },
    { key: 'Reportes', icon: 'bar-chart-outline', color: colors.info, desc: `S/ ${kpiData.ventasMes.toLocaleString()} este mes` },
  ];

  const kpis = [
    { label: 'Ventas Hoy', value: `S/ ${kpiData.ventasHoy.toFixed(2)}`, icon: 'trending-up', color: colors.success, trend: 12 },
    { label: 'Compras Hoy', value: `S/ ${kpiData.comprasHoy.toFixed(2)}`, icon: 'trending-down', color: colors.warning, trend: -4 },
    { label: 'Ingresos Mes', value: `S/ ${kpiData.ventasMes.toLocaleString()}`, icon: 'wallet', color: colors.primary, trend: 8 },
    { label: 'Utilidad Mes', value: `S/ ${kpiData.utilidadMes.toLocaleString()}`, icon: 'checkmark-circle', color: colors.info, trend: 5 },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.hero}>
        <View>
          <Text style={styles.greeting}>Buenos días 👋</Text>
          <Text style={styles.heroTitle}>Cevichería El Rincón</Text>
          <Text style={styles.heroSub}>Dashboard Administrativo</Text>
        </View>
        <View style={styles.heroBadge}>
          <Ionicons name="restaurant" size={28} color={colors.primary} />
        </View>
      </View>

      {/* KPI Row */}
      <Text style={styles.sectionLabel}>RESUMEN DEL DÍA</Text>
      <View style={[styles.kpiGrid, isLarge && styles.kpiGridLarge]}>
        {kpis.map((k, i) => (
          <View key={i} style={[styles.kpiCard, isLarge && styles.kpiCardLarge]}>
            <View style={[styles.kpiIcon, { backgroundColor: k.color + '22' }]}>
              <Ionicons name={k.icon} size={20} color={k.color} />
            </View>
            <Text style={styles.kpiLabel}>{k.label}</Text>
            <Text style={[styles.kpiValue, { color: k.color }]}>{k.value}</Text>
            <View style={styles.trendRow}>
              <Ionicons name={k.trend >= 0 ? 'trending-up' : 'trending-down'} size={12} color={k.trend >= 0 ? colors.success : colors.danger} />
              <Text style={[styles.trendText, { color: k.trend >= 0 ? colors.success : colors.danger }]}>
                {k.trend >= 0 ? '+' : ''}{k.trend}% vs ayer
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* Alerts */}
      <View style={styles.alertCard}>
        <View style={styles.alertIcon}>
          <Ionicons name="warning" size={18} color={colors.warning} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.alertTitle}>Stock Bajo</Text>
          <Text style={styles.alertBody}>{kpiData.productosStockBajo} insumos por debajo del mínimo: Camarones, Pulpo, Conchas, Culantro, Cebolla...</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Inventario')}>
          <Text style={styles.alertLink}>Ver</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.alertCard}>
        <View style={[styles.alertIcon, { backgroundColor: colors.successBg }]}>
          <Ionicons name="restaurant" size={18} color={colors.success} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.alertTitle}>Mesas activas</Text>
          <Text style={styles.alertBody}>{kpiData.mesasOcupadas} mesas ocupadas · Ticket promedio S/ {kpiData.ticketPromedio}</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Mesas')}>
          <Text style={styles.alertLink}>Ver</Text>
        </TouchableOpacity>
      </View>

      {/* Navigation Cards */}
      <Text style={styles.sectionLabel}>MÓDULOS DE GESTIÓN</Text>
      <View style={[styles.secGrid, isLarge && styles.secGridLarge]}>
        {SECTIONS.map((s) => (
          <TouchableOpacity key={s.key} style={styles.secCard} onPress={() => navigation.navigate(s.key)} activeOpacity={0.7}>
            <View style={[styles.secIcon, { backgroundColor: s.color + '22' }]}>
              <Ionicons name={s.icon} size={24} color={s.color} />
            </View>
            <Text style={styles.secTitle}>{s.key}</Text>
            <Text style={styles.secDesc}>{s.desc}</Text>
            <Ionicons name="chevron-forward" size={14} color={colors.textMuted} style={{ marginTop: 4 }} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Top platos */}
      <Text style={styles.sectionLabel}>PLATOS MÁS VENDIDOS · ESTE MES</Text>
      <View style={styles.card}>
        {topPlatos.map((p, i) => (
          <View key={i} style={[styles.platoRow, i < topPlatos.length - 1 && styles.platoRowBorder]}>
            <View style={[styles.rankBadge, { backgroundColor: i === 0 ? colors.primary : colors.surfaceAlt }]}>
              <Text style={[styles.rankNum, { color: i === 0 ? colors.white : colors.textSecondary }]}>{i + 1}</Text>
            </View>
            <Text style={styles.platoNombre}>{p.nombre}</Text>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.platoVendidos}>{p.vendidos} uds</Text>
              <Text style={styles.platoIngresos}>S/ {p.ingresos.toLocaleString()}</Text>
            </View>
          </View>
        ))}
      </View>
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

const getStyles = (colors) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 16, paddingTop: 40 },
  hero: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  greeting: { fontSize: 14, color: colors.textSecondary, fontWeight: '500' },
  heroTitle: { fontSize: 24, fontWeight: '800', color: colors.textPrimary, marginTop: 2 },
  heroSub: { fontSize: 13, color: colors.primary, marginTop: 3, fontWeight: '600' },
  heroBadge: { width: 56, height: 56, backgroundColor: colors.primary + '22', borderRadius: 18, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.primary + '44' },
  sectionLabel: { fontSize: 11, fontWeight: '700', color: colors.textMuted, letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 10, marginTop: 4 },
  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  kpiGridLarge: { flexWrap: 'nowrap' },
  kpiCard: { flex: 1, minWidth: '45%', backgroundColor: colors.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.cardBorder, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  kpiCardLarge: { minWidth: 0 },
  kpiIcon: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  kpiLabel: { fontSize: 11, color: colors.textMuted, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.6 },
  kpiValue: { fontSize: 20, fontWeight: '800', marginTop: 3 },
  trendRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 4 },
  trendText: { fontSize: 11, fontWeight: '600' },
  alertCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.card, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: colors.border, marginBottom: 10, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  alertIcon: { width: 38, height: 38, backgroundColor: colors.warningBg, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  alertTitle: { fontSize: 13, fontWeight: '700', color: colors.textPrimary },
  alertBody: { fontSize: 12, color: colors.textSecondary, marginTop: 2, lineHeight: 16 },
  alertLink: { fontSize: 13, color: colors.primary, fontWeight: '700' },
  secGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  secGridLarge: { flexWrap: 'nowrap' },
  secCard: { flex: 1, minWidth: '30%', backgroundColor: colors.card, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.cardBorder, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  secIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  secTitle: { fontSize: 13, fontWeight: '700', color: colors.textPrimary },
  secDesc: { fontSize: 11, color: colors.textMuted, marginTop: 2 },
  card: { backgroundColor: colors.card, borderRadius: 16, padding: 4, borderWidth: 1, borderColor: colors.cardBorder, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  platoRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 12, paddingVertical: 12 },
  platoRowBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  rankBadge: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  rankNum: { fontSize: 13, fontWeight: '800' },
  platoNombre: { flex: 1, fontSize: 14, fontWeight: '600', color: colors.textPrimary },
  platoVendidos: { fontSize: 13, fontWeight: '700', color: colors.textSecondary },
  platoIngresos: { fontSize: 12, color: colors.primary, fontWeight: '600' },
});
