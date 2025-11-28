import { Destination } from './types';

export const destinations: Destination[] = [
  {
    id: '1',
    name: 'Jaipur',
    category: 'Heritage',
    description: 'The Pink City, famous for its forts, palaces, and vibrant markets. Experience royal hospitality and architecture.',
    bestTime: 'Oct - Mar',
    budget: 'Medium',
    imageUrl: 'https://picsum.photos/id/1015/800/600',
    activities: ['Amber Fort', 'City Palace', 'Hawa Mahal']
  },
  {
    id: '2',
    name: 'Goa',
    category: 'Beaches',
    description: 'India’s party capital with stunning beaches, Portuguese heritage, and seafood. Perfect for relaxation and nightlife.',
    bestTime: 'Nov - Feb',
    budget: 'High',
    imageUrl: 'https://picsum.photos/id/1039/800/600',
    activities: ['Baga Beach', 'Fort Aguada', 'Water Sports']
  },
  {
    id: '3',
    name: 'Manali',
    category: 'Hills',
    description: 'A backpacker’s paradise nestled in the Himalayas. Offers snow-capped mountains, trekking, and river rafting.',
    bestTime: 'Mar - Jun',
    budget: 'Economy',
    imageUrl: 'https://picsum.photos/id/1036/800/600',
    activities: ['Solang Valley', 'Rohtang Pass', 'Old Manali']
  },
  {
    id: '4',
    name: 'Rishikesh',
    category: 'Spiritual',
    description: 'The Yoga Capital of the World. Famous for the Ganga Aarti, meditation, and white-water rafting.',
    bestTime: 'Sep - Apr',
    budget: 'Economy',
    imageUrl: 'https://picsum.photos/id/1040/800/600',
    activities: ['Ganga Aarti', 'Rafting', 'Yoga']
  },
  {
    id: '5',
    name: 'Kerala',
    category: 'Beaches',
    description: 'God’s Own Country. Famous for serene backwaters, houseboats, and ayurvedic treatments.',
    bestTime: 'Sep - Mar',
    budget: 'Medium',
    imageUrl: 'https://picsum.photos/id/1018/800/600',
    activities: ['Alleppey Houseboat', 'Munnar Tea Gardens', 'Varkala Beach']
  },
  {
    id: '6',
    name: 'Ladakh',
    category: 'Adventure',
    description: 'A land of high passes, barren mountains, and crystal clear lakes. The ultimate road trip destination.',
    bestTime: 'Jun - Sep',
    budget: 'High',
    imageUrl: 'https://picsum.photos/id/1025/800/600',
    activities: ['Pangong Lake', 'Nubra Valley', 'Bike Trip']
  }
];
