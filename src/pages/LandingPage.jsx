import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaGraduationCap,
  FaThLarge,
  FaIdCard,
  FaCalendarAlt,
  FaUserCheck,
  FaChartBar,
  FaShieldAlt,
  FaSearch,
  FaArrowRight,
  FaCheckCircle,
  FaUserShield,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaChevronDown,
  FaDownload,
  FaStar,
  FaExternalLinkAlt
} from "react-icons/fa";

function LandingPage() {
  const navigate = useNavigate();

  // State for Interactive Seating Simulator
  const [seatingPattern, setSeatingPattern] = useState("zigzag"); // zigzag, standard, matrix
  const [selectedSeat, setSelectedSeat] = useState(null);

  // State for Hall Ticket Quick Check Demo
  const [searchRollNo, setSearchRollNo] = useState("2024CS101");
  const [searchedTicket, setSearchedTicket] = useState({
    rollNo: "2024CS101",
    name: "Alex Morgan",
    branch: "Computer Science & Engineering",
    semester: "6th Semester",
    hallNo: "Block-B (Hall 204)",
    benchNo: "Row 3 - Desk B2",
    subject: "Data Structures & Algorithms (CS302)",
    examDate: "2026-08-10 | 10:00 AM - 01:00 PM"
  });

  // State for FAQ Accordion
  const [activeFaq, setActiveFaq] = useState(0);

  // Mock Students for Seating Grid Demo
  const generateGrid = () => {
    const seats = [];
    const total = 20;
    for (let i = 1; i <= total; i++) {
      let dept = i % 2 === 0 ? "ECE" : "CSE";
      if (seatingPattern === "standard") dept = "CSE";
      if (seatingPattern === "matrix") dept = i % 3 === 0 ? "EEE" : i % 2 === 0 ? "ECE" : "CSE";

      seats.push({
        id: i,
        seatNo: `B-${i}`,
        rollNo: `2024${dept}${100 + i}`,
        dept: dept,
        status: i === 7 ? "Selected" : "Occupied"
      });
    }
    return seats;
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const clean = searchRollNo.toUpperCase().trim();
    if (!clean) return;

    if (clean.includes("EC")) {
      setSearchedTicket({
        rollNo: clean,
        name: "Sophia Roberts",
        branch: "Electronics & Communication",
        semester: "4th Semester",
        hallNo: "Block-A (Hall 102)",
        benchNo: "Row 1 - Desk A4",
        subject: "Analog Circuits (EC201)",
        examDate: "2026-08-11 | 02:00 PM - 05:00 PM"
      });
    } else if (clean.includes("ME") || clean.includes("MECH")) {
      setSearchedTicket({
        rollNo: clean,
        name: "Ethan Wright",
        branch: "Mechanical Engineering",
        semester: "6th Semester",
        hallNo: "Block-C (Hall 305)",
        benchNo: "Row 4 - Desk C1",
        subject: "Thermodynamics (ME304)",
        examDate: "2026-08-12 | 10:00 AM - 01:00 PM"
      });
    } else {
      setSearchedTicket({
        rollNo: clean || "2024CS101",
        name: "Alex Morgan",
        branch: "Computer Science & Engineering",
        semester: "6th Semester",
        hallNo: "Block-B (Hall 204)",
        benchNo: "Row 3 - Desk B2",
        subject: "Data Structures & Algorithms (CS302)",
        examDate: "2026-08-10 | 10:00 AM - 01:00 PM"
      });
    }
  };

  const faqs = [
    {
      q: "How does the AI Collision-Free seating algorithm work?",
      a: "Our seating engine analyzes student branches, subject codes, and room desk capacities. It automatically interleaves students from different departments (e.g., CSE and ECE) in alternating desks to eliminate malpractice risk completely."
    },
    {
      q: "Can students view and download hall tickets directly?",
      a: "Yes! Students can enter their registration ID on the student portal or hall ticket search page to view their assigned hall number, desk number, exam timetable, and download an official PDF hall ticket instantly."
    },
    {
      q: "Is it customizable for different room bench configurations?",
      a: "Absolutely. Administrators can create and configure custom rooms with variable row-by-column bench layouts (e.g., 2-seater desks, single desks, or 3-seater rows) with custom seat limits."
    },
    {
      q: "Does the system support live invigilator attendance logging?",
      a: "Yes! Faculty invigilators have access to real-time attendance management screens to mark present/absent students directly from their tablets or mobile devices during exam hours."
    }
  ];

  return (
    <div className="min-h-screen bg-[#0b0f19] text-gray-100 font-sans selection:bg-blue-600 selection:text-white relative overflow-hidden">
      {/* Background Radial Lights */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-[40%] right-10 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      {/* STICKY GLASS NAVBAR */}
      <header className="sticky top-0 z-50 glass-nav transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/")}>
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <FaGraduationCap className="text-2xl text-white" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-white flex items-center gap-1.5">
                SMART <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">EXAM</span>
              </span>
              <span className="text-[10px] tracking-widest uppercase font-semibold text-blue-400 block -mt-1">
                Seating Allocation System
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#features" className="hover:text-blue-400 transition-colors">Features</a>
            <a href="#simulator" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block"></span>
              Live Simulator
            </a>
            <a href="#hallticket" className="hover:text-blue-400 transition-colors">Hall Ticket Check</a>
            <a href="#portals" className="hover:text-blue-400 transition-colors">Portals</a>
            <a href="#faq" className="hover:text-blue-400 transition-colors">FAQ</a>
          </nav>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/login")}
              className="px-4 py-2 text-sm font-semibold text-gray-300 hover:text-white transition-colors hidden sm:block"
            >
              Student Portal
            </button>
            <button
              onClick={() => navigate("/login")}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 transition-all flex items-center gap-2"
            >
              <span>Login Portal</span>
              <FaArrowRight className="text-xs" />
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-12 pb-24 lg:pt-20 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          {/* Floating Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs sm:text-sm font-semibold mb-8 animate-float shadow-inner">
            <span className="flex h-2 w-2 rounded-full bg-blue-400"></span>
            <span>Intelligent Automated Exam Seating & Operations Platform</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.15] mb-6">
            Eliminate Exam Chaos with <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              Smart Automated Seating
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-gray-300 font-normal leading-relaxed max-w-3xl mx-auto mb-10">
            Generate collision-free hall seating arrangements in seconds. Interleave student departments automatically, issue instant digital hall tickets, manage room capacities, and track exam attendance effortlessly.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button
              onClick={() => navigate("/login")}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold text-base shadow-xl shadow-blue-600/30 hover:shadow-blue-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
            >
              <FaUserShield className="text-lg" />
              <span>Access Admin & Student Portal</span>
              <FaArrowRight />
            </button>
            <a
              href="#simulator"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl glass-card hover:bg-white/10 text-gray-200 font-semibold text-base transition-all border border-gray-700/80 hover:border-gray-500 flex items-center justify-center gap-2"
            >
              <FaThLarge className="text-blue-400" />
              <span>Try Live Seating Simulator</span>
            </a>
          </div>

          {/* Trust Highlights Pills */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="glass-card p-4 rounded-2xl text-center border border-white/5">
              <div className="text-2xl font-extrabold text-blue-400 mb-1">0%</div>
              <div className="text-xs text-gray-400 font-medium">Seat Collisions</div>
            </div>
            <div className="glass-card p-4 rounded-2xl text-center border border-white/5">
              <div className="text-2xl font-extrabold text-emerald-400 mb-1">&lt; 15s</div>
              <div className="text-xs text-gray-400 font-medium">Auto-Allocation Speed</div>
            </div>
            <div className="glass-card p-4 rounded-2xl text-center border border-white/5">
              <div className="text-2xl font-extrabold text-indigo-400 mb-1">100%</div>
              <div className="text-xs text-gray-400 font-medium">Paperless Hall Tickets</div>
            </div>
            <div className="glass-card p-4 rounded-2xl text-center border border-white/5">
              <div className="text-2xl font-extrabold text-purple-400 mb-1">100k+</div>
              <div className="text-xs text-gray-400 font-medium">Seats Allocated</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTERACTIVE LIVE SEATING SIMULATOR */}
      <section id="simulator" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
        <div className="glass-card p-6 sm:p-10 rounded-3xl border border-blue-500/20 shadow-2xl relative overflow-hidden">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-gray-800 pb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400 mb-2">
                <FaThLarge /> Live Demonstration
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Interactive Seating Layout Engine
              </h2>
              <p className="text-sm text-gray-400 mt-1">
                Test how our algorithm prevents cheating by interleaving departments dynamically.
              </p>
            </div>

            {/* Pattern Controls */}
            <div className="flex flex-wrap items-center gap-2 bg-gray-900/80 p-1.5 rounded-2xl border border-gray-800">
              <button
                onClick={() => setSeatingPattern("zigzag")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  seatingPattern === "zigzag"
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Zig-Zag Interleaved (Recommended)
              </button>
              <button
                onClick={() => setSeatingPattern("matrix")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  seatingPattern === "matrix"
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Multi-Dept Tri-Interleave
              </button>
              <button
                onClick={() => setSeatingPattern("standard")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  seatingPattern === "standard"
                    ? "bg-gray-700 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Single Branch Layout
              </button>
            </div>
          </div>

          {/* Simulator Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Seating Room Preview (2 Cols) */}
            <div className="lg:col-span-2 bg-gray-950/60 p-6 rounded-2xl border border-gray-800">
              {/* Podium / Blackboard Representation */}
              <div className="w-full bg-gradient-to-r from-blue-900/40 via-indigo-900/40 to-blue-900/40 border border-blue-500/30 rounded-xl py-2.5 text-center text-xs font-semibold text-blue-300 uppercase tracking-widest mb-6 flex items-center justify-center gap-2">
                <FaChalkboardTeacher className="text-sm" /> Invigilator Desk / Front Board (Hall 101)
              </div>

              {/* Grid Seats */}
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {generateGrid().map((seat) => (
                  <div
                    key={seat.id}
                    onClick={() => setSelectedSeat(seat)}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition-all hover:scale-105 ${
                      selectedSeat?.id === seat.id
                        ? "border-amber-400 bg-amber-500/20 shadow-lg shadow-amber-500/20"
                        : seat.dept === "CSE"
                        ? "border-blue-500/40 bg-blue-600/15 text-blue-200 hover:bg-blue-600/25"
                        : seat.dept === "ECE"
                        ? "border-emerald-500/40 bg-emerald-600/15 text-emerald-200 hover:bg-emerald-600/25"
                        : "border-purple-500/40 bg-purple-600/15 text-purple-200 hover:bg-purple-600/25"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold opacity-75 mb-1">
                      <span>{seat.seatNo}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[9px] ${
                          seat.dept === "CSE"
                            ? "bg-blue-500/30 text-blue-300"
                            : seat.dept === "ECE"
                            ? "bg-emerald-500/30 text-emerald-300"
                            : "bg-purple-500/30 text-purple-300"
                        }`}
                      >
                        {seat.dept}
                      </span>
                    </div>
                    <div className="text-xs font-extrabold text-white truncate">
                      {seat.rollNo}
                    </div>
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div className="flex flex-wrap items-center justify-between text-xs text-gray-400 mt-6 pt-4 border-t border-gray-800/80 gap-3">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-blue-500/40 border border-blue-400"></span>
                    CSE Branch
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-emerald-500/40 border border-emerald-400"></span>
                    ECE Branch
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-purple-500/40 border border-purple-400"></span>
                    EEE Branch
                  </span>
                </div>
                <div className="text-emerald-400 font-semibold flex items-center gap-1">
                  <FaCheckCircle /> Zero Adjacent Subject Overlaps
                </div>
              </div>
            </div>

            {/* Sidebar Details Panel */}
            <div className="bg-gray-900/90 p-6 rounded-2xl border border-gray-800 flex flex-col justify-between h-full">
              <div>
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <FaShieldAlt className="text-blue-400" /> Allocation Analytics
                </h3>

                <div className="space-y-4">
                  <div className="bg-gray-950 p-4 rounded-xl border border-gray-800">
                    <div className="text-xs text-gray-400 font-medium">Selected Desk Info</div>
                    {selectedSeat ? (
                      <div className="mt-2 text-sm space-y-1">
                        <div className="text-white font-bold">Desk Number: <span className="text-blue-400">{selectedSeat.seatNo}</span></div>
                        <div className="text-gray-300">Roll No: {selectedSeat.rollNo}</div>
                        <div className="text-gray-300">Dept: {selectedSeat.dept}</div>
                        <div className="text-xs text-emerald-400 font-medium mt-1">✓ Verified Distance Spacing</div>
                      </div>
                    ) : (
                      <div className="text-xs text-gray-500 italic mt-1">
                        Click on any seat desk in the room layout to inspect details.
                      </div>
                    )}
                  </div>

                  <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-gray-400">Room Capacity</span>
                      <span className="text-white font-bold">20 / 20 Desks</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full w-full"></div>
                    </div>

                    <div className="flex justify-between items-center text-xs">
                      <span className="text-gray-400">Malpractice Risk Score</span>
                      <span className="text-emerald-400 font-bold">0.0 (Safe)</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2">
                      <div className="bg-emerald-500 h-2 rounded-full w-[5%]"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-800">
                <button
                  onClick={() => navigate("/login")}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                >
                  <span>Generate Allocation in Admin Panel</span>
                  <FaExternalLinkAlt className="text-[10px]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: QUICK HALL TICKET CHECK WIDGET */}
      <section id="hallticket" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-400 mb-3">
              <FaIdCard /> Student Self-Service Portal
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-4">
              Instant Hall Ticket & Seat Lookup
            </h2>
            <p className="text-gray-300 text-base leading-relaxed mb-6">
              Students can immediately verify their allocated examination block, hall number, desk position, and exam schedule using their registration number.
            </p>

            <form onSubmit={handleSearch} className="mb-6">
              <div className="flex items-center gap-2 bg-gray-900 border border-gray-700 focus-within:border-blue-500 rounded-2xl p-2 shadow-xl">
                <FaSearch className="text-gray-400 ml-3 text-lg" />
                <input
                  type="text"
                  value={searchRollNo}
                  onChange={(e) => setSearchRollNo(e.target.value)}
                  placeholder="Enter Reg/Roll No (e.g. 2024CS101)"
                  className="w-full bg-transparent text-white font-semibold placeholder:text-gray-300 placeholder:font-bold placeholder:opacity-100 outline-none text-sm px-2"
                />
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-all whitespace-nowrap"
                >
                  Search Seat
                </button>
              </div>
            </form>

            <div className="flex items-center gap-2 text-xs text-gray-400">
              <span>Try sample IDs:</span>
              <button
                onClick={() => { setSearchRollNo("2024CS101"); handleSearch({ preventDefault: () => {} }); }}
                className="px-2.5 py-1 rounded-lg bg-gray-800 hover:bg-gray-700 text-blue-400 font-mono"
              >
                2024CS101
              </button>
              <button
                onClick={() => { setSearchRollNo("2024EC204"); handleSearch({ preventDefault: () => {} }); }}
                className="px-2.5 py-1 rounded-lg bg-gray-800 hover:bg-gray-700 text-emerald-400 font-mono"
              >
                2024EC204
              </button>
              <button
                onClick={() => { setSearchRollNo("2024ME305"); handleSearch({ preventDefault: () => {} }); }}
                className="px-2.5 py-1 rounded-lg bg-gray-800 hover:bg-gray-700 text-purple-400 font-mono"
              >
                2024ME305
              </button>
            </div>
          </div>

          {/* Hall Ticket Card Preview */}
          <div className="lg:col-span-7">
            <div className="glass-card p-6 sm:p-8 rounded-3xl border border-indigo-500/30 shadow-2xl relative">
              {/* Card Header Badge */}
              <div className="flex items-center justify-between border-b border-gray-800 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 font-bold">
                    SE
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-gray-400 font-bold">Official Examination Admit Card</div>
                    <div className="text-white font-bold text-base">State Engineering University</div>
                  </div>
                </div>
                <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-1">
                  <FaCheckCircle className="text-xs" /> Verified Seat
                </div>
              </div>

              {/* Card Details Body */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <div className="text-xs text-gray-400">Student Name</div>
                  <div className="text-lg font-bold text-white">{searchedTicket.name}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-400">Register / Roll Number</div>
                  <div className="text-lg font-mono font-bold text-blue-400">{searchedTicket.rollNo}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-400">Department & Semester</div>
                  <div className="text-sm font-semibold text-gray-200">{searchedTicket.branch} ({searchedTicket.semester})</div>
                </div>
                <div>
                  <div className="text-xs text-gray-400">Subject Paper</div>
                  <div className="text-sm font-semibold text-gray-200">{searchedTicket.subject}</div>
                </div>
              </div>

              {/* Highlighted Allocation Box */}
              <div className="bg-gradient-to-r from-blue-950/80 via-indigo-950/80 to-purple-950/80 p-4 rounded-2xl border border-blue-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-blue-300 font-semibold">Allocated Exam Center & Desk</div>
                  <div className="text-base font-extrabold text-white mt-0.5">
                    {searchedTicket.hallNo} &bull; <span className="text-amber-400">{searchedTicket.benchNo}</span>
                  </div>
                  <div className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                    <FaCalendarAlt className="text-xs text-blue-400" /> {searchedTicket.examDate}
                  </div>
                </div>

                <button
                  onClick={() => navigate("/login")}
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-2 whitespace-nowrap transition-all shadow-md shadow-blue-600/30"
                >
                  <FaDownload /> Download Ticket
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: CORE SYSTEM FEATURES GRID */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400 mb-2">
            <FaStar /> Core Capabilities
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Designed for Modern Examination Operations
          </h2>
          <p className="text-gray-400 text-base mt-4">
            Everything your institution needs to handle room allocation, hall tickets, attendance, and exam marks effortlessly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="glass-card p-8 rounded-3xl glass-card-hover relative group">
            <div className="w-14 h-14 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 text-2xl mb-6 group-hover:scale-110 transition-transform">
              <FaShieldAlt />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">AI Collision-Free Allocation</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Automatic branch interleaving algorithm prevents adjacent desk subjects from matching, mitigating cheating risks completely.
            </p>
          </div>

          {/* Card 2 */}
          <div className="glass-card p-8 rounded-3xl glass-card-hover relative group">
            <div className="w-14 h-14 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 text-2xl mb-6 group-hover:scale-110 transition-transform">
              <FaIdCard />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Digital Hall Ticket PDF</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Instant one-click admit card generation featuring verified QR verification codes, seat desk location, and time table schedules.
            </p>
          </div>

          {/* Card 3 */}
          <div className="glass-card p-8 rounded-3xl glass-card-hover relative group">
            <div className="w-14 h-14 rounded-2xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400 text-2xl mb-6 group-hover:scale-110 transition-transform">
              <FaThLarge />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Dynamic Room Capacity Planner</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Flexibly define examination blocks, custom room grid layouts, bench capacity, and invigilator assignment rules.
            </p>
          </div>

          {/* Card 4 */}
          <div className="glass-card p-8 rounded-3xl glass-card-hover relative group">
            <div className="w-14 h-14 rounded-2xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-2xl mb-6 group-hover:scale-110 transition-transform">
              <FaUserCheck />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Live Attendance Tracking</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Mobile-responsive dashboard for invigilators to record present/absent student entries digitally during examination hours.
            </p>
          </div>

          {/* Card 5 */}
          <div className="glass-card p-8 rounded-3xl glass-card-hover relative group">
            <div className="w-14 h-14 rounded-2xl bg-amber-600/20 border border-amber-500/30 flex items-center justify-center text-amber-400 text-2xl mb-6 group-hover:scale-110 transition-transform">
              <FaCalendarAlt />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Auto Exam Timetable Builder</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Generate conflict-free exam date schedules for multiple semesters, departments, and course codes simultaneously.
            </p>
          </div>

          {/* Card 6 */}
          <div className="glass-card p-8 rounded-3xl glass-card-hover relative group">
            <div className="w-14 h-14 rounded-2xl bg-rose-600/20 border border-rose-500/30 flex items-center justify-center text-rose-400 text-2xl mb-6 group-hover:scale-110 transition-transform">
              <FaChartBar />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Marks & Result Portal</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Upload course marks, publish grade sheets securely, and provide instant performance lookup links for registered students.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: ROLE-BASED ACCESS PORTALS */}
      <section id="portals" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Tailored Experiences for Every Role
          </h2>
          <p className="text-gray-400 text-sm mt-2">
            Seamlessly structured for students, invigilators, and exam controllers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Student Hub */}
          <div className="glass-card p-8 rounded-3xl border border-blue-500/30 flex flex-col justify-between hover:border-blue-500 transition-all">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-600/20 flex items-center justify-center text-blue-400 text-xl mb-6">
                <FaUserGraduate />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Student Portal</h3>
              <p className="text-gray-400 text-sm mb-6">
                Check exam seating, download admit card PDFs, view time tables, and retrieve semester result sheets.
              </p>
              <ul className="space-y-2.5 text-xs text-gray-300 mb-8">
                <li className="flex items-center gap-2"><FaCheckCircle className="text-blue-400" /> Instant Seat & Hall Lookup</li>
                <li className="flex items-center gap-2"><FaCheckCircle className="text-blue-400" /> Download PDF Hall Tickets</li>
                <li className="flex items-center gap-2"><FaCheckCircle className="text-blue-400" /> View Marks & Grade Sheets</li>
              </ul>
            </div>
            <button
              onClick={() => navigate("/login")}
              className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-all"
            >
              Enter Student Portal
            </button>
          </div>

          {/* Invigilator / Faculty Hub */}
          <div className="glass-card p-8 rounded-3xl border border-indigo-500/30 flex flex-col justify-between hover:border-indigo-500 transition-all">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 flex items-center justify-center text-indigo-400 text-xl mb-6">
                <FaChalkboardTeacher />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Faculty & Invigilator</h3>
              <p className="text-gray-400 text-sm mb-6">
                Access assigned exam hall lists, manage student attendance logs, and submit seating incident reports.
              </p>
              <ul className="space-y-2.5 text-xs text-gray-300 mb-8">
                <li className="flex items-center gap-2"><FaCheckCircle className="text-indigo-400" /> View Duty Schedules</li>
                <li className="flex items-center gap-2"><FaCheckCircle className="text-indigo-400" /> Real-Time Room Attendance</li>
                <li className="flex items-center gap-2"><FaCheckCircle className="text-indigo-400" /> Submit Seat Verification Logs</li>
              </ul>
            </div>
            <button
              onClick={() => navigate("/login")}
              className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-all"
            >
              Invigilator Login
            </button>
          </div>

          {/* Admin Controller Hub */}
          <div className="glass-card p-8 rounded-3xl border border-purple-500/30 flex flex-col justify-between hover:border-purple-500 transition-all">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-purple-600/20 flex items-center justify-center text-purple-400 text-xl mb-6">
                <FaUserShield />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Admin Controller</h3>
              <p className="text-gray-400 text-sm mb-6">
                Complete control over room definitions, auto seating generation, hall ticket issuance, and result uploads.
              </p>
              <ul className="space-y-2.5 text-xs text-gray-300 mb-8">
                <li className="flex items-center gap-2"><FaCheckCircle className="text-purple-400" /> Auto Seating Generator Engine</li>
                <li className="flex items-center gap-2"><FaCheckCircle className="text-purple-400" /> Room & Desk Capacity Config</li>
                <li className="flex items-center gap-2"><FaCheckCircle className="text-purple-400" /> Manage Results & Links</li>
              </ul>
            </div>
            <button
              onClick={() => navigate("/login")}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm transition-all shadow-lg shadow-purple-600/30"
            >
              Admin Dashboard Login
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 6: FAQ ACCORDION */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-400 text-sm mt-2">
            Got questions? We have answers.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl border border-gray-800 overflow-hidden transition-all"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full p-6 text-left font-bold text-white flex items-center justify-between gap-4 text-base"
              >
                <span>{faq.q}</span>
                <FaChevronDown
                  className={`text-blue-400 transition-transform ${
                    activeFaq === idx ? "rotate-180" : ""
                  }`}
                />
              </button>
              {activeFaq === idx && (
                <div className="px-6 pb-6 text-sm text-gray-300 leading-relaxed border-t border-gray-800/80 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-800 bg-gray-950/80 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
              <FaGraduationCap className="text-lg" />
            </div>
            <div>
              <div className="text-white font-extrabold text-sm tracking-tight">SMART EXAM</div>
              <div className="text-[10px] text-gray-500">Automated Seating Allocation System</div>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#simulator" className="hover:text-white transition-colors">Simulator</a>
            <a href="#hallticket" className="hover:text-white transition-colors">Hall Ticket</a>
            <button onClick={() => navigate("/login")} className="hover:text-white transition-colors">Login</button>
            <button onClick={() => navigate("/register")} className="hover:text-white transition-colors">Register</button>
          </div>

          <div className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Smart Exam Management. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
