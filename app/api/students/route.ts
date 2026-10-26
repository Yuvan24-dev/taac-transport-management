import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { School, Student, TransportAssignment } from "@/lib/models";
import { authorize, schoolScope, assertSchoolAccess } from "@/lib/auth";
import { apiError } from "@/lib/http";
const schema = z.object({
  name: z.string().min(2).max(120),
  admissionNumber: z.string().min(1).max(40),
  school: z.string().min(1),
  grade: z.string().min(1),
  section: z.string().min(1).default("A"),
  academicYear: z.string().default("2026-2027"),
  active: z.boolean().optional(),
});
export async function GET(req: NextRequest) {
  const { response, user } = await authorize();
  if (response) return response;
  try {
    await connectDB();
    const q = req.nextUrl.searchParams.get("q") || "";
    const page = Math.max(1, Number(req.nextUrl.searchParams.get("page") || 1));
    const limit = Math.min(
      100,
      Math.max(1, Number(req.nextUrl.searchParams.get("limit") || 25)),
    );
    const scope = await schoolScope(user!);
    const filter = {
      ...scope,
      ...(q
        ? {
            $or: [
              { name: { $regex: q, $options: "i" } },
              { admissionNumber: { $regex: q, $options: "i" } },
            ],
          }
        : {}),
    };
    const [data, total] = await Promise.all([
      Student.find(filter)
        .populate("school", "name code")
        .sort({ name: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Student.countDocuments(filter),
    ]);
    return NextResponse.json({
      data,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (e) {
    return apiError(e);
  }
}
export async function POST(req: NextRequest) {
  const { response, user } = await authorize(["Admin", "Zonal Manager"]);
  if (response) return response;
  try {
    const body = schema.parse(await req.json());
    await connectDB();
    if (!(await assertSchoolAccess(user!, body.school)))
      return NextResponse.json(
        { error: "You do not have permission to access this school." },
        { status: 403 },
      );
    if (!(await School.exists({ _id: body.school, active: true })))
      return NextResponse.json(
        { error: "School not found or inactive." },
        { status: 400 },
      );
    const doc = await Student.create(body);
    return NextResponse.json({ data: doc }, { status: 201 });
  } catch (e) {
    return apiError(e);
  }
}
