import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { mockPosts, mockHotels, mockActivities } from '../data/mockData';

type Props = NativeStackScreenProps<RootStackParamList, 'Booking'>;

export default function BookingScreen({ route, navigation }: Props) {
  const { postId } = route.params;

  // Chercher le post dans mockPosts ou dans les providers
  const post = mockPosts.find((p) => p.id === postId);
  const allProviders = [
    ...mockHotels.flatMap((h) => h.liveProviders),
    ...mockActivities.flatMap((a) => a.liveProviders),
  ];
  const provider = allProviders.find((p) => p.id === postId);

  const [selectedTime, setSelectedTime] = useState('18:00');
  const [message, setMessage] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const item = post ?? provider;
  const name = post?.location.name ?? 'Visite Live';
  const price = post?.price ?? provider?.price ?? 0;
  const duration = post?.duration ?? provider?.duration ?? 10;
  const photo = post?.photo ?? provider?.user?.avatar ?? '';
  const userName = post?.user?.name ?? provider?.user?.name ?? '';
  const userAvatar = post?.user?.avatar ?? provider?.user?.avatar ?? '';
  const rating = post?.user?.rating ?? provider?.user?.rating ?? 0;

  const serviceFee = 1;
  const total = price + serviceFee;

  const TIME_SLOTS = ['14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'];

  if (confirmed) {
    return (
      <View style={styles.successContainer}>
        <StatusBar style="dark" />
        <LinearGradient
          colors={['#1B8A7A20', '#D2613B10']}
          style={StyleSheet.absoluteFillObject}
        />
        <View style={styles.successIcon}>
          <LinearGradient colors={['#1B8A7A', '#D2613B']} style={styles.successIconGradient}>
            <Ionicons name="checkmark" size={48} color="#FFFFFF" />
          </LinearGradient>
        </View>
        <Text style={styles.successTitle}>Réservation confirmée !</Text>
        <Text style={styles.successSub}>
          Votre visite live avec {userName} est programmée à {selectedTime}.
        </Text>
        <Text style={styles.successDesc}>
          Vous recevrez une notification quand le live démarrera.
        </Text>
        <TouchableOpacity
          style={styles.successBtn}
          onPress={() => navigation.navigate('MyBookings')}
        >
          <Text style={styles.successBtnText}>Voir mes réservations</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.successBtnSecondary}
          onPress={() => navigation.navigate('MainTabs')}
        >
          <Text style={styles.successBtnSecondaryText}>Retour à l'accueil</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backCircle} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#111827" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Réserver une visite</Text>
        <View style={{ width: 42 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Card du post */}
        <View style={styles.postCard}>
          {photo ? (
            <Image source={{ uri: photo }} style={styles.postImage} />
          ) : (
            <View style={[styles.postImage, { backgroundColor: '#E5E7EB', justifyContent: 'center', alignItems: 'center' }]}>
              <Ionicons name="image-outline" size={40} color="#9CA3AF" />
            </View>
          )}
          <View style={styles.postCardInfo}>
            <Text style={styles.postName} numberOfLines={2}>{name}</Text>
            {userAvatar ? (
              <View style={styles.providerRow}>
                <Image source={{ uri: userAvatar }} style={styles.providerAvatar} />
                <View>
                  <Text style={styles.providerName}>{userName}</Text>
                  <View style={styles.starsRow}>
                    <Ionicons name="star" size={12} color="#FBBF24" />
                    <Text style={styles.ratingText}>{rating}</Text>
                  </View>
                </View>
              </View>
            ) : null}
          </View>
        </View>

        {/* Infos de la session */}
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Ionicons name="time-outline" size={20} color="#1B8A7A" />
            <Text style={styles.infoLabel}>Durée</Text>
            <Text style={styles.infoValue}>{duration} min</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoItem}>
            <Ionicons name="videocam-outline" size={20} color="#1B8A7A" />
            <Text style={styles.infoLabel}>Type</Text>
            <Text style={styles.infoValue}>Visite Live</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoItem}>
            <Ionicons name="cash-outline" size={20} color="#1B8A7A" />
            <Text style={styles.infoLabel}>Prix</Text>
            <Text style={styles.infoValue}>{price} DH</Text>
          </View>
        </View>

        {/* Horaire */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choisir un horaire</Text>
          <View style={styles.timeGrid}>
            {TIME_SLOTS.map((time) => (
              <TouchableOpacity
                key={time}
                onPress={() => setSelectedTime(time)}
                style={[styles.timeSlot, selectedTime === time && styles.timeSlotActive]}
              >
                <Text style={[styles.timeSlotText, selectedTime === time && styles.timeSlotTextActive]}>
                  {time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Message optionnel */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Message au provider (optionnel)</Text>
          <TextInput
            style={styles.messageInput}
            placeholder="Ex: Je voudrais voir la chambre standard et la piscine..."
            placeholderTextColor="#9CA3AF"
            multiline
            numberOfLines={3}
            value={message}
            onChangeText={setMessage}
            textAlignVertical="top"
          />
        </View>

        {/* Récapitulatif */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Récapitulatif</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Visite live × 1</Text>
            <Text style={styles.summaryValue}>{price} DH</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Frais de service</Text>
            <Text style={styles.summaryValue}>{serviceFee} DH</Text>
          </View>
          <View style={[styles.summaryRow, styles.summaryTotal]}>
            <Text style={styles.summaryTotalLabel}>Total</Text>
            <Text style={styles.summaryTotalValue}>{total} DH</Text>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bouton de confirmation */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.confirmBtn} onPress={() => setConfirmed(true)}>
          <LinearGradient
            colors={['#1B8A7A', '#D2613B']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.confirmGradient}
          >
            <Ionicons name="videocam" size={20} color="#FFFFFF" />
            <Text style={styles.confirmText}>Confirmer — {total} DH</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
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
  // Post card
  postCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  postImage: { width: 110, height: 100, resizeMode: 'cover' },
  postCardInfo: { flex: 1, padding: 12, justifyContent: 'center' },
  postName: { fontSize: 15, fontWeight: '600', color: '#111827', marginBottom: 8 },
  providerRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  providerAvatar: { width: 32, height: 32, borderRadius: 16, borderWidth: 1, borderColor: '#5FB3A3' },
  providerName: { fontSize: 13, fontWeight: '500', color: '#374151' },
  starsRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  ratingText: { fontSize: 12, color: '#6B7280' },
  // Info row
  infoRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  infoItem: { flex: 1, alignItems: 'center', gap: 4 },
  infoDivider: { width: 1, height: 40, backgroundColor: '#F3F4F6' },
  infoLabel: { fontSize: 12, color: '#9CA3AF' },
  infoValue: { fontSize: 14, fontWeight: '600', color: '#111827' },
  // Sections
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#111827', marginBottom: 12 },
  // Time slots
  timeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  timeSlot: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  timeSlotActive: { borderColor: '#1B8A7A', backgroundColor: '#E5F4F2' },
  timeSlotText: { fontSize: 14, color: '#4B5563', fontWeight: '500' },
  timeSlotTextActive: { color: '#1B8A7A', fontWeight: '700' },
  // Message
  messageInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 14,
    fontSize: 14,
    color: '#111827',
    minHeight: 90,
  },
  // Summary
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  summaryTitle: { fontSize: 16, fontWeight: '700', color: '#111827', marginBottom: 14 },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: { fontSize: 14, color: '#6B7280' },
  summaryValue: { fontSize: 14, color: '#374151', fontWeight: '500' },
  summaryTotal: {
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 12,
    marginTop: 4,
    marginBottom: 0,
  },
  summaryTotalLabel: { fontSize: 16, fontWeight: '700', color: '#111827' },
  summaryTotalValue: { fontSize: 18, fontWeight: '700', color: '#1B8A7A' },
  // Footer
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    paddingBottom: Platform.OS === 'ios' ? 32 : 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  confirmBtn: { borderRadius: 16, overflow: 'hidden' },
  confirmGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 10,
  },
  confirmText: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },
  // Success screen
  successContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    backgroundColor: '#FFFFFF',
  },
  successIcon: { marginBottom: 24 },
  successIconGradient: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successTitle: { fontSize: 26, fontWeight: '800', color: '#111827', textAlign: 'center', marginBottom: 12 },
  successSub: { fontSize: 16, color: '#4B5563', textAlign: 'center', lineHeight: 24, marginBottom: 8 },
  successDesc: { fontSize: 14, color: '#9CA3AF', textAlign: 'center', lineHeight: 20, marginBottom: 32 },
  successBtn: {
    backgroundColor: '#1B8A7A',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 14,
    marginBottom: 12,
    width: '100%',
    alignItems: 'center',
  },
  successBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  successBtnSecondary: {
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    width: '100%',
    alignItems: 'center',
  },
  successBtnSecondaryText: { color: '#374151', fontSize: 16, fontWeight: '600' },
});