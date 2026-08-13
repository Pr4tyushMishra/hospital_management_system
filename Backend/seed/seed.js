import mongoose from 'mongoose';
import env from '../src/config/env.js';
import { ALL_PERMISSIONS, ROLES } from '../src/config/constants.js';
import User from '../src/models/User.js';
import Patient from '../src/models/Patient.js';
import Doctor from '../src/models/Doctor.js';
import Department from '../src/models/Department.js';
import Service from '../src/models/Service.js';
import Appointment from '../src/models/Appointment.js';
import Invoice from '../src/models/Invoice.js';
import Notice from '../src/models/Notice.js';
import Faq from '../src/models/Faq.js';
import Setting from '../src/models/Setting.js';

const seedDatabase = async () => {
  try {
    console.log('[Seeder] Connecting to MongoDB at', env.MONGO_URI);
    await mongoose.connect(env.MONGO_URI);
    console.log('[Seeder] Connected successfully. Beginning idempotent database seeding...');

    // 1. Seed Users (Super Admin, Admin, Patient)
    console.log('[Seeder] 1/7 Seeding System Users...');

    // Super Admin
    let superAdmin = await User.findOne({ email: 'superadmin@demo.com' });
    if (!superAdmin) {
      superAdmin = new User({
        name: 'Dr. Sarah Jenkins (Super Admin)',
        email: 'superadmin@demo.com',
        phone: '+1 (555) 019-9001',
        passwordHash: env.SEED_SUPERADMIN_PASSWORD,
        role: ROLES.SUPER_ADMIN,
        permissions: ALL_PERMISSIONS,
        status: 'active',
      });
      await superAdmin.save();
      console.log(' -> Created Super Admin: superadmin@demo.com');
    }

    // Admin / Staff
    let admin = await User.findOne({ email: 'admin@demo.com' });
    if (!admin) {
      admin = new User({
        name: 'Michael Chang (Head Nurse & Admin)',
        email: 'admin@demo.com',
        phone: '+1 (555) 019-9002',
        passwordHash: env.SEED_ADMIN_PASSWORD,
        role: ROLES.ADMIN,
        permissions: ALL_PERMISSIONS,
        status: 'active',
      });
      await admin.save();
      console.log(' -> Created Admin/Staff: admin@demo.com');
    }

    // Patient
    let patientUser = await User.findOne({ email: 'patient@demo.com' });
    if (!patientUser) {
      patientUser = new User({
        name: 'Jane Doe',
        email: 'patient@demo.com',
        phone: '+1 (555) 019-9003',
        passwordHash: env.SEED_PATIENT_PASSWORD,
        role: ROLES.PATIENT,
        permissions: [],
        status: 'active',
      });
      await patientUser.save();
      console.log(' -> Created Patient User: patient@demo.com');
    }

    // Patient Profile
    let patient = await Patient.findOne({ userId: patientUser._id });
    if (!patient) {
      patient = new Patient({
        userId: patientUser._id,
        patientId: 'PT-1001',
        name: 'Jane Doe',
        email: 'patient@demo.com',
        phone: '+1 (555) 019-9003',
        dob: '1992-05-14',
        gender: 'female',
        bloodGroup: 'O+',
        address: '742 Evergreen Terrace, Springfield, IL',
        emergencyContact: {
          name: 'Robert Doe',
          phone: '+1 (555) 019-9099',
          relationship: 'Spouse',
        },
        allergies: ['Penicillin'],
        medicalHistory: ['Asthma (Mild)'],
      });
      await patient.save();
      console.log(' -> Created Patient Profile: PT-1001');
    }

    // 2. Seed Departments
    console.log('[Seeder] 2/7 Seeding Clinical Departments...');
    const departmentsData = [
      {
        name: 'Cardiovascular Sciences & Surgery',
        code: 'CARDIO',
        description: 'Comprehensive adult and pediatric cardiac surgery, coronary interventions, and arrhythmias.',
        icon: 'HeartPulse',
        headDoctor: 'Dr. Evelyn Reed',
        doctorCount: 8,
        treatments: ['Coronary Angiography', 'Valve Replacement', 'Pacemaker Implantation', 'Echocardiography'],
        image: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=800&auto=format&fit=crop&q=80',
      },
      {
        name: 'Neurology & Neurosurgery',
        code: 'NEURO',
        description: 'Pioneering treatments for stroke, epilepsy, neuro-oncology, complex spine disorders, and Parkinson.',
        icon: 'Brain',
        headDoctor: 'Dr. Marcus Vance',
        doctorCount: 6,
        treatments: ['Deep Brain Stimulation', 'Microsurgical Clipping', 'Spinal Fusion', 'EMG/EEG Testing'],
        image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800&auto=format&fit=crop&q=80',
      },
      {
        name: 'Pediatrics & Neonatal ICU',
        code: 'PED',
        description: 'Specialized 24/7 child healthcare, neonatal intensive care, pediatric surgeries, and vaccinations.',
        icon: 'Baby',
        headDoctor: 'Dr. Sophia Lin',
        doctorCount: 10,
        treatments: ['Level IV NICU Care', 'Pediatric Cardiology', 'Developmental Screening', 'Immunization'],
        image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=80',
      },
      {
        name: 'Orthopedics & Joint Replacement',
        code: 'ORTHO',
        description: 'Robotic knee/hip replacements, sports injury arthroscopy, and complex trauma reconstruction.',
        icon: 'Bone',
        headDoctor: 'Dr. James Wilson',
        doctorCount: 7,
        treatments: ['Robotic Total Knee Replacement', 'Rotator Cuff Repair', 'Spine Arthroscopy', 'Bone Grafting'],
        image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&auto=format&fit=crop&q=80',
      },
      {
        name: 'Comprehensive Cancer Institute',
        code: 'ONCO',
        description: 'Multidisciplinary tumor board, precision immunotherapy, target chemotherapy, and linear accelerators.',
        icon: 'ShieldAlert',
        headDoctor: 'Dr. Elena Rostova',
        doctorCount: 5,
        treatments: ['Precision Chemotherapy', 'Radiation Oncology', 'Bone Marrow Transplant', 'Surgical Oncology'],
        image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&auto=format&fit=crop&q=80',
      },
    ];

    const savedDepartments = [];
    for (const d of departmentsData) {
      let dept = await Department.findOne({ code: d.code });
      if (!dept) {
        dept = new Department(d);
        await dept.save();
      }
      savedDepartments.push(dept);
    }
    console.log(` -> Synced ${savedDepartments.length} clinical departments.`);

    // 3. Seed Doctors
    console.log('[Seeder] 3/7 Seeding Attending Physicians & Specialists...');
    const doctorsData = [
      {
        name: 'Dr. Evelyn Reed',
        email: 'dr.reed@carepulse.org',
        phone: '+1 (555) 018-7711',
        departmentId: savedDepartments[0]._id,
        departmentName: savedDepartments[0].name,
        specialization: 'Senior Interventional Cardiologist',
        qualification: 'MD, FACC, FSCAI (Harvard Medical)',
        experience: 18,
        consultationFee: 200,
        rating: 4.9,
        reviewCount: 342,
        bio: 'Chief of Cardiology specializing in minimally invasive transcatheter valve replacement and acute coronary syndrome.',
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&auto=format&fit=crop&q=80',
      },
      {
        name: 'Dr. Marcus Vance',
        email: 'dr.vance@carepulse.org',
        phone: '+1 (555) 018-7722',
        departmentId: savedDepartments[1]._id,
        departmentName: savedDepartments[1].name,
        specialization: 'Director of Neurosurgery & Spine',
        qualification: 'MD, PhD, FAANS (Johns Hopkins)',
        experience: 22,
        consultationFee: 250,
        rating: 5.0,
        reviewCount: 418,
        bio: 'Pioneered robotic navigation for microvascular decompression and cranial tumor resections.',
        avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&auto=format&fit=crop&q=80',
      },
      {
        name: 'Dr. Sophia Lin',
        email: 'dr.lin@carepulse.org',
        phone: '+1 (555) 018-7733',
        departmentId: savedDepartments[2]._id,
        departmentName: savedDepartments[2].name,
        specialization: 'Head of Pediatric Intensive Care',
        qualification: 'MD, FAAP (Stanford Medicine)',
        experience: 14,
        consultationFee: 160,
        rating: 4.8,
        reviewCount: 290,
        bio: 'Passionate advocate for pediatric emergency medicine, congenital cardiac stabilization, and neonatal nutrition.',
        avatar: 'https://images.unsplash.com/photo-1594824813570-87b322a36371?w=400&auto=format&fit=crop&q=80',
      },
      {
        name: 'Dr. James Wilson',
        email: 'dr.wilson@carepulse.org',
        phone: '+1 (555) 018-7744',
        departmentId: savedDepartments[3]._id,
        departmentName: savedDepartments[3].name,
        specialization: 'Chief Orthopedic Surgeon',
        qualification: 'MS (Ortho), MCh, FRCS (Oxford)',
        experience: 19,
        consultationFee: 180,
        rating: 4.9,
        reviewCount: 512,
        bio: 'Specialist in robotic total joint arthroplasty, complex trauma reconstruction, and Olympic sports medicine.',
        avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&auto=format&fit=crop&q=80',
      },
      {
        name: 'Dr. Elena Rostova',
        email: 'dr.rostova@carepulse.org',
        phone: '+1 (555) 018-7755',
        departmentId: savedDepartments[4]._id,
        departmentName: savedDepartments[4].name,
        specialization: 'Lead Medical Oncologist',
        qualification: 'MD, ESMO Certified (Karolinska)',
        experience: 16,
        consultationFee: 220,
        rating: 4.9,
        reviewCount: 215,
        bio: 'Leading clinical trials on targeted immune-checkpoint inhibitors and personalized biomarker therapies.',
        avatar: 'https://images.unsplash.com/photo-1622902046580-2b47f47f5471?w=400&auto=format&fit=crop&q=80',
      },
    ];

    const savedDoctors = [];
    for (const docData of doctorsData) {
      let doc = await Doctor.findOne({ email: docData.email });
      if (!doc) {
        doc = new Doctor(docData);
        await doc.save();
      }
      savedDoctors.push(doc);
    }
    console.log(` -> Synced ${savedDoctors.length} doctors.`);

    // 4. Seed Tariff Services
    console.log('[Seeder] 4/7 Seeding Tariff Catalog & Procedures...');
    const servicesData = [
      { name: '12-Lead Electrocardiogram (ECG)', price: 45, category: 'Cardiology', description: 'Comprehensive cardiac rhythm and ischemic analysis.' },
      { name: '3T High-Resolution Brain MRI', price: 450, category: 'Imaging', description: 'Advanced structural and diffusion magnetic resonance imaging.' },
      { name: 'Complete Metabolic & Blood Panel', price: 65, category: 'Laboratory', description: 'Complete hemogram, renal, hepatic, and lipid profile.' },
      { name: 'Chest CT Angiography (64-Slice)', price: 380, category: 'Imaging', description: 'Contrast-enhanced pulmonary and thoracic vascular scan.' },
      { name: 'Whole Abdomen & Pelvis Ultrasound', price: 120, category: 'Diagnostics', description: 'High-frequency sonography of abdominal organs.' },
      { name: '2D Color Doppler Echocardiogram', price: 175, category: 'Cardiology', description: 'Hemodynamic cardiac chamber and valve flow analysis.' },
    ];

    for (const s of servicesData) {
      let srv = await Service.findOne({ name: s.name });
      if (!srv) {
        srv = new Service(s);
        await srv.save();
      }
    }

    // 5. Seed Sample Appointments
    console.log('[Seeder] 5/7 Seeding Sample Appointments...');
    const today = new Date().toISOString().split('T')[0];
    const existingApt = await Appointment.findOne({ patientId: patient._id });
    if (!existingApt) {
      const apt1 = new Appointment({
        patientId: patient._id,
        patientName: patient.name,
        doctorId: savedDoctors[0]._id,
        doctorName: savedDoctors[0].name,
        departmentId: savedDepartments[0]._id,
        departmentName: savedDepartments[0].name,
        appointmentDate: today,
        slot: '10:00 AM',
        reason: 'Recurrent chest heaviness and hypertension follow-up.',
        status: 'confirmed',
        createdBy: patientUser._id,
      });
      await apt1.save();

      // Seed invoice for appointment
      const invoice = new Invoice({
        invoiceNumber: 'INV-2026-1001',
        patientId: patient._id,
        patientName: patient.name,
        appointmentId: apt1._id,
        items: [
          { description: 'Specialist Consultation — Dr. Evelyn Reed', amount: 200 },
          { description: '12-Lead Electrocardiogram (ECG)', amount: 45 },
        ],
        subtotal: 245,
        tax: 19.6,
        discount: 0,
        total: 264.6,
        paymentStatus: 'unpaid',
        paymentMethod: 'Credit Card',
      });
      await invoice.save();

      apt1.invoiceId = invoice._id;
      await apt1.save();
    }

    // 6. Seed Notices & FAQs
    console.log('[Seeder] 6/7 Seeding Notices & FAQs...');
    const noticesData = [
      {
        title: 'New Robotic Da Vinci Surgical Suite Operational',
        content: 'CarePulse Hospital is proud to announce the commissioning of the 4th generation Da Vinci Xi Robotic surgical system for urology and gynecology procedures.',
        category: 'Clinical',
        priority: 'high',
      },
      {
        title: 'Free Community Cardiology Screening Camp',
        content: 'Join our free cardiovascular check-up camp this Saturday from 8 AM to 2 PM at the Main Outpatient Auditorium. Free ECG and blood sugar tests for seniors.',
        category: 'Camp',
        priority: 'normal',
      },
    ];
    for (const n of noticesData) {
      let not = await Notice.findOne({ title: n.title });
      if (!not) {
        not = new Notice(n);
        await not.save();
      }
    }

    const faqsData = [
      {
        question: 'How do I schedule an outpatient consultation?',
        answer: 'You can book online 24/7 through our Book Appointment portal by choosing your preferred department, doctor, and convenient time slot.',
        category: 'Appointments',
      },
      {
        question: 'Which health insurance policies are accepted?',
        answer: 'CarePulse partners with over 45 major health insurance networks and TPAs for cashless hospitalization and outpatient coverage.',
        category: 'Insurance',
      },
      {
        question: 'What is the appointment cancellation policy?',
        answer: 'Appointments can be cancelled or rescheduled with zero penalty up to 4 hours prior to the scheduled consultation time.',
        category: 'Appointments',
      },
    ];
    for (const f of faqsData) {
      let faq = await Faq.findOne({ question: f.question });
      if (!faq) {
        faq = new Faq(f);
        await faq.save();
      }
    }

    // 7. Seed Settings
    console.log('[Seeder] 7/7 Seeding System Parameters...');
    await Setting.findOneAndUpdate(
      { key: 'hospitalName' },
      { key: 'hospitalName', value: 'CarePulse Super Specialty Hospital & Research Institute' },
      { upsert: true }
    );
    await Setting.findOneAndUpdate(
      { key: 'taxRatePercent' },
      { key: 'taxRatePercent', value: 8 },
      { upsert: true }
    );
    await Setting.findOneAndUpdate(
      { key: 'cancellationCutoffHours' },
      { key: 'cancellationCutoffHours', value: 4 },
      { upsert: true }
    );

    console.log('====================================================');
    console.log('   ✅ CarePulse HMS Database Seeding Completed!     ');
    console.log('====================================================');
    console.log('Demo Credentials:');
    console.log(' - Super Admin: superadmin@demo.com | Admin@123456');
    console.log(' - Admin/Staff: admin@demo.com      | Admin@123456');
    console.log(' - Patient:     patient@demo.com    | Patient@123456');
    console.log('====================================================');

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('[Seeder] Error during database seeding:', error);
    process.exit(1);
  }
};

seedDatabase();
