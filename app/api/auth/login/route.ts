import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models";
import { createSession } from "@/lib/auth";
import { apiError } from "@/lib/http";
const schema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});
export async function POST(req: NextRequest) {
  try {
    const body = schema.parse(await req.json());
    await connectDB();
    const user = await User.findOne({
      email: body.email.toLowerCase(),
      active: true,
    }).select("+passwordHash");
    if (!user || !(await bcrypt.compare(body.password, user.passwordHash)))
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 },
      );
    await createSession({
      id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role,
      zoneId: user.zone ? String(user.zone) : undefined,
    });
    return NextResponse.json({
      user: { name: user.name, email: user.email, role: user.role },
    });
  } catch (e) {
    return apiError(e);
  }
}
