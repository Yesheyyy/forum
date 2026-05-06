import type { Post, User } from '../types';

export const STORAGE_KEYS = {
  AUTH_USER: 'druk_forum_user',
  KEEP_LOGGED: 'druk_forum_keep',
  POSTS: 'druk_forum_posts',
  USERS: 'druk_forum_users',
} as const;

export const AVATARS = [
  '🐉', '🏔️', '🌸', '🦁', '🌿', '⚡', '🌙', '🔥', '💎', '🦅',
];

export function randomAvatar(): string {
  return AVATARS[Math.floor(Math.random() * AVATARS.length)];
}

export function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

const SEED_USERS: User[] = [
  {
    id: 'user_admin',
    username: 'DrukAdmin',
    email: 'admin@drukforum.bt',
    avatar: '🐉',
    joinedAt: '2024-01-01T00:00:00Z',
    bio: 'Official moderator of Druk Forum',
  },
  {
    id: 'user_2',
    username: 'ParoTraveler',
    email: 'paro@example.bt',
    avatar: '🏔️',
    joinedAt: '2024-02-15T00:00:00Z',
    bio: 'Hiking enthusiast from Paro',
  },
  {
    id: 'user_3',
    username: 'ThimphuArtist',
    email: 'art@example.bt',
    avatar: '🌸',
    joinedAt: '2024-03-10T00:00:00Z',
    bio: 'Traditional Bhutanese artist',
  },
];

const SEED_POSTS: Post[] = [
  {
    id: 'post_1',
    title: 'Welcome to Druk Forum — Voice of Bhutan 🐉',
    content:
      'Tashi Delek, citizens of Bhutan! Welcome to the official community forum for all Bhutanese people. This platform is your space to share ideas, discuss policies, celebrate culture, and stay informed about important national events.\n\nPlease be respectful, constructive, and kind in all your interactions. Together, we uphold the spirit of Gross National Happiness.',
    category: 'announcements',
    authorId: 'user_admin',
    authorName: 'DrukAdmin',
    authorAvatar: '🐉',
    createdAt: '2025-01-01T08:00:00Z',
    updatedAt: '2025-01-01T08:00:00Z',
    likes: ['user_2', 'user_3'],
    comments: [],
    pinned: true,
    tags: ['welcome', 'official'],
  },
  {
    id: 'post_2',
    title: 'National Day Celebrations 2025 — Schedule & Venues',
    content:
      'The National Day celebrations will be held across all 20 dzongkhags this year. Main celebrations in Thimphu will take place at Changlimithang Stadium.\n\nSchedule:\n- 8:00 AM: Flag hoisting ceremony\n- 9:00 AM: Cultural performances\n- 12:00 PM: Traditional lunch\n- 3:00 PM: Sports competitions\n\nAll citizens are encouraged to wear traditional Gho and Kira.',
    category: 'events',
    authorId: 'user_admin',
    authorName: 'DrukAdmin',
    authorAvatar: '🐉',
    createdAt: '2025-11-10T09:00:00Z',
    updatedAt: '2025-11-10T09:00:00Z',
    likes: ['user_2'],
    comments: [
      {
        id: 'comment_1',
        content: 'Looking forward to the celebrations in Paro! The traditional archery competition is always a highlight.',
        authorId: 'user_2',
        authorName: 'ParoTraveler',
        authorAvatar: '🏔️',
        createdAt: '2025-11-10T11:00:00Z',
        likes: [],
      },
    ],
    tags: ['national-day', 'events', 'celebration'],
  },
  {
    id: 'post_3',
    title: 'Suggestion: Expand Rural Broadband Connectivity',
    content:
      'As someone from a remote dzongkhag, I believe expanding broadband connectivity to rural areas should be a top priority. Many students and small business owners are unable to access digital services that urban citizens enjoy.\n\nI suggest the government partner with international organizations to fund fiber optic cable expansion to all 205 gewogs by 2028. This would significantly boost education, healthcare access, and economic opportunities.',
    category: 'suggestions',
    authorId: 'user_2',
    authorName: 'ParoTraveler',
    authorAvatar: '🏔️',
    createdAt: '2025-09-05T14:30:00Z',
    updatedAt: '2025-09-05T14:30:00Z',
    likes: ['user_3', 'user_admin'],
    comments: [],
    tags: ['internet', 'rural', 'development'],
  },
  {
    id: 'post_4',
    title: 'New Draft Policy on Ecotourism Regulation — Public Feedback Welcome',
    content:
      'The Ministry of Tourism has released a draft policy on ecotourism regulation for public comment. Key highlights include:\n\n1. All trekking guides must complete a 40-hour certification course\n2. Maximum group sizes limited to 12 persons in protected areas\n3. New eco-lodges must meet a sustainability index threshold\n4. A portion of tourism fees will fund local conservation projects\n\nPlease share your thoughts and concerns before the comment period closes on March 31, 2025.',
    category: 'policies',
    authorId: 'user_admin',
    authorName: 'DrukAdmin',
    authorAvatar: '🐉',
    createdAt: '2025-03-01T10:00:00Z',
    updatedAt: '2025-03-01T10:00:00Z',
    likes: ['user_2', 'user_3'],
    comments: [
      {
        id: 'comment_2',
        content: 'The group size limits are a great idea. We need to protect our pristine landscapes for future generations.',
        authorId: 'user_3',
        authorName: 'ThimphuArtist',
        authorAvatar: '🌸',
        createdAt: '2025-03-02T09:15:00Z',
        likes: ['user_2'],
      },
    ],
    tags: ['tourism', 'policy', 'environment'],
  },
  {
    id: 'post_5',
    title: 'My Thangka Painting — The Eight Auspicious Symbols',
    content:
      'After three months of dedicated work, I have completed this Thangka painting depicting the Eight Auspicious Symbols (Tashi Tagye). The gold leaf work took over two weeks alone.\n\nThangka painting is a sacred art form that has been practiced in Bhutan for centuries. Each symbol carries deep spiritual significance in Vajrayana Buddhism.\n\nI am happy to answer questions about the traditional techniques used!',
    category: 'creativity',
    authorId: 'user_3',
    authorName: 'ThimphuArtist',
    authorAvatar: '🌸',
    createdAt: '2025-07-20T16:00:00Z',
    updatedAt: '2025-07-20T16:00:00Z',
    likes: ['user_admin', 'user_2'],
    comments: [],
    tags: ['thangka', 'art', 'buddhism', 'culture'],
  },
  {
    id: 'post_6',
    title: 'What are your favorite local dishes? Share recipes!',
    content:
      'Tashi Delek everyone! I thought it would be fun to share our favorite traditional Bhutanese recipes. I will start — my grandmother\'s Ema Datshi recipe:\n\n**Ema Datshi (Chili and Cheese)**\n- 6 large green chilies, halved\n- 200g soft Bhutanese cheese (datshi)\n- 1 cup water\n- 2 tbsp butter\n- Salt to taste\n\nBoil chilies in water, add butter and cheese, simmer until creamy. Serve with red rice. Simple and delicious!\n\nWhat are your favorites?',
    category: 'general',
    authorId: 'user_2',
    authorName: 'ParoTraveler',
    authorAvatar: '🏔️',
    createdAt: '2025-08-12T12:00:00Z',
    updatedAt: '2025-08-12T12:00:00Z',
    likes: ['user_3'],
    comments: [],
    tags: ['food', 'culture', 'recipe'],
  },
];

export function initializeStorage(): void {
  const existingUsers = localStorage.getItem(STORAGE_KEYS.USERS);
  if (!existingUsers) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(SEED_USERS));
  }
  const existingPosts = localStorage.getItem(STORAGE_KEYS.POSTS);
  if (!existingPosts) {
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(SEED_POSTS));
  }
}

export function getUsers(): User[] {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
}

export function saveUsers(users: User[]): void {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

export function getPosts(): Post[] {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.POSTS) || '[]');
}

export function savePosts(posts: Post[]): void {
  localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
}

export function getStoredAuth(): { user: User; keepLoggedIn: boolean } | null {
  const keepLoggedIn = localStorage.getItem(STORAGE_KEYS.KEEP_LOGGED) === 'true';
  const storage = keepLoggedIn ? localStorage : sessionStorage;
  const raw = storage.getItem(STORAGE_KEYS.AUTH_USER);
  if (!raw) return null;
  try {
    return { user: JSON.parse(raw), keepLoggedIn };
  } catch {
    return null;
  }
}

export function setStoredAuth(user: User, keepLoggedIn: boolean): void {
  if (keepLoggedIn) {
    localStorage.setItem(STORAGE_KEYS.KEEP_LOGGED, 'true');
    localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(user));
    sessionStorage.removeItem(STORAGE_KEYS.AUTH_USER);
  } else {
    localStorage.removeItem(STORAGE_KEYS.KEEP_LOGGED);
    localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
    sessionStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(user));
  }
}

export function clearStoredAuth(): void {
  localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
  localStorage.removeItem(STORAGE_KEYS.KEEP_LOGGED);
  sessionStorage.removeItem(STORAGE_KEYS.AUTH_USER);
}

// Simple password storage simulation (in production use proper hashing)
const PASSWORDS_KEY = 'druk_forum_passwords';

export function getPasswords(): Record<string, string> {
  return JSON.parse(localStorage.getItem(PASSWORDS_KEY) || '{}');
}

export function setPassword(email: string, password: string): void {
  const passwords = getPasswords();
  // Simple base64 "encoding" for demo purposes
  passwords[email] = btoa(password);
  localStorage.setItem(PASSWORDS_KEY, JSON.stringify(passwords));
}

export function verifyPassword(email: string, password: string): boolean {
  const passwords = getPasswords();
  return passwords[email] === btoa(password);
}

export function initializePasswords(): void {
  const existing = getPasswords();
  if (!existing['admin@drukforum.bt']) {
    setPassword('admin@drukforum.bt', 'Admin1234');
    setPassword('paro@example.bt', 'Paro1234!');
    setPassword('art@example.bt', 'Artist123!');
  }
}
