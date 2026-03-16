import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { mockBookings } from '../data/mockData';

type Props = NativeStackScreenProps<RootStackParamList, 'MyBookings'>;

const STATUS_LABELS: Record<string, { label: string; color: string; bg: string; icon: any }> = {
  pending: { label: 'En attente', color: '#D97706', bg: '#FEF3C7', icon: 'time-outline' },
  live_started: { label: 'Live en cours', color: '#EF4444', bg: '#FEE2E2', icon: 'radio' },
  completed: { label: 'Terminé', color: '#1B8A7A', bg: '#E5F4F2', icon: 'checkmark-circle' },
  cancelled: { label: 'Annulé', color: '#6B7280', bg: '#F3F4F6', icon: 'close-circle' },
};

export default function MyBookingsScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backCircle} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mes réservations</Text>
        <View style={{ width: 42 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Stats globales */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{mockBookings.length}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: '#EF4444' }]}>
              {mockBookings.filter((b) => b.status === 'live_started').length}
            </Text>
            <Text style={styles.statLabel}>En live</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: '#1B8A7A' }]}>
              {mockBookings.filter((b) => b.status === 'completed').length}
            </Text>
            <Text style={styles.statLabel}>Terminés</Text>
          </View>
        </View>

        {/* Liste des réservations */}
        {mockBookings.map((booking) => {
          const statusInfo = STATUS_LABELS[booking.status] ?? STATUS_LABELS.pending;
          const isLive = booking.status === 'live_started';

          return (
            <View key={booking.id} style={styles.bookingCard}>
              {/* En-tête carte */}
              <View style={styles.cardHeader}>
                <Image
                  source={{ uri: booking.provider.user.avatar }}
                  style={styles.providerAvatar}
                />
                <View style={styles.cardHeaderInfo}>
                  <Text style={styles.placeName} numberOfLines={1}>
                    {booking.place.name}
                  </Text>
                  <Text style={styles.providerName}>{booking.provider.user.name}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: statusInfo.bg }]}>
                  <Ionicons name={statusInfo.icon} size={13} color={statusInfo.color} />
                  <Text style={[styles.statusText, { color: statusInfo.color }]}>
                    {statusInfo.label}
                  </Text>
                </View>
              </View>

              {/* Infos réservation */}
              <View style={styles.infoGrid}>
                <View style={styles.infoCell}>
                  <Text style={styles.infoKey}>Horaire</Text>
                  <Text style={styles.infoVal}>{booking.scheduledTime ?? '–'}</Text>
                </View>
                <View style={styles.infoCell}>
                  <Text style={styles.infoKey}>Prix</Text>
                  <Text style={styles.infoVal}>${booking.totalAmount}</Text>
                </View>
                <View style={styles.infoCell}>
                  <Text style={styles.infoKey}>Paiement</Text>
                  <Text
                    style={[
                      styles.infoVal,
                      booking.paymentStatus === 'completed'
                        ? { color: '#1B8A7A' }
                        : { color: '#D97706' },
                    ]}
                  >
                    {booking.paymentStatus === 'completed' ? 'Payé' : 'En attente'}
                  </Text>
                </View>
                <View style={styles.infoCell}>
                  <Text style={styles.infoKey}>Durée</Text>
                  <Text style={styles.infoVal}>{booking.provider.duration} min</Text>
                </View>
              </View>

              {/* Boutons d'action */}
              <View style={styles.cardActions}>
                {isLive ? (
                  <TouchableOpacity style={styles.joinBtn}>
                    <LinearGradient
                      colors={['#EF4444', '#B91C1C']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.joinGradient}
                    >
                      <View style={styles.liveIndicator} />
                      <Text style={styles.joinText}>Rejoindre le live</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                ) : booking.status === 'pending' ? (
                  <TouchableOpacity style={styles.cancelBtn}>
                    <Ionicons name="close-circle-outline" size={16} color="#6B7280" />
                    <Text style={styles.cancelText}>Annuler</Text>
                  </TouchableOpacity>
                ) : booking.status === 'completed' ? (
                  <TouchableOpacity style={styles.rateBtn}>
                    <Ionicons name="star-outline" size={16} color="#1B8A7A" />
                    <Text style={styles.rateText}>Laisser un avis</Text>
                  </TouchableOpacity>
                ) : null}

                <TouchableOpacity
                  style={styles.detailBtn}
                  onPress={() =>
                    navigation.navigate('Messages', {
                      postId: booking.liveProviderId,
                      providerName: booking.provider.user.name,
                    })
                  }
                >
                  <Ionicons name="chatbubble-outline" size={16} color="#374151" />
                  <Text style={styles.detailText}>Message</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Platform.OS === 'ios' ? 56 : 44,
    paddingBottom: 16,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  backCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#111827' },
  scrollContent: { padding: 16 },
  // Stats
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statDivider: { width: 1, backgroundColor: '#F3F4F6' },
  statValue: { fontSize: 24, fontWeight: '800', color: '#111827', marginBottom: 2 },
  statLabel: { fontSize: 12, color: '#9CA3AF' },
  // Booking card
  bookingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginBottom: 14,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F9FAFB',
  },
  providerAvatar: { width: 48, height: 48, borderRadius: 24, marginRight: 12, borderWidth: 2, borderColor: '#5FB3A3' },
  cardHeaderInfo: { flex: 1 },
  placeName: { fontSize: 15, fontWeight: '700', color: '#111827', marginBottom: 2 },
  providerName: { fontSize: 13, color: '#6B7280' },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  statusText: { fontSize: 12, fontWeight: '600' },
  // Info grid
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    gap: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#F9FAFB',
  },
  infoCell: { width: '50%', paddingVertical: 6 },
  infoKey: { fontSize: 12, color: '#9CA3AF', marginBottom: 2 },
  infoVal: { fontSize: 14, fontWeight: '600', color: '#111827' },
  // Actions
  cardActions: {
    flexDirection: 'row',
    gap: 10,
    padding: 14,
    alignItems: 'center',
  },
  joinBtn: { flex: 1, borderRadius: 12, overflow: 'hidden' },
  joinGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
    gap: 8,
  },
  liveIndicator: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#FFFFFF' },
  joinText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  cancelBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cancelText: { fontSize: 14, color: '#6B7280', fontWeight: '500' },
  rateBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#1B8A7A',
  },
  rateText: { fontSize: 14, color: '#1B8A7A', fontWeight: '600' },
  detailBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
  },
  detailText: { fontSize: 14, color: '#374151', fontWeight: '500' },
});