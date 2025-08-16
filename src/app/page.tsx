"use client";

import { useState, useEffect } from "react";
import { useGetPostsQuery, Post } from "../lib/services/postsApi";

import { PostCard } from "../components/PostCard";
import { EditPostModal } from "../components/EditPostModal";
import { AddPostModal } from "@/components/AddPostForm";

export default function HomePage() {
  const { data: postsData, isLoading, isError } = useGetPostsQuery();
  const [posts, setPosts] = useState<Post[]>([]);
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  useEffect(() => {
    if (postsData) setPosts(postsData);
  }, [postsData]);

  const handleAdd = (newPost: Post) => {
    setPosts((prev) => [newPost, ...prev]);
  };

  const handleDelete = (id: number) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleEdit = (updatedPost: Post) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === updatedPost.id ? updatedPost : p))
    );
  };

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;
  if (isError) return <p className="text-center mt-10">Error loading posts</p>;

  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 space-y-6">
      {/* Add Post Floating Button */}
      <AddPostModal onAdd={handleAdd} />

      {/* Edit Post Modal */}
      {editingPost && (
        <EditPostModal
          post={editingPost}
          onEdit={handleEdit}
        />
      )}

      {/* Posts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onDelete={() => handleDelete(post.id)}
            onEdit={(post) => setEditingPost(post)}
          />
        ))}
      </div>
    </main>
  );
}
