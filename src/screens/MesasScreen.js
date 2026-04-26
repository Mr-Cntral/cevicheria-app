import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { mesas, pedidosMesa } from '../data/mockData';
import ScreenHeader from '../components/ScreenHeader';

export default function MesasScreen({ navigation }) {
  const [selected, setSelected] = useState(null);
  const { width } = useWindowDimensions();
  const { colors } = useTheme();
  
  const numCols = width >= 768 ? 4 : 3;
  const cardWidth = (width - 24 - (numCols - 1) * 8) / numCols;

  const libres = mesas.filter(m => m.estado === 'libre').length;
  const ocupadas = mesas.filter(m => m.estado === 'ocupada').length;
  const reservadas = mesas.filter(m => m.estado === 'reservada').length;

  const totalPedidos = pedidosMesa.reduce((s, p) => s + p.subtotal, 0);

  const ESTADO_CONFIG = {
    libre: { color: colors.tableFree, bg: colors.successBg, label: 'Libre', icon: 'checkmark-circle' },
    ocupada: { color: colors.tableOccupied, bg: colors.dangerBg, label: 'Ocupada', icon: 'people' },
    reservada: { color: colors.tableReserved, bg: colors.warningBg, label: 'Reservada', icon: 'time' },
  };

  const handleMesaPress = (mesa) => {
    if (mesa.estado === 'libre') {
      navigation.navigate('TomaPedido', { mesaId: mesa.id, mesaNombre: mesa.nombre });
    } else {
      setSelected(mesa);
    }
  };

  const handleAgregarPedido = () => {
    navigation.navigate('TomaPedido', { mesaId: selected.id, mesaNombre: selected.nombre });
    setSelected(null);
  };

  const handleCobrarMesa = () => {
    navigation.navigate('Cuenta', { mesaId: selected.id, mesaNombre: selected.nombre });
    setSelected(null);
  };

  const styles = getStyles(colors);

  return (
    <View style={styles.container}>
      <ScreenHeader title="Mesas" subtitle={`${ocupadas} ocupadas · ${libres} libres · ${reservadas} reservadas`} icon="restaurant-outline" />

      {/* Legend */}
      <View style={styles.legendRow}>
        {Object.entries(ESTADO_CONFIG).map(([k, v]) => (
          <View key={k} style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: v.color }]} />
            <Text style={styles.legendText}>{v.label}</Text>
          </View>
        ))}
      </View>

      {/* Grid */}
      <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
        {mesas.map(mesa => {
          const cfg = ESTADO_CONFIG[mesa.estado];
          return (
            <TouchableOpacity
              key={mesa.id}
              style={[
                styles.mesaCard,
                {
                  borderColor: cfg.color + '66',
                  backgroundColor: cfg.bg + 'AA',
                  width: cardWidth,
                },
              ]}
              onPress={() => handleMesaPress(mesa)}
              activeOpacity={0.75}
            >
              <View style={[styles.mesaIcon, { backgroundColor: cfg.color + '22' }]}>
                <Ionicons name={cfg.icon} size={20} color={cfg.color} />
              </View>
              <Text style={styles.mesaNombre}>{mesa.nombre}</Text>
              <View style={[styles.estadoBadge, { backgroundColor: cfg.color }]}>
                <Text style={styles.estadoText}>{cfg.label}</Text>
              </View>
              {mesa.estado === 'ocupada' && (
                <View style={styles.mesaDetails}>
                  <Text style={styles.mesaMeta}>{mesa.personas} pers.</Text>
                  <Text style={styles.mesaTotal}>S/ {mesa.total.toFixed(0)}</Text>
                </View>
              )}
              {mesa.estado === 'reservada' && (
                <Text style={styles.mesaHora}>{mesa.tiempo}</Text>
              )}
              {mesa.estado === 'ocupada' && (
                <Text style={styles.mesaTiempo}>{mesa.tiempo}</Text>
              )}
            </TouchableOpacity>
          );
        })}
        <View style={{ height: 24, width: '100%' }} />
      </ScrollView>

      {/* Mesa Modal */}
      <Modal visible={!!selected} animationType="slide" transparent onRequestClose={() => setSelected(null)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalTitle}>{selected?.nombre}</Text>
                <Text style={styles.modalSub}>{selected?.personas} personas · {selected?.tiempo} transcurrido</Text>
              </View>
              <TouchableOpacity onPress={() => setSelected(null)}>
                <Ionicons name="close-circle" size={28} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
            <View style={styles.divider} />
            <Text style={styles.pedidosTitle}>PEDIDOS</Text>
            {pedidosMesa.map((p, i) => (
              <View key={i} style={styles.pedidoRow}>
                <Text style={styles.pedidoCant}>{p.cantidad}x</Text>
                <Text style={styles.pedidoNombre}>{p.plato}</Text>
                <Text style={styles.pedidoSub}>S/ {p.subtotal.toFixed(2)}</Text>
              </View>
            ))}
            <View style={styles.divider} />
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>TOTAL</Text>
              <Text style={styles.totalValor}>S/ {totalPedidos.toFixed(2)}</Text>
            </View>
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.btnSecondary} onPress={handleAgregarPedido}>
                <Ionicons name="add" size={16} color={colors.textPrimary} />
                <Text style={styles.btnSecText}>Agregar Pedido</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.btnPrimary} onPress={handleCobrarMesa}>
                <Ionicons name="receipt-outline" size={16} color="#fff" />
                <Text style={styles.btnPrimText}>Ver Cuenta</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const getStyles = (colors) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  legendRow: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 10, justifyContent: 'center' },
  legendItem: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 8 },
  legendDot: { width: 10, height: 10, borderRadius: 5, marginRight: 5 },
  legendText: { fontSize: 13, color: colors.textSecondary, fontWeight: '600' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12, paddingTop: 4, justifyContent: 'flex-start' },
  mesaCard: { borderRadius: 16, padding: 12, alignItems: 'center', borderWidth: 1.5, marginRight: 8, marginBottom: 8 },
  mesaIcon: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  mesaNombre: { fontSize: 13, fontWeight: '700', color: colors.textPrimary, marginBottom: 6 },
  estadoBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10, marginBottom: 4 },
  estadoText: { fontSize: 10, fontWeight: '700', color: '#fff' },
  mesaDetails: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  mesaMeta: { fontSize: 11, color: colors.textSecondary, marginRight: 4 },
  mesaTotal: { fontSize: 12, fontWeight: '700', color: colors.primary },
  mesaHora: { fontSize: 11, color: colors.warning, fontWeight: '600' },
  mesaTiempo: { fontSize: 11, color: colors.textMuted },
  modalOverlay: { flex: 1, backgroundColor: colors.overlay, justifyContent: 'flex-end' },
  modalCard: { backgroundColor: colors.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 32 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 },
  modalTitle: { fontSize: 20, fontWeight: '800', color: colors.textPrimary },
  modalSub: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 14 },
  pedidosTitle: { fontSize: 11, fontWeight: '700', color: colors.textMuted, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 10 },
  pedidoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  pedidoCant: { width: 28, fontSize: 13, fontWeight: '800', color: colors.primary },
  pedidoNombre: { flex: 1, fontSize: 14, fontWeight: '600', color: colors.textPrimary },
  pedidoSub: { fontSize: 14, fontWeight: '700', color: colors.textSecondary },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { fontSize: 13, fontWeight: '700', color: colors.textMuted, letterSpacing: 1 },
  totalValor: { fontSize: 24, fontWeight: '800', color: colors.primary },
  modalActions: { flexDirection: 'row', marginTop: 16 },
  btnSecondary: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceAlt, borderRadius: 12, paddingVertical: 13, borderWidth: 1, borderColor: colors.border, marginRight: 8 },
  btnSecText: { color: colors.textPrimary, fontSize: 14, fontWeight: '700', marginLeft: 6 },
  btnPrimary: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary, borderRadius: 12, paddingVertical: 13 },
  btnPrimText: { color: '#fff', fontSize: 14, fontWeight: '700', marginLeft: 6 },
});
