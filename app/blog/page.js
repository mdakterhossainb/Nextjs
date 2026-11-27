// import Counter from "@/components/Counter";

// export default async function BlogPage() {
//   const data = await fetch(
//     "https://jsonplaceholder.typicode.com/posts?_limit=11",
//   );
//   const posts = await data.json();
//   return (
//     <div className="  text-center flex flex-col gap-4">
//       <ul>
//         {posts.map((post) => (
//           <li key={post.id}>{post.title}</li>
//         ))}
//       </ul>
//       <Counter></Counter>
//     </div>
//   );
// }
//2222222222222222222222222

// import Link from "next/link";
// import React from "react";

// const Blogpage = () => {
//   const blogs = [
//     { id: 1, title: "Blog 1", description: "This is blog 1" },
//     { id: 2, title: "Blog 2", description: "This is blog 2" },
//     { id: 3, title: "Blog 3", description: "This is blog 3" },
//   ];
//   return (
//     <div>
//       <h1>this is from Blog Page</h1>
//       <ul>
//         {blogs.map((blog) => (
//           <li key={blog.id}>
//             <Link href={`/blog/${blog.id}`}>
//               <h1 className="text-5xl font-bold">{blog.id} </h1>
//             </Link>
//             <h2>{blog.title}</h2>
//             <p>{blog.description}</p>
//             <br></br>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default Blogpage;
