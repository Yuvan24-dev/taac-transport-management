"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  Search,
  RotateCcw,
  Bus,
  Users,
  Route as RouteIcon,
  FileText,
  Wrench,
  ShieldCheck,
  X,
  ArrowLeft,
} from "lucide-react";

type Role = "Admin" | "Director" | "Zonal Manager";
type RouteRec = {
  id: string;
  number: string;
  name: string;
  school: string;
  zone: string;
  stops: string[];
};
type Student = {
  id: number;
  name: string;
  admission: string;
  school: string;
  zone: string;
  grade: string;
  section: string;
  transport: "Both" | "Pickup only" | "Drop only" | "None";
  pickupRoute: string;
  pickupVehicle: string;
  pickupStop: string;
  dropRoute: string;
  dropVehicle: string;
  dropStop: string;
};
type Vehicle = {
  id: number;
  reg: string;
  school: string;
  zone: string;
  capacity: number;
  routeIds: string[];
  status: "Operational" | "Breakdown" | "Maintenance";
  driver: string;
  conductor: string;
};
type Staff = {
  id: number;
  name: string;
  code: string;
  type: "Driver" | "Conductor";
  school: string;
  zone: string;
  status: "Available" | "On leave" | "Inactive";
  license: string;
};
type Doc = {
  id: number;
  vehicle: string;
  type: string;
  ref: string;
  expiry: string;
  notes: string;
  fileName: string;
};
type Maint = {
  id: number;
  vehicle: string;
  type: string;
  description: string;
  scheduled: string;
  status: "Scheduled" | "In Progress" | "Completed" | "Cancelled";
  cost: number;
  notes: string;
};
type Data = {
  routes: RouteRec[];
  students: Student[];
  vehicles: Vehicle[];
  staff: Staff[];
  docs: Doc[];
  maintenance: Maint[];
  daily: Record<string, "Operational" | "Breakdown" | "Maintenance">;
};
const schools = [
  { name: "TAAC International School", zone: "Central Zone" },
  { name: "Greenfield Academy", zone: "West Zone" },
  { name: "Horizon Public School", zone: "Central Zone" },
  { name: "Little Oaks School", zone: "West Zone" },
];
const routeSeeds: RouteRec[] = [
  {
    id: "r1",
    number: "101",
    name: "RS Puram – Peelamedu",
    school: schools[0].name,
    zone: "Central Zone",
    stops: ["RS Puram", "Peelamedu", "School Campus"],
  },
  {
    id: "r2",
    number: "102",
    name: "Race Course Loop",
    school: schools[0].name,
    zone: "Central Zone",
    stops: ["Race Course", "Gandhipuram", "School Campus"],
  },
  {
    id: "r3",
    number: "201",
    name: "Avinashi Road",
    school: schools[1].name,
    zone: "West Zone",
    stops: ["Neelambur", "Avinashi Road", "School Campus"],
  },
  {
    id: "r4",
    number: "202",
    name: "Saibaba Colony",
    school: schools[2].name,
    zone: "Central Zone",
    stops: ["Saibaba Colony", "Town Hall", "School Campus"],
  },
];
const seed: Data = {
  routes: routeSeeds,
  vehicles: [
    {
      id: 1,
      reg: "TN 38 AB 1248",
      school: schools[0].name,
      zone: "Central Zone",
      capacity: 40,
      routeIds: ["r1", "r2"],
      status: "Operational",
      driver: "Ramesh Kumar",
      conductor: "Priya S.",
    },
    {
      id: 2,
      reg: "TN 38 CD 2810",
      school: schools[0].name,
      zone: "Central Zone",
      capacity: 20,
      routeIds: ["r2"],
      status: "Operational",
      driver: "Arun M.",
      conductor: "Meena R.",
    },
    {
      id: 3,
      reg: "TN 38 EF 9032",
      school: schools[1].name,
      zone: "West Zone",
      capacity: 50,
      routeIds: ["r3"],
      status: "Operational",
      driver: "Suresh B.",
      conductor: "Kala V.",
    },
    {
      id: 4,
      reg: "TN 38 GH 7721",
      school: schools[2].name,
      zone: "Central Zone",
      capacity: 40,
      routeIds: ["r4"],
      status: "Maintenance",
      driver: "Vijay P.",
      conductor: "Devi K.",
    },
  ],
  students: Array.from({ length: 24 }, (_, i) => {
    const school = schools[i % 4],
      route = routeSeeds[i % 4];
    return {
      id: i + 1,
      name: [
        "Aarav Krishnan",
        "Ananya Ravi",
        "Adithya Kumar",
        "Diya Prakash",
        "Ishaan Raj",
        "Nila Varun",
      ][i % 6],
      admission: `TA${2401 + i}`,
      school: school.name,
      zone: school.zone,
      grade: [
        "Pre-KG",
        "LKG",
        "UKG",
        ...Array.from({ length: 12 }, (_, j) => `Grade ${j + 1}`),
      ][i % 15],
      section: ["A", "B", "C"][i % 3],
      transport:
        i % 7 === 0
          ? "None"
          : i % 5 === 0
            ? "Pickup only"
            : i % 4 === 0
              ? "Drop only"
              : "Both",
      pickupRoute: i % 7 === 0 || i % 4 === 0 ? "" : route.id,
      pickupVehicle:
        i % 7 === 0 || i % 4 === 0
          ? ""
          : i % 4 === 0
            ? ""
            : [1, 2, 3, 4][i % 4] === 1
              ? "TN 38 AB 1248"
              : i % 4 === 1
                ? "TN 38 CD 2810"
                : i % 4 === 2
                  ? "TN 38 EF 9032"
                  : "TN 38 GH 7721",
      pickupStop: route.stops[0],
      dropRoute: i % 7 === 0 || i % 5 === 0 ? "" : route.id,
      dropVehicle:
        i % 7 === 0 || i % 5 === 0
          ? ""
          : [1, 2, 3, 4][i % 4] === 1
            ? "TN 38 AB 1248"
            : i % 4 === 1
              ? "TN 38 CD 2810"
              : i % 4 === 2
                ? "TN 38 EF 9032"
                : "TN 38 GH 7721",
      dropStop: route.stops[1],
    };
  }),
  staff: [
    {
      id: 1,
      name: "Ramesh Kumar",
      code: "DRV-001",
      type: "Driver",
      school: schools[0].name,
      zone: "Central Zone",
      status: "Available",
      license: "TN-DRV-1001",
    },
    {
      id: 2,
      name: "Priya S.",
      code: "CON-002",
      type: "Conductor",
      school: schools[0].name,
      zone: "Central Zone",
      status: "Available",
      license: "",
    },
    {
      id: 3,
      name: "Suresh B.",
      code: "DRV-005",
      type: "Driver",
      school: schools[1].name,
      zone: "West Zone",
      status: "Available",
      license: "TN-DRV-1005",
    },
  ],
  docs: [
    {
      id: 1,
      vehicle: "TN 38 AB 1248",
      type: "Insurance",
      ref: "INS-1248",
      expiry: "2026-10-28",
      notes: "Renewal initiated",
      fileName: "",
    },
    {
      id: 2,
      vehicle: "TN 38 AB 1248",
      type: "Registration Certificate",
      ref: "RC-1248",
      expiry: "2038-03-11",
      notes: "Original verified",
      fileName: "",
    },
    {
      id: 3,
      vehicle: "TN 38 EF 9032",
      type: "Fitness certificate",
      ref: "FC-9032",
      expiry: "2026-07-14",
      notes: "Renewal required",
      fileName: "",
    },
  ],
  maintenance: [
    {
      id: 1,
      vehicle: "TN 38 GH 7721",
      type: "Engine service",
      description: "Routine service and inspection",
      scheduled: "2026-10-21",
      status: "In Progress",
      cost: 12500,
      notes: "Do not dispatch until cleared",
    },
  ],
  daily: {},
};
const classes = [
  "Pre-KG",
  "LKG",
  "UKG",
  ...Array.from({ length: 12 }, (_, i) => `Grade ${i + 1}`),
];
function docStatus(d: Doc) {
  if (!d.ref || !d.expiry) return "Missing";
  const days =
    (new Date(d.expiry + "T00:00:00").getTime() - Date.now()) / 86400000;
  return days < 0 ? "Expired" : days <= 30 ? "Expiring Soon" : "Valid";
}
export default function V3Page({
  embedded = false,
  initialTab = "Students",
}: {
  embedded?: boolean;
  initialTab?: string;
}) {
  const router = useRouter();
  const [data, setData] = useState<Data>(seed);
  const [ready, setReady] = useState(false);
  const [role, setRole] = useState<Role>("Admin");
  const [tab, setTab] = useState(initialTab);
  const [search, setSearch] = useState("");
  const [grade, setGrade] = useState("All classes");
  const [section, setSection] = useState("All sections");
  const [school, setSchool] = useState("All schools");
  const [kind, setKind] = useState("Pickup");
  const [routeId, setRouteId] = useState("r1");
  const [vehicleReg, setVehicleReg] = useState("TN 38 AB 1248");
  const [studentId, setStudentId] = useState("");
  const [stop, setStop] = useState("");
  const [form, setForm] = useState<Record<string, string>>({});
  const [editId, setEditId] = useState<number | null>(null);
  const [toast, setToast] = useState("");
  const [documentsVehicle, setDocumentsVehicle] = useState<string | null>(null);
  useEffect(() => {
    const session = localStorage.getItem("taac-demo-session");
    if (!session) {
      router.replace("/login");
      return;
    }
    try {
      const s = JSON.parse(session);
      if (s.role) setRole(s.role);
      const old = JSON.parse(localStorage.getItem("taac-v3-data") || "null");
      if (old) setData({ ...seed, ...old });
      else {
        const v2 = JSON.parse(localStorage.getItem("taac-demo-data") || "null");
        if (v2?.students && v2?.vehicles) {
          setData((d) => ({
            ...d,
            students: d.students.map((s, i) => ({
              ...s,
              name: v2.students[i]?.name || s.name,
              school: v2.students[i]?.school || s.school,
              grade: v2.students[i]?.grade || s.grade,
              section: v2.students[i]?.section || s.section,
            })),
            vehicles: d.vehicles.map((v) => ({
              ...v,
              capacity:
                v2.vehicles.find((x: any) => x.reg === v.reg)?.capacity ||
                v.capacity,
            })),
          }));
        }
      }
    } catch {}
    setReady(true);
  }, [router]);
  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);
  useEffect(() => {
    if (ready) {
      localStorage.setItem("taac-v3-data", JSON.stringify(data));
      const old = JSON.parse(localStorage.getItem("taac-demo-data") || "{}");
      localStorage.setItem(
        "taac-demo-data",
        JSON.stringify({
          ...old,
          students: data.students.map((s) => ({
            ...s,
            route:
              data.routes.find((r) => r.id === s.pickupRoute)?.name ||
              data.routes.find((r) => r.id === s.dropRoute)?.name ||
              "",
            vehicle: s.pickupVehicle || s.dropVehicle,
            stop: s.pickupStop || s.dropStop,
          })),
          vehicles: data.vehicles.map((v) => ({
            ...v,
            route: data.routes
              .filter((r) => v.routeIds.includes(r.id))
              .map((r) => r.name)
              .join(", "),
            status:
              v.status === "Operational"
                ? "Operating"
                : v.status === "Maintenance"
                  ? "Under Maintenance"
                  : "Out of Service",
            occupancy: Math.min(
              v.capacity,
              data.students.filter(
                (s) => s.pickupVehicle === v.reg || s.dropVehicle === v.reg,
              ).length,
            ),
          })),
        }),
      );
    }
  }, [data, ready]);
  const zoneSchools =
    role === "Zonal Manager"
      ? schools.filter((s) => s.zone === "Central Zone")
      : schools;
  const allowedStudents = data.students.filter(
    (s) =>
      (role !== "Zonal Manager" || s.zone === "Central Zone") &&
      (school === "All schools" || s.school === school) &&
      (grade === "All classes" || s.grade === grade) &&
      (section === "All sections" || s.section === section) &&
      `${s.name} ${s.admission} ${s.school}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  const route = data.routes.find((r) => r.id === routeId);
  const eligibleVehicles = data.vehicles.filter(
    (v) =>
      v.school === route?.school &&
      v.routeIds.includes(routeId) &&
      v.status === "Operational" &&
      v.capacity >
        data.students.filter(
          (s) =>
            (kind === "Pickup" ? s.pickupVehicle : s.dropVehicle) === v.reg,
        ).length,
  );
  const eligibleStudents = data.students.filter(
    (s) =>
      s.school === data.vehicles.find((v) => v.reg === vehicleReg)?.school &&
      (kind === "Pickup" ? !s.pickupVehicle : !s.dropVehicle) &&
      (s.transport === "Both" ||
        (kind === "Pickup" && s.transport === "Pickup only") ||
        (kind === "Drop" && s.transport === "Drop only")) &&
      (role !== "Zonal Manager" || s.zone === "Central Zone"),
  );
  function msg(t: string) {
    setToast(t);
    setTimeout(() => setToast(""), 2800);
  }
  function openForm(type: string, id?: number) {
    setTab(type);
    setEditId(id ?? null);
    setForm({});
  }
  function saveStudent() {
    const name = form.name?.trim();
    const sch = form.school || zoneSchools[0]?.name;
    const sc = schools.find((s) => s.name === sch);
    if (!name || !sc) {
      msg("Student name and school are required");
      return;
    }
    const t = (form.transport || "Both") as Student["transport"];
    const pRoute = form.pickupRoute || "",
      dRoute = form.dropRoute || "";
    if (
      t !== "None" &&
      (((t === "Both" || t === "Pickup only") && !pRoute) ||
        ((t === "Both" || t === "Drop only") && !dRoute))
    ) {
      msg("Choose the required pickup/drop route");
      return;
    }
    const student: Student = {
      id: editId || Math.max(0, ...data.students.map((s) => s.id)) + 1,
      name,
      admission: form.admission || `TA${2500 + data.students.length}`,
      school: sch,
      zone: sc.zone,
      grade: form.grade || "Grade 5",
      section: form.section || "A",
      transport: t,
      pickupRoute: pRoute,
      pickupVehicle: form.pickupVehicle || "",
      pickupStop: form.pickupStop || "",
      dropRoute: dRoute,
      dropVehicle: form.dropVehicle || "",
      dropStop: form.dropStop || "",
    };
    if (
      (student.pickupVehicle &&
        !data.vehicles.some(
          (v) =>
            v.reg === student.pickupVehicle &&
            v.routeIds.includes(pRoute) &&
            v.status === "Operational",
        )) ||
      (student.dropVehicle &&
        !data.vehicles.some(
          (v) =>
            v.reg === student.dropVehicle &&
            v.routeIds.includes(dRoute) &&
            v.status === "Operational",
        ))
    ) {
      msg("Vehicle must be operational and eligible for the selected route");
      return;
    }
    setData((d) => ({
      ...d,
      students: editId
        ? d.students.map((s) => (s.id === editId ? student : s))
        : [...d.students, student],
    }));
    msg("Student saved to demo data");
    setTab("Students");
  }
  function saveAssign() {
    const id = Number(studentId),
      s = data.students.find((s) => s.id === id),
      v = data.vehicles.find((v) => v.reg === vehicleReg),
      r = data.routes.find((r) => r.id === routeId);
    if (!s || !v || !r) {
      msg("Choose a student, route and vehicle");
      return;
    }
    if (
      v.school !== s.school ||
      r.school !== s.school ||
      !v.routeIds.includes(r.id)
    ) {
      msg(
        "Student, route and vehicle must belong to the same school and route",
      );
      return;
    }
    if (v.status !== "Operational") {
      msg("Vehicle is unavailable for assignment");
      return;
    }
    if (
      data.students.filter(
        (x) => (kind === "Pickup" ? x.pickupVehicle : x.dropVehicle) === v.reg,
      ).length >= v.capacity
    ) {
      msg("Vehicle is at capacity");
      return;
    }
    if (kind === "Pickup")
      setData((d) => ({
        ...d,
        students: d.students.map((x) =>
          x.id === id
            ? {
                ...x,
                pickupRoute: r.id,
                pickupVehicle: v.reg,
                pickupStop: stop || r.stops[0],
              }
            : x,
        ),
      }));
    else
      setData((d) => ({
        ...d,
        students: d.students.map((x) =>
          x.id === id
            ? {
                ...x,
                dropRoute: r.id,
                dropVehicle: v.reg,
                dropStop: stop || r.stops[0],
              }
            : x,
        ),
      }));
    msg(`${kind} assignment saved`);
    setStudentId("");
  }
  function saveVehicle() {
    const reg = form.reg?.trim().toUpperCase();
    const sc = schools.find(
      (s) => s.name === (form.school || zoneSchools[0]?.name),
    );
    const selectedRoutes = (form.routeIds || "")
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean);
    if (!reg || !sc || !selectedRoutes.length) {
      msg("Registration, school and at least one route are required");
      return;
    }
    if (
      data.vehicles.some(
        (v) => v.reg.toLowerCase() === reg.toLowerCase() && v.id !== editId,
      )
    ) {
      msg("That registration already exists");
      return;
    }
    const valid = selectedRoutes.every((id) =>
      data.routes.some(
        (r) => r.id === id && r.school === sc.name && r.zone === sc.zone,
      ),
    );
    if (!valid) {
      msg("Choose routes that belong to the selected school and zone");
      return;
    }
    const vehicle: Vehicle = {
      id: editId || Math.max(0, ...data.vehicles.map((v) => v.id)) + 1,
      reg,
      school: sc.name,
      zone: sc.zone,
      capacity: Math.max(1, Number(form.capacity) || 1),
      routeIds: selectedRoutes,
      status: (form.status || "Operational") as Vehicle["status"],
      driver: form.driver || "Unassigned",
      conductor: form.conductor || "Unassigned",
    };
    if (editId) {
      const invalid = data.students.filter(
        (st) =>
          (st.pickupVehicle ===
            data.vehicles.find((v) => v.id === editId)?.reg &&
            !selectedRoutes.includes(st.pickupRoute)) ||
          (st.dropVehicle === data.vehicles.find((v) => v.id === editId)?.reg &&
            !selectedRoutes.includes(st.dropRoute)),
      );
      if (
        invalid.length &&
        !window.confirm(
          `${invalid.length} existing assignment(s) use routes this vehicle will no longer serve. Keep the assignments and resolve them manually?`,
        )
      ) {
        return;
      }
    }
    setData((d) => ({
      ...d,
      vehicles: editId
        ? d.vehicles.map((v) => (v.id === editId ? vehicle : v))
        : [...d.vehicles, vehicle],
    }));
    setTab("Vehicles");
    msg("Vehicle and route eligibility saved");
  }
  function saveOther() {
    if (role === "Director") {
      msg("Director access is read-only");
      return;
    }
    if (tab === "Routes" || tab === "Route form") {
      const number = form.number?.trim();
      if (!number || !form.name?.trim()) {
        msg("Route number and name are required");
        return;
      }
      if (
        data.routes.some(
          (r) =>
            r.number.toLowerCase() === number.toLowerCase() && r.id !== form.id,
        )
      ) {
        msg("Route number must be unique");
        return;
      }
      const sc = schools.find(
        (s) => s.name === (form.school || zoneSchools[0].name),
      )!;
      const r: RouteRec = {
        id: form.id || `r${Date.now()}`,
        number,
        name: form.name,
        school: sc.name,
        zone: sc.zone,
        stops: (form.stops || "School Campus")
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean),
      };
      setData((d) => ({
        ...d,
        routes: form.id
          ? d.routes.map((x) => (x.id === form.id ? r : x))
          : [...d.routes, r],
      }));
      msg("Route saved");
    } else if (tab === "Staff" || tab === "Staff form") {
      if (
        !form.name?.trim() ||
        !form.code?.trim() ||
        data.staff.some(
          (s) =>
            s.code.toLowerCase() === form.code.toLowerCase() && s.id !== editId,
        )
      ) {
        msg("Name required; staff ID must be unique");
        return;
      }
      const sc = schools.find(
        (s) => s.name === (form.school || zoneSchools[0].name),
      )!;
      const s: Staff = {
        id: editId || Date.now(),
        name: form.name,
        code: form.code,
        type: (form.type || "Driver") as Staff["type"],
        school: sc.name,
        zone: sc.zone,
        status: (form.status || "Available") as Staff["status"],
        license: form.license || "",
      };
      setData((d) => ({
        ...d,
        staff: editId
          ? d.staff.map((x) => (x.id === editId ? s : x))
          : [...d.staff, s],
      }));
      msg("Staff record saved");
    } else if (tab === "Documents" || tab === "Documents form") {
      if (!form.vehicle || !form.type || !form.ref) {
        msg("Vehicle, document type and reference are required");
        return;
      }
      const doc: Doc = {
        id: editId || Date.now(),
        vehicle: form.vehicle,
        type: form.type,
        ref: form.ref,
        expiry: form.expiry || "",
        notes: form.notes || "",
        fileName: form.fileName || "",
      };
      setData((d) => ({
        ...d,
        docs: editId
          ? d.docs.map((x) => (x.id === editId ? doc : x))
          : [...d.docs, doc],
      }));
      msg("Document metadata saved. File selection is local only.");
    } else if (tab === "Maintenance" || tab === "Maintenance form") {
      if (!form.vehicle || !form.type) {
        msg("Vehicle and service type are required");
        return;
      }
      const m: Maint = {
        id: editId || Date.now(),
        vehicle: form.vehicle,
        type: form.type,
        description: form.description || "",
        scheduled: form.scheduled || "",
        status: (form.status || "Scheduled") as Maint["status"],
        cost: Number(form.cost) || 0,
        notes: form.notes || "",
      };
      setData((d) => ({
        ...d,
        maintenance: editId
          ? d.maintenance.map((x) => (x.id === editId ? m : x))
          : [...d.maintenance, m],
      }));
      msg("Maintenance record saved");
    }
    setForm({});
    setEditId(null);
  }
  const tabs = [
    "Students",
    "Assignments",
    "Vehicles",
    "Operations",
    "Routes",
    "Staff",
    "Documents",
    "Maintenance",
  ];
  if (!ready)
    return (
      <main className={embedded ? "v3-page v3-embedded" : "v3-page"}>
        Loading demo workspace…
      </main>
    );
  return (
    <main className={embedded ? "v3-page v3-embedded" : "v3-page"}>
      {!embedded && (
        <>
          <header className="v3-header">
            <div>
              <h1>TAAC Transport Management</h1>
              <p>Shared demo data · changes persist in this browser</p>
            </div>
            <span className="status blue">
              <ShieldCheck size={13} /> {role}
            </span>
          </header>
          <nav className="v3-tabs">
            {tabs.map((t) => (
              <button
                key={t}
                className={tab === t ? "active" : ""}
                onClick={() => {
                  setTab(t);
                  setSearch("");
                }}
              >
                {t}
              </button>
            ))}
          </nav>
        </>
      )}
      <div className="v3-tools">
        <label className="v3-search">
          <Search size={16} />
          <input
            placeholder="Search records…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        {tab === "Students" && (
          <>
            <select value={school} onChange={(e) => setSchool(e.target.value)}>
              <option>All schools</option>
              {zoneSchools.map((s) => (
                <option key={s.name}>{s.name}</option>
              ))}
            </select>
            <select value={grade} onChange={(e) => setGrade(e.target.value)}>
              <option>All classes</option>
              {[
                ...new Set([...classes, ...data.students.map((s) => s.grade)]),
              ].map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
            <select
              value={section}
              onChange={(e) => setSection(e.target.value)}
            >
              <option>All sections</option>
              {[...new Set(data.students.map((s) => s.section))].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <button
              className="btn btn-outline"
              onClick={() => {
                setSchool("All schools");
                setGrade("All classes");
                setSection("All sections");
                setSearch("");
              }}
            >
              <RotateCcw size={14} /> Reset
            </button>
          </>
        )}
        {role !== "Director" &&
          ["Students", "Routes", "Staff", "Documents", "Maintenance"].includes(
            tab,
          ) && (
            <button
              className="btn btn-primary"
              onClick={() => {
                setEditId(null);
                setForm({});
                setTab(
                  tab === "Students"
                    ? "Student form"
                    : tab === "Routes"
                      ? "Route form"
                      : tab === "Staff"
                        ? "Staff form"
                        : tab === "Documents"
                          ? "Documents form"
                          : "Maintenance form",
                );
              }}
            >
              <Plus size={15} /> Add{" "}
              {tab === "Students"
                ? "student"
                : tab === "Routes"
                  ? "route"
                  : tab === "Staff"
                    ? "staff"
                    : tab === "Documents"
                      ? "document"
                      : "maintenance"}
            </button>
          )}
      </div>
      {toast && <div className="v3-toast">{toast}</div>}
      {tab === "Students" && (
        <>
          <div className="v3-stats">
            <b>
              {allowedStudents.length} <small>matching students</small>
            </b>
            <b>
              {
                allowedStudents.filter(
                  (s) =>
                    s.transport === "None" ||
                    (!s.pickupVehicle && !s.dropVehicle),
                ).length
              }{" "}
              <small>without full assignment</small>
            </b>
            <b>
              {allowedStudents.filter((s) => s.pickupVehicle).length}{" "}
              <small>pickup assigned</small>
            </b>
            <b>
              {allowedStudents.filter((s) => s.dropVehicle).length}{" "}
              <small>drop assigned</small>
            </b>
          </div>
          <div className="v3-table-wrap">
            <table className="v3-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>School / class</th>
                  <th>Transport</th>
                  <th>Pickup route / vehicle / stop</th>
                  <th>Drop route / vehicle / stop</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {allowedStudents.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <b>{s.name}</b>
                      <small>{s.admission}</small>
                    </td>
                    <td>
                      {s.school}
                      <small>
                        {s.grade} · {s.section} · {s.zone}
                      </small>
                    </td>
                    <td>{s.transport}</td>
                    <td>
                      {data.routes.find((r) => r.id === s.pickupRoute)
                        ?.number || "—"}
                      <small>
                        {s.pickupVehicle || "Unassigned"} ·{" "}
                        {s.pickupStop || "No stop"}
                      </small>
                    </td>
                    <td>
                      {data.routes.find((r) => r.id === s.dropRoute)?.number ||
                        "—"}
                      <small>
                        {s.dropVehicle || "Unassigned"} ·{" "}
                        {s.dropStop || "No stop"}
                      </small>
                    </td>
                    <td>
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => {
                          setEditId(s.id);
                          setForm(
                            Object.fromEntries(
                              Object.entries(s).map(([k, v]) => [
                                k,
                                String(v ?? ""),
                              ]),
                            ),
                          );
                          setTab("Student form");
                        }}
                      >
                        Edit
                      </button>{" "}
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => {
                          setStudentId(String(s.id));
                          setKind("Pickup");
                          setTab("Assignments");
                        }}
                      >
                        Assign
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!allowedStudents.length && (
              <p className="v3-empty">
                No students match these filters. Try resetting the class,
                section, or school filters.
              </p>
            )}
          </div>
        </>
      )}
      {tab === "Student form" && (
        <FormPanel
          title={editId ? "Edit student" : "Add student"}
          fields={[
            ["name", "Student name"],
            ["admission", "Student ID"],
            ["school", "School", zoneSchools.map((s) => s.name)],
            ["grade", "Class", classes],
            ["section", "Section", ["A", "B", "C", "D"]],
            [
              "transport",
              "Transport requirement",
              ["Both", "Pickup only", "Drop only", "None"],
            ],
            [
              "pickupRoute",
              "Pickup route",
              data.routes.map((r) => ({
                label: `${r.number} · ${r.name}`,
                value: r.id,
              })),
            ],
            [
              "pickupVehicle",
              "Pickup vehicle",
              data.vehicles
                .filter(
                  (v) =>
                    v.status === "Operational" &&
                    v.routeIds.includes(form.pickupRoute || "r1"),
                )
                .map((v) => v.reg),
            ],
            [
              "pickupStop",
              "Pickup stop",
              data.routes.find((r) => r.id === form.pickupRoute)?.stops || [],
            ],
            [
              "dropRoute",
              "Drop route",
              data.routes.map((r) => ({
                label: `${r.number} · ${r.name}`,
                value: r.id,
              })),
            ],
            [
              "dropVehicle",
              "Drop vehicle",
              data.vehicles
                .filter(
                  (v) =>
                    v.status === "Operational" &&
                    v.routeIds.includes(form.dropRoute || ""),
                )
                .map((v) => v.reg),
            ],
            [
              "dropStop",
              "Drop stop",
              data.routes.find((r) => r.id === form.dropRoute)?.stops || [],
            ],
          ]}
          form={form}
          setForm={setForm}
          onSave={saveStudent}
          onCancel={() => setTab("Students")}
        />
      )}
      {tab === "Assignments" && (
        <section className="v3-card">
          <h2>
            <Users size={19} /> Assign pickup or drop
          </h2>
          <div className="v3-form-grid">
            <Field
              label="Assignment type"
              value={kind}
              options={["Pickup", "Drop"]}
              onChange={(v) => {
                setKind(v);
                setStudentId("");
              }}
            />
            <Field
              label="Route number"
              value={routeId}
              options={data.routes.map((r) => ({
                label: `${r.number} · ${r.name}`,
                value: r.id,
              }))}
              onChange={(v) => {
                setRouteId(v);
                setVehicleReg("");
                setStop("");
              }}
            />
            <Field
              label="Vehicle"
              value={vehicleReg}
              options={eligibleVehicles.map((v) => ({
                label: `${v.reg} · ${v.capacity - data.students.filter((s) => (kind === "Pickup" ? s.pickupVehicle : s.dropVehicle) === v.reg).length} seats left`,
                value: v.reg,
              }))}
              onChange={setVehicleReg}
            />
            <Field
              label="Student"
              value={studentId}
              options={data.students
                .filter(
                  (s) =>
                    s.school === route?.school &&
                    (s.transport === "Both" ||
                      (kind === "Pickup" && s.transport === "Pickup only") ||
                      (kind === "Drop" && s.transport === "Drop only")) &&
                    (!(kind === "Pickup" ? s.pickupVehicle : s.dropVehicle) ||
                      s.id === Number(studentId)),
                )
                .filter(
                  (s) => role !== "Zonal Manager" || s.zone === "Central Zone",
                )
                .map((s) => ({
                  label: `${s.name} · ${s.admission}`,
                  value: String(s.id),
                }))}
              onChange={setStudentId}
            />
            <Field
              label="Stop"
              value={stop || route?.stops[0] || ""}
              options={route?.stops || []}
              onChange={setStop}
            />
          </div>
          <p className="v3-help">
            Pickup and drop are stored independently. Existing assignment of the
            opposite type does not block assignment.
          </p>
          <button
            className="btn btn-primary"
            onClick={saveAssign}
            disabled={role === "Director"}
          >
            Save {kind.toLowerCase()} assignment
          </button>
          <h3>Current assignments</h3>
          <div className="v3-table-wrap">
            <table className="v3-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Type</th>
                  <th>Route</th>
                  <th>Vehicle</th>
                  <th>Stop</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {data.students
                  .filter(
                    (s) =>
                      (role !== "Zonal Manager" || s.zone === "Central Zone") &&
                      `${s.name} ${s.admission}`
                        .toLowerCase()
                        .includes(search.toLowerCase()),
                  )
                  .flatMap((s) =>
                    [
                      {
                        s,
                        type: "Pickup" as const,
                        route: s.pickupRoute,
                        vehicle: s.pickupVehicle,
                        stop: s.pickupStop,
                      },
                      {
                        s,
                        type: "Drop" as const,
                        route: s.dropRoute,
                        vehicle: s.dropVehicle,
                        stop: s.dropStop,
                      },
                    ]
                      .filter((a) => a.vehicle)
                      .map((a, i) => (
                        <tr key={`${s.id}-${a.type}`}>
                          <td>{s.name}</td>
                          <td>{a.type}</td>
                          <td>
                            {data.routes.find((r) => r.id === a.route)
                              ?.number || "—"}
                          </td>
                          <td>{a.vehicle}</td>
                          <td>{a.stop}</td>
                          <td>
                            {role !== "Director" && (
                              <button
                                className="btn btn-outline btn-sm"
                                onClick={() =>
                                  setData((d) => ({
                                    ...d,
                                    students: d.students.map((x) =>
                                      x.id === s.id
                                        ? {
                                            ...x,
                                            ...(a.type === "Pickup"
                                              ? {
                                                  pickupRoute: "",
                                                  pickupVehicle: "",
                                                  pickupStop: "",
                                                }
                                              : {
                                                  dropRoute: "",
                                                  dropVehicle: "",
                                                  dropStop: "",
                                                }),
                                          }
                                        : x,
                                    ),
                                  }))
                                }
                              >
                                Unassign
                              </button>
                            )}
                          </td>
                        </tr>
                      )),
                  )}
              </tbody>
            </table>
          </div>
        </section>
      )}
      {tab === "Vehicle form" && (
        <section className="v3-card">
          <h2>
            <Bus size={19} />
            {editId ? "Edit vehicle" : "Add vehicle"}
          </h2>
          <div className="v3-form-grid">
            <Field
              label="Registration number"
              value={form.reg || ""}
              onChange={(v) => setForm((f) => ({ ...f, reg: v }))}
            />
            <Field
              label="School"
              value={form.school || zoneSchools[0]?.name || ""}
              options={zoneSchools.map((s) => s.name)}
              onChange={(v) =>
                setForm((f) => ({
                  ...f,
                  school: v,
                  zone: zoneSchools.find((s) => s.name === v)?.zone || "",
                }))
              }
            />
            <Field
              label="Capacity"
              value={form.capacity || "40"}
              onChange={(v) => setForm((f) => ({ ...f, capacity: v }))}
            />
            <Field
              label="Driver"
              value={form.driver || ""}
              onChange={(v) => setForm((f) => ({ ...f, driver: v }))}
            />
            <Field
              label="Conductor"
              value={form.conductor || ""}
              onChange={(v) => setForm((f) => ({ ...f, conductor: v }))}
            />
            <Field
              label="Status"
              value={form.status || "Operational"}
              options={["Operational", "Breakdown", "Maintenance"]}
              onChange={(v) => setForm((f) => ({ ...f, status: v }))}
            />
          </div>
          <div className="v3-route-checks">
            <b>
              Routes served <span>*</span>
            </b>
            <p>Select one or more routes belonging to the selected school.</p>
            {data.routes
              .filter(
                (r) =>
                  r.school === (form.school || zoneSchools[0]?.name) &&
                  r.zone ===
                    (form.zone ||
                      zoneSchools.find((s) => s.name === form.school)?.zone ||
                      zoneSchools[0]?.zone),
              )
              .map((r) => (
                <label key={r.id}>
                  <input
                    type="checkbox"
                    checked={(form.routeIds || "").split(",").includes(r.id)}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        routeIds: e.target.checked
                          ? [
                              ...(f.routeIds || "").split(",").filter(Boolean),
                              r.id,
                            ].join(",")
                          : (f.routeIds || "")
                              .split(",")
                              .filter((x) => x && x !== r.id)
                              .join(","),
                      }))
                    }
                  />
                  <span>
                    <b>
                      {r.number} · {r.name}
                    </b>
                    <small>{r.stops.join(" → ")}</small>
                  </span>
                </label>
              ))}
          </div>
          <div className="v3-actions">
            <button
              className="btn btn-outline"
              onClick={() => setTab("Vehicles")}
            >
              <ArrowLeft size={15} /> Back to Vehicles
            </button>
            <button className="btn btn-primary" onClick={saveVehicle}>
              Save vehicle
            </button>
          </div>
        </section>
      )}
      {tab === "Vehicles" && (
        <>
          <div className="v3-page-actions">
            {role !== "Director" && (
              <button
                className="btn btn-primary"
                onClick={() => {
                  setEditId(null);
                  setForm({
                    school: zoneSchools[0]?.name || schools[0].name,
                    zone: zoneSchools[0]?.zone || "Central Zone",
                    status: "Operational",
                    capacity: "40",
                    routeIds: "",
                  });
                  setTab("Vehicle form");
                }}
              >
                <Plus size={15} /> Add vehicle
              </button>
            )}
          </div>
          <DataTable
            title="Fleet and route eligibility"
            rows={data.vehicles
              .filter(
                (v) =>
                  (role !== "Zonal Manager" || v.zone === "Central Zone") &&
                  `${v.reg} ${v.school}`
                    .toLowerCase()
                    .includes(search.toLowerCase()),
              )
              .map((v) => ({
                cells: [
                  v.reg,
                  v.school,
                  data.routes
                    .filter((r) => v.routeIds.includes(r.id))
                    .map((r) => `${r.number} · ${r.name}`)
                    .join(", "),
                  `${data.students.filter((s) => s.pickupVehicle === v.reg || s.dropVehicle === v.reg).length}/${v.capacity}`,
                  v.status,
                  `${v.driver} / ${v.conductor}`,
                ],
                action: (
                  <div className="v3-row-actions">
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => setDocumentsVehicle(v.reg)}
                    >
                      View Documents
                    </button>
                    {role !== "Director" && (
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => {
                          setEditId(v.id);
                          setForm({
                            ...v,
                            capacity: String(v.capacity),
                            routeIds: v.routeIds.join(","),
                          } as unknown as Record<string, string>);
                          setTab("Vehicle form");
                        }}
                      >
                        Edit
                      </button>
                    )}
                    {role !== "Director" && (
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => {
                          setVehicleReg(v.reg);
                          setRouteId(v.routeIds[0] || "");
                          setTab("Assignments");
                        }}
                      >
                        Assign student
                      </button>
                    )}
                  </div>
                ),
              }))}
            headers={[
              "Vehicle",
              "School",
              "Eligible routes",
              "Occupancy",
              "Operational status",
              "Staff",
              "Actions",
            ]}
          />
          {documentsVehicle && (
            <div
              className="v3-modal-backdrop"
              role="presentation"
              onMouseDown={(e) => {
                if (e.target === e.currentTarget) setDocumentsVehicle(null);
              }}
            >
              <section
                className="v3-doc-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="vehicle-doc-title"
              >
                <div className="v3-doc-modal-head">
                  <div>
                    <h2 id="vehicle-doc-title">Vehicle documents</h2>
                    <p>{documentsVehicle}</p>
                  </div>
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => setDocumentsVehicle(null)}
                    aria-label="Close vehicle documents"
                  >
                    <X size={16} /> Close
                  </button>
                </div>
                {data.docs.filter((d) => d.vehicle === documentsVehicle)
                  .length === 0 ? (
                  <div className="v3-empty">
                    <FileText size={26} />
                    <h3>No documents added</h3>
                    <p>There are no documents linked to this vehicle yet.</p>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        setDocumentsVehicle(null);
                        setEditId(null);
                        setForm({ vehicle: documentsVehicle || "" });
                        setTab("Documents form");
                      }}
                    >
                      Add document
                    </button>
                  </div>
                ) : (
                  <div className="v3-doc-list">
                    {data.docs
                      .filter((d) => d.vehicle === documentsVehicle)
                      .map((d) => (
                        <article className="v3-doc-item" key={d.id}>
                          <div className="v3-doc-item-icon">
                            <FileText size={18} />
                          </div>
                          <div className="v3-doc-item-body">
                            <b>{d.type}</b>
                            <span>Reference: {d.ref || "Not provided"}</span>
                            <span>Expiry: {d.expiry || "Not provided"}</span>
                            <span>
                              Status: <strong>{docStatus(d)}</strong>
                            </span>
                            {d.notes && <small>{d.notes}</small>}
                            {d.fileName && (
                              <small>
                                Filename metadata: {d.fileName} (not uploaded to
                                a server)
                              </small>
                            )}
                          </div>
                          {role !== "Director" && (
                            <button
                              className="btn btn-outline btn-sm"
                              onClick={() => {
                                setDocumentsVehicle(null);
                                setEditId(d.id);
                                setForm(
                                  Object.fromEntries(
                                    Object.entries(d).map(([k, v]) => [
                                      k,
                                      String(v ?? ""),
                                    ]),
                                  ),
                                );
                                setTab("Documents form");
                              }}
                            >
                              Edit
                            </button>
                          )}
                        </article>
                      ))}
                  </div>
                )}
              </section>
            </div>
          )}
        </>
      )}
      {tab === "Operations" && (
        <DataTable
          title="Daily vehicle operations"
          headers={[
            "Vehicle",
            "School",
            "General status",
            "Daily status",
            "Action",
          ]}
          rows={data.vehicles
            .filter(
              (v) =>
                (role !== "Zonal Manager" || v.zone === "Central Zone") &&
                v.reg.toLowerCase().includes(search.toLowerCase()),
            )
            .map((v) => ({
              cells: [
                v.reg,
                v.school,
                v.status,
                data.daily[v.reg] || "Operational",
                null,
              ],
              action:
                role !== "Director" ? (
                  <select
                    value={data.daily[v.reg] || "Operational"}
                    onChange={(e) => {
                      const status = e.target.value as Data["daily"][string];
                      if (
                        status !== "Operational" &&
                        !window.confirm(
                          `Mark ${v.reg} as ${status}? Existing student assignments will remain and may need reassignment.`,
                        )
                      )
                        return;
                      setData((d) => ({
                        ...d,
                        daily: { ...d.daily, [v.reg]: status },
                      }));
                      msg(`Daily status updated: ${status}`);
                    }}
                  >
                    <option>Operational</option>
                    <option>Breakdown</option>
                    <option>Maintenance</option>
                  </select>
                ) : null,
            }))}
        />
      )}
      {tab === "Routes" && (
        <DataTable
          title="Routes and stops"
          headers={["Route no.", "Route", "School / zone", "Stops", "Vehicles"]}
          rows={data.routes
            .filter(
              (r) =>
                (role !== "Zonal Manager" || r.zone === "Central Zone") &&
                `${r.number} ${r.name}`
                  .toLowerCase()
                  .includes(search.toLowerCase()),
            )
            .map((r) => ({
              cells: [
                r.number,
                r.name,
                `${r.school} / ${r.zone}`,
                r.stops.join(" → "),
                data.vehicles
                  .filter((v) => v.routeIds.includes(r.id))
                  .map((v) => v.reg)
                  .join(", "),
              ],
              action:
                role !== "Director" ? (
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      setEditId(null);
                      setForm({
                        id: r.id,
                        number: r.number,
                        name: r.name,
                        school: r.school,
                        stops: r.stops.join(", "),
                      });
                      setTab("Route form");
                    }}
                  >
                    Edit
                  </button>
                ) : null,
            }))}
        />
      )}
      {tab === "Route form" && (
        <FormPanel
          title="Route details"
          fields={[
            ["number", "Unique route number"],
            ["name", "Route name"],
            ["school", "School", zoneSchools.map((s) => s.name)],
            ["stops", "Stops (comma separated)"],
          ]}
          form={form}
          setForm={setForm}
          onSave={saveOther}
          onCancel={() => setTab("Routes")}
        />
      )}
      {tab === "Staff" && (
        <DataTable
          title="Staff records"
          headers={[
            "Name",
            "Staff ID",
            "Type",
            "School / zone",
            "Availability",
            "License",
          ]}
          rows={data.staff
            .filter(
              (s) =>
                (role !== "Zonal Manager" || s.zone === "Central Zone") &&
                `${s.name} ${s.code}`
                  .toLowerCase()
                  .includes(search.toLowerCase()),
            )
            .map((s) => ({
              cells: [
                s.name,
                s.code,
                s.type,
                `${s.school} / ${s.zone}`,
                s.status,
                s.license || "—",
              ],
              action:
                role !== "Director" ? (
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      setEditId(s.id);
                      setForm(
                        Object.fromEntries(
                          Object.entries(s).map(([k, v]) => [
                            k,
                            String(v ?? ""),
                          ]),
                        ),
                      );
                      setTab("Staff form");
                    }}
                  >
                    Edit
                  </button>
                ) : null,
            }))}
        />
      )}
      {tab === "Staff form" && (
        <FormPanel
          title="Staff record"
          fields={[
            ["name", "Staff name"],
            ["code", "Unique staff ID"],
            ["type", "Staff type", ["Driver", "Conductor"]],
            ["school", "School", zoneSchools.map((s) => s.name)],
            ["status", "Availability", ["Available", "On leave", "Inactive"]],
            ["license", "Driver license (optional)"],
          ]}
          form={form}
          setForm={setForm}
          onSave={saveOther}
          onCancel={() => setTab("Staff")}
        />
      )}
      {tab === "Documents" && (
        <>
          <div className="v3-stats">
            {["Valid", "Expiring Soon", "Expired", "Missing"].map((s) => (
              <b key={s}>
                {data.docs.filter((d) => docStatus(d) === s).length}
                <small>{s} documents</small>
              </b>
            ))}
          </div>
          <DataTable
            title="Vehicle documents"
            headers={[
              "Vehicle",
              "School",
              "Document type",
              "Reference",
              "Expiry",
              "Status",
              "File",
            ]}
            rows={data.docs
              .filter((d) =>
                `${d.vehicle} ${d.type} ${d.ref}`
                  .toLowerCase()
                  .includes(search.toLowerCase()),
              )
              .map((d) => ({
                cells: [
                  d.vehicle,
                  data.vehicles.find((v) => v.reg === d.vehicle)?.school || "—",
                  d.type,
                  d.ref,
                  d.expiry || "—",
                  docStatus(d),
                  d.fileName || "No file selected",
                ],
                action:
                  role !== "Director" ? (
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => {
                        setEditId(d.id);
                        setForm(
                          Object.fromEntries(
                            Object.entries(d).map(([k, v]) => [
                              k,
                              String(v ?? ""),
                            ]),
                          ),
                        );
                        setTab("Documents form");
                      }}
                    >
                      Edit
                    </button>
                  ) : null,
              }))}
          />
        </>
      )}
      {tab === "Documents form" && (
        <FormPanel
          title="Document metadata"
          fields={[
            ["vehicle", "Vehicle", data.vehicles.map((v) => v.reg)],
            [
              "type",
              "Document type",
              [
                "RC",
                "Insurance",
                "Fitness certificate",
                "Permit",
                "Pollution certificate",
              ],
            ],
            ["ref", "Reference number"],
            ["expiry", "Expiry date"],
            ["notes", "Notes"],
            ["fileName", "Selected filename (metadata only)"],
          ]}
          form={form}
          setForm={setForm}
          onSave={saveOther}
          onCancel={() => setTab("Documents")}
        />
      )}
      {tab === "Maintenance" && (
        <>
          <div className="v3-stats">
            <b>
              {data.maintenance.length}
              <small>Total records</small>
            </b>
            <b>
              {
                data.maintenance.filter((m) => m.status === "In Progress")
                  .length
              }
              <small>In progress</small>
            </b>
            <b>
              {
                data.maintenance.filter(
                  (m) =>
                    m.status === "Scheduled" &&
                    m.scheduled < new Date().toISOString().slice(0, 10),
                ).length
              }
              <small>Overdue</small>
            </b>
            <b>
              ₹
              {data.maintenance
                .reduce((n, m) => n + m.cost, 0)
                .toLocaleString("en-IN")}
              <small>Recorded costs</small>
            </b>
          </div>
          <DataTable
            title="Maintenance history"
            headers={[
              "Vehicle",
              "Service",
              "Scheduled",
              "Status",
              "Cost",
              "Notes",
            ]}
            rows={data.maintenance
              .filter((m) =>
                `${m.vehicle} ${m.type} ${m.description}`
                  .toLowerCase()
                  .includes(search.toLowerCase()),
              )
              .map((m) => ({
                cells: [
                  m.vehicle,
                  m.type,
                  m.scheduled,
                  m.status,
                  `₹${m.cost.toLocaleString("en-IN")}`,
                  m.notes,
                ],
                action:
                  role !== "Director" ? (
                    <select
                      value={m.status}
                      onChange={(e) => {
                        const status = e.target.value as Maint["status"];
                        setData((d) => ({
                          ...d,
                          maintenance: d.maintenance.map((x) =>
                            x.id === m.id ? { ...x, status } : x,
                          ),
                          vehicles: d.vehicles.map((v) =>
                            v.reg === m.vehicle && status === "In Progress"
                              ? { ...v, status: "Maintenance" }
                              : v,
                          ),
                        }));
                        msg(
                          "Maintenance status updated; vehicle is not automatically returned to service",
                        );
                      }}
                    >
                      <option>Scheduled</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                      <option>Cancelled</option>
                    </select>
                  ) : null,
              }))}
          />
        </>
      )}
      {tab === "Maintenance form" && (
        <FormPanel
          title="Maintenance record"
          fields={[
            ["vehicle", "Vehicle", data.vehicles.map((v) => v.reg)],
            [
              "type",
              "Service type",
              [
                "Routine service",
                "Engine service",
                "Brake inspection",
                "Tyre replacement",
                "Repair",
              ],
            ],
            ["description", "Description"],
            ["scheduled", "Scheduled date"],
            [
              "status",
              "Status",
              ["Scheduled", "In Progress", "Completed", "Cancelled"],
            ],
            ["cost", "Cost"],
            ["notes", "Notes"],
          ]}
          form={form}
          setForm={setForm}
          onSave={saveOther}
          onCancel={() => setTab("Maintenance")}
        />
      )}
      {!embedded && (
        <footer className="v3-footer">
          <Bus size={16} /> Local demo mode · No MongoDB required · document
          file field stores filename metadata only
        </footer>
      )}
    </main>
  );
}
function Field({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options?: (string | { label: string; value: string })[];
  onChange: (v: string) => void;
}) {
  return (
    <label className="v3-field">
      <span>{label}</span>
      {options ? (
        <select value={value || ""} onChange={(e) => onChange(e.target.value)}>
          <option value="">Select…</option>
          {options.map((o) => {
            const v = typeof o === "string" ? o : o.value;
            const l = typeof o === "string" ? o : o.label;
            return (
              <option key={v} value={v}>
                {l}
              </option>
            );
          })}
        </select>
      ) : (
        <input
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={label}
        />
      )}
    </label>
  );
}
function FormPanel({
  title,
  fields,
  form,
  setForm,
  onSave,
  onCancel,
}: {
  title: string;
  fields: [string, string, (string | { label: string; value: string })[]?][];
  form: Record<string, string>;
  setForm: (v: Record<string, string>) => void;
  onSave: () => void;
  onCancel: () => void;
}) {
  return (
    <section className="v3-card">
      <h2>{title}</h2>
      <div className="v3-form-grid">
        {fields.map(([key, label, options]) => (
          <Field
            key={key}
            label={label}
            value={form[key] || ""}
            options={options}
            onChange={(v) =>
              setForm({
                ...form,
                [key]: v,
                ...(key === "pickupRoute"
                  ? { pickupVehicle: "", pickupStop: "" }
                  : {}),
                ...(key === "dropRoute"
                  ? { dropVehicle: "", dropStop: "" }
                  : {}),
              })
            }
          />
        ))}
      </div>
      <div className="v3-actions">
        <button className="btn btn-outline" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn btn-primary" onClick={onSave}>
          Save record
        </button>
      </div>
    </section>
  );
}
function DataTable({
  title,
  headers,
  rows,
}: {
  title: string;
  headers: string[];
  rows: {
    cells: (string | number | null)[];
    action?: React.ReactNode | null;
  }[];
}) {
  return (
    <section className="v3-card">
      <h2>{title}</h2>
      <div className="v3-table-wrap">
        <table className="v3-table">
          <thead>
            <tr>
              {headers.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {r.cells.map((c, j) => (
                  <td key={j}>{c}</td>
                ))}
                {r.action !== undefined && <td>{r.action}</td>}
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length && <p className="v3-empty">No matching records.</p>}
      </div>
    </section>
  );
}
