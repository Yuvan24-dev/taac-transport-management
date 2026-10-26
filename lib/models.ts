import mongoose, { Schema, models, model } from "mongoose";
const opts = { timestamps: true };
const userSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true, select: false },
    name: { type: String, required: true },
    role: {
      type: String,
      enum: ["Admin", "Director", "Zonal Manager"],
      required: true,
    },
    zone: { type: Schema.Types.ObjectId, ref: "Zone", default: null },
    active: { type: Boolean, default: true },
  },
  opts,
);
const zoneSchema = new Schema(
  {
    name: { type: String, required: true, unique: true },
    code: { type: String, required: true, unique: true },
    active: { type: Boolean, default: true },
  },
  opts,
);
const schoolSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, uppercase: true, trim: true },
    address: { type: String, default: "" },
    zone: { type: Schema.Types.ObjectId, ref: "Zone", required: true },
    contactEmail: { type: String, default: "" },
    active: { type: Boolean, default: true },
  },
  opts,
);
schoolSchema.index({ code: 1 }, { unique: true });
schoolSchema.index({ zone: 1 });
const studentSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    admissionNumber: { type: String, required: true, uppercase: true },
    school: { type: Schema.Types.ObjectId, ref: "School", required: true },
    grade: { type: String, required: true },
    section: { type: String, required: true, default: "A" },
    academicYear: { type: String, required: true, default: "2026-2027" },
    active: { type: Boolean, default: true },
  },
  opts,
);
studentSchema.index(
  { school: 1, admissionNumber: 1, academicYear: 1 },
  { unique: true },
);
studentSchema.index({ name: 1 });
const vehicleSchema = new Schema(
  {
    registration: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
      unique: true,
    },
    fleetNumber: { type: String, required: true, unique: true },
    school: { type: Schema.Types.ObjectId, ref: "School", required: true },
    type: {
      type: String,
      enum: ["School Bus", "Mini Bus", "Van"],
      default: "School Bus",
    },
    capacity: {
      type: Number,
      required: true,
      min: 1,
      validate: Number.isInteger,
    },
    status: {
      type: String,
      enum: ["Active", "Inactive", "Under Maintenance", "Out of Service"],
      default: "Active",
    },
    regularDriver: { type: Schema.Types.ObjectId, ref: "Staff", default: null },
    regularConductor: {
      type: Schema.Types.ObjectId,
      ref: "Staff",
      default: null,
    },
    notes: { type: String, default: "" },
  },
  opts,
);
vehicleSchema.index({ school: 1, status: 1 });
const routeSchema = new Schema(
  {
    name: { type: String, required: true },
    code: { type: String, required: true },
    school: { type: Schema.Types.ObjectId, ref: "School", required: true },
    vehicle: { type: Schema.Types.ObjectId, ref: "Vehicle", default: null },
    stops: [
      {
        name: { type: String, required: true },
        order: { type: Number, required: true, min: 1 },
        time: { type: String, default: "" },
        notes: { type: String, default: "" },
      },
    ],
    departureTime: { type: String, default: "" },
    arrivalTime: { type: String, default: "" },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  opts,
);
routeSchema.index({ school: 1, code: 1 }, { unique: true });
const assignmentSchema = new Schema(
  {
    student: { type: Schema.Types.ObjectId, ref: "Student", required: true },
    school: { type: Schema.Types.ObjectId, ref: "School", required: true },
    route: {
      type: Schema.Types.ObjectId,
      ref: "TransportRoute",
      required: true,
    },
    vehicle: { type: Schema.Types.ObjectId, ref: "Vehicle", required: true },
    stopName: { type: String, required: true },
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date, default: null },
    active: { type: Boolean, default: true },
  },
  opts,
);
assignmentSchema.index(
  { student: 1, active: 1 },
  { unique: true, partialFilterExpression: { active: true } },
);
assignmentSchema.index({ vehicle: 1, active: 1 });
const staffSchema = new Schema(
  {
    name: { type: String, required: true },
    employeeId: { type: String, required: true, unique: true },
    type: { type: String, enum: ["Driver", "Conductor"], required: true },
    phone: { type: String, default: "" },
    licenseNumber: { type: String, default: "" },
    licenseExpiry: { type: Date, default: null },
    school: { type: Schema.Types.ObjectId, ref: "School", required: true },
    status: {
      type: String,
      enum: ["Available", "On Leave", "Inactive"],
      default: "Available",
    },
  },
  opts,
);
const staffLeaveSchema = new Schema(
  {
    staff: { type: Schema.Types.ObjectId, ref: "Staff", required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    reason: { type: String, default: "" },
  },
  opts,
);
const substituteSchema = new Schema(
  {
    vehicle: { type: Schema.Types.ObjectId, ref: "Vehicle", required: true },
    staff: { type: Schema.Types.ObjectId, ref: "Staff", required: true },
    position: { type: String, enum: ["Driver", "Conductor"], required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    notes: { type: String, default: "" },
  },
  opts,
);
const attendanceSchema = new Schema(
  {
    student: { type: Schema.Types.ObjectId, ref: "Student", required: true },
    assignment: {
      type: Schema.Types.ObjectId,
      ref: "TransportAssignment",
      required: true,
    },
    school: { type: Schema.Types.ObjectId, ref: "School", required: true },
    vehicle: { type: Schema.Types.ObjectId, ref: "Vehicle", required: true },
    date: { type: String, required: true },
    status: { type: String, enum: ["Present", "Absent"], required: true },
    notes: { type: String, default: "" },
    recordedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  opts,
);
attendanceSchema.index({ student: 1, date: 1 }, { unique: true });
attendanceSchema.index({ school: 1, date: 1 });
const documentSchema = new Schema(
  {
    vehicle: { type: Schema.Types.ObjectId, ref: "Vehicle", required: true },
    type: {
      type: String,
      enum: [
        "RC",
        "Insurance",
        "Fitness certificate",
        "Permit",
        "Pollution certificate",
        "Other",
      ],
      required: true,
    },
    reference: { type: String, required: true },
    issueDate: { type: Date, default: null },
    expiryDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ["Valid", "Expiring soon", "Expired"],
      default: "Valid",
    },
    notes: { type: String, default: "" },
  },
  opts,
);
documentSchema.index({ vehicle: 1, expiryDate: 1 });
const serviceSchema = new Schema(
  {
    vehicle: { type: Schema.Types.ObjectId, ref: "Vehicle", required: true },
    serviceType: { type: String, required: true },
    serviceDate: { type: Date, required: true },
    description: { type: String, default: "" },
    nextDueDate: { type: Date, default: null },
    notes: { type: String, default: "" },
  },
  opts,
);
serviceSchema.index({ vehicle: 1, nextDueDate: 1 });
const dailyVehicleSchema = new Schema(
  {
    vehicle: { type: Schema.Types.ObjectId, ref: "Vehicle", required: true },
    date: { type: String, required: true },
    status: {
      type: String,
      enum: [
        "Scheduled",
        "Operating",
        "Delayed",
        "Under Maintenance",
        "Out of Service",
      ],
      required: true,
    },
    notes: { type: String, default: "" },
  },
  opts,
);
dailyVehicleSchema.index({ vehicle: 1, date: 1 }, { unique: true });
const activitySchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    action: { type: String, required: true },
    resource: { type: String, required: true },
    resourceId: { type: String, default: "" },
    details: { type: Schema.Types.Mixed, default: {} },
  },
  opts,
);
export const User = models.User || model("User", userSchema);
export const Zone = models.Zone || model("Zone", zoneSchema);
export const School = models.School || model("School", schoolSchema);
export const Student = models.Student || model("Student", studentSchema);
export const Vehicle = models.Vehicle || model("Vehicle", vehicleSchema);
export const Route =
  models.TransportRoute || model("TransportRoute", routeSchema);
export const TransportAssignment =
  models.TransportAssignment || model("TransportAssignment", assignmentSchema);
export const Staff = models.Staff || model("Staff", staffSchema);
export const StaffLeave =
  models.StaffLeave || model("StaffLeave", staffLeaveSchema);
export const SubstituteAssignment =
  models.SubstituteAssignment ||
  model("SubstituteAssignment", substituteSchema);
export const DailyAttendance =
  models.DailyAttendance || model("DailyAttendance", attendanceSchema);
export const VehicleDocument =
  models.VehicleDocument || model("VehicleDocument", documentSchema);
export const ServiceRecord =
  models.ServiceRecord || model("ServiceRecord", serviceSchema);
export const DailyVehicleStatus =
  models.DailyVehicleStatus || model("DailyVehicleStatus", dailyVehicleSchema);
export const ActivityLog =
  models.ActivityLog || model("ActivityLog", activitySchema);
