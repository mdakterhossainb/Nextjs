import { NextResponse } from "next/server";
import { users } from "../data";

export async function GET(request, { params }) {
  const { id } = await params;
  const user = users.find((Myuser) => Myuser.id === parseInt(id));
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }
  return NextResponse.json(user);
}

export async function DELETE(_, { params }) {
  const { id } = await params;
  const userIndex = users.findIndex((Myuser) => Myuser.id === parseInt(id));
  if (userIndex === -1) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }
  const deletedUser = users.splice(userIndex, 1);
  return NextResponse.json(
    { message: "User deleted successfully", user: deletedUser[0] },
    { status: 200 },
  );
}
