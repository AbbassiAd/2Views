import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const CATEGORIES = [
  {
    id: 'hotel',
    label: 'Hôtels',
    icon: 'bed' as const,
    description: 'Découvrez nos riads, hôtels et resorts',
    colors: ['#1B8A7A', '#5FB3A3'] as [string, string],
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
    placeId: '1',
    placeType: 'hotel' as const,
  },
  {
    id: 'activity',
    label: 'Activités',
    icon: 'compass' as const,
    description: 'Explorez les expériences uniques au Maroc',
    colors: ['#D2613B', '#E89376'] as [string, string],
    image: 'https://images.unsplash.com/photo-1502933691298-84fc14542831?w=800',
    placeId: '2',
    placeType: 'activity' as const,
  },
];

export default function HomeScreen({ navigation }: any): React.JSX.Element {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.logoCircle}>
              <Ionicons name="location" size={28} color="#1B8A7A" />
            </View>
            <View style={styles.titleWrap}>
              <Text style={styles.title2V}>2V</Text>
              <Text style={styles.titleIews}>iews</Text>
            </View>
          </View>
          <Text style={styles.headerSubtitle}>
            Choisissez votre catégorie pour découvrir les postes
          </Text>
        </View>

        {/* Category Cards */}
        <View style={styles.categoriesContainer}>
          {CATEGORIES.map((category) => (
            <TouchableOpacity
              key={category.id}
              activeOpacity={0.8}
              style={styles.cardWrapper}
              onPress={() =>
                navigation.navigate('PlaceDetail', {
                  placeId: category.placeId,
                  placeType: category.placeType,
                })
              }
            >
              <ImageBackground
                source={{ uri: category.image }}
                style={styles.cardImage}
                imageStyle={styles.cardImageBorder}
              >
                <LinearGradient
                  colors={[category.colors[0] + 'CC', category.colors[1] + 'CC']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.cardOverlay}
                />

                <View style={styles.cardContent}>
                  <View style={styles.iconWrap}>
                    <Ionicons name={category.icon} size={32} color="#FFFFFF" />
                  </View>
                  <Text style={styles.cardLabel}>{category.label}</Text>
                  <Text style={styles.cardDesc}>{category.description}</Text>

                  <View style={styles.locationWrap}>
                    <Ionicons name="location-outline" size={14} color="#FFFFFF" />
                    <Text style={styles.locationText}>Partout au Maroc</Text>
                  </View>

                  <View style={styles.exploreBtn}>
                    <Text style={styles.exploreBtnText}>Explorer →</Text>
                  </View>
                </View>
              </ImageBackground>
            </TouchableOpacity>
          ))}
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Comment ça marche ?</Text>

          <View style={styles.infoStep}>
            <Text style={styles.infoStepNumber}>1.</Text>
            <Text style={styles.infoStepText}>Choisissez une catégorie (Hôtels ou Activités)</Text>
          </View>
          <View style={styles.infoStep}>
            <Text style={styles.infoStepNumber}>2.</Text>
            <Text style={styles.infoStepText}>Découvrez les postes des propriétaires et providers</Text>
          </View>
          <View style={styles.infoStep}>
            <Text style={styles.infoStepNumber}>3.</Text>
            <Text style={styles.infoStepText}>Contactez-les directement via la messagerie intégrée</Text>
          </View>
          <View style={styles.infoStep}>
            <Text style={styles.infoStepNumber}>4.</Text>
            <Text style={styles.infoStepText}>Réservez une visite vidéo en direct pour voir avant de réserver!</Text>
          </View>
        </View>

        {/* Link to Feed */}
        <TouchableOpacity
          style={styles.feedBtn}
          onPress={() => navigation.navigate('Explorer')}
        >
          <Ionicons name="images-outline" size={20} color="#1B8A7A" />
          <Text style={styles.feedBtnText}>Voir tous les postes (fil d'actualité)</Text>
        </TouchableOpacity>

        {/* Accès rapide Réservations */}
        <TouchableOpacity
          style={styles.bookingsBtn}
          onPress={() => navigation.navigate('MyBookings')}
        >
          <LinearGradient
            colors={['#1B8A7A15', '#D2613B10']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.bookingsBtnGradient}
          >
            <Ionicons name="calendar-outline" size={20} color="#1B8A7A" />
            <Text style={styles.bookingsBtnText}>Voir mes réservations</Text>
            <Ionicons name="chevron-forward" size={18} color="#1B8A7A" />
          </LinearGradient>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollContent: {
    flexGrow: 1,
  },
  // Header
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    borderBottomWidth: 4,
    borderBottomColor: '#D2613B',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    marginBottom: 24,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  logoCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1B8A7A15',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  titleWrap: {
    flexDirection: 'row',
  },
  title2V: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#D2613B',
  },
  titleIews: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1B8A7A',
  },
  headerSubtitle: {
    textAlign: 'center',
    fontSize: 14,
    color: '#4B5563',
  },
  // Categories
  categoriesContainer: {
    paddingHorizontal: 16,
    gap: 24,
  },
  cardWrapper: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 10,
  },
  cardImage: {
    width: '100%',
    height: 240,
    justifyContent: 'center',
  },
  cardImageBorder: {
    borderRadius: 24,
  },
  cardOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 24,
  },
  cardContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  cardLabel: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  cardDesc: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    marginBottom: 16,
  },
  locationWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 12,
  },
  locationText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  exploreBtn: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  exploreBtnText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  // Info Card
  infoCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 32,
    borderRadius: 20,
    padding: 24,
    borderWidth: 2,
    borderColor: 'rgba(95, 179, 163, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  infoStep: {
    flexDirection: 'row',
    marginBottom: 12,
    paddingRight: 16,
  },
  infoStepNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1B8A7A',
    marginRight: 8,
    width: 16,
  },
  infoStepText: {
    fontSize: 14,
    color: '#4B5563',
    flex: 1,
    lineHeight: 20,
  },
  // Feed Link
  feedBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    marginHorizontal: 16,
    marginTop: 24,
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  feedBtnText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#374151',
  },
  // Bookings button
  bookingsBtn: {
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 12,
    overflow: 'hidden',
  },
  bookingsBtnGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 10,
  },
  bookingsBtnText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#1B8A7A',
  },
});