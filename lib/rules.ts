export type VehicleAvailability =
  | "Active"
  | "Inactive"
  | "Under Maintenance"
  | "Out of Service";
export function assertCapacity(
  capacity: number,
  activeAssignments: number,
  excludeExisting = false,
) {
  const effective = activeAssignments - (excludeExisting ? 1 : 0);
  if (!Number.isInteger(capacity) || capacity < 1)
    throw new Error("Vehicle capacity must be greater than zero.");
  if (effective >= capacity)
    throw new Error(
      "This vehicle has reached its maximum capacity. Choose another vehicle or route.",
    );
}
export function assertVehicleAvailable(status: VehicleAvailability) {
  if (status !== "Active")
    throw new Error("This vehicle is unavailable for new assignments.");
}
export function assertCompatibleSchool(
  studentSchool: string,
  routeSchool: string,
  vehicleSchool: string,
) {
  if (studentSchool !== routeSchool || studentSchool !== vehicleSchool)
    throw new Error(
      "Student, vehicle and route must belong to the same school.",
    );
}
export function attendanceSummary(
  statuses: ("Present" | "Absent" | "Unmarked")[],
) {
  return statuses.reduce(
    (acc, status) => {
      if (status === "Present") acc.present++;
      else if (status === "Absent") acc.absent++;
      else acc.unmarked++;
      return acc;
    },
    { present: 0, absent: 0, unmarked: 0 },
  );
}
export function documentStatus(
  expiry: Date,
  now = new Date(),
  days = 30,
): "Expired" | "Expiring soon" | "Valid" {
  if (
    expiry.getTime() <
    new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  )
    return "Expired";
  if (expiry.getTime() <= now.getTime() + days * 86400000)
    return "Expiring soon";
  return "Valid";
}
