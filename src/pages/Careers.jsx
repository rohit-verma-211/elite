import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppFAB from "../components/WhatsAppFAB";
import useGoogleAuth from "../hooks/useGoogleAuth";
import { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY, CLOUDINARY_CLOUD_NAME, CLOUDINARY_UPLOAD_PRESET } from "../config";

// ── Job Data ─────────────────────────────────────────────────
const JOBS = [
  // Stock Market & Finance
  { id: "equity_dealer",       label: "Equity Dealer",               dept: "Trading",    type: "Full-Time",  desc: "Execute buy/sell orders for clients across NSE & BSE. Requires NISM Series-VII." },
  { id: "equity_analyst",      label: "Equity Research Analyst",     dept: "Research",   type: "Full-Time",  desc: "Produce detailed equity research reports, financial models and stock recommendations." },
  { id: "derivatives_trader",  label: "Derivatives Trader (F&O)",    dept: "Trading",    type: "Full-Time",  desc: "Manage futures & options positions. Strong understanding of Greeks and hedging strategies." },
  { id: "portfolio_manager",   label: "Portfolio Manager",           dept: "Investment", type: "Full-Time",  desc: "Manage client portfolios, asset allocation and performance monitoring." },
  { id: "relationship_mgr",    label: "Relationship Manager",        dept: "Sales",      type: "Full-Time",  desc: "Acquire and retain HNI/retail clients. Achieve revenue targets through cross-selling." },
  { id: "mutual_fund_advisor", label: "Mutual Fund Advisor",         dept: "Investment", type: "Full-Time",  desc: "Guide clients on SIP, lump-sum investments and goal-based financial planning." },

];

const DEPT_COLORS = {
  Trading:    "bg-blue-100 text-blue-800",
  Research:   "bg-purple-100 text-purple-800",
  Investment: "bg-green-100 text-green-800",
  Sales:      "bg-yellow-100 text-yellow-800",
  Tech:       "bg-cyan-100 text-cyan-800",
  Analytics:  "bg-indigo-100 text-indigo-800",
  Marketing:  "bg-pink-100 text-pink-800",
  Operations: "bg-orange-100 text-orange-800",
  Compliance: "bg-red-100 text-red-800",
};

const QUALIFICATIONS = [
  "10th Pass","12th Pass","Pursuing Graduation",
  "B.Com","BBA","B.Tech / BE","BA","BSc",
  "MBA (Finance)","MBA (Marketing)","MBA (IT/Data)",
  "CA / CFA / CMA","M.Tech / ME","MCA","MSc",
  "NISM Certified","Other",
];

const EXPERIENCE = [
  "Fresher (0 years)","0–1 years","1–2 years",
  "2–4 years","4–6 years","6–10 years","10+ years",
];

// ── EmailJS loader ────────────────────────────────────────────
function useEmailJS() {
  useEffect(() => {
    if (window.emailjs) return;
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    s.onload = () => window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
    document.head.appendChild(s);
  }, []);
}

// ── Application Modal ────────────────────────────────────────
function ApplyModal({ job, onClose }) {
  const INIT = { name:"", email:"", phone:"", linkedin:"", portfolio:"", qualification:"", experience:"", cover:"", resumeName:"", resumeUrl:"" };
  const [form, setForm]   = useState(INIT);
  const [status, setStatus] = useState(null);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef();

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleFile = async e => {
    const f = e.target.files[0];
    if (!f) return;
    if (f.size > 5 * 1024 * 1024) { setStatus({ type:"error", msg:"Resume must be under 5 MB." }); return; }

    set("resumeName", f.name);
    set("resumeUrl", "");
    setStatus(null);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", f);
      formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/raw/upload`,
        { method: "POST", body: formData }
      );
      const data = await res.json();
      if (!data.secure_url) throw new Error(data?.error?.message || "Upload failed");
      set("resumeUrl", data.secure_url);
    } catch (err) {
      console.error(err);
      setStatus({ type:"error", msg:"Resume upload failed. Please try again." });
      set("resumeName", "");
    } finally {
      setUploading(false);
    }
  };

  const validate = () => {
    if (!form.name.trim())         return "Full name is required.";
    if (!/\S+@\S+\.\S+/.test(form.email)) return "Enter a valid email address.";
    if (!/^\d{10}$/.test(form.phone))     return "Enter a valid 10-digit phone number.";
    if (!form.qualification)       return "Please select your qualification.";
    if (!form.experience)          return "Please select your experience level.";
    if (uploading)                 return "Please wait for the resume to finish uploading.";
    if (!form.resumeUrl)           return "Please upload your resume.";
    if(!form.linkedin)              return "Please provide your LinkedIn profile link.";
    if(!form.cover)                 return "Please provide a cover letter explaining why you want to join EliteBrokedge.";
    return null;
  };

  const handleSubmit = async () => {
    const err = validate();
    if (err) { setStatus({ type:"error", msg: err }); return; }
    setStatus({ type:"sending", msg:"Sending your application…" });

    try {
      await window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        position_title:  job.label,
        position_type:   job.type,
        department:      job.dept,
        applicant_name:  form.name,
        applicant_email: form.email,
        applicant_phone: form.phone,
        linkedin:        form.linkedin  || "Not provided",
        portfolio:       form.portfolio || "Not provided",
        qualification:   form.qualification,
        experience:      form.experience,
        cover_letter:    form.cover     || "Not provided",
        resume_name:     form.resumeName|| "Not attached",
        resume_link:     form.resumeUrl || "Not attached",
        applied_on:      new Date().toLocaleString("en-IN", { timeZone:"Asia/Kolkata" }),
      });
      setStatus({ type:"success" });
    } catch (err) {
      console.error(err);
      setStatus({ type:"error", msg:"Failed to send. Please try again or email us directly at elitebrokedge@gmail.com" });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-blue-50 bg-opacity-60 p-4"
      style={{ backdropFilter:"blur(3px)" }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal header */}
        <div className="bg-blue-900 text-white px-6 py-5 rounded-t-2xl flex items-start justify-between sticky top-0 z-10">
          <div>
            <span className={`text-xs font-bold px-2 py-1 rounded-full ${job.type === "Internship" ? "bg-yellow-400 text-yellow-900" : "bg-green-400 text-green-900"}`}>
              {job.type}
            </span>
            <h2 className="text-xl font-bold mt-2">{job.label}</h2>
            <p className="text-blue-200 text-sm mt-0.5">{job.dept} · EliteBrokedge Securities · Delhi, India</p>
          </div>
          <button onClick={onClose} className="text-white hover:text-blue-200 text-3xl font-light leading-none ml-4">×</button>
        </div>

        <div className="p-6">
          {status?.type === "success" ? (
            <div className="text-center py-12">
              <div className="text-7xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Application Sent!</h3>
              <p className="text-gray-500 mb-2">Thank you for applying for <strong>{job.label}</strong>.</p>
              <p className="text-gray-500 mb-8">We'll review your application and reach out within <strong>3–5 business days</strong>.</p>
              <button onClick={onClose} className="px-8 py-3 bg-blue-900 text-white rounded-full font-bold hover:bg-blue-800 transition">
                Close
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <p className="text-xs text-gray-400 pb-3 border-b">
                Fields marked <span className="text-red-500 font-bold">*</span> are required.
              </p>

              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name <span className="text-red-500">*</span></label>
                  <input type="text" value={form.name} onChange={e => set("name", e.target.value)}
                    placeholder="Your full name"
                    className="w-full border border-gray-300 rounded-full px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address <span className="text-red-500">*</span></label>
                  <input type="email" value={form.email} onChange={e => set("email", e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-gray-300 rounded-full px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number <span className="text-red-500">*</span></label>
                  <input type="tel" value={form.phone}
                    onChange={e => set("phone", e.target.value.replace(/\D/g,"").slice(0,10))}
                    placeholder="10-digit mobile number"
                    className="w-full border border-gray-300 rounded-full px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">LinkedIn Profile</label>
                  <input type="url" value={form.linkedin} onChange={e => set("linkedin", e.target.value)}
                    placeholder="linkedin.com/in/yourname"
                    className="w-full border border-gray-300 rounded-full px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
              </div>

              {/* Portfolio */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Portfolio / GitHub / Website <span className="text-gray-400 font-normal">(optional)</span></label>
                <input type="url" value={form.portfolio} onChange={e => set("portfolio", e.target.value)}
                  placeholder="https://yourportfolio.com"
                  className="w-full border border-gray-300 rounded-full px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>

              {/* Qualification + Experience */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Highest Qualification <span className="text-red-500">*</span></label>
                  <select value={form.qualification} onChange={e => set("qualification", e.target.value)}
                    className="w-full border border-gray-300 rounded-full px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                    <option value="">Select qualification</option>
                    {QUALIFICATIONS.map(q => <option key={q}>{q}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Work Experience <span className="text-red-500">*</span></label>
                  <select value={form.experience} onChange={e => set("experience", e.target.value)}
                    className="w-full border border-gray-300 rounded-full px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                    <option value="">Select experience</option>
                    {EXPERIENCE.map(x => <option key={x}>{x}</option>)}
                  </select>
                </div>
              </div>

              {/* Resume upload */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Upload Resume <span className="text-gray-400 font-normal">(PDF / DOC, max 5 MB)</span>
                </label>
                <div
                  onClick={() => !uploading && fileRef.current?.click()}
                  className={`border-2 border-dashed border-gray-300 rounded-xl p-5 text-center transition ${
                    uploading ? "cursor-wait opacity-70" : "cursor-pointer hover:border-blue-500 hover:bg-blue-50"
                  }`}
                >
                  {uploading ? (
                    <p className="text-blue-600 font-semibold text-sm">⏳ Uploading {form.resumeName}…</p>
                  ) : form.resumeUrl ? (
                    <p className="text-blue-700 font-semibold text-sm">✅ {form.resumeName}</p>
                  ) : (
                    <>
                      <p className="text-gray-500 text-sm">Click to upload your resume <span className="text-red-500">*</span></p>
                      <p className="text-gray-400 text-xs mt-1">PDF, DOC, DOCX — up to 5 MB</p>
                    </>
                  )}
                </div>
                <input ref={fileRef} type="file" accept=".pdf,.doc,.docx" onChange={handleFile} className="hidden" disabled={uploading} />
              </div>

              {/* Cover letter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Why do you want to join EliteBrokedge? <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={form.cover} onChange={e => set("cover", e.target.value)}
                  rows={4}
                  placeholder="Tell us about yourself, your motivation, and what makes you a great fit…"
                  className="w-full border border-gray-300 rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                />
              </div>

              {/* Error / sending */}
              {(status?.type === "error" || status?.type === "sending") && (
                <p className={`text-sm text-center font-medium ${status.type === "error" ? "text-red-500" : "text-blue-600"}`}>
                  {status.msg}
                </p>
              )}

              {/* Submit */}
              <button
                onClick={handleSubmit}
                disabled={status?.type === "sending" || uploading}
                className="w-full bg-blue-900 text-white font-bold py-3.5 rounded-full hover:bg-blue-800 transition transform hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed text-sm"
              >
                {status?.type === "sending" ? "⏳ Sending Application…" : uploading ? "⏳ Uploading Resume…" : "Submit Application →"}
              </button>

              <p className="text-xs text-gray-400 text-center">
                By submitting you agree to share your details with EliteBrokedge Securities for hiring purposes only.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Careers Page ─────────────────────────────────────────────
export default function Careers() {
  useEmailJS();
  const { user, signIn, signOut } = useGoogleAuth();
  const [deptFilter, setDeptFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [selected,   setSelected]   = useState(null);

  const DEPTS = ["All","Trading","Research","Investment","Sales","Tech","Analytics","Marketing","Operations","Compliance"];
  const TYPES = ["All","Full-Time","Internship"];

  const visible = JOBS.filter(j =>
    (deptFilter === "All" || j.dept === deptFilter) &&
    (typeFilter === "All" || j.type === typeFilter)
  );

  // Prevent body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = selected ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selected]);

  return (
    <div className="bg-white font-sans min-h-screen">
      <Navbar user={user} onSignIn={signIn} onSignOut={signOut} />

      {/* Page hero banner */}
      <div className="bg-blue-900 text-white pt-28 pb-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-blue-300 text-sm font-semibold uppercase tracking-widest mb-3">Join Our Team</p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Careers at EliteBrokedge</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Be part of India's growing financial services firm. We're hiring passionate people across
            trading, technology, marketing and operations — freshers welcome!
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <div className="bg-blue-800 rounded-xl px-6 py-3 text-center">
              <div className="text-3xl font-extrabold">{JOBS.filter(j=>j.type==="Full-Time").length}+</div>
              <div className="text-blue-300 text-xs mt-1">Full-Time Roles</div>
            </div>
            <div className="bg-blue-800 rounded-xl px-6 py-3 text-center">
              <div className="text-3xl font-extrabold">{JOBS.filter(j=>j.type==="Internship").length}+</div>
              <div className="text-blue-300 text-xs mt-1">Internships</div>
            </div>
            <div className="bg-blue-800 rounded-xl px-6 py-3 text-center">
              <div className="text-3xl font-extrabold">9</div>
              <div className="text-blue-300 text-xs mt-1">Departments</div>
            </div>
            <div className="bg-blue-800 rounded-xl px-6 py-3 text-center">
              <div className="text-3xl font-extrabold">Delhi</div>
              <div className="text-blue-300 text-xs mt-1">HQ Location</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters + job listing */}
      <div className="max-w-6xl mx-auto px-4 py-12">

        {/* Type filter pills */}
        <div className="flex flex-wrap gap-2 mb-4">
          {TYPES.map(t => (
            <button key={t} onClick={() => setTypeFilter(t)}
              className={`px-5 py-2 rounded-full text-sm font-bold border-2 transition ${
                typeFilter === t
                  ? "bg-blue-900 text-white border-blue-900"
                  : "bg-white text-gray-600 border-gray-200 hover:border-blue-400"
              }`}
            >
              {t === "All" ? "All Types" : t}
            </button>
          ))}
        </div>

        {/* Dept filter pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {DEPTS.map(d => (
            <button key={d} onClick={() => setDeptFilter(d)}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition ${
                deptFilter === d
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-white text-gray-500 border-gray-200 hover:border-gray-400"
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        {/* Count */}
        <p className="text-sm text-gray-400 mb-6">
          Showing <strong className="text-gray-700">{visible.length}</strong> position{visible.length !== 1 ? "s" : ""}
        </p>

        {/* Cards grid */}
        {visible.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visible.map(job => (
              <div
                key={job.id}
                className="bg-white rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-lg transition p-5 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${DEPT_COLORS[job.dept] || "bg-gray-100 text-gray-700"}`}>
                      {job.dept}
                    </span>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      job.type === "Internship" ? "bg-yellow-100 text-yellow-800" : "bg-green-100 text-green-800"
                    }`}>
                      {job.type}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-gray-900 group-hover:text-blue-900 transition mb-1">
                    {job.label}
                  </h3>
                  <p className="text-xs text-gray-400 mb-2">EliteBrokedge Securities · Delhi, India</p>
                  <p className="text-xs text-gray-500 leading-relaxed">{job.desc}</p>
                </div>
                <button
                  onClick={() => setSelected(job)}
                  className="mt-5 w-full py-2.5 bg-[#ecedf8] text-blue-900 font-bold rounded-full text-sm hover:bg-blue-900 hover:text-white transition"
                >
                  Apply Now →
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-400">
            <div className="text-5xl mb-4">🔍</div>
            <p>No positions match your filters. Try selecting a different department or type.</p>
          </div>
        )}

        {/* Perks section */}
        <div className="mt-16 bg-blue-900 rounded-2xl p-8 md:p-12 text-white">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">Why Work With Us?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              { icon:"💰", t:"Competitive Compensation",    d:"Market-linked salaries with performance bonuses" },
              { icon:"📚", t:"NISM Certification Support",  d:"We fund your SEBI/NISM certification exams" },
              { icon:"📈", t:"Real Market Exposure",        d:"Work with live trades, real portfolios, real clients" },
              { icon:"🚀", t:"Fast Career Growth",          d:"Meritocracy-driven appraisals & fast-track promotions" },
              { icon:"🏠", t:"Flexible Work Options",       d:"Hybrid & remote-friendly culture across roles" },
              { icon:"🤝", t:"Expert Mentorship",           d:"Learn directly from SEBI-registered traders & analysts" },
            ].map(p => (
              <div key={p.t} className="flex items-start gap-4">
                <span className="text-3xl flex-shrink-0">{p.icon}</span>
                <div>
                  <div className="font-bold text-sm mb-1">{p.t}</div>
                  <div className="text-blue-200 text-xs leading-relaxed">{p.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Back to home */}
        <div className="text-center mt-10">
          <Link to="/" className="inline-block px-6 py-3 bg-gray-200 text-blue-900 rounded-full font-bold hover:bg-[#d3d7f2] transition">
            ← Back to Home
          </Link>
        </div>
      </div>

      <Footer />
      <WhatsAppFAB />

      {/* Application modal */}
      {selected && <ApplyModal job={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
