import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Activity,
  Stethoscope,
  Users,
  Bed,
  Pill,
  CreditCard,
  HeartPulse,
  Shield,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  LogIn,
  AlertTriangle,
  Clock,
  FlaskConical,
  PhoneCall,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { HospitalLogo } from '../../components/common/HospitalLogo';

// Interactive Symptom Triage Sample Options
const TRIAGE_SYMPTOMS = [
  { id: 'chest_pain', label: 'Crushing Chest Pain / Discomfort', emergency: true, category: 'Cardiology' },
  { id: 'shortness_breath', label: 'Acute Shortness of Breath', emergency: true, category: 'Pulmonology / ER' },
  { id: 'high_fever', label: 'Persistent High Fever (> 102°F)', emergency: false, category: 'General Medicine' },
  { id: 'severe_headache', label: 'Sudden Severe Headache / Dizziness', emergency: true, category: 'Neurology' },
  { id: 'abdominal_pain', label: 'Acute Abdominal Cramps / Pain', emergency: false, category: 'Gastroenterology' },
  { id: 'chronic_cough', label: 'Persistent Productive Cough', emergency: false, category: 'Pulmonology' },
  { id: 'joint_swelling', label: 'Joint Swelling & Acute Stiffness', emergency: false, category: 'Orthopedics' },
  { id: 'skin_rash', label: 'Spreading Allergic Skin Rash', emergency: false, category: 'Dermatology' },
];

const LandingPage = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  // Interactive triage widget state
  const [selectedSymptoms, setSelectedSymptoms] = useState(['chest_pain']);
  const [chiefComplaint, setChiefComplaint] = useState('');
  const [triageResult, setTriageResult] = useState(null);

  const toggleSymptom = (id) => {
    setSelectedSymptoms((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleRunTriage = () => {
    const hasEmergency = selectedSymptoms.some(
      (id) => TRIAGE_SYMPTOMS.find((s) => s.id === id)?.emergency
    );

    const categories = selectedSymptoms
      .map((id) => TRIAGE_SYMPTOMS.find((s) => s.id === id)?.category)
      .filter(Boolean);

    const recommendedDept = categories[0] || 'General Outpatient Department (OPD)';

    if (hasEmergency) {
      setTriageResult({
        acuity: 'Emergency (Level 1)',
        score: '9.2 / 10',
        department: recommendedDept,
        message:
          'High clinical acuity detected with potential cardiovascular or respiratory distress. Immediate triage in the Emergency Department or Urgent Care is recommended.',
        isEmergency: true,
      });
    } else if (selectedSymptoms.length >= 2) {
      setTriageResult({
        acuity: 'Urgent (Level 2)',
        score: '6.5 / 10',
        department: recommendedDept,
        message:
          'Moderate symptom severity indicated. A same-day clinical consultation with a specialist physician is recommended.',
        isEmergency: false,
      });
    } else {
      setTriageResult({
        acuity: 'Routine Outpatient (Level 3)',
        score: '3.0 / 10',
        department: recommendedDept,
        message:
          'Standard clinical acuity. Schedule an elective outpatient consultation at your preferred time slot.',
        isEmergency: false,
      });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* 1. Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo brand */}
          <Link to="/" className="hover:opacity-95 transition-opacity">
            <HospitalLogo iconSize="w-10 h-10 sm:w-11 sm:h-11" />
          </Link>

          {/* Quick Nav Anchors */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold text-slate-600">
            <a href="#clinical-specialties" className="hover:text-blue-600 transition-colors">
              Specialties & EMR
            </a>
            <a href="#hospital-telemetry" className="hover:text-blue-600 transition-colors">
              Ward Bed Matrix
            </a>
            <a href="#interactive-triage" className="hover:text-blue-600 transition-colors">
              Emergency Triage
            </a>
            <a href="#clinical-standards" className="hover:text-blue-600 transition-colors">
              Accreditations
            </a>
          </nav>

          {/* Slogan with Heartbeat Graphic & Auth Action */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-right">
              <span className="text-xs font-semibold italic text-[#0066cc]">
                Better Care. Healthier Tomorrow.
              </span>
              <svg className="w-9 h-5 text-[#0066cc]" viewBox="0 0 60 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M0 12h14l4-8 6 16 5-10 4 4h27" />
              </svg>
            </div>

            <div className="flex items-center gap-2.5">
              {isAuthenticated ? (
                <>
                  <button
                    onClick={() => {
                      if (user?.role === 'admin') navigate('/admin/dashboard');
                      else if (user?.role === 'doctor') navigate('/doctor/dashboard');
                      else if (user?.role === 'patient') navigate('/patient/dashboard');
                      else navigate('/staff/dashboard');
                    }}
                    className="text-xs sm:text-sm font-bold text-slate-800 hover:text-blue-600 flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-slate-50 border border-slate-200 hover:border-blue-300 transition-all shadow-2xs"
                  >
                    <span>My Dashboard</span>
                    <ArrowRight className="w-4 h-4 text-blue-600" />
                  </button>
                  <button
                    onClick={logout}
                    className="text-xs font-semibold text-slate-500 hover:text-rose-600 px-2 py-1 transition-colors hidden sm:block"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-xs sm:text-sm font-semibold text-slate-700 hover:text-blue-600 px-3.5 py-2 transition-colors flex items-center gap-1.5"
                  >
                    <LogIn className="w-4 h-4 text-slate-500" />
                    <span>Sign In</span>
                  </Link>
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/25 transition-all transform active:scale-95"
                  >
                    <span>Register Account</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* 2. Hero Section (Clean, Centered, High-Impact Architecture) */}
      <section className="relative pt-12 pb-16 sm:pt-20 sm:pb-24 overflow-hidden bg-gradient-to-b from-blue-50/40 via-white to-slate-50/60">
        {/* Ambient subtle glow background */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[380px] bg-gradient-to-r from-sky-100/50 via-blue-50/40 to-slate-100/40 blur-3xl -z-10 pointer-events-none rounded-full" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 sm:space-y-8">
          {/* Top Pill Standards Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs sm:text-sm font-medium shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>Calibrated with NABH, JCI & HL7 Healthcare Standards</span>
          </div>

          {/* Hero Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#0a2540] tracking-tight leading-[1.12]">
            Scientific Healthcare for <br className="hidden sm:inline" />
            <span className="text-emerald-700">
              Better Care and Higher Clinical Precision
            </span>
          </h1>

          {/* Subtitle description */}
          <p className="max-w-3xl mx-auto text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed font-normal">
            A centralized hospital management platform empowering physicians, registered nurses, administrators, and
            patients with real-time electronic medical records, dynamic ward bed telemetry, computerized pharmacy
            dispensing, and automated emergency triage.
          </p>

          {/* Two Primary Action CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 pt-3">
            <Link
              to="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-base font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-600/30 hover:shadow-xl transition-all transform active:scale-95"
            >
              <span>Register Your Account</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </Link>

            <Link
              to="/login"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-base font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300/90 shadow-sm hover:shadow transition-all"
            >
              <LogIn className="w-4 h-4 text-emerald-600" />
              <span>Sign In to Portal</span>
            </Link>
          </div>

          {/* 4 Feature Badges (Horizontal Row with Proper Spacing & Alignment) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 max-w-2xl mx-auto pt-4">
            <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 flex flex-col items-center text-center shadow-2xs hover:border-blue-300 transition-colors">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-1.5">
                <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-xs font-bold text-slate-800 leading-tight">Secure & Reliable</span>
              <span className="text-[10px] text-slate-500 mt-0.5">HIPAA & RBAC</span>
            </div>

            <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 flex flex-col items-center text-center shadow-2xs hover:border-blue-300 transition-colors">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-1.5">
                <Activity className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-xs font-bold text-slate-800 leading-tight">Smart Management</span>
              <span className="text-[10px] text-slate-500 mt-0.5">Automated Workflows</span>
            </div>

            <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 flex flex-col items-center text-center shadow-2xs hover:border-blue-300 transition-colors">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-1.5">
                <TrendingUp className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-xs font-bold text-slate-800 leading-tight">Better Care</span>
              <span className="text-[10px] text-slate-500 mt-0.5">Patient 360° EMR</span>
            </div>

            <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 flex flex-col items-center text-center shadow-2xs hover:border-blue-300 transition-colors">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-1.5">
                <Users className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-xs font-bold text-slate-800 leading-tight">Healthier Community</span>
              <span className="text-[10px] text-slate-500 mt-0.5">Rapid Clinical Care</span>
            </div>
          </div>

          {/* Verification Highlights Strip */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-slate-500 font-medium">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>NABH & JCI Accredited Standards</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Role-Based Access Security</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>HIPAA Compliant Electronic Records</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Live Hospital Operational Telemetry & Capacity Radar */}
      <section id="hospital-telemetry" className="py-20 bg-slate-50/70 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left text column */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>Live Hospital Telemetry</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a2540] tracking-tight leading-tight">
                Real-Time Ward & Clinical Capacity Matrix
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                The smart hospital platform provides instantaneous census updates across intensive care units (ICU),
                cardiac care units (CCU), general medical wards, and outpatient clinics—eliminating double-booking and
                optimizing patient throughput.
              </p>

              <div className="space-y-3 pt-2">
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 flex items-center justify-between shadow-2xs">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                      <Bed className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">Double-Allocation Prevention</p>
                      <p className="text-[11px] text-slate-500">Atomic MongoDB concurrency locks</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    Active
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 flex items-center justify-between shadow-2xs">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">OPD Queue Optimization</p>
                      <p className="text-[11px] text-slate-500">20-Minute strict slot intervals</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    Active
                  </span>
                </div>
              </div>
            </div>

            {/* Right Telemetry Radar Card */}
            <div className="lg:col-span-7 bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-bold text-sm text-slate-200 uppercase tracking-wider">
                    Apex Memorial Inpatient Ward Census
                  </span>
                </div>
                <span className="text-xs font-mono text-slate-400">Telemetry Node #01</span>
              </div>

              {/* Census Progress Bars */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-slate-300">Intensive Care Unit (ICU)</span>
                    <span className="font-mono text-amber-400">11 / 12 Beds (92%)</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: '92%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-slate-300">Coronary Care Unit (CCU)</span>
                    <span className="font-mono text-sky-400">7 / 8 Beds (87%)</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-sky-500 rounded-full" style={{ width: '87%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-slate-300">General Medical & Surgical Ward</span>
                    <span className="font-mono text-emerald-400">42 / 50 Beds (84%)</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '84%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-slate-300">Pediatric & Neonatal Ward</span>
                    <span className="font-mono text-indigo-400">14 / 20 Beds (70%)</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: '70%' }} />
                  </div>
                </div>
              </div>

              {/* Bottom Quick KPI Pills */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-800 text-center">
                <div className="bg-slate-800/60 p-3 rounded-2xl border border-slate-700/60">
                  <p className="text-xl sm:text-2xl font-extrabold text-blue-400">88</p>
                  <p className="text-[10px] text-slate-400 uppercase font-semibold mt-0.5">Occupied Beds</p>
                </div>
                <div className="bg-slate-800/60 p-3 rounded-2xl border border-slate-700/60">
                  <p className="text-xl sm:text-2xl font-extrabold text-emerald-400">12</p>
                  <p className="text-[10px] text-slate-400 uppercase font-semibold mt-0.5">Vacant Ready</p>
                </div>
                <div className="bg-slate-800/60 p-3 rounded-2xl border border-slate-700/60">
                  <p className="text-xl sm:text-2xl font-extrabold text-purple-400">&lt; 8m</p>
                  <p className="text-[10px] text-slate-400 uppercase font-semibold mt-0.5">ER Triage Wait</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Clinical & Operational Modules Architecture */}
      <section id="clinical-specialties" className="py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a2540] tracking-tight">
              Integrated Hospital Operations Architecture
            </h2>
            <p className="text-sm text-slate-600">
              End-to-end integration across clinical encounters, ward telemetry, drug inventory, and billing clearance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl border border-slate-200/80 bg-white space-y-3 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <Stethoscope className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">OPD Electronic Medical Records</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Comprehensive patient medical history, digital SOAP encounter documentation, e-prescriptions, ICD-10
                diagnostic tagging, and real-time consultation queues.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl border border-slate-200/80 bg-white space-y-3 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <Pill className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Digital Pharmacy & Inventory</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Live pharmaceutical inventory, batch expiry tracking, barcode lookup, automated dispensing against doctor
                prescriptions, and low-stock threshold alerts.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl border border-slate-200/80 bg-white space-y-3 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <Bed className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Ward & Bed Management Matrix</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Visual matrix across ICU, CCU, and General Wards. Direct inpatient admissions, discharges, bed
                transfers, and daily nursing vitals telemetry.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-2xl border border-slate-200/80 bg-white space-y-3 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <CreditCard className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Multi-Service Automated Billing</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Consolidated invoicing across OPD visits, laboratory tests, medicines, and room charges with cash, card,
                UPI, and instant printable receipts.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-2xl border border-slate-200/80 bg-white space-y-3 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <FlaskConical className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Diagnostic Laboratory System</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Complete diagnostic catalog (Biochemistry, Hematology, Microbiology). Sample collection workflows,
                technician entry, and reference-range verification.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-2xl border border-slate-200/80 bg-white space-y-3 shadow-xs hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Registration Approvals Hub</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Mandatory administrator credential verification for medical licenses, specialization dossiers, and
                controlled activation of staff accounts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive Emergency Clinical Triage Widget */}
      <section id="interactive-triage" className="py-20 bg-slate-50/70 border-t border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold uppercase tracking-wider">
              <HeartPulse className="w-3.5 h-3.5 text-rose-600" />
              <span>Algorithmic Triage Engine</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a2540] tracking-tight">
              Test Clinical Symptom Triage
            </h2>
            <p className="text-sm text-slate-600">
              Select symptoms below to test our emergency department triage engine. Demonstrates acuity classification,
              red-flag detection, and department routing.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-3">
                Select Presenting Symptoms (Multi-Select):
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
                {TRIAGE_SYMPTOMS.map((sym) => {
                  const isChecked = selectedSymptoms.includes(sym.id);
                  return (
                    <button
                      key={sym.id}
                      type="button"
                      onClick={() => toggleSymptom(sym.id)}
                      className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left transition-all border flex items-center justify-between ${
                        isChecked
                          ? 'bg-blue-50 border-blue-500 text-blue-900 shadow-2xs'
                          : 'bg-slate-50/80 border-slate-200/90 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="truncate pr-1">{sym.label}</span>
                      {isChecked ? (
                        <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-slate-300 flex-shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                Chief Complaint or Notes (Optional):
              </label>
              <input
                type="text"
                value={chiefComplaint}
                onChange={(e) => setChiefComplaint(e.target.value)}
                placeholder="e.g. Chest pain radiating to left shoulder started 30 minutes ago..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-hidden"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={handleRunTriage}
                className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Evaluate Triage Acuity</span>
              </button>

              <p className="text-[11px] text-slate-400 italic">
                *Algorithmic guidance demo only. In a life-threatening crisis, dial 911 or visit the ER immediately.
              </p>
            </div>

            {/* Triage Output Card */}
            {triageResult && (
              <div
                className={`p-5 rounded-2xl border transition-all ${
                  triageResult.isEmergency
                    ? 'bg-rose-50/80 border-rose-200'
                    : 'bg-blue-50/80 border-blue-200'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-3 mb-3 border-slate-200/80">
                  <div className="flex items-center gap-2">
                    {triageResult.isEmergency ? (
                      <AlertTriangle className="w-5 h-5 text-rose-600" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5 text-blue-600" />
                    )}
                    <span className="font-extrabold text-sm text-slate-900">
                      Triage Result: {triageResult.acuity}
                    </span>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-white border border-slate-200 shadow-2xs">
                    Recommended Dept: <span className="text-blue-700">{triageResult.department}</span>
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  {triageResult.message}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. Operational Numbers Banner */}
      <section className="py-12 bg-slate-900 text-white border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-blue-400">12,500+</p>
              <p className="text-xs sm:text-sm text-slate-400 mt-1 uppercase font-semibold">Patients Treated</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-sky-400">48 Specialists</p>
              <p className="text-xs sm:text-sm text-slate-400 mt-1 uppercase font-semibold">Doctors & Nurses</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-amber-400">88 Beds</p>
              <p className="text-xs sm:text-sm text-slate-400 mt-1 uppercase font-semibold">Live Census Monitored</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-emerald-400">99.9%</p>
              <p className="text-xs sm:text-sm text-slate-400 mt-1 uppercase font-semibold">Operational Uptime</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Standards & Accreditations Strip */}
      <section id="clinical-standards" className="py-8 bg-slate-100/70 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-6 text-xs text-slate-600">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            <span className="font-bold text-slate-800">Clinical Accreditations:</span>
            <span>NABH Accredited • JCI Hospital Standards • HL7 FHIR Protocol Compliant</span>
          </div>

          <div className="flex items-center gap-4 text-slate-500">
            <span>256-Bit SSL Encryption</span>
            <span>•</span>
            <span>HIPAA Data Privacy Segregation</span>
            <span>•</span>
            <span>ISO 27001 Certified Security</span>
          </div>
        </div>
      </section>

      {/* 8. Comprehensive Hospital Footer */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 text-xs text-slate-600">
          {/* Brand info */}
          <div className="space-y-3 md:col-span-1">
            <HospitalLogo iconSize="w-9 h-9" />
            <p className="text-slate-500 leading-relaxed mt-2">
              Next-generation hospital management system delivering comprehensive healthcare informatics, patient safety,
              and clinical excellence.
            </p>
          </div>

          {/* Quick Portal Links */}
          <div className="space-y-2">
            <p className="font-bold uppercase tracking-wider text-slate-900">Hospital Portals</p>
            <ul className="space-y-1.5">
              <li>
                <Link to="/login" className="hover:text-blue-600 transition-colors">
                  Administrator Portal
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-blue-600 transition-colors">
                  Doctor Clinical Workbench
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-blue-600 transition-colors">
                  Patient Health Portal
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-blue-600 transition-colors">
                  Nursing Station Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Clinical Departments */}
          <div className="space-y-2">
            <p className="font-bold uppercase tracking-wider text-slate-900">Departments</p>
            <ul className="space-y-1.5">
              <li>Cardiology & Cardiovascular Surgery</li>
              <li>Neurology & Neurosurgical ICU</li>
              <li>Emergency Medicine & Trauma Care</li>
              <li>Pediatrics & Neonatal Intensive Care</li>
              <li>Orthopedic Surgery & Sports Medicine</li>
            </ul>
          </div>

          {/* Emergency Contact */}
          <div className="space-y-3">
            <p className="font-bold uppercase tracking-wider text-slate-900">24/7 Emergency & Ambulance</p>
            <div className="flex items-center gap-2 text-rose-600 font-bold text-sm">
              <PhoneCall className="w-4 h-4" />
              <span>+1 (800) 555-APEX / 01-4455667</span>
            </div>
            <div className="flex items-start gap-2 text-slate-500">
              <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>Apex Memorial Healthcare Center, 742 Evergreen Healthcare Blvd, NY</span>
            </div>
            <div className="pt-2">
              <Link
                to="/register"
                className="inline-block px-3.5 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold rounded-lg border border-blue-200"
              >
                Staff Registration &rarr;
              </Link>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-2">
          <p>© 2026 Apex Memorial Smart Hospital System. All rights reserved.</p>
          <p>MERN Stack v2.6 Enterprise Edition • Production Build</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
