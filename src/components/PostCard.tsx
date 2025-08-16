"use client";

import { Post } from "../lib/services/postsApi";
import { Button } from "./ui/button";
import { toast } from "sonner";

interface PostCardProps {
  post: Post;
  onDelete: () => void;
  onEdit: (post: Post) => void;
}

export function PostCard({ post, onDelete, onEdit }: PostCardProps) {
  const handleDelete = () => {
    onDelete(); // تحديث الـ state فوراً
    toast.success("Post deleted!");
  };

  const handleEdit = () => {
    onEdit(post); // فتح Modal التعديل مع بيانات البوست
  };

  return (
    <div className="p-4 rounded-xl shadow-md bg-white dark:bg-gray-800 space-y-2">
      <h2 className="font-bold text-lg">{post.title}</h2>
      <p>{post.body}</p>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={handleEdit}>
          Edit
        </Button>
        <Button variant="destructive" size="sm" onClick={handleDelete}>
          Delete
        </Button>
      </div>
    </div>
  );
}
