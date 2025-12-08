import type { College, User, Student, Attendance, HostelRoom, Announcement, Complaint } from './types';

export const MOCK_COLLEGES: College[] = [
  { 
    id: 'c1', 
    name: 'Quantum University', 
    data: "Welcome to Quantum University. Established in 2005, we are a leading institution in science and technology. Our semester starts on September 1st. The main library is open from 9 AM to 9 PM on weekdays. Exam period for the fall semester is from December 10th to December 20th. Hostel move-in day is August 28th. For IT support, please email support@qu.edu." 
  },
  { 
    id: 'c2', 
    name: 'Starlight Academy of Arts', 
    data: "Welcome to the Starlight Academy of Arts, where creativity shines. Our academic year begins on August 25th. Studio access is 24/7 for all registered students. The annual art exhibition is scheduled for May 15th. All students must complete a safety orientation before using the workshops. For enrollment questions, contact admissions@starlight.edu."
  },
];

export const MOCK_USERS: User[] = [
  // --- Quantum University Users ---
  { id: 'u1', name: 'Dr. Evelyn Reed', email: 'admin@qu.edu', role: 'admin', collegeId: 'c1', avatarUrl: 'https://picsum.photos/seed/u1/100/100' },
  { id: 'u2', name: 'Prof. Alan Grant', email: 'teacher@qu.edu', role: 'teacher', collegeId: 'c1', avatarUrl: 'https://picsum.photos/seed/u2/100/100' },
  { id: 'u3', name: 'Alex Johnson', email: 'student@qu.edu', role: 'student', collegeId: 'c1', avatarUrl: 'https://picsum.photos/seed/u3/100/100' },

  // --- Starlight Academy Users ---
  { id: 'u4', name: 'Director Iris West', email: 'admin@starlight.edu', role: 'admin', collegeId: 'c2', avatarUrl: 'https://picsum.photos/seed/u4/100/100' },
  { id: 'u5', name: 'Mr. Leo Fitz', email: 'teacher@starlight.edu', role: 'teacher', collegeId: 'c2', avatarUrl: 'https://picsum.photos/seed/u5/100/100' },
  { id: 'u6', name: 'Casey Becker', email: 'student@starlight.edu', role: 'student', collegeId: 'c2', avatarUrl: 'https://picsum.photos/seed/u6/100/100' },
];

export const MOCK_STUDENTS: Student[] = [
  // Quantum University Students
  { id: 's1', name: 'Alex Johnson', email: 'student@qu.edu', class: 'Physics 101', collegeId: 'c1', avatarUrl: 'https://picsum.photos/seed/s1/100/100' },
  { id: 's2', name: 'Maria Garcia', email: 'maria@qu.edu', class: 'Physics 101', collegeId: 'c1', avatarUrl: 'https://picsum.photos/seed/s2/100/100' },
  { id: 's3', name: 'Sam Wilson', email: 'sam@qu.edu', class: 'Chemistry 101', collegeId: 'c1', avatarUrl: 'https://picsum.photos/seed/s3/100/100' },
  { id: 's4', name: 'Brie Larson', email: 'brie@qu.edu', class: 'Chemistry 101', collegeId: 'c1', avatarUrl: 'https://picsum.photos/seed/s4/100/100' },
  // Starlight Academy Students
  { id: 's5', name: 'Casey Becker', email: 'student@starlight.edu', class: 'Sculpture I', collegeId: 'c2', avatarUrl: 'https://picsum.photos/seed/s5/100/100' },
  { id: 's6', name: 'Peter Parker', email: 'peter@starlight.edu', class: 'Photography I', collegeId: 'c2', avatarUrl: 'https://picsum.photos/seed/s6/100/100' },
];

export const MOCK_ATTENDANCE: Attendance[] = [
  { id: 'a1', studentId: 's1', date: '2023-10-01', status: 'present' },
  { id: 'a2', studentId: 's1', date: '2023-10-02', status: 'present' },
  { id: 'a3', studentId: 's1', date: '2023-10-03', status: 'absent' },
  { id: 'a4', studentId: 's2', date: '2023-10-01', status: 'present' },
  { id: 'a5', studentId: 's5', date: '2023-10-01', status: 'present' },
];

export const MOCK_HOSTEL_ROOMS: HostelRoom[] = [
  // Quantum University Hostels
  { id: 'h1', roomNumber: 'A-101', hostelName: 'Phoenix Hall', occupantId: 's1', collegeId: 'c1' },
  { id: 'h2', roomNumber: 'A-102', hostelName: 'Phoenix Hall', occupantId: 's2', collegeId: 'c1' },
  { id: 'h3', roomNumber: 'B-205', hostelName: 'Griffin Tower', occupantId: null, collegeId: 'c1' },
  // Starlight Academy Hostels
  { id: 'h4', roomNumber: '10A', hostelName: 'Orion House', occupantId: 's5', collegeId: 'c2' },
  { id: 'h5', roomNumber: '10B', hostelName: 'Orion House', occupantId: null, collegeId: 'c2' },
];

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann1',
    collegeId: 'c1',
    title: 'Mid-term Exam Schedule',
    content: 'The mid-term examination schedule for all departments has been published on the university website. Please check your respective department\'s page for details.',
    date: '2024-10-15',
  },
  {
    id: 'ann2',
    collegeId: 'c1',
    title: 'Library Closure for Maintenance',
    content: 'The main library will be closed this weekend (October 19-20) for annual maintenance and system upgrades. The e-library will remain accessible.',
    date: '2024-10-14',
  },
  {
    id: 'ann3',
    collegeId: 'c2',
    title: 'Annual Art Gala - Submissions Open',
    content: 'Submissions for the Annual Art Gala are now open. All students are encouraged to submit their best work. The deadline is November 5th. See the student portal for submission guidelines.',
    date: '2024-10-12',
  },
];

export const MOCK_COMPLAINTS: Complaint[] = [
    {
        id: 'comp1',
        userId: 'u3', // Alex Johnson
        date: '2024-09-28',
        category: 'hostel',
        subject: 'Wi-Fi not working in B-Block',
        details: 'The Wi-Fi connectivity in B-Block has been unstable for the past three days. It disconnects frequently, making it difficult to attend online classes.',
        status: 'In Progress',
        response: 'Our IT team is aware of the issue and is working on a fix. We expect it to be resolved within 48 hours. We apologize for the inconvenience.'
    },
    {
        id: 'comp2',
        userId: 'u3', // Alex Johnson
        date: '2024-09-15',
        category: 'academic',
        subject: 'Incorrect grade for Physics mid-term',
        details: 'I believe there has been a miscalculation in my Physics mid-term grade. Could you please re-evaluate my paper?',
        status: 'Resolved',
        response: 'Your paper was re-evaluated, and a correction has been made. Your updated grade is now reflected in the portal.'
    },
    {
        id: 'comp3',
        userId: 'u6', // Casey Becker
        date: '2024-10-01',
        category: 'infrastructure',
        subject: 'Broken easel in Studio 3',
        details: 'One of the main easels in Studio 3 is broken and unusable.',
        status: 'Pending',
    },
];
