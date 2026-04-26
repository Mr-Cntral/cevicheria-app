import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

export default function CuentaScreen({ route, navigation }) {
  const { mesaId, mesaNombre, cart, totalPrice: paramTotalPrice } = route.params || { mesaNombre: 'Mesa' };
  const { colors } = useTheme();
  const styles = getStyles(colors);

  // Si venimos de TomaPedido, cart tendrá datos. Si no, podemos mockear algunos pedidos para visualizar.
  const [pedidos, setPedidos] = useState(() => {
    if (cart) {
      return Object.values(cart).map(c => ({
        id: c.item.id,
        nombre: c.item.name,
        cantidad: c.quantity,
        subtotal: c.item.price * c.quantity
      }));
    }
    // Mock data si entramos directo desde MesasScreen
    return [
      { id: '1', nombre: 'Ceviche Simple', cantidad: 2, subtotal: 40 },
      { id: '2', nombre: 'Limonada frozen', cantidad: 2, subtotal: 16 }
    ];
  });

  const total = pedidos.reduce((sum, p) => sum + p.subtotal, 0);

  const handleLiberarMesa = () => {
    Alert.alert('Cobro Exitoso', 'La mesa ha sido liberada.', [
      { text: 'OK', onPress: () => navigation.navigate('Main') }
    ]);
  };

  const handleCancelarCuenta = () => {
    Alert.alert('Cancelar Cuenta', '¿Estás seguro de cancelar toda la cuenta?', [
      { text: 'No', style: 'cancel' },
      { text: 'Sí, cancelar', style: 'destructive', onPress: () => navigation.navigate('Main') }
    ]);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Estado de Cuenta</Text>
          <Text style={styles.headerSubtitle}>{mesaNombre}</Text>
        </View>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={{ padding: 16 }}>
        <View style={styles.ticketCard}>
          <View style={styles.ticketHeader}>
            <Ionicons name="receipt" size={20} color={colors.primary} />
            <Text style={styles.ticketTitle}>DETALLE DEL PEDIDO</Text>
          </View>
          
          <View style={styles.divider} />

          {pedidos.length === 0 ? (
            <Text style={styles.emptyText}>No hay pedidos en esta mesa.</Text>
          ) : (
            pedidos.map((p, i) => (
              <View key={i} style={styles.pedidoRow}>
                <Text style={styles.pedidoCant}>{p.cantidad}x</Text>
                <Text style={styles.pedidoNombre}>{p.nombre}</Text>
                <Text style={styles.pedidoSub}>S/ {p.subtotal.toFixed(2)}</Text>
              </View>
            ))
          )}

          <View style={styles.divider} />
          
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>TOTAL A PAGAR</Text>
            <Text style={styles.totalValor}>S/ {total.toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.btnLiberar} onPress={handleLiberarMesa}>
            <Ionicons name="cash-outline" size={20} color={colors.white} />
            <Text style={styles.btnLiberarText}>Cobrar y Liberar Mesa</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.btnCancelar} onPress={handleCancelarCuenta}>
            <Ionicons name="close-circle-outline" size={20} color={colors.danger} />
            <Text style={styles.btnCancelarText}>Marcar como Cancelado</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const getStyles = (colors) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 48,
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: { padding: 8, marginRight: 8 },
  headerTitleContainer: { flex: 1 },
  headerTitle: { fontSize: 20, fontWeight: '800', color: colors.textPrimary },
  headerSubtitle: { fontSize: 13, color: colors.primary, fontWeight: '600' },
  content: { flex: 1 },
  ticketCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  ticketHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  ticketTitle: { fontSize: 13, fontWeight: '800', color: colors.textPrimary, letterSpacing: 1, marginLeft: 8 },
  divider: { height: 1, backgroundColor: colors.border, marginVertical: 16, borderStyle: 'dashed' },
  pedidoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  pedidoCant: { width: 30, fontSize: 14, fontWeight: '800', color: colors.primary },
  pedidoNombre: { flex: 1, fontSize: 15, fontWeight: '500', color: colors.textPrimary },
  pedidoSub: { fontSize: 15, fontWeight: '700', color: colors.textSecondary },
  emptyText: { textAlign: 'center', color: colors.textMuted, fontStyle: 'italic', marginVertical: 20 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  totalLabel: { fontSize: 14, fontWeight: '800', color: colors.textMuted },
  totalValor: { fontSize: 28, fontWeight: '800', color: colors.primary },
  actionsContainer: { marginTop: 24, gap: 12 },
  btnLiberar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.success,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  btnLiberarText: { color: colors.white, fontSize: 16, fontWeight: '700' },
  btnCancelar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.danger,
    gap: 8,
  },
  btnCancelarText: { color: colors.danger, fontSize: 16, fontWeight: '700' },
});
