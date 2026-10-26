import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDB } from "../lib/db";
import {
  User,
  Zone,
  School,
  Student,
  Vehicle,
  Route,
  TransportAssignment,
  Staff,
  StaffLeave,
  SubstituteAssignment,
  DailyAttendance,
  VehicleDocument,
  ServiceRecord,
  DailyVehicleStatus,
} from "../lib/models";
async function seed() {
  await connectDB();
  console.log("Seeding TAAC demo data (idempotent upserts)...");
  const central = await Zone.findOneAndUpdate(
    { code: "CENTRAL" },
    { name: "Central Zone", code: "CENTRAL", active: true },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );
  const west = await Zone.findOneAndUpdate(
    { code: "WEST" },
    { name: "West Zone", code: "WEST", active: true },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );
  const schoolRows = [
    {
      code: "TAAC-01",
      name: "TAAC International School",
      zone: central._id,
      address: "RS Puram, Coimbatore",
    },
    {
      code: "GFA-02",
      name: "Greenfield Academy",
      zone: west._id,
      address: "Peelamedu, Coimbatore",
    },
    {
      code: "HPS-03",
      name: "Horizon Public School",
      zone: central._id,
      address: "Saibaba Colony, Coimbatore",
    },
    {
      code: "LOS-04",
      name: "Little Oaks School",
      zone: west._id,
      address: "Singanallur, Coimbatore",
    },
  ];
  const schoolDocs = [];
  for (const s of schoolRows)
    schoolDocs.push(
      await School.findOneAndUpdate(
        { code: s.code },
        { ...s, active: true },
        { upsert: true, new: true, setDefaultsOnInsert: true },
      ),
    );
  const userSeeds = [
    {
      email: "admin@taac.demo",
      name: "Arun Dev",
      role: "Admin" as const,
      zone: null,
    },
    {
      email: "director@taac.demo",
      name: "Meera Krishnan",
      role: "Director" as const,
      zone: null,
    },
    {
      email: "zonal@taac.demo",
      name: "Sanjay Kumar",
      role: "Zonal Manager" as const,
      zone: central._id,
    },
  ];
  const hash = await bcrypt.hash("TaacDemo2026!", 12);
  for (const u of userSeeds)
    await User.findOneAndUpdate(
      { email: u.email },
      { ...u, passwordHash: hash, active: true },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
  const staffRows = [];
  for (let i = 0; i < 12; i++) {
    const type = i % 2 === 0 ? "Driver" : "Conductor";
    const school = schoolDocs[i % schoolDocs.length];
    staffRows.push(
      await Staff.findOneAndUpdate(
        {
          employeeId: `${type === "Driver" ? "DRV" : "CON"}-${String(i + 1).padStart(3, "0")}`,
        },
        {
          name: [
            "Ramesh Kumar",
            "Priya S.",
            "Arun M.",
            "Meena R.",
            "Suresh B.",
            "Kala V.",
            "Vijay P.",
            "Devi K.",
            "Karthik R.",
            "Lakshmi T.",
            "Mohan K.",
            "Jaya M.",
          ][i],
          employeeId: `${type === "Driver" ? "DRV" : "CON"}-${String(i + 1).padStart(3, "0")}`,
          type,
          phone: `+91 90000${String(10000 + i).slice(-5)}`,
          licenseNumber: type === "Driver" ? `TN-DRV-${1000 + i}` : "",
          licenseExpiry: type === "Driver" ? new Date("2027-08-30") : null,
          school: school._id,
          status: "Available",
        },
        { upsert: true, new: true, setDefaultsOnInsert: true },
      ),
    );
  }
  const regs = [
    ["TN 38 AB 1248", 40, 0],
    ["TN 38 CD 2810", 20, 0],
    ["TN 38 EF 9032", 50, 1],
    ["TN 38 GH 7721", 40, 2],
    ["TN 38 JK 4409", 20, 1],
    ["TN 38 LM 1156", 40, 3],
    ["TN 38 NP 6510", 20, 2],
    ["TN 38 QR 3390", 40, 0],
    ["TN 38 ST 7812", 30, 1],
    ["TN 38 UV 2506", 50, 3],
  ] as const;
  const vehicleDocs = [];
  for (let i = 0; i < regs.length; i++) {
    const [registration, capacity, schoolIndex] = regs[i];
    vehicleDocs.push(
      await Vehicle.findOneAndUpdate(
        { registration },
        {
          registration,
          fleetNumber: `BUS-${String(i + 1).padStart(3, "0")}`,
          school: schoolDocs[schoolIndex]._id,
          capacity,
          type: capacity <= 20 ? "Mini Bus" : "School Bus",
          status:
            i === 3
              ? "Under Maintenance"
              : i === 5
                ? "Out of Service"
                : "Active",
          regularDriver: staffRows[(i * 2) % staffRows.length]._id,
          regularConductor: staffRows[(i * 2 + 1) % staffRows.length]._id,
        },
        { upsert: true, new: true, setDefaultsOnInsert: true },
      ),
    );
  }
  const routeNames = [
    "RS Puram – Peelamedu",
    "Race Course Loop",
    "Avinashi Road",
    "Saibaba Colony",
    "Neelambur Shuttle",
    "Singanallur Route",
    "Town Hall Loop",
    "Vadavalli Route",
    "Ganapathy Connector",
    "Kovaipudur Route",
  ];
  const routeDocs = [];
  for (let i = 0; i < routeNames.length; i++) {
    const school = vehicleDocs[i].school;
    const stops = ["RS Puram", "Peelamedu", "Neelambur"].map((name, j) => ({
      name: i % 2 ? ["Race Course", "Gandhipuram", "School Campus"][j] : name,
      order: j + 1,
      time: ["07:10", "07:28", "07:50"][j],
    }));
    routeDocs.push(
      await Route.findOneAndUpdate(
        { code: `RT-${String(i + 1).padStart(2, "0")}` },
        {
          name: routeNames[i],
          code: `RT-${String(i + 1).padStart(2, "0")}`,
          school,
          vehicle: vehicleDocs[i]._id,
          stops,
          departureTime: "07:00",
          arrivalTime: "08:00",
          status: "Active",
        },
        { upsert: true, new: true, setDefaultsOnInsert: true },
      ),
    );
  }
  const studentNames = [
    "Aarav Krishnan",
    "Ananya Ravi",
    "Adithya Kumar",
    "Diya Prakash",
    "Ishaan Raj",
    "Nila Varun",
    "Rithvik Suresh",
    "Aadhya Mohan",
    "Kavin Ramesh",
    "Meera Balaji",
    "Vihaan Arun",
    "Sanjana K.",
    "Arjun Dev",
    "Harini V.",
    "Nithin S.",
    "Yazhini M.",
    "Pranav G.",
    "Shreya R.",
    "Dhanush P.",
    "Tanvi N.",
    "Rohan B.",
    "Kavya S.",
    "Akash T.",
    "Iniya R.",
    "Vikram D.",
    "Sahana M.",
    "Varun J.",
    "Aditi P.",
    "Siddharth N.",
    "Mithra K.",
    "Abhinav R.",
    "Pavithra S.",
    "Reyansh V.",
    "Anika S.",
    "Dhruv K.",
    "Janani R.",
    "Surya M.",
    "Madhumitha P.",
    "Rithanya D.",
    "Prithvi K.",
  ];
  const studentDocs = [];
  for (let i = 0; i < studentNames.length; i++) {
    const schoolIndex = i % 4;
    studentDocs.push(
      await Student.findOneAndUpdate(
        {
          school: schoolDocs[schoolIndex]._id,
          admissionNumber: `TA${String(2401 + i).padStart(4, "0")}`,
          academicYear: "2026-2027",
        },
        {
          name: studentNames[i],
          school: schoolDocs[schoolIndex]._id,
          admissionNumber: `TA${String(2401 + i).padStart(4, "0")}`,
          grade: [
            "Grade 3",
            "Grade 5",
            "Grade 7",
            "Grade 9",
            "Grade 2",
            "Grade 6",
            "Grade 11",
            "UKG",
          ][i % 8],
          section: ["A", "B", "C"][i % 3],
          academicYear: "2026-2027",
          active: true,
        },
        { upsert: true, new: true, setDefaultsOnInsert: true },
      ),
    );
  }
  for (let i = 0; i < studentDocs.length; i++) {
    const student = studentDocs[i];
    const schoolRoutes = routeDocs
      .map((route, index) => ({ route, index }))
      .filter((item) => String(item.route.school) === String(student.school));
    const chosen = schoolRoutes[i % schoolRoutes.length];
    const routeIndex = chosen.index;
    const vehicle = vehicleDocs[routeIndex];
    const assignment = await TransportAssignment.findOneAndUpdate(
      { student: student._id, active: true },
      {
        student: student._id,
        school: student.school,
        route: routeDocs[routeIndex]._id,
        vehicle: vehicle._id,
        stopName: routeDocs[routeIndex].stops[i % 3].name,
        startDate: new Date("2026-06-01"),
        endDate: null,
        active: true,
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
    const date = "2026-10-22";
    await DailyAttendance.findOneAndUpdate(
      { student: student._id, date },
      {
        student: student._id,
        assignment: assignment._id,
        school: student.school,
        vehicle: vehicle._id,
        date,
        status: i % 9 === 0 ? "Absent" : "Present",
        recordedBy: (await User.findOne({ email: "admin@taac.demo" }))!._id,
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
  }
  const docs = [
    ["Insurance", "2026-10-28"],
    ["RC", "2038-03-11"],
    ["Fitness certificate", "2027-06-10"],
    ["Pollution certificate", "2026-07-14"],
    ["Permit", "2026-11-30"],
    ["Insurance", "2025-09-19"],
  ];
  for (let i = 0; i < docs.length; i++) {
    const [type, expiry] = docs[i];
    await VehicleDocument.findOneAndUpdate(
      { vehicle: vehicleDocs[i]._id, type },
      {
        vehicle: vehicleDocs[i]._id,
        type,
        reference: `DOC-${240 + i}`,
        issueDate: new Date("2025-11-01"),
        expiryDate: new Date(expiry),
        status:
          new Date(expiry) < new Date()
            ? "Expired"
            : new Date(expiry) < new Date(Date.now() + 30 * 86400000)
              ? "Expiring soon"
              : "Valid",
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
  }
  for (let i = 0; i < vehicleDocs.length; i++) {
    await ServiceRecord.findOneAndUpdate(
      { vehicle: vehicleDocs[i]._id, serviceType: "Scheduled inspection" },
      {
        vehicle: vehicleDocs[i]._id,
        serviceType: "Scheduled inspection",
        serviceDate: new Date("2026-04-10"),
        description: "Routine fleet inspection",
        nextDueDate: new Date(i === 3 ? "2026-10-21" : "2026-12-12"),
        notes: "Demo service record",
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
    await DailyVehicleStatus.findOneAndUpdate(
      { vehicle: vehicleDocs[i]._id, date: "2026-10-23" },
      {
        vehicle: vehicleDocs[i]._id,
        date: "2026-10-23",
        status:
          i === 3
            ? "Under Maintenance"
            : i === 5
              ? "Out of Service"
              : "Operating",
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
  }
  const leaveStaff = staffRows[3];
  await StaffLeave.findOneAndUpdate(
    { staff: leaveStaff._id, startDate: new Date("2026-10-23") },
    {
      staff: leaveStaff._id,
      startDate: new Date("2026-10-23"),
      endDate: new Date("2026-10-24"),
      reason: "Planned leave",
    },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );
  await SubstituteAssignment.findOneAndUpdate(
    {
      vehicle: vehicleDocs[1]._id,
      position: "Conductor",
      startDate: new Date("2026-10-23"),
    },
    {
      vehicle: vehicleDocs[1]._id,
      staff: staffRows[11]._id,
      position: "Conductor",
      startDate: new Date("2026-10-23"),
      endDate: new Date("2026-10-24"),
      notes: "Cover planned leave",
    },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );
  console.log(
    "Seed complete. Demo accounts: admin@taac.demo / director@taac.demo / zonal@taac.demo — password: TaacDemo2026!",
  );
  await mongoose.disconnect();
}
seed().catch(async (e) => {
  console.error(e);
  await mongoose.disconnect();
  process.exit(1);
});
