import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { School } from "@/lib/models";
import { authorize, schoolScope, assertSchoolAccess } from "@/lib/auth";
import { apiError } from "@/lib/http";
const schema = z.object({
  name: z.string().min(2).max(120),
  code: z.string().min(2).max(20),
  address: z.string().max(250).optional(),
  zone: z.string().min(1),
  contactEmail: z.string().email().optional().or(z.literal("")),
  active: z.boolean().optional(),
});
export async function GET() {
  const { response, user } = await authorize();
  if (response) return response;
  try {
    await connectDB();
    const filter = await schoolScope(user!);
    const data = await School.find(filter).sort({ name: 1 }).lean();
    return NextResponse.json({ data });
  } catch (e) {
    return apiError(e);
  }
}
export async function POST(req: NextRequest) {
  const { response, user } = await authorize(["Admin"]);
  if (response) return response;
  try {
    const body = schema.parse(await req.json());
    await connectDB();
    const doc = await School.create(body);
    return NextResponse.json({ data: doc }, { status: 201 });
  } catch (e) {
    return apiError(e);
  }
}
