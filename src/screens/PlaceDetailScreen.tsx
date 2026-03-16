import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { mockHotels, mockActivities } from '../data/mockData';

type Props = NativeStackScreenProps<RootStackParamList, 'PlaceDetail'>;

const { width } = Dimensions.get('window');

export default function PlaceDetailScreen({ route, navigation }: Props) {
  const { placeId, placeType } = route.params;
  const allPlaces = [...mockHotels, ...mockActivities];
  const place = allPlaces.find((p) => p.id === placeId);
  const [currentPhoto, setCurrentPhoto] = useState(0);

  if (!place) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle-outline" size={60} color="#6B7280" />
        <Text style={styles.errorText}>Lieu introuvable</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backBtnText}>Retour</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const availableProviders = place.liveProviders.filter((p) => p.isAvailable);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Photos carousel */}
        <View style={styles.photoSection}>
          <Image source={{ uri: place.photos[currentPhoto] }} style={styles.mainPhoto} />
          <LinearGradient
            colors={['rgba(0,0,0,0.5)', 'transparent', 'rgba(0,0,0,0.4)']}
            style={StyleSheet.absoluteFillObject}
          />

          {/* Retour */}
          <TouchableOpacity style={styles.backCircle} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
          </TouchableOpacity>

          {/* Type badge */}
          <View style={[styles.typeBadge, { backgroundColor: placeType === 'hotel' ? '#1B8A7A' : '#D2613B' }]}>
            <Ionicons name={placeType === 'hotel' ? 'bed' : 'compass'} size={14} color="#FFFFFF" />
            <Text style={styles.typeBadgeText}>
              {placeType === 'hotel' ? 'Hébergement' : 'Activité'}
            </Text>
          </View>

          {/* Note */}
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={14} color="#FBBF24" />
            <Text style={styles.ratingText}>{place.rating}</Text>
            <Text style={styles.reviewsText}>({place.reviewsCount})</Text>
          </View>

          {/* Miniatures */}
          <View style={styles.thumbnailRow}>
            {place.photos.map((photo, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setCurrentPhoto(index)}
                style={[styles.thumbnail, currentPhoto === index && styles.thumbnailActive]}
              >
                <Image source={{ uri: photo }} style={styles.thumbnailImg} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.content}>
          {/* Titre */}
          <Text style={styles.title}>{place.name}</Text>
          {place.category && (
            <Text style={styles.category}>{place.category}</Text>
          )}
          <View style={styles.locationRow}>
            <Ionicons name="location" size={16} color="#1B8A7A" />
            <Text style={styles.locationText}>{place.address}, {place.city}</Text>
          </View>

          {/* Description */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Description</Text>
            <Text style={styles.description}>{place.description}</Text>
          </View>

          {/* Équipements / Services */}
          {place.amenities && place.amenities.length > 0 && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>
                {placeType === 'hotel' ? 'Équipements' : 'Inclus'}
              </Text>
              <View style={styles.amenitiesGrid}>
                {place.amenities.map((amenity, index) => (
                  <View key={index} style={styles.amenityItem}>
                    <Ionicons name="checkmark-circle" size={16} color="#1B8A7A" />
                    <Text style={styles.amenityText}>{amenity}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Providers disponibles */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>
                {availableProviders.length > 0
                  ? `${availableProviders.length} visites disponibles maintenant`
                  : 'Aucune visite disponible'}
              </Text>
              {availableProviders.length > 0 && (
                <View style={styles.liveDot}>
                  <View style={styles.liveDotInner} />
                  <Text style={styles.liveText}>LIVE</Text>
                </View>
              )}
            </View>

            {availableProviders.map((provider) => (
              <View key={provider.id} style={styles.providerItem}>
                <Image source={{ uri: provider.user.avatar }} style={styles.providerAvatar} />
                <View style={styles.providerInfo}>
                  <Text style={styles.providerName}>{provider.user.name}</Text>
                  <Text style={styles.providerDesc} numberOfLines={2}>
                    {provider.description}
                  </Text>
                  <View style={styles.providerStats}>
                    <Ionicons name="star" size={12} color="#FBBF24" />
                    <Text style={styles.providerStatText}>{provider.user.rating}</Text>
                    <Text style={styles.providerDot}>•</Text>
                    <Ionicons name="time-outline" size={12} color="#6B7280" />
                    <Text style={styles.providerStatText}>{provider.duration} min</Text>
                    <Text style={styles.providerDot}>•</Text>
                    <Text style={styles.providerStatText}>jusqu'à {provider.availableUntil}</Text>
                  </View>
                </View>
                <View style={styles.providerPriceWrap}>
                  <Text style={styles.providerPrice}>{provider.price} DH</Text>
                  <TouchableOpacity
                    style={styles.bookSmallBtn}
                    onPress={() => {
                      // Trouver le post correspondant au provider pour aller sur BookingScreen
                      navigation.navigate('Booking', { postId: provider.id });
                    }}
                  >
                    <Text style={styles.bookSmallText}>Réserver</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>

          {/* Avis */}
          {place.reviews.length > 0 && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Avis ({place.reviews.length})</Text>
              {place.reviews.map((review) => (
                <View key={review.id} style={styles.reviewItem}>
                  <View style={styles.reviewHeader}>
                    <Text style={styles.reviewUser}>{review.userName}</Text>
                    <View style={styles.starsRow}>
                      {Array.from({ length: Math.round(review.rating) }).map((_, i) => (
                        <Ionicons key={i} name="star" size={12} color="#FBBF24" />
                      ))}
                    </View>
                  </View>
                  <Text style={styles.reviewComment}>{review.comment}</Text>
                  <Text style={styles.reviewDate}>{review.date}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={{ height: 80 }} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  errorContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F9FAFB' },
  errorText: { fontSize: 18, color: '#374151', marginTop: 16, marginBottom: 24 },
  backBtn: { backgroundColor: '#1B8A7A', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  backBtnText: { color: '#FFFFFF', fontWeight: '600' },
  // Photos
  photoSection: { position: 'relative' },
  mainPhoto: { width, height: 300, resizeMode: 'cover' },
  backCircle: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 56 : 44,
    left: 16,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeBadge: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 56 : 44,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  typeBadgeText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
  ratingBadge: {
    position: 'absolute',
    bottom: 60,
    left: 16,
    backgroundColor: 'rgba(0,0,0,0.55)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 4,
  },
  ratingText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  reviewsText: { color: 'rgba(255,255,255,0.7)', fontSize: 12 },
  thumbnailRow: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    flexDirection: 'row',
    gap: 6,
  },
  thumbnail: {
    width: 48,
    height: 36,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  thumbnailActive: { borderColor: '#FFFFFF' },
  thumbnailImg: { width: '100%', height: '100%', resizeMode: 'cover' },
  // Content
  content: { padding: 16 },
  title: { fontSize: 22, fontWeight: '700', color: '#111827', marginBottom: 4 },
  category: { fontSize: 14, color: '#1B8A7A', fontWeight: '500', marginBottom: 8 },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 6 },
  locationText: { fontSize: 14, color: '#6B7280' },
  // Cards
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#111827', marginBottom: 12 },
  description: { fontSize: 14, color: '#4B5563', lineHeight: 22 },
  // Amenities
  amenitiesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  amenityItem: { flexDirection: 'row', alignItems: 'center', gap: 6, width: '45%' },
  amenityText: { fontSize: 13, color: '#374151' },
  // Live indicator
  liveDot: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#FEE2E2', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  liveDotInner: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#EF4444' },
  liveText: { color: '#EF4444', fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  // Providers
  providerItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  providerAvatar: { width: 48, height: 48, borderRadius: 24, borderWidth: 2, borderColor: '#5FB3A3', marginRight: 12 },
  providerInfo: { flex: 1 },
  providerName: { fontSize: 14, fontWeight: '600', color: '#111827', marginBottom: 2 },
  providerDesc: { fontSize: 12, color: '#6B7280', lineHeight: 18, marginBottom: 6 },
  providerStats: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  providerStatText: { fontSize: 12, color: '#6B7280' },
  providerDot: { color: '#D1D5DB' },
  providerPriceWrap: { alignItems: 'center', gap: 8 },
  providerPrice: { fontSize: 16, fontWeight: '700', color: '#1B8A7A' },
  bookSmallBtn: {
    backgroundColor: '#1B8A7A',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 12,
  },
  bookSmallText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
  // Reviews
  reviewItem: { paddingBottom: 14, borderBottomWidth: 1, borderBottomColor: '#F3F4F6', marginBottom: 14 },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  reviewUser: { fontSize: 14, fontWeight: '600', color: '#111827' },
  starsRow: { flexDirection: 'row', gap: 2 },
  reviewComment: { fontSize: 13, color: '#4B5563', lineHeight: 20, marginBottom: 4 },
  reviewDate: { fontSize: 11, color: '#9CA3AF' },
});