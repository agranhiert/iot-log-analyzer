// src/App.js
import React, { useEffect, useMemo, useState } from "react";
import { api, clearToken, getToken, setToken } from "./api";

const css = `
:root{
  --bg:#0b0b0c;
  --panel:#141414;
  --panel2:#101010;
  --line:#262626;
  --text:#e7e7e7;
  --muted:#a1a1aa;
  --accent:#10a37f;
  --danger:#ef4444;
  --shadow:0 10px 30px rgba(0,0,0,.45);
}

[data-theme="light"]{
  --bg:#f6f7f8;
  --panel:#ffffff;
  --panel2:#fafafa;
  --line:#e5e7eb;
  --text:#111827;
  --muted:#6b7280;
  --accent:#10a37f;
  --shadow:0 10px 24px rgba(0,0,0,.08);
}

*{box-sizing:border-box;}
body{
  margin:0;
  background:var(--bg);
  color:var(--text);
  font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Arial;
}
a{color:var(--accent);text-decoration:none;}
code{color:var(--muted);}

.container{max-width:1100px;margin:0 auto;padding:18px;}

.topbar{
  background:var(--panel);
  border-bottom:1px solid var(--line);
  position:sticky;top:0;z-index:10;
}
.topbarInner{
  max-width:1100px;margin:0 auto;padding:14px 18px;
  display:flex;align-items:center;justify-content:space-between;gap:12px;
}
.brand{display:flex;align-items:center;gap:10px;font-weight:800;}
.brandBadge{width:32px;height:32px;border-radius:8px;background:var(--accent);}
.brandTitle{font-size:14px;text-transform:uppercase;opacity:.9;}

.rightTop{display:flex;align-items:center;gap:10px;}

.pill{
  padding:6px 10px;border-radius:999px;
  background:var(--panel2);
  border:1px solid var(--line);
  color:var(--muted);font-size:12px;
}
.pill strong{color:var(--text);font-weight:700;}

.btn{
  appearance:none;border:none;cursor:pointer;
  border-radius:10px;padding:9px 12px;
  font-weight:600;color:var(--text);
  background:var(--panel2);
  border:1px solid var(--line);
  transition:filter .12s ease, transform .08s ease;
}
.btn:active{transform:translateY(1px);}
.btn:hover{filter:brightness(1.08);}
[data-theme="light"] .btn:hover{filter:brightness(.98);}

.btnSmall{padding:7px 10px;font-size:12px;border-radius:10px;}

.btnPrimary{
  background:var(--accent);
  border:none;color:#fff;
}
.btnPrimary:hover{filter:brightness(.95);}

.btnDanger{
  background:transparent;
  border:1px solid var(--danger);
  color:var(--danger);
}
.btnDanger:hover{filter:brightness(1.05);}

.pageTitle{display:flex;align-items:center;justify-content:space-between;margin:14px 0 12px;gap:10px;}

.grid2{display:grid;grid-template-columns:1fr 1fr;gap:16px;}
@media (max-width:900px){.grid2{grid-template-columns:1fr;}}

.card{
  background:var(--panel);
  border:1px solid var(--line);
  border-radius:14px;
  box-shadow:var(--shadow);
  overflow:hidden;
}
.cardHeader{
  padding:12px 14px;
  border-bottom:1px solid var(--line);
  display:flex;align-items:center;justify-content:space-between;
}
.cardHeader h3{margin:0;font-size:16px;}
.cardBody{padding:14px;}

.input{
  width:100%;padding:10px 12px;border-radius:10px;
  background:var(--panel2);
  border:1px solid var(--line);
  color:var(--text);outline:none;
}
.input:focus{border-color:var(--accent);}

.label{font-size:12px;color:var(--muted);margin-bottom:6px;}

.table{width:100%;border-collapse:collapse;font-size:13px;}
.table th,.table td{padding:10px 8px;border-bottom:1px solid var(--line);text-align:left;}
.table th{
  font-size:12px;color:var(--muted);
  font-weight:700;text-transform:uppercase;
}

.errorBox{
  background:rgba(239,68,68,.12);
  border:1px solid rgba(239,68,68,.4);
  padding:10px 12px;border-radius:10px;margin-bottom:12px;
}

.authWrap{
  min-height:calc(100vh - 70px);
  display:flex;align-items:center;justify-content:center;
  padding:22px 0;
}
.authCard{
  width:420px;max-width:calc(100vw - 36px);
  border-radius:14px;background:var(--panel);
  border:1px solid var(--line);
  box-shadow:var(--shadow);
  overflow:hidden;
}
.authTop{padding:16px;border-bottom:1px solid var(--line);}
.authTop h2{margin:0 0 6px;font-size:18px;}
.authTop p{margin:0;color:var(--muted);font-size:12px;line-height:1.35;}

.tabs{display:flex;gap:8px;padding:12px 16px 0;}
.tab{
  flex:1;padding:10px 12px;border-radius:10px;cursor:pointer;
  background:var(--panel2);border:1px solid var(--line);
  text-align:center;font-weight:700;color:var(--muted);
}
.tabActive{color:var(--text);border-color:var(--accent);}

.authBody{padding:14px 16px 16px;}
.row{display:grid;gap:8px;margin-bottom:12px;}
.authFooter{
  padding:12px 16px 16px;
  display:flex;gap:10px;align-items:center;justify-content:space-between;
  color:var(--muted);font-size:12px;
}
`;

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");

  const [token, setTokenState] = useState(() => getToken() || "");
  const [me, setMe] = useState(null);

  const [email, setEmail] = useState("test@mail.com");
  const [password, setPassword] = useState("123456");

  const [devices, setDevices] = useState([]);
  const [events, setEvents] = useState([]);

  const [newDeviceName, setNewDeviceName] = useState("sensor-1");
  const [newDeviceType, setNewDeviceType] = useState("sensor");

  const [eventDeviceId, setEventDeviceId] = useState(1);
  const [eventType, setEventType] = useState("temperature");
  const [eventIp, setEventIp] = useState("127.0.0.1");
  const [eventSeverity, setEventSeverity] = useState(2);

  // filters
  const [fDeviceId, setFDeviceId] = useState("");
  const [fSeverity, setFSeverity] = useState("");
  const [fEventType, setFEventType] = useState("");
  const [fFrom, setFFrom] = useState("");
  const [fTo, setFTo] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [authTab, setAuthTab] = useState("login"); // login | register

  const isAuthed = useMemo(() => !!token, [token]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  async function loadAll(t) {
    const [meData, devs, evs] = await Promise.all([
      api.me(t),
      api.listDevices(t),
      api.listEvents(t),
    ]);
    setMe(meData);
    setDevices(devs || []);
    setEvents(evs || []);
  }

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    setError("");
    loadAll(token)
      .catch((e) => {
        setError(String(e.message || e));
        if (String(e.message || "").toLowerCase().includes("unauthorized")) {
          clearToken();
          setTokenState("");
          setMe(null);
        }
      })
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  async function onLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await api.login(email, password);
      setToken(data.access_token);
      setTokenState(data.access_token);
    } catch (e2) {
      setError(String(e2.message || e2));
    } finally {
      setLoading(false);
    }
  }

  async function onRegister(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api.register(email, password);
      const data = await api.login(email, password);
      setToken(data.access_token);
      setTokenState(data.access_token);
    } catch (e2) {
      setError(String(e2.message || e2));
    } finally {
      setLoading(false);
    }
  }

  function onLogout() {
    clearToken();
    setTokenState("");
    setMe(null);
    setDevices([]);
    setEvents([]);
  }

  async function onCreateDevice() {
    setLoading(true);
    setError("");
    try {
      const dev = await api.createDevice(token, {
        name: newDeviceName,
        device_type: newDeviceType,
      });
      setDevices((prev) => [dev, ...prev]);
    } catch (e2) {
      setError(String(e2.message || e2));
    } finally {
      setLoading(false);
    }
  }

  async function onCreateEvent() {
    setLoading(true);
    setError("");
    try {
      const ev = await api.createEvent(token, {
        device_id: Number(eventDeviceId),
        event_type: eventType,
        ip_address: eventIp,
        severity: Number(eventSeverity),
      });
      setEvents((prev) => [ev, ...prev]);
    } catch (e2) {
      setError(String(e2.message || e2));
    } finally {
      setLoading(false);
    }
  }

  async function onRefresh() {
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      await loadAll(token);
    } catch (e2) {
      setError(String(e2.message || e2));
    } finally {
      setLoading(false);
    }
  }

  async function onApplyEventFilters() {
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      const filtered = await api.listEvents(token, {
        device_id: fDeviceId,
        severity: fSeverity,
        event_type: fEventType,
        from: fFrom,
        to: fTo,
      });
      setEvents(filtered || []);
    } catch (e2) {
      setError(String(e2.message || e2));
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <style>{css}</style>

      <div className="topbar">
        <div className="topbarInner">
          <div className="brand">
            <div className="brandBadge" />
            <div className="brandTitle">IOT LOG ANALYZER</div>
          </div>

          <div className="rightTop">
            {isAuthed && (
              <div className="pill">
                Signed in: <strong>{me?.email || "..."}</strong>
              </div>
            )}

            <button
              className="btn btnSmall"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              title="Toggle theme"
            >
              Theme: {theme === "dark" ? "Dark" : "Light"}
            </button>

            {isAuthed && (
              <button className="btn btnDanger btnSmall" onClick={onLogout}>
                Logout
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="container">
        {error && (
          <div className="errorBox">
            <b>Ошибка:</b> {error}
          </div>
        )}

        {!isAuthed ? (
          <div className="authWrap">
            <div className="authCard">
              <div className="authTop">
                <h2>Sign in to IoT Log Analyzer</h2>
                <p>
                  Используй email и пароль. Токен сохраняется в{" "}
                  <code>localStorage["token"]</code>.
                </p>
              </div>

              <div className="tabs">
                <div
                  className={`tab ${authTab === "login" ? "tabActive" : ""}`}
                  onClick={() => setAuthTab("login")}
                >
                  Login
                </div>
                <div
                  className={`tab ${authTab === "register" ? "tabActive" : ""}`}
                  onClick={() => setAuthTab("register")}
                >
                  Register
                </div>
              </div>

              <div className="authBody">
                <form onSubmit={authTab === "login" ? onLogin : onRegister}>
                  <div className="row">
                    <div className="label">Email</div>
                    <input
                      className="input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                    />
                  </div>

                  <div className="row">
                    <div className="label">Password</div>
                    <input
                      className="input"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      autoComplete={
                        authTab === "login" ? "current-password" : "new-password"
                      }
                    />
                  </div>

                  <button
                    className="btn btnPrimary"
                    disabled={loading}
                    style={{ width: "100%" }}
                  >
                    {authTab === "login" ? "Login" : "Create account"}
                  </button>

                  <div className="authFooter">
                    <div>
                      {authTab === "login"
                        ? "Нет аккаунта? Открой Register."
                        : "Уже есть аккаунт? Открой Login."}
                    </div>
                    <div className="pill">
                      Status: <strong>{loading ? "Loading..." : "Ready"}</strong>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="pageTitle">
              <div className="pill">
                Status: <strong>{loading ? "Loading..." : "Ready"}</strong>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button className="btn btnSmall" onClick={onRefresh} disabled={loading}>
                  Refresh
                </button>
              </div>
            </div>

            <div className="grid2">
              {/* Devices */}
              <div className="card">
                <div className="cardHeader">
                  <h3>Devices</h3>
                </div>
                <div className="cardBody">
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr auto",
                      gap: 10,
                      marginBottom: 12,
                    }}
                  >
                    <input
                      className="input"
                      placeholder="name"
                      value={newDeviceName}
                      onChange={(e) => setNewDeviceName(e.target.value)}
                    />
                    <input
                      className="input"
                      placeholder="device_type"
                      value={newDeviceType}
                      onChange={(e) => setNewDeviceType(e.target.value)}
                    />
                    <button className="btn btnPrimary" onClick={onCreateDevice} disabled={loading}>
                      Add
                    </button>
                  </div>

                  {devices.length === 0 ? (
                    <div style={{ color: "var(--muted)" }}>No devices</div>
                  ) : (
                    <table className="table">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Name</th>
                          <th>Type</th>
                        </tr>
                      </thead>
                      <tbody>
                        {devices.map((d) => (
                          <tr key={d.id}>
                            <td>{d.id}</td>
                            <td>{d.name}</td>
                            <td>{d.device_type}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>

              {/* Events */}
              <div className="card">
                <div className="cardHeader">
                  <h3>Events</h3>
                </div>
                <div className="cardBody">
                  {/* Filters */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 10,
                      marginBottom: 12,
                    }}
                  >
                    <div>
                      <div className="label">Filter: device_id</div>
                      <input
                        className="input"
                        value={fDeviceId}
                        onChange={(e) => setFDeviceId(e.target.value)}
                        placeholder="например 1"
                      />
                    </div>
                    <div>
                      <div className="label">Filter: severity</div>
                      <input
                        className="input"
                        value={fSeverity}
                        onChange={(e) => setFSeverity(e.target.value)}
                        placeholder="например 2"
                      />
                    </div>
                    <div>
                      <div className="label">Filter: event_type</div>
                      <input
                        className="input"
                        value={fEventType}
                        onChange={(e) => setFEventType(e.target.value)}
                        placeholder="temperature / scan / ..."
                      />
                    </div>
                    <div>
                      <div className="label">Filter: from</div>
                      <input
                        className="input"
                        value={fFrom}
                        onChange={(e) => setFFrom(e.target.value)}
                        placeholder="YYYY-MM-DD or ISO"
                      />
                    </div>
                    <div>
                      <div className="label">Filter: to</div>
                      <input
                        className="input"
                        value={fTo}
                        onChange={(e) => setFTo(e.target.value)}
                        placeholder="YYYY-MM-DD or ISO"
                      />
                    </div>

                    <div style={{ display: "flex", alignItems: "end", gap: 10 }}>
                      <button className="btn btnPrimary" onClick={onApplyEventFilters} disabled={loading}>
                        Apply filters
                      </button>
                      <button
                        className="btn"
                        onClick={() => {
                          setFDeviceId("");
                          setFSeverity("");
                          setFEventType("");
                          setFFrom("");
                          setFTo("");
                          onRefresh();
                        }}
                        disabled={loading}
                      >
                        Clear
                      </button>
                    </div>
                  </div>

                  {/* Create event */}
                  <div style={{ borderTop: "1px solid var(--line)", paddingTop: 12, marginTop: 12 }}>
                    <div style={{ display: "grid", gridTemplateColumns: "90px 1fr", gap: 10, marginBottom: 10 }}>
                      <div className="label" style={{ alignSelf: "center" }}>
                        device_id
                      </div>
                      <input className="input" value={eventDeviceId} onChange={(e) => setEventDeviceId(e.target.value)} />

                      <div className="label" style={{ alignSelf: "center" }}>
                        event_type
                      </div>
                      <input className="input" value={eventType} onChange={(e) => setEventType(e.target.value)} />

                      <div className="label" style={{ alignSelf: "center" }}>
                        ip_address
                      </div>
                      <input className="input" value={eventIp} onChange={(e) => setEventIp(e.target.value)} />

                      <div className="label" style={{ alignSelf: "center" }}>
                        severity
                      </div>
                      <input className="input" value={eventSeverity} onChange={(e) => setEventSeverity(e.target.value)} />
                    </div>

                    <button className="btn btnPrimary" onClick={onCreateEvent} disabled={loading}>
                      Add event
                    </button>
                  </div>

                  <div style={{ marginTop: 14 }}>
                    {events.length === 0 ? (
                      <div style={{ color: "var(--muted)" }}>No events</div>
                    ) : (
                      <table className="table">
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>Device</th>
                            <th>Type</th>
                            <th>IP</th>
                            <th>Sev</th>
                            <th>Time</th>
                          </tr>
                        </thead>
                        <tbody>
                          {events.map((ev) => (
                            <tr key={ev.id}>
                              <td>{ev.id}</td>
                              <td>{ev.device_id}</td>
                              <td>{ev.event_type}</td>
                              <td>{ev.ip_address}</td>
                              <td>{ev.severity}</td>
                              <td style={{ whiteSpace: "nowrap" }}>{ev.event_time}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 14, color: "var(--muted)", fontSize: 12 }}>
              Токен хранится в <code>localStorage</code> по ключу <code>token</code>. API base:{" "}
              <code>{process.env.REACT_APP_API_BASE || "http://localhost:8000"}</code>
            </div>
          </>
        )}
      </div>
    </>
  );
}