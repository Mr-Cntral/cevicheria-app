import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { recetas } from '../data/mockData';
import ScreenHeader from '../components/ScreenHeader';

export default function RecetasScreen() {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const [selected, setSelected] = useState(null);
  const [catFilter, setCatFilter] = useState('Todos');
  const cats = ['Todos', 'Entradas', 'Fondos'];

  const filtered = recetas.filter(r => catFilter === 'Todos' || r.categoria === catFilter);

  const CAT_COLORS = { Entradas: colors.warning, Fondos: colors.primary, Bebidas: colors.info };

  return (
    <View style={styles.container}>
      <ScreenHeader title="Recetas" subtitle={`${recetas.length} platos en la carta`} icon="book-outline" />

      {/* Filters */}
      <View style={styles.filterRow}>
        {cats.map(c => (
          <TouchableOpacity key={c} style={[styles.chip, catFilter === c && styles.chipActive]} onPress={() => setCatFilter(c)}>
            <Text style={[styles.chipText, catFilter === c && styles.chipTextActive]}>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={i => String(i.id)}
        numColumns={1}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 12, gap: 10, paddingBottom: 24 }}
        renderItem={({ item }) => {
          const catColor = CAT_COLORS[item.categoria] || colors.primary;
          return (
            <TouchableOpacity style={styles.recetaCard} onPress={() => setSelected(item)} activeOpacity={0.75}>
              <View style={styles.recetaHeader}>
                <View style={[styles.recetaIconWrap, { backgroundColor: catColor + '22' }]}>
                  <Ionicons name="restaurant" size={22} color={catColor} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.recetaNombre}>{item.nombre}</Text>
                  <View style={[styles.catBadge, { backgroundColor: catColor + '22' }]}>
                    <Text style={[styles.catBadgeText, { color: catColor }]}>{item.categoria}</Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
              </View>
              <View style={styles.recetaMetrics}>
                <View style={styles.metric}>
                  <Text style={styles.metricLbl}>Costo</Text>
                  <Text style={[styles.metricVal, { color: colors.danger }]}>S/ {item.costoEstimado.toFixed(2)}</Text>
                </View>
                <View style={styles.metric}>
                  <Text style={styles.metricLbl}>Precio</Text>
                  <Text style={[styles.metricVal, { color: colors.success }]}>S/ {item.precio.toFixed(2)}</Text>
                </View>
                <View style={styles.metric}>
                  <Text style={styles.metricLbl}>Margen</Text>
                  <Text style={[styles.metricVal, { color: colors.primary }]}>{item.margen}%</Text>
                </View>
                <View style={styles.metric}>
                  <Text style={styles.metricLbl}>Ingredientes</Text>
                  <Text style={styles.metricVal}>{item.ingredientes.length}</Text>
                </View>
              </View>
              {/* Margin bar */}
              <View style={styles.marginBarBg}>
                <View style={[styles.marginBarFill, { width: `${item.margen}%`, backgroundColor: colors.primary }]} />
              </View>
            </TouchableOpacity>
          );
        }}
      />

      {/* Receta Modal */}
      <Modal visible={!!selected} animationType="slide" transparent onRequestClose={() => setSelected(null)}>
        <View style={styles.modalOverlay}>
          <ScrollView style={styles.modalCard} showsVerticalScrollIndicator={false}>
            <View style={styles.modalHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.modalTitle}>{selected?.nombre}</Text>
                <Text style={styles.modalCat}>{selected?.categoria}</Text>
              </View>
              <TouchableOpacity onPress={() => setSelected(null)}>
                <Ionicons name="close-circle" size={28} color={colors.textMuted} />
              </TouchableOpacity>
            </View>

            <View style={styles.priceRow}>
              <View style={styles.priceBox}>
                <Text style={styles.priceLbl}>Costo estimado</Text>
                <Text style={[styles.priceVal, { color: colors.danger }]}>S/ {selected?.costoEstimado?.toFixed(2)}</Text>
              </View>
              <View style={styles.priceDivider} />
              <View style={styles.priceBox}>
                <Text style={styles.priceLbl}>Precio sugerido</Text>
                <Text style={[styles.priceVal, { color: colors.success }]}>S/ {selected?.precio?.toFixed(2)}</Text>
              </View>
              <View style={styles.priceDivider} />
              <View style={styles.priceBox}>
                <Text style={styles.priceLbl}>Margen</Text>
                <Text style={[styles.priceVal, { color: colors.primary }]}>{selected?.margen}%</Text>
              </View>
            </View>

            <Text style={styles.ingredTitle}>INGREDIENTES</Text>
            {selected?.ingredientes?.map((ing, i) => (
              <View key={i} style={styles.ingRow}>
                <View style={styles.ingDot} />
                <Text style={styles.ingNombre}>{ing.nombre}</Text>
                <Text style={styles.ingCant}>{ing.cantidad} {ing.unidad}</Text>
                <Text style={styles.ingCosto}>S/ {ing.costo.toFixed(2)}</Text>
              </View>
            ))}
            <View style={{ height: 40 }} />
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const getStyles = (colors) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  filterRow: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingVertical: 10 },
  chip: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.border },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontSize: 13, color: colors.textSecondary, fontWeight: '600' },
  chipTextActive: { color: colors.white },
  recetaCard: { backgroundColor: colors.card, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: colors.cardBorder, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  recetaHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  recetaIconWrap: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  recetaNombre: { fontSize: 16, fontWeight: '700', color: colors.textPrimary, marginBottom: 4 },
  catBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8, alignSelf: 'flex-start' },
  catBadgeText: { fontSize: 11, fontWeight: '700' },
  recetaMetrics: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  metric: { alignItems: 'center', flex: 1 },
  metricLbl: { fontSize: 10, color: colors.textMuted, fontWeight: '600', textTransform: 'uppercase' },
  metricVal: { fontSize: 14, fontWeight: '800', color: colors.textPrimary, marginTop: 3 },
  marginBarBg: { height: 4, backgroundColor: colors.border, borderRadius: 2, overflow: 'hidden' },
  marginBarFill: { height: 4, borderRadius: 2 },
  modalOverlay: { flex: 1, backgroundColor: colors.overlay, justifyContent: 'flex-end' },
  modalCard: { backgroundColor: colors.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, maxHeight: '85%' },
  modalHeader: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 },
  modalTitle: { fontSize: 22, fontWeight: '800', color: colors.textPrimary },
  modalCat: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  priceRow: { flexDirection: 'row', backgroundColor: colors.card, borderRadius: 14, padding: 16, marginBottom: 20, borderWidth: 1, borderColor: colors.border },
  priceBox: { flex: 1, alignItems: 'center' },
  priceLbl: { fontSize: 10, color: colors.textMuted, fontWeight: '600', textTransform: 'uppercase' },
  priceVal: { fontSize: 20, fontWeight: '800', marginTop: 4 },
  priceDivider: { width: 1, backgroundColor: colors.border, marginHorizontal: 8 },
  ingredTitle: { fontSize: 11, fontWeight: '700', color: colors.textMuted, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 10 },
  ingRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 9, borderBottomWidth: 1, borderBottomColor: colors.divider },
  ingDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.primary },
  ingNombre: { flex: 1, fontSize: 14, color: colors.textPrimary, fontWeight: '600' },
  ingCant: { fontSize: 13, color: colors.textSecondary, width: 70, textAlign: 'right' },
  ingCosto: { fontSize: 13, color: colors.primary, fontWeight: '700', width: 60, textAlign: 'right' },
});
