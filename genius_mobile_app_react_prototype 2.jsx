/*
Genius Mobile App - React prototype

Fix applied: Added the missing `RepairsPage` component (previously it was referenced but not defined), and slightly improved admin flow so the admin page shows login first and can view stored repair requests after login.

Usage notes:
- This is a frontend-only prototype (TypeScript + React). Replace image file names (logo.png, phone-placeholder.png, etc.) with real images in /public or your hosting.
- Repair requests are saved to localStorage under the key "repair_requests" for demo purposes.
*/

import React, { useState, useEffect } from "react";

// Sample data for phones on loan and accessories
const PHONES = [
  { id: "s-a05", brand: "Samsung", model: "A05", deposit: 135000 },
  { id: "s-a06", brand: "Samsung", model: "A06", deposit: 145000 },
  { id: "s-a16", brand: "Samsung", model: "A16", deposit: 2300000 },
  { id: "t-spark40", brand: "Techno", model: "Spark 40", deposit: 195000 },
  { id: "t-pop10c", brand: "Techno", model: "Pop 10C", deposit: 99000 },
  { id: "i-smart10", brand: "Infinix", model: "Smart 10", deposit: 110000 },
  { id: "i-hot60i", brand: "Infinix", model: "Hot 60i", deposit: 190500 },
  { id: "itel-p55", brand: "Itel", model: "P55 5G", deposit: 0 },
];

const ACCESSORIES = [
  { id: "sg", name: "Screen Guard", priceRange: "5,000 - 10,000 UGX", image: "screen-guard.png" },
  { id: "ep", name: "Ear Pods", priceRange: "20,000 UGX", image: "ear-pods.png" },
  { id: "pc", name: "Phone Case (iPhone/Samsung)", priceRange: "7,000 - 20,000 UGX", image: "phone-case.png" },
  { id: "sim-mtn", name: "SIM Card (MTN)", priceRange: "3,000 UGX", image: "sim-card.png" },
];

type Page = "home" | "repairs" | "store" | "loans" | "contact" | "admin";

export default function App(): JSX.Element {
  const [page, setPage] = useState<Page>("home");
  const [isAdmin, setIsAdmin] = useState(false);

  const handleAdminLogin = () => setIsAdmin(true);
  const handleAdminLogout = () => setIsAdmin(false);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header onNavigate={setPage} />
      <main className="max-w-5xl mx-auto p-6">
        {page === "home" && <Home onRequestRepair={() => setPage("repairs")} />}
        {page === "repairs" && <RepairsPage />}
        {page === "store" && <StorePage />}
        {page === "loans" && <LoansPage />}
        {page === "contact" && <ContactPage />}
        {page === "admin" && (!isAdmin ? <AdminLogin onLogin={handleAdminLogin} /> : <AdminDashboard onLogout={handleAdminLogout} />)}
      </main>
      <Footer />
    </div>
  );
}

function Header({ onNavigate }: { onNavigate: (p: Page) => void }) {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="logo.png" alt="Logo" className="w-10 h-10 rounded-md bg-indigo-600 object-cover" />
          <div>
            <div className="font-bold">Genius Mobile App</div>
            <div className="text-xs text-gray-500">Phone Repair & Accessories</div>
          </div>
        </div>
        <nav className="flex items-center gap-4">
          <NavButton onClick={() => onNavigate("home")} label="Home" />
          <NavButton onClick={() => onNavigate("repairs")} label="Repairs" />
          <NavButton onClick={() => onNavigate("store")} label="Store" />
          <NavButton onClick={() => onNavigate("loans")} label="Phones on Loan" />
          <NavButton onClick={() => onNavigate("contact")} label="Contact" />
          <NavButton onClick={() => onNavigate("admin")} label="Admin" />
        </nav>
      </div>
    </header>
  );
}

function NavButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button onClick={onClick} className="text-sm text-gray-700 hover:text-indigo-600">
      {label}
    </button>
  );
}

function Home({ onRequestRepair }: { onRequestRepair: () => void }) {
  return (
    <section>
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <h1 className="text-2xl font-bold">Genius Phone Repair and Mobile Accessories</h1>
        <p className="text-gray-600 mt-2">Fast, reliable phone repairs and quality accessories in Uganda.</p>
        <div className="mt-4">
          <button onClick={onRequestRepair} className="px-4 py-2 rounded bg-indigo-600 text-white">Request Repair</button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mt-6">
        <Card title="Phone Repair" desc="Submit your issue quickly." />
        <Card title="Accessories Store" desc="Browse screen guards, ear pods, and more." />
        <Card title="Phones on Loan" desc="Affordable deposits for premium phones." />
      </div>
    </section>
  );
}

function Card({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="bg-white p-4 rounded shadow-sm">
      <div className="h-28 bg-gray-100 rounded flex items-center justify-center text-gray-400">Image</div>
      <h3 className="mt-3 font-semibold">{title}</h3>
      <p className="text-sm text-gray-600">{desc}</p>
    </div>
  );
}

// --- RepairsPage component (FIX: this component was missing before) ---
function RepairsPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [model, setModel] = useState("");
  const [issue, setIssue] = useState("");
  const [savedCount, setSavedCount] = useState<number>(0);

  useEffect(() => {
    const existing = JSON.parse(localStorage.getItem("repair_requests") || "[]");
    setSavedCount(existing.length);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { name, phone, model, issue, createdAt: new Date().toISOString() };
    const existing = JSON.parse(localStorage.getItem("repair_requests") || "[]");
    existing.push(payload);
    localStorage.setItem("repair_requests", JSON.stringify(existing));
    setSavedCount(existing.length);
    alert("Repair request submitted — we'll contact you shortly.");
    setName("");
    setPhone("");
    setModel("");
    setIssue("");
  };

  return (
    <div className="bg-white rounded p-6 shadow-sm">
      <h2 className="text-xl font-bold">Request a Repair</h2>
      <p className="text-sm text-gray-500">Requests in system: {savedCount}</p>
      <form className="mt-4 space-y-3" onSubmit={submit}>
        <div>
          <label className="block text-sm text-gray-700">Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full border rounded px-3 py-2 mt-1" placeholder="Your name" required />
        </div>
        <div>
          <label className="block text-sm text-gray-700">Phone Number</label>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full border rounded px-3 py-2 mt-1" placeholder="07XXXXXXXX" required />
        </div>
        <div>
          <label className="block text-sm text-gray-700">Phone Model</label>
          <select value={model} onChange={(e) => setModel(e.target.value)} className="w-full border rounded px-3 py-2 mt-1" required>
            <option value="">Select model</option>
            {PHONES.map((p) => (
              <option key={p.id} value={`${p.brand} ${p.model}`}>{`${p.brand} ${p.model}`}</option>
            ))}
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label className="block text-sm text-gray-700">Issue Description</label>
          <textarea value={issue} onChange={(e) => setIssue(e.target.value)} className="w-full border rounded px-3 py-2 mt-1" rows={4} placeholder="What's wrong with the phone?" required />
        </div>
        <div>
          <button type="submit" className="px-4 py-2 rounded bg-indigo-600 text-white">Submit Request</button>
        </div>
      </form>
    </div>
  );
}

function StorePage() {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Accessories Store</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {ACCESSORIES.map((a) => (
          <div key={a.id} className="bg-white p-4 rounded shadow-sm">
            <img src={a.image} alt={a.name} className="h-32 w-full object-cover rounded" />
            <h3 className="mt-3 font-semibold">{a.name}</h3>
            <p className="text-sm text-gray-600">Price: {a.priceRange}</p>
            <div className="mt-3 flex gap-2">
              <button className="px-3 py-1 border rounded">Add</button>
              <button className="px-3 py-1 bg-indigo-600 text-white rounded">Buy</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LoansPage() {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Phones on Loan</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {PHONES.map((p) => (
          <div key={p.id} className="bg-white p-4 rounded shadow-sm">
            <img src="phone-placeholder.png" alt={`${p.brand} ${p.model}`} className="h-32 w-full object-cover rounded" />
            <h3 className="mt-3 font-semibold">{p.brand} {p.model}</h3>
            <p className="text-sm text-gray-600">Deposit: {p.deposit > 0 ? `${p.deposit.toLocaleString()} UGX` : "Contact for price"}</p>
            <button className="mt-3 px-3 py-1 bg-indigo-600 text-white rounded" onClick={() => alert(`Request placed for ${p.brand} ${p.model}`)}>Request Loan</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactPage() {
  const [message, setMessage] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent — we'll reply soon.");
    setMessage("");
  };
  return (
    <div className="bg-white p-6 rounded shadow-sm">
      <h2 className="text-xl font-bold">Contact Us</h2>
      <form onSubmit={submit} className="mt-4 space-y-3">
        <label className="block text-sm text-gray-700">Your Message</label>
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} className="w-full border rounded px-3 py-2 mt-1" rows={4} required />
        <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Send</button>
      </form>
      <div className="mt-6 text-sm text-gray-600">
        <p>Visit us: Genius Phone Repair and Mobile Accessories</p>
        <p>WhatsApp: +256-700720186</p>
        <p>Call: +256-756762420</p>
      </div>
    </div>
  );
}

function AdminLogin({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo credentials: admin / 1234
    if (username === "admin" && password === "1234") {
      onLogin();
      alert("Admin logged in");
    } else {
      alert("Invalid credentials");
    }
  };
  return (
    <div className="bg-white p-6 rounded shadow-sm max-w-sm mx-auto">
      <h2 className="text-xl font-bold mb-4">Admin Login</h2>
      <form onSubmit={handleLogin} className="space-y-3">
        <input className="w-full border rounded px-3 py-2" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <input type="password" className="w-full border rounded px-3 py-2" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit" className="w-full px-4 py-2 bg-indigo-600 text-white rounded">Login</button>
      </form>
    </div>
  );
}

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const [requests, setRequests] = useState<any[]>([]);

  useEffect(() => {
    const existing = JSON.parse(localStorage.getItem("repair_requests") || "[]");
    setRequests(existing.reverse());
  }, []);

  const clearAll = () => {
    if (!confirm("Clear all repair requests?")) return;
    localStorage.removeItem("repair_requests");
    setRequests([]);
  };

  return (
    <div className="bg-white p-6 rounded shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Admin Dashboard</h2>
        <div className="flex gap-2">
          <button onClick={clearAll} className="px-3 py-1 border rounded">Clear all</button>
          <button onClick={onLogout} className="px-3 py-1 bg-red-600 text-white rounded">Logout</button>
        </div>
      </div>

      {requests.length === 0 ? (
        <p className="text-sm text-gray-500">No repair requests yet.</p>
      ) : (
        <div className="space-y-3">
          {requests.map((r, i) => (
            <div key={i} className="p-3 border rounded">
              <div className="text-sm text-gray-700"><strong>{r.name}</strong> — {r.phone}</div>
              <div className="text-sm text-gray-500">Model: {r.model} • {new Date(r.createdAt).toLocaleString()}</div>
              <div className="mt-2 text-sm">Issue: {r.issue}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-8 bg-white py-4">
      <div className="max-w-5xl mx-auto px-6 text-sm text-gray-600">© {new Date().getFullYear()} Genius Phone Repair and Mobile Accessories</div>
    </footer>
  );
}
