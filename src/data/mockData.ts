export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  toursCompleted: number;
  verified: boolean;
  userType: 'traveler' | 'owner' | 'provider';
}

export interface Comment {
  id: string;
  user: User;
  text: string;
  createdAt: string;
  likes: number;
}

export interface Message {
  id: string;
  user: User;
  text: string;
  createdAt: string;
  isCurrentUser: boolean;
}

export interface LiveProvider {
  id: string;
  user: User;
  availableUntil: string;
  price: number;
  duration: number;
  isAvailable: boolean;
  description: string;
  createdAt: string;
}

export interface Booking {
  id: string;
  liveProviderId: string;
  provider: LiveProvider;
  place: Place;
  bookedBy: User;
  status: 'pending' | 'live_started' | 'completed' | 'cancelled';
  paymentStatus: 'pending' | 'completed' | 'refunded';
  totalAmount: number;
  serviceFee: number;
  bookingDate: string;
  scheduledTime?: string;
  liveSessionId?: string;
}

export interface LiveSession {
  id: string;
  bookingId: string;
  creatorId: string;
  status: 'waiting' | 'live' | 'ended';
  startedAt?: string;
  endedAt?: string;
  participants: string[];
  viewersCount: number;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'live_started' | 'booking_confirmed' | 'live_ended' | 'payment_completed';
  title: string;
  message: string;
  bookingId?: string;
  liveSessionId?: string;
  read: boolean;
  createdAt: string;
}

export interface RoomType {
  id: string;
  name: string;
  description: string;
  capacity: number;
  size: string;
  beds: string;
  price: number;
  amenities: string[];
  photos: string[];
  availableRooms: number;
}

export interface HotelReservation {
  id: string;
  hotelId: string;
  hotelName: string;
  roomType: RoomType;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkInDate: string;
  checkOutDate: string;
  numberOfGuests: number;
  numberOfNights: number;
  roomPrice: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  paymentStatus: 'pending' | 'completed' | 'refunded';
  bookingDate: string;
  specialRequests?: string;
}

export interface Place {
  id: string;
  name: string;
  type: 'hotel' | 'activity';
  category?: string;
  address: string;
  city: string;
  description: string;
  photos: string[];
  rating: number;
  reviewsCount: number;
  amenities?: string[];
  priceRange?: string;
  liveProviders: LiveProvider[];
  reviews: Review[];
}

export interface Post {
  id: string;
  user: User;
  placeId: string;
  location: {
    name: string;
    type: 'hotel' | 'restaurant' | 'activity';
    address: string;
  };
  description: string;
  photo: string;
  availableUntil: string;
  price: number;
  duration: number;
  isAvailable: boolean;
  createdAt: string;
  comments?: Comment[];
  commentsCount: number;
  likesCount: number;
  messages?: Message[];
}

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1613056711000-0a74fc9f31a8?w=400',
    rating: 4.9,
    toursCompleted: 127,
    verified: true,
    userType: 'owner',
  },
  {
    id: '2',
    name: 'Marco Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1664312572933-0563f14484a1?w=400',
    rating: 4.8,
    toursCompleted: 89,
    verified: true,
    userType: 'provider',
  },
  {
    id: '3',
    name: 'Emma Chen',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
    rating: 5.0,
    toursCompleted: 215,
    verified: true,
    userType: 'traveler',
  },
  {
    id: '4',
    name: 'Alex Thompson',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    rating: 4.7,
    toursCompleted: 56,
    verified: true,
    userType: 'provider',
  },
  {
    id: '5',
    name: 'Fatima El Amrani',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    rating: 5.0,
    toursCompleted: 189,
    verified: true,
    userType: 'owner',
  },
  {
    id: '6',
    name: 'Hassan Benkirane',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    rating: 4.9,
    toursCompleted: 142,
    verified: true,
    userType: 'provider',
  },
];

export const mockPosts: Post[] = [
  {
    id: '1',
    user: mockUsers[0],
    placeId: '1',
    location: {
      name: 'Riad Dar Anika - Marrakech',
      type: 'hotel',
      address: 'Médina, Marrakech',
    },
    description: 'Je séjourne dans ce magnifique riad traditionnel! Je peux vous montrer les chambres avec vue sur le patio, la terrasse panoramique et les salons marocains authentiques.',
    photo: 'https://images.unsplash.com/photo-1729673766564-618fce6c835e?w=800',
    availableUntil: '18:30',
    price: 8,
    duration: 10,
    isAvailable: true,
    createdAt: 'Il y a 2h',
    commentsCount: 3,
    likesCount: 5,
    messages: [],
  },
  {
    id: '2',
    user: mockUsers[1],
    placeId: '2',
    location: {
      name: 'Plage d\'Agadir - Activités Nautiques',
      type: 'activity',
      address: 'Agadir, Maroc',
    },
    description: 'Je viens de faire du jet ski ici! L\'équipement est neuf et les moniteurs sont professionnels. Je peux vous montrer la plage, les installations et le magnifique coucher de soleil.',
    photo: 'https://images.unsplash.com/photo-1759742770495-de06a725875f?w=800',
    availableUntil: '17:00',
    price: 5,
    duration: 10,
    isAvailable: true,
    createdAt: 'Il y a 45m',
    commentsCount: 2,
    likesCount: 4,
    messages: [],
  },
  {
    id: '3',
    user: mockUsers[2],
    placeId: '3',
    location: {
      name: 'Restaurant Sky 28 - Casablanca',
      type: 'restaurant',
      address: 'Twin Center, Casablanca',
    },
    description: 'Je dîne avec une vue incroyable sur Casablanca! Je peux vous montrer l\'ambiance, le menu fusion marocain-international et la vue panoramique à 360°.',
    photo: 'https://images.unsplash.com/photo-1756397341241-d4238b14c2db?w=800',
    availableUntil: '20:00',
    price: 7,
    duration: 10,
    isAvailable: true,
    createdAt: 'Il y a 1h',
    commentsCount: 1,
    likesCount: 3,
    messages: [],
  },
  {
    id: '4',
    user: mockUsers[3],
    placeId: '4',
    location: {
      name: 'Plongée à Dakhla',
      type: 'activity',
      address: 'Dakhla, Maroc',
    },
    description: 'Je vais plonger dans les eaux cristallines de Dakhla! Je peux vous montrer le centre de plongée, la qualité de l\'équipement et la beauté des fonds marins.',
    photo: 'https://images.unsplash.com/photo-1580128789542-d484253e94a3?w=800',
    availableUntil: '16:30',
    price: 10,
    duration: 15,
    isAvailable: true,
    createdAt: 'Il y a 30m',
    commentsCount: 0,
    likesCount: 2,
    messages: [],
  },
  {
    id: '5',
    user: mockUsers[0],
    placeId: '5',
    location: {
      name: 'Randonnée Vallée d\'Imlil',
      type: 'activity',
      address: 'Atlas, près de Marrakech',
    },
    description: 'Au départ de ce sentier magnifique dans l\'Atlas! Je peux vous montrer le niveau de difficulté, les vues spectaculaires et les villages berbères. Météo parfaite aujourd\'hui!',
    photo: 'https://images.unsplash.com/photo-1595368062405-e4d7840cba14?w=800',
    availableUntil: '15:00',
    price: 6,
    duration: 10,
    isAvailable: true,
    createdAt: 'Il y a 3h',
    commentsCount: 4,
    likesCount: 6,
    messages: [],
  },
  {
    id: '6',
    user: mockUsers[1],
    placeId: '6',
    location: {
      name: 'Médina de Fès - Visite Culturelle',
      type: 'activity',
      address: 'Fès el-Bali, Fès',
    },
    description: 'J\'explore la plus grande médina du monde! Je peux vous faire une visite virtuelle des souks, des tanneries, et partager les meilleurs conseils pour visiter.',
    photo: 'https://images.unsplash.com/photo-1759862301680-c912f894cc9a?w=800',
    availableUntil: '19:00',
    price: 5,
    duration: 10,
    isAvailable: true,
    createdAt: 'Il y a 20m',
    commentsCount: 1,
    likesCount: 3,
    messages: [],
  },
  {
    id: '7',
    user: mockUsers[4],
    placeId: '7',
    location: {
      name: 'Hotel Sofitel Casablanca Tour Blanche',
      type: 'hotel',
      address: 'Casablanca, Maroc',
    },
    description: 'Propriétaire de cet hôtel 5 étoiles moderne. Je peux vous faire visiter nos suites avec vue sur l\'océan, le spa, la piscine et nos restaurants gastronomiques.',
    photo: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
    availableUntil: '21:00',
    price: 12,
    duration: 15,
    isAvailable: true,
    createdAt: 'Il y a 1h',
    commentsCount: 5,
    likesCount: 8,
    messages: [],
  },
  {
    id: '8',
    user: mockUsers[5],
    placeId: '8',
    location: {
      name: 'Riad Yasmine - Fès',
      type: 'hotel',
      address: 'Médina, Fès',
    },
    description: 'Guide local et partenaire de ce riad authentique. Je connais chaque recoin! Je peux vous montrer l\'architecture traditionnelle, les chambres décorées et la terrasse avec vue sur la médina.',
    photo: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
    availableUntil: '19:30',
    price: 7,
    duration: 10,
    isAvailable: true,
    createdAt: 'Il y a 30m',
    commentsCount: 2,
    likesCount: 4,
    messages: [],
  },
  {
    id: '9',
    user: mockUsers[3],
    placeId: '9',
    location: {
      name: 'Kitesurf Dakhla - Dragon Island',
      type: 'activity',
      address: 'Dakhla, Maroc',
    },
    description: 'Provider certifié de kitesurf! Conditions parfaites aujourd\'hui. Je peux vous montrer notre centre, l\'équipement et les spots selon votre niveau.',
    photo: 'https://images.unsplash.com/photo-1502933691298-84fc14542831?w=800',
    availableUntil: '18:00',
    price: 9,
    duration: 12,
    isAvailable: true,
    createdAt: 'Il y a 40m',
    commentsCount: 3,
    likesCount: 7,
    messages: [],
  },
  {
    id: '10',
    user: mockUsers[4],
    placeId: '10',
    location: {
      name: 'Mazagan Beach Resort - El Jadida',
      type: 'hotel',
      address: 'El Jadida, Maroc',
    },
    description: 'Mon resort de luxe face à l\'océan Atlantique. Je vous montrerai notre plage privée, le casino, le golf 18 trous et nos villas avec piscine privée.',
    photo: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
    availableUntil: '20:00',
    price: 15,
    duration: 20,
    isAvailable: true,
    createdAt: 'Il y a 2h',
    commentsCount: 6,
    likesCount: 10,
    messages: [],
  },
];

export const mockComments: Comment[] = [
  {
    id: '1',
    user: mockUsers[0],
    text: 'Sarah was amazing! She showed me everything I needed to see at the resort before booking. Saved me from a bad decision!',
    createdAt: 'Feb 20, 2026',
    likes: 5,
  },
  {
    id: '2',
    user: mockUsers[1],
    text: 'Very helpful and professional. The live tour gave me confidence to book my trip. Highly recommend!',
    createdAt: 'Feb 18, 2026',
    likes: 4,
  },
  {
    id: '3',
    user: mockUsers[2],
    text: 'Good experience overall. Connection was clear and got all my questions answered.',
    createdAt: 'Feb 15, 2026',
    likes: 3,
  },
  {
    id: '4',
    user: mockUsers[3],
    text: 'Incredible service! This is the future of travel planning. No more fake reviews!',
    createdAt: 'Feb 12, 2026',
    likes: 2,
  },
];

export const mockReviews: Review[] = [
  {
    id: '1',
    userName: 'Sarah Johnson',
    rating: 4.9,
    comment: 'Sarah was amazing! She showed me everything I needed to see at the resort before booking. Saved me from a bad decision!',
    date: 'Feb 20, 2026',
  },
  {
    id: '2',
    userName: 'Marco Rodriguez',
    rating: 4.8,
    comment: 'Very helpful and professional. The live tour gave me confidence to book my trip. Highly recommend!',
    date: 'Feb 18, 2026',
  },
  {
    id: '3',
    userName: 'Emma Chen',
    rating: 5.0,
    comment: 'Good experience overall. Connection was clear and got all my questions answered.',
    date: 'Feb 15, 2026',
  },
  {
    id: '4',
    userName: 'Alex Thompson',
    rating: 4.7,
    comment: 'Incredible service! This is the future of travel planning. No more fake reviews!',
    date: 'Feb 12, 2026',
  },
];

export const currentUser: User = {
  id: '1',
  name: 'Sarah Johnson',
  avatar: 'https://images.unsplash.com/photo-1613056711000-0a74fc9f31a8?w=400',
  rating: 4.9,
  toursCompleted: 127,
  verified: true,
  userType: 'owner',
};

// Hotels data
export const mockHotels: Place[] = [
  {
    id: '1',
    name: 'Kasbah Aït Benhaddou',
    type: 'hotel',
    category: 'Kasbah Traditionnelle',
    address: 'Ksar Aït Benhaddou',
    city: 'Ouarzazate',
    description: 'Kasbah authentique au cœur du site UNESCO d\'Aït Benhaddou. Vue imprenable sur la vallée, architecture en pisé traditionnelle, terrasse panoramique et chambres décorées à la berbère. Expérience unique dans un décor de cinéma.',
    photos: [
      'https://images.unsplash.com/photo-1624802357760-5e1fdc9def34?w=800',
      'https://images.unsplash.com/photo-1757163591994-f1ac60df6d51?w=800',
      'https://images.unsplash.com/photo-1770872938037-390c2f1a987f?w=800',
    ],
    rating: 4.9,
    reviewsCount: 456,
    amenities: ['WiFi gratuit', 'Terrasse panoramique', 'Vue sur la kasbah', 'Petit déjeuner berbère', 'Piscine'],
    priceRange: '$$$',
    liveProviders: [
      {
        id: '1',
        user: mockUsers[0],
        availableUntil: '18:30',
        price: 120,
        duration: 10,
        isAvailable: true,
        description: 'Propriétaire - Je vous montre les chambres, la terrasse et la vue sur le ksar',
        createdAt: 'Il y a 2h',
      },
      {
        id: '2',
        user: mockUsers[5],
        availableUntil: '20:00',
        price: 85,
        duration: 10,
        isAvailable: true,
        description: 'Guide local - Visite complète de la kasbah et conseils sur la région',
        createdAt: 'Il y a 1h',
      },
    ],
    reviews: mockReviews.slice(0, 2),
  },
  {
    id: '7',
    name: 'Hôtel du Désert Merzouga',
    type: 'hotel',
    category: 'Hôtel Luxe Désert',
    address: 'Route des Dunes, Erg Chebbi',
    city: 'Merzouga',
    description: 'Hôtel de charme face aux dunes de l\'Erg Chebbi. Chambres avec vue sur le désert, piscine extérieure, restaurant traditionnel et excursions dans les dunes. Couchers de soleil spectaculaires garantis.',
    photos: [
      'https://images.unsplash.com/photo-1518770503887-693a00951e1a?w=800',
      'https://images.unsplash.com/photo-1706553109150-b1d60a4a3cd1?w=800',
      'https://images.unsplash.com/photo-1663167529628-4050fc9a15f7?w=800',
    ],
    rating: 4.8,
    reviewsCount: 687,
    amenities: ['Piscine vue désert', 'Restaurant berbère', 'Terrasse panoramique', 'Excursions dunes', 'WiFi', 'Parking'],
    priceRange: '$$$',
    liveProviders: [
      {
        id: '7',
        user: mockUsers[4],
        availableUntil: '21:00',
        price: 150,
        duration: 15,
        isAvailable: true,
        description: 'Propriétaire - Visite des chambres, piscine et vue sur les dunes de sable',
        createdAt: 'Il y a 1h',
      },
    ],
    reviews: mockReviews.slice(1, 3),
  },
  {
    id: '8',
    name: 'Riad Gorges du Todra',
    type: 'hotel',
    category: 'Riad Boutique',
    address: 'Gorges du Todra',
    city: 'Tinghir',
    description: 'Riad niché au pied des spectaculaires Gorges du Todra. Architecture traditionnelle restaurée, jardin avec vue sur les falaises, chambres confortables et accès direct aux sentiers de randonnée.',
    photos: [
      'https://images.unsplash.com/photo-1553523291-8bac4d75344d?w=800',
      'https://images.unsplash.com/photo-1552646399-47ca00163a2a?w=800',
      'https://images.unsplash.com/photo-1770872938037-390c2f1a987f?w=800',
    ],
    rating: 4.7,
    reviewsCount: 298,
    amenities: ['Jardin panoramique', 'Petit déjeuner marocain', 'WiFi', 'Vue sur gorges', 'Guides randonnée'],
    priceRange: '$$',
    liveProviders: [
      {
        id: '8',
        user: mockUsers[5],
        availableUntil: '19:30',
        price: 95,
        duration: 10,
        isAvailable: true,
        description: 'Guide partenaire - Vue sur les gorges et chambres traditionnelles',
        createdAt: 'Il y a 30m',
      },
    ],
    reviews: mockReviews.slice(0, 2),
  },
  {
    id: '10',
    name: 'Kasbah Drâa Zagora',
    type: 'hotel',
    category: 'Kasbah de Luxe',
    address: 'Vallée du Drâa',
    city: 'Zagora',
    description: 'Kasbah de luxe dans la mythique vallée du Drâa. Piscine avec palmeraie, suites spacieuses, restaurant gastronomique marocain et excursions désert. Point de départ idéal pour le Sahara.',
    photos: [
      'https://images.unsplash.com/photo-1677836383149-ef65c8f7e539?w=800',
      'https://images.unsplash.com/photo-1757525473766-baaa65115166?w=800',
      'https://images.unsplash.com/photo-1757163591994-f1ac60df6d51?w=800',
    ],
    rating: 4.9,
    reviewsCount: 534,
    amenities: ['Piscine palmeraie', 'Restaurant gastronomique', 'Spa', 'Excursions désert', 'WiFi', 'Suites luxe'],
    priceRange: '$$$$',
    liveProviders: [
      {
        id: '10',
        user: mockUsers[4],
        availableUntil: '20:00',
        price: 180,
        duration: 20,
        isAvailable: true,
        description: 'Propriétaire - Visite complète : suites, piscine, palmeraie et vue désert',
        createdAt: 'Il y a 2h',
      },
      {
        id: '11',
        user: mockUsers[1],
        availableUntil: '19:00',
        price: 120,
        duration: 15,
        isAvailable: true,
        description: 'Provider - Focus sur les excursions désert et activités',
        createdAt: 'Il y a 45m',
      },
    ],
    reviews: mockReviews,
  },
];

// Activities data
export const mockActivities: Place[] = [
  {
    id: '2',
    name: 'Excursion Dunes de Merzouga',
    type: 'activity',
    category: 'Safari Désert',
    address: 'Erg Chebbi',
    city: 'Merzouga',
    description: 'Safari dans les dunes légendaires de l\'Erg Chebbi. Balade à dos de dromadaire au coucher du soleil, nuit en camp berbère luxueux sous les étoiles. Quad et sandboarding disponibles.',
    photos: [
      'https://images.unsplash.com/photo-1518770503887-693a00951e1a?w=800',
      'https://images.unsplash.com/photo-1759655161894-391de91f848b?w=800',
      'https://images.unsplash.com/photo-1663167529628-4050fc9a15f7?w=800',
    ],
    rating: 5.0,
    reviewsCount: 892,
    amenities: ['Dromadaires', 'Quad', 'Sandboard', 'Camp berbère', 'Repas inclus', 'Guides locaux'],
    priceRange: '$$$',
    liveProviders: [
      {
        id: '3',
        user: mockUsers[1],
        availableUntil: '17:00',
        price: 250,
        duration: 15,
        isAvailable: true,
        description: 'Guide berbère - Je vous montre les dunes, les dromadaires et le camp',
        createdAt: 'Il y a 45m',
      },
    ],
    reviews: mockReviews.slice(1, 3),
  },
  {
    id: '4',
    name: 'Visite Kasbah Aït Benhaddou',
    type: 'activity',
    category: 'Visite Culturelle',
    address: 'Ksar Aït Benhaddou',
    city: 'Ouarzazate',
    description: 'Découverte du site UNESCO d\'Aït Benhaddou avec guide expert. Architecture en pisé, histoire des kasbahs, lieux de tournage de Game of Thrones et Gladiator. Vue panoramique exceptionnelle.',
    photos: [
      'https://images.unsplash.com/photo-1624802357760-5e1fdc9def34?w=800',
      'https://images.unsplash.com/photo-1757163591994-f1ac60df6d51?w=800',
      'https://images.unsplash.com/photo-1560789590-ee4cc7125967?w=800',
    ],
    rating: 4.9,
    reviewsCount: 673,
    amenities: ['Guide expert', 'Visite complète ksar', 'Histoire cinéma', 'Vue panoramique', 'Thé berbère'],
    priceRange: '$$',
    liveProviders: [
      {
        id: '4',
        user: mockUsers[3],
        availableUntil: '16:30',
        price: 120,
        duration: 15,
        isAvailable: true,
        description: 'Guide local - Visite du ksar et anecdotes de tournage',
        createdAt: 'Il y a 30m',
      },
    ],
    reviews: mockReviews.slice(2, 4),
  },
  {
    id: '5',
    name: 'Randonnée Gorges du Todra',
    type: 'activity',
    category: 'Trekking Nature',
    address: 'Gorges du Todra',
    city: 'Tinghir',
    description: 'Randonnée dans les spectaculaires Gorges du Todra aux falaises de 300m. Différents niveaux disponibles, paysages à couper le souffle, oasis et villages berbères authentiques.',
    photos: [
      'https://images.unsplash.com/photo-1553523291-8bac4d75344d?w=800',
      'https://images.unsplash.com/photo-1552646399-47ca00163a2a?w=800',
      'https://images.unsplash.com/photo-1560789590-ee4cc7125967?w=800',
    ],
    rating: 4.8,
    reviewsCount: 521,
    amenities: ['Guide de montagne', 'Tous niveaux', 'Villages berbères', 'Déjeuner traditionnel', 'Transport'],
    priceRange: '$$',
    liveProviders: [
      {
        id: '5',
        user: mockUsers[0],
        availableUntil: '15:00',
        price: 95,
        duration: 12,
        isAvailable: true,
        description: 'Guide montagne - Je vous montre les gorges et sentiers',
        createdAt: 'Il y a 3h',
      },
      {
        id: '6',
        user: mockUsers[3],
        availableUntil: '16:00',
        price: 110,
        duration: 15,
        isAvailable: true,
        description: 'Guide expert - Focus sur géologie et nature',
        createdAt: 'Il y a 1h',
      },
    ],
    reviews: mockReviews,
  },
  {
    id: '6',
    name: 'Safari Désert Zagora',
    type: 'activity',
    category: 'Excursion Désert',
    address: 'Vallée du Drâa',
    city: 'Zagora',
    description: 'Exploration de la vallée du Drâa et du désert de Zagora. Palmeraies luxuriantes, villages fortifiés, oasis cachées et nuit dans le désert. Porte du Sahara.',
    photos: [
      'https://images.unsplash.com/photo-1677836383149-ef65c8f7e539?w=800',
      'https://images.unsplash.com/photo-1757525473766-baaa65115166?w=800',
      'https://images.unsplash.com/photo-1663167529628-4050fc9a15f7?w=800',
    ],
    rating: 4.7,
    reviewsCount: 456,
    amenities: ['4x4', 'Dromadaires', 'Camp désert', 'Repas berbères', 'Guide local', 'Astronomie'],
    priceRange: '$$$',
    liveProviders: [
      {
        id: '12',
        user: mockUsers[1],
        availableUntil: '19:00',
        price: 180,
        duration: 15,
        isAvailable: true,
        description: 'Guide désert - Visite de la vallée et du camp',
        createdAt: 'Il y a 20m',
      },
    ],
    reviews: mockReviews.slice(0, 3),
  },
  {
    id: '9',
    name: 'Visite Studios Atlas Ouarzazate',
    type: 'activity',
    category: 'Visite Culturelle',
    address: 'Route de Marrakech, Studios Atlas',
    city: 'Ouarzazate',
    description: 'Visite des célèbres Studios Atlas, Hollywood de l\'Afrique. Décors de films mythiques, musée du cinéma, costumes et accessoires de tournage. Découvrez les secrets du 7ème art.',
    photos: [
      'https://images.unsplash.com/photo-1757163591994-f1ac60df6d51?w=800',
      'https://images.unsplash.com/photo-1624802357760-5e1fdc9def34?w=800',
      'https://images.unsplash.com/photo-1770872938037-390c2f1a987f?w=800',
    ],
    rating: 4.6,
    reviewsCount: 389,
    amenities: ['Guide cinéma', 'Musée', 'Décors films', 'Photos souvenirs', 'Boutique'],
    priceRange: '$$',
    liveProviders: [
      {
        id: '9',
        user: mockUsers[3],
        availableUntil: '18:00',
        price: 85,
        duration: 12,
        isAvailable: true,
        description: 'Guide studios - Visite complète et anecdotes de tournages',
        createdAt: 'Il y a 40m',
      },
      {
        id: '13',
        user: mockUsers[5],
        availableUntil: '17:30',
        price: 75,
        duration: 10,
        isAvailable: true,
        description: 'Provider - Focus sur l\'histoire du cinéma à Ouarzazate',
        createdAt: 'Il y a 2h',
      },
    ],
    reviews: mockReviews,
  },
];

// Mock Bookings
export const mockBookings: Booking[] = [
  {
    id: 'booking-1',
    liveProviderId: '1',
    provider: mockHotels[0].liveProviders[0],
    place: mockHotels[0],
    bookedBy: currentUser,
    status: 'pending',
    paymentStatus: 'pending',
    totalAmount: 9,
    serviceFee: 1,
    bookingDate: '2026-02-28T10:30:00',
    scheduledTime: '18:00',
  },
  {
    id: 'booking-2',
    liveProviderId: '7',
    provider: mockHotels[1].liveProviders[0],
    place: mockHotels[1],
    bookedBy: currentUser,
    status: 'live_started',
    paymentStatus: 'pending',
    totalAmount: 13,
    serviceFee: 1,
    bookingDate: '2026-02-28T09:15:00',
    scheduledTime: '14:30',
    liveSessionId: 'session-1',
  },
  {
    id: 'booking-3',
    liveProviderId: '5',
    provider: mockActivities[2].liveProviders[0],
    place: mockActivities[2],
    bookedBy: currentUser,
    status: 'completed',
    paymentStatus: 'completed',
    totalAmount: 7,
    serviceFee: 1,
    bookingDate: '2026-02-27T14:00:00',
    scheduledTime: '15:00',
    liveSessionId: 'session-2',
  },
];

// Mock Live Sessions
export const mockLiveSessions: LiveSession[] = [
  {
    id: 'session-1',
    bookingId: 'booking-2',
    creatorId: '5', // Fatima El Amrani (owner)
    status: 'live',
    startedAt: '2026-02-28T14:30:00',
    participants: ['1', '2', '3'],
    viewersCount: 3,
  },
  {
    id: 'session-2',
    bookingId: 'booking-3',
    creatorId: '1', // Sarah Johnson
    status: 'ended',
    startedAt: '2026-02-27T15:00:00',
    endedAt: '2026-02-27T15:10:00',
    participants: ['1', '4'],
    viewersCount: 2,
  },
];

// Mock Notifications
export const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    userId: '1',
    type: 'live_started',
    title: '🔴 Live démarré !',
    message: 'Fatima El Amrani a démarré son live au Sofitel Casablanca. Rejoignez maintenant !',
    bookingId: 'booking-2',
    liveSessionId: 'session-1',
    read: false,
    createdAt: 'Il y a 5 min',
  },
  {
    id: 'notif-2',
    userId: '1',
    type: 'booking_confirmed',
    title: '✅ Réservation confirmée',
    message: 'Votre réservation pour le live au Riad Dar Anika est confirmée. Paiement en attente.',
    bookingId: 'booking-1',
    read: true,
    createdAt: 'Il y a 2h',
  },
  {
    id: 'notif-3',
    userId: '1',
    type: 'payment_completed',
    title: '💳 Paiement effectué',
    message: 'Votre paiement de $7.00 pour le live à la Vallée d\'Imlil a été confirmé.',
    bookingId: 'booking-3',
    read: true,
    createdAt: 'Hier',
  },
];

// Mock room types for hotels
export const mockRoomTypes: { [hotelId: string]: RoomType[] } = {
  '1': [ // Riad Dar Anika
    {
      id: 'room-1-1',
      name: 'Chambre Standard',
      description: 'Chambre confortable avec vue sur le patio central. Décoration traditionnelle marocaine.',
      capacity: 2,
      size: '20 m²',
      beds: '1 lit double ou 2 lits simples',
      price: 80,
      amenities: ['WiFi', 'Climatisation', 'Salle de bain privée', 'Petit déjeuner inclus', 'Coffre-fort'],
      photos: [
        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
      ],
      availableRooms: 3,
    },
    {
      id: 'room-1-2',
      name: 'Suite Prestige',
      description: 'Suite spacieuse avec salon privé et vue sur la terrasse. Décoration luxueuse artisanale.',
      capacity: 3,
      size: '35 m²',
      beds: '1 lit king size + canapé-lit',
      price: 150,
      amenities: ['WiFi', 'Climatisation', 'Salon privé', 'Baignoire', 'Petit déjeuner inclus', 'Service en chambre'],
      photos: [
        'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
      ],
      availableRooms: 2,
    },
    {
      id: 'room-1-3',
      name: 'Chambre Familiale',
      description: 'Chambre spacieuse idéale pour les familles. Vue sur le patio et terrasse accessible.',
      capacity: 4,
      size: '30 m²',
      beds: '1 lit double + 2 lits simples',
      price: 120,
      amenities: ['WiFi', 'Climatisation', 'Salle de bain familiale', 'Petit déjeuner inclus', 'Espace enfants'],
      photos: [
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
      ],
      availableRooms: 2,
    },
  ],
  '7': [ // Sofitel Casablanca
    {
      id: 'room-7-1',
      name: 'Chambre Supérieure',
      description: 'Chambre moderne et élégante avec vue sur la ville. Design contemporain et confort 5 étoiles.',
      capacity: 2,
      size: '30 m²',
      beds: '1 lit king size',
      price: 200,
      amenities: ['WiFi', 'Climatisation', 'TV satellite', 'Minibar', 'Coffre-fort', 'Bureau'],
      photos: [
        'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      ],
      availableRooms: 5,
    },
    {
      id: 'room-7-2',
      name: 'Suite Vue Océan',
      description: 'Suite luxueuse avec vue panoramique sur l\'océan Atlantique. Salon séparé et balcon privé.',
      capacity: 3,
      size: '55 m²',
      beds: '1 lit king size',
      price: 350,
      amenities: ['WiFi', 'Climatisation', 'Salon séparé', 'Balcon', 'Baignoire jacuzzi', 'Machine Nespresso', 'Service en chambre 24h'],
      photos: [
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      ],
      availableRooms: 3,
    },
    {
      id: 'room-7-3',
      name: 'Suite Présidentielle',
      description: 'Suite exceptionnelle avec terrasse privée, salon, salle à manger et service majordome.',
      capacity: 4,
      size: '120 m²',
      beds: '1 lit king size + 1 chambre d\'appoint',
      price: 800,
      amenities: ['WiFi', 'Climatisation', 'Terrasse privée', 'Salon', 'Salle à manger', 'Cuisine', 'Service majordome', 'Spa privatif'],
      photos: [
        'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      ],
      availableRooms: 1,
    },
  ],
  '8': [ // Riad Yasmine Fès
    {
      id: 'room-8-1',
      name: 'Chambre Confort',
      description: 'Chambre traditionnelle avec décoration authentique et vue sur le patio fleuri.',
      capacity: 2,
      size: '18 m²',
      beds: '1 lit double',
      price: 70,
      amenities: ['WiFi', 'Climatisation', 'Décoration artisanale', 'Petit déjeuner inclus', 'Linge fait main'],
      photos: [
        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
      ],
      availableRooms: 4,
    },
    {
      id: 'room-8-2',
      name: 'Suite Terrasse',
      description: 'Suite avec accès privé à la terrasse panoramique. Vue imprenable sur la médina de Fès.',
      capacity: 2,
      size: '25 m²',
      beds: '1 lit queen size',
      price: 110,
      amenities: ['WiFi', 'Climatisation', 'Terrasse privée', 'Cheminée', 'Petit déjeuner inclus', 'Thé de bienvenue'],
      photos: [
        'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
      ],
      availableRooms: 2,
    },
  ],
  '10': [ // Mazagan Beach Resort
    {
      id: 'room-10-1',
      name: 'Chambre Deluxe',
      description: 'Chambre élégante avec balcon et vue sur les jardins ou la piscine.',
      capacity: 2,
      size: '40 m²',
      beds: '1 lit king size ou 2 lits doubles',
      price: 250,
      amenities: ['WiFi', 'Climatisation', 'Balcon', 'TV satellite', 'Coffre-fort', 'Accès spa'],
      photos: [
        'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800',
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
      ],
      availableRooms: 8,
    },
    {
      id: 'room-10-2',
      name: 'Suite Vue Mer',
      description: 'Suite spacieuse avec vue panoramique sur l\'océan Atlantique et accès direct à la plage.',
      capacity: 3,
      size: '70 m²',
      beds: '1 lit king size + canapé-lit',
      price: 450,
      amenities: ['WiFi', 'Climatisation', 'Salon séparé', 'Terrasse vue mer', 'Baignoire spa', 'Service en chambre 24h', 'Accès plage privée'],
      photos: [
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
      ],
      availableRooms: 4,
    },
    {
      id: 'room-10-3',
      name: 'Villa Piscine Privée',
      description: 'Villa de luxe avec piscine privée, jardin et accès direct à la plage. Service butler inclus.',
      capacity: 6,
      size: '200 m²',
      beds: '2 chambres avec lits king size + 1 chambre enfants',
      price: 1200,
      amenities: ['WiFi', 'Climatisation', 'Piscine privée', 'Jardin', 'Cuisine', 'Service butler', 'Spa privatif', 'Accès golf'],
      photos: [
        'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800',
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
      ],
      availableRooms: 2,
    },
  ],
};

// Mock hotel reservations
export const mockHotelReservations: HotelReservation[] = [
  {
    id: 'hotel-res-1',
    hotelId: '1',
    hotelName: 'Riad Dar Anika',
    roomType: mockRoomTypes['1'][1], // Suite Prestige
    guestName: 'Sarah Johnson',
    guestEmail: 'sarah.johnson@example.com',
    guestPhone: '+212 6 12 34 56 78',
    checkInDate: '2026-03-15',
    checkOutDate: '2026-03-18',
    numberOfGuests: 2,
    numberOfNights: 3,
    roomPrice: 150,
    totalPrice: 450,
    status: 'confirmed',
    paymentStatus: 'completed',
    bookingDate: '2026-02-28T10:30:00',
    specialRequests: 'Arrivée tardive prévue vers 22h',
  },
  {
    id: 'hotel-res-2',
    hotelId: '7',
    hotelName: 'Sofitel Casablanca Tour Blanche',
    roomType: mockRoomTypes['7'][1], // Suite Vue Océan
    guestName: 'Sarah Johnson',
    guestEmail: 'sarah.johnson@example.com',
    guestPhone: '+212 6 12 34 56 78',
    checkInDate: '2026-03-05',
    checkOutDate: '2026-03-07',
    numberOfGuests: 2,
    numberOfNights: 2,
    roomPrice: 350,
    totalPrice: 700,
    status: 'pending',
    paymentStatus: 'pending',
    bookingDate: '2026-02-28T14:20:00',
  },
];