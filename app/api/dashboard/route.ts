import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { authorize, schoolScope } from "@/lib/auth";
import {
  School,
  Student,
  Vehicle,
  TransportAssignment,
  DailyAttendance,
  VehicleDocument,
  ServiceRecord,
  DailyVehicleStatus,
} from "@/lib/models";
export async function GET() {
  const { response, user } = await authorize();
  if (response) return response;
  try {
    await connectDB();
    const scope = await schoolScope(user!);
    const [schools, students, vehicles, assignments] = await Promise.all([
      School.countDocuments(scope),
      Student.countDocuments({ ...scope, active: true }),
      Vehicle.find(scope).select("_id capacity").lean(),
      TransportAssignment.countDocuments({ ...scope, active: true }),
    ]);
    const ids = vehicles.map((v) => v._id);
    const date = new Date().toISOString().slice(0, 10);
    const [attendance, vehicleStatuses, expiring, overdueServices] =
      await Promise.all([
        DailyAttendance.aggregate([
          {
            $match: {
              school: scope.school
                ? { $in: scope.school.$in }
                : { $exists: true },
              date,
            },
          },
          { $group: { _id: "$status", count: { $sum: 1 } } },
        ]),
        DailyVehicleStatus.find({ vehicle: { $in: ids }, date }).lean(),
        VehicleDocument.countDocuments({
          vehicle: { $in: ids },
          expiryDate: {
            $gte: new Date(),
            $lte: new Date(Date.now() + 30 * 86400000),
          },
        }),
        ServiceRecord.countDocuments({
          vehicle: { $in: ids },
          nextDueDate: { $lt: new Date() },
        }),
      ]);
    return NextResponse.json({
      data: {
        schools,
        students,
        vehicles: vehicles.length,
        activeAssignments: assignments,
        vehicleCapacity: vehicles.reduce((a, v) => a + v.capacity, 0),
        attendance: Object.fromEntries(
          attendance.map((a) => [a._id.toLowerCase(), a.count]),
        ),
        vehicleStatus: vehicleStatuses,
        documentsExpiringSoon: expiring,
        overdueServices,
      },
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Unable to load dashboard metrics." },
      { status: 500 },
    );
  }
}
