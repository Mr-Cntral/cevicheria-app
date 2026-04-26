import React from 'react';
import { View, Text, StyleSheet, ScrollView, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { kpiData, reporteMensual, topPlatos } from '../data/mockData';
import ScreenHeader from '../components/ScreenHeader';

function SimpleBarChart({ data, color, colors }) {
  const chartStyles = StyleSheet.create({
    container: { flexDirection: 'row', alignItems: 'flex-end', height: 90, gap: 3 },
    barWrap: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
    bar: { width: '80%', borderRadius: 4, minHeight: 4 },
  });

  const max = Math.max(...data);
  return (
    <View style={chartStyles.container}>
      {data.map((v, i) => (
        <View key={i} style={chartStyles.barWrap}>
          <View style={[chartStyles.bar, { height: (v / max) * 80, backgroundColor: color }]} />
        </View>
      ))}
    </View>
  );
}

export default function ReportesScreen() {
  const { width } = useWindowDimensions();
  const isLarge = width >= 768;
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const kpis = [
    { label: 'Ingresos Mes', value: `S/ ${kpiData.ventasMes.toLocaleString()}`, icon: 'trending-up', color: colors.success },
    { label: 'Egresos Mes', value: `S/ ${kpiData.comprasMes.toLocaleString()}`, icon: 'trending-down', color: colors.danger },
    { label: 'Utilidad Est.', value: `S/ ${kpiData.utilidadMes.toLocaleString()}`, icon: 'wallet', color: colors.primary },
    { label: 'Ticket Prom.', value: `S/ ${kpiData.ticketPromedio}`, icon: 'receipt', color: colors.warning },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <ScreenHeader title="Reportes Contables" subtitle="Panel de control contable · Abril 2026" icon="bar-chart-outline" />

      {/* KPIs */}
      <Text style={styles.secLabel}>RESUMEN DEL MES</Text>
      <View style={[styles.kpiGrid, isLarge && { flexWrap: 'nowrap' }]}>
        {kpis.map((k, i) => (
          <View key={i} style={styles.kpiCard}>
            <View style={[styles.kpiIcon, { backgroundColor: k.color + '22' }]}>
              <Ionicons name={k.icon} size={20} color={k.color} />
            </View>
            <Text style={styles.kpiLbl}>{k.label}</Text>
            <Text style={[styles.kpiVal, { color: k.color }]}>{k.value}</Text>
          </View>
        ))}
      </View>

      {/* Ingresos chart */}
      <Text style={styles.secLabel}>INGRESOS DIARIOS (últimos 14 días)</Text>
      <View style={styles.chartCard}>
        <SimpleBarChart data={reporteMensual.ingresosDiarios} color={colors.success} colors={colors} />
        <View style={styles.chartLegendRow}>
          <Text style={styles.chartLegend}>↑ Max: S/ {Math.max(...reporteMensual.ingresosDiarios).toLocaleString()}</Text>
          <Text style={styles.chartLegend}>Prom: S/ {Math.round(reporteMensual.ingresosDiarios.reduce((a, b) => a + b, 0) / reporteMensual.ingresosDiarios.length).toLocaleString()}</Text>
        </View>
      </View>

      {/* Egresos chart */}
      <Text style={styles.secLabel}>EGRESOS DIARIOS (últimos 14 días)</Text>
      <View style={styles.chartCard}>
        <SimpleBarChart data={reporteMensual.egresosDiarios} color={colors.danger} colors={colors} />
        <View style={styles.chartLegendRow}>
          <Text style={styles.chartLegend}>↑ Max: S/ {Math.max(...reporteMensual.egresosDiarios).toLocaleString()}</Text>
          <Text style={styles.chartLegend}>Prom: S/ {Math.round(reporteMensual.egresosDiarios.reduce((a, b) => a + b, 0) / reporteMensual.egresosDiarios.length).toLocaleString()}</Text>
        </View>
      </View>

      {/* Payment methods */}
      <Text style={styles.secLabel}>VENTAS POR MÉTODO DE PAGO</Text>
      <View style={styles.card}>
        {reporteMensual.ventasPorMetodo.map((m, i) => (
          <View key={i} style={[styles.metodoRow, i > 0 && { borderTopWidth: 1, borderTopColor: colors.border }]}>
            <Text style={styles.metodoNombre}>{m.metodo}</Text>
            <View style={styles.metodoBg}>
              <View style={[styles.metodoFill, { width: `${m.porcentaje}%`, backgroundColor: [colors.success, colors.info, '#8E44AD'][i] }]} />
            </View>
            <Text style={styles.metodoPct}>{m.porcentaje}%</Text>
            <Text style={styles.metodoMonto}>S/ {m.monto.toLocaleString()}</Text>
          </View>
        ))}
      </View>

      {/* Top platos */}
      <Text style={styles.secLabel}>PLATOS MÁS VENDIDOS</Text>
      <View style={styles.card}>
        <View style={styles.tableHead}>
          <Text style={[styles.thText, { flex: 1 }]}>PLATO</Text>
          <Text style={[styles.thText, { width: 60, textAlign: 'center' }]}>UDS.</Text>
          <Text style={[styles.thText, { width: 80, textAlign: 'right' }]}>INGRESOS</Text>
        </View>
        {topPlatos.map((p, i) => (
          <View key={i} style={[styles.tableRow, i > 0 && { borderTopWidth: 1, borderTopColor: colors.border }]}>
            <View style={styles.rankBadge}>
              <Text style={[styles.rankNum, i === 0 && { color: colors.primary }]}>#{i + 1}</Text>
            </View>
            <Text style={[styles.tdText, { flex: 1 }]}>{p.nombre}</Text>
            <Text style={[styles.tdText, { width: 60, textAlign: 'center', color: colors.textSecondary }]}>{p.vendidos}</Text>
            <Text style={[styles.tdText, { width: 80, textAlign: 'right', color: colors.success, fontWeight: '700' }]}>S/ {p.ingresos.toLocaleString()}</Text>
          </View>
        ))}
      </View>

      {/* Insumos más consumidos */}
      <Text style={styles.secLabel}>INSUMOS MÁS CONSUMIDOS</Text>
      <View style={styles.card}>
        {reporteMensual.insumosConsumidos.map((ins, i) => (
          <View key={i} style={[styles.insumoRow, i > 0 && { borderTopWidth: 1, borderTopColor: colors.border }]}>
            <Ionicons name="leaf-outline" size={16} color={colors.secondary} />
            <Text style={styles.insumoNombre}>{ins.nombre}</Text>
            <Text style={styles.insumoCant}>{ins.cantidad}</Text>
            <Text style={styles.insumoCosto}>S/ {ins.costo.toFixed(2)}</Text>
          </View>
        ))}
      </View>

      {/* Valorización inventario */}
      <Text style={styles.secLabel}>CONTROL CONTABLE</Text>
      <View style={[styles.contableGrid, isLarge && { flexWrap: 'nowrap' }]}>
        {[
          { label: 'Valor inventario', val: 'S/ 2,840', color: colors.info, icon: 'cube' },
          { label: 'Costo de ventas', val: 'S/ 6,340', color: colors.danger, icon: 'trending-down' },
          { label: 'Margen bruto est.', val: '34.1%', color: colors.primary, icon: 'analytics' },
        ].map((c, i) => (
          <View key={i} style={[styles.contCard, { borderColor: c.color + '44' }]}>
            <Ionicons name={c.icon} size={22} color={c.color} />
            <Text style={[styles.contVal, { color: c.color }]}>{c.val}</Text>
            <Text style={styles.contLbl}>{c.label}</Text>
          </View>
        ))}
      </View>

      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

const getStyles = (colors) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingBottom: 24 },
  secLabel: { fontSize: 11, fontWeight: '700', color: colors.textMuted, letterSpacing: 1.2, textTransform: 'uppercase', paddingHorizontal: 16, marginTop: 16, marginBottom: 8 },
  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 16 },
  kpiCard: { flex: 1, minWidth: '45%', backgroundColor: colors.card, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: colors.cardBorder, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  kpiIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  kpiLbl: { fontSize: 11, color: colors.textMuted, fontWeight: '600', textTransform: 'uppercase' },
  kpiVal: { fontSize: 20, fontWeight: '800', marginTop: 3 },
  chartCard: { backgroundColor: colors.card, borderRadius: 16, padding: 16, marginHorizontal: 16, borderWidth: 1, borderColor: colors.cardBorder, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  chartLegendRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  chartLegend: { fontSize: 12, color: colors.textMuted, fontWeight: '600' },
  card: { backgroundColor: colors.card, borderRadius: 16, marginHorizontal: 16, borderWidth: 1, borderColor: colors.cardBorder, overflow: 'hidden', shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  metodoRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12 },
  metodoNombre: { fontSize: 13, color: colors.textPrimary, fontWeight: '600', width: 70 },
  metodoBg: { flex: 1, height: 6, backgroundColor: colors.border, borderRadius: 3, overflow: 'hidden' },
  metodoFill: { height: 6, borderRadius: 3 },
  metodoPct: { fontSize: 12, color: colors.textSecondary, width: 34, textAlign: 'right' },
  metodoMonto: { fontSize: 13, color: colors.textPrimary, fontWeight: '700', width: 76, textAlign: 'right' },
  tableHead: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border },
  thText: { fontSize: 10, color: colors.textMuted, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.6 },
  tableRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 11 },
  rankBadge: { width: 26 },
  rankNum: { fontSize: 12, fontWeight: '800', color: colors.textMuted },
  tdText: { fontSize: 13, color: colors.textPrimary, fontWeight: '500' },
  insumoRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12 },
  insumoNombre: { flex: 1, fontSize: 13, color: colors.textPrimary, fontWeight: '600' },
  insumoCant: { fontSize: 13, color: colors.textSecondary, width: 56, textAlign: 'right' },
  insumoCosto: { fontSize: 13, color: colors.danger, fontWeight: '700', width: 70, textAlign: 'right' },
  contableGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 16 },
  contCard: { flex: 1, minWidth: '30%', backgroundColor: colors.card, borderRadius: 14, padding: 14, alignItems: 'center', gap: 6, borderWidth: 1, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  contVal: { fontSize: 20, fontWeight: '800' },
  contLbl: { fontSize: 11, color: colors.textMuted, fontWeight: '600', textAlign: 'center' },
});
