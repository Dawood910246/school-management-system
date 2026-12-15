import {
  Student,
  Teacher,
  ClassRoom,
  AttendanceRecord,
  FeeRecord,
  Exam,
  ExamSchedule,
  Result,
  TimetableEntry,
  Notification,
  SchoolSettings,
} from "@/types";

export const CLASSES = [
  "Class 1", "Class 2", "Class 3", "Class 4", "Class 5",
  "Class 6", "Class 7", "Class 8", "Class 9", "Class 10",
  "Class 11", "Class 12",
];

export const SECTIONS = ["A", "B", "C", "D"];

export const SUBJECTS = [
  "Mathematics", "English", "Urdu", "Science", "Social Studies",
  "Islamic Studies", "Computer Science", "Physics", "Chemistry",
  "Biology", "History", "Geography", "Pak Studies",
];

export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export const mockStudents: Student[] = [
  {
    id: "1", studentId: "STU-2024-001", fullName: "Ahmed Ali Khan",
    fatherName: "Ali Khan", dateOfBirth: "2010-03-15", gender: "Male",
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed`,
    email: "ahmed.ali@school.edu.pk", phone: "0300-1234567",
    address: "House 12, Street 5, F-7/1, Islamabad", class: "Class 8",
    section: "A", admissionDate: "2020-04-01", previousSchool: "City Public School",
    emergencyContact: "0321-7654321", status: "Active", fees: 5500,
  },
  {
    id: "2", studentId: "STU-2024-002", fullName: "Fatima Zahra",
    fatherName: "Muhammad Zahra", dateOfBirth: "2011-07-22", gender: "Female",
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima`,
    email: "fatima.zahra@school.edu.pk", phone: "0311-2345678",
    address: "House 45, Block C, DHA Phase 2, Lahore", class: "Class 7",
    section: "B", admissionDate: "2021-04-01",
    emergencyContact: "0333-8765432", status: "Active", fees: 5000,
  },
  {
    id: "3", studentId: "STU-2024-003", fullName: "Usman Tariq",
    fatherName: "Tariq Mehmood", dateOfBirth: "2009-11-05", gender: "Male",
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=Usman`,
    email: "usman.tariq@school.edu.pk", phone: "0345-3456789",
    address: "Flat 7B, Askari Apartments, Karachi", class: "Class 9",
    section: "A", admissionDate: "2019-04-01", previousSchool: "Beacon Light School",
    emergencyContact: "0312-9876543", status: "Active", fees: 6000,
  },
  {
    id: "4", studentId: "STU-2024-004", fullName: "Ayesha Siddiqui",
    fatherName: "Siddiqui Rasheed", dateOfBirth: "2012-01-30", gender: "Female",
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=Ayesha`,
    email: "ayesha.s@school.edu.pk", phone: "0322-4567890",
    address: "Plot 23, Model Town, Faisalabad", class: "Class 6",
    section: "C", admissionDate: "2022-04-01",
    emergencyContact: "0344-6543210", status: "Active", fees: 4800,
  },
  {
    id: "5", studentId: "STU-2024-005", fullName: "Bilal Hussain",
    fatherName: "Hussain Shah", dateOfBirth: "2008-09-18", gender: "Male",
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=Bilal`,
    email: "bilal.h@school.edu.pk", phone: "0333-5678901",
    address: "House 88, Gulberg III, Lahore", class: "Class 10",
    section: "B", admissionDate: "2018-04-01", previousSchool: "Lahore Grammar School",
    emergencyContact: "0301-5432109", status: "Active", fees: 6500,
  },
  {
    id: "6", studentId: "STU-2024-006", fullName: "Zainab Malik",
    fatherName: "Malik Farhan", dateOfBirth: "2010-05-12", gender: "Female",
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=Zainab`,
    email: "zainab.m@school.edu.pk", phone: "0344-6789012",
    address: "Street 3, G-9/4, Islamabad", class: "Class 8",
    section: "B", admissionDate: "2020-04-01",
    emergencyContact: "0323-4321098", status: "Active", fees: 5500,
  },
  {
    id: "7", studentId: "STU-2024-007", fullName: "Omar Farooq",
    fatherName: "Farooq Ahmad", dateOfBirth: "2011-12-28", gender: "Male",
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=Omar`,
    email: "omar.f@school.edu.pk", phone: "0355-7890123",
    address: "House 56, Clifton Block 4, Karachi", class: "Class 7",
    section: "A", admissionDate: "2021-04-01",
    emergencyContact: "0315-3210987", status: "Active", fees: 5000,
  },
  {
    id: "8", studentId: "STU-2024-008", fullName: "Hira Baig",
    fatherName: "Baig Khalid", dateOfBirth: "2009-04-17", gender: "Female",
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=Hira`,
    email: "hira.b@school.edu.pk", phone: "0366-8901234",
    address: "Flat 12, Askari Tower, Rawalpindi", class: "Class 9",
    section: "C", admissionDate: "2019-04-01",
    emergencyContact: "0306-2109876", status: "Inactive", fees: 6000,
  },
  {
    id: "9", studentId: "STU-2024-009", fullName: "Kamran Iqbal",
    fatherName: "Iqbal Nazir", dateOfBirth: "2012-08-03", gender: "Male",
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=Kamran`,
    email: "kamran.i@school.edu.pk", phone: "0377-9012345",
    address: "House 34, Valencia Town, Lahore", class: "Class 6",
    section: "A", admissionDate: "2022-04-01",
    emergencyContact: "0397-1098765", status: "Active", fees: 4800,
  },
  {
    id: "10", studentId: "STU-2024-010", fullName: "Nadia Rahman",
    fatherName: "Rahman Qureshi", dateOfBirth: "2008-02-14", gender: "Female",
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=Nadia`,
    email: "nadia.r@school.edu.pk", phone: "0388-0123456",
    address: "House 67, Hayatabad Phase 1, Peshawar", class: "Class 10",
    section: "A", admissionDate: "2018-04-01",
    emergencyContact: "0388-0987654", status: "Active", fees: 6500,
  },
  {
    id: "11", studentId: "STU-2024-011", fullName: "Hamza Sheikh",
    fatherName: "Sheikh Naseer", dateOfBirth: "2013-06-20", gender: "Male",
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=Hamza`,
    email: "hamza.s@school.edu.pk", phone: "0399-1234560",
    address: "House 90, Johar Town, Lahore", class: "Class 5",
    section: "B", admissionDate: "2023-04-01",
    emergencyContact: "0399-9876540", status: "Active", fees: 4500,
  },
  {
    id: "12", studentId: "STU-2024-012", fullName: "Sara Javed",
    fatherName: "Javed Anwar", dateOfBirth: "2007-10-09", gender: "Female",
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=Sara`,
    email: "sara.j@school.edu.pk", phone: "0310-2345670",
    address: "Plot 15, Gulshan-e-Iqbal, Karachi", class: "Class 11",
    section: "A", admissionDate: "2017-04-01",
    emergencyContact: "0320-8765430", status: "Active", fees: 7000,
  },
];

export const mockTeachers: Teacher[] = [
  {
    id: "1", teacherId: "TCH-2024-001", fullName: "Dr. Muhammad Rafiq",
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=Rafiq`,
    gender: "Male", email: "m.rafiq@school.edu.pk", phone: "0300-1111111",
    address: "House 5, Street 10, F-6/2, Islamabad",
    qualification: "PhD Mathematics", subject: "Mathematics",
    assignedClasses: ["Class 9", "Class 10", "Class 11"],
    joiningDate: "2015-08-01", salary: 85000,
    employmentStatus: "Active",
  },
  {
    id: "2", teacherId: "TCH-2024-002", fullName: "Ms. Sana Khalid",
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=Sana`,
    gender: "Female", email: "s.khalid@school.edu.pk", phone: "0311-2222222",
    address: "House 22, Gulberg II, Lahore",
    qualification: "M.Ed English", subject: "English",
    assignedClasses: ["Class 7", "Class 8", "Class 9"],
    joiningDate: "2018-08-01", salary: 70000,
    employmentStatus: "Active",
  },
  {
    id: "3", teacherId: "TCH-2024-003", fullName: "Mr. Asif Mahmood",
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=Asif`,
    gender: "Male", email: "a.mahmood@school.edu.pk", phone: "0322-3333333",
    address: "Flat 3A, Block B, North Nazimabad, Karachi",
    qualification: "M.Sc Physics", subject: "Physics",
    assignedClasses: ["Class 10", "Class 11", "Class 12"],
    joiningDate: "2017-08-01", salary: 75000,
    employmentStatus: "Active",
  },
  {
    id: "4", teacherId: "TCH-2024-004", fullName: "Ms. Rabia Noor",
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=Rabia`,
    gender: "Female", email: "r.noor@school.edu.pk", phone: "0333-4444444",
    address: "House 44, Defence Housing, Faisalabad",
    qualification: "M.Sc Chemistry", subject: "Chemistry",
    assignedClasses: ["Class 9", "Class 10", "Class 12"],
    joiningDate: "2019-08-01", salary: 68000,
    employmentStatus: "Active",
  },
  {
    id: "5", teacherId: "TCH-2024-005", fullName: "Mr. Tariq Mehmood",
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=Tariq`,
    gender: "Male", email: "t.mehmood@school.edu.pk", phone: "0344-5555555",
    address: "Street 7, G-10/1, Islamabad",
    qualification: "M.A Urdu", subject: "Urdu",
    assignedClasses: ["Class 6", "Class 7", "Class 8"],
    joiningDate: "2016-08-01", salary: 65000,
    employmentStatus: "Active",
  },
  {
    id: "6", teacherId: "TCH-2024-006", fullName: "Ms. Amna Butt",
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=Amna`,
    gender: "Female", email: "a.butt@school.edu.pk", phone: "0355-6666666",
    address: "House 77, Cavalry Ground, Lahore",
    qualification: "M.Sc Computer Science", subject: "Computer Science",
    assignedClasses: ["Class 8", "Class 9", "Class 10"],
    joiningDate: "2020-08-01", salary: 72000,
    employmentStatus: "Active",
  },
  {
    id: "7", teacherId: "TCH-2024-007", fullName: "Mr. Nasir Ali",
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=Nasir`,
    gender: "Male", email: "n.ali@school.edu.pk", phone: "0366-7777777",
    address: "Plot 9, Phase 5, DHA, Karachi",
    qualification: "M.A History", subject: "History",
    assignedClasses: ["Class 6", "Class 7"],
    joiningDate: "2021-08-01", salary: 60000,
    employmentStatus: "On Leave",
  },
  {
    id: "8", teacherId: "TCH-2024-008", fullName: "Ms. Huma Saqib",
    profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=Huma`,
    gender: "Female", email: "h.saqib@school.edu.pk", phone: "0377-8888888",
    address: "House 15, Bahria Town, Rawalpindi",
    qualification: "M.Sc Biology", subject: "Biology",
    assignedClasses: ["Class 9", "Class 10", "Class 11", "Class 12"],
    joiningDate: "2017-08-01", salary: 73000,
    employmentStatus: "Active",
  },
];

export const mockClasses: ClassRoom[] = [
  { id: "1", className: "Class 6", section: "A", classTeacher: "Mr. Tariq Mehmood", classTeacherId: "5", totalStudents: 32, roomNumber: "101", subjects: ["Mathematics", "English", "Urdu", "Science", "Social Studies", "Islamic Studies"], capacity: 40 },
  { id: "2", className: "Class 7", section: "A", classTeacher: "Ms. Sana Khalid", classTeacherId: "2", totalStudents: 35, roomNumber: "102", subjects: ["Mathematics", "English", "Urdu", "Science", "Social Studies", "Islamic Studies"], capacity: 40 },
  { id: "3", className: "Class 7", section: "B", classTeacher: "Mr. Nasir Ali", classTeacherId: "7", totalStudents: 30, roomNumber: "103", subjects: ["Mathematics", "English", "Urdu", "Science", "Social Studies", "Islamic Studies"], capacity: 40 },
  { id: "4", className: "Class 8", section: "A", classTeacher: "Dr. Muhammad Rafiq", classTeacherId: "1", totalStudents: 38, roomNumber: "201", subjects: ["Mathematics", "English", "Urdu", "Science", "Computer Science"], capacity: 40 },
  { id: "5", className: "Class 8", section: "B", classTeacher: "Ms. Amna Butt", classTeacherId: "6", totalStudents: 33, roomNumber: "202", subjects: ["Mathematics", "English", "Urdu", "Science", "Computer Science"], capacity: 40 },
  { id: "6", className: "Class 9", section: "A", classTeacher: "Mr. Asif Mahmood", classTeacherId: "3", totalStudents: 36, roomNumber: "203", subjects: ["Mathematics", "English", "Urdu", "Physics", "Chemistry", "Biology", "Computer Science"], capacity: 40 },
  { id: "7", className: "Class 10", section: "A", classTeacher: "Ms. Rabia Noor", classTeacherId: "4", totalStudents: 34, roomNumber: "301", subjects: ["Mathematics", "English", "Urdu", "Physics", "Chemistry", "Biology"], capacity: 40 },
  { id: "8", className: "Class 10", section: "B", classTeacher: "Ms. Huma Saqib", classTeacherId: "8", totalStudents: 29, roomNumber: "302", subjects: ["Mathematics", "English", "Urdu", "Physics", "Chemistry", "Biology"], capacity: 40 },
];

export const mockAttendance: AttendanceRecord[] = [
  { id: "1", studentId: "1", studentName: "Ahmed Ali Khan", class: "Class 8", section: "A", date: "2026-12-11", status: "Present" },
  { id: "2", studentId: "2", studentName: "Fatima Zahra", class: "Class 7", section: "B", date: "2026-12-11", status: "Present" },
  { id: "3", studentId: "3", studentName: "Usman Tariq", class: "Class 9", section: "A", date: "2026-12-11", status: "Absent" },
  { id: "4", studentId: "4", studentName: "Ayesha Siddiqui", class: "Class 6", section: "C", date: "2026-12-11", status: "Late" },
  { id: "5", studentId: "5", studentName: "Bilal Hussain", class: "Class 10", section: "B", date: "2026-12-11", status: "Present" },
  { id: "6", studentId: "6", studentName: "Zainab Malik", class: "Class 8", section: "B", date: "2026-12-11", status: "Present" },
  { id: "7", studentId: "7", studentName: "Omar Farooq", class: "Class 7", section: "A", date: "2026-12-11", status: "Leave" },
  { id: "8", studentId: "8", studentName: "Hira Baig", class: "Class 9", section: "C", date: "2026-12-11", status: "Present" },
];

export const mockFees: FeeRecord[] = [
  { id: "1", studentId: "1", studentName: "Ahmed Ali Khan", class: "Class 8", feeMonth: "December 2026", tuitionFee: 5000, admissionFee: 0, otherCharges: 500, discount: 0, totalAmount: 5500, paidAmount: 5500, remainingBalance: 0, paymentDate: "2026-12-05", paymentStatus: "Paid", invoiceNumber: "INV-2026-001" },
  { id: "2", studentId: "2", studentName: "Fatima Zahra", class: "Class 7", feeMonth: "December 2026", tuitionFee: 4500, admissionFee: 0, otherCharges: 500, discount: 0, totalAmount: 5000, paidAmount: 2500, remainingBalance: 2500, paymentDate: "2026-12-08", paymentStatus: "Partial", invoiceNumber: "INV-2026-002" },
  { id: "3", studentId: "3", studentName: "Usman Tariq", class: "Class 9", feeMonth: "December 2026", tuitionFee: 5500, admissionFee: 0, otherCharges: 500, discount: 0, totalAmount: 6000, paidAmount: 0, remainingBalance: 6000, paymentStatus: "Pending", invoiceNumber: "INV-2026-003" },
  { id: "4", studentId: "4", studentName: "Ayesha Siddiqui", class: "Class 6", feeMonth: "December 2026", tuitionFee: 4300, admissionFee: 0, otherCharges: 500, discount: 0, totalAmount: 4800, paidAmount: 4800, remainingBalance: 0, paymentDate: "2026-12-02", paymentStatus: "Paid", invoiceNumber: "INV-2026-004" },
  { id: "5", studentId: "5", studentName: "Bilal Hussain", class: "Class 10", feeMonth: "December 2026", tuitionFee: 6000, admissionFee: 0, otherCharges: 500, discount: 0, totalAmount: 6500, paidAmount: 0, remainingBalance: 6500, paymentStatus: "Pending", invoiceNumber: "INV-2026-005" },
  { id: "6", studentId: "6", studentName: "Zainab Malik", class: "Class 8", feeMonth: "December 2026", tuitionFee: 5000, admissionFee: 0, otherCharges: 500, discount: 0, totalAmount: 5500, paidAmount: 5500, remainingBalance: 0, paymentDate: "2026-12-07", paymentStatus: "Paid", invoiceNumber: "INV-2026-006" },
  { id: "7", studentId: "7", studentName: "Omar Farooq", class: "Class 7", feeMonth: "December 2026", tuitionFee: 4500, admissionFee: 0, otherCharges: 500, discount: 0, totalAmount: 5000, paidAmount: 5000, remainingBalance: 0, paymentDate: "2026-12-03", paymentStatus: "Paid", invoiceNumber: "INV-2026-007" },
  { id: "8", studentId: "8", studentName: "Hira Baig", class: "Class 9", feeMonth: "December 2026", tuitionFee: 5500, admissionFee: 0, otherCharges: 500, discount: 0, totalAmount: 6000, paidAmount: 3000, remainingBalance: 3000, paymentDate: "2026-12-10", paymentStatus: "Partial", invoiceNumber: "INV-2026-008" },
];

export const mockExams: Exam[] = [
  { id: "1", examName: "Annual Examination 2026", examType: "Final", classes: ["Class 9", "Class 10", "Class 11", "Class 12"], subjects: ["Mathematics", "English", "Urdu", "Physics", "Chemistry", "Biology"], startDate: "2026-12-20", endDate: "2026-12-30", totalMarks: 100, passingMarks: 40, status: "Upcoming", description: "Annual Board Examination for all classes" },
  { id: "2", examName: "Second Term Exam", examType: "Mid-Term", classes: ["Class 6", "Class 7", "Class 8"], subjects: ["Mathematics", "English", "Urdu", "Science"], startDate: "2026-12-15", endDate: "2026-12-19", totalMarks: 75, passingMarks: 30, status: "Upcoming", description: "Second term examination" },
  { id: "3", examName: "Monthly Test - November", examType: "Monthly", classes: ["Class 9", "Class 10"], subjects: ["Mathematics", "Physics", "Chemistry"], startDate: "2026-11-25", endDate: "2026-11-28", totalMarks: 50, passingMarks: 20, status: "Completed" },
  { id: "4", examName: "Unit Test - Chapter 3", examType: "Unit Test", classes: ["Class 8", "Class 9"], subjects: ["Mathematics", "Science"], startDate: "2026-12-05", endDate: "2026-12-07", totalMarks: 25, passingMarks: 10, status: "Completed" },
];

export const mockExamSchedules: ExamSchedule[] = [
  { id: "1", examId: "1", examName: "Annual Examination 2026", subject: "Mathematics", class: "Class 10", date: "2026-12-20", startTime: "09:00", endTime: "12:00", room: "301" },
  { id: "2", examId: "1", examName: "Annual Examination 2026", subject: "English", class: "Class 10", date: "2026-12-21", startTime: "09:00", endTime: "12:00", room: "301" },
  { id: "3", examId: "1", examName: "Annual Examination 2026", subject: "Physics", class: "Class 10", date: "2026-12-22", startTime: "09:00", endTime: "12:00", room: "302" },
  { id: "4", examId: "2", examName: "Second Term Exam", subject: "Mathematics", class: "Class 8", date: "2026-12-15", startTime: "09:00", endTime: "11:00", room: "201" },
  { id: "5", examId: "2", examName: "Second Term Exam", subject: "English", class: "Class 8", date: "2026-12-16", startTime: "09:00", endTime: "11:00", room: "201" },
];

export const mockResults: Result[] = [
  {
    id: "1", studentId: "1", studentName: "Ahmed Ali Khan", class: "Class 8", section: "A",
    examId: "4", examName: "Unit Test - Chapter 3", totalMarks: 125, obtainedMarks: 108,
    percentage: 86.4, grade: "A", status: "Pass",
    subjects: [
      { subject: "Mathematics", totalMarks: 25, obtainedMarks: 23, grade: "A+" },
      { subject: "Science", totalMarks: 25, obtainedMarks: 20, grade: "A" },
      { subject: "English", totalMarks: 25, obtainedMarks: 22, grade: "A+" },
      { subject: "Urdu", totalMarks: 25, obtainedMarks: 21, grade: "A" },
      { subject: "Social Studies", totalMarks: 25, obtainedMarks: 22, grade: "A+" },
    ],
  },
  {
    id: "2", studentId: "5", studentName: "Bilal Hussain", class: "Class 10", section: "B",
    examId: "3", examName: "Monthly Test - November", totalMarks: 150, obtainedMarks: 118,
    percentage: 78.7, grade: "B+", status: "Pass",
    subjects: [
      { subject: "Mathematics", totalMarks: 50, obtainedMarks: 42, grade: "A" },
      { subject: "Physics", totalMarks: 50, obtainedMarks: 38, grade: "B+" },
      { subject: "Chemistry", totalMarks: 50, obtainedMarks: 38, grade: "B+" },
    ],
  },
];

export const mockTimetable: TimetableEntry[] = [
  { id: "1", class: "Class 8", section: "A", day: "Monday", period: 1, subject: "Mathematics", teacherId: "1", teacherName: "Dr. Muhammad Rafiq", startTime: "08:00", endTime: "08:45", room: "201" },
  { id: "2", class: "Class 8", section: "A", day: "Monday", period: 2, subject: "English", teacherId: "2", teacherName: "Ms. Sana Khalid", startTime: "08:45", endTime: "09:30", room: "201" },
  { id: "3", class: "Class 8", section: "A", day: "Monday", period: 3, subject: "Urdu", teacherId: "5", teacherName: "Mr. Tariq Mehmood", startTime: "09:30", endTime: "10:15", room: "201" },
  { id: "4", class: "Class 8", section: "A", day: "Monday", period: 4, subject: "Science", teacherId: "8", teacherName: "Ms. Huma Saqib", startTime: "10:30", endTime: "11:15", room: "201" },
  { id: "5", class: "Class 8", section: "A", day: "Monday", period: 5, subject: "Computer Science", teacherId: "6", teacherName: "Ms. Amna Butt", startTime: "11:15", endTime: "12:00", room: "Lab" },
  { id: "6", class: "Class 8", section: "A", day: "Tuesday", period: 1, subject: "English", teacherId: "2", teacherName: "Ms. Sana Khalid", startTime: "08:00", endTime: "08:45", room: "201" },
  { id: "7", class: "Class 8", section: "A", day: "Tuesday", period: 2, subject: "Mathematics", teacherId: "1", teacherName: "Dr. Muhammad Rafiq", startTime: "08:45", endTime: "09:30", room: "201" },
  { id: "8", class: "Class 8", section: "A", day: "Tuesday", period: 3, subject: "Science", teacherId: "8", teacherName: "Ms. Huma Saqib", startTime: "09:30", endTime: "10:15", room: "201" },
  { id: "9", class: "Class 8", section: "A", day: "Wednesday", period: 1, subject: "Computer Science", teacherId: "6", teacherName: "Ms. Amna Butt", startTime: "08:00", endTime: "08:45", room: "Lab" },
  { id: "10", class: "Class 8", section: "A", day: "Wednesday", period: 2, subject: "Urdu", teacherId: "5", teacherName: "Mr. Tariq Mehmood", startTime: "08:45", endTime: "09:30", room: "201" },
  { id: "11", class: "Class 8", section: "A", day: "Thursday", period: 1, subject: "Mathematics", teacherId: "1", teacherName: "Dr. Muhammad Rafiq", startTime: "08:00", endTime: "08:45", room: "201" },
  { id: "12", class: "Class 8", section: "A", day: "Thursday", period: 2, subject: "English", teacherId: "2", teacherName: "Ms. Sana Khalid", startTime: "08:45", endTime: "09:30", room: "201" },
  { id: "13", class: "Class 8", section: "A", day: "Friday", period: 1, subject: "Urdu", teacherId: "5", teacherName: "Mr. Tariq Mehmood", startTime: "08:00", endTime: "08:45", room: "201" },
  { id: "14", class: "Class 8", section: "A", day: "Friday", period: 2, subject: "Science", teacherId: "8", teacherName: "Ms. Huma Saqib", startTime: "08:45", endTime: "09:30", room: "201" },
];

export const mockNotifications: Notification[] = [
  { id: "1", title: "Fee Reminder", message: "December fee collection deadline is approaching. 5 students have pending fees.", type: "warning", read: false, createdAt: "2026-12-11T08:00:00" },
  { id: "2", title: "Exam Schedule Published", message: "Annual examination schedule for 2026 has been published.", type: "info", read: false, createdAt: "2026-12-10T14:30:00" },
  { id: "3", title: "New Student Admitted", message: "Sara Javed (Class 11) has been successfully admitted.", type: "success", read: true, createdAt: "2026-12-09T11:00:00" },
  { id: "4", title: "Low Attendance Alert", message: "Attendance in Class 9-C is below 80% this week.", type: "error", read: false, createdAt: "2026-12-08T09:15:00" },
];

export const defaultSchoolSettings: SchoolSettings = {
  schoolName: "Al-Noor Public School",
  address: "Plot 45, Main Shahrah-e-Faisal, Karachi, Pakistan",
  phone: "021-34567890",
  email: "info@alnoorschool.edu.pk",
  website: "www.alnoorschool.edu.pk",
  academicYear: "2026-2027",
  principalName: "Dr. Khalid Mehmood",
  motto: "Enlightening Minds, Building Futures",
};

export const attendanceTrendData = [
  { day: "Mon", attendance: 95 },
  { day: "Tue", attendance: 92 },
  { day: "Wed", attendance: 88 },
  { day: "Thu", attendance: 94 },
  { day: "Fri", attendance: 96 },
  { day: "Sat", attendance: 78 },
  { day: "Sun", attendance: 0 },
];

export const feesCollectionData = [
  { month: "Jan", collected: 320000 },
  { month: "Feb", collected: 345000 },
  { month: "Mar", collected: 310000 },
  { month: "Apr", collected: 360000 },
  { month: "May", collected: 380000 },
  { month: "Jun", collected: 290000 },
  { month: "Jul", collected: 350000 },
  { month: "Aug", collected: 370000 },
  { month: "Sep", collected: 410000 },
  { month: "Oct", collected: 395000 },
  { month: "Nov", collected: 420000 },
  { month: "Dec", collected: 408000 },
];
