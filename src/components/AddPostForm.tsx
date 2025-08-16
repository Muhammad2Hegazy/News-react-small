"use client";

import { useState } from "react";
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

interface AddPostModalProps {
  onAdd: (newPost: Post) => void;
}

export function AddPostModal({ onAdd }: AddPostModalProps) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false); // تحكم في فتح/غلق الـ Dialog

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !body) {
      toast.error("Title and body required");
      return;
    }

    setIsLoading(true);
    try {
      const newPost: Post = {
        id: Math.floor(Math.random() * 100000), // fake ID
        title,
        body,
      };
      onAdd(newPost); // تحديث الـ state المحلي فوراً
      toast.success("Post added successfully!");

      // اغلاق الفورم بعد الإضافة
      setOpen(false);

      // إعادة تعيين الحقول
      setTitle("");
      setBody("");
    } catch {
      toast.error("Failed to add post");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button className="fixed bottom-6 right-6 rounded-full w-16 h-16 shadow-lg bg-indigo-600 hover:bg-indigo-700 text-white text-2xl flex items-center justify-center">
            +
          </Button>
        </DialogTrigger>

        <DialogContent className="sm:max-w-md rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.25 }}
          >
            <DialogHeader>
              <DialogTitle>Add New Post</DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 mt-2">
              <div className="space-y-1">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="rounded-xl border-gray-300 dark:border-gray-700"
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="body">Body</Label>
                <Input
                  id="body"
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="rounded-xl border-gray-300 dark:border-gray-700"
                />
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Adding..." : "Add Post"}
              </Button>
            </form>
          </motion.div>
        </DialogContent>
      </Dialog>

      <Toaster position="top-right" richColors />
    </>
  );
}
