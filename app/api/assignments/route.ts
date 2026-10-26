import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import {
  Student,
  Vehicle,
  Route,
  TransportAssignment,
  School,
} from "@/lib/models";
import { authorize, schoolScope, assertSchoolAccess } from "@/lib/auth";
import { apiError } from "@/lib/http";
const schema = z.object({
  student: z.string().min(1),
  route: z.string().min(1),
  vehicle: z.string().min(1),
  stopName: z.string().min(1),
  startDate: z.string().optional(),
});
export async function GET() {
  const { response, user } = await authorize();
  if (response) return response;
  try {
    await connectDB();
    const scope = await schoolScope(user!);
    const data = await TransportAssignment.find({ ...scope, active: true })
      .populate("student", "name admissionNumber grade section")
      .populate("school", "name")
      .populate("route", "name stops")
      .populate("vehicle", "registration capacity status")
      .sort({ createdAt: -1 })
      .lean();
    return NextResponse.json({ data });
  } catch (e) {
    return apiError(e);
  }
}
export async function POST(req: NextRequest) {
  const { response, user } = await authorize(["Admin", "Zonal Manager"]);
  if (response) return response;
  const session = await mongoose.startSession();
  try {
    const body = schema.parse(await req.json());
    await connectDB();
    let created: unknown = null;
    await session.withTransaction(async () => {
      const [student, vehicle, route] = await Promise.all([
        Student.findById(body.student).session(session),
        Vehicle.findById(body.vehicle).session(session),
        Route.findById(body.route).session(session),
      ]);
      if (!student || !vehicle || !route)
        throw Object.assign(new Error("Student, vehicle or route not found."), {
          status: 404,
        });
      if (!(await assertSchoolAccess(user!, String(student.school))))
        throw Object.assign(
          new Error("You do not have permission to access this school."),
          { status: 403 },
        );
      if (
        String(student.school) !== String(vehicle.school) ||
        String(student.school) !== String(route.school)
      )
        throw Object.assign(
          new Error(
            "Student, vehicle and route must belong to the same school.",
          ),
          { status: 400 },
        );
      if (vehicle.status !== "Active")
        throw Object.assign(
          new Error("This vehicle is unavailable for new assignments."),
          { status: 400 },
        );
      if (!route.stops.some((s: { name: string }) => s.name === body.stopName))
        throw Object.assign(
          new Error("The selected stop does not belong to this route."),
          { status: 400 },
        );
      if (
        await TransportAssignment.exists({
          student: student._id,
          active: true,
        }).session(session)
      )
        throw Object.assign(
          new Error("This student already has an active transport assignment."),
          { status: 409 },
        );
      const count = await TransportAssignment.countDocuments({
        vehicle: vehicle._id,
        active: true,
      }).session(session);
      if (count >= vehicle.capacity)
        throw Object.assign(
          new Error(
            "This vehicle has reached its maximum capacity. Choose another vehicle or route.",
          ),
          { status: 409 },
        );
      const docs = await TransportAssignment.create(
        [
          {
            student: student._id,
            school: student.school,
            route: route._id,
            vehicle: vehicle._id,
            stopName: body.stopName,
            startDate: body.startDate ? new Date(body.startDate) : new Date(),
            active: true,
          },
        ],
        { session },
      );
      created = docs[0].toObject();
    });
    return NextResponse.json({ data: created }, { status: 201 });
  } catch (e) {
    const err = e as Error & { status?: number };
    if (err.status)
      return NextResponse.json({ error: err.message }, { status: err.status });
    return apiError(e);
  } finally {
    await session.endSession();
  }
}
