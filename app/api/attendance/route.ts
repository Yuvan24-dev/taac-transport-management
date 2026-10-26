import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { DailyAttendance, TransportAssignment, Student } from "@/lib/models";
import { authorize, schoolScope, assertSchoolAccess } from "@/lib/auth";
import { apiError } from "@/lib/http";
const schema = z.object({
  student: z.string().min(1),
  assignment: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  status: z.enum(["Present", "Absent"]),
  notes: z.string().max(500).optional(),
});
export async function GET(req: NextRequest) {
  const { response, user } = await authorize();
  if (response) return response;
  try {
    await connectDB();
    const date =
      req.nextUrl.searchParams.get("date") ||
      new Date().toISOString().slice(0, 10);
    const scope = await schoolScope(user!);
    const data = await DailyAttendance.find({ ...scope, date })
      .populate("student", "name admissionNumber")
      .populate("vehicle", "registration")
      .lean();
    return NextResponse.json({
      data,
      summary: {
        present: data.filter((x) => x.status === "Present").length,
        absent: data.filter((x) => x.status === "Absent").length,
      },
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
    const [student, assignment] = await Promise.all([
      Student.findById(body.student),
      TransportAssignment.findOne({ _id: body.assignment, active: true }),
    ]);
    if (!student || !assignment)
      return NextResponse.json(
        { error: "Student or active transport assignment not found." },
        { status: 404 },
      );
    if (String(student._id) !== String(assignment.student))
      return NextResponse.json(
        { error: "Attendance student must match the assignment." },
        { status: 400 },
      );
    if (!(await assertSchoolAccess(user!, String(student.school))))
      return NextResponse.json(
        { error: "You do not have permission to access this school." },
        { status: 403 },
      );
    const data = await DailyAttendance.findOneAndUpdate(
      { student: student._id, date: body.date },
      {
        ...body,
        school: student.school,
        vehicle: assignment.vehicle,
        recordedBy: user!.id,
      },
      {
        upsert: true,
        new: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    );
    return NextResponse.json({ data });
  } catch (e) {
    return apiError(e);
  }
}
