// Automated Role Functionality Verification Suite
// Validates all 4 roles (Administrator, Doctor, Patient, Nurse):
// 1. Authentication & JWT token generation
// 2. Session verification (/api/auth/me)
// 3. Role-specific dashboard & operational endpoints access
// 4. Role-based access control (RBAC) boundaries (403 Forbidden enforcement)
// 5. Negative credentials testing

require('dotenv').config();
const mongoose = require('mongoose');
const http = require('http');

const { app } = require('./server');
const { connectDB } = require('./config/db');
const seedDatabaseIfEmpty = require('./seed');

let passed = 0;
let failed = 0;

function assert(condition, testName, details = '') {
  if (condition) {
    passed++;
    console.log(`  [PASS] ${testName}`);
  } else {
    failed++;
    console.error(`  [FAIL] ${testName} ${details ? '--> ' + details : ''}`);
  }
}

function request(server, method, path, headers = {}, body = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, 'http://127.0.0.1');
    const req = http.request(
      {
        host: '127.0.0.1',
        port: server.address().port,
        path: url.pathname + url.search,
        method: method,
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          let parsed;
          try {
            parsed = JSON.parse(data);
          } catch (e) {
            parsed = data;
          }
          resolve({ status: res.statusCode, headers: res.headers, body: parsed });
        });
      }
    );
    req.on('error', reject);
    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

async function runRoleVerification() {
  console.log('\n==============================================================================');
  console.log('   APEX CARE SMART HOSPITAL - ROLE FUNCTIONALITY VERIFICATION SUITE');
  console.log('==============================================================================\n');

  await connectDB();
  await seedDatabaseIfEmpty();

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, resolve));

  const tokens = {};
  const userProfiles = {};

  try {
    // -------------------------------------------------------------------------
    // Phase 1: Authentication for all 4 roles
    // -------------------------------------------------------------------------
    console.log('\n--- Phase 1: Authentication & Token Issuance for All 4 Roles ---');

    const accounts = [
      { role: 'admin', email: 'admin@hospital.com', pass: 'Admin@123', targetRole: 'admin' },
      { role: 'doctor', email: 'dr.sarah@hospital.com', pass: 'Doctor@123', targetRole: 'doctor' },
      { role: 'patient', email: 'john.doe@email.com', pass: 'Patient@123', targetRole: 'patient' },
      { role: 'nurse', email: 'nurse.sarah@hospital.com', pass: 'Nurse@123', targetRole: 'nurse' },
    ];

    for (const acc of accounts) {
      const res = await request(server, 'POST', '/api/auth/login', {}, { email: acc.email, password: acc.pass });
      assert(res.status === 200, `Login for ${acc.role.toUpperCase()} (${acc.email})`, `Expected 200, got ${res.status}`);
      assert(res.body.success === true, `${acc.role.toUpperCase()} login response indicates success`);
      assert(res.body.token && res.body.token.length > 20, `${acc.role.toUpperCase()} receives valid JWT token`);
      assert(res.body.user && (res.body.user.role === acc.targetRole || (acc.targetRole === 'nurse' && (res.body.user.role === 'nurse' || res.body.user.role === 'staff'))), `${acc.role.toUpperCase()} has correct role assigned (${res.body.user?.role})`);
      assert(res.body.user && (res.body.user.accountStatus === 'Approved' || res.body.user.isApproved === true), `${acc.role.toUpperCase()} is approved`);

      tokens[acc.role] = res.body.token;
      userProfiles[acc.role] = res.body.user;
    }

    // -------------------------------------------------------------------------
    // Phase 2: Session Verification (/api/auth/me)
    // -------------------------------------------------------------------------
    console.log('\n--- Phase 2: Active Session & Profile Resolution (/api/auth/me) ---');

    for (const roleKey of ['admin', 'doctor', 'patient', 'nurse']) {
      const res = await request(server, 'GET', '/api/auth/me', {
        Authorization: `Bearer ${tokens[roleKey]}`,
      });
      assert(res.status === 200, `/api/auth/me resolves current session for ${roleKey.toUpperCase()}`);
      assert(res.body.success === true && res.body.user.email === userProfiles[roleKey].email, `Profile email matches for ${roleKey.toUpperCase()}`);
    }

    // -------------------------------------------------------------------------
    // Phase 3: Administrator Functionalities & Operations
    // -------------------------------------------------------------------------
    console.log('\n--- Phase 3: Administrator Functionality & Governance Access ---');

    // 3.1 Admin Dashboard Analytics
    const adminDash = await request(server, 'GET', '/api/analytics/dashboard', {
      Authorization: `Bearer ${tokens.admin}`,
    });
    assert(adminDash.status === 200, 'Admin accesses Executive Dashboard Analytics');
    assert(adminDash.body.kpis !== undefined, 'Admin dashboard returns executive KPIs');
    assert(adminDash.body.kpis.totalPatients >= 0, 'Admin dashboard returns total patients count');
    assert(adminDash.body.charts !== undefined, 'Admin dashboard returns operational charts');

    // 3.2 Registration Approvals Hub
    const approvalsRes = await request(server, 'GET', '/api/auth/approvals', {
      Authorization: `Bearer ${tokens.admin}`,
    });
    assert(approvalsRes.status === 200, 'Admin accesses Registration Approvals Hub');

    // 3.3 Audit Trail Ledger
    const auditRes = await request(server, 'GET', '/api/audit-logs', {
      Authorization: `Bearer ${tokens.admin}`,
    });
    assert(auditRes.status === 200, 'Admin accesses Immutable Audit Trail Logs');

    // -------------------------------------------------------------------------
    // Phase 4: Doctor Functionalities & Clinical Encounters
    // -------------------------------------------------------------------------
    console.log('\n--- Phase 4: Doctor Functionality & Clinical Workbench ---');

    // 4.1 Doctor OPD Summary & Workbench
    const docDash = await request(server, 'GET', '/api/analytics/doctor-summary', {
      Authorization: `Bearer ${tokens.doctor}`,
    });
    assert(docDash.status === 200, 'Doctor accesses Doctor Workbench Summary');
    assert(docDash.body.doctor !== undefined, 'Doctor summary returns linked clinical profile');
    assert(docDash.body.todayAppointments !== undefined, 'Doctor summary returns live OPD Queue');

    // 4.2 Patient Directory for Clinical Consultation
    const docPatients = await request(server, 'GET', '/api/patients?limit=5', {
      Authorization: `Bearer ${tokens.doctor}`,
    });
    assert(docPatients.status === 200, 'Doctor accesses Patient Directory for EMR Lookups');

    // 4.3 e-Prescriptions
    const docPresc = await request(server, 'GET', '/api/prescriptions', {
      Authorization: `Bearer ${tokens.doctor}`,
    });
    assert(docPresc.status === 200, 'Doctor accesses e-Prescription Records');

    // 4.4 RBAC: Doctor must be BLOCKED from Admin Approvals & Audit Logs
    const docApprovalsBlock = await request(server, 'GET', '/api/auth/approvals', {
      Authorization: `Bearer ${tokens.doctor}`,
    });
    assert(docApprovalsBlock.status === 403, 'Doctor is blocked (403) from Registration Approvals Hub');

    const docAuditBlock = await request(server, 'GET', '/api/audit-logs', {
      Authorization: `Bearer ${tokens.doctor}`,
    });
    assert(docAuditBlock.status === 403, 'Doctor is blocked (403) from System Audit Logs');

    // -------------------------------------------------------------------------
    // Phase 5: Patient Functionalities & Personal Health Portal
    // -------------------------------------------------------------------------
    console.log('\n--- Phase 5: Patient Functionality & Health Portal Isolation ---');

    // 5.1 Patient Portal Summary & Digital Health Card
    const patSummary = await request(server, 'GET', '/api/analytics/patient-summary', {
      Authorization: `Bearer ${tokens.patient}`,
    });
    assert(patSummary.status === 200, 'Patient accesses Personal Health Portal Summary');
    assert(patSummary.body.patient !== undefined, 'Patient summary returns linked patient record');
    assert(patSummary.body.patient.uhid !== undefined, `Patient has Unique Health Identifier (UHID: ${patSummary.body.patient?.uhid})`);

    // 5.2 Personal Medical Timeline (EMR)
    const patRecord = await request(server, 'GET', '/api/patients/me/record', {
      Authorization: `Bearer ${tokens.patient}`,
    });
    assert(patRecord.status === 200, 'Patient accesses personal EMR timeline (/me/record)');

    // 5.3 Personal Invoices & Billing
    const patBilling = await request(server, 'GET', '/api/billing', {
      Authorization: `Bearer ${tokens.patient}`,
    });
    assert(patBilling.status === 200, 'Patient accesses personal hospital invoices');

    // 5.4 RBAC & Privacy: Patient must be BLOCKED from other patients and admin tools
    const patDirBlock = await request(server, 'GET', '/api/patients', {
      Authorization: `Bearer ${tokens.patient}`,
    });
    assert(patDirBlock.status === 403, 'Patient is blocked (403) from Global Patient Directory (Privacy Barrier)');

    const patAuditBlock = await request(server, 'GET', '/api/audit-logs', {
      Authorization: `Bearer ${tokens.patient}`,
    });
    assert(patAuditBlock.status === 403, 'Patient is blocked (403) from System Audit Logs');

    // -------------------------------------------------------------------------
    // Phase 6: Nurse / Clinical Staff Functionalities
    // -------------------------------------------------------------------------
    console.log('\n--- Phase 6: Nurse Functionality & Inpatient Telemetry ---');

    // 6.1 Ward & Bed Matrix
    const wardRes = await request(server, 'GET', '/api/wards', {
      Authorization: `Bearer ${tokens.nurse}`,
    });
    assert(wardRes.status === 200, 'Nurse accesses Ward & Visual Bed Matrix');
    assert(wardRes.body.wards && wardRes.body.wards.length > 0, 'Nurse receives wards and bed occupancy data');

    // 6.2 Pharmacy Inventory
    const pharmRes = await request(server, 'GET', '/api/pharmacy/inventory', {
      Authorization: `Bearer ${tokens.nurse}`,
    });
    assert(pharmRes.status === 200, 'Nurse accesses Pharmacy Inventory & Medicine Stock');

    // 6.3 Diagnostic Lab Orders
    const labRes = await request(server, 'GET', '/api/lab/orders', {
      Authorization: `Bearer ${tokens.nurse}`,
    });
    assert(labRes.status === 200, 'Nurse accesses Laboratory Orders Worklist');

    // 6.4 RBAC: Nurse must be BLOCKED from Admin Approvals & Audit Logs
    const nurseApprovalsBlock = await request(server, 'GET', '/api/auth/approvals', {
      Authorization: `Bearer ${tokens.nurse}`,
    });
    assert(nurseApprovalsBlock.status === 403, 'Nurse is blocked (403) from Registration Approvals Hub');

    const nurseAuditBlock = await request(server, 'GET', '/api/audit-logs', {
      Authorization: `Bearer ${tokens.nurse}`,
    });
    assert(nurseAuditBlock.status === 403, 'Nurse is blocked (403) from System Audit Logs');

    // -------------------------------------------------------------------------
    // Phase 7: Negative Authentication & Error Handling
    // -------------------------------------------------------------------------
    console.log('\n--- Phase 7: Negative Credentials & Error Handlers ---');

    const wrongPass = await request(server, 'POST', '/api/auth/login', {}, { email: 'admin@hospital.com', password: 'WrongPassword999!' });
    assert(wrongPass.status === 401, 'Invalid password is systematically rejected with 401 Unauthorized');

    const nonexistent = await request(server, 'POST', '/api/auth/login', {}, { email: 'nonexistent@hospital.com', password: 'SomePassword123' });
    assert(nonexistent.status === 401, 'Non-existent user email is rejected with 401 Unauthorized');

    const tampered = await request(server, 'GET', '/api/auth/me', { Authorization: 'Bearer invalid.tampered.token.123' });
    assert(tampered.status === 401, 'Tampered or forged JWT is rejected with 401 Unauthorized');

    const noAuth = await request(server, 'GET', '/api/analytics/dashboard', {});
    assert(noAuth.status === 401, 'Unauthenticated access attempt is rejected with 401 Unauthorized');

  } finally {
    server.close();
    await mongoose.disconnect();
  }

  console.log('\n==============================================================================');
  console.log(`   ROLE VERIFICATION TEST RUNNER SUMMARY: ${passed} PASSED / ${failed} FAILED`);
  console.log('==============================================================================\n');

  if (failed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

runRoleVerification().catch((err) => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
