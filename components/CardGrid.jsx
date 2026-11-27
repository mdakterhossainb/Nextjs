import React from "react";

export default async function CardGrid() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=20",
  );
  const posts = await res.json();
  return (
    <div className=" bg-green-950 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 border-2 border-black p-4 m-4">
      {posts.map((post) => (
        <div key={post.id} className="border-2 border-black p-4 m-4">
          this is post body:
          {post.id}
          <h1 className="text-2xl font-bold">{post.title}</h1>
          <p className="text-gray-700">{post.body}</p>
        </div>
      ))}
    </div>
  );
}
