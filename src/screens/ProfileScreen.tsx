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
import { currentUser, mockReviews, mockPosts } from '../data/mockData';

export default function ProfileScreen({ navigation }: any): React.JSX.Element {
  const userPosts = mockPosts.filter((post) => post.user.id === currentUser.id);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header (Teal to Orange Gradient) */}
        <LinearGradient
          colors={['#1B8A7A', '#5FB3A3']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerBackground}
        >
          <View style={styles.headerTop}>
            <Text style={styles.headerTitle}>Profil</Text>
            <View style={styles.headerActions}>
              <TouchableOpacity style={styles.iconBtn}>
                <Ionicons name="videocam" size={20} color="#FFFFFF" />
                <View style={styles.iconBadge}>
                  <Text style={styles.iconBadgeText}>3</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconBtn}>
                <Ionicons name="share-social" size={20} color="#FFFFFF" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.iconBtn}
                onPress={() => navigation.navigate('MyBookings')}
              >
                <Ionicons name="calendar-outline" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.contentContainer}>
          {/* Profile Card */}
          <View style={styles.profileCard}>
            <View style={styles.profileInfoRow}>
              <View style={styles.avatarWrap}>
                <Image source={{ uri: currentUser.avatar }} style={styles.avatarImage} />
                {currentUser.verified && (
                  <View style={styles.verifiedBadge}>
                    <Ionicons name="checkmark-sharp" size={14} color="#FFFFFF" />
                  </View>
                )}
              </View>
              <View style={styles.profileInfoText}>
                <Text style={styles.userName}>{currentUser.name}</Text>
                <Text style={styles.userSubtitle}>Verified Tour Guide</Text>
                <TouchableOpacity activeOpacity={0.8}>
                  <LinearGradient
                    colors={['#1B8A7A', '#5FB3A3']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.editBtn}
                  >
                    <Ionicons name="pencil" size={14} color="#FFFFFF" />
                    <Text style={styles.editBtnText}>Modifier le profil</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>

            {/* Stats */}
            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <View style={styles.statValueWrap}>
                  <Ionicons name="star" size={16} color="#FBBF24" />
                  <Text style={styles.statValue}>{currentUser.rating}</Text>
                </View>
                <Text style={styles.statLabel}>Note</Text>
              </View>
              <View style={[styles.statBox, styles.statBorder]}>
                <Text style={styles.statValue}>{currentUser.toursCompleted}</Text>
                <Text style={styles.statLabel}>Tours</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>{mockReviews.length}</Text>
                <Text style={styles.statLabel}>Avis</Text>
              </View>
            </View>
          </View>

          {/* About */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>À propos</Text>
            <Text style={styles.aboutText}>
              Passionate traveler and tourism enthusiast. I love helping people discover
              amazing places and making their travel decisions easier. Currently exploring
              Morocco and sharing authentic experiences!
            </Text>
            <View style={styles.infoRow}>
              <Ionicons name="location" size={16} color="#6B7280" />
              <Text style={styles.infoText}>Basé à Marrakech, Maroc</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="calendar" size={16} color="#6B7280" />
              <Text style={styles.infoText}>Membre depuis Janvier 2025</Text>
            </View>
          </View>

          {/* Réservations */}
          <TouchableOpacity
            style={styles.bookingsCard}
            onPress={() => navigation.navigate('MyBookings')}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#1B8A7A', '#D2613B']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.bookingsCardGradient}
            >
              <View style={styles.bookingsCardLeft}>
                <Ionicons name="calendar" size={24} color="#FFFFFF" />
                <View>
                  <Text style={styles.bookingsCardTitle}>Mes Réservations</Text>
                  <Text style={styles.bookingsCardSub}>3 réservations actives</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={22} color="rgba(255,255,255,0.8)" />
            </LinearGradient>
          </TouchableOpacity>

          {/* Active Tours */}
          <View style={styles.card}>
            <View style={styles.activeTourHeader}>
              <Text style={styles.cardTitle}>Tours actifs</Text>
              <Text style={styles.activeCount}>{userPosts.length} actifs</Text>
            </View>
            {userPosts.map((post) => (
              <TouchableOpacity
                key={post.id}
                style={styles.activeTourItem}
                onPress={() => navigation.navigate('PostDetail', { postId: post.id })}
                activeOpacity={0.8}
              >
                <Image source={{ uri: post.photo }} style={styles.activeTourImage} />
                <View style={styles.activeTourInfo}>
                  <Text style={styles.activeTourTitle} numberOfLines={1}>
                    {post.location.name}
                  </Text>
                  <Text style={styles.activeTourDesc} numberOfLines={1}>
                    {post.location.address}
                  </Text>
                  <View style={styles.activeTourTags}>
                    <View style={styles.tagAvailable}>
                      <Text style={styles.tagAvailableText}>Disponible</Text>
                    </View>
                    <Text style={styles.tagUntil}>Jusqu'à {post.availableUntil}</Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
              </TouchableOpacity>
            ))}
          </View>

          {/* Reviews */}
          <View style={styles.card}>
            <View style={styles.activeTourHeader}>
              <Text style={styles.cardTitle}>Avis récents</Text>
              <TouchableOpacity>
                <Text style={styles.seeAllText}>Voir tout</Text>
              </TouchableOpacity>
            </View>
            {mockReviews.slice(0, 3).map((review, index) => (
              <View
                key={review.id}
                style={[
                  styles.reviewItem,
                  index === 2 ? { borderBottomWidth: 0 } : null,
                ]}
              >
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewUser}>{review.userName}</Text>
                  <View style={styles.starsRow}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Ionicons key={i} name="star" size={12} color="#FBBF24" />
                    ))}
                  </View>
                </View>
                <Text style={styles.reviewText}>{review.comment}</Text>
                <Text style={styles.reviewDate}>{review.date}</Text>
              </View>
            ))}
          </View>

          {/* Earnings */}
          <LinearGradient
            colors={['#1B8A7A', '#D2613B']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.card, styles.earningsCard]}
          >
            <View style={styles.activeTourHeader}>
              <Text style={styles.earningsTitle}>Gains ce mois</Text>
              <TouchableOpacity>
                <Text style={styles.earningsDetailLink}>Détails</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.earningsRow}>
              <Text style={styles.earningsAmount}>$1,247</Text>
              <Text style={styles.earningsCurrency}>USD</Text>
            </View>
            <View style={styles.progressRow}>
              <View style={styles.progressBarBg}>
                <View style={[styles.progressBarFill, { width: '73%' }]} />
              </View>
              <Text style={styles.progressPercent}>73%</Text>
            </View>
            <Text style={styles.progressSub}>de l'objectif mensuel ($1,700)</Text>
          </LinearGradient>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  scrollContent: { flexGrow: 1 },
  headerBackground: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 80,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF' },
  headerActions: { flexDirection: 'row', gap: 12 },
  iconBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
  },
  iconBadge: {
    position: 'absolute', top: -4, right: -4,
    backgroundColor: '#D2613B', borderRadius: 10,
    minWidth: 20, height: 20, alignItems: 'center', justifyContent: 'center',
  },
  iconBadgeText: { color: '#FFFFFF', fontSize: 10, fontWeight: 'bold' },
  contentContainer: { paddingHorizontal: 16, marginTop: -50 },
  card: {
    backgroundColor: '#FFFFFF', borderRadius: 24, padding: 20, marginBottom: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05, shadowRadius: 10, elevation: 4,
  },
  cardTitle: { fontSize: 16, fontWeight: '600', color: '#111827', marginBottom: 12 },
  profileCard: {
    backgroundColor: '#FFFFFF', borderRadius: 24, padding: 20, marginBottom: 20,
    shadowColor: '#000', shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1, shadowRadius: 16, elevation: 8,
  },
  profileInfoRow: { flexDirection: 'row', marginBottom: 20 },
  avatarWrap: { position: 'relative', marginRight: 16 },
  avatarImage: { width: 90, height: 90, borderRadius: 45, borderWidth: 4, borderColor: '#FFFFFF' },
  verifiedBadge: {
    position: 'absolute', bottom: 0, right: 0,
    backgroundColor: '#1B8A7A', width: 28, height: 28, borderRadius: 14,
    borderWidth: 3, borderColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center',
  },
  profileInfoText: { flex: 1, justifyContent: 'center' },
  userName: { fontSize: 22, fontWeight: '700', color: '#111827', marginBottom: 4 },
  userSubtitle: { fontSize: 14, color: '#6B7280', marginBottom: 12 },
  editBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: 8, paddingHorizontal: 16, borderRadius: 12, gap: 6,
  },
  editBtnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
  statsRow: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#F3F4F6', paddingTop: 16 },
  statBox: { flex: 1, alignItems: 'center' },
  statBorder: { borderLeftWidth: 1, borderRightWidth: 1, borderColor: '#F3F4F6' },
  statValueWrap: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 },
  statValue: { fontSize: 20, fontWeight: '700', color: '#111827', marginBottom: 4 },
  statLabel: { fontSize: 12, color: '#6B7280' },
  aboutText: { fontSize: 14, color: '#4B5563', lineHeight: 22, marginBottom: 16 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  infoText: { fontSize: 14, color: '#6B7280' },
  // Bookings card
  bookingsCard: { marginBottom: 20, borderRadius: 24, overflow: 'hidden' },
  bookingsCardGradient: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 20,
  },
  bookingsCardLeft: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  bookingsCardTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  bookingsCardSub: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 2 },
  // Active tours
  activeTourHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16,
  },
  activeCount: { fontSize: 13, fontWeight: '500', color: '#1B8A7A' },
  activeTourItem: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#F9FAFB', borderRadius: 16, padding: 12, marginBottom: 12,
  },
  activeTourImage: { width: 64, height: 64, borderRadius: 12, marginRight: 12 },
  activeTourInfo: { flex: 1, justifyContent: 'center' },
  activeTourTitle: { fontSize: 14, fontWeight: '600', color: '#111827', marginBottom: 2 },
  activeTourDesc: { fontSize: 12, color: '#6B7280', marginBottom: 6 },
  activeTourTags: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  tagAvailable: { backgroundColor: '#DCFCE7', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  tagAvailableText: { fontSize: 10, color: '#166534', fontWeight: '500' },
  tagUntil: { fontSize: 11, color: '#6B7280' },
  // Reviews
  seeAllText: { fontSize: 13, fontWeight: '500', color: '#1B8A7A' },
  reviewItem: { paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6', marginBottom: 16 },
  reviewHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  reviewUser: { fontSize: 14, fontWeight: '500', color: '#111827' },
  starsRow: { flexDirection: 'row', gap: 2 },
  reviewText: { fontSize: 13, color: '#4B5563', lineHeight: 18, marginBottom: 6 },
  reviewDate: { fontSize: 11, color: '#9CA3AF' },
  // Earnings
  earningsCard: { backgroundColor: '#1B8A7A', shadowColor: '#1B8A7A', shadowOpacity: 0.3 },
  earningsTitle: { fontSize: 16, fontWeight: '600', color: '#FFFFFF' },
  earningsDetailLink: { fontSize: 13, fontWeight: '500', color: 'rgba(255,255,255,0.9)' },
  earningsRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginBottom: 12 },
  earningsAmount: { fontSize: 36, fontWeight: 'bold', color: '#FFFFFF' },
  earningsCurrency: { fontSize: 14, color: 'rgba(255,255,255,0.8)' },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 6 },
  progressBarBg: {
    flex: 1, height: 8, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 4, overflow: 'hidden',
  },
  progressBarFill: { height: '100%', backgroundColor: '#FFFFFF', borderRadius: 4 },
  progressPercent: { fontSize: 14, fontWeight: '600', color: '#FFFFFF' },
  progressSub: { fontSize: 12, color: 'rgba(255,255,255,0.8)' },
});