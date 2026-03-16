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
import { mockPosts } from '../data/mockData';

type Props = NativeStackScreenProps<RootStackParamList, 'PostDetail'>;

const { width } = Dimensions.get('window');

export default function PostDetailScreen({ route, navigation }: Props) {
  const { postId } = route.params;
  const post = mockPosts.find((p) => p.id === postId);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post?.likesCount ?? 0);

  if (!post) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle-outline" size={60} color="#6B7280" />
        <Text style={styles.errorText}>Post introuvable</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backBtnText}>Retour</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const getUserBadge = (userType: string) => {
    switch (userType) {
      case 'owner': return { bg: '#1B8A7A', label: 'Propriétaire' };
      case 'provider': return { bg: '#D2613B', label: 'Provider' };
      default: return { bg: '#6B7280', label: 'Voyageur' };
    }
  };

  const userBadge = getUserBadge(post.user.userType);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount(isLiked ? likesCount - 1 : likesCount + 1);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image principale */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: post.photo }} style={styles.coverImage} />
          <LinearGradient
            colors={['rgba(0,0,0,0.5)', 'transparent', 'rgba(0,0,0,0.3)']}
            style={StyleSheet.absoluteFillObject}
          />
          {/* Bouton retour */}
          <TouchableOpacity style={styles.backCircle} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
          </TouchableOpacity>

          {/* Badge dispo */}
          {post.isAvailable && (
            <View style={styles.availableBadge}>
              <View style={styles.availableDot} />
              <Text style={styles.availableText}>Disponible</Text>
            </View>
          )}

          {/* Prix overlay */}
          <View style={styles.priceOverlay}>
            <Text style={styles.priceOverlayValue}>{post.price} DH</Text>
            <Text style={styles.priceOverlayLabel}>/ visite</Text>
          </View>
        </View>

        <View style={styles.content}>
          {/* Titre et lieu */}
          <Text style={styles.title}>{post.location.name}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location" size={16} color="#1B8A7A" />
            <Text style={styles.locationText}>{post.location.address}</Text>
          </View>

          {/* Infos rapides */}
          <View style={styles.quickInfoRow}>
            <View style={styles.quickInfoItem}>
              <Ionicons name="time-outline" size={18} color="#1B8A7A" />
              <Text style={styles.quickInfoText}>{post.duration} min</Text>
            </View>
            <View style={styles.quickInfoItem}>
              <Ionicons name="alarm-outline" size={18} color="#D2613B" />
              <Text style={styles.quickInfoText}>Jusqu'à {post.availableUntil}</Text>
            </View>
            <View style={styles.quickInfoItem}>
              <Ionicons name="time" size={18} color="#6B7280" />
              <Text style={styles.quickInfoText}>{post.createdAt}</Text>
            </View>
          </View>

          {/* Profil Utilisateur */}
          <View style={styles.userCard}>
            <Image source={{ uri: post.user.avatar }} style={styles.avatar} />
            <View style={styles.userInfo}>
              <View style={styles.userNameRow}>
                <Text style={styles.userName}>{post.user.name}</Text>
                {post.user.verified && (
                  <Ionicons name="checkmark-circle" size={16} color="#1B8A7A" />
                )}
              </View>
              <View style={styles.userStats}>
                <Ionicons name="star" size={13} color="#FBBF24" />
                <Text style={styles.userStatText}>{post.user.rating}</Text>
                <Text style={styles.separator}>•</Text>
                <Text style={styles.userStatText}>{post.user.toursCompleted} tours</Text>
              </View>
            </View>
            <View style={[styles.roleBadge, { backgroundColor: userBadge.bg }]}>
              <Text style={styles.roleBadgeText}>{userBadge.label}</Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{post.description}</Text>
          </View>

          {/* Interactions */}
          <View style={styles.actionsRow}>
            <TouchableOpacity style={styles.actionItem} onPress={handleLike}>
              <Ionicons
                name={isLiked ? 'heart' : 'heart-outline'}
                size={24}
                color={isLiked ? '#D2613B' : '#6B7280'}
              />
              <Text style={[styles.actionLabel, isLiked && { color: '#D2613B' }]}>
                {likesCount}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionItem}
              onPress={() =>
                navigation.navigate('Messages', {
                  postId: post.id,
                  providerName: post.user.name,
                })
              }
            >
              <Ionicons name="chatbubble-outline" size={24} color="#6B7280" />
              <Text style={styles.actionLabel}>{post.commentsCount}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionItem}>
              <Ionicons name="share-social-outline" size={24} color="#6B7280" />
              <Text style={styles.actionLabel}>Partager</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Footer : Réserver */}
      <View style={styles.footer}>
        <View style={styles.footerPrice}>
          <Text style={styles.footerPriceValue}>{post.price} DH</Text>
          <Text style={styles.footerPriceSub}>par visite vidéo</Text>
        </View>
        <TouchableOpacity
          style={styles.bookBtn}
          onPress={() => navigation.navigate('Booking', { postId: post.id })}
        >
          <LinearGradient
            colors={['#1B8A7A', '#D2613B']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.bookGradient}
          >
            <Ionicons name="videocam" size={20} color="#FFFFFF" />
            <Text style={styles.bookText}>Réserver une visite</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  errorContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F9FAFB' },
  errorText: { fontSize: 18, color: '#374151', marginTop: 16, marginBottom: 24 },
  backBtn: { backgroundColor: '#1B8A7A', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  backBtnText: { color: '#FFFFFF', fontWeight: '600' },
  // Image
  imageContainer: { position: 'relative' },
  coverImage: { width, height: 320, resizeMode: 'cover' },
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
  availableBadge: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 56 : 44,
    right: 16,
    backgroundColor: '#22C55E',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  availableDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#FFFFFF' },
  availableText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
  priceOverlay: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  priceOverlayValue: { color: '#FFFFFF', fontSize: 22, fontWeight: 'bold' },
  priceOverlayLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 13 },
  // Content
  content: { padding: 20 },
  title: { fontSize: 24, fontWeight: '700', color: '#111827', marginBottom: 8 },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 6 },
  locationText: { fontSize: 15, color: '#4B5563' },
  // Quick info
  quickInfoRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    justifyContent: 'space-around',
  },
  quickInfoItem: { alignItems: 'center', gap: 6 },
  quickInfoText: { fontSize: 13, color: '#374151', fontWeight: '500' },
  // User card
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  avatar: { width: 56, height: 56, borderRadius: 28, borderWidth: 2, borderColor: '#5FB3A3', marginRight: 12 },
  userInfo: { flex: 1 },
  userNameRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  userName: { fontSize: 16, fontWeight: '600', color: '#111827' },
  userStats: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  userStatText: { fontSize: 13, color: '#6B7280' },
  separator: { color: '#D1D5DB', marginHorizontal: 2 },
  roleBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  roleBadgeText: { color: '#FFFFFF', fontSize: 11, fontWeight: '600' },
  // Section
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#111827', marginBottom: 10 },
  description: { fontSize: 15, color: '#4B5563', lineHeight: 24 },
  // Actions
  actionsRow: {
    flexDirection: 'row',
    gap: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  actionItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  actionLabel: { fontSize: 14, color: '#6B7280', fontWeight: '500' },
  // Footer
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: Platform.OS === 'ios' ? 32 : 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 10,
    gap: 12,
  },
  footerPrice: { flex: 1 },
  footerPriceValue: { fontSize: 22, fontWeight: 'bold', color: '#1B8A7A' },
  footerPriceSub: { fontSize: 12, color: '#9CA3AF' },
  bookBtn: { flex: 2 },
  bookGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    gap: 8,
  },
  bookText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});