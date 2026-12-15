// Student Types
export interface Student {
  id: string;
  studentId: string;
  fullName: string;
  fatherName: string;
  dateOfBirth: string;
  gender: "Male" | "Female" | "Other";
  profilePicture?: string;
  email: string;
  phone: string;
  address: string;
  class: string;
  section: string;
  admissionDate: string;
  previousSchool?: string;
  emergencyContact: string;
  status: "Active" | "Inactive" | "Graduated" | "Suspended";
  fees?: number;
}

// Teacher Types
export interface Teacher {
  id: string;
  teacherId: string;
  fullName: string;
  profilePicture?: string;
  gender: "Male" | "Female" | "Other";
  email: string;
  phone: string;
  address: string;
  qualification: string;
  subject: string;
  assignedClasses: string[];
  joiningDate: string;
  salary: number;
  employmentStatus: "Active" | "On Leave" | "Resigned" | "Retired";
}

// Class Types
export interface ClassRoom {
  id: string;
  className: string;
  section: string;
  classTeacher: string;
  classTeacherId: string;
  totalStudents: number;
  roomNumber: string;
  subjects: string[];
  capacity: number;
}

// Attendance Types
export type AttendanceStatus = "Present" | "Absent" | "Late" | "Leave";

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  class: string;
  section: string;
  date: string;
  status: AttendanceStatus;
  note?: string;
}

// Fee Types
export type PaymentStatus = "Paid" | "Pending" | "Partial";

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  class: string;
  feeMonth: string;
  tuitionFee: number;
  admissionFee: number;
  otherCharges: number;
  discount: number;
  totalAmount: number;
  paidAmount: number;
  remainingBalance: number;
  paymentDate?: string;
  paymentStatus: PaymentStatus;
  invoiceNumber: string;
}

// Exam Types
export interface Exam {
  id: string;
  examName: string;
  examType: "Monthly" | "Mid-Term" | "Final" | "Unit Test";
  classes: string[];
  subjects: string[];
  startDate: string;
  endDate: string;
  totalMarks: number;
  passingMarks: number;
  status: "Upcoming" | "Ongoing" | "Completed";
  description?: string;
}

export interface ExamSchedule {
  id: string;
  examId: string;
  examName: string;
  subject: string;
  class: string;
  date: string;
  startTime: string;
  endTime: string;
  room: string;
}

// Result Types
export interface Result {
  id: string;
  studentId: string;
  studentName: string;
  class: string;
  section: string;
  examId: string;
  examName: string;
  subjects: SubjectResult[];
  totalMarks: number;
  obtainedMarks: number;
  percentage: number;
  grade: string;
  status: "Pass" | "Fail";
}

export interface SubjectResult {
  subject: string;
  totalMarks: number;
  obtainedMarks: number;
  grade: string;
}

// Timetable Types
export interface TimetableEntry {
  id: string;
  class: string;
  section: string;
  day: string;
  period: number;
  subject: string;
  teacherId: string;
  teacherName: string;
  startTime: string;
  endTime: string;
  room: string;
}

// Notification Types
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  createdAt: string;
}

// Settings Types
export interface SchoolSettings {
  schoolName: string;
  schoolLogo?: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  academicYear: string;
  principalName: string;
  motto?: string;
}

// User Profile
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

// Dashboard Stats
export interface DashboardStats {
  totalStudents: number;
  totalTeachers: number;
  feesCollected: number;
  attendanceToday: number;
}
