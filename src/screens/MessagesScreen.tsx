import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { mockPosts, currentUser } from '../data/mockData';

type Props = NativeStackScreenProps<RootStackParamList, 'Messages'>;

export default function MessagesScreen({ route, navigation }: Props) {
  const { postId, providerName } = route.params;
  const post = mockPosts.find((p) => p.id === postId);

  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState(post?.messages ?? []);
  const [localMessages, setLocalMessages] = useState<
    { id: string; text: string; isMe: boolean; time: string }[]
  >([
    {
      id: 'init-1',
      text: 'Bonjour ! Je suis intéressé par votre visite. Est-elle toujours disponible ?',
      isMe: true,
      time: 'Il y a 2h',
    },
    {
      id: 'init-2',
      text: `Oui, bien sûr ! Je suis disponible jusqu'à ${post?.availableUntil ?? '18:00'}. Que souhaitez-vous voir en particulier ?`,
      isMe: false,
      time: 'Il y a 1h45',
    },
    {
      id: 'init-3',
      text: 'Je voudrais voir la chambre principale et la terrasse si possible.',
      isMe: true,
      time: 'Il y a 1h30',
    },
    {
      id: 'init-4',
      text: 'Parfait ! Je peux tout vous montrer. La vue depuis la terrasse est magnifique en ce moment !',
      isMe: false,
      time: 'Il y a 1h',
    },
  ]);

  const handleSend = () => {
    if (!newMessage.trim()) return;
    const msg = {
      id: `msg-${Date.now()}`,
      text: newMessage.trim(),
      isMe: true,
      time: 'À l\'instant',
    };
    setLocalMessages([...localMessages, msg]);
    setNewMessage('');

    // Réponse automatique simulée
    setTimeout(() => {
      const autoReply = {
        id: `msg-auto-${Date.now()}`,
        text: 'Merci pour votre message ! Je vous réponds dans quelques instants.',
        isMe: false,
        time: 'Il y a quelques secondes',
      };
      setLocalMessages((prev) => [...prev, autoReply]);
    }, 1500);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backCircle} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#111827" />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          {post?.user?.avatar ? (
            <Image source={{ uri: post.user.avatar }} style={styles.headerAvatar} />
          ) : (
            <View style={[styles.headerAvatar, { backgroundColor: '#E5E7EB', justifyContent: 'center', alignItems: 'center' }]}>
              <Ionicons name="person" size={20} color="#9CA3AF" />
            </View>
          )}
          <View>
            <Text style={styles.headerName}>{providerName}</Text>
            {post?.isAvailable && (
              <View style={styles.onlineRow}>
                <View style={styles.onlineDot} />
                <Text style={styles.onlineText}>Disponible maintenant</Text>
              </View>
            )}
          </View>
        </View>

        {post && (
          <TouchableOpacity
            style={styles.callBtn}
            onPress={() => navigation.navigate('Booking', { postId })}
          >
            <LinearGradient
              colors={['#1B8A7A', '#D2613B']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.callGradient}
            >
              <Ionicons name="videocam" size={18} color="#FFFFFF" />
            </LinearGradient>
          </TouchableOpacity>
        )}
      </View>

      {/* Context du post */}
      {post && (
        <TouchableOpacity
          style={styles.postContext}
          onPress={() => navigation.navigate('PostDetail', { postId })}
        >
          <Image source={{ uri: post.photo }} style={styles.postContextImage} />
          <View style={styles.postContextInfo}>
            <Text style={styles.postContextName} numberOfLines={1}>{post.location.name}</Text>
            <Text style={styles.postContextPrice}>{post.price} DH • {post.duration} min</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
        </TouchableOpacity>
      )}

      {/* Messages */}
      <ScrollView
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.dateLabel}>Aujourd'hui</Text>

        {localMessages.map((msg) => (
          <View
            key={msg.id}
            style={[styles.messageRow, msg.isMe && styles.messageRowRight]}
          >
            {!msg.isMe && (
              <Image
                source={{ uri: post?.user?.avatar ?? 'https://images.unsplash.com/photo-1560250097-0dc05a977884?w=100' }}
                style={styles.msgAvatar}
              />
            )}
            <View
              style={[
                styles.messageBubble,
                msg.isMe ? styles.messageBubbleMe : styles.messageBubbleOther,
              ]}
            >
              <Text style={[styles.messageText, msg.isMe && styles.messageTextMe]}>
                {msg.text}
              </Text>
              <Text style={[styles.messageTime, msg.isMe && styles.messageTimeMe]}>
                {msg.time}
              </Text>
            </View>
            {msg.isMe && (
              <Image
                source={{ uri: currentUser.avatar }}
                style={styles.msgAvatar}
              />
            )}
          </View>
        ))}

        <View style={{ height: 16 }} />
      </ScrollView>

      {/* Input zone */}
      <View style={styles.inputZone}>
        <TextInput
          style={styles.textInput}
          placeholder="Écrire un message..."
          placeholderTextColor="#9CA3AF"
          value={newMessage}
          onChangeText={setNewMessage}
          multiline
          maxLength={500}
        />
        <TouchableOpacity
          style={[styles.sendBtn, !newMessage.trim() && styles.sendBtnDisabled]}
          onPress={handleSend}
          disabled={!newMessage.trim()}
        >
          <LinearGradient
            colors={newMessage.trim() ? ['#1B8A7A', '#D2613B'] : ['#E5E7EB', '#E5E7EB']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.sendGradient}
          >
            <Ionicons name="send" size={18} color={newMessage.trim() ? '#FFFFFF' : '#9CA3AF'} />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? 56 : 44,
    paddingBottom: 12,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    gap: 12,
  },
  backCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCenter: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerAvatar: { width: 42, height: 42, borderRadius: 21, borderWidth: 2, borderColor: '#5FB3A3' },
  headerName: { fontSize: 15, fontWeight: '700', color: '#111827' },
  onlineRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 2 },
  onlineDot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: '#22C55E' },
  onlineText: { fontSize: 12, color: '#22C55E' },
  callBtn: { borderRadius: 20, overflow: 'hidden' },
  callGradient: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  // Post context
  postContext: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    gap: 12,
  },
  postContextImage: { width: 48, height: 40, borderRadius: 8, resizeMode: 'cover' },
  postContextInfo: { flex: 1 },
  postContextName: { fontSize: 13, fontWeight: '600', color: '#111827' },
  postContextPrice: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  // Messages
  messagesContent: { padding: 16 },
  dateLabel: { textAlign: 'center', fontSize: 12, color: '#9CA3AF', marginBottom: 16 },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 12,
    gap: 8,
  },
  messageRowRight: { flexDirection: 'row-reverse' },
  msgAvatar: { width: 32, height: 32, borderRadius: 16, flexShrink: 0 },
  messageBubble: {
    maxWidth: '72%',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
  },
  messageBubbleOther: {
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  messageBubbleMe: {
    backgroundColor: '#1B8A7A',
    borderBottomRightRadius: 4,
  },
  messageText: { fontSize: 14, color: '#111827', lineHeight: 20 },
  messageTextMe: { color: '#FFFFFF' },
  messageTime: { fontSize: 10, color: '#9CA3AF', marginTop: 4 },
  messageTimeMe: { color: 'rgba(255,255,255,0.7)', textAlign: 'right' },
  // Input
  inputZone: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: Platform.OS === 'ios' ? 28 : 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  textInput: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    color: '#111827',
    maxHeight: 100,
  },
  sendBtn: { borderRadius: 22, overflow: 'hidden', flexShrink: 0 },
  sendBtnDisabled: { opacity: 0.6 },
  sendGradient: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
});
