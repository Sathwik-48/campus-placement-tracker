
import { useEffect, useState } from "react";
import axios from "axios";
import {
  GraduationCap, LayoutDashboard, BriefcaseBusiness,
  LogOut, Plus, Search, Trash2, Pencil, X,
  Building2, CheckCircle, Clock, XCircle
} from "lucide-react";

const API = "http://localhost:5000/api";

const emptyForm = {
  company: "",
  role: "",
  status: "Applied",
  interviewDate: "",
  notes: ""
};

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [student, setStudent] = useState(
    JSON.parse(localStorage.getItem("student") || "null")
  );

  const [page, setPage] = useState(
    localStorage.getItem("token") ? "dashboard" : "login"
  );

  const [authMode, setAuthMode] = useState("login");
  const [applications, setApplications] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
    college: "",
    graduationYear: 2027
  });

  const headers = {
    Authorization: `Bearer ${token}`
  };

  useEffect(() => {
    if (token) {
      fetchApplications();
    }
  }, []);

  // Fetch applications from backend
  const fetchApplications = async () => {
    try {
      const currentToken = localStorage.getItem("token");

      const response = await axios.get(`${API}/applications`, {
        headers: {
          Authorization: `Bearer ${currentToken}`
        }
      });

      setApplications(response.data.applications || []);
    } catch (error) {
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("student");

        setToken("");
        setStudent(null);
        setApplications([]);
        setPage("login");
        setMessage("Session expired. Please log in again.");
        return;
      }

      setMessage(
        error.response?.data?.message || "Could not load applications"
      );
    }
  };

  // Login and registration
  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (authMode === "register") {
        await axios.post(`${API}/auth/register`, authForm);

        setMessage("Registration successful! Please log in.");
        setAuthMode("login");
      } else {
        const response = await axios.post(`${API}/auth/login`, {
          email: authForm.email,
          password: authForm.password
        });

        const {
          token: newToken,
          student: studentData
        } = response.data;

        localStorage.setItem("token", newToken);
        localStorage.setItem("student", JSON.stringify(studentData));

        setToken(newToken);
        setStudent(studentData);
        setPage("dashboard");

        await fetchApplications();
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("student");

    setToken("");
    setStudent(null);
    setApplications([]);
    setPage("login");
    setMessage("");
    setAuthForm({
      name: "",
      email: "",
      password: "",
      college: "",
      graduationYear: 2027
    });
  };

  // Add or update application
  const saveApplication = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (editingId) {
        await axios.put(
          `${API}/applications/${editingId}`,
          form,
          { headers }
        );

        setMessage("Application updated successfully");
      } else {
        await axios.post(
          `${API}/applications`,
          form,
          { headers }
        );

        setMessage("Application added successfully");
      }

      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);

      await fetchApplications();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to save application"
      );
    } finally {
      setLoading(false);
    }
  };

  // Delete application
  const deleteApplication = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) {
      return;
    }

    try {
      await axios.delete(`${API}/applications/${id}`, { headers });

      setMessage("Application deleted successfully");
      await fetchApplications();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to delete application"
      );
    }
  };

  // Edit application
  const editApplication = (item) => {
    setForm({
      company: item.company || "",
      role: item.role || "",
      status: item.status || "Applied",
      interviewDate: item.interviewDate
        ? new Date(item.interviewDate).toISOString().slice(0, 10)
        : "",
      notes: item.notes || ""
    });

    setEditingId(item._id);
    setShowForm(true);
  };

  // Search and filter
  const filteredApplications = applications.filter((item) => {
    const company = (item.company || "").toLowerCase();
    const role = (item.role || "").toLowerCase();

    const matchesSearch =
      company.includes(search.toLowerCase()) ||
      role.includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || item.status === filter;

    return matchesSearch && matchesFilter;
  });

  const count = (status) =>
    applications.filter((item) => item.status === status).length;

  const statusClass = (status) =>
    (status || "Applied").toLowerCase().replace(" ", "-");

  // Authentication screen
  if (page === "login" || page === "register") {
    return (
      <div className="auth-page">
        <div className="auth-brand">
          <div className="brand-icon">
            <GraduationCap size={30} />
          </div>

          <h1>CampusTrack</h1>
          <p>Your placement journey, organized.</p>

          <div className="auth-decoration">
            <BriefcaseBusiness size={100} strokeWidth={1} />
          </div>
        </div>

        <div className="auth-panel">
          <div className="auth-form-container">
            <span className="eyebrow">
              CAMPUS PLACEMENT TRACKER
            </span>

            <h2>
              {authMode === "login"
                ? "Welcome back!"
                : "Create your account"}
            </h2>

            <p className="muted">
              {authMode === "login"
                ? "Sign in to manage your placement applications."
                : "Start tracking your placement journey today."}
            </p>

            {message && <div className="notice">{message}</div>}

            <form onSubmit={handleAuth}>
              {authMode === "register" && (
                <>
                  <label>Full name</label>
                  <input
                    required
                    placeholder="Your name"
                    value={authForm.name}
                    onChange={(e) =>
                      setAuthForm({
                        ...authForm,
                        name: e.target.value
                      })
                    }
                  />

                  <label>College</label>
                  <input
                    placeholder="Your college"
                    value={authForm.college}
                    onChange={(e) =>
                      setAuthForm({
                        ...authForm,
                        college: e.target.value
                      })
                    }
                  />

                  <label>Graduation year</label>
                  <input
                    type="number"
                    value={authForm.graduationYear}
                    onChange={(e) =>
                      setAuthForm({
                        ...authForm,
                        graduationYear: Number(e.target.value)
                      })
                    }
                  />
                </>
              )}

              <label>Email address</label>
              <input
                type="email"
                required
                placeholder="student@example.com"
                value={authForm.email}
                onChange={(e) =>
                  setAuthForm({
                    ...authForm,
                    email: e.target.value
                  })
                }
              />

              <label>Password</label>
              <input
                type="password"
                required
                minLength="6"
                placeholder="At least 6 characters"
                value={authForm.password}
                onChange={(e) =>
                  setAuthForm({
                    ...authForm,
                    password: e.target.value
                  })
                }
              />

              <button
                className="primary-btn full-btn"
                disabled={loading}
              >
                {loading
                  ? "Please wait..."
                  : authMode === "login"
                    ? "Sign in"
                    : "Create account"}
              </button>
            </form>

            <p className="switch-auth">
              {authMode === "login"
                ? "Don't have an account?"
                : "Already registered?"}

              <button
                onClick={() => {
                  setAuthMode(
                    authMode === "login" ? "register" : "login"
                  );
                  setMessage("");
                }}
              >
                {authMode === "login"
                  ? "Create account"
                  : "Sign in"}
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="logo">
          <div className="brand-icon">
            <GraduationCap size={25} />
          </div>
          <span>CampusTrack</span>
        </div>

        <div className="nav-label">MENU</div>

        <button className="nav-item active">
          <LayoutDashboard size={19} />
          Dashboard
        </button>

        <button
          className="nav-item"
          onClick={() =>
            document
              .getElementById("applications")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <BriefcaseBusiness size={19} />
          Applications
        </button>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">
              {student?.name?.charAt(0)?.toUpperCase() || "S"}
            </div>

            <div className="profile-info">
              <strong>{student?.name || "Student"}</strong>
              <small>{student?.college || "Student account"}</small>
            </div>
          </div>

          <button className="nav-item logout" onClick={logout}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="eyebrow">OVERVIEW</span>
            <h2>Dashboard</h2>
          </div>

          <button
            className="primary-btn"
            onClick={() => {
              setForm(emptyForm);
              setEditingId(null);
              setShowForm(true);
            }}
          >
            <Plus size={18} />
            Add application
          </button>
        </header>

        <section className="welcome">
          <div>
            <span>YOUR CAREER JOURNEY</span>
            <h2>
              Hello, {student?.name?.split(" ")[0] || "Student"}! 👋
            </h2>
            <p>
              Keep track of your placement progress and opportunities.
            </p>
          </div>

          <GraduationCap size={75} strokeWidth={1.2} />
        </section>

        {message && (
          <div className="notice dashboard-notice">
            {message}
            <button onClick={() => setMessage("")}>
              <X size={16} />
            </button>
          </div>
        )}

        <section className="stats-grid">
          <StatCard
            title="Total Applications"
            value={applications.length}
            icon={<BriefcaseBusiness />}
            color="blue"
          />

          <StatCard
            title="Interviews"
            value={count("Interview")}
            icon={<Clock />}
            color="orange"
          />

          <StatCard
            title="Selected"
            value={count("Selected")}
            icon={<CheckCircle />}
            color="green"
          />

          <StatCard
            title="Rejected"
            value={count("Rejected")}
            icon={<XCircle />}
            color="red"
          />
        </section>

        <section className="applications-section" id="applications">
          <div className="section-heading">
            <div>
              <h3>My Applications</h3>
              <p>
                Manage and track all your placement opportunities.
              </p>
            </div>
          </div>

          <div className="toolbar">
            <div className="search-box">
              <Search size={18} />

              <input
                placeholder="Search company or role..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option>All</option>
              <option>Applied</option>
              <option>Assessment</option>
              <option>Interview</option>
              <option>Selected</option>
              <option>Rejected</option>
            </select>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>COMPANY</th>
                  <th>ROLE</th>
                  <th>STATUS</th>
                  <th>APPLIED ON</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredApplications.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <div className="company-cell">
                        <div className="company-icon">
                          <Building2 size={18} />
                        </div>
                        <strong>{item.company}</strong>
                      </div>
                    </td>

                    <td>{item.role}</td>

                    <td>
                      <span className={`status ${statusClass(item.status)}`}>
                        {item.status}
                      </span>
                    </td>

                    <td>
                      {item.applicationDate
                        ? new Date(item.applicationDate).toLocaleDateString()
                        : "—"}
                    </td>

                    <td>
                      <div className="actions">
                        <button
                          title="Edit"
                          onClick={() => editApplication(item)}
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          title="Delete"
                          className="delete-btn"
                          onClick={() => deleteApplication(item._id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredApplications.length === 0 && (
                  <tr>
                    <td colSpan="5" className="empty-state">
                      <BriefcaseBusiness size={30} />
                      <strong>No applications found</strong>
                      <span>
                        Add an application to start tracking your progress.
                      </span>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer>
          CampusTrack · Campus Placement Tracker
        </footer>
      </main>

      {showForm && (
        <div
          className="modal-backdrop"
          onClick={() => setShowForm(false)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h3>
                  {editingId ? "Edit application" : "Add application"}
                </h3>
                <p>Enter your placement opportunity details.</p>
              </div>

              <button
                className="close-btn"
                onClick={() => setShowForm(false)}
              >
                <X />
              </button>
            </div>

            <form onSubmit={saveApplication}>
              <label>Company name *</label>
              <input
                required
                placeholder="e.g. TCS"
                value={form.company}
                onChange={(e) =>
                  setForm({ ...form, company: e.target.value })
                }
              />

              <label>Job role *</label>
              <input
                required
                placeholder="e.g. Software Engineer"
                value={form.role}
                onChange={(e) =>
                  setForm({ ...form, role: e.target.value })
                }
              />

              <label>Application status</label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value })
                }
              >
                <option>Applied</option>
                <option>Assessment</option>
                <option>Interview</option>
                <option>Selected</option>
                <option>Rejected</option>
              </select>

              <label>Interview date</label>
              <input
                type="date"
                value={form.interviewDate}
                onChange={(e) =>
                  setForm({ ...form, interviewDate: e.target.value })
                }
              />

              <label>Notes</label>
              <textarea
                rows="3"
                placeholder="Add any notes..."
                value={form.notes}
                onChange={(e) =>
                  setForm({ ...form, notes: e.target.value })
                }
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button
                  className="primary-btn"
                  disabled={loading}
                >
                  {loading
                    ? "Saving..."
                    : editingId
                      ? "Update application"
                      : "Save application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>
        {icon}
      </div>

      <div>
        <p>{title}</p>
        <h2>{value}</h2>
      </div>
    </div>
  );
}

export default App;
