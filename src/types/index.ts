export type Category =
  | 'announcements'
  | 'suggestions'
  | 'general'
  | 'events'
  | 'policies'
  | 'creativity';

export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
  joinedAt: string;
  bio?: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  category: Category;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  createdAt: string;
  updatedAt: string;
  likes: string[];
  comments: Comment[];
  pinned?: boolean;
  tags?: string[];
}

export interface Comment {
  id: string;
  content: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  createdAt: string;
  likes: string[];
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}
