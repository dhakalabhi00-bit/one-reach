"use client";

import React, { useState } from "react";
import { socialPosts, SocialPost } from "../data/social-feed";
import { Heart, Plus } from "lucide-react";

const SocialFeed: React.FC = () => {
  const [posts, setPosts] = useState<SocialPost[]>(socialPosts);
  const [newPost, setNewPost] = useState({
    username: "",
    description: "",
    category: "Other" as SocialPost["category"],
  });

  const handlePostSubmit = () => {
    if (!newPost.username || !newPost.description) return;

    const post: SocialPost = {
      id: posts.length + 1,
      username: newPost.username,
      description: newPost.description,
      category: newPost.category,
      points: Math.floor(Math.random() * 50) + 10,
      date: new Date().toISOString().split("T")[0],
    };

    setPosts([post, ...posts]);
    setNewPost({ username: "", description: "", category: "Other" });
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">
        Community Impact
      </h1>

      
      <div className="bg-white p-6 rounded-3xl shadow-md mb-10">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-900">
          <Plus /> Share Your Contribution
        </h2>
        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your name"
            value={newPost.username}
            onChange={(e) => setNewPost({ ...newPost, username: e.target.value })}
            className="border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <textarea
            placeholder="Describe how you helped someone..."
            value={newPost.description}
            onChange={(e) => setNewPost({ ...newPost, description: e.target.value })}
            className="border border-gray-300 rounded-xl px-4 py-2 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <select
            value={newPost.category}
            onChange={(e) => setNewPost({ ...newPost, category: e.target.value as SocialPost["category"] })}
            className="border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="Grocery">Grocery</option>
            <option value="Health">Health</option>
            <option value="Community">Community</option>
            <option value="Hospital">Hospital</option>
            <option value="Shopping">Shopping</option>
            <option value="Other">Other</option>
          </select>
          <button
            onClick={handlePostSubmit}
            className="bg-blue-600 text-white px-6 py-2 rounded-2xl hover:bg-blue-700 transition font-semibold shadow-md"
          >
            Post
          </button>
        </div>
      </div>

      
      <div className="grid md:grid-cols-2 gap-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white p-6 rounded-3xl shadow-md hover:shadow-xl hover:-translate-y-1 transition transform cursor-pointer"
          >
            
            <div className="flex items-center gap-4 mb-4">
              {post.avatar ? (
                <img
                  src={post.avatar}
                  alt={post.username}
                  className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-700 font-bold">
                  {post.username[0]}
                </div>
              )}
              <div>
                <p className="font-bold text-gray-900 text-lg">{post.username}</p>
                <p className="text-gray-500 text-sm">{post.date}</p>
              </div>
            </div>

            
            <p className="text-gray-800 mb-4 leading-relaxed">{post.description}</p>

            
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                {post.category}
              </span>
              <span className="bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                <Heart size={14} /> {post.points} pts
              </span>
            </div>

            
            {post.images && post.images.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {post.images.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt="post"
                    className="w-full h-32 md:h-36 object-cover rounded-xl shadow-sm"
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SocialFeed;
