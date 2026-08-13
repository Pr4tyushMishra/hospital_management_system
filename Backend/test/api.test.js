import http from 'http';
import app from '../src/app.js';
import db from '../src/config/db.js';
import env from '../src/config/env.js';

let server;
let baseUrl;

const request = (path, options = {}) => {
  return new Promise((resolve, reject) => {
    const url = new URL(path, baseUrl);
    const reqOptions = {
      method: options.method || 'GET',
      headers: options.headers || {},
    };

    const req = http.request(url, reqOptions, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => {
        let parsed = null;
        try {
          parsed = JSON.parse(body);
        } catch {
          parsed = body;
        }
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body: parsed,
        });
      });
    });

    req.on('error', reject);

    if (options.body) {
      req.write(typeof options.body === 'string' ? options.body : JSON.stringify(options.body));
    }
    req.end();
  });
};

const runTests = async () => {
  console.log('====================================================');
  console.log('   🧪 Starting HMS Backend API Integration Tests    ');
  console.log('====================================================');

  await db.connect();
  server = app.listen(0);
  const port = server.address().port;
  baseUrl = `http://127.0.0.1:${port}`;

  let passed = 0;
  let failed = 0;

  const assert = (condition, testName, detail = '') => {
    if (condition) {
      console.log(` ✅ PASS: ${testName}`);
      passed++;
    } else {
      console.error(` ❌ FAIL: ${testName} - ${detail}`);
      failed++;
    }
  };

  try {
    // 1. Health Check
    const resHealth = await request('/api/health');
    assert(resHealth.status === 200 && resHealth.body.success === true, '1. Health Check Endpoint');

    // 2. Public Departments
    const resDepts = await request('/api/departments');
    assert(resDepts.status === 200 && Array.isArray(resDepts.body.data), '2. Public Departments Endpoint');

    // 3. Public Doctors
    const resDocs = await request('/api/doctors');
    assert(resDocs.status === 200 && Array.isArray(resDocs.body.data), '3. Public Doctors Endpoint');

    // 4. Public Services
    const resServices = await request('/api/services');
    assert(resServices.status === 200 && Array.isArray(resServices.body.data), '4. Public Tariff Services Endpoint');

    // 5. Patient Self-Registration
    const testEmail = `patient.test.${Date.now()}@example.com`;
    const resReg = await request('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: {
        name: 'Test Automation Patient',
        email: testEmail,
        password: 'Password@123',
        phone: '+1 (555) 999-8888',
        gender: 'female',
        bloodGroup: 'B+',
      },
    });
    assert(
      resReg.status === 201 && resReg.body.data?.accessToken,
      '5. Patient Self-Registration (POST /api/auth/register)'
    );

    const patientToken = resReg.body.data?.accessToken;
    const patientRefreshToken = resReg.body.data?.refreshToken;

    // 6. Token Refresh
    const resRefresh = await request('/api/auth/refresh', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: { refreshToken: patientRefreshToken },
    });
    assert(
      resRefresh.status === 200 && resRefresh.body.data?.accessToken,
      '6. Refresh Token Exchange (POST /api/auth/refresh)'
    );

    // 7. RBAC Guard: Patient cannot access /api/users (403 Forbidden)
    const resForbidden = await request('/api/users', {
      headers: { Authorization: `Bearer ${patientToken}` },
    });
    assert(
      resForbidden.status === 403 && resForbidden.body.success === false,
      '7. Server-Side RBAC: Patient blocked from /api/users (403 Forbidden)'
    );

    // 8. Patient can fetch own profile
    const resMe = await request('/api/auth/me', {
      headers: { Authorization: `Bearer ${patientToken}` },
    });
    assert(
      resMe.status === 200 && resMe.body.data?.user?.email === testEmail,
      '8. Authenticated Identity Verification (GET /api/auth/me)'
    );

    // 9. Public Enquiry Submission (Contact Form)
    const resEnquiry = await request('/api/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: {
        name: 'John Prospect',
        email: 'john@example.com',
        subject: 'Robotic Surgery Inquiries',
        message: 'Inquiring about consultation availability for joint replacement surgery.',
      },
    });
    assert(
      resEnquiry.status === 201 && resEnquiry.body.success === true,
      '9. Contact Form Enquiry Ingestion (POST /api/enquiries)'
    );

    console.log('====================================================');
    console.log(`   🏁 Results: ${passed} Passed, ${failed} Failed    `);
    console.log('====================================================');
  } catch (error) {
    console.error('Test Execution Exception:', error);
  } finally {
    server.close();
    await db.disconnect();
    process.exit(failed > 0 ? 1 : 0);
  }
};

runTests();
