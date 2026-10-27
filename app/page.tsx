"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import V3Page from "./V3Modules";
import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bus,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ClipboardCheck,
  Clock3,
  Download,
  FileText,
  Fuel,
  LayoutDashboard,
  LogOut,
  Menu,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  X,
  MapPin,
  School,
  Route,
  UserRound,
  Wrench,
  ChevronUp,
  Eye,
  Pencil,
  Trash2,
  Filter,
  CheckCircle2,
  CircleAlert,
  Gauge,
  Building2,
  Sun,
  Moon,
  Monitor,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

type Role = "Admin" | "Director" | "Zonal Manager";
type Student = {
  id: number;
  name: string;
  admission: string;
  school: string;
  grade: string;
  section: string;
  route: string;
  vehicle: string;
  stop: string;
  status: "Active" | "Inactive";
  attend: "Present" | "Absent" | "Unmarked";
};
type Vehicle = {
  id: number;
  reg: string;
  fleet: string;
  school: string;
  type: string;
  capacity: number;
  route: string;
  driver: string;
  conductor: string;
  status: "Operating" | "Scheduled" | "Under Maintenance" | "Out of Service";
  occupancy: number;
};
type SchoolRow = {
  id: number;
  name: string;
  code: string;
  zone: string;
  students: number;
  vehicles: number;
  status: "Active" | "Inactive";
  address: string;
};
const initialSchools: SchoolRow[] = [
  {
    id: 1,
    name: "TAAC International School",
    code: "TAAC-01",
    zone: "Central Zone",
    students: 184,
    vehicles: 8,
    status: "Active",
    address: "RS Puram, Coimbatore",
  },
  {
    id: 2,
    name: "Greenfield Academy",
    code: "GFA-02",
    zone: "West Zone",
    students: 142,
    vehicles: 6,
    status: "Active",
    address: "Peelamedu, Coimbatore",
  },
  {
    id: 3,
    name: "Horizon Public School",
    code: "HPS-03",
    zone: "Central Zone",
    students: 126,
    vehicles: 5,
    status: "Active",
    address: "Saibaba Colony, Coimbatore",
  },
  {
    id: 4,
    name: "Little Oaks School",
    code: "LOS-04",
    zone: "West Zone",
    students: 98,
    vehicles: 4,
    status: "Active",
    address: "Singanallur, Coimbatore",
  },
];
const initialVehicles: Vehicle[] = [
  {
    id: 1,
    reg: "TN 38 AB 1248",
    fleet: "BUS-001",
    school: "TAAC International School",
    type: "School Bus",
    capacity: 40,
    route: "RS Puram – Peelamedu",
    driver: "Ramesh Kumar",
    conductor: "Priya S.",
    status: "Operating",
    occupancy: 32,
  },
  {
    id: 2,
    reg: "TN 38 CD 2810",
    fleet: "BUS-002",
    school: "TAAC International School",
    type: "Mini Bus",
    capacity: 20,
    route: "Race Course Loop",
    driver: "Arun M.",
    conductor: "Meena R.",
    status: "Operating",
    occupancy: 17,
  },
  {
    id: 3,
    reg: "TN 38 EF 9032",
    fleet: "BUS-003",
    school: "Greenfield Academy",
    type: "School Bus",
    capacity: 50,
    route: "Avinashi Road",
    driver: "Suresh B.",
    conductor: "Kala V.",
    status: "Operating",
    occupancy: 44,
  },
  {
    id: 4,
    reg: "TN 38 GH 7721",
    fleet: "BUS-004",
    school: "Horizon Public School",
    type: "School Bus",
    capacity: 40,
    route: "Saibaba Colony",
    driver: "Vijay P.",
    conductor: "Devi K.",
    status: "Under Maintenance",
    occupancy: 28,
  },
  {
    id: 5,
    reg: "TN 38 JK 4409",
    fleet: "BUS-005",
    school: "Greenfield Academy",
    type: "Mini Bus",
    capacity: 20,
    route: "Neelambur Shuttle",
    driver: "Karthik R.",
    conductor: "Lakshmi T.",
    status: "Scheduled",
    occupancy: 14,
  },
  {
    id: 6,
    reg: "TN 38 LM 1156",
    fleet: "BUS-006",
    school: "Little Oaks School",
    type: "School Bus",
    capacity: 40,
    route: "Singanallur Route",
    driver: "Bala S.",
    conductor: "Nisha P.",
    status: "Out of Service",
    occupancy: 0,
  },
  {
    id: 7,
    reg: "TN 38 NP 6510",
    fleet: "BUS-007",
    school: "Horizon Public School",
    type: "Mini Bus",
    capacity: 20,
    route: "Town Hall Loop",
    driver: "Mohan K.",
    conductor: "Raji D.",
    status: "Operating",
    occupancy: 16,
  },
  {
    id: 8,
    reg: "TN 38 QR 3390",
    fleet: "BUS-008",
    school: "TAAC International School",
    type: "School Bus",
    capacity: 40,
    route: "Vadavalli Route",
    driver: "Senthil N.",
    conductor: "Jaya M.",
    status: "Operating",
    occupancy: 35,
  },
];
const names = [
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
];
const schools = initialSchools.map((s) => s.name);
const routes = [
  "RS Puram – Peelamedu",
  "Race Course Loop",
  "Avinashi Road",
  "Saibaba Colony",
  "Neelambur Shuttle",
  "Singanallur Route",
  "Town Hall Loop",
  "Vadavalli Route",
];
const initialStudents: Student[] = names.map((name, i) => ({
  id: i + 1,
  name,
  admission: `TA${String(2401 + i).padStart(4, "0")}`,
  school: schools[i % 4],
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
  route: routes[i % 8],
  vehicle: initialVehicles[i % 8].reg,
  stop: ["RS Puram", "Peelamedu", "Neelambur", "Race Course", "Gandhipuram"][
    i % 5
  ],
  status: "Active",
  attend: i % 9 === 0 ? "Absent" : i % 7 === 0 ? "Unmarked" : "Present",
}));
const weekly = [
  { day: "Mon", present: 318, absent: 18 },
  { day: "Tue", present: 326, absent: 14 },
  { day: "Wed", present: 309, absent: 22 },
  { day: "Thu", present: 334, absent: 11 },
  { day: "Fri", present: 321, absent: 17 },
  { day: "Sat", present: 142, absent: 8 },
];
const nav = [
  {
    label: "OVERVIEW",
    items: [
      ["Dashboard", LayoutDashboard],
      ["Live operations", Activity],
    ],
  },
  {
    label: "TRANSPORT",
    items: [
      ["Schools & zones", School],
      ["Students", Users],
      ["Vehicles", Bus],
      ["Routes & stops", Route],
      ["Assignments", MapPin],
    ],
  },
  {
    label: "DAILY OPERATIONS",
    items: [
      ["Attendance", ClipboardCheck],
      ["Staff & schedules", UserRound],
      ["Documents", FileText],
      ["Maintenance", Wrench],
    ],
  },
  {
    label: "INSIGHTS",
    items: [
      ["Reports", Gauge],
      ["Settings", Settings],
    ],
  },
] as const;
function statusClass(status: string) {
  if (["Operating", "Active", "Present", "Valid"].includes(status))
    return "status green";
  if (
    [
      "Under Maintenance",
      "Delayed",
      "Unmarked",
      "Expiring soon",
      "Scheduled",
    ].includes(status)
  )
    return "status amber";
  if (["Out of Service", "Absent", "Expired", "Inactive"].includes(status))
    return "status red";
  return "status blue";
}
function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
export default function Home() {
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark" | "system">("light");
  const [role, setRole] = useState<Role>("Admin");
  const [page, setPage] = useState("Dashboard");
  const [schoolsData, setSchoolsData] = useState(initialSchools);
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [students, setStudents] = useState(initialStudents);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All schools");
  const [modal, setModal] = useState("");
  const [toast, setToast] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [date, setDate] = useState("2026-10-23");
  const [newName, setNewName] = useState("");
  const [newCode, setNewCode] = useState("");
  const [newSchool, setNewSchool] = useState(schoolsData[0].name);
  const [newCapacity, setNewCapacity] = useState("40");
  const [newReg, setNewReg] = useState("");
  const [newGrade, setNewGrade] = useState("Grade 5");
  const [newRoute, setNewRoute] = useState(routes[0]);
  const [newVehicle, setNewVehicle] = useState(initialVehicles[0].reg);
  const [newStop, setNewStop] = useState("RS Puram");
  const [assignStudent, setAssignStudent] = useState("");
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("taac-theme");
      const initialTheme =
        savedTheme === "light" ||
        savedTheme === "dark" ||
        savedTheme === "system"
          ? savedTheme
          : "light";
      setTheme(initialTheme);
      document.documentElement.dataset.theme =
        initialTheme === "system"
          ? window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light"
          : initialTheme;
      const session = localStorage.getItem("taac-demo-session");
      if (!session) {
        router.replace("/login");
        return;
      }
      const parsed = JSON.parse(session) as { role?: Role };
      if (
        parsed.role &&
        ["Admin", "Director", "Zonal Manager"].includes(parsed.role)
      )
        setRole(parsed.role);
      const saved = localStorage.getItem("taac-demo-data");
      if (saved) {
        const data = JSON.parse(saved) as {
          schools?: SchoolRow[];
          vehicles?: Vehicle[];
          students?: Student[];
        };
        if (Array.isArray(data.schools) && data.schools.length)
          setSchoolsData(data.schools);
        if (Array.isArray(data.vehicles) && data.vehicles.length)
          setVehicles(data.vehicles);
        if (Array.isArray(data.students) && data.students.length)
          setStudents(data.students);
      }
    } catch {
      localStorage.removeItem("taac-demo-data");
    }
    setHydrated(true);
  }, [router]);
  useEffect(() => {
    if (hydrated)
      localStorage.setItem(
        "taac-demo-data",
        JSON.stringify({ schools: schoolsData, vehicles, students }),
      );
  }, [hydrated, schoolsData, vehicles, students]);
  const isDirector = role === "Director";
  const isZonal = role === "Zonal Manager";
  useEffect(() => {
    const apply = () => {
      const resolved =
        theme === "system"
          ? window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light"
          : theme;
      document.documentElement.dataset.theme = resolved;
      try {
        localStorage.setItem("taac-theme", theme);
      } catch {}
    };
    apply();
    if (theme !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener?.("change", apply);
    return () => media.removeEventListener?.("change", apply);
  }, [theme]);
  function cycleTheme() {
    setTheme((t) =>
      t === "light" ? "dark" : t === "dark" ? "system" : "light",
    );
  }

  const now = new Date();

  const formattedDate = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(now);

  const greeting =
    now.getHours() < 12
      ? "Good morning"
      : now.getHours() < 17
        ? "Good afternoon"
        : "Good evening";

  const present = students.filter((s) => s.attend === "Present").length;
  const absent = students.filter((s) => s.attend === "Absent").length;
  const unmarked = students.filter((s) => s.attend === "Unmarked").length;
  const operating = vehicles.filter((v) => v.status === "Operating").length;
  const totalAssigned = students.filter((s) => s.status === "Active").length;
  const markedAttendance = present + absent;
  const attendancePercentage =
    markedAttendance > 0
      ? Math.min(100, Math.max(0, (present / markedAttendance) * 100))
      : 0;
  const visibleSchools = useMemo(
    () => schoolsData.filter((s) => !isZonal || s.zone === "Central Zone"),
    [schoolsData, isZonal],
  );
  const visibleStudents = useMemo(
    () =>
      students.filter(
        (s) =>
          (!isZonal ||
            s.school ===
              schoolsData.find((x) => x.zone === "Central Zone")?.name ||
            s.school ===
              schoolsData.filter((x) => x.zone === "Central Zone")[1]?.name) &&
          `${s.name} ${s.admission}`
            .toLowerCase()
            .includes(query.toLowerCase()) &&
          (filter === "All schools" || s.school === filter),
      ),
    [students, query, filter, isZonal, schoolsData],
  );
  const visibleVehicles = useMemo(
    () =>
      vehicles.filter(
        (v) =>
          (!isZonal ||
            v.school ===
              schoolsData.find((x) => x.zone === "Central Zone")?.name ||
            v.school ===
              schoolsData.filter((x) => x.zone === "Central Zone")[1]?.name) &&
          `${v.reg} ${v.fleet} ${v.route}`
            .toLowerCase()
            .includes(query.toLowerCase()) &&
          (filter === "All schools" || v.school === filter),
      ),
    [vehicles, query, filter, isZonal, schoolsData],
  );

  function notify(message: string) {
    setToast(message);
    setTimeout(() => setToast(""), 3000);
  }
  function openModal(name: string, id?: number) {
    setModal(name);
    setSelected(id ?? null);
    setNewName("");
    setNewCode("");
    setNewReg("");
    setAssignStudent("");
  }
  function addSchool() {
    if (!newName.trim() || !newCode.trim()) {
      notify("School name and code are required.");
      return;
    }
    if (
      schoolsData.some((s) => s.code.toLowerCase() === newCode.toLowerCase())
    ) {
      notify("That school code already exists.");
      return;
    }
    setSchoolsData((p) => [
      ...p,
      {
        id: Math.max(...p.map((x) => x.id)) + 1,
        name: newName,
        code: newCode.toUpperCase(),
        zone: "Central Zone",
        students: 0,
        vehicles: 0,
        status: "Active",
        address: "Coimbatore, Tamil Nadu",
      },
    ]);
    setModal("");
    notify("School created successfully.");
  }
  function addVehicle() {
    if (!newReg.trim()) {
      notify("Registration number is required.");
      return;
    }
    if (vehicles.some((v) => v.reg.toLowerCase() === newReg.toLowerCase())) {
      notify("This registration number already exists.");
      return;
    }
    const cap = Number(newCapacity);
    if (!Number.isInteger(cap) || cap < 1) {
      notify("Vehicle capacity must be a positive integer.");
      return;
    }
    setVehicles((p) => [
      ...p,
      {
        id: Math.max(...p.map((v) => v.id)) + 1,
        reg: newReg.toUpperCase(),
        fleet: `BUS-${String(p.length + 1).padStart(3, "0")}`,
        school: newSchool,
        type: "School Bus",
        capacity: cap,
        route: newRoute,
        driver: "Unassigned",
        conductor: "Unassigned",
        status: "Scheduled",
        occupancy: 0,
      },
    ]);
    setModal("");
    notify("Vehicle added. Capacity and occupancy are now tracked.");
  }
  function addStudent() {
    if (!newName.trim()) {
      notify("Student name is required.");
      return;
    }
    const v = vehicles.find((v) => v.reg === newVehicle);
    if (!v) {
      notify("Choose a valid vehicle.");
      return;
    }
    if (v.status === "Out of Service" || v.status === "Under Maintenance") {
      notify("This vehicle is unavailable for new assignments.");
      return;
    }
    if (v.occupancy >= v.capacity) {
      notify(
        "This vehicle has reached its maximum capacity. Choose another vehicle or route.",
      );
      return;
    }
    setStudents((p) => [
      ...p,
      {
        id: Math.max(...p.map((s) => s.id)) + 1,
        name: newName,
        admission: `TA${String(2401 + p.length).padStart(4, "0")}`,
        school: newSchool,
        grade: newGrade,
        section: "A",
        route: newRoute,
        vehicle: newVehicle,
        stop: newStop,
        status: "Active",
        attend: "Unmarked",
      },
    ]);
    setVehicles((p) =>
      p.map((x) =>
        x.reg === newVehicle ? { ...x, occupancy: x.occupancy + 1 } : x,
      ),
    );
    setModal("");
    notify("Student added and transport assignment created.");
  }
  function assign() {
    const s = students.find((x) => x.id === Number(assignStudent));
    const v = vehicles.find((x) => x.reg === newVehicle);
    if (!s || !v) {
      notify("Select a student and vehicle.");
      return;
    }
    if (schoolForStudent(s) !== v.school) {
      notify("Student and vehicle must belong to the same school.");
      return;
    }
    if (s.vehicle === v.reg) {
      notify("This student is already assigned to this vehicle.");
      return;
    }
    if (v.status === "Out of Service" || v.status === "Under Maintenance") {
      notify("This vehicle is unavailable for new assignments.");
      return;
    }
    if (v.occupancy >= v.capacity) {
      notify(
        "This vehicle has reached its maximum capacity. Choose another vehicle or route.",
      );
      return;
    }
    setStudents((p) =>
      p.map((x) =>
        x.id === s.id
          ? { ...x, vehicle: v.reg, route: newRoute, stop: newStop }
          : x,
      ),
    );
    setVehicles((p) =>
      p.map((x) =>
        x.reg === v.reg
          ? { ...x, occupancy: x.occupancy + 1 }
          : x.reg === s.vehicle
            ? { ...x, occupancy: Math.max(0, x.occupancy - 1) }
            : x,
      ),
    );
    setModal("");
    notify("Transport assignment updated successfully.");
  }
  function schoolForStudent(s: Student) {
    return s.school;
  }
  function setAttendance(id: number, status: Student["attend"]) {
    if (isDirector) {
      notify("Director access is read-only.");
      return;
    }
    setStudents((p) =>
      p.map((s) => (s.id === id ? { ...s, attend: status } : s)),
    );
    notify(`Attendance marked ${status.toLowerCase()}.`);
  }
  function toggleVehicleStatus(id: number) {
    if (isDirector) {
      notify("Director access is read-only.");
      return;
    }
    setVehicles((p) =>
      p.map((v) =>
        v.id === id
          ? {
              ...v,
              status: v.status === "Operating" ? "Out of Service" : "Operating",
            }
          : v,
      ),
    );
    notify("Vehicle operational status updated.");
  }
  const pageTitle = page === "Live operations" ? "Live operations" : page;
  const roleCopy = isDirector
    ? "Institution-wide read-only overview"
    : isZonal
      ? "Central Zone · Operations overview"
      : "Institution-wide operations";
  if (!hydrated)
    return (
      <main className="app-loading">
        <div className="brand-mark">
          <Bus size={22} />
        </div>
        <p>Loading TAAC demo workspace…</p>
      </main>
    );
  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <Bus size={22} />
          </div>
          <div>
            <div className="brand-name">
              TAAC<span>.</span>
            </div>
            <div className="brand-sub">TRANSPORT OPERATIONS</div>
          </div>
          <button
            className="mobile-close icon-btn"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={18} />
          </button>
        </div>
        <div className="org-switch">
          <div className="org-icon">
            <Building2 size={17} />
          </div>
          <div className="org-text">
            <b>TAAC Education Group</b>
            <span>Multi-school network</span>
          </div>
          <ChevronDown size={15} className="muted" />
        </div>
        <nav className="side-nav">
          {nav.map((group) => (
            <div className="nav-group" key={group.label}>
              <div className="nav-label">{group.label}</div>
              {group.items.map(([label, Icon]) => {
                const disabled =
                  isDirector &&
                  [
                    "Schools & zones",
                    "Students",
                    "Assignments",
                    "Staff & schedules",
                    "Settings",
                  ].includes(label);
                return (
                  <button
                    key={label}
                    disabled={disabled}
                    className={`nav-item ${page === label ? "active" : ""}`}
                    onClick={() => {
                      setPage(label);
                      setQuery("");
                      setSidebarOpen(false);
                    }}
                  >
                    <Icon size={18} strokeWidth={1.8} />
                    <span>{label}</span>
                    {label === "Documents" && (
                      <span className="nav-count">3</span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="support-box">
            <div className="support-icon">
              <CircleHelp size={17} />
            </div>
            <div>
              <b>Need a hand?</b>
              <span>Visit the help centre</span>
            </div>
            <ArrowRight size={15} />
          </div>
          <div className="profile">
            <div className="avatar">
              {role === "Admin" ? "AD" : role === "Director" ? "DR" : "ZM"}
            </div>
            <div className="profile-meta">
              <b>
                {role === "Admin"
                  ? "Arun Dev"
                  : role === "Director"
                    ? "Meera Krishnan"
                    : "Sanjay Kumar"}
              </b>
              <span>{role}</span>
            </div>
            <button
              className="icon-btn"
              title="Profile menu"
              onClick={() => openModal("profile")}
            >
              <MoreHorizontal size={19} />
            </button>
          </div>
        </div>
      </aside>
      {sidebarOpen && (
        <div className="mobile-scrim" onClick={() => setSidebarOpen(false)} />
      )}
      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu icon-btn"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>
            <div className="breadcrumb">
              Workspace <ChevronRight size={14} /> <b>{pageTitle}</b>
            </div>
          </div>
          <div className="topbar-right">
            <button
              className="icon-btn theme-toggle"
              onClick={cycleTheme}
              title={`Theme: ${theme}. Click to cycle Light, Dark, System`}
              aria-label={`Theme preference is ${theme}. Activate to change theme`}
            >
              {theme === "dark" ? (
                <Moon size={18} />
              ) : theme === "system" ? (
                <Monitor size={18} />
              ) : (
                <Sun size={18} />
              )}
            </button>
            <div className="top-divider" />
            <button
              className="top-profile"
              onClick={() => openModal("profile")}
            >
              <div className="avatar small">
                {role === "Admin" ? "AD" : role === "Director" ? "DR" : "ZM"}
              </div>
              <span>
                <b>
                  {role === "Admin"
                    ? "Arun Dev"
                    : role === "Director"
                      ? "Meera Krishnan"
                      : "Sanjay Kumar"}
                </b>
                <small>{role}</small>
              </span>
              <ChevronDown size={15} />
            </button>
          </div>
        </header>
        <div className="content">
          <div className="page-heading">
            <div>
              <div className="eyebrow">
                {page === "Dashboard"
                  ? formattedDate.toUpperCase()
                  : "TAAC TRANSPORT MANAGEMENT"}
              </div>

              <h1>
                {page === "Dashboard"
                  ? isDirector
                    ? "Institution overview"
                    : isZonal
                      ? "Zone overview"
                      : greeting
                  : pageTitle}
              </h1>
              <p>
                {page === "Dashboard"
                  ? roleCopy
                  : page === "Students"
                    ? "Manage student records and their transport assignments."
                    : page === "Vehicles"
                      ? "Monitor fleet readiness, capacity and vehicle allocation."
                      : page === "Schools & zones"
                        ? "Manage your school network and zone-level operations."
                        : page === "Assignments"
                          ? "Keep student transport allocation accurate and within capacity."
                          : page === "Attendance"
                            ? "Record daily transport usage for each assigned student."
                            : page === "Routes & stops"
                              ? "Plan school routes and organise pickup sequences."
                              : page === "Staff & schedules"
                                ? "Manage drivers, conductors and daily availability."
                                : page === "Documents"
                                  ? "Track statutory documents and upcoming expirations."
                                  : page === "Maintenance"
                                    ? "Keep the fleet road-ready with service records."
                                    : page === "Reports"
                                      ? "Explore transport usage and operational performance."
                                      : page === "Live operations"
                                        ? "A current snapshot of your daily fleet."
                                        : "Manage your workspace preferences."}
              </p>
            </div>
            <div className="heading-actions">
              {/* <div className="role-select-wrap">
                <ShieldCheck size={15} />
                <select
                  aria-label="Demo role"
                  value={role}
                  onChange={(e) => {
                    const nextRole = e.target.value as Role;
                    setRole(nextRole);
                    localStorage.setItem(
                      "taac-demo-session",
                      JSON.stringify({ role: nextRole, mode: "demo" }),
                    );
                    setPage("Dashboard");
                    notify(`Switched to ${nextRole} demo view.`);
                  }}
                >
                  <option>Admin</option>
                  <option>Director</option>
                  <option>Zonal Manager</option>
                </select>
                <ChevronDown size={13} />
              </div> */}
              {page !== "Dashboard" && (
                <button
                  type="button"
                  className="text-button"
                  onClick={() => {
                    if (modal === "student") {
                      // Close the add-student form and return to the Students dashboard.
                      setModal("");
                      setPage("Students");
                    } else {
                      setPage("Dashboard");
                      setQuery("");
                      setFilter("All schools");
                    }
                    setSidebarOpen(false);
                  }}
                  aria-label={
                    modal === "student"
                      ? "Back to students"
                      : "Back to dashboard"
                  }
                >
                  <ChevronLeft size={16} />
                  {modal === "student"
                    ? "Back to Students"
                    : "Back to Dashboard"}
                </button>
              )}
              {!isDirector && (
                <button
                  className="btn btn-primary"
                  onClick={() =>
                    openModal(
                      page === "Schools & zones"
                        ? "school"
                        : page === "Vehicles"
                          ? "vehicle"
                          : page === "Students"
                            ? "student"
                            : page === "Assignments"
                              ? "assignment"
                              : page === "Staff & schedules"
                                ? "staff"
                                : page === "Routes & stops"
                                  ? "route"
                                  : page === "Documents"
                                    ? "document"
                                    : page === "Maintenance"
                                      ? "service"
                                      : "student",
                    )
                  }
                >
                  <Plus size={16} />
                  {page === "Schools & zones"
                    ? "Add school"
                    : page === "Vehicles"
                      ? "Add vehicle"
                      : page === "Students"
                        ? "Add student"
                        : page === "Assignments"
                          ? "New assignment"
                          : page === "Staff & schedules"
                            ? "Add staff"
                            : page === "Routes & stops"
                              ? "Create route"
                              : page === "Documents"
                                ? "Add document"
                                : page === "Maintenance"
                                  ? "Log service"
                                  : "Quick action"}
                </button>
              )}
            </div>
          </div>
          {[
            "Students",
            "Vehicles",
            "Assignments",
            "Routes & stops",
            "Staff & schedules",
            "Documents",
            "Maintenance",
            "Live operations",
          ].includes(page) && (
            <V3Page
              embedded
              initialTab={
                page === "Students"
                  ? "Students"
                  : page === "Vehicles"
                    ? "Vehicles"
                    : page === "Assignments"
                      ? "Assignments"
                      : page === "Routes & stops"
                        ? "Routes"
                        : page === "Staff & schedules"
                          ? "Staff"
                          : page === "Documents"
                            ? "Documents"
                            : page === "Maintenance"
                              ? "Maintenance"
                              : "Operations"
              }
            />
          )}
          {page === "Dashboard" && (
            <>
              <div className="welcome-banner">
                <div className="welcome-pattern" />
                <div className="welcome-copy">
                  <div className="welcome-tag">
                    <span className="pulse-dot" /> OPERATIONS SNAPSHOT
                  </div>
                  <h2>
                    Your fleet is moving.
                    <br />
                    <em>Stay one stop ahead.</em>
                  </h2>
                  <p>
                    Here’s what’s happening across your school network today.
                  </p>
                  <button
                    className="banner-link"
                    onClick={() => setPage("Live operations")}
                  >
                    View live operations <ArrowRight size={15} />
                  </button>
                </div>
                <div className="banner-visual">
                  <div className="route-line line-one" />
                  <div className="route-line line-two" />
                  <div className="route-pin pin-a">
                    <MapPin size={15} />
                  </div>
                  <div className="route-pin pin-b">
                    <MapPin size={15} />
                  </div>
                  <div className="bus-illustration">
                    <Bus size={74} strokeWidth={1.1} />
                    <span className="bus-window" />
                  </div>
                  <div className="map-label label-a">RS Puram</div>
                  <div className="map-label label-b">Peelamedu</div>
                  <div className="live-pill">
                    <span /> 8 routes active
                  </div>
                </div>
              </div>
              <div className="section-title-row">
                <div>
                  <h3>Network at a glance</h3>
                  <span>Key indicators across your institution</span>
                </div>
                <button
                  className="text-button"
                  onClick={() => setPage("Reports")}
                >
                  View reports <ArrowRight size={14} />
                </button>
              </div>
              <div className="kpi-grid">
                <Kpi
                  icon={<School size={18} />}
                  label="Total schools"
                  value={String(visibleSchools.length)}
                  trend="Across 2 zones"
                  tint="lavender"
                  onClick={() => setPage("Schools & zones")}
                />
                <Kpi
                  icon={<Users size={18} />}
                  label="Students enrolled"
                  value={isZonal ? "310" : "550"}
                  trend={`${totalAssigned} transport assigned`}
                  tint="blue"
                  onClick={() => setPage("Students")}
                />
                <Kpi
                  icon={<Bus size={18} />}
                  label="Fleet vehicles"
                  value={String(visibleVehicles.length)}
                  trend={`${operating} operating today`}
                  tint="teal"
                  onClick={() => setPage("Vehicles")}
                />
                <Kpi
                  icon={<ClipboardCheck size={18} />}
                  label="Transport attendance"
                  value={`${Math.round(attendancePercentage)}%`}
                  trend={`${present} present · ${absent} absent · ${unmarked} unmarked`}
                  tint="orange"
                  onClick={() => setPage("Attendance")}
                />
              </div>
              <div className="dashboard-grid">
                <section className="panel attendance-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Transport attendance</h3>
                      <p>Student usage over the last 6 days</p>
                    </div>
                    <button
                      className="select-like"
                      onClick={() => setPage("Attendance")}
                    >
                      This week <ChevronDown size={14} />
                    </button>
                  </div>
                  <div className="chart-legend">
                    <span>
                      <i className="legend-present" /> Present
                    </span>
                    <span>
                      <i className="legend-absent" /> Absent
                    </span>
                  </div>
                  <div className="chart-area">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={weekly}
                        barGap={5}
                        margin={{ top: 8, right: 2, left: -22, bottom: 0 }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 5"
                          vertical={false}
                          stroke="#edf0f4"
                        />
                        <XAxis
                          dataKey="day"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: "#8993a4", fontSize: 12 }}
                          dy={8}
                        />
                        <YAxis
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: "#8993a4", fontSize: 11 }}
                        />
                        <Tooltip
                          cursor={{ fill: "#f7f8fb" }}
                          contentStyle={{
                            border: "1px solid #e8ebf0",
                            borderRadius: 10,
                            fontSize: 12,
                          }}
                        />
                        <Bar
                          dataKey="present"
                          name="Present"
                          fill="#4361ee"
                          radius={[4, 4, 0, 0]}
                          maxBarSize={22}
                        />
                        <Bar
                          dataKey="absent"
                          name="Absent"
                          fill="#f2b66d"
                          radius={[4, 4, 0, 0]}
                          maxBarSize={22}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="chart-foot">
                    <div>
                      <span className="foot-dot blue-dot" />
                      <b>{present}</b>
                      <small>Present today</small>
                    </div>
                    <div>
                      <span className="foot-dot amber-dot" />
                      <b>{absent}</b>
                      <small>Absent today</small>
                    </div>
                    <div>
                      <span className="foot-dot grey-dot" />
                      <b>{unmarked}</b>
                      <small>Not yet marked</small>
                    </div>
                  </div>
                </section>
                <section className="panel fleet-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Fleet status</h3>
                      <p>Current vehicle availability</p>
                    </div>
                    <button
                      className="icon-btn"
                      onClick={() => setPage("Vehicles")}
                    >
                      <MoreHorizontal size={19} />
                    </button>
                  </div>
                  <div className="fleet-chart-wrap">
                    <div className="donut-holder">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={[
                              { name: "Operating", value: operating },
                              {
                                name: "Scheduled",
                                value: vehicles.filter(
                                  (v) => v.status === "Scheduled",
                                ).length,
                              },
                              {
                                name: "Attention",
                                value: vehicles.filter(
                                  (v) =>
                                    v.status === "Under Maintenance" ||
                                    v.status === "Out of Service",
                                ).length,
                              },
                            ]}
                            dataKey="value"
                            innerRadius={57}
                            outerRadius={76}
                            paddingAngle={4}
                            stroke="none"
                          >
                            <Cell fill="#4361ee" />
                            <Cell fill="#27b99a" />
                            <Cell fill="#f2b66d" />
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="donut-center">
                        <b>{vehicles.length}</b>
                        <span>Vehicles</span>
                      </div>
                    </div>
                    <div className="fleet-legend">
                      <div>
                        <i className="legend-square navy" />
                        <span>Operating</span>
                        <b>{operating}</b>
                      </div>
                      <div>
                        <i className="legend-square mint" />
                        <span>Scheduled</span>
                        <b>
                          {
                            vehicles.filter((v) => v.status === "Scheduled")
                              .length
                          }
                        </b>
                      </div>
                      <div>
                        <i className="legend-square gold" />
                        <span>Needs attention</span>
                        <b>
                          {
                            vehicles.filter(
                              (v) =>
                                v.status === "Under Maintenance" ||
                                v.status === "Out of Service",
                            ).length
                          }
                        </b>
                      </div>
                    </div>
                  </div>
                  <div className="fleet-foot">
                    <span>
                      <Activity size={15} /> Fleet utilisation
                    </span>
                    <b>
                      {Math.round(
                        (vehicles.reduce((a, v) => a + v.occupancy, 0) /
                          vehicles.reduce((a, v) => a + v.capacity, 0)) *
                          100,
                      )}
                      %
                    </b>
                    <div className="progress-track">
                      <span
                        style={{
                          width: `${Math.round((vehicles.reduce((a, v) => a + v.occupancy, 0) / vehicles.reduce((a, v) => a + v.capacity, 0)) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                </section>
              </div>
              <div className="bottom-grid">
                <section className="panel vehicles-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Vehicle operations</h3>
                      <p>Fleet status and passenger load</p>
                    </div>
                    <button
                      className="text-button"
                      onClick={() => setPage("Vehicles")}
                    >
                      All vehicles <ArrowRight size={14} />
                    </button>
                  </div>
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>VEHICLE</th>
                          <th>ROUTE</th>
                          <th>OCCUPANCY</th>
                          <th>STATUS</th>
                          <th />
                        </tr>
                      </thead>
                      <tbody>
                        {visibleVehicles.slice(0, 5).map((v) => (
                          <tr key={v.id}>
                            <td>
                              <div className="vehicle-cell">
                                <div className="vehicle-icon">
                                  <Bus size={17} />
                                </div>
                                <div>
                                  <b>{v.reg}</b>
                                  <small>
                                    {v.fleet} · {v.school.split(" ")[0]}
                                  </small>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span className="route-name">{v.route}</span>
                            </td>
                            <td>
                              <div className="occupancy">
                                <div className="occupancy-label">
                                  <b>
                                    {v.occupancy}/{v.capacity}
                                  </b>
                                  <span>
                                    {Math.round(
                                      v.capacity > 0
                                        ? Math.min(
                                            100,
                                            Math.max(
                                              0,
                                              (v.occupancy / v.capacity) * 100,
                                            ),
                                          )
                                        : 0,
                                    )}
                                    %
                                  </span>
                                </div>
                                <div className="progress-track">
                                  <span
                                    style={{
                                      width: `${(v.occupancy / v.capacity) * 100}%`,
                                    }}
                                  />
                                </div>
                              </div>
                            </td>
                            <td>
                              <span className={statusClass(v.status)}>
                                <i />
                                {v.status}
                              </span>
                            </td>
                            <td>
                              <button
                                className="icon-btn row-more"
                                onClick={() => {
                                  setSelected(v.id);
                                  setModal("vehicle-detail");
                                }}
                              >
                                <MoreHorizontal size={17} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
                <section className="panel alerts-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Needs attention</h3>
                      <p>Items to review today</p>
                    </div>
                    <span className="alert-count">4</span>
                  </div>
                  <div className="alert-list">
                    <button
                      className="alert-item"
                      onClick={() => setPage("Documents")}
                    >
                      <div className="alert-icon alert-red">
                        <FileText size={17} />
                      </div>
                      <div className="alert-content">
                        <b>Document expiring soon</b>
                        <span>Insurance · TN 38 AB 1248</span>
                        <small>Expires in 5 days</small>
                      </div>
                      <ChevronRight size={16} />
                    </button>
                    <button
                      className="alert-item"
                      onClick={() => setPage("Maintenance")}
                    >
                      <div className="alert-icon alert-amber">
                        <Wrench size={17} />
                      </div>
                      <div className="alert-content">
                        <b>Service overdue</b>
                        <span>BUS-004 · Horizon Public</span>
                        <small>Due 2 days ago</small>
                      </div>
                      <ChevronRight size={16} />
                    </button>
                    <button
                      className="alert-item"
                      onClick={() => setPage("Attendance")}
                    >
                      <div className="alert-icon alert-blue">
                        <ClipboardCheck size={17} />
                      </div>
                      <div className="alert-content">
                        <b>Attendance incomplete</b>
                        <span>{unmarked} students not yet marked</span>
                        <small>Today · All schools</small>
                      </div>
                      <ChevronRight size={16} />
                    </button>
                    <button
                      className="alert-item"
                      onClick={() => setPage("Vehicles")}
                    >
                      <div className="alert-icon alert-violet">
                        <Bus size={17} />
                      </div>
                      <div className="alert-content">
                        <b>Vehicle unavailable</b>
                        <span>TN 38 LM 1156</span>
                        <small>Out of service</small>
                      </div>
                      <ChevronRight size={16} />
                    </button>
                  </div>
                  <button
                    className="all-alerts"
                    onClick={() => setPage("Reports")}
                  >
                    View all alerts <ArrowRight size={14} />
                  </button>
                </section>
              </div>
            </>
          )}
          {page === "Schools & zones" && (
            <section className="panel data-panel">
              <TableToolbar
                query={query}
                setQuery={setQuery}
                placeholder="Search schools by name or code"
                filter={filter}
                setFilter={setFilter}
                filters={["All schools", "Central Zone", "West Zone"]}
                count={visibleSchools.length}
                onExport={() =>
                  downloadCsv(
                    "schools.csv",
                    [
                      "School",
                      "Code",
                      "Zone",
                      "Students",
                      "Vehicles",
                      "Status",
                    ],
                    visibleSchools.map((s) => [
                      s.name,
                      s.code,
                      s.zone,
                      s.students,
                      s.vehicles,
                      s.status,
                    ]),
                  )
                }
              />
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>SCHOOL</th>
                      <th>SCHOOL CODE</th>
                      <th>ZONE</th>
                      <th>STUDENTS</th>
                      <th>FLEET</th>
                      <th>STATUS</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {visibleSchools
                      .filter(
                        (s) =>
                          `${s.name} ${s.code}`
                            .toLowerCase()
                            .includes(query.toLowerCase()) &&
                          (filter === "All schools" || s.zone === filter),
                      )
                      .map((s) => (
                        <tr key={s.id}>
                          <td>
                            <div className="vehicle-cell">
                              <div className="school-avatar">
                                <School size={17} />
                              </div>
                              <div>
                                <b>{s.name}</b>
                                <small>
                                  <MapPin size={11} />
                                  {s.address}
                                </small>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="code-chip">{s.code}</span>
                          </td>
                          <td>{s.zone}</td>
                          <td>{s.students}</td>
                          <td>{s.vehicles} vehicles</td>
                          <td>
                            <span className={statusClass(s.status)}>
                              <i />
                              {s.status}
                            </span>
                          </td>
                          <td>
                            <button
                              className="icon-btn"
                              onClick={() => {
                                setSelected(s.id);
                                setModal("school-detail");
                              }}
                            >
                              <MoreHorizontal size={17} />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
              <TableFooter count={visibleSchools.length} />
            </section>
          )}
          {page === "Students" && (
            <section className="panel data-panel">
              <TableToolbar
                query={query}
                setQuery={setQuery}
                placeholder="Search name or admission no."
                filter={filter}
                setFilter={setFilter}
                filters={["All schools", ...schoolsData.map((s) => s.name)]}
                count={visibleStudents.length}
                onExport={() =>
                  downloadCsv(
                    "students.csv",
                    [
                      "Name",
                      "Admission",
                      "School",
                      "Grade",
                      "Section",
                      "Route",
                      "Vehicle",
                      "Stop",
                      "Attendance",
                    ],
                    visibleStudents.map((s) => [
                      s.name,
                      s.admission,
                      s.school,
                      s.grade,
                      s.section,
                      s.route,
                      s.vehicle,
                      s.stop,
                      s.attend,
                    ]),
                  )
                }
              />
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>STUDENT</th>
                      <th>SCHOOL / CLASS</th>
                      <th>ROUTE & STOP</th>
                      <th>VEHICLE</th>
                      <th>ATTENDANCE</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {visibleStudents.slice(0, 20).map((s) => (
                      <tr key={s.id}>
                        <td>
                          <div className="student-cell">
                            <div className={`student-avatar av-${s.id % 5}`}>
                              {initials(s.name)}
                            </div>
                            <div>
                              <b>{s.name}</b>
                              <small>{s.admission}</small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <b className="table-strong">{s.school}</b>
                          <small className="table-sub">
                            {s.grade} · Section {s.section}
                          </small>
                        </td>
                        <td>
                          <b className="table-strong">{s.route}</b>
                          <small className="table-sub">
                            <MapPin size={11} />
                            {s.stop}
                          </small>
                        </td>
                        <td>
                          <span className="code-chip">{s.vehicle}</span>
                        </td>
                        <td>
                          <span className={statusClass(s.attend)}>
                            <i />
                            {s.attend === "Unmarked" ? "Not marked" : s.attend}
                          </span>
                        </td>
                        <td>
                          <button
                            className="icon-btn"
                            onClick={() => {
                              setSelected(s.id);
                              setModal("student-detail");
                            }}
                          >
                            <MoreHorizontal size={17} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <TableFooter count={visibleStudents.length} />
            </section>
          )}
          {page === "Vehicles" && (
            <>
              <div className="mini-stats">
                <MiniStat
                  label="Total fleet"
                  value={String(visibleVehicles.length)}
                  icon={<Bus size={17} />}
                />
                <MiniStat
                  label="Operating"
                  value={String(
                    visibleVehicles.filter((v) => v.status === "Operating")
                      .length,
                  )}
                  icon={<CheckCircle2 size={17} />}
                />
                <MiniStat
                  label="Needs attention"
                  value={String(
                    visibleVehicles.filter(
                      (v) =>
                        v.status === "Under Maintenance" ||
                        v.status === "Out of Service",
                    ).length,
                  )}
                  icon={<AlertTriangle size={17} />}
                />
                <MiniStat
                  label="Passenger seats"
                  value={String(
                    visibleVehicles.reduce((a, v) => a + v.capacity, 0),
                  )}
                  icon={<Users size={17} />}
                />
              </div>
              <section className="panel data-panel">
                <TableToolbar
                  query={query}
                  setQuery={setQuery}
                  placeholder="Search registration, route or fleet ID"
                  filter={filter}
                  setFilter={setFilter}
                  filters={["All schools", ...schoolsData.map((s) => s.name)]}
                  count={visibleVehicles.length}
                  onExport={() =>
                    downloadCsv(
                      "vehicles.csv",
                      [
                        "Registration",
                        "Fleet ID",
                        "School",
                        "Capacity",
                        "Occupancy",
                        "Route",
                        "Driver",
                        "Status",
                      ],
                      visibleVehicles.map((v) => [
                        v.reg,
                        v.fleet,
                        v.school,
                        v.capacity,
                        v.occupancy,
                        v.route,
                        v.driver,
                        v.status,
                      ]),
                    )
                  }
                />
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>VEHICLE</th>
                        <th>SCHOOL</th>
                        <th>ROUTE</th>
                        <th>OCCUPANCY</th>
                        <th>DRIVER / CONDUCTOR</th>
                        <th>STATUS</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {visibleVehicles.map((v) => (
                        <tr key={v.id}>
                          <td>
                            <div className="vehicle-cell">
                              <div className="vehicle-icon">
                                <Bus size={17} />
                              </div>
                              <div>
                                <b>{v.reg}</b>
                                <small>
                                  {v.fleet} · {v.type}
                                </small>
                              </div>
                            </div>
                          </td>
                          <td>{v.school}</td>
                          <td>
                            <span className="route-name">{v.route}</span>
                          </td>
                          <td>
                            <div className="occupancy">
                              <div className="occupancy-label">
                                <b>
                                  {v.occupancy} / {v.capacity}
                                </b>
                                <span>
                                  {Math.round(
                                    v.capacity > 0
                                      ? Math.min(
                                          100,
                                          Math.max(
                                            0,
                                            (v.occupancy / v.capacity) * 100,
                                          ),
                                        )
                                      : 0,
                                  )}
                                  %
                                </span>
                              </div>
                              <div className="progress-track">
                                <span
                                  style={{
                                    width: `${(v.occupancy / v.capacity) * 100}%`,
                                  }}
                                />
                              </div>
                              <small>
                                {v.capacity - v.occupancy} seats available
                              </small>
                            </div>
                          </td>
                          <td>
                            <b className="table-strong">{v.driver}</b>
                            <small className="table-sub">{v.conductor}</small>
                          </td>
                          <td>
                            <span className={statusClass(v.status)}>
                              <i />
                              {v.status}
                            </span>
                          </td>
                          <td>
                            <button
                              className="icon-btn"
                              onClick={() => {
                                setSelected(v.id);
                                setModal("vehicle-detail");
                              }}
                            >
                              <MoreHorizontal size={17} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <TableFooter count={visibleVehicles.length} />
              </section>
            </>
          )}
          {page === "Assignments" && (
            <section className="panel data-panel">
              <div className="assignment-summary">
                <div>
                  <div className="summary-icon">
                    <Users size={19} />
                  </div>
                  <span>
                    <small>Active assignments</small>
                    <b>{totalAssigned}</b>
                  </span>
                </div>
                <div>
                  <div className="summary-icon green-bg">
                    <Bus size={19} />
                  </div>
                  <span>
                    <small>Total seats allocated</small>
                    <b>
                      {vehicles.reduce((a, v) => a + v.occupancy, 0)} /{" "}
                      {vehicles.reduce((a, v) => a + v.capacity, 0)}
                    </b>
                  </span>
                </div>
                <div>
                  <div className="summary-icon amber-bg">
                    <Gauge size={19} />
                  </div>
                  <span>
                    <small>Fleet utilisation</small>
                    <b>
                      {Math.round(
                        (vehicles.reduce((a, v) => a + v.occupancy, 0) /
                          vehicles.reduce((a, v) => a + v.capacity, 0)) *
                          100,
                      )}
                      %
                    </b>
                  </span>
                </div>
              </div>
              <TableToolbar
                query={query}
                setQuery={setQuery}
                placeholder="Search student or vehicle"
                filter={filter}
                setFilter={setFilter}
                filters={["All schools", ...schoolsData.map((s) => s.name)]}
                count={visibleStudents.length}
                onExport={() =>
                  downloadCsv(
                    "assignments.csv",
                    ["Student", "School", "Route", "Vehicle", "Pickup stop"],
                    visibleStudents.map((s) => [
                      s.name,
                      s.school,
                      s.route,
                      s.vehicle,
                      s.stop,
                    ]),
                  )
                }
              />
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>STUDENT</th>
                      <th>SCHOOL</th>
                      <th>ROUTE / PICKUP STOP</th>
                      <th>VEHICLE CAPACITY</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {visibleStudents
                      .filter((s) =>
                        `${s.name} ${s.vehicle} ${s.route}`
                          .toLowerCase()
                          .includes(query.toLowerCase()),
                      )
                      .slice(0, 20)
                      .map((s) => {
                        const v = vehicles.find((x) => x.reg === s.vehicle);
                        return (
                          <tr key={s.id}>
                            <td>
                              <div className="student-cell">
                                <div
                                  className={`student-avatar av-${s.id % 5}`}
                                >
                                  {initials(s.name)}
                                </div>
                                <div>
                                  <b>{s.name}</b>
                                  <small>{s.admission}</small>
                                </div>
                              </div>
                            </td>
                            <td>{s.school}</td>
                            <td>
                              <b className="table-strong">{s.route}</b>
                              <small className="table-sub">
                                <MapPin size={11} />
                                {s.stop}
                              </small>
                            </td>
                            <td>
                              {v && (
                                <div className="occupancy">
                                  <div className="occupancy-label">
                                    <b>
                                      {v.occupancy}/{v.capacity} seats
                                    </b>
                                    <span>
                                      {Math.round(
                                        v.capacity > 0
                                          ? Math.min(
                                              100,
                                              Math.max(
                                                0,
                                                (v.occupancy / v.capacity) *
                                                  100,
                                              ),
                                            )
                                          : 0,
                                      )}
                                      %
                                    </span>
                                  </div>
                                  <div className="progress-track">
                                    <span
                                      style={{
                                        width: `${(v.occupancy / v.capacity) * 100}%`,
                                      }}
                                    />
                                  </div>
                                </div>
                              )}
                            </td>
                            <td>
                              <button
                                className="btn btn-outline btn-sm"
                                onClick={() => {
                                  setAssignStudent(String(s.id));
                                  setNewVehicle(s.vehicle);
                                  setNewSchool(s.school);
                                  setModal("assignment");
                                }}
                              >
                                <Pencil size={13} /> Edit
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
              <TableFooter count={visibleStudents.length} />
            </section>
          )}
          {page === "Attendance" && (
            <>
              <div className="attendance-toolbar panel">
                <div>
                  <div className="label-caps">ATTENDANCE DATE</div>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
                <div className="attendance-date-note">
                  <CalendarDays size={18} />
                  <span>
                    <b>Daily transport register</b>
                    <small>
                      Only assigned students are included. Unmarked ≠ absent.
                    </small>
                  </span>
                </div>
                <button
                  className="btn btn-outline"
                  onClick={() => {
                    setStudents((p) =>
                      p.map((s) => ({ ...s, attend: "Present" })),
                    );
                    notify("All visible student records marked present.");
                  }}
                >
                  <Check size={15} /> Mark all present
                </button>
              </div>
              <div className="attendance-cards">
                <MiniStat
                  label="Expected students"
                  value={String(students.length)}
                  icon={<Users size={17} />}
                />
                <MiniStat
                  label="Transport used"
                  value={String(present)}
                  icon={<CheckCircle2 size={17} />}
                />
                <MiniStat
                  label="Absent"
                  value={String(absent)}
                  icon={<CircleAlert size={17} />}
                />
                <MiniStat
                  label="Not yet marked"
                  value={String(unmarked)}
                  icon={<Clock3 size={17} />}
                />
              </div>
              <section className="panel data-panel">
                <TableToolbar
                  query={query}
                  setQuery={setQuery}
                  placeholder="Search student or admission no."
                  filter={filter}
                  setFilter={setFilter}
                  filters={["All schools", ...schoolsData.map((s) => s.name)]}
                  count={visibleStudents.length}
                  onExport={() =>
                    downloadCsv(
                      "attendance.csv",
                      [
                        "Date",
                        "Student",
                        "Admission",
                        "School",
                        "Vehicle",
                        "Status",
                      ],
                      visibleStudents.map((s) => [
                        date,
                        s.name,
                        s.admission,
                        s.school,
                        s.vehicle,
                        s.attend,
                      ]),
                    )
                  }
                />
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>STUDENT</th>
                        <th>SCHOOL</th>
                        <th>VEHICLE / ROUTE</th>
                        <th>TRANSPORT STATUS</th>
                        <th>MARK ATTENDANCE</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visibleStudents.slice(0, 24).map((s) => (
                        <tr key={s.id}>
                          <td>
                            <div className="student-cell">
                              <div className={`student-avatar av-${s.id % 5}`}>
                                {initials(s.name)}
                              </div>
                              <div>
                                <b>{s.name}</b>
                                <small>{s.admission}</small>
                              </div>
                            </div>
                          </td>
                          <td>
                            {s.school}
                            <small className="table-sub">
                              {s.grade} · {s.section}
                            </small>
                          </td>
                          <td>
                            <b className="table-strong">{s.vehicle}</b>
                            <small className="table-sub">{s.route}</small>
                          </td>
                          <td>
                            <span className={statusClass(s.attend)}>
                              <i />
                              {s.attend === "Unmarked"
                                ? "Not marked"
                                : s.attend}
                            </span>
                          </td>
                          <td>
                            <div className="attendance-actions">
                              <button
                                title="Mark present"
                                className={`att-btn present ${s.attend === "Present" ? "chosen" : ""}`}
                                onClick={() => setAttendance(s.id, "Present")}
                              >
                                <Check size={14} />
                              </button>
                              <button
                                title="Mark absent"
                                className={`att-btn absent ${s.attend === "Absent" ? "chosen" : ""}`}
                                onClick={() => setAttendance(s.id, "Absent")}
                              >
                                <X size={14} />
                              </button>
                              <button
                                title="Clear mark"
                                className={`att-btn unmarked ${s.attend === "Unmarked" ? "chosen" : ""}`}
                                onClick={() => setAttendance(s.id, "Unmarked")}
                              >
                                <Clock3 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <TableFooter count={visibleStudents.length} />
              </section>
            </>
          )}
          {page === "Routes & stops" && (
            <div className="route-grid">
              {routes.slice(0, 8).map((r, i) => (
                <section className="panel route-card" key={r}>
                  <div className="route-card-top">
                    <div className="route-card-icon">
                      <Route size={19} />
                    </div>
                    <button
                      className="icon-btn"
                      onClick={() =>
                        notify(
                          "Route options are available in the route detail workflow.",
                        )
                      }
                    >
                      <MoreHorizontal size={18} />
                    </button>
                  </div>
                  <div className="route-code">
                    ROUTE {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3>{r}</h3>
                  <div className="route-card-meta">
                    <span>
                      <Bus size={14} />
                      {vehicles[i % vehicles.length].reg}
                    </span>
                    <span>
                      <Users size={14} />
                      {vehicles[i % vehicles.length].occupancy} students
                    </span>
                  </div>
                  <div className="stop-sequence">
                    {[
                      r.split(" – ")[0],
                      ["Peelamedu", "Gandhipuram", "Neelambur", "Race Course"][
                        i % 4
                      ],
                      ["School Campus", "Main Gate"][i % 2],
                    ].map((stop, j) => (
                      <div className="stop-row" key={stop}>
                        <div className={`stop-dot ${j === 2 ? "last" : ""}`} />
                        <span>{stop}</span>
                        <small>
                          {j === 0
                            ? "07:15 AM"
                            : j === 1
                              ? "07:32 AM"
                              : "07:50 AM"}
                        </small>
                      </div>
                    ))}
                  </div>
                  <button
                    className="route-card-link"
                    onClick={() => notify(`${r}: route detail selected.`)}
                  >
                    View route details <ArrowRight size={14} />
                  </button>
                </section>
              ))}
            </div>
          )}
          {page === "Staff & schedules" && (
            <section className="panel data-panel">
              <TableToolbar
                query={query}
                setQuery={setQuery}
                placeholder="Search staff name or role"
                filter={filter}
                setFilter={setFilter}
                filters={["All schools", ...schoolsData.map((s) => s.name)]}
                count={8}
                onExport={() =>
                  downloadCsv(
                    "staff.csv",
                    ["Name", "Role", "Employee ID", "School", "Availability"],
                    [
                      [
                        "Ramesh Kumar",
                        "Driver",
                        "DRV-001",
                        schoolsData[0].name,
                        "Available",
                      ],
                      [
                        "Priya S.",
                        "Conductor",
                        "CON-002",
                        schoolsData[0].name,
                        "Available",
                      ],
                    ],
                  )
                }
              />
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>STAFF MEMBER</th>
                      <th>EMPLOYEE ID</th>
                      <th>ROLE</th>
                      <th>ASSIGNED VEHICLE</th>
                      <th>AVAILABILITY</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      [
                        "Ramesh Kumar",
                        "DRV-001",
                        "Driver",
                        "TN 38 AB 1248",
                        "Available",
                      ],
                      [
                        "Priya S.",
                        "CON-002",
                        "Conductor",
                        "TN 38 AB 1248",
                        "Available",
                      ],
                      [
                        "Arun M.",
                        "DRV-003",
                        "Driver",
                        "TN 38 CD 2810",
                        "Available",
                      ],
                      [
                        "Meena R.",
                        "CON-004",
                        "Conductor",
                        "TN 38 CD 2810",
                        "On leave",
                      ],
                      [
                        "Suresh B.",
                        "DRV-005",
                        "Driver",
                        "TN 38 EF 9032",
                        "Available",
                      ],
                      [
                        "Kala V.",
                        "CON-006",
                        "Conductor",
                        "TN 38 EF 9032",
                        "Available",
                      ],
                      [
                        "Mohan K.",
                        "DRV-007",
                        "Driver",
                        "Substitute pool",
                        "Available",
                      ],
                      [
                        "Jaya M.",
                        "CON-008",
                        "Conductor",
                        "Substitute pool",
                        "Available",
                      ],
                    ]
                      .filter((x) =>
                        x.join(" ").toLowerCase().includes(query.toLowerCase()),
                      )
                      .map((s, i) => (
                        <tr key={s[1]}>
                          <td>
                            <div className="student-cell">
                              <div className={`student-avatar av-${i % 5}`}>
                                {initials(s[0])}
                              </div>
                              <div>
                                <b>{s[0]}</b>
                                <small>
                                  {s[2] === "Driver"
                                    ? "Driving licence verified"
                                    : "Transport support"}
                                </small>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="code-chip">{s[1]}</span>
                          </td>
                          <td>{s[2]}</td>
                          <td>{s[3]}</td>
                          <td>
                            <span
                              className={statusClass(
                                s[4] === "On leave" ? "Absent" : "Active",
                              )}
                            >
                              <i />
                              {s[4]}
                            </span>
                          </td>
                          <td>
                            <button
                              className="icon-btn"
                              onClick={() => notify(`${s[0]} profile opened.`)}
                            >
                              <MoreHorizontal size={17} />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
              <TableFooter count={8} />
            </section>
          )}
          {page === "Documents" && (
            <>
              <div className="mini-stats">
                <MiniStat
                  label="Total documents"
                  value="32"
                  icon={<FileText size={17} />}
                />
                <MiniStat
                  label="Valid"
                  value="24"
                  icon={<CheckCircle2 size={17} />}
                />
                <MiniStat
                  label="Expiring in 30 days"
                  value="5"
                  icon={<Clock3 size={17} />}
                />
                <MiniStat
                  label="Expired"
                  value="3"
                  icon={<AlertTriangle size={17} />}
                />
              </div>
              <section className="panel data-panel">
                <TableToolbar
                  query={query}
                  setQuery={setQuery}
                  placeholder="Search document or vehicle"
                  filter={filter}
                  setFilter={setFilter}
                  filters={["All schools", ...schoolsData.map((s) => s.name)]}
                  count={6}
                  onExport={() =>
                    downloadCsv(
                      "documents.csv",
                      [
                        "Document",
                        "Vehicle",
                        "Issue date",
                        "Expiry date",
                        "Status",
                      ],
                      [
                        [
                          "Insurance",
                          "TN 38 AB 1248",
                          "2025-11-01",
                          "2026-10-28",
                          "Expiring soon",
                        ],
                        [
                          "Fitness certificate",
                          "TN 38 CD 2810",
                          "2025-06-10",
                          "2027-06-10",
                          "Valid",
                        ],
                      ],
                    )
                  }
                />
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>DOCUMENT</th>
                        <th>VEHICLE</th>
                        <th>ISSUED ON</th>
                        <th>EXPIRY DATE</th>
                        <th>STATUS</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        [
                          "Insurance",
                          "TN 38 AB 1248",
                          "01 Nov 2025",
                          "28 Oct 2026",
                          "Expiring soon",
                        ],
                        [
                          "Registration Certificate",
                          "TN 38 AB 1248",
                          "12 Mar 2023",
                          "11 Mar 2038",
                          "Valid",
                        ],
                        [
                          "Fitness certificate",
                          "TN 38 CD 2810",
                          "10 Jun 2025",
                          "10 Jun 2027",
                          "Valid",
                        ],
                        [
                          "Pollution certificate",
                          "TN 38 EF 9032",
                          "14 Jan 2026",
                          "14 Jul 2026",
                          "Expired",
                        ],
                        [
                          "Vehicle permit",
                          "TN 38 GH 7721",
                          "01 Dec 2024",
                          "30 Nov 2026",
                          "Expiring soon",
                        ],
                        [
                          "Insurance",
                          "TN 38 LM 1156",
                          "20 Sep 2024",
                          "19 Sep 2025",
                          "Expired",
                        ],
                      ]
                        .filter((x) =>
                          x
                            .join(" ")
                            .toLowerCase()
                            .includes(query.toLowerCase()),
                        )
                        .map((d, i) => (
                          <tr key={i}>
                            <td>
                              <div className="vehicle-cell">
                                <div className="doc-icon">
                                  <FileText size={17} />
                                </div>
                                <div>
                                  <b>{d[0]}</b>
                                  <small>
                                    Document reference · DOC-{240 + i}
                                  </small>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span className="code-chip">{d[1]}</span>
                            </td>
                            <td>{d[2]}</td>
                            <td>{d[3]}</td>
                            <td>
                              <span className={statusClass(d[4])}>
                                <i />
                                {d[4]}
                              </span>
                            </td>
                            <td>
                              <button
                                className="icon-btn"
                                onClick={() =>
                                  notify(`${d[0]} metadata details opened.`)
                                }
                              >
                                <Eye size={16} />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
                <TableFooter count={6} />
              </section>
            </>
          )}
          {page === "Maintenance" && (
            <section className="panel data-panel">
              <div className="maintenance-banner">
                <div className="maintenance-icon">
                  <Wrench size={21} />
                </div>
                <div>
                  <b>Fleet service overview</b>
                  <span>
                    Keep vehicles compliant and ready for daily routes.
                  </span>
                </div>
                <div className="maintenance-number">
                  <b>2</b>
                  <small>Overdue</small>
                </div>
                <div className="maintenance-number">
                  <b>4</b>
                  <small>Upcoming</small>
                </div>
              </div>
              <TableToolbar
                query={query}
                setQuery={setQuery}
                placeholder="Search vehicle or service type"
                filter={filter}
                setFilter={setFilter}
                filters={["All schools", ...schoolsData.map((s) => s.name)]}
                count={5}
                onExport={() =>
                  downloadCsv(
                    "maintenance.csv",
                    [
                      "Vehicle",
                      "Service",
                      "Last service",
                      "Next due",
                      "Status",
                    ],
                    [
                      [
                        "TN 38 GH 7721",
                        "Engine service",
                        "2026-04-10",
                        "2026-10-21",
                        "Overdue",
                      ],
                    ],
                  )
                }
              />
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>VEHICLE</th>
                      <th>SERVICE TYPE</th>
                      <th>LAST SERVICE</th>
                      <th>NEXT DUE</th>
                      <th>STATUS</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      [
                        "TN 38 GH 7721",
                        "Engine service",
                        "10 Apr 2026",
                        "21 Oct 2026",
                        "Overdue",
                      ],
                      [
                        "TN 38 AB 1248",
                        "Oil & filter",
                        "12 Aug 2026",
                        "12 Nov 2026",
                        "Upcoming",
                      ],
                      [
                        "TN 38 CD 2810",
                        "Brake inspection",
                        "08 Sep 2026",
                        "08 Dec 2026",
                        "Upcoming",
                      ],
                      [
                        "TN 38 EF 9032",
                        "Tyre replacement",
                        "15 Jul 2026",
                        "15 Jan 2027",
                        "Scheduled",
                      ],
                      [
                        "TN 38 LM 1156",
                        "Electrical repair",
                        "01 Oct 2026",
                        "01 Nov 2026",
                        "Upcoming",
                      ],
                    ]
                      .filter((x) =>
                        x.join(" ").toLowerCase().includes(query.toLowerCase()),
                      )
                      .map((d, i) => (
                        <tr key={i}>
                          <td>
                            <div className="vehicle-cell">
                              <div className="vehicle-icon">
                                <Bus size={17} />
                              </div>
                              <div>
                                <b>{d[0]}</b>
                                <small>
                                  {
                                    initialVehicles[i % initialVehicles.length]
                                      .school
                                  }
                                </small>
                              </div>
                            </div>
                          </td>
                          <td>{d[1]}</td>
                          <td>{d[2]}</td>
                          <td>{d[3]}</td>
                          <td>
                            <span
                              className={statusClass(
                                d[4] === "Overdue"
                                  ? "Expired"
                                  : d[4] === "Upcoming"
                                    ? "Expiring soon"
                                    : "Valid",
                              )}
                            >
                              <i />
                              {d[4]}
                            </span>
                          </td>
                          <td>
                            <button
                              className="icon-btn"
                              onClick={() =>
                                notify("Service record details opened.")
                              }
                            >
                              <MoreHorizontal size={17} />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
              <TableFooter count={5} />
            </section>
          )}
          {page === "Live operations" && (
            <>
              <div className="mini-stats">
                <MiniStat
                  label="Operating now"
                  value={String(operating)}
                  icon={<Bus size={17} />}
                />
                <MiniStat
                  label="Delayed / attention"
                  value="2"
                  icon={<Clock3 size={17} />}
                />
                <MiniStat
                  label="Routes scheduled"
                  value="8"
                  icon={<Route size={17} />}
                />
                <MiniStat
                  label="Staff on duty"
                  value="16"
                  icon={<Users size={17} />}
                />
              </div>
              <section className="panel data-panel">
                <div className="panel-heading pad-heading">
                  <div>
                    <h3>Today's vehicle status</h3>
                    <p>
                      Daily status is separate from the vehicle's general
                      condition.
                    </p>
                  </div>
                  <span className="live-pill inline-live">
                    <span /> Demo status
                  </span>
                </div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>VEHICLE</th>
                        <th>ROUTE</th>
                        <th>DRIVER</th>
                        <th>DEPARTURE</th>
                        <th>STATUS</th>
                        <th>ACTION</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visibleVehicles.map((v, i) => (
                        <tr key={v.id}>
                          <td>
                            <div className="vehicle-cell">
                              <div className="vehicle-icon">
                                <Bus size={17} />
                              </div>
                              <div>
                                <b>{v.reg}</b>
                                <small>{v.fleet}</small>
                              </div>
                            </div>
                          </td>
                          <td>{v.route}</td>
                          <td>{v.driver}</td>
                          <td>
                            {["07:05 AM", "07:12 AM", "07:20 AM", "—"][i % 4]}
                          </td>
                          <td>
                            <span className={statusClass(v.status)}>
                              <i />
                              {v.status}
                            </span>
                          </td>
                          <td>
                            <button
                              className="btn btn-outline btn-sm"
                              onClick={() => toggleVehicleStatus(v.id)}
                            >
                              {v.status === "Operating"
                                ? "Mark unavailable"
                                : "Mark operating"}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <TableFooter count={visibleVehicles.length} />
              </section>
            </>
          )}
          {page === "Reports" && (
            <>
              <div className="kpi-grid report-kpis">
                <Kpi
                  icon={<Users size={18} />}
                  label="Transported today"
                  value={String(present)}
                  trend="Recorded present"
                  tint="blue"
                />
                <Kpi
                  icon={<Bus size={18} />}
                  label="Fleet utilisation"
                  value={`${Math.round((vehicles.reduce((a, v) => a + v.occupancy, 0) / vehicles.reduce((a, v) => a + v.capacity, 0)) * 100)}%`}
                  trend="Assigned seats / total seats"
                  tint="teal"
                />
                <Kpi
                  icon={<AlertTriangle size={18} />}
                  label="Attention items"
                  value="8"
                  trend="Documents & maintenance"
                  tint="orange"
                />
                <Kpi
                  icon={<School size={18} />}
                  label="Schools active"
                  value={String(visibleSchools.length)}
                  trend="Across authorised scope"
                  tint="lavender"
                />
              </div>
              <section className="panel report-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Weekly transport usage</h3>
                    <p>Attendance counts by day · demo records</p>
                  </div>
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() =>
                      downloadCsv(
                        "weekly-transport-report.csv",
                        ["Day", "Present", "Absent"],
                        weekly.map((x) => [x.day, x.present, x.absent]),
                      )
                    }
                  >
                    <Download size={14} /> Export report
                  </button>
                </div>
                <div className="report-chart">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={weekly}
                      margin={{ top: 15, right: 15, left: 0, bottom: 0 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 5"
                        vertical={false}
                        stroke="#edf0f4"
                      />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} />
                      <Tooltip />
                      <Bar
                        dataKey="present"
                        name="Transport used"
                        fill="#4361ee"
                        radius={[5, 5, 0, 0]}
                      />
                      <Bar
                        dataKey="absent"
                        name="Not used"
                        fill="#f2b66d"
                        radius={[5, 5, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </section>
              <section className="panel report-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Fleet capacity report</h3>
                    <p>Occupancy across each vehicle</p>
                  </div>
                </div>
                <div className="capacity-report">
                  {visibleVehicles.map((v) => (
                    <div className="capacity-row" key={v.id}>
                      <div>
                        <b>{v.reg}</b>
                        <small>{v.route}</small>
                      </div>
                      <div className="capacity-track">
                        <span
                          style={{
                            width: `${(v.occupancy / v.capacity) * 100}%`,
                          }}
                        />
                      </div>
                      <b>
                        {v.occupancy}/{v.capacity}
                      </b>
                      <small>
                        {Math.round(
                          v.capacity > 0
                            ? Math.min(
                                100,
                                Math.max(0, (v.occupancy / v.capacity) * 100),
                              )
                            : 0,
                        )}
                        %
                      </small>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}
          {page === "Settings" && (
            <section className="panel settings-panel">
              <div className="settings-heading">
                <div className="settings-icon">
                  <Settings size={20} />
                </div>
                <div>
                  <h3>Workspace settings</h3>
                  <p>Configure your demo environment and access preferences.</p>
                </div>
              </div>
              <div className="setting-row">
                <div>
                  <b>Demo role</b>
                  <span>
                    Switch between Admin, Director and Zonal Manager
                    experiences.
                  </span>
                </div>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as Role)}
                >
                  <option>Admin</option>
                  <option>Director</option>
                  <option>Zonal Manager</option>
                </select>
              </div>
              <div className="setting-row">
                <div>
                  <b>Current operating zone</b>
                  <span>
                    Zone-level data access is demonstrated using the Central
                    Zone.
                  </span>
                </div>
                <span className="code-chip">Central Zone</span>
              </div>
              <div className="setting-row">
                <div>
                  <b>Data mode</b>
                  <span>
                    Fictional demo records persist in this browser using
                    localStorage. This is not a database.
                  </span>
                </div>
                <span className="status amber">
                  <i />
                  DEMO DATA
                </span>
              </div>
              <div className="setting-row">
                <div>
                  <b>Reset demo data</b>
                  <span>
                    Restore the original fictional schools, vehicles and student
                    records. This cannot be undone.
                  </span>
                </div>
                <button
                  className="btn btn-outline"
                  onClick={() => {
                    if (
                      window.confirm(
                        "Reset all demo changes to the original seed data?",
                      )
                    ) {
                      localStorage.removeItem("taac-demo-data");
                      setSchoolsData(initialSchools);
                      setVehicles(initialVehicles);
                      setStudents(initialStudents);
                      notify("Demo data restored to the original seed state.");
                    }
                  }}
                >
                  <Trash2 size={15} /> Reset demo data
                </button>
              </div>
              <div className="setting-row">
                <div>
                  <b>Sign out</b>
                  <span>Return to the demo login screen.</span>
                </div>
                <button
                  className="btn btn-outline"
                  onClick={() => {
                    localStorage.removeItem("taac-demo-session");
                    router.replace("/login");
                  }}
                >
                  <LogOut size={15} /> Sign out
                </button>
              </div>
              <div className="settings-note">
                <ShieldCheck size={17} />
                <span>
                  <b>Security note</b> Role switching here is a demonstration
                  control, not production authentication. The backend API
                  scaffolding requires MongoDB and a real session provider
                  before deployment.
                </span>
              </div>
            </section>
          )}
          {page !== "Dashboard" &&
            ![
              "Schools & zones",
              "Students",
              "Vehicles",
              "Assignments",
              "Attendance",
              "Routes & stops",
              "Staff & schedules",
              "Documents",
              "Maintenance",
              "Reports",
              "Settings",
              "Live operations",
            ].includes(page) && (
              <section className="panel empty-module">
                <div className="empty-icon">
                  <Fuel size={24} />
                </div>
                <h3>{pageTitle}</h3>
                <p>This workspace module is ready for operational records.</p>
                <button
                  className="btn btn-primary"
                  onClick={() => notify("Module opened in demo mode.")}
                >
                  <Plus size={15} /> Add record
                </button>
              </section>
            )}
          <footer className="footer">
            <span>© 2026 TAAC Transport Management</span>
            <span>
              <span className="footer-dot" /> All systems operational{" "}
              <span className="footer-sep">·</span> Prototype v1.0
            </span>
          </footer>
        </div>
      </main>
      {toast && (
        <div className="toast">
          <CheckCircle2 size={17} />
          {toast}
          <button onClick={() => setToast("")}>
            <X size={14} />
          </button>
        </div>
      )}
      {modal && (
        <div className="modal-backdrop" onClick={() => setModal("")}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-heading">
              <div>
                <div className="eyebrow">TAAC TRANSPORT</div>
                <h2>
                  {modal === "school"
                    ? "Add a school"
                    : modal === "vehicle"
                      ? "Add a vehicle"
                      : modal === "student"
                        ? "Add a student"
                        : modal === "assignment"
                          ? "Edit transport assignment"
                          : modal === "staff"
                            ? "Add staff member"
                            : modal === "route"
                              ? "Create route"
                              : modal === "document"
                                ? "Add vehicle document"
                                : modal === "service"
                                  ? "Log maintenance service"
                                  : modal === "profile"
                                    ? "Profile & demo role"
                                    : modal === "vehicle-detail"
                                      ? "Vehicle details"
                                      : modal === "school-detail"
                                        ? "School details"
                                        : "Details"}
                </h2>
              </div>
              <button className="icon-btn" onClick={() => setModal("")}>
                <X size={19} />
              </button>
            </div>
            {modal === "school" && (
              <div className="modal-body">
                <Field
                  label="School name"
                  value={newName}
                  set={setNewName}
                  placeholder="e.g. Valley View School"
                />
                <Field
                  label="School code"
                  value={newCode}
                  set={setNewCode}
                  placeholder="e.g. VVS-05"
                />
                <div className="field">
                  <label>Zone</label>
                  <select defaultValue="Central Zone">
                    <option>Central Zone</option>
                    <option>West Zone</option>
                  </select>
                </div>
                <div className="modal-actions">
                  <button
                    className="btn btn-outline"
                    onClick={() => setModal("")}
                  >
                    Cancel
                  </button>
                  <button className="btn btn-primary" onClick={addSchool}>
                    Create school
                  </button>
                </div>
              </div>
            )}
            {modal === "vehicle" && (
              <div className="modal-body">
                <Field
                  label="Registration number"
                  value={newReg}
                  set={setNewReg}
                  placeholder="TN 38 AB 1234"
                />
                <div className="field">
                  <label>School</label>
                  <select
                    value={newSchool}
                    onChange={(e) => setNewSchool(e.target.value)}
                  >
                    {schoolsData.map((s) => (
                      <option key={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>Passenger capacity</label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={newCapacity}
                    onChange={(e) => setNewCapacity(e.target.value)}
                  />
                  <small>Must be a positive whole number.</small>
                </div>
                <div className="field">
                  <label>
                    Assigned route <span aria-hidden="true">*</span>
                  </label>
                  <select
                    required
                    value={newRoute}
                    onChange={(e) => setNewRoute(e.target.value)}
                  >
                    {routes.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div className="modal-actions">
                  <button
                    className="btn btn-outline"
                    onClick={() => setModal("")}
                  >
                    Cancel
                  </button>
                  <button className="btn btn-primary" onClick={addVehicle}>
                    Add vehicle
                  </button>
                </div>
              </div>
            )}
            {modal === "student" && (
              <div className="modal-body">
                <Field
                  label="Student full name"
                  value={newName}
                  set={setNewName}
                  placeholder="Enter fictional student name"
                />
                <div className="field">
                  <label>School</label>
                  <select
                    value={newSchool}
                    onChange={(e) => setNewSchool(e.target.value)}
                  >
                    {schoolsData.map((s) => (
                      <option key={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>Grade</label>
                  <select
                    value={newGrade}
                    onChange={(e) => setNewGrade(e.target.value)}
                  >
                    {[
                      "Pre-KG",
                      "LKG",
                      "UKG",
                      "Grade 1",
                      "Grade 2",
                      "Grade 3",
                      "Grade 4",
                      "Grade 5",
                      "Grade 6",
                      "Grade 7",
                      "Grade 8",
                      "Grade 9",
                      "Grade 10",
                      "Grade 11",
                      "Grade 12",
                    ].map((g) => (
                      <option key={g}>{g}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>Vehicle</label>
                  <select
                    value={newVehicle}
                    onChange={(e) => {
                      setNewVehicle(e.target.value);
                      const v = vehicles.find((x) => x.reg === e.target.value);
                      if (v) setNewSchool(v.school);
                    }}
                  >
                    {vehicles.map((v) => (
                      <option key={v.id} value={v.reg}>
                        {v.reg} · {v.occupancy}/{v.capacity} seats
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>Route</label>
                  <select
                    value={newRoute}
                    onChange={(e) => setNewRoute(e.target.value)}
                  >
                    {routes.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>Pickup stop</label>
                  <select
                    value={newStop}
                    onChange={(e) => setNewStop(e.target.value)}
                  >
                    {[
                      "RS Puram",
                      "Peelamedu",
                      "Neelambur",
                      "Race Course",
                      "Gandhipuram",
                      "School Campus",
                    ].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div className="modal-actions">
                  <button
                    className="btn btn-outline"
                    onClick={() => setModal("")}
                  >
                    Cancel
                  </button>
                  <button className="btn btn-primary" onClick={addStudent}>
                    Create student & assign
                  </button>
                </div>
              </div>
            )}
            {modal === "assignment" && (
              <div className="modal-body">
                <div className="field">
                  <label>Student</label>
                  <select
                    value={assignStudent}
                    onChange={(e) => {
                      setAssignStudent(e.target.value);
                      const s = students.find(
                        (x) => x.id === Number(e.target.value),
                      );
                      if (s) {
                        setNewSchool(s.school);
                        setNewVehicle(s.vehicle);
                      }
                    }}
                  >
                    <option value="">Select student</option>
                    {students.map((s) => (
                      <option value={s.id} key={s.id}>
                        {s.name} · {s.admission}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>School</label>
                  <input value={newSchool} readOnly />
                </div>
                <div className="field">
                  <label>Destination vehicle</label>
                  <select
                    value={newVehicle}
                    onChange={(e) => setNewVehicle(e.target.value)}
                  >
                    {vehicles.map((v) => (
                      <option key={v.id} value={v.reg}>
                        {v.reg} · {v.occupancy}/{v.capacity} seats · {v.status}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>Route</label>
                  <select
                    value={newRoute}
                    onChange={(e) => setNewRoute(e.target.value)}
                  >
                    {routes.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>Pickup stop</label>
                  <select
                    value={newStop}
                    onChange={(e) => setNewStop(e.target.value)}
                  >
                    {[
                      "RS Puram",
                      "Peelamedu",
                      "Neelambur",
                      "Race Course",
                      "Gandhipuram",
                      "School Campus",
                    ].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div className="modal-hint">
                  <ShieldCheck size={16} /> Capacity, availability and school
                  matching are checked before the assignment is saved.
                </div>
                <div className="modal-actions">
                  <button
                    className="btn btn-outline"
                    onClick={() => setModal("")}
                  >
                    Cancel
                  </button>
                  <button className="btn btn-primary" onClick={assign}>
                    Save assignment
                  </button>
                </div>
              </div>
            )}
            {modal === "profile" && (
              <div className="modal-body">
                <div className="profile-modal-card">
                  <div className="avatar">
                    {role === "Admin"
                      ? "AD"
                      : role === "Director"
                        ? "DR"
                        : "ZM"}
                  </div>
                  <div>
                    <b>
                      {role === "Admin"
                        ? "Arun Dev"
                        : role === "Director"
                          ? "Meera Krishnan"
                          : "Sanjay Kumar"}
                    </b>
                    <span>Demo user · {role}</span>
                  </div>
                </div>
                <div className="field">
                  <label>Switch demo role</label>
                  <select
                    value={role}
                    onChange={(e) => {
                      setRole(e.target.value as Role);
                      setPage("Dashboard");
                    }}
                  >
                    <option>Admin</option>
                    <option>Director</option>
                    <option>Zonal Manager</option>
                  </select>
                </div>
                <div className="modal-hint">
                  <ShieldCheck size={16} /> Demo role switching illustrates
                  intended experiences. It is not a secure login system.
                </div>
                <div className="modal-actions">
                  <button
                    className="btn btn-primary"
                    onClick={() => setModal("")}
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
            {modal === "vehicle-detail" &&
              (() => {
                const v = vehicles.find((x) => x.id === selected);
                return v ? (
                  <div className="modal-body">
                    <div className="vehicle-detail-hero">
                      <div className="vehicle-icon big">
                        <Bus size={24} />
                      </div>
                      <div>
                        <h3>{v.reg}</h3>
                        <span>
                          {v.fleet} · {v.type}
                        </span>
                      </div>
                      <span className={statusClass(v.status)}>
                        <i />
                        {v.status}
                      </span>
                    </div>
                    <div className="detail-grid">
                      <Detail label="School" value={v.school} />
                      <Detail label="Assigned route" value={v.route} />
                      <Detail label="Driver" value={v.driver} />
                      <Detail label="Conductor" value={v.conductor} />
                      <Detail
                        label="Passenger capacity"
                        value={`${v.capacity} seats`}
                      />
                      <Detail
                        label="Available seats"
                        value={`${Math.max(0, v.capacity - v.occupancy)} seats`}
                      />
                    </div>
                    <div className="detail-capacity">
                      <div className="occupancy-label">
                        <b>Passenger occupancy</b>
                        <span>
                          {Math.round(
                            v.capacity > 0
                              ? Math.min(
                                  100,
                                  Math.max(0, (v.occupancy / v.capacity) * 100),
                                )
                              : 0,
                          )}
                          %
                        </span>
                      </div>
                      <div className="progress-track">
                        <span
                          style={{
                            width: `${(v.occupancy / v.capacity) * 100}%`,
                          }}
                        />
                      </div>
                      <small>
                        {v.occupancy} assigned passengers out of {v.capacity}
                      </small>
                    </div>
                    <div className="modal-actions">
                      <button
                        className="btn btn-outline"
                        onClick={() => setModal("")}
                      >
                        Close
                      </button>
                      {!isDirector && (
                        <button
                          className="btn btn-primary"
                          onClick={() => toggleVehicleStatus(v.id)}
                        >
                          {v.status === "Operating"
                            ? "Mark out of service"
                            : "Mark operating"}
                        </button>
                      )}
                    </div>
                  </div>
                ) : null;
              })()}
            {modal === "school-detail" &&
              (() => {
                const s = schoolsData.find((x) => x.id === selected);
                return s ? (
                  <div className="modal-body">
                    <div className="school-detail-hero">
                      <div className="school-avatar large">
                        <School size={23} />
                      </div>
                      <div>
                        <h3>{s.name}</h3>
                        <span>
                          {s.code} · {s.zone}
                        </span>
                      </div>
                    </div>
                    <div className="detail-grid">
                      <Detail label="Address" value={s.address} />
                      <Detail label="Operational status" value={s.status} />
                      <Detail
                        label="Students"
                        value={String(
                          students.filter((x) => x.school === s.name).length,
                        )}
                      />
                      <Detail
                        label="Vehicles"
                        value={String(
                          vehicles.filter((x) => x.school === s.name).length,
                        )}
                      />
                    </div>
                    <div className="modal-actions">
                      <button
                        className="btn btn-outline"
                        onClick={() => setModal("")}
                      >
                        Close
                      </button>
                      <button
                        className="btn btn-primary"
                        onClick={() => {
                          setFilter(s.name);
                          setPage("Students");
                          setModal("");
                        }}
                      >
                        View students
                      </button>
                    </div>
                  </div>
                ) : null;
              })()}
            {["staff", "route", "document", "service"].includes(modal) && (
              <div className="modal-body">
                <div className="prototype-note">
                  <AlertTriangle size={19} />
                  <div>
                    <b>Prototype workflow</b>
                    <p>
                      This module's list view is available, but record creation
                      is not connected to a persistent database in this demo
                      build.
                    </p>
                  </div>
                </div>
                <div className="modal-actions">
                  <button
                    className="btn btn-outline"
                    onClick={() => setModal("")}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      setModal("");
                      notify(
                        "This workflow is marked as a prototype-only interaction.",
                      );
                    }}
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
function Kpi({
  icon,
  label,
  value,
  trend,
  tint,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  trend: string;
  tint: string;
  onClick?: () => void;
}) {
  return (
    <button className="kpi-card" onClick={onClick}>
      <div className={`kpi-icon ${tint}`}>{icon}</div>
      <div className="kpi-label">
        {label}
        <span className="kpi-menu">
          <MoreHorizontal size={17} />
        </span>
      </div>
      <div className="kpi-value">{value}</div>
      <div className="kpi-trend">
        <span className="trend-icon">
          <ArrowUpRight size={13} />
        </span>
        {trend}
      </div>
    </button>
  );
}
function MiniStat({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="mini-stat">
      <div className="mini-stat-icon">{icon}</div>
      <div>
        <span>{label}</span>
        <b>{value}</b>
      </div>
    </div>
  );
}
function TableToolbar({
  query,
  setQuery,
  placeholder,
  filter,
  setFilter,
  filters,
  count,
  onExport,
}: {
  query: string;
  setQuery: (v: string) => void;
  placeholder: string;
  filter: string;
  setFilter: (v: string) => void;
  filters: string[];
  count: number;
  onExport: () => void;
}) {
  return (
    <div className="table-toolbar">
      <div className="toolbar-search">
        <Search size={16} />
        <input
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button onClick={() => setQuery("")}>
            <X size={14} />
          </button>
        )}
      </div>
      <div className="toolbar-right">
        <div className="toolbar-filter">
          <SlidersHorizontal size={15} />
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            {filters.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
          <ChevronDown size={13} />
        </div>
        <button className="btn btn-outline btn-sm" onClick={onExport}>
          <Download size={14} /> Export
        </button>
      </div>
      <span className="result-count">{count} records</span>
    </div>
  );
}
function TableFooter({ count }: { count: number }) {
  return (
    <div className="table-footer">
      <span>
        Showing <b>{count}</b> records
      </span>
      <div>
        <button className="pagination-btn" disabled>
          <ChevronLeft size={15} />
        </button>
        <button className="pagination-page">1</button>
        <button className="pagination-btn" disabled>
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
}
function Field({
  label,
  value,
  set,
  placeholder,
}: {
  label: string;
  value: string;
  set: (v: string) => void;
  placeholder: string;
}) {
  return (
    <div className="field">
      <label>{label}</label>
      <input
        value={value}
        onChange={(e) => set(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}
function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="detail-item">
      <span>{label}</span>
      <b>{value}</b>
    </div>
  );
}
function downloadCsv(
  filename: string,
  headers: string[],
  rows: (string | number)[][],
) {
  const csv = [headers, ...rows]
    .map((row) =>
      row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
    )
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
