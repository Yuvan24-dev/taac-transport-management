import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { School, Vehicle, TransportAssignment } from "@/lib/models";
import { authorize, schoolScope, assertSchoolAccess } from "@/lib/auth";
import { apiError } from "@/lib/http";
const schema = z.object({
  registration: z.string().min(4).max(20),
  fleetNumber: z.string().min(2).max(20),
  school: z.string().min(1),
  type: z.enum(["School Bus", "Mini Bus", "Van"]).default("School Bus"),
  capacity: z.number().int().positive(),
  status: z
    .enum(["Active", "Inactive", "Under Maintenance", "Out of Service"])
    .default("Active"),
  notes: z.string().max(500).optional(),
});
export async function GET() {
  const { response, user } = await authorize();
  if (response) return response;
  try {
    await connectDB();
    const scope = await schoolScope(user!);
    const data = await Vehicle.find(scope)
      .populate("school", "name code")
      .sort({ registration: 1 })
      .lean();
    const ids = data.map((v) => v._id);
    const counts = await TransportAssignment.aggregate([
      { $match: { active: true, vehicle: { $in: ids } } },
      { $group: { _id: "$vehicle", count: { $sum: 1 } } },
    ]);
    const byId = new Map(counts.map((c) => [String(c._id), c.count]));
    return NextResponse.json({
      data: data.map((v) => ({
        ...v,
        occupancy: byId.get(String(v._id)) || 0,
        availableSeats: Math.max(
          0,
          v.capacity - (byId.get(String(v._id)) || 0),
        ),
      })),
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
    const doc = await Vehicle.create(body);
    return NextResponse.json({ data: doc }, { status: 201 });
  } catch (e) {
    return apiError(e);
  }
}
