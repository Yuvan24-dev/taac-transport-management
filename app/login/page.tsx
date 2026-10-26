"use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bus,
  ShieldCheck,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
export default function LoginPage() {
  const [email, setEmail] = useState("admin@taac-demo.local");
  const [password, setPassword] = useState("Admin@123");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const accounts = [
        {
          email: "admin@taac-demo.local",
          password: "Admin@123",
          role: "Admin",
          name: "Arun Dev",
        },
        {
          email: "director@taac-demo.local",
          password: "Director@123",
          role: "Director",
          name: "Meera Krishnan",
        },
        {
          email: "zone.manager@taac-demo.local",
          password: "Zone@123",
          role: "Zonal Manager",
          name: "Sanjay Kumar",
        },
      ];
      const account = accounts.find(
        (a) =>
          a.email === email.trim().toLowerCase() && a.password === password,
      );
      if (!account)
        throw new Error(
          "Invalid demo email or password. Choose one of the listed demo accounts.",
        );
      localStorage.setItem(
        "taac-demo-session",
        JSON.stringify({
          email: account.email,
          role: account.role,
          name: account.name,
          mode: "demo",
        }),
      );
      router.push("/");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to sign in.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="login-page">
      <div className="login-brand">
        <div className="brand-mark">
          <Bus size={22} />
        </div>
        <div>
          <div className="brand-name">
            TAAC<span>.</span>
          </div>
          <div className="brand-sub">TRANSPORT OPERATIONS</div>
        </div>
      </div>
      <div className="login-layout">
        <section className="login-story">
          <div className="login-kicker">
            <ShieldCheck size={15} /> BUILT FOR SCHOOL NETWORKS
          </div>
          <h1>
            Every route.
            <br />
            <em>One clear view.</em>
          </h1>
          <p>
            Coordinate schools, fleet operations, staff and student transport
            from one demo workspace.
          </p>
          <div className="login-feature">
            <div>
              <Bus size={17} />
            </div>
            <span>
              <b>Fleet visibility</b>
              <small>Know what is running and what needs attention.</small>
            </span>
          </div>
          <div className="login-feature">
            <div>
              <ShieldCheck size={17} />
            </div>
            <span>
              <b>Role-based operations</b>
              <small>The right view for each team and zone.</small>
            </span>
          </div>
          <div className="login-route-art">
            <div className="login-route-line" />
            <div className="login-route-pin pin-one" />
            <div className="login-route-pin pin-two" />
            <div className="login-bus">
              <Bus size={47} />
            </div>
            <span className="login-map-label one">RS Puram</span>
            <span className="login-map-label two">School campus</span>
          </div>
        </section>
        <section className="login-card">
          <div className="login-card-head">
            <div className="login-card-icon">
              <ShieldCheck size={19} />
            </div>
            <h2>Welcome back</h2>
            <p>Sign in to your TAAC workspace.</p>
          </div>
          <form onSubmit={submit}>
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label htmlFor="password">Password</label>
            <div className="password-field">
              <input
                id="password"
                type={show ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                aria-label={show ? "Hide password" : "Show password"}
              >
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {error && (
              <div className="login-error">
                <AlertCircle size={15} />
                {error}
              </div>
            )}
            <button className="btn btn-primary login-submit" disabled={busy}>
              {busy ? "Signing in…" : "Sign in"} <ArrowRight size={16} />
            </button>
          </form>
          <div className="login-demo">
            <b>Demo accounts · DEMO DATA</b>
            <button
              type="button"
              onClick={() => {
                setEmail("admin@taac-demo.local");
                setPassword("Admin@123");
                setError("");
              }}
            >
              <strong>Admin</strong>
              <span>admin@taac-demo.local</span>
              <small>Admin@123</small>
            </button>
            <button
              type="button"
              onClick={() => {
                setEmail("director@taac-demo.local");
                setPassword("Director@123");
                setError("");
              }}
            >
              <strong>Director</strong>
              <span>director@taac-demo.local</span>
              <small>Director@123</small>
            </button>
            <button
              type="button"
              onClick={() => {
                setEmail("zone.manager@taac-demo.local");
                setPassword("Zone@123");
                setError("");
              }}
            >
              <strong>Zonal Manager</strong>
              <span>zone.manager@taac-demo.local</span>
              <small>Zone@123</small>
            </button>
            <small>
              Prototype-only local demo authentication. Not suitable for
              production.
            </small>
          </div>
          <div className="login-foot">
            <ShieldCheck size={13} /> Demo session · Prototype-only role views
          </div>
        </section>
      </div>
      <footer className="login-footer">
        © 2026 TAAC Transport Management{" "}
        <span>Fictional demonstration environment</span>
      </footer>
    </main>
  );
}
