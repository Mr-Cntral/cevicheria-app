import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';

const MENU_CATEGORIES = [
  { id: 'ceviches', name: 'Ceviches' },
  { id: 'leches', name: 'Leches de Tigre' },
  { id: 'chicharrones', name: 'Chicharrones & Más' },
  { id: 'platos', name: 'Platos Fuertes' },
  { id: 'pollo', name: 'Pollo al Cilindro' },
  { id: 'combinados', name: 'Combinados' },
  { id: 'bebidas', name: 'Bebidas' },
  { id: 'extras', name: 'Extras' },
];

const MENU_ITEMS = {
  ceviches: [
    { id: 'c1', name: 'Ceviche Simple', price: 20 },
    { id: 'c2', name: 'Chicharrón de Pescado', price: 22 },
    { id: 'c3', name: 'Leche de Tigre + Chicharrón de Pota', price: 18 },
    { id: 'c4', name: 'Ceviche Mixto', price: 30 },
  ],
  leches: [
    { id: 'l1', name: 'Leche de tigre simple', price: 10 },
    { id: 'l2', name: 'Leche de tigre mixto', price: 15 },
    { id: 'l3', name: 'L.T. + Chicharrón de pota', price: 18 },
  ],
  chicharrones: [
    { id: 'ch1', name: 'Chicharrón de pollo', price: 20 },
    { id: 'ch2', name: 'Chicharrón de pescado', price: 22 },
    { id: 'ch3', name: 'Alitas BBQ', price: 22 },
    { id: 'ch4', name: 'Broster', price: 10 },
  ],
  platos: [
    { id: 'p1', name: 'Cecina con tacacho', price: 20 },
    { id: 'p2', name: 'Parihuela', price: 35 },
    { id: 'p3', name: 'Arroz con mariscos', price: 30 },
    { id: 'p4', name: 'Chaufa regional', price: 30 },
  ],
  pollo: [
    { id: 'po1', name: '1/4 Pollo al cilindro', price: 22 },
    { id: 'po2', name: '1/8 Pollo al cilindro', price: 12 },
  ],
  combinados: [
    { id: 'co1', name: 'Combinado 1: Ceviche + Chicharrón', price: 30 },
    { id: 'co2', name: 'Combinado 2: Ceviche + Arroz con Mariscos', price: 32 },
    { id: 'co3', name: 'Combinado 3: Chicharrón + Arroz con Mariscos', price: 35 },
  ],
  bebidas: [
    { id: 'b1', name: 'Chicha morada', price: 7 },
    { id: 'b2', name: 'Limonada frozen', price: 8 },
    { id: 'b3', name: 'Maracuyá helado', price: 8 },
    { id: 'b4', name: 'Gaseosa personal', price: 4 },
    { id: 'b5', name: 'Cerveza nacional', price: 9 },
    { id: 'b6', name: 'Agua mineral', price: 3 },
  ],
  extras: [
    { id: 'e1', name: 'Choclo extra', price: 3 },
    { id: 'e2', name: 'Camote extra', price: 3 },
    { id: 'e3', name: 'Yuca frita', price: 6 },
    { id: 'e4', name: 'Ají extra', price: 2 },
    { id: 'e5', name: 'Salsa criolla', price: 3 },
    { id: 'e6', name: 'Leche de tigre (vaso)', price: 8 },
  ],
};

export default function TomaPedidoScreen({ route, navigation }) {
  const { mesaId, mesaNombre } = route.params || { mesaNombre: 'Mesa' };
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [activeCategory, setActiveCategory] = useState('ceviches');
  const [cart, setCart] = useState({});

  const addToCart = (item) => {
    setCart(prev => ({
      ...prev,
      [item.id]: { item, quantity: (prev[item.id]?.quantity || 0) + 1 }
    }));
  };

  const removeFromCart = (item) => {
    setCart(prev => {
      const current = prev[item.id]?.quantity || 0;
      if (current <= 1) {
        const newCart = { ...prev };
        delete newCart[item.id];
        return newCart;
      }
      return {
        ...prev,
        [item.id]: { item, quantity: current - 1 }
      };
    });
  };

  const totalItems = Object.values(cart).reduce((sum, current) => sum + current.quantity, 0);
  const totalPrice = Object.values(cart).reduce((sum, current) => sum + (current.item.price * current.quantity), 0);

  const renderCategory = ({ item }) => {
    const isActive = activeCategory === item.id;
    return (
      <TouchableOpacity
        style={[styles.categoryTab, isActive && styles.categoryTabActive]}
        onPress={() => setActiveCategory(item.id)}
      >
        <Text style={[styles.categoryTabText, isActive && styles.categoryTabTextActive]}>
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Tomar Pedido</Text>
          <Text style={styles.headerSubtitle}>{mesaNombre}</Text>
        </View>
      </View>

      {/* Categories */}
      <View style={styles.categoriesContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={MENU_CATEGORIES}
          keyExtractor={item => item.id}
          renderItem={renderCategory}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      {/* Menu Items */}
      <ScrollView style={styles.menuContainer} contentContainerStyle={styles.menuContent}>
        {MENU_ITEMS[activeCategory].map(item => {
          const quantity = cart[item.id]?.quantity || 0;
          return (
            <View key={item.id} style={styles.menuItem}>
              <View style={styles.menuItemInfo}>
                <Text style={styles.menuItemName}>{item.name}</Text>
                <Text style={styles.menuItemPrice}>S/ {item.price.toFixed(2)}</Text>
              </View>
              <View style={styles.quantityControls}>
                {quantity > 0 ? (
                  <>
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => removeFromCart(item)}>
                      <Ionicons name="remove" size={20} color={colors.primary} />
                    </TouchableOpacity>
                    <Text style={styles.qtyText}>{quantity}</Text>
                  </>
                ) : null}
                <TouchableOpacity style={[styles.qtyBtn, styles.qtyBtnAdd]} onPress={() => addToCart(item)}>
                  <Ionicons name="add" size={20} color={colors.white} />
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Cart Summary Bar */}
      {totalItems > 0 && (
        <View style={styles.cartSummary}>
          <View>
            <Text style={styles.cartItemsText}>{totalItems} platos seleccionados</Text>
            <Text style={styles.cartTotalText}>Total: S/ {totalPrice.toFixed(2)}</Text>
          </View>
          <TouchableOpacity
            style={styles.btnConfirmar}
            onPress={() => navigation.navigate('Cuenta', { mesaId, mesaNombre, cart, totalPrice })}
          >
            <Text style={styles.btnConfirmarText}>Enviar a Cuenta</Text>
            <Ionicons name="arrow-forward" size={18} color={colors.white} />
          </TouchableOpacity>
        </View>
      )}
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
  categoriesContainer: { backgroundColor: colors.surface, paddingBottom: 8 },
  categoriesList: { paddingHorizontal: 12 },
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 4,
    backgroundColor: colors.surfaceAlt,
  },
  categoryTabActive: { backgroundColor: colors.primary },
  categoryTabText: { fontSize: 14, fontWeight: '600', color: colors.textSecondary },
  categoryTabTextActive: { color: colors.white },
  menuContainer: { flex: 1 },
  menuContent: { padding: 16 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  menuItemInfo: { flex: 1, paddingRight: 12 },
  menuItemName: { fontSize: 15, fontWeight: '700', color: colors.textPrimary, marginBottom: 4 },
  menuItemPrice: { fontSize: 14, fontWeight: '600', color: colors.primary },
  quantityControls: { flexDirection: 'row', alignItems: 'center' },
  qtyBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnAdd: { backgroundColor: colors.primary, marginLeft: 12 },
  qtyText: { width: 30, textAlign: 'center', fontSize: 16, fontWeight: '700', color: colors.textPrimary, marginLeft: 12 },
  cartSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingBottom: 32, // for iOS safe area
  },
  cartItemsText: { fontSize: 13, color: colors.textSecondary, marginBottom: 2 },
  cartTotalText: { fontSize: 18, fontWeight: '800', color: colors.primary },
  btnConfirmar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  btnConfirmarText: { color: colors.white, fontSize: 15, fontWeight: '700', marginRight: 8 },
});
