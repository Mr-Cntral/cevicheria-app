import React, { useState } from 'react';
import { useWindowDimensions, View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import { StatusBar } from 'expo-status-bar';

import InicioScreen from '../screens/InicioScreen';
import InventarioScreen from '../screens/InventarioScreen';
import ComprasScreen from '../screens/ComprasScreen';
import MesasScreen from '../screens/MesasScreen';
import VentasScreen from '../screens/VentasScreen';
import RecetasScreen from '../screens/RecetasScreen';
import ReportesScreen from '../screens/ReportesScreen';
import ConfiguracionScreen from '../screens/ConfiguracionScreen';
import TomaPedidoScreen from '../screens/TomaPedidoScreen';
import CuentaScreen from '../screens/CuentaScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const SCREENS = [
  { name: 'Inicio', component: InicioScreen, icon: 'home', iconOutline: 'home-outline' },
  { name: 'Inventario', component: InventarioScreen, icon: 'cube', iconOutline: 'cube-outline' },
  { name: 'Compras', component: ComprasScreen, icon: 'cart', iconOutline: 'cart-outline' },
  { name: 'Mesas', component: MesasScreen, icon: 'restaurant', iconOutline: 'restaurant-outline' },
  { name: 'Ventas', component: VentasScreen, icon: 'cash', iconOutline: 'cash-outline' },
  { name: 'Recetas', component: RecetasScreen, icon: 'book', iconOutline: 'book-outline' },
  { name: 'Reportes', component: ReportesScreen, icon: 'bar-chart', iconOutline: 'bar-chart-outline' },
  { name: 'Configuración', component: ConfiguracionScreen, icon: 'settings', iconOutline: 'settings-outline' },
];

function Sidebar({ activeScreen, onSelect, colors }) {
  const styles = getStyles(colors);
  return (
    <ScrollView style={styles.drawerContent} contentContainerStyle={{ paddingVertical: 0 }}>
      <View style={styles.drawerBrand}>
        <View style={styles.drawerLogo}>
          <Ionicons name="fish" size={26} color={colors.primary} />
        </View>
        <View>
          <Text style={styles.drawerBrandName}>Cevichería</Text>
          <Text style={styles.drawerBrandSub}>El Rincón · Panel</Text>
        </View>
      </View>
      <View style={styles.drawerDivider} />
      {SCREENS.map((s) => {
        const active = activeScreen === s.name;
        return (
          <TouchableOpacity
            key={s.name}
            style={[styles.drawerItem, active && styles.drawerItemActive]}
            onPress={() => onSelect(s.name)}
            activeOpacity={0.7}
          >
            <View style={[styles.drawerIconWrap, active && styles.drawerIconActive]}>
              <Ionicons name={active ? s.icon : s.iconOutline} size={20} color={active ? '#fff' : colors.textSecondary} />
            </View>
            <Text style={[styles.drawerItemText, active && styles.drawerItemTextActive]}>{s.name}</Text>
            {active && <View style={styles.drawerActiveBar} />}
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

function MobileNavigator() {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        const s = SCREENS.find(x => x.name === route.name);
        return {
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarLabelStyle: styles.tabLabel,
          tabBarIcon: ({ focused, color }) => (
            <Ionicons name={focused ? s?.icon : s?.iconOutline} size={22} color={color} />
          ),
        };
      }}
    >
      {SCREENS.map(s => (
        <Tab.Screen key={s.name} name={s.name} component={s.component}
          options={{ tabBarLabel: s.name === 'Configuración' ? 'Config.' : s.name }}
        />
      ))}
    </Tab.Navigator>
  );
}

function DesktopLayout({ navigation }) {
  const [activeScreen, setActiveScreen] = useState('Inicio');
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const ActiveComponent = SCREENS.find(s => s.name === activeScreen)?.component || InicioScreen;

  // We merge local mock navigation (for tabs) with the global stack navigation
  const desktopNavigation = {
    ...navigation,
    navigate: (screenName, params) => {
      if (SCREENS.find(s => s.name === screenName)) {
        setActiveScreen(screenName);
      } else {
        navigation.navigate(screenName, params);
      }
    },
  };

  return (
    <View style={styles.desktopContainer}>
      <View style={styles.sidebarWrapper}>
        <Sidebar activeScreen={activeScreen} onSelect={setActiveScreen} colors={colors} />
      </View>
      <View style={styles.desktopContent}>
        <ActiveComponent navigation={desktopNavigation} />
      </View>
    </View>
  );
}

export default function AppNavigator() {
  const { width } = useWindowDimensions();
  const isLarge = width >= 768;
  const { isDark, colors } = useTheme();

  return (
    <NavigationContainer>
      <StatusBar style={isDark ? 'light' : 'dark'} backgroundColor={colors.background} />
      <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Screen name="Main">
          {props => isLarge ? <DesktopLayout {...props} /> : <MobileNavigator {...props} />}
        </Stack.Screen>
        <Stack.Screen name="TomaPedido" component={TomaPedidoScreen} />
        <Stack.Screen name="Cuenta" component={CuentaScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const getStyles = (colors) => StyleSheet.create({
  tabBar: {
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    paddingTop: 6,
    paddingBottom: 2,
    height: 58,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    marginBottom: 3,
  },
  desktopContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.background,
  },
  sidebarWrapper: {
    width: 260,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    backgroundColor: colors.surface,
  },
  desktopContent: {
    flex: 1,
  },
  drawerContent: {
    flex: 1,
  },
  drawerBrand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 20,
    paddingBottom: 16,
  },
  drawerLogo: {
    width: 46,
    height: 46,
    backgroundColor: colors.primary + '22',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.primary + '44',
  },
  drawerBrandName: { fontSize: 18, fontWeight: '800', color: colors.textPrimary },
  drawerBrandSub: { fontSize: 11, color: colors.textMuted, marginTop: 1 },
  drawerDivider: { height: 1, backgroundColor: colors.border, marginHorizontal: 16, marginVertical: 8 },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 12,
    marginHorizontal: 8,
    marginVertical: 1,
    position: 'relative',
  },
  drawerItemActive: { backgroundColor: colors.primary + '18' },
  drawerIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceAlt,
  },
  drawerIconActive: { backgroundColor: colors.primary },
  drawerItemText: { fontSize: 14, color: colors.textSecondary, fontWeight: '600', flex: 1 },
  drawerItemTextActive: { color: colors.textPrimary, fontWeight: '700' },
  drawerActiveBar: {
    position: 'absolute',
    right: 8,
    width: 4,
    height: 20,
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
});
