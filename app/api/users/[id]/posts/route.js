import { NextResponse } from "next/server";
import { users } from "../../data";
import { posts } from "../../posts";

export async function GET(request, { params }) {
  const { id } = await params;
  const user = users.find((Myuser) => Myuser.id === parseInt(id));
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }
  return NextResponse.json({
    user: user.name,
    posts: posts[parseInt(id)] ?? [],
  });
}
