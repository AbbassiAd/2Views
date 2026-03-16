import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Post } from '../data/mockData';

const { width } = Dimensions.get('window');

interface PostCardProps {
  post: Post;
  onPress: () => void;
  onBook: () => void;
}

export function PostCard({ post, onPress, onBook }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likesCount);

  const handleLike = () => {
    if (isLiked) {
      setLikesCount(likesCount - 1);
    } else {
      setLikesCount(likesCount + 1);
    }
    setIsLiked(!isLiked);
  };

  const getBadgeStyle = (type: string) => {
    switch (type) {
      case 'hotel':
        return { bg: '#E5F4F2', text: '#1B8A7A', label: 'Hébergement' };
      case 'restaurant':
        return { bg: '#FAEFEB', text: '#D2613B', label: 'Restaurant' };
      case 'activity':
        return { bg: '#EAF6F4', text: '#1B8A7A', label: 'Activité' };
      default:
        return { bg: '#F3F4F6', text: '#374151', label: type };
    }
  };

  const getUserBadge = (userType: string) => {
    switch (userType) {
      case 'owner':
        return { bg: '#1B8A7A', text: '#FFFFFF', label: 'Propriétaire' };
      case 'provider':
        return { bg: '#D2613B', text: '#FFFFFF', label: 'Provider' };
      default:
        return { bg: '#E5E7EB', text: '#374151', label: 'Voyageur' };
    }
  };

  const typeBadge = getBadgeStyle(post.location.type);
  const userBadge = getUserBadge(post.user.userType);

  return (
    <View style={styles.card}>
      <TouchableOpacity activeOpacity={0.9} onPress={onPress}>
        {/* Cover Image & Badges */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: post.photo }} style={styles.coverImage} />

          <View style={[styles.typeBadge, { backgroundColor: typeBadge.bg }]}>
            <Text style={[styles.typeBadgeText, { color: typeBadge.text }]}>
              {typeBadge.label}
            </Text>
          </View>

          {post.isAvailable && (
            <View style={styles.availableBadge}>
              <View style={styles.dot} />
              <Text style={styles.availableText}>Disponible</Text>
            </View>
          )}
        </View>

        <View style={styles.content}>
          {/* User Info */}
          <View style={styles.userRow}>
            <Image source={{ uri: post.user.avatar }} style={styles.avatar} />
            <View style={styles.userInfo}>
              <View style={styles.userNameRow}>
                <Text style={styles.userName}>{post.user.name}</Text>
                {post.user.verified && (
                  <Ionicons name="checkmark-circle" size={16} color="#1B8A7A" />
                )}
                <View style={[styles.roleBadge, { backgroundColor: userBadge.bg }]}>
                  <Text style={[styles.roleBadgeText, { color: userBadge.text }]}>
                    {userBadge.label}
                  </Text>
                </View>
              </View>

              <View style={styles.userStatsRow}>
                <Ionicons name="star" size={12} color="#FBBF24" />
                <Text style={styles.statsText}>{post.user.rating}</Text>
                <Text style={styles.dotSeparator}>•</Text>
                <Text style={styles.statsText}>{post.user.toursCompleted} tours</Text>
              </View>
            </View>
            <Text style={styles.timeText}>{post.createdAt}</Text>
          </View>

          {/* Post Info */}
          <Text style={styles.title}>{post.location.name}</Text>
          <View style={styles.addressRow}>
            <Ionicons name="location" size={14} color="#6B7280" />
            <Text style={styles.addressText}>{post.location.address}</Text>
          </View>

          <Text style={styles.description} numberOfLines={2}>
            {post.description}
          </Text>

          {/* Interaction Row */}
          <View style={styles.interactionRow}>
            <TouchableOpacity onPress={handleLike} style={styles.actionBtn}>
              <Ionicons
                name={isLiked ? 'heart' : 'heart-outline'}
                size={22}
                color={isLiked ? '#D2613B' : '#4B5563'}
              />
              <Text style={[styles.actionText, isLiked && styles.actionTextLiked]}>
                {likesCount}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionBtn}>
              <Ionicons name="chatbubble-outline" size={20} color="#4B5563" />
              <Text style={styles.actionText}>{post.commentsCount}</Text>
            </TouchableOpacity>
          </View>

          {/* Footer details */}
          <View style={styles.footerRow}>
            <View style={styles.footerDetails}>
              <Ionicons name="time-outline" size={16} color="#6B7280" />
              <Text style={styles.footerText}>{post.duration} min</Text>
            </View>

            <View style={styles.priceWrap}>
              <Text style={styles.price}>{post.price} DH</Text>
              <Text style={styles.untilText}>Jusqu'à {post.availableUntil}</Text>
            </View>

            <TouchableOpacity onPress={onBook} style={styles.bookBtn}>
              <Text style={styles.bookText}>Réserver</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: 220,
    resizeMode: 'cover',
  },
  typeBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  typeBadgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  availableBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#22C55E',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  dot: {
    width: 6,
    height: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 3,
    marginRight: 6,
  },
  availableText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    padding: 16,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#5FB3A3',
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
  },
  userNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  userName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  roleBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginLeft: 4,
  },
  roleBadgeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  userStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statsText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  dotSeparator: {
    fontSize: 12,
    color: '#9CA3AF',
    marginHorizontal: 4,
  },
  timeText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  addressText: {
    fontSize: 13,
    color: '#4B5563',
    marginLeft: 4,
  },
  description: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
    marginBottom: 16,
  },
  interactionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    marginBottom: 16,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    fontSize: 14,
    color: '#4B5563',
    fontWeight: '500',
  },
  actionTextLiked: {
    color: '#D2613B',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footerDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  footerText: {
    fontSize: 13,
    color: '#4B5563',
  },
  priceWrap: {
    alignItems: 'center',
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B8A7A',
  },
  untilText: {
    fontSize: 11,
    color: '#6B7280',
  },
  bookBtn: {
    backgroundColor: '#1B8A7A',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  bookText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
