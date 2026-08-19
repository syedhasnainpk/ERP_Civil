import React, { useState, useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend,
} from "recharts";
import {
  LayoutDashboard, HardHat, Wallet, ShoppingCart, Boxes, Users2,
  Truck, Wrench, ClipboardList, AlertTriangle, TrendingUp, TrendingDown,
  CheckCircle2, Clock, MapPin, FileText, Camera, ChevronRight, Lock,
  Building2, Package, Receipt, PauseCircle,
} from "lucide-react";

const NAVY = "#0E2A3D";
const NAVY_DEEP = "#0A1F2E";
const CONCRETE = "#EEEBE3";
const CONCRETE_DARK = "#DAD5C8";
const STEEL = "#5B6B72";
const INK = "#1B2428";
const ORANGE = "#DD5B2E";
const YELLOW = "#E8A93B";
const GREEN = "#3B8F5E";
const RED = "#B23A2E";
const PAPER = "#F7F5EF";

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
`;

const COMPANY = "Zenith Infrastructure Group";

const PROJECTS = [
  {
    id: "ZIG-101", name: "Riverside Bridge Expansion", client: "City of Alderton",
    location: "Alderton River Crossing", type: "Bridge / Civil Works",
    pm: "Farah Latif", status: "Active", completion: 68,
    start: "2025-11-03", end: "2026-10-15",
    contractValue: 4200000, approvedBudget: 3850000, actualExpenditure: 2611000,
    budgetSplit: [
      { name: "Materials", value: 1180000 }, { name: "Labor", value: 690000 },
      { name: "Contractors", value: 480000 }, { name: "Equipment", value: 195000 },
      { name: "Transport", value: 41000 }, { name: "Other", value: 25000 },
    ],
    trend: [
      { m: "Nov", planned: 210, actual: 190 }, { m: "Dec", planned: 480, actual: 460 },
      { m: "Jan", planned: 900, actual: 940 }, { m: "Feb", planned: 1400, actual: 1510 },
      { m: "Mar", planned: 1950, actual: 2080 }, { m: "Apr", planned: 2500, actual: 2611 },
    ],
    materials: [
      { name: "Cement", purchased: 4200, used: 3550, unit: "bags" },
      { name: "Rebar 12mm", purchased: 210, used: 158, unit: "tons" },
      { name: "Ready-mix concrete", purchased: 1800, used: 1390, unit: "m³" },
    ],
    workforce: [
      { role: "Mason crew", count: 14 }, { role: "Steel fixers", count: 9 },
      { role: "Electricians", count: 5 }, { role: "Site laborers", count: 22 },
      { role: "Supervisors", count: 3 },
    ],
    contractors: [
      { name: "Bhatti Steelworks", scope: "Reinforcement", pct: 72 },
      { name: "ClearPath Electrical", scope: "MEP", pct: 30 },
      { name: "Danyal Concrete Supply", scope: "Ready-mix", pct: 90 },
    ],
    documents: [
      { name: "Master contract", type: "Contract", date: "03 Nov 2025" },
      { name: "Bridge deck BOQ", type: "BOQ", date: "10 Nov 2025" },
      { name: "Structural drawings rev C", type: "Drawing", date: "22 Feb 2026" },
      { name: "Pier inspection report", type: "Inspection", date: "12 Aug 2026" },
    ],
  },
  {
    id: "ZIG-114", name: "Northgate Commercial Tower", client: "Northgate Holdings",
    location: "Sector 7, Northgate District", type: "Commercial Building",
    pm: "Imran Sethi", status: "Active", completion: 42,
    start: "2026-01-12", end: "2027-06-30",
    contractValue: 9600000, approvedBudget: 8900000, actualExpenditure: 3742000,
    budgetSplit: [
      { name: "Materials", value: 1620000 }, { name: "Labor", value: 980000 },
      { name: "Contractors", value: 810000 }, { name: "Equipment", value: 240000 },
      { name: "Transport", value: 62000 }, { name: "Other", value: 30000 },
    ],
    trend: [
      { m: "Jan", planned: 300, actual: 260 }, { m: "Feb", planned: 900, actual: 810 },
      { m: "Mar", planned: 1700, actual: 1590 }, { m: "Apr", planned: 2600, actual: 2540 },
      { m: "May", planned: 3500, actual: 3742 },
    ],
    materials: [
      { name: "Cement", purchased: 5600, used: 2380, unit: "bags" },
      { name: "Structural steel", purchased: 340, used: 129, unit: "tons" },
      { name: "Glass curtain panels", purchased: 620, used: 90, unit: "units" },
    ],
    workforce: [
      { role: "Steel erectors", count: 18 }, { role: "Electricians", count: 11 },
      { role: "Plumbers", count: 6 }, { role: "Site laborers", count: 34 },
      { role: "Supervisors", count: 4 },
    ],
    contractors: [
      { name: "Highline Steel Erection", scope: "Structural steel", pct: 38 },
      { name: "ClearPath Electrical", scope: "MEP", pct: 22 },
      { name: "Vantage Glazing Co.", scope: "Curtain wall", pct: 15 },
    ],
    documents: [
      { name: "Master contract", type: "Contract", date: "12 Jan 2026" },
      { name: "Tower structural BOQ", type: "BOQ", date: "20 Jan 2026" },
      { name: "Facade drawings rev A", type: "Drawing", date: "18 Mar 2026" },
    ],
  },
  {
    id: "ZIG-098", name: "Highway 7 Resurfacing", client: "State DOT",
    location: "Highway 7, Mile 12-29", type: "Roadworks",
    pm: "Farah Latif", status: "Delayed", completion: 55,
    start: "2025-08-01", end: "2026-03-01",
    contractValue: 2100000, approvedBudget: 1950000, actualExpenditure: 1614000,
    budgetSplit: [
      { name: "Materials", value: 690000 }, { name: "Labor", value: 410000 },
      { name: "Contractors", value: 340000 }, { name: "Equipment", value: 140000 },
      { name: "Transport", value: 24000 }, { name: "Other", value: 10000 },
    ],
    trend: [
      { m: "Aug", planned: 260, actual: 240 }, { m: "Sep", planned: 620, actual: 560 },
      { m: "Oct", planned: 980, actual: 870 }, { m: "Nov", planned: 1320, actual: 1140 },
      { m: "Dec", planned: 1650, actual: 1390 }, { m: "Jan", planned: 1900, actual: 1614 },
    ],
    materials: [
      { name: "Asphalt binder", purchased: 640, used: 512, unit: "drums" },
      { name: "Aggregate base", purchased: 3200, used: 2440, unit: "tons" },
      { name: "Road paint", purchased: 180, used: 96, unit: "gallons" },
    ],
    workforce: [
      { role: "Paving crew", count: 16 }, { role: "Traffic control", count: 8 },
      { role: "Equipment operators", count: 10 }, { role: "Supervisors", count: 2 },
    ],
    contractors: [
      { name: "StateLine Asphalt Co.", scope: "Paving", pct: 55 },
      { name: "SafeLane Traffic Control", scope: "Traffic management", pct: 60 },
    ],
    documents: [
      { name: "State DOT contract", type: "Contract", date: "01 Aug 2025" },
      { name: "Resurfacing BOQ", type: "BOQ", date: "08 Aug 2025" },
      { name: "Delay notice, weather", type: "Notice", date: "16 Dec 2025" },
    ],
  },
  {
    id: "ZIG-076", name: "Meadowbrook Housing Phase 2", client: "Meadowbrook Co-op",
    location: "Meadowbrook Estate", type: "Residential",
    pm: "Imran Sethi", status: "Completed", completion: 100,
    start: "2025-02-10", end: "2026-01-20",
    contractValue: 3100000, approvedBudget: 2980000, actualExpenditure: 2949000,
    budgetSplit: [
      { name: "Materials", value: 1210000 }, { name: "Labor", value: 780000 },
      { name: "Contractors", value: 620000 }, { name: "Equipment", value: 250000 },
      { name: "Transport", value: 59000 }, { name: "Other", value: 30000 },
    ],
    trend: [
      { m: "Sep", planned: 2200, actual: 2180 }, { m: "Oct", planned: 2500, actual: 2470 },
      { m: "Nov", planned: 2750, actual: 2710 }, { m: "Dec", planned: 2900, actual: 2860 },
      { m: "Jan", planned: 2980, actual: 2949 },
    ],
    materials: [
      { name: "Cement", purchased: 3900, used: 3900, unit: "bags" },
      { name: "Bricks", purchased: 210000, used: 210000, unit: "units" },
      { name: "Roofing sheets", purchased: 1800, used: 1780, unit: "units" },
    ],
    workforce: [
      { role: "Mason crew", count: 4 }, { role: "Finishing crew", count: 6 },
      { role: "Site laborers", count: 5 }, { role: "Supervisors", count: 1 },
    ],
    contractors: [
      { name: "Danyal Concrete Supply", scope: "Ready-mix", pct: 100 },
      { name: "Meadow Roofing Ltd.", scope: "Roofing", pct: 100 },
    ],
    documents: [
      { name: "Master contract", type: "Contract", date: "10 Feb 2025" },
      { name: "Handover certificate", type: "Certificate", date: "20 Jan 2026" },
      { name: "Final inspection report", type: "Inspection", date: "18 Jan 2026" },
    ],
  },
  {
    id: "ZIG-121", name: "Industrial Park Substation", client: "GridWorks Energy",
    location: "East Industrial Park", type: "Utilities",
    pm: "Farah Latif", status: "On Hold", completion: 20,
    start: "2026-03-01", end: "2027-01-15",
    contractValue: 1850000, approvedBudget: 1700000, actualExpenditure: 341000,
    budgetSplit: [
      { name: "Materials", value: 160000 }, { name: "Labor", value: 95000 },
      { name: "Contractors", value: 60000 }, { name: "Equipment", value: 20000 },
      { name: "Transport", value: 4000 }, { name: "Other", value: 2000 },
    ],
    trend: [
      { m: "Mar", planned: 90, actual: 80 }, { m: "Apr", planned: 220, actual: 190 },
      { m: "May", planned: 380, actual: 341 },
    ],
    materials: [
      { name: "Transformers", purchased: 3, used: 1, unit: "units" },
      { name: "Copper cable", purchased: 4200, used: 900, unit: "m" },
      { name: "Switchgear panels", purchased: 6, used: 0, unit: "units" },
    ],
    workforce: [
      { role: "Electricians", count: 5 }, { role: "Site laborers", count: 4 },
      { role: "Supervisors", count: 1 },
    ],
    contractors: [
      { name: "GridWorks Substation Crew", scope: "Electrical fit-out", pct: 12 },
    ],
    documents: [
      { name: "Master contract", type: "Contract", date: "01 Mar 2026" },
      { name: "Hold notice, permit delay", type: "Notice", date: "15 May 2026" },
    ],
  },
];

const STATUS_COLOR = { Active: GREEN, Delayed: RED, "On Hold": YELLOW, Completed: STEEL, Planned: "#6C7A82", Cancelled: RED };
const fmt$ = (n) => "$" + Math.round(n).toLocaleString("en-US");
const fmtK = (n) => "$" + (n / 1000).toFixed(0) + "k";

const ROLES = [
  { id: "management", label: "Management", icon: LayoutDashboard },
  { id: "pm", label: "Project manager", icon: HardHat },
  { id: "engineer", label: "Site engineer", icon: Wrench },
  { id: "finance", label: "Finance", icon: Wallet },
  { id: "procurement", label: "Procurement", icon: ShoppingCart },
  { id: "inventory", label: "Inventory", icon: Boxes },
  { id: "hr", label: "HR", icon: Users2 },
];

const ROLE_SCOPE = {
  management: "Company-wide, all projects",
  pm: "Assigned projects only",
  engineer: "Assigned projects, site data",
  finance: "Financial data, all projects",
  procurement: "Purchasing and suppliers",
  inventory: "Stock and warehouse",
  hr: "Workforce records",
};

function TitleBlock({ role, project }) {
  const today = "19 Aug 2026";
  const cell = (label, value, w) => (
    <div style={{ padding: "6px 12px", borderLeft: `1px solid ${NAVY_DEEP}`, minWidth: w, flex: w ? "none" : 1 }}>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, letterSpacing: 1, color: "#8FAAB8", textTransform: "uppercase" }}>{label}</div>
      <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 13, color: "#F2EFE7", fontWeight: 500, marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{value}</div>
    </div>
  );
  return (
    <div style={{ background: NAVY, display: "flex", alignItems: "stretch", borderBottom: `3px solid ${ORANGE}`, overflowX: "auto" }}>
      <div style={{ padding: "6px 16px", display: "flex", flexDirection: "column", justifyContent: "center", borderRight: `1px solid ${NAVY_DEEP}` }}>
        <div style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 700, fontSize: 15, color: "#fff", letterSpacing: 0.5 }}>ZENITH</div>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 8.5, color: ORANGE, letterSpacing: 1.5 }}>SITE OPS PLATFORM</div>
      </div>
      {cell("Sheet", project ? project.name : "Company overview")}
      {cell("Dwg no", project ? project.id : "ALL-PROJ", 110)}
      {cell("View as", ROLES.find(r => r.id === role)?.label, 130)}
      {cell("Scope", ROLE_SCOPE[role], 190)}
      {cell("Date", today, 100)}
      {cell("Rev", "B", 60)}
    </div>
  );
}

function Sidebar({ role, setRole, projectId, setProjectId }) {
  return (
    <div style={{ width: 224, background: NAVY_DEEP, minHeight: "100vh", flexShrink: 0, display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "22px 18px 14px" }}>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, letterSpacing: 2, color: "#5C7787", textTransform: "uppercase", marginBottom: 4 }}>Log in as</div>
        <div style={{ fontFamily: "'Oswald', sans-serif", color: "#F2EFE7", fontSize: 13 }}>Choose a role to preview its dashboard</div>
      </div>
      <div style={{ padding: "4px 10px", display: "flex", flexDirection: "column", gap: 2 }}>
        {ROLES.map(r => {
          const Icon = r.icon;
          const active = r.id === role;
          return (
            <button key={r.id} onClick={() => setRole(r.id)} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "9px 12px",
              background: active ? ORANGE : "transparent", border: "none",
              borderRadius: 3, cursor: "pointer", textAlign: "left",
              color: active ? "#fff" : "#B9C7CE",
              fontFamily: "'Inter', sans-serif", fontSize: 13.5, fontWeight: active ? 600 : 500,
              transition: "background 0.12s",
            }}>
              <Icon size={16} strokeWidth={2} style={{ flexShrink: 0 }} />
              {r.label}
            </button>
          );
        })}
      </div>

      <div style={{ marginTop: 26, padding: "0 18px" }}>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, letterSpacing: 2, color: "#5C7787", textTransform: "uppercase", marginBottom: 8 }}>Projects</div>
      </div>
      <div style={{ padding: "0 10px", display: "flex", flexDirection: "column", gap: 2, overflowY: "auto" }}>
        <button onClick={() => setProjectId(null)} style={{
          display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "8px 12px",
          background: projectId === null ? "#16354A" : "transparent", border: "none", borderRadius: 3, cursor: "pointer", textAlign: "left",
          color: projectId === null ? "#F2EFE7" : "#8FA3AC", fontFamily: "'Inter', sans-serif", fontSize: 12.5, fontWeight: 500,
        }}>All projects</button>
        {PROJECTS.map(p => (
          <button key={p.id} onClick={() => setProjectId(p.id)} style={{
            display: "flex", flexDirection: "column", gap: 2, padding: "8px 12px",
            background: projectId === p.id ? "#16354A" : "transparent", border: "none", borderRadius: 3, cursor: "pointer", textAlign: "left",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: STATUS_COLOR[p.status], flexShrink: 0 }} />
              <span style={{ color: projectId === p.id ? "#F2EFE7" : "#8FA3AC", fontFamily: "'Inter', sans-serif", fontSize: 12.5, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</span>
            </div>
            <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, color: "#5C7787", paddingLeft: 12 }}>{p.id}</span>
          </button>
        ))}
      </div>
      <div style={{ marginTop: "auto", padding: 16, borderTop: "1px solid #16354A" }}>
        <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 9.5, color: "#5C7787", lineHeight: 1.6 }}>
          DEMO BUILD — sample data<br />for client walkthrough only
        </div>
      </div>
    </div>
  );
}

function Card({ title, right, children, style }) {
  return (
    <div style={{ background: PAPER, border: `1px solid ${CONCRETE_DARK}`, borderRadius: 3, padding: 16, ...style }}>
      {title && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 12.5, letterSpacing: 0.5, textTransform: "uppercase", color: STEEL, fontWeight: 500 }}>{title}</div>
          {right}
        </div>
      )}
      {children}
    </div>
  );
}

function Stat({ label, value, sub, tone }) {
  const color = tone === "danger" ? RED : tone === "warn" ? YELLOW : tone === "good" ? GREEN : INK;
  return (
    <div style={{ background: PAPER, border: `1px solid ${CONCRETE_DARK}`, borderRadius: 3, padding: "14px 16px" }}>
      <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: STEEL, letterSpacing: 0.5, textTransform: "uppercase" }}>{label}</div>
      <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 26, fontWeight: 600, color, marginTop: 4 }}>{value}</div>
      {sub && <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: STEEL, marginTop: 3 }}>{sub}</div>}
    </div>
  );
}

function StatusPill({ status }) {
  const c = STATUS_COLOR[status];
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5, fontFamily: "'Inter', sans-serif",
      fontSize: 11, fontWeight: 600, color: "#fff", background: c, padding: "3px 9px", borderRadius: 2,
      textTransform: "uppercase", letterSpacing: 0.4,
    }}>{status}</span>
  );
}

function ProgressBar({ pct, color }) {
  return (
    <div style={{ height: 6, background: CONCRETE_DARK, borderRadius: 3, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${pct}%`, background: color || ORANGE }} />
    </div>
  );
}

function Locked({ what }) {
  return (
    <Card>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 2px" }}>
        <Lock size={16} color={STEEL} />
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: STEEL }}>
          {what} not available to this role. Access restrictions are enforced at the backend, not just hidden in the UI.
        </div>
      </div>
    </Card>
  );
}

// ---------- Project profile (shown whenever a single project is selected) ----------
function ProjectProfileCard({ project }) {
  const p = project;
  const remaining = p.approvedBudget - p.actualExpenditure;
  const chain = ["Budget", "Expenses", "Materials", "Workforce", "Contractors", "Equipment", "Activities", "Progress", "Documents", "Reports"];
  return (
    <Card style={{ marginBottom: 4 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 14 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ fontFamily: "'Oswald', sans-serif", fontSize: 19, fontWeight: 600, color: INK }}>{p.name}</div>
            <StatusPill status={p.status} />
          </div>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: STEEL, marginTop: 4, display: "flex", alignItems: "center", gap: 5 }}>
            <MapPin size={13} /> {p.location} &nbsp;·&nbsp; {p.type} &nbsp;·&nbsp; Client: {p.client}
          </div>
        </div>
        <div style={{ display: "flex", gap: 22 }}>
          <div>
            <div style={{ fontFamily: "IBM Plex Mono", fontSize: 10, color: STEEL, textTransform: "uppercase" }}>Project manager</div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: INK, fontWeight: 500 }}>{p.pm}</div>
          </div>
          <div>
            <div style={{ fontFamily: "IBM Plex Mono", fontSize: 10, color: STEEL, textTransform: "uppercase" }}>Timeline</div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: INK, fontWeight: 500 }}>{p.start} → {p.end}</div>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10, marginBottom: 14 }}>
        <Stat label="Completion" value={`${p.completion}%`} />
        <Stat label="Contract value" value={fmtK(p.contractValue)} />
        <Stat label="Approved budget" value={fmtK(p.approvedBudget)} />
        <Stat label="Actual expenditure" value={fmtK(p.actualExpenditure)} />
        <Stat label="Remaining budget" value={fmtK(remaining)} tone={remaining < 0 ? "danger" : "good"} />
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 4, flexWrap: "wrap", marginBottom: 4 }}>
        <span style={{ fontFamily: "IBM Plex Mono", fontSize: 9.5, color: STEEL, textTransform: "uppercase", letterSpacing: 1, marginRight: 8 }}>Data chain</span>
        {chain.map((s, i, arr) => (
          <React.Fragment key={i}>
            <span style={{ background: CONCRETE, border: `1px solid ${CONCRETE_DARK}`, borderRadius: 2, padding: "3px 8px", fontFamily: "'Inter', sans-serif", fontSize: 11, color: STEEL }}>{s}</span>
            {i < arr.length - 1 && <ChevronRight size={12} color={CONCRETE_DARK} />}
          </React.Fragment>
        ))}
      </div>
    </Card>
  );
}

// ---------- Management ----------
function ManagementView({ project }) {
  const scope = project ? [project] : PROJECTS;
  const scopeLabel = project ? project.name : `${PROJECTS.length} total`;
  const totalBudget = scope.reduce((s, p) => s + p.approvedBudget, 0);
  const totalSpent = scope.reduce((s, p) => s + p.actualExpenditure, 0);
  const active = scope.filter(p => p.status === "Active").length;
  const delayed = scope.filter(p => p.status === "Delayed").length;
  const statusData = ["Active", "Delayed", "On Hold", "Completed"].map(s => ({
    name: s, value: scope.filter(p => p.status === s).length,
  })).filter(d => d.value > 0);
  const materialCost = scope.reduce((s, p) => s + p.budgetSplit.find(b => b.name === "Materials").value, 0);
  const laborContractor = scope.reduce((s, p) => s + p.budgetSplit.find(b => b.name === "Labor").value + p.budgetSplit.find(b => b.name === "Contractors").value, 0);

  const barData = project
    ? project.budgetSplit.map(b => ({ name: b.name, budget: b.value, spent: b.value }))
    : PROJECTS.map(p => ({ name: p.id, budget: p.approvedBudget, spent: p.actualExpenditure }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
        <Stat label={project ? "Status" : "Active projects"} value={project ? project.status : active} sub={project ? undefined : scopeLabel} />
        <Stat label="Delayed" value={delayed} sub={project ? undefined : "needs attention"} tone={delayed ? "danger" : undefined} />
        <Stat label="Approved budget" value={fmtK(totalBudget)} />
        <Stat label="Total expenditure" value={fmtK(totalSpent)} sub={`${Math.round((totalSpent / totalBudget) * 100)}% utilized`} />
        <Stat label="Pending approvals" value={project ? "2" : "7"} sub={project ? undefined : "3 over 5 days old"} tone="warn" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16 }}>
        <Card title={project ? "Budget by category" : "Budget vs actual by project"}>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData} margin={{ top: 4, right: 8, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={CONCRETE_DARK} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fontFamily: "IBM Plex Mono", fill: STEEL }} axisLine={{ stroke: CONCRETE_DARK }} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: STEEL }} axisLine={false} tickLine={false} tickFormatter={v => `${v / 1000}k`} />
              <Tooltip formatter={(v) => fmt$(v)} contentStyle={{ fontFamily: "Inter", fontSize: 12, border: `1px solid ${CONCRETE_DARK}` }} />
              {project ? (
                <Bar dataKey="budget" fill={ORANGE} name="Allocated" radius={[2, 2, 0, 0]} />
              ) : (
                <>
                  <Bar dataKey="budget" fill={CONCRETE_DARK} name="Approved budget" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="spent" fill={ORANGE} name="Actual spend" radius={[2, 2, 0, 0]} />
                </>
              )}
              <Legend wrapperStyle={{ fontSize: 11, fontFamily: "Inter" }} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        {project ? (
          <Card title="Expenditure trend">
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={project.trend} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={CONCRETE_DARK} vertical={false} />
                <XAxis dataKey="m" tick={{ fontSize: 10, fill: STEEL }} axisLine={{ stroke: CONCRETE_DARK }} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: STEEL }} axisLine={false} tickLine={false} tickFormatter={v => `${v}k`} />
                <Tooltip formatter={v => `$${v}k`} contentStyle={{ fontFamily: "Inter", fontSize: 12 }} />
                <Line type="monotone" dataKey="planned" stroke={STEEL} strokeWidth={1.5} dot={false} strokeDasharray="4 3" />
                <Line type="monotone" dataKey="actual" stroke={ORANGE} strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        ) : (
          <Card title="Project status mix">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={45} outerRadius={78} paddingAngle={2}>
                  {statusData.map((d, i) => <Cell key={i} fill={STATUS_COLOR[d.name]} />)}
                </Pie>
                <Tooltip contentStyle={{ fontFamily: "Inter", fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11, fontFamily: "Inter" }} />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        )}
      </div>

      <Card title={project ? "Project record" : "All projects"} right={<span style={{ fontFamily: "IBM Plex Mono", fontSize: 11, color: STEEL }}>{scope.length} records</span>}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'Inter', sans-serif", fontSize: 12.5 }}>
          <thead>
            <tr style={{ textAlign: "left", color: STEEL, fontSize: 10.5, textTransform: "uppercase", letterSpacing: 0.4 }}>
              <th style={{ padding: "6px 8px", fontWeight: 500 }}>Project</th>
              <th style={{ padding: "6px 8px", fontWeight: 500 }}>PM</th>
              <th style={{ padding: "6px 8px", fontWeight: 500 }}>Status</th>
              <th style={{ padding: "6px 8px", fontWeight: 500 }}>Progress</th>
              <th style={{ padding: "6px 8px", fontWeight: 500, textAlign: "right" }}>Budget</th>
              <th style={{ padding: "6px 8px", fontWeight: 500, textAlign: "right" }}>Spent</th>
            </tr>
          </thead>
          <tbody>
            {scope.map(p => (
              <tr key={p.id} style={{ borderTop: `1px solid ${CONCRETE_DARK}` }}>
                <td style={{ padding: "8px" }}>
                  <div style={{ fontWeight: 600, color: INK }}>{p.name}</div>
                  <div style={{ fontFamily: "IBM Plex Mono", fontSize: 10.5, color: STEEL }}>{p.id}</div>
                </td>
                <td style={{ padding: "8px", color: STEEL }}>{p.pm}</td>
                <td style={{ padding: "8px" }}><StatusPill status={p.status} /></td>
                <td style={{ padding: "8px", width: 120 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ flex: 1 }}><ProgressBar pct={p.completion} color={STATUS_COLOR[p.status]} /></div>
                    <span style={{ fontFamily: "IBM Plex Mono", fontSize: 11, color: STEEL, width: 30 }}>{p.completion}%</span>
                  </div>
                </td>
                <td style={{ padding: "8px", textAlign: "right", fontFamily: "IBM Plex Mono" }}>{fmt$(p.approvedBudget)}</td>
                <td style={{ padding: "8px", textAlign: "right", fontFamily: "IBM Plex Mono", color: p.actualExpenditure > p.approvedBudget ? RED : INK }}>{fmt$(p.actualExpenditure)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Stat label={project ? "Material costs" : "Material costs (all projects)"} value={fmtK(materialCost)} />
        <Stat label={project ? "Labor + contractor costs" : "Labor + contractor costs (all projects)"} value={fmtK(laborContractor)} />
      </div>
    </div>
  );
}

// ---------- Project Manager ----------
function PMView({ project }) {
  const p = project || PROJECTS[0];
  const milestones = [
    { name: "Foundation & piling", done: true },
    { name: "Substructure complete", done: true },
    { name: "Superstructure — deck pour", done: p.completion > 50 },
    { name: "Utilities and finishing", done: p.completion > 85 },
    { name: "Final inspection & handover", done: p.completion >= 100 },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        <Stat label="Completion" value={`${p.completion}%`} />
        <Stat label="Budget utilization" value={`${Math.round((p.actualExpenditure / p.approvedBudget) * 100)}%`} tone={p.actualExpenditure / p.approvedBudget > 0.9 ? "warn" : undefined} />
        <Stat label="Open issues" value="4" tone="warn" />
        <Stat label="Days to deadline" value="58" sub={p.end} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 16 }}>
        <Card title="Milestones">
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {milestones.map((m, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                {m.done ? <CheckCircle2 size={16} color={GREEN} /> : <Clock size={16} color={STEEL} />}
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: m.done ? INK : STEEL, textDecoration: m.done ? "none" : "none" }}>{m.name}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Expenditure trend">
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={p.trend} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={CONCRETE_DARK} vertical={false} />
              <XAxis dataKey="m" tick={{ fontSize: 10, fill: STEEL }} axisLine={{ stroke: CONCRETE_DARK }} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: STEEL }} axisLine={false} tickLine={false} tickFormatter={v => `${v}k`} />
              <Tooltip formatter={v => `$${v}k`} contentStyle={{ fontFamily: "Inter", fontSize: 12 }} />
              <Line type="monotone" dataKey="planned" stroke={STEEL} strokeWidth={1.5} dot={false} strokeDasharray="4 3" />
              <Line type="monotone" dataKey="actual" stroke={ORANGE} strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card title="Workforce on site">
          <table style={{ width: "100%", fontFamily: "'Inter', sans-serif", fontSize: 12.5, borderCollapse: "collapse" }}>
            <tbody>
              {p.workforce.map((w, i) => (
                <tr key={i} style={{ borderTop: i ? `1px solid ${CONCRETE_DARK}` : "none" }}>
                  <td style={{ padding: "7px 4px", color: INK }}>{w.role}</td>
                  <td style={{ padding: "7px 4px", textAlign: "right", fontFamily: "IBM Plex Mono", color: STEEL }}>{w.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <Card title="Contractors on this project">
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {p.contractors.map((c, i) => (
              <div key={i}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Inter', sans-serif", fontSize: 12.5 }}>
                  <span style={{ color: INK, fontWeight: 500 }}>{c.name}</span>
                  <span style={{ color: STEEL, fontFamily: "IBM Plex Mono" }}>{c.pct}%</span>
                </div>
                <div style={{ fontSize: 11, color: STEEL, marginBottom: 4 }}>{c.scope}</div>
                <ProgressBar pct={c.pct} color={ORANGE} />
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card title="Materials, requirement vs consumption">
          <table style={{ width: "100%", fontFamily: "'Inter', sans-serif", fontSize: 12.5, borderCollapse: "collapse" }}>
            <tbody>
              {p.materials.map((m, i) => (
                <tr key={i} style={{ borderTop: i ? `1px solid ${CONCRETE_DARK}` : "none" }}>
                  <td style={{ padding: "7px 4px", color: INK }}>{m.name}</td>
                  <td style={{ padding: "7px 4px", textAlign: "right", fontFamily: "IBM Plex Mono", color: STEEL }}>{m.used.toLocaleString()} / {m.purchased.toLocaleString()} {m.unit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <Card title="Project documents">
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {p.documents.map((d, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 0", borderTop: i ? `1px solid ${CONCRETE_DARK}` : "none" }}>
                <FileText size={14} color={STEEL} style={{ flexShrink: 0 }} />
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: INK, flex: 1 }}>{d.name}</span>
                <span style={{ fontFamily: "IBM Plex Mono", fontSize: 10.5, color: STEEL }}>{d.date}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <Card title="Recent site reports">
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {[
            { date: "18 Aug", note: "Deck pour section C completed, no safety incidents.", tag: "On track" },
            { date: "17 Aug", note: "Delivery of rebar delayed 1 day by supplier.", tag: "Delay" },
            { date: "16 Aug", note: "Weather stoppage, 3 hrs lost.", tag: "Delay" },
          ].map((r, i) => (
            <div key={i} style={{ display: "flex", gap: 12, padding: "9px 0", borderTop: i ? `1px solid ${CONCRETE_DARK}` : "none", alignItems: "flex-start" }}>
              <span style={{ fontFamily: "IBM Plex Mono", fontSize: 11, color: STEEL, width: 46, flexShrink: 0 }}>{r.date}</span>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: INK, flex: 1 }}>{r.note}</span>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 10.5, color: r.tag === "Delay" ? RED : GREEN, fontWeight: 600, textTransform: "uppercase" }}>{r.tag}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ---------- Engineer ----------
function EngineerView({ project }) {
  const p = project || PROJECTS[0];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        <Stat label="Today's tasks" value="6" sub="2 completed" />
        <Stat label="Workforce present" value={p.workforce.reduce((s, w) => s + w.count, 0)} />
        <Stat label="Open site issues" value="2" tone="warn" />
        <Stat label="Material requests pending" value="1" tone="warn" />
      </div>
      <Card title={`Site activities — ${p.name}`}>
        <table style={{ width: "100%", fontFamily: "'Inter', sans-serif", fontSize: 12.5, borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", color: STEEL, fontSize: 10.5, textTransform: "uppercase" }}>
              <th style={{ padding: "5px 6px", fontWeight: 500 }}>Activity</th>
              <th style={{ padding: "5px 6px", fontWeight: 500 }}>Crew</th>
              <th style={{ padding: "5px 6px", fontWeight: 500 }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Formwork, deck section D", "Mason crew A", "In progress"],
              ["Rebar tie-off, pier 4", "Steel fixers", "Done"],
              ["Concrete curing check, pier 3", "Site supervisor", "Scheduled"],
              ["Safety barrier inspection", "Safety officer", "Done"],
            ].map((row, i) => (
              <tr key={i} style={{ borderTop: i ? `1px solid ${CONCRETE_DARK}` : "none" }}>
                <td style={{ padding: "7px 6px", color: INK }}>{row[0]}</td>
                <td style={{ padding: "7px 6px", color: STEEL }}>{row[1]}</td>
                <td style={{ padding: "7px 6px" }}>
                  <span style={{ fontSize: 11, fontWeight: 600, color: row[2] === "Done" ? GREEN : row[2] === "In progress" ? ORANGE : STEEL }}>{row[2]}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card title="Material consumption to date">
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {p.materials.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", fontFamily: "'Inter', sans-serif", fontSize: 12.5 }}>
                <span style={{ color: INK }}>{m.name} ({m.unit})</span>
                <span style={{ fontFamily: "IBM Plex Mono", color: STEEL }}>{m.used.toLocaleString()} used</span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Daily site report — submit">
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: STEEL, fontSize: 12.5, fontFamily: "'Inter', sans-serif" }}>
              <ClipboardList size={15} /> Work completed, workforce count, issues
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: STEEL, fontSize: 12.5, fontFamily: "'Inter', sans-serif" }}>
              <Camera size={15} /> Attach site photographs
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, color: STEEL, fontSize: 12.5, fontFamily: "'Inter', sans-serif" }}>
              <AlertTriangle size={15} /> Flag safety observations
            </div>
            <button style={{ marginTop: 4, background: ORANGE, color: "#fff", border: "none", borderRadius: 3, padding: "8px 0", fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 12.5, cursor: "pointer" }}>Submit today's report</button>
          </div>
        </Card>
      </div>
      <Locked what="Finance and payment records" />
    </div>
  );
}

// ---------- Finance ----------
const INVOICES = [
  { who: "Bhatti Steelworks", project: "ZIG-101", amt: 61200, days: 12 },
  { who: "Danyal Concrete Supply", project: "ZIG-101", amt: 44300, days: 4 },
  { who: "ClearPath Electrical", project: "ZIG-114", amt: 79000, days: 21 },
  { who: "Highline Steel Erection", project: "ZIG-114", amt: 52700, days: 9 },
  { who: "StateLine Asphalt Co.", project: "ZIG-098", amt: 38900, days: 17 },
  { who: "GridWorks Substation Crew", project: "ZIG-121", amt: 9600, days: 6 },
];

function FinanceView({ project }) {
  const scope = project ? [project] : PROJECTS;
  const totalBudget = scope.reduce((s, p) => s + p.approvedBudget, 0);
  const totalSpent = scope.reduce((s, p) => s + p.actualExpenditure, 0);
  const invoices = project ? INVOICES.filter(i => i.project === project.id) : INVOICES;
  const outstanding = invoices.reduce((s, i) => s + i.amt, 0);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        <Stat label="Approved budget" value={fmtK(totalBudget)} />
        <Stat label="Actual expenditure" value={fmtK(totalSpent)} />
        <Stat label="Remaining budget" value={fmtK(totalBudget - totalSpent)} tone="good" />
        <Stat label="Outstanding payments" value={fmt$(outstanding)} tone="warn" />
      </div>
      <Card title={project ? "Budget vs actual" : "Budget vs actual, by project"}>
        <table style={{ width: "100%", fontFamily: "'Inter', sans-serif", fontSize: 12.5, borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", color: STEEL, fontSize: 10.5, textTransform: "uppercase" }}>
              <th style={{ padding: "5px 6px" }}>Project</th>
              <th style={{ padding: "5px 6px", textAlign: "right" }}>Budget</th>
              <th style={{ padding: "5px 6px", textAlign: "right" }}>Actual</th>
              <th style={{ padding: "5px 6px", textAlign: "right" }}>Variance</th>
            </tr>
          </thead>
          <tbody>
            {scope.map(p => {
              const variance = p.approvedBudget - p.actualExpenditure;
              return (
                <tr key={p.id} style={{ borderTop: `1px solid ${CONCRETE_DARK}` }}>
                  <td style={{ padding: "7px 6px", color: INK, fontWeight: 500 }}>{p.name}</td>
                  <td style={{ padding: "7px 6px", textAlign: "right", fontFamily: "IBM Plex Mono" }}>{fmt$(p.approvedBudget)}</td>
                  <td style={{ padding: "7px 6px", textAlign: "right", fontFamily: "IBM Plex Mono" }}>{fmt$(p.actualExpenditure)}</td>
                  <td style={{ padding: "7px 6px", textAlign: "right", fontFamily: "IBM Plex Mono", color: variance < 0 ? RED : GREEN }}>{variance < 0 ? "-" : "+"}{fmt$(Math.abs(variance))}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card title={project ? "Pending invoices, this project" : "Pending invoices"}>
          {invoices.length === 0 && <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: STEEL, padding: "6px 0" }}>No pending invoices for this project.</div>}
          {invoices.map((r, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderTop: i ? `1px solid ${CONCRETE_DARK}` : "none" }}>
              <div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: INK, fontWeight: 500 }}>{r.who}</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: r.days > 15 ? RED : STEEL }}>{r.days} days outstanding</div>
              </div>
              <div style={{ fontFamily: "IBM Plex Mono", fontSize: 13, color: INK }}>{fmt$(r.amt)}</div>
            </div>
          ))}
        </Card>
        <Card title={project ? "Cost breakdown" : "Cost breakdown, all projects"}>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={["Materials", "Labor", "Contractors", "Equipment", "Transport", "Other"].map(cat => ({
                  name: cat, value: scope.reduce((s, p) => s + p.budgetSplit.find(b => b.name === cat).value, 0),
                }))}
                dataKey="value" nameKey="name" innerRadius={40} outerRadius={72} paddingAngle={2}
              >
                {["#DD5B2E", "#E8A93B", "#3B8F5E", "#5B6B72", "#8FAAB8", "#B23A2E"].map((c, i) => <Cell key={i} fill={c} />)}
              </Pie>
              <Tooltip formatter={v => fmt$(v)} contentStyle={{ fontFamily: "Inter", fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 10.5, fontFamily: "Inter" }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>
      <Locked what="HR employee records" />
    </div>
  );
}

// ---------- Procurement ----------
const MATERIAL_REQUESTS = [
  { item: "Rebar 12mm, 8 tons", project: "ZIG-101", by: "Site Engineer", stage: "Awaiting Finance approval" },
  { item: "Ready-mix concrete, 40m³", project: "ZIG-114", by: "Site Engineer", stage: "PO issued" },
  { item: "Asphalt binder, 12 drums", project: "ZIG-098", by: "Site Engineer", stage: "Quotation received" },
  { item: "Electrical conduit, 600m", project: "ZIG-114", by: "Site Engineer", stage: "Sent to supplier" },
  { item: "Switchgear panels, 2 units", project: "ZIG-121", by: "Site Engineer", stage: "Awaiting Finance approval" },
];

function ProcurementView({ project }) {
  const requests = project ? MATERIAL_REQUESTS.filter(r => r.project === project.id) : MATERIAL_REQUESTS;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        <Stat label="Open material requests" value={requests.length} />
        <Stat label="Purchase orders in progress" value={project ? requests.filter(r => r.stage === "PO issued").length : 5} />
        <Stat label="Awaiting quotations" value={project ? requests.filter(r => r.stage === "Quotation received").length : 3} tone="warn" />
        <Stat label="Suppliers on file" value={project ? project.contractors.length : 34} />
      </div>
      <Card title={project ? "Material requests, this project" : "Material requests"}>
        {requests.length === 0 && <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: STEEL, padding: "6px 0" }}>No open material requests for this project.</div>}
        {requests.length > 0 && (
        <table style={{ width: "100%", fontFamily: "'Inter', sans-serif", fontSize: 12.5, borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", color: STEEL, fontSize: 10.5, textTransform: "uppercase" }}>
              <th style={{ padding: "5px 6px" }}>Item</th>
              {!project && <th style={{ padding: "5px 6px" }}>Project</th>}
              <th style={{ padding: "5px 6px" }}>Requested by</th>
              <th style={{ padding: "5px 6px" }}>Stage</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((row, i) => (
              <tr key={i} style={{ borderTop: i ? `1px solid ${CONCRETE_DARK}` : "none" }}>
                <td style={{ padding: "7px 6px", color: INK, fontWeight: 500 }}>{row.item}</td>
                {!project && <td style={{ padding: "7px 6px", color: STEEL }}>{PROJECTS.find(p => p.id === row.project)?.name}</td>}
                <td style={{ padding: "7px 6px", color: STEEL }}>{row.by}</td>
                <td style={{ padding: "7px 6px", color: ORANGE, fontWeight: 600, fontSize: 11.5 }}>{row.stage}</td>
              </tr>
            ))}
          </tbody>
        </table>
        )}
      </Card>
      <Card title="Approval workflow">
        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", fontFamily: "'Inter', sans-serif", fontSize: 12 }}>
          {["Engineer request", "Project Manager", "Procurement", "Finance", "Approved", "Supplier", "Delivery"].map((s, i, arr) => (
            <React.Fragment key={i}>
              <span style={{ background: CONCRETE, border: `1px solid ${CONCRETE_DARK}`, borderRadius: 2, padding: "5px 10px", color: INK, fontWeight: 500 }}>{s}</span>
              {i < arr.length - 1 && <ChevronRight size={14} color={STEEL} />}
            </React.Fragment>
          ))}
        </div>
      </Card>
      <Locked what="Payroll and budget approval limits" />
    </div>
  );
}

// ---------- Inventory ----------
function InventoryView({ project }) {
  const stock = [
    { name: "Cement (bags)", qty: 1180, low: 500, unit: "bags" },
    { name: "Rebar 12mm (tons)", qty: 18.4, low: 10, unit: "tons" },
    { name: "Sand (m³)", qty: 240, low: 100, unit: "m³" },
    { name: "Bricks (units)", qty: 32000, low: 15000, unit: "units" },
    { name: "Diesel (liters)", qty: 890, low: 1000, unit: "liters" },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        <Stat label="SKUs tracked" value={project ? project.materials.length : 142} />
        <Stat label="Low-stock alerts" value={project ? 0 : 1} tone={project ? undefined : "danger"} />
        <Stat label="Received this week" value={project ? "2 deliveries" : "6 deliveries"} />
        <Stat label="Issued this week" value={project ? "5 transfers" : "14 transfers"} />
      </div>
      {project ? (
        <Card title="Material lifecycle, this project">
          <table style={{ width: "100%", fontFamily: "'Inter', sans-serif", fontSize: 12.5, borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", color: STEEL, fontSize: 10.5, textTransform: "uppercase" }}>
                <th style={{ padding: "5px 6px" }}>Material</th>
                <th style={{ padding: "5px 6px", textAlign: "right" }}>Purchased</th>
                <th style={{ padding: "5px 6px", textAlign: "right" }}>Used</th>
                <th style={{ padding: "5px 6px", textAlign: "right" }}>Remaining</th>
              </tr>
            </thead>
            <tbody>
              {project.materials.map((m, i) => (
                <tr key={i} style={{ borderTop: i ? `1px solid ${CONCRETE_DARK}` : "none" }}>
                  <td style={{ padding: "7px 6px", color: INK, fontWeight: 500 }}>{m.name} ({m.unit})</td>
                  <td style={{ padding: "7px 6px", textAlign: "right", fontFamily: "IBM Plex Mono" }}>{m.purchased.toLocaleString()}</td>
                  <td style={{ padding: "7px 6px", textAlign: "right", fontFamily: "IBM Plex Mono" }}>{m.used.toLocaleString()}</td>
                  <td style={{ padding: "7px 6px", textAlign: "right", fontFamily: "IBM Plex Mono", color: GREEN }}>{(m.purchased - m.used).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      ) : (
        <Card title="Current stock, warehouse A">
          <table style={{ width: "100%", fontFamily: "'Inter', sans-serif", fontSize: 12.5, borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", color: STEEL, fontSize: 10.5, textTransform: "uppercase" }}>
                <th style={{ padding: "5px 6px" }}>Material</th>
                <th style={{ padding: "5px 6px", textAlign: "right" }}>On hand</th>
                <th style={{ padding: "5px 6px" }}>Level</th>
                <th style={{ padding: "5px 6px" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {stock.map((s, i) => {
                const low = s.qty < s.low;
                const pct = Math.min(100, Math.round((s.qty / (s.low * 2.2)) * 100));
                return (
                  <tr key={i} style={{ borderTop: i ? `1px solid ${CONCRETE_DARK}` : "none" }}>
                    <td style={{ padding: "7px 6px", color: INK, fontWeight: 500 }}>{s.name}</td>
                    <td style={{ padding: "7px 6px", textAlign: "right", fontFamily: "IBM Plex Mono" }}>{s.qty.toLocaleString()}</td>
                    <td style={{ padding: "7px 6px", width: 110 }}><ProgressBar pct={pct} color={low ? RED : GREEN} /></td>
                    <td style={{ padding: "7px 6px" }}>
                      <span style={{ fontSize: 11, fontWeight: 600, color: low ? RED : GREEN }}>{low ? "Low stock" : "Adequate"}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card title="Recent stock received">
          {(project
            ? [[`${project.materials[0].name}, delivery`, project.name, "18 Aug"]]
            : [["Cement, 400 bags", "Riverside Bridge Expansion", "18 Aug"], ["Rebar, 6 tons", "Northgate Commercial Tower", "17 Aug"]]
          ).map((r, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderTop: i ? `1px solid ${CONCRETE_DARK}` : "none", fontFamily: "'Inter', sans-serif", fontSize: 12.5 }}>
              <span style={{ color: INK }}>{r[0]}</span>
              <span style={{ color: STEEL, fontSize: 11.5 }}>{r[1]} · {r[2]}</span>
            </div>
          ))}
        </Card>
        <Card title={project ? "Material cost, this project" : "Material allocation, by project"}>
          {(project ? [project] : PROJECTS.slice(0, 3)).map((p, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderTop: i ? `1px solid ${CONCRETE_DARK}` : "none", fontFamily: "'Inter', sans-serif", fontSize: 12.5 }}>
              <span style={{ color: INK }}>{p.name}</span>
              <span style={{ fontFamily: "IBM Plex Mono", color: STEEL }}>{fmtK(p.budgetSplit.find(b => b.name === "Materials").value)}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

// ---------- HR ----------
const EMPLOYEES = [
  { name: "Farah Latif", role: "Project Manager", dept: "Operations", proj: "Riverside Bridge Expansion" },
  { name: "Imran Sethi", role: "Project Manager", dept: "Operations", proj: "Northgate Commercial Tower" },
  { name: "Wafa Noor", role: "Site Engineer", dept: "Engineering", proj: "Riverside Bridge Expansion" },
  { name: "Bilal Hameed", role: "Site Supervisor", dept: "Engineering", proj: "Highway 7 Resurfacing" },
  { name: "Sana Iqbal", role: "Safety Officer", dept: "HSE", proj: "Northgate Commercial Tower" },
];

function HRView({ project }) {
  const employees = project ? EMPLOYEES.filter(e => e.proj === project.name) : EMPLOYEES;
  const totalWorkforce = project ? project.workforce.reduce((s, w) => s + w.count, 0) : 186;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        <Stat label={project ? "Workforce on this project" : "Total employees"} value={totalWorkforce} />
        <Stat label="Assigned to projects" value={project ? totalWorkforce : 164} />
        <Stat label="Departments" value={project ? project.workforce.length : 6} />
        <Stat label="Documents expiring soon" value={project ? 1 : 5} tone="warn" />
      </div>
      {project && (
        <Card title="Workforce breakdown, this project">
          <table style={{ width: "100%", fontFamily: "'Inter', sans-serif", fontSize: 12.5, borderCollapse: "collapse" }}>
            <tbody>
              {project.workforce.map((w, i) => (
                <tr key={i} style={{ borderTop: i ? `1px solid ${CONCRETE_DARK}` : "none" }}>
                  <td style={{ padding: "7px 4px", color: INK }}>{w.role}</td>
                  <td style={{ padding: "7px 4px", textAlign: "right", fontFamily: "IBM Plex Mono", color: STEEL }}>{w.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
      <Card title={project ? "Named staff on this project" : "Employee directory"}>
        {employees.length === 0 && <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: STEEL, padding: "6px 0" }}>No named staff records tagged to this project — site crews are tracked as headcounts above.</div>}
        {employees.length > 0 && (
        <table style={{ width: "100%", fontFamily: "'Inter', sans-serif", fontSize: 12.5, borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", color: STEEL, fontSize: 10.5, textTransform: "uppercase" }}>
              <th style={{ padding: "5px 6px" }}>Name</th>
              <th style={{ padding: "5px 6px" }}>Designation</th>
              <th style={{ padding: "5px 6px" }}>Department</th>
              {!project && <th style={{ padding: "5px 6px" }}>Assigned project</th>}
            </tr>
          </thead>
          <tbody>
            {employees.map((e, i) => (
              <tr key={i} style={{ borderTop: i ? `1px solid ${CONCRETE_DARK}` : "none" }}>
                <td style={{ padding: "7px 6px", color: INK, fontWeight: 500 }}>{e.name}</td>
                <td style={{ padding: "7px 6px", color: STEEL }}>{e.role}</td>
                <td style={{ padding: "7px 6px", color: STEEL }}>{e.dept}</td>
                {!project && <td style={{ padding: "7px 6px", color: STEEL }}>{e.proj}</td>}
              </tr>
            ))}
          </tbody>
        </table>
        )}
      </Card>
      <Locked what="Salary and payment details" />
    </div>
  );
}

function RoadmapNote() {
  return (
    <div style={{ display: "flex", gap: 16, marginTop: 4 }}>
      <div style={{ flex: 1, border: `1px dashed ${CONCRETE_DARK}`, borderRadius: 3, padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 }}>
        <Truck size={16} color={STEEL} />
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11.5, color: STEEL }}>Equipment dashboard — machinery, operators, maintenance. Planned for phase 2.</div>
      </div>
      <div style={{ flex: 1, border: `1px dashed ${CONCRETE_DARK}`, borderRadius: 3, padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 }}>
        <Building2 size={16} color={STEEL} />
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11.5, color: STEEL }}>Contractor dashboard — contracts, performance records. Planned for phase 2.</div>
      </div>
    </div>
  );
}

export default function App() {
  const [role, setRole] = useState("management");
  const [projectId, setProjectId] = useState(null);
  const project = useMemo(() => PROJECTS.find(p => p.id === projectId) || null, [projectId]);

  let content;
  if (role === "management") content = <ManagementView project={project} />;
  else if (role === "pm") content = <PMView project={project} />;
  else if (role === "engineer") content = <EngineerView project={project} />;
  else if (role === "finance") content = <FinanceView project={project} />;
  else if (role === "procurement") content = <ProcurementView project={project} />;
  else if (role === "inventory") content = <InventoryView project={project} />;
  else if (role === "hr") content = <HRView project={project} />;

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: CONCRETE, minHeight: "100vh", display: "flex" }}>
      <style>{FONTS}</style>
      <Sidebar role={role} setRole={setRole} projectId={projectId} setProjectId={setProjectId} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <TitleBlock role={role} project={project} />
        <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 16 }}>
          {project && <ProjectProfileCard project={project} />}
          {content}
          {role === "management" && !project && <RoadmapNote />}
        </div>
      </div>
    </div>
  );
}
