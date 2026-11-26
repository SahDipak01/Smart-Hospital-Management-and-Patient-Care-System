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
  Lock,
  Layers,
} from 'lucide-react';
import { HospitalLogo } from '../../components/common/HospitalLogo';

// Interactive Symptom Triage Sample Options
const TRIAGE_SYMPTOMS = [
  { id: 'chest_pain', label: 'Crushing Chest Pain / Discomfort', emergency: true, category: 'Cardiology & Emergency' },
  { id: 'shortness_breath', label: 'Acute Shortness of Breath', emergency: true, category: 'Pulmonology & Emergency' },
  { id: 'high_fever', label: 'Persistent High Fever (> 102°F)', emergency: false, category: 'General Internal Medicine' },
  { id: 'severe_headache', label: 'Sudden Severe Headache / Dizziness', emergency: true, category: 'Neurology' },
  { id: 'abdominal_pain', label: 'Acute Abdominal Cramps / Pain', emergency: false, category: 'Gastroenterology' },
  { id: 'chronic_cough', label: 'Persistent Productive Cough', emergency: false, category: 'Pulmonology' },
  { id: 'joint_swelling', label: 'Joint Swelling & Acute Stiffness', emergency: false, category: 'Orthopedics & Rheumatology' },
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
        acuity: 'Emergency Priority (Level 1)',
        score: '9.4 / 10',
        department: recommendedDept,
        message:
          'High clinical acuity detected with potential cardiovascular or respiratory distress. Immediate triage in the Emergency Department or Intensive Care Unit is strongly recommended.',
        isEmergency: true,
      });
    } else if (selectedSymptoms.length >= 2) {
      setTriageResult({
        acuity: 'Urgent Care (Level 2)',
        score: '6.5 / 10',
        department: recommendedDept,
        message:
          'Moderate clinical acuity indicated. A same-day outpatient clinical consultation with a specialist physician is recommended.',
        isEmergency: false,
      });
    } else {
      setTriageResult({
        acuity: 'Routine Outpatient (Level 3)',
        score: '3.0 / 10',
        department: recommendedDept,
        message:
          'Standard elective acuity. Schedule an outpatient consultation with the designated department at your preferred consultation slot.',
        isEmergency: false,
      });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-emerald-600 selection:text-white">
      {/* 1. Header & Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo brand */}
          <Link to="/" className="hover:opacity-95 transition-opacity flex items-center">
            <HospitalLogo iconSize="w-10 h-10 sm:w-11 sm:h-11" />
          </Link>

          {/* Quick Nav Anchors with Proper Spacing */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-bold uppercase tracking-wider text-slate-600">
            <a href="#clinical-specialties" className="hover:text-emerald-700 transition-colors">
              Specialties & EMR
            </a>
            <a href="#hospital-telemetry" className="hover:text-emerald-700 transition-colors">
              Ward Bed Matrix
            </a>
            <a href="#interactive-triage" className="hover:text-emerald-700 transition-colors">
              Emergency Triage
            </a>
            <a href="#clinical-standards" className="hover:text-emerald-700 transition-colors">
              Accreditations
            </a>
          </nav>

          {/* Slogan & Auth Action Buttons */}
          <div className="flex items-center gap-4">
            <div className="hidden xl:flex items-center gap-2 text-right">
              <span className="text-xs font-semibold italic text-emerald-800">
                Better Care. Healthier Tomorrow.
              </span>
              <svg className="w-8 h-4 text-emerald-600" viewBox="0 0 60 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M0 12h14l4-8 6 16 5-10 4 4h27" />
              </svg>
            </div>

            <div className="flex items-center gap-3">
              {isAuthenticated ? (
                <>
                  <button
                    onClick={() => {
                      if (user?.role === 'admin') navigate('/admin/dashboard');
                      else if (user?.role === 'doctor') navigate('/doctor/dashboard');
                      else if (user?.role === 'patient') navigate('/patient/dashboard');
                      else navigate('/staff/dashboard');
                    }}
                    className="text-xs sm:text-sm font-bold text-slate-800 hover:text-emerald-700 flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-slate-50 border border-slate-200 hover:border-emerald-300 transition-all shadow-xs"
                  >
                    <span>My Dashboard</span>
                    <ArrowRight className="w-4 h-4 text-emerald-600" />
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
                    className="text-xs sm:text-sm font-semibold text-slate-700 hover:text-emerald-700 px-3.5 py-2 transition-colors flex items-center gap-1.5"
                  >
                    <LogIn className="w-4 h-4 text-slate-500" />
                    <span>Sign In</span>
                  </Link>
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/25 transition-all transform active:scale-95"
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

      {/* 2. Hero Section (Clean Centered Visual Hierarchy) */}
      <section className="relative pt-14 pb-16 sm:pt-20 sm:pb-24 overflow-hidden bg-gradient-to-b from-emerald-50/30 via-white to-slate-50/50">
        {/* Ambient subtle glow background */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[360px] bg-gradient-to-r from-emerald-100/40 via-sky-100/30 to-slate-100/30 blur-3xl -z-10 pointer-events-none rounded-full" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Top Pill Standards Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold shadow-xs mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>Calibrated with NABH, JCI & HL7 Healthcare Standards</span>
          </div>

          {/* Hero Headline with Clean Spacing & Proper Typography */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#0a2540] tracking-tight leading-[1.14] mb-6">
            Scientific Healthcare for{' '}
            <span className="text-emerald-700 block sm:inline">
              Better Care and Higher Clinical Precision
            </span>
          </h1>

          {/* Subtitle description */}
          <p className="max-w-3xl mx-auto text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed font-normal mb-8">
            A centralized hospital management platform empowering physicians, registered nurses, administrators, and
            patients with real-time electronic medical records, dynamic ward bed telemetry, computerized pharmacy
            dispensing, and automated emergency triage.
          </p>

          {/* Two Primary Action CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              to="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-base font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-600/30 hover:shadow-xl transition-all transform active:scale-95"
            >
              <span>Register Your Account</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </Link>

            <Link
              to="/login"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-base font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 shadow-sm hover:shadow transition-all"
            >
              <LogIn className="w-4 h-4 text-emerald-600" />
              <span>Sign In to Portal</span>
            </Link>
          </div>

          {/* 4 Feature Badges (Aligned 4-Column Grid) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-10 text-left">
            <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-xs hover:border-emerald-300 hover:shadow-sm transition-all flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 leading-tight">Secure & Reliable</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">HIPAA & RBAC</p>
              </div>
            </div>

            <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-xs hover:border-emerald-300 hover:shadow-sm transition-all flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center flex-shrink-0">
                <Activity className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 leading-tight">Smart Management</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Automated Workflows</p>
              </div>
            </div>

            <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-xs hover:border-emerald-300 hover:shadow-sm transition-all flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 leading-tight">Better Care</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Patient 360° EMR</p>
              </div>
            </div>

            <div className="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-xs hover:border-emerald-300 hover:shadow-sm transition-all flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 leading-tight">Healthier Community</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Rapid Clinical Care</p>
              </div>
            </div>
          </div>

          {/* Verification Trust Highlights Strip */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-slate-600 font-semibold pt-2">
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

      {/* 3. Live Hospital Telemetry & Ward Matrix */}
      <section id="hospital-telemetry" className="py-20 lg:py-24 bg-slate-50/80 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column Information */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>Live Hospital Telemetry</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a2540] tracking-tight leading-tight">
                Real-Time Ward & Clinical Capacity Matrix
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                The smart hospital platform provides instantaneous census updates across intensive care units (ICU),
                cardiac care units (CCU), general medical wards, and outpatient clinics—eliminating double-booking and
                optimizing patient throughput.
              </p>

              <div className="space-y-3.5 pt-2">
                <div className="p-4 rounded-2xl bg-white border border-slate-200/90 flex items-center justify-between shadow-2xs">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                      <Bed className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">Double-Allocation Prevention</p>
                      <p className="text-[11px] text-slate-500">Atomic MongoDB concurrency locks</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    Active
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-slate-200/90 flex items-center justify-between shadow-2xs">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800">OPD Queue Optimization</p>
                      <p className="text-[11px] text-slate-500">20-Minute strict slot intervals</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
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
                    <span className="text-slate-300 font-semibold">Intensive Care Unit (ICU)</span>
                    <span className="font-mono text-amber-400 font-bold">11 / 12 Beds (92%)</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: '92%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-slate-300 font-semibold">Coronary Care Unit (CCU)</span>
                    <span className="font-mono text-sky-400 font-bold">7 / 8 Beds (87%)</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-sky-500 rounded-full" style={{ width: '87%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-slate-300 font-semibold">General Medical & Surgical Ward</span>
                    <span className="font-mono text-emerald-400 font-bold">42 / 50 Beds (84%)</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '84%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-slate-300 font-semibold">Pediatric & Neonatal Ward</span>
                    <span className="font-mono text-indigo-400 font-bold">14 / 20 Beds (70%)</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: '70%' }} />
                  </div>
                </div>
              </div>

              {/* Bottom Quick KPI Pills */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-800 text-center">
                <div className="bg-slate-800/70 p-3 rounded-2xl border border-slate-700/60">
                  <p className="text-2xl font-extrabold text-blue-400">88</p>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mt-0.5">Occupied Beds</p>
                </div>
                <div className="bg-slate-800/70 p-3 rounded-2xl border border-slate-700/60">
                  <p className="text-2xl font-extrabold text-emerald-400">12</p>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mt-0.5">Vacant Ready</p>
                </div>
                <div className="bg-slate-800/70 p-3 rounded-2xl border border-slate-700/60">
                  <p className="text-2xl font-extrabold text-purple-400">&lt; 8m</p>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mt-0.5">ER Triage Wait</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Clinical Operations Architecture (6-Card Grid) */}
      <section id="clinical-specialties" className="py-20 lg:py-24 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a2540] tracking-tight">
              Integrated Hospital Operations Architecture
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              End-to-end integration across clinical encounters, ward telemetry, drug inventory, and billing clearance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-7 rounded-2xl border border-slate-200/90 bg-white space-y-3 shadow-xs hover:shadow-lg hover:border-emerald-300 transition-all">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                <Stethoscope className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">OPD Electronic Medical Records</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Comprehensive patient medical history, digital SOAP encounter documentation, e-prescriptions, ICD-10
                diagnostic tagging, and real-time consultation queues.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-7 rounded-2xl border border-slate-200/90 bg-white space-y-3 shadow-xs hover:shadow-lg hover:border-emerald-300 transition-all">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Pill className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Digital Pharmacy & Inventory</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Live pharmaceutical inventory, batch expiry tracking, barcode lookup, automated dispensing against doctor
                prescriptions, and low-stock threshold alerts.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-7 rounded-2xl border border-slate-200/90 bg-white space-y-3 shadow-xs hover:shadow-lg hover:border-emerald-300 transition-all">
              <div className="w-11 h-11 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center">
                <Bed className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Ward & Bed Management Matrix</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Visual matrix across ICU, CCU, and General Wards. Direct inpatient admissions, discharges, bed
                transfers, and daily nursing vitals telemetry.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-7 rounded-2xl border border-slate-200/90 bg-white space-y-3 shadow-xs hover:shadow-lg hover:border-emerald-300 transition-all">
              <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                <CreditCard className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Multi-Service Automated Billing</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Consolidated invoicing across OPD visits, laboratory tests, medicines, and room charges with cash, card,
                UPI, and instant printable receipts.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-7 rounded-2xl border border-slate-200/90 bg-white space-y-3 shadow-xs hover:shadow-lg hover:border-emerald-300 transition-all">
              <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
                <FlaskConical className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Diagnostic Laboratory System</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Complete diagnostic catalog (Biochemistry, Hematology, Microbiology). Sample collection workflows,
                technician entry, and reference-range verification.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-7 rounded-2xl border border-slate-200/90 bg-white space-y-3 shadow-xs hover:shadow-lg hover:border-emerald-300 transition-all">
              <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
                <Shield className="w-6 h-6" />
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

      {/* 5. Algorithmic Emergency Clinical Triage Widget */}
      <section id="interactive-triage" className="py-20 lg:py-24 bg-slate-50/80 border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold uppercase tracking-wider">
              <HeartPulse className="w-3.5 h-3.5 text-rose-600" />
              <span>Algorithmic Triage Engine</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0a2540] tracking-tight">
              Test Clinical Symptom Triage
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed font-normal">
              Select symptoms below to test our emergency department triage engine. Demonstrates acuity classification,
              red-flag detection, and department routing.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-9 border border-slate-200 shadow-lg space-y-6">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-3">
                Select Presenting Symptoms (Multi-Select):
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                {TRIAGE_SYMPTOMS.map((sym) => {
                  const isChecked = selectedSymptoms.includes(sym.id);
                  return (
                    <button
                      key={sym.id}
                      type="button"
                      onClick={() => toggleSymptom(sym.id)}
                      className={`px-3.5 py-3 rounded-xl text-xs font-semibold text-left transition-all border flex items-center justify-between ${
                        isChecked
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-950 shadow-2xs font-bold'
                          : 'bg-slate-50/80 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="truncate pr-1">{sym.label}</span>
                      {isChecked ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-slate-300 flex-shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-2">
                Chief Complaint or Notes (Optional):
              </label>
              <input
                type="text"
                value={chiefComplaint}
                onChange={(e) => setChiefComplaint(e.target.value)}
                placeholder="e.g. Chest pain radiating to left shoulder started 30 minutes ago..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-hidden text-slate-800"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={handleRunTriage}
                className="w-full sm:w-auto px-7 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Evaluate Triage Acuity</span>
              </button>

              <p className="text-[11px] text-slate-500 italic text-center sm:text-right">
                *Algorithmic guidance demo only. In a life-threatening crisis, dial 911 or visit the ER immediately.
              </p>
            </div>

            {/* Triage Output Card */}
            {triageResult && (
              <div
                className={`p-5 rounded-2xl border transition-all ${
                  triageResult.isEmergency
                    ? 'bg-rose-50/90 border-rose-200'
                    : 'bg-emerald-50/90 border-emerald-200'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-3 mb-3 border-slate-200/80">
                  <div className="flex items-center gap-2">
                    {triageResult.isEmergency ? (
                      <AlertTriangle className="w-5 h-5 text-rose-600" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    )}
                    <span className="font-extrabold text-sm text-slate-900">
                      Triage Result: {triageResult.acuity}
                    </span>
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-lg bg-white border border-slate-200 shadow-2xs">
                    Recommended Dept: <span className="text-emerald-800">{triageResult.department}</span>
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
      <section className="py-14 bg-slate-900 text-white border-t border-slate-800">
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
      <section id="clinical-standards" className="py-8 bg-slate-100/90 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-6 text-xs text-slate-600">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span className="font-bold text-slate-900">Clinical Accreditations:</span>
            <span>NABH Accredited • JCI Hospital Standards • HL7 FHIR Protocol Compliant</span>
          </div>

          <div className="flex items-center gap-4 text-slate-500 font-medium">
            <span>256-Bit SSL Encryption</span>
            <span>•</span>
            <span>HIPAA Data Privacy Segregation</span>
            <span>•</span>
            <span>ISO 27001 Certified Security</span>
          </div>
        </div>
      </section>

      {/* 8. Comprehensive Hospital Footer */}
      <footer className="bg-white border-t border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 text-xs text-slate-600">
          {/* Brand info */}
          <div className="space-y-3.5 md:col-span-1">
            <HospitalLogo iconSize="w-9 h-9" />
            <p className="text-slate-500 leading-relaxed mt-2 text-xs">
              Next-generation hospital management system delivering comprehensive healthcare informatics, patient safety,
              and clinical excellence.
            </p>
          </div>

          {/* Quick Portal Links */}
          <div className="space-y-2.5">
            <p className="font-bold uppercase tracking-wider text-slate-900 text-xs">Hospital Portals</p>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/login" className="hover:text-emerald-700 transition-colors">
                  Administrator Portal
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-emerald-700 transition-colors">
                  Doctor Clinical Workbench
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-emerald-700 transition-colors">
                  Patient Health Portal
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-emerald-700 transition-colors">
                  Nursing Station Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Clinical Departments */}
          <div className="space-y-2.5">
            <p className="font-bold uppercase tracking-wider text-slate-900 text-xs">Departments</p>
            <ul className="space-y-2 text-xs">
              <li>Cardiology & Cardiovascular Surgery</li>
              <li>Neurology & Neurosurgical ICU</li>
              <li>Emergency Medicine & Trauma Care</li>
              <li>Pediatrics & Neonatal Intensive Care</li>
              <li>Orthopedic Surgery & Sports Medicine</li>
            </ul>
          </div>

          {/* Emergency Contact */}
          <div className="space-y-3.5">
            <p className="font-bold uppercase tracking-wider text-slate-900 text-xs">24/7 Emergency & Ambulance</p>
            <div className="flex items-center gap-2 text-rose-600 font-bold text-sm">
              <PhoneCall className="w-4 h-4" />
              <span>+1 (800) 555-APEX / 01-4455667</span>
            </div>
            <div className="flex items-start gap-2 text-slate-500 text-xs">
              <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>Apex Memorial Healthcare Center, 742 Evergreen Healthcare Blvd, NY</span>
            </div>
            <div className="pt-2">
              <Link
                to="/register"
                className="inline-block px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold rounded-lg border border-emerald-200"
              >
                Staff Registration &rarr;
              </Link>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-2">
          <p>© 2026 Apex Memorial Smart Hospital System. All rights reserved.</p>
          <p>MERN Stack Enterprise Edition • Production Build</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
