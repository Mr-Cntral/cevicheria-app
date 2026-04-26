import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme/ThemeContext';
import ScreenHeader from '../components/ScreenHeader';

export default function ConfiguracionScreen() {
  const { colors, toggleTheme, isDark } = useTheme();
  const styles = getStyles(colors);

  const [notifs, setNotifs] = useState(true);
  const [stockAlerts, setStockAlerts] = useState(true);

  const OPCIONES = [
    {
      grupo: 'NEGOCIO',
      items: [
        { icon: 'storefront-outline', label: 'Datos del negocio', desc: 'Cevichería El Rincón', color: colors.primary },
        { icon: 'location-outline', label: 'Dirección', desc: 'Av. La Marina 1240, Lima', color: colors.secondary },
        { icon: 'call-outline', label: 'Teléfono', desc: '+51 987 654 321', color: colors.success },
        { icon: 'document-text-outline', label: 'RUC', desc: '20512345678', color: colors.warning },
      ],
    },
    {
      grupo: 'USUARIO',
      items: [
        { icon: 'person-outline', label: 'Perfil', desc: 'Administrador', color: colors.info },
        { icon: 'lock-closed-outline', label: 'Cambiar contraseña', desc: '••••••••', color: colors.danger },
        { icon: 'shield-outline', label: 'Permisos', desc: 'Acceso total', color: '#9B59B6' },
      ],
    },
    {
      grupo: 'PREFERENCIAS',
      items: [
        { icon: 'language-outline', label: 'Idioma', desc: 'Español (Perú)', color: colors.primary },
        { icon: 'cash-outline', label: 'Moneda', desc: 'Sol Peruano (S/)', color: colors.success },
        { icon: 'print-outline', label: 'Impresora', desc: 'Ticket 80mm · Bluetooth', color: colors.secondary },
      ],
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <ScreenHeader title="Configuración" subtitle="Personaliza tu cevichería" icon="settings-outline" />

      {/* Profile Card */}
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={32} color={colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.profileName}>Carlos Mendoza</Text>
          <Text style={styles.profileRole}>Administrador</Text>
          <Text style={styles.profileBiz}>Cevichería El Rincón</Text>
        </View>
        <View style={[styles.statusDot, { backgroundColor: colors.success }]} />
      </View>

      {/* Toggles */}
      <Text style={styles.secLabel}>APARIENCIA Y NOTIFICACIONES</Text>
      <View style={styles.togglesCard}>
        <View style={styles.toggleRow}>
          <View style={[styles.toggleIcon, { backgroundColor: colors.primary + '22' }]}>
            <Ionicons name="moon-outline" size={18} color={colors.primary} />
          </View>
          <Text style={styles.toggleLabel}>Modo oscuro</Text>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: colors.border, true: colors.primary + '66' }}
            thumbColor={isDark ? colors.primary : colors.textMuted}
          />
        </View>
        
        <View style={[styles.toggleRow, { borderTopWidth: 1, borderTopColor: colors.border }]}>
          <View style={[styles.toggleIcon, { backgroundColor: colors.primary + '22' }]}>
            <Ionicons name="notifications-outline" size={18} color={colors.primary} />
          </View>
          <Text style={styles.toggleLabel}>Notificaciones</Text>
          <Switch
            value={notifs}
            onValueChange={setNotifs}
            trackColor={{ false: colors.border, true: colors.primary + '66' }}
            thumbColor={notifs ? colors.primary : colors.textMuted}
          />
        </View>

        <View style={[styles.toggleRow, { borderTopWidth: 1, borderTopColor: colors.border }]}>
          <View style={[styles.toggleIcon, { backgroundColor: colors.primary + '22' }]}>
            <Ionicons name="warning-outline" size={18} color={colors.primary} />
          </View>
          <Text style={styles.toggleLabel}>Alertas de stock bajo</Text>
          <Switch
            value={stockAlerts}
            onValueChange={setStockAlerts}
            trackColor={{ false: colors.border, true: colors.primary + '66' }}
            thumbColor={stockAlerts ? colors.primary : colors.textMuted}
          />
        </View>
      </View>

      {/* Options groups */}
      {OPCIONES.map((grupo) => (
        <View key={grupo.grupo}>
          <Text style={styles.secLabel}>{grupo.grupo}</Text>
          <View style={styles.opcionesCard}>
            {grupo.items.map((op, i) => (
              <TouchableOpacity key={i} style={[styles.opcionRow, i > 0 && { borderTopWidth: 1, borderTopColor: colors.border }]} activeOpacity={0.7}>
                <View style={[styles.opIcon, { backgroundColor: op.color + '22' }]}>
                  <Ionicons name={op.icon} size={18} color={op.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.opLabel}>{op.label}</Text>
                  <Text style={styles.opDesc}>{op.desc}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}

      {/* Version */}
      <View style={styles.versionBox}>
        <Ionicons name="fish-outline" size={20} color={colors.primary} />
        <Text style={styles.versionText}>Cevichería App v1.0.0</Text>
        <Text style={styles.versionSub}>Expo SDK 54 · © 2026</Text>
      </View>
      <View style={{ height: 24 }} />
    </ScrollView>
  );
}

const getStyles = (colors) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  profileCard: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.card, borderRadius: 20, margin: 16, padding: 18, borderWidth: 1, borderColor: colors.cardBorder, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  avatar: { width: 64, height: 64, borderRadius: 18, backgroundColor: colors.primary + '22', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.primary + '55' },
  profileName: { fontSize: 18, fontWeight: '800', color: colors.textPrimary },
  profileRole: { fontSize: 13, color: colors.primary, fontWeight: '600', marginTop: 2 },
  profileBiz: { fontSize: 12, color: colors.textMuted, marginTop: 1 },
  statusDot: { width: 12, height: 12, borderRadius: 6, borderWidth: 2, borderColor: colors.card },
  secLabel: { fontSize: 11, fontWeight: '700', color: colors.textMuted, letterSpacing: 1.2, textTransform: 'uppercase', paddingHorizontal: 16, marginBottom: 8 },
  togglesCard: { backgroundColor: colors.card, borderRadius: 16, marginHorizontal: 16, marginBottom: 16, borderWidth: 1, borderColor: colors.cardBorder, overflow: 'hidden', shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  toggleRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  toggleIcon: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  toggleLabel: { flex: 1, fontSize: 14, fontWeight: '600', color: colors.textPrimary },
  opcionesCard: { backgroundColor: colors.card, borderRadius: 16, marginHorizontal: 16, marginBottom: 16, borderWidth: 1, borderColor: colors.cardBorder, overflow: 'hidden', shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 8, elevation: 1 },
  opcionRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  opIcon: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  opLabel: { fontSize: 14, fontWeight: '600', color: colors.textPrimary },
  opDesc: { fontSize: 12, color: colors.textMuted, marginTop: 1 },
  versionBox: { alignItems: 'center', gap: 4, paddingVertical: 20 },
  versionText: { fontSize: 14, fontWeight: '700', color: colors.textSecondary },
  versionSub: { fontSize: 12, color: colors.textMuted },
});
