import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { inventario } from '../data/mockData';
import ScreenHeader from '../components/ScreenHeader';

const CATEGORIAS = ['Todos', 'Mariscos', 'Verduras', 'Abarrotes', 'Condimentos', 'Lácteos'];

export default function InventarioScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('Todos');

  const filtered = inventario.filter(p => {
    const matchCat = categoria === 'Todos' || p.categoria === categoria;
    const matchSearch = p.nombre.toLowerCase().includes(busqueda.toLowerCase());
    return matchCat && matchSearch;
  });

  const stockBajo = inventario.filter(p => p.stock <= p.minStock).length;
  const valorTotal = inventario.reduce((s, p) => s + p.stock * p.costoUnitario, 0);

  const renderItem = ({ item }) => {
    const bajo = item.stock <= item.minStock;
    const pct = Math.min(100, (item.stock / (item.minStock * 2)) * 100);
    return (
      <View style={[styles.row, bajo && styles.rowAlert]}>
        <View style={styles.rowLeft}>
          <View style={[styles.catDot, { backgroundColor: bajo ? colors.danger : colors.secondary }]} />
          <View>
            <Text style={styles.itemNombre}>{item.nombre}</Text>
            <Text style={styles.itemCat}>{item.categoria}</Text>
          </View>
        </View>
        <View style={styles.stockCol}>
          <Text style={[styles.stockNum, { color: bajo ? colors.danger : colors.success }]}>{item.stock}</Text>
          <Text style={styles.stockUnit}>{item.unidad}</Text>
          <View style={styles.barBg}>
            <View style={[styles.barFill, { width: `${pct}%`, backgroundColor: bajo ? colors.danger : colors.success }]} />
          </View>
        </View>
        <View style={styles.costCol}>
          <Text style={styles.costo}>S/ {item.costoUnitario.toFixed(2)}</Text>
          <Text style={styles.valorizacion}>S/ {(item.stock * item.costoUnitario).toFixed(2)}</Text>
        </View>
        {bajo && <Ionicons name="warning" size={16} color={colors.warning} />}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ScreenHeader title="Inventario" subtitle={`${inventario.length} productos · ${stockBajo} en alerta`} icon="cube-outline" />

      {/* Summary */}
      <View style={styles.summaryRow}>
        <View style={[styles.sumCard, { borderColor: colors.infoBg }]}>
          <Ionicons name="cube" size={18} color={colors.info} />
          <Text style={styles.sumVal}>{inventario.length}</Text>
          <Text style={styles.sumLbl}>Productos</Text>
        </View>
        <View style={[styles.sumCard, { borderColor: colors.dangerBg }]}>
          <Ionicons name="warning" size={18} color={colors.danger} />
          <Text style={[styles.sumVal, { color: colors.danger }]}>{stockBajo}</Text>
          <Text style={styles.sumLbl}>Stock Bajo</Text>
        </View>
        <View style={[styles.sumCard, { borderColor: colors.primaryDark }]}>
          <Ionicons name="wallet" size={18} color={colors.primary} />
          <Text style={[styles.sumVal, { color: colors.primary }]}>S/ {valorTotal.toFixed(0)}</Text>
          <Text style={styles.sumLbl}>Valorización</Text>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchWrap}>
        <Ionicons name="search" size={18} color={colors.textMuted} />
        <TextInput
          style={styles.input}
          placeholder="Buscar producto..."
          placeholderTextColor={colors.textMuted}
          value={busqueda}
          onChangeText={setBusqueda}
        />
      </View>

      {/* Category filters */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll} contentContainerStyle={styles.filterContent}>
        {CATEGORIAS.map(c => (
          <TouchableOpacity key={c} style={[styles.chip, categoria === c && styles.chipActive]} onPress={() => setCategoria(c)}>
            <Text style={[styles.chipText, categoria === c && styles.chipTextActive]}>{c}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Table header */}
      <View style={styles.tableHead}>
        <Text style={[styles.headText, { flex: 1 }]}>PRODUCTO</Text>
        <Text style={[styles.headText, { width: 80 }]}>STOCK</Text>
        <Text style={[styles.headText, { width: 90 }]}>COSTO / VALOR</Text>
        <View style={{ width: 20 }} />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={i => String(i.id)}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const getStyles = (colors) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  summaryRow: { flexDirection: 'row', gap: 8, padding: 12 },
  sumCard: { flex: 1, backgroundColor: colors.card, borderRadius: 12, padding: 12, alignItems: 'center', gap: 4, borderWidth: 1, borderColor: colors.cardBorder, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  sumVal: { fontSize: 18, fontWeight: '800', color: colors.textPrimary },
  sumLbl: { fontSize: 10, color: colors.textMuted, fontWeight: '600', textTransform: 'uppercase' },
  searchWrap: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.surfaceAlt, borderRadius: 12, marginHorizontal: 12, paddingHorizontal: 14, paddingVertical: 10, borderWidth: 1, borderColor: colors.border, marginBottom: 8 },
  input: { flex: 1, fontSize: 14, color: colors.textPrimary },
  filterScroll: { maxHeight: 46 },
  filterContent: { paddingHorizontal: 12, gap: 8, alignItems: 'center' },
  chip: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.border },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontSize: 13, color: colors.textSecondary, fontWeight: '600' },
  chipTextActive: { color: colors.white },
  tableHead: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.border },
  headText: { fontSize: 10, color: colors.textMuted, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.6 },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.divider, gap: 8 },
  rowAlert: { backgroundColor: colors.dangerBg + '44' },
  rowLeft: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  catDot: { width: 8, height: 8, borderRadius: 4 },
  itemNombre: { fontSize: 14, fontWeight: '600', color: colors.textPrimary },
  itemCat: { fontSize: 11, color: colors.textMuted, marginTop: 1 },
  stockCol: { width: 80, alignItems: 'center', gap: 2 },
  stockNum: { fontSize: 16, fontWeight: '800' },
  stockUnit: { fontSize: 10, color: colors.textMuted },
  barBg: { width: 50, height: 4, backgroundColor: colors.border, borderRadius: 2, overflow: 'hidden' },
  barFill: { height: 4, borderRadius: 2 },
  costCol: { width: 90, alignItems: 'flex-end' },
  costo: { fontSize: 13, fontWeight: '600', color: colors.textSecondary },
  valorizacion: { fontSize: 12, color: colors.primary, fontWeight: '600', marginTop: 1 },
});
