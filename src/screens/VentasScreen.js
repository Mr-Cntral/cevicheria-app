import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { ventas, detalleVenta, kpiData } from '../data/mockData';
import ScreenHeader from '../components/ScreenHeader';

export default function VentasScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [selected, setSelected] = useState(null);

  const METODO_ICON = { Tarjeta: 'card', Efectivo: 'cash', Yape: 'phone-portrait' };
  const METODO_COLOR = { Tarjeta: colors.info, Efectivo: colors.success, Yape: '#8E44AD' };

  const totalDetalle = detalleVenta.reduce((s, i) => s + i.subtotal, 0);

  const renderVenta = ({ item }) => {
    const mColor = METODO_COLOR[item.metodo] || colors.primary;
    const mIcon = METODO_ICON[item.metodo] || 'cash';
    return (
      <TouchableOpacity style={styles.ventaCard} onPress={() => setSelected(item)} activeOpacity={0.75}>
        <View style={[styles.metodoIcon, { backgroundColor: mColor + '22' }]}>
          <Ionicons name={mIcon} size={20} color={mColor} />
        </View>
        <View style={styles.ventaInfo}>
          <Text style={styles.ventaMesa}>{item.mesa}</Text>
          <Text style={styles.ventaMeta}>{item.fecha} {item.hora} · {item.items} ítems</Text>
        </View>
        <View style={styles.ventaRight}>
          <Text style={styles.ventaTotal}>S/ {item.total.toFixed(2)}</Text>
          <View style={[styles.metodoBadge, { backgroundColor: mColor + '22' }]}>
            <Text style={[styles.metodoText, { color: mColor }]}>{item.metodo}</Text>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="Ventas" subtitle="Registro de transacciones" icon="cash-outline" />

      <FlatList
        data={ventas}
        keyExtractor={i => String(i.id)}
        renderItem={renderVenta}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <View style={styles.listHeader}>
            <View style={styles.kpiRow}>
              <View style={styles.kpiCard}>
                <Ionicons name="today-outline" size={18} color={colors.primary} />
                <Text style={[styles.kpiVal, { color: colors.primary }]}>S/ {kpiData.ventasHoy.toFixed(2)}</Text>
                <Text style={styles.kpiLbl}>Hoy</Text>
              </View>
              <View style={styles.kpiCard}>
                <Ionicons name="calendar-outline" size={18} color={colors.secondary} />
                <Text style={[styles.kpiVal, { color: colors.secondary }]}>S/ {kpiData.ventasSemana.toFixed(2)}</Text>
                <Text style={styles.kpiLbl}>Semana</Text>
              </View>
              <View style={styles.kpiCard}>
                <Ionicons name="receipt-outline" size={18} color={colors.warning} />
                <Text style={[styles.kpiVal, { color: colors.warning }]}>S/ {kpiData.ticketPromedio}</Text>
                <Text style={styles.kpiLbl}>Ticket Prom.</Text>
              </View>
            </View>
            <Text style={styles.listTitle}>VENTAS RECIENTES</Text>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 8, marginHorizontal: 16 }} />}
        contentContainerStyle={{ paddingBottom: 24 }}
      />

      {/* Detalle Modal */}
      <Modal visible={!!selected} animationType="slide" transparent onRequestClose={() => setSelected(null)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalTitle}>{selected?.mesa}</Text>
                <Text style={styles.modalSub}>{selected?.fecha} {selected?.hora} · {selected?.metodo}</Text>
              </View>
              <TouchableOpacity onPress={() => setSelected(null)}>
                <Ionicons name="close-circle" size={28} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
            <View style={styles.divider} />
            <Text style={styles.secLabel}>DETALLE DE VENTA</Text>
            {detalleVenta.map((d, i) => (
              <View key={i} style={styles.detalleRow}>
                <Text style={styles.detCant}>{d.cantidad}x</Text>
                <Text style={styles.detNombre}>{d.plato}</Text>
                <Text style={styles.detPrecio}>S/ {d.precio.toFixed(2)}</Text>
                <Text style={styles.detSub}>S/ {d.subtotal.toFixed(2)}</Text>
              </View>
            ))}
            <View style={styles.divider} />
            <View style={styles.totalRow}>
              <Text style={styles.totalLbl}>TOTAL</Text>
              <Text style={styles.totalVal}>S/ {totalDetalle.toFixed(2)}</Text>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const getStyles = (colors) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  listHeader: { padding: 16 },
  kpiRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  kpiCard: { flex: 1, backgroundColor: colors.card, borderRadius: 14, padding: 12, alignItems: 'center', gap: 5, borderWidth: 1, borderColor: colors.cardBorder, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  kpiVal: { fontSize: 16, fontWeight: '800' },
  kpiLbl: { fontSize: 10, color: colors.textMuted, fontWeight: '700', textTransform: 'uppercase' },
  listTitle: { fontSize: 11, fontWeight: '700', color: colors.textMuted, letterSpacing: 1.2, textTransform: 'uppercase' },
  ventaCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.card, borderRadius: 14, padding: 14, marginHorizontal: 16, borderWidth: 1, borderColor: colors.cardBorder, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  metodoIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  ventaInfo: { flex: 1 },
  ventaMesa: { fontSize: 14, fontWeight: '700', color: colors.textPrimary },
  ventaMeta: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  ventaRight: { alignItems: 'flex-end', gap: 4 },
  ventaTotal: { fontSize: 16, fontWeight: '800', color: colors.textPrimary },
  metodoBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  metodoText: { fontSize: 11, fontWeight: '700' },
  modalOverlay: { flex: 1, backgroundColor: colors.overlay, justifyContent: 'flex-end' },
  modalCard: { backgroundColor: colors.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 32 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  modalTitle: { fontSize: 20, fontWeight: '800', color: colors.textPrimary },
  modalSub: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 14 },
  secLabel: { fontSize: 11, fontWeight: '700', color: colors.textMuted, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 10 },
  detalleRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, gap: 8 },
  detCant: { width: 24, fontSize: 13, fontWeight: '800', color: colors.primary },
  detNombre: { flex: 1, fontSize: 14, fontWeight: '600', color: colors.textPrimary },
  detPrecio: { fontSize: 13, color: colors.textMuted, width: 60, textAlign: 'right' },
  detSub: { fontSize: 14, fontWeight: '700', color: colors.textSecondary, width: 70, textAlign: 'right' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLbl: { fontSize: 13, fontWeight: '700', color: colors.textMuted, letterSpacing: 1 },
  totalVal: { fontSize: 26, fontWeight: '800', color: colors.primary },
});
