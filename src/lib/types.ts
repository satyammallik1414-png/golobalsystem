export type Role = 'admin' | 'teacher' | 'student' | 'hod';

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  collegeId: string;
  avatarUrl: string;
};

export type College = {
  id: string;
  name: string;
  data: string; // For the GenAI search
};

export type Student = {
  id: string;
  name: string;
  email: string;
  class: string;
  collegeId: string;
  avatarUrl: string;
};

export type Attendance = {
  id: string;
  studentId: string;
  date: string; // YYYY-MM-DD
  status: 'present' | 'absent';
};

export type HostelRoom = {
  id: string;
  roomNumber: string;
  hostelName: string;
  occupantId: string | null;
  collegeId: string;
};

export type Announcement = {
  id: string;
  title: string;
  content: string;
  date: string; // YYYY-MM-DD
  collegeId: string;
};

// New type for the admins created via the panel
export type AdminUser = {
  id: string;
  name: string;
  email: string;
  department: string;
  collegeId: string;
  createdAt: any; // Firestore timestamp
};

export type Complaint = {
    id: string;
    userId: string;
    date: string; // YYYY-MM-DD
    category: string;
    subject: string;
    details: string;
    status: 'Pending' | 'In Progress' | 'Resolved';
    response?: string;
};
