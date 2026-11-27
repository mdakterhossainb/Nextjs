// import React from "react";

// const BlogDetailsPage = async ({ params }) => {
//   const { blog_id } = await params;
//   console.log(blog_id);

//   const res = await fetch(
//     `https://jsonplaceholder.typicode.com/posts/${blog_id}`,
//   );
//   const post = await res.json();
//   console.log(post);

//   return (
//     <div>
//       this is post body:
//       <br />
//       <br />
//       <br />
//       {post.id}
//       <br />
//       <br />
//       {post.title}
//       <br />
//       <br />
//       {post.body}
//     </div>
//   );
// };

// export default BlogDetailsPage;

// const BlogDetailsPage =async ({ params }) => {
//   const { id } =await params;

//   return (
//     <div>
//       <h1>the blog id is {id} </h1>
//     </div>
//   );
// };

// export default BlogDetailsPage;
