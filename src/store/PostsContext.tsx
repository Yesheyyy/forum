import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { Post, Comment, Category } from '../types';
import { getPosts, savePosts, generateId } from '../lib/storage';
import { useAuth } from './AuthContext';

interface PostsContextType {
  posts: Post[];
  createPost: (title: string, content: string, category: Category, tags?: string) => void;
  likePost: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  likeComment: (postId: string, commentId: string) => void;
  deletePost: (postId: string) => void;
}

const PostsContext = createContext<PostsContextType | null>(null);

export function PostsProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<Post[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    setPosts(getPosts());
  }, []);

  const updatePosts = useCallback((updated: Post[]) => {
    setPosts(updated);
    savePosts(updated);
  }, []);

  const createPost = useCallback(
    (title: string, content: string, category: Category, tags?: string) => {
      if (!user) return;
      const newPost: Post = {
        id: generateId(),
        title,
        content,
        category,
        authorId: user.id,
        authorName: user.username,
        authorAvatar: user.avatar,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        likes: [],
        comments: [],
        tags: tags ? tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
      };
      const current = getPosts();
      updatePosts([newPost, ...current]);
    },
    [user, updatePosts]
  );

  const likePost = useCallback(
    (postId: string) => {
      if (!user) return;
      const current = getPosts();
      const updated = current.map((p) => {
        if (p.id !== postId) return p;
        const alreadyLiked = p.likes.includes(user.id);
        return {
          ...p,
          likes: alreadyLiked ? p.likes.filter((id) => id !== user.id) : [...p.likes, user.id],
        };
      });
      updatePosts(updated);
    },
    [user, updatePosts]
  );

  const addComment = useCallback(
    (postId: string, content: string) => {
      if (!user) return;
      const comment: Comment = {
        id: generateId(),
        content,
        authorId: user.id,
        authorName: user.username,
        authorAvatar: user.avatar,
        createdAt: new Date().toISOString(),
        likes: [],
      };
      const current = getPosts();
      const updated = current.map((p) =>
        p.id === postId ? { ...p, comments: [...p.comments, comment] } : p
      );
      updatePosts(updated);
    },
    [user, updatePosts]
  );

  const likeComment = useCallback(
    (postId: string, commentId: string) => {
      if (!user) return;
      const current = getPosts();
      const updated = current.map((p) => {
        if (p.id !== postId) return p;
        return {
          ...p,
          comments: p.comments.map((c) => {
            if (c.id !== commentId) return c;
            const liked = c.likes.includes(user.id);
            return { ...c, likes: liked ? c.likes.filter((id) => id !== user.id) : [...c.likes, user.id] };
          }),
        };
      });
      updatePosts(updated);
    },
    [user, updatePosts]
  );

  const deletePost = useCallback(
    (postId: string) => {
      if (!user) return;
      const current = getPosts();
      const post = current.find((p) => p.id === postId);
      if (!post) return;
      if (post.authorId !== user.id && user.email !== 'admin@drukforum.bt') return;
      updatePosts(current.filter((p) => p.id !== postId));
    },
    [user, updatePosts]
  );

  return (
    <PostsContext.Provider value={{ posts, createPost, likePost, addComment, likeComment, deletePost }}>
      {children}
    </PostsContext.Provider>
  );
}

export function usePosts() {
  const ctx = useContext(PostsContext);
  if (!ctx) throw new Error('usePosts must be used within PostsProvider');
  return ctx;
}
