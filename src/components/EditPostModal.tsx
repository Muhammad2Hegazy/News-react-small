"use client";

import { useState, useEffect } from "react";
import { Post } from "../lib/services/postsApi";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { toast, Toaster } from "sonner";

interface EditPostModalProps {
  post: Post | null;
  onEdit: (updatedPost: Post) => void;
}

export function EditPostModal({ post, onEdit }: EditPostModalProps) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (post) {
      setTitle(post.title);
      setBody(post.body);
      setOpen(true);
    }
  }, [post]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !body) {
      toast.error("Title and body required");
      return;
    }

    if (post) {
      const updated: Post = { ...post, title, body };
      onEdit(updated); // تحديث الـ state المحلي فوراً
      toast.success("Post updated!");
      setOpen(false);
    }
  };

  if (!post) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-xl">
        <DialogHeader>
          <DialogTitle>Edit Post</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-1">
            <Label htmlFor="edit-title">Title</Label>
            <Input
              id="edit-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="edit-body">Body</Label>
            <Input
              id="edit-body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </div>

          <Button type="submit" className="w-full">
            Save Changes
          </Button>
        </form>
      </DialogContent>

      <Toaster position="top-right" richColors />
    </Dialog>
  );
}
