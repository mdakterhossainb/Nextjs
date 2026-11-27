import { NextResponse } from "next/server";
import { users } from "./data";
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const role = searchParams.get("role");
  const search = searchParams.get("search");
  let result = [...users];
  if (role) {
    result = result.filter((myuser) => myuser.role === role);
  }
  if (search) {
    result = result.filter(
      (myuser) =>
        myuser.name.toLowerCase().includes(search) ||
        myuser.email.toLowerCase().includes(search),
    );
  }

  return NextResponse.json(result, { status: 200 });
}
export async function POST(request) {
  const body = await request.json();
  if (!body.name || !body.email) {
    return NextResponse.json(
      { error: "Name and email are required" },
      { status: 400 },
    );
  }
  const newUser = {
    id: users.length + 1,
    name: body.name,
    email: body.email,
    role: body.role ?? "myuser",
  };
  users.push(newUser);
  return NextResponse.json(newUser, { status: 201 });
}
