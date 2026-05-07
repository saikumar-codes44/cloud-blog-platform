"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function Home() {

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const createPost = async () => {

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");

    const { error } = await supabase
      .from("posts")
      .insert({
        title,
        slug,
        markdown: content,
      });

    if (error) {
      console.log(error);
      alert("Error creating post");
      return;
    }

    alert("Post Created Successfully");

    setTitle("");
    setContent("");
  };

  return (
    <div className="p-10">

      <h1 className="text-4xl font-bold mb-10">
        Cloud Blog Platform
      </h1>

      <input
        type="text"
        placeholder="Blog title"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
        className="border p-3 rounded w-full mb-5"
      />

      <textarea
        placeholder="Write markdown content..."
        value={content}
        onChange={(e) =>
          setContent(e.target.value)
        }
        className="border p-3 rounded w-full h-60"
      />

      <button
        onClick={createPost}
        className="bg-black text-white px-5 py-3 rounded mt-5"
      >
        Publish Blog
      </button>

    </div>
  );
}