import { cookies } from "next/headers";
import { jwtVerify, SignJWT } from "jose";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { School, User } from "@/lib/models";
const secret = () => {
  const value = process.env.AUTH_SECRET;
  if (!value || value.length < 32)
    throw new Error("AUTH_SECRET must be set to at least 32 characters");
  return new TextEncoder().encode(value);
};
export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Director" | "Zonal Manager";
  zoneId?: string;
};
export async function createSession(user: SessionUser) {
  const token = await new SignJWT(user)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(secret());
  cookies().set("taac_session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 8 * 60 * 60,
  });
}
export async function getSession(): Promise<SessionUser | null> {
  try {
    const token = cookies().get("taac_session")?.value;
    if (!token) return null;
    const { payload } = await jwtVerify(token, secret());
    if (!payload.id || !payload.role) return null;
    return payload as unknown as SessionUser;
  } catch {
    return null;
  }
}
export function unauthorized() {
  return NextResponse.json(
    { error: "Authentication required." },
    { status: 401 },
  );
}
export function forbidden() {
  return NextResponse.json(
    { error: "You do not have permission to perform this action." },
    { status: 403 },
  );
}
export async function authorize(roles?: SessionUser["role"][]) {
  const user = await getSession();
  if (!user) return { response: unauthorized() as NextResponse, user: null };
  if (roles && !roles.includes(user.role))
    return { response: forbidden() as NextResponse, user: null };
  return { response: null, user };
}
export async function schoolScope(user: SessionUser) {
  if (user.role !== "Zonal Manager") return {};
  await connectDB();
  const schools = await School.find({ zone: user.zoneId }).select("_id").lean();
  return { school: { $in: schools.map((s) => s._id) } };
}
export async function scopedSchoolIds(
  user: SessionUser,
): Promise<string[] | null> {
  if (user.role !== "Zonal Manager") return null;
  await connectDB();
  const schools = await School.find({ zone: user.zoneId }).select("_id").lean();
  return schools.map((s) => String(s._id));
}
export async function assertSchoolAccess(user: SessionUser, schoolId: string) {
  if (user.role !== "Zonal Manager") return true;
  const ids = await scopedSchoolIds(user);
  return ids?.includes(schoolId) ?? false;
}
