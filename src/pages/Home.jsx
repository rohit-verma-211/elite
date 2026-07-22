import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppFAB from "../components/WhatsAppFAB";
import useGoogleAuth from "../hooks/useGoogleAuth";
import { WHATSAPP_NUMBER } from "../config";

// ── TradingView Ticker ───────────────────────────────────────
function TradingViewTicker() {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || ref.current.querySelector("script")) return;
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbols: [
        { proName: "BSE:SENSEX",      title: "" },
        { proName: "VANTAGE:SP500",   title: "" },
        { proName: "BITSTAMP:BTCUSD", title: "" },
        { proName: "TVC:GOLD",        title: "" },
        { proName: "TVC:SILVER",      title: "" },
        { proName: "CFI:WTI",         title: "" },
        { proName: "IG:NASDAQ",       title: "" },
        { proName: "FX_IDC:USDINR",   title: "" },
      ],
      colorTheme: "dark",
      locale: "en",
      isTransparent: false,
      showSymbolLogo: true,
      displayMode: "adaptive",
    });
    ref.current.appendChild(script);
  }, []);
  return (
    <div className="tradingview-widget-container">
      <div ref={ref} className="tradingview-widget-container__widget" />
    </div>
  );
}

// ── Hero ─────────────────────────────────────────────────────
function Hero({ user, onSignIn }) {
  return (
    <section id="home" className="bg-white text-black py-43 mb-0">
      <div className="container mx-auto gap-5 px-4 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-5xl md:text-5xl text-blue-900 leading-snug font-bold mb-4">
            YOUR WEALTH <br />OUR EXPERTISE
          </h1>
          <p className="text-3xl text-gray-600 font-semibold leading-snug mb-8">
            Empowering traders and investers with secure <br />platforms to simplify
            your market journey and <br /> enhance your investing experience.
          </p>
          <div className="flex space-x-4">
            <button
              onClick={user
                ? () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                : onSignIn}
              className="px-6 py-3 bg-gray-200 text-blue-900 rounded-lg font-bold hover:bg-[#d3d7f2] transition"
            >
              Start Trading
            </button>
            <button
              onClick={() => document.getElementById("trading")?.scrollIntoView({ behavior: "smooth" })}
              className="px-6 py-3 border bg-gray-200 border-white rounded-lg font-bold hover:bg-[#d3d7f2] transition"
            >
              Learn More
            </button>
          </div>
        </div>
        <div className="md:w-1/2">
          <img
            src="https://elitebrokedge.live/src/images/5.png"
            alt="Hero Image"
            className="w-full h-auto rounded-lg"
            onError={e => {
              e.target.style.display = "none";
              e.target.nextSibling.style.display = "block";
            }}
          />
          <div style={{ display: "none" }} className="w-full rounded-2xl bg-gradient-to-br from-blue-50 to-[#ecedf8] p-8 flex flex-col items-center justify-center min-h-72">
            <div className="text-7xl mb-4">📈</div>
            <div className="text-blue-900 font-bold text-2xl text-center">Smart. Secure. Simple.</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Trading Platforms ────────────────────────────────────────
function TradingSection() {
  return (
    <section id="trading" className="py-16 px-4 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-5xl font-bold text-center mb-12">Investing Made Simple & Smart</h2>
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <img
              src="https://elitebrokedge.live/src/images/pic.png"
              alt="Trading Platform"
              className="rounded-lg w-full"
              onError={e => e.target.style.display = "none"}
            />
          </div>
          <div className="md:w-1/2 md:pl-12">
            <h3 className="text-3xl font-bold mb-4">For EliteTraders & Investors</h3>
            <p className="text-gray-600 text-xl mb-6">
              Our flagship trading platform offers lightning-fast execution,
              advanced charting tools, and customizable layouts for professional traders.
            </p>
            <ul className="space-y-3 text-xl mb-8">
              {[
                "Real-time market data and news",
                "Advanced order types and algorithms",
                "Customizable technical indicators",
                "Multi-screen and multi-monitor support",
              ].map(item => (
                <li key={item} className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button className="px-6 py-3 bg-gray-200 text-blue-900 rounded-lg font-bold hover:bg-[#d3d7f2] transition">
              Explore Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Investments ──────────────────────────────────────────────
const INVESTMENTS = [
  { label: "Stocks",       img: "https://elitebrokedge.live/src/images/stocks.jpeg", desc: "Buy and sell shares in companies to grow wealth.", href: "/stocks" },
  { label: "IPO",          img: "https://elitebrokedge.live/src/images/ipo.jpg",     desc: "Participate in Initial Public Offerings and invest early.", href: "#" },
  { label: "F&O",          img: "https://elitebrokedge.live/src/images/fo.png",      desc: "Trade in futures and options to manage risk or speculate.", href: "#" },
  { label: "Mutual Funds", img: "https://elitebrokedge.live/src/images/mutual.png",  desc: "Invest in diversified portfolios managed by professionals.", href: "#" },
  { label: "US Stocks",    img: "https://elitebrokedge.live/src/images/us.jpg",      desc: "Invest in top US companies from India.", href: "#" },
  { label: "Bonds",        img: "https://elitebrokedge.live/src/images/bonds.png",   desc: "Fixed income securities for stable returns.", href: "#" },
];

function InvestmentsSection() {
  return (
    <section className="py-12 bg-gray-50 px-4" id="markets">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="font-bold text-2xl sm:text-3xl md:text-4xl text-gray-900">
            PICK YOUR PREFERRED INVESTMENTS
          </h1>
          <p className="mt-2 text-gray-600">
            Discover EliteBrokedge's extensive array of investment options, from stocks and bonds to mutual funds and more.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {INVESTMENTS.map(inv => {
            const cardClass = "flex flex-col items-center bg-white p-6 rounded-2xl shadow hover:shadow-lg transition border border-transparent hover:border-blue-900";
            const cardContent = (
              <>
                <img className="h-20 w-20 object-contain" src={inv.img} alt={inv.label}
                  onError={e => { e.target.style.display="none"; e.target.nextSibling.style.display="block"; }} />
                <span className="text-4xl hidden">📊</span>
                <h3 className="text-lg font-semibold text-gray-900 mt-3">{inv.label}</h3>
                <p className="mt-2 text-sm text-gray-500 text-center">{inv.desc}</p>
              </>
            );

            // Internal routes (e.g. "/stocks") use React Router's Link for
            // client-side navigation; anything else (still "#" for now)
            // falls back to a plain anchor.
            return inv.href.startsWith("/") ? (
              <Link key={inv.label} to={inv.href} className={cardClass}>
                {cardContent}
              </Link>
            ) : (
              <a key={inv.label} href={inv.href} className={cardClass}>
                {cardContent}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── About ────────────────────────────────────────────────────
const WHY_CARDS = [
  { img: "https://elitebrokedge.live/src/images/icon1.svg", title: "Transparency & Trust", desc: "We prioritize clear and open communication in every aspect of our customers' investments and services. We believe that transparency fosters trust, which is essential for building strong and lasting relationships." },
  { img: "https://elitebrokedge.live/src/images/icon2.svg", title: "Right Investments", desc: "We help customers make informed decisions about their investments by providing expert guidance and support through every step of their financial journey with our experienced relationship managers." },
  { img: "https://elitebrokedge.live/src/images/icon3.svg", title: "Flexible Investment Approach", desc: "We recognize every investor is unique, so we offer flexible, personalized investment solutions that empower our customers to invest according to their individual goals, preferences, and risk appetite." },
  { img: "https://elitebrokedge.live/src/images/icon4.svg", title: "Technology", desc: "We use advanced technology, including algo-driven tools, to deliver a secure, efficient, and seamless investment experience, ensuring assets are protected, data remains safe, and processes stay smooth and intuitive for customers." },
];

function AboutSection() {
  return (
    <section id="about" className="max-w-7xl bg-white mx-auto px-6 py-12">
      <div className="justify-left ml-10 items-center flex">
        <p className="text-lg font-semibold text-blue-600 uppercase mb-2">OUR EDGE</p>
      </div>
      <div className="flex-row ml-10 justify-center items-center">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6">Why Elitebrokedge?</h1>
        <p className="text-gray-700 text-lg max-w-3xl mb-12">
          With over 4 years of dedicated service since 2020, EliteBrokedge has quickly established itself as a trusted
          name in the Indian financial services industry. We offer a comprehensive range of financial products and
          services—all under one roof—designed to empower our customers on their journey toward wealth creation and
          financial growth.
        </p>
      </div>
      <div className="flex flex-wrap justify-center items-center mx-4">
        {WHY_CARDS.map(card => (
          <div key={card.title} className="w-full md:w-1/2 px-4 mb-8">
            <div className="flex space-x-4">
              <div className="flex-shrink-0">
                <img src={card.img} alt={card.title} className="h-12 w-12"
                  onError={e => e.target.style.display="none"} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{card.title}</h3>
                <p className="text-gray-600 text-lg">{card.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Research ─────────────────────────────────────────────────
const RESEARCH = [
  { img: "https://elitebrokedge.live/src/images/report.png",   title: "Daily Reports",      desc: "Get comprehensive daily market analysis and actionable trading ideas." },
  { img: "https://elitebrokedge.live/src/images/analysis.png", title: "Technical Analysis", desc: "Advanced charting tools with expert technical analysis indicators." },
  { img: "https://elitebrokedge.live/src/images/calender.png", title: "Earnings Calendar",  desc: "Stay ahead with our comprehensive earnings calendar and forecasts." },
];

function ResearchSection() {
  return (
    <section id="research" className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Market Trends & Insights</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {RESEARCH.map(c => (
            <div key={c.title} className="bg-white p-6 rounded-lg shadow-md border border-transparent hover:border-blue-900 hover:shadow-lg transition">
              <div className="text-blue-900 text-4xl mb-4">
                <img className="h-20 w-20" src={c.img} alt={c.title}
                  onError={e => e.target.style.display="none"} />
              </div>
              <h3 className="text-xl font-bold mb-2">{c.title}</h3>
              <p className="text-gray-600">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Insurance ────────────────────────────────────────────────
const INSURANCE = [
  { img: "https://elitebrokedge.live/src/images/insurance (2).png", sub: "Lowest Price Guarantee", label: "Term Life\nInsurance",              badge: "Covers Covid-19",  bc: "bg-green-100 text-green-800" },
  { img: "https://elitebrokedge.live/src/images/health-insurance.png", sub: "FREE Home Visit",      label: "Health\nInsurance",                badge: "Covers Covid-19",  bc: "bg-green-100 text-green-800" },
  { img: "https://elitebrokedge.live/src/images/rising.png",           sub: "In-Built Life Cover",  label: "Investment Plans",                 badge: "Save Tax",         bc: "bg-orange-100 text-orange-800" },
  { img: "https://elitebrokedge.live/src/images/car_13561529.png",     sub: "Upto 91% Discount",    label: "Car\nInsurance",                   badge: "Instant Policy",   bc: "bg-green-100 text-green-800" },
  { img: "https://elitebrokedge.live/src/images/insurance (1).png",    sub: "Upto 85% Discount",    label: "2 Wheeler\nInsurance",             badge: "Instant Policy",   bc: "bg-green-100 text-green-800" },
  { img: "https://elitebrokedge.live/src/images/gr (3).png",           sub: "Upto 85% Discount",    label: "Terms Plans with\nReturn of Premium", badge: null,            bc: "" },
  { img: "https://elitebrokedge.live/src/images/gr (1).png",           sub: "Upto 85% Discount",    label: "Guaranteed Return\nPlans",         badge: null,               bc: "" },
  { img: "https://static.pbcdn.in/cdn/images/home/term_insurance_women-term.png", sub: "Upto 20% Cheaper", label: "Term Insurance\n(Women)", badge: null,               bc: "" },
];

function InsuranceSection() {
  return (
    <section className="prd-row p-4 sm:p-12 bg-gray-50 w-full mx-auto">
      <div className="flex justify-center mb-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">Best Insurance</h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {INSURANCE.map(c => (
          <div key={c.label} className="bg-white border border-transparent hover:border-blue-900 rounded-lg shadow-lg cursor-pointer hover:shadow-xl transition-shadow duration-300">
            <div className="block p-4">
              <div className="flex flex-col items-center space-y-3">
                <img className="h-10 w-10 object-contain" src={c.img} alt={c.label}
                  onError={e => { e.target.style.display="none"; }} />
                <span className="text-sm font-semibold text-blue-600 mt-2">{c.sub}</span>
                <p className="text-center font-semibold text-gray-800 text-lg leading-snug whitespace-pre-line">{c.label}</p>
              </div>
              {c.badge && (
                <div className="mt-2 text-center">
                  <p className={`${c.bc} text-xs rounded px-2 py-1 inline-block`}>{c.badge}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Contact / Get Callback ────────────────────────────────────
function ContactSection({ user }) {
  const [name,    setName]    = useState(user?.name || "");
  const [phone,   setPhone]   = useState("");
  const [status,  setStatus]  = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => { if (user?.name) setName(user.name); }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus(null);
    if (!/^\d{10}$/.test(phone)) {
      setStatus({ type: "error", msg: "Please enter a valid 10-digit mobile number." });
      return;
    }
    setLoading(true);
    const text = encodeURIComponent(
      `📩 New Lead from EliteBrokedge Website\n\n👤 Name: ${name}\n📞 Phone: ${phone}\n` +
      (user?.email ? `📧 Email: ${user.email}\n` : "") +
      `\n🌐 Source: elitebrokedge.live`
    );
    window.open(`https://wa.me/${8178546213}?text=${text}`, "_blank");
    setStatus({ type: "success", msg: "✅ Thank you! We'll call you back soon." });
    setLoading(false);
    setPhone("");
    if (!user) setName("");
  };

  return (
    <section id="contact" className="bg-white py-8">
      <div className="mx-auto px-4" style={{ maxWidth: 600 }}>
        <div className="bg-white rounded-lg p-6">
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Contact Us</h2>
          <div className="space-y-4">
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-2">Name:</label>
              <input
                type="text" value={name} onChange={e => setName(e.target.value)}
                placeholder="Enter your name" required
                className="w-full border border-gray-300 rounded-full px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
            </div>
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number:</label>
              <input
                type="tel" value={phone}
                onChange={e => setPhone(e.target.value.replace(/\D/g,"").slice(0,10))}
                placeholder="Enter your mobile number" required
                className="w-full border border-gray-300 rounded-full px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
            </div>
            <div className="w-full">
              <button
                onClick={handleSubmit}
                disabled={loading || !name || !phone}
                className="w-full bg-gray-800 text-white font-semibold py-3 px-6 rounded-full hover:bg-gray-700 transition duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Please wait..." : "GET CALL BACK"}
              </button>
            </div>
            {status && (
              <p className={`text-sm text-center ${status.type === "success" ? "text-green-600" : "text-red-600"}`}>
                {status.msg}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Home Page ────────────────────────────────────────────────
export default function Home() {
  const { user, signIn, signOut } = useGoogleAuth();

  return (
    <div className="bg-gray-100 font-sans">
      <Navbar user={user} onSignIn={signIn} onSignOut={signOut} />
      <div className="h-15" />

      <TradingViewTicker />
      <Hero user={user} onSignIn={signIn} />
      <TradingSection />
      <InvestmentsSection />
      <AboutSection />
      <ResearchSection />
      <InsuranceSection />
      <ContactSection user={user} />
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}
