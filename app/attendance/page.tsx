"use client";
import React, { useState, useMemo } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Input";
import { Badge, statusToBadgeVariant } from "@/components/ui/Badge";
import { ToastContainer } from "@/components/ui/Toast";
import { StatCard } from "@/components/ui/StatCard";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useToast } from "@/hooks/useToast";
import { mockStudents, mockAttendance, CLASSES, SECTIONS } from "@/data/mockData";
import { Student, AttendanceRecord, AttendanceStatus } from "@/types";
import { CheckCircle, XCircle, Clock, Calendar, Save, Users, TrendingUp, AlertCircle } from "lucide-react";

type TabType = "mark" | "reports";

export default function AttendancePage() {
  const [students] = useLocalStorage<Student[]>("students", mockStudents);
  const [attendance, setAttendance, loaded] = useLocalStorage<AttendanceRecord[]>("attendance", mockAttendance);
  const [tab, setTab] = useState<TabType>("mark");
  const [selectedClass, setSelectedClass] = useState("Class 8");
  const [selectedSection, setSelectedSection] = useState("A");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [markings, setMarkings] = useState<Record<string, AttendanceStatus>>({});
  const { toasts, addToast, removeToast } = useToast();

  const classStudents = useMemo(() => students.filter((s) => s.class === selectedClass && s.section === selectedSection), [students, selectedClass, selectedSection]);

  // Load existing attendance for the selected date/class/section
  const existingAttendance = useMemo(() => {
    return attendance.filter((a) => a.class === selectedClass && a.section === selectedSection && a.date === selectedDate);
  }, [attendance, selectedClass, selectedSection, selectedDate]);

  const getStatus = (studentId: string): AttendanceStatus => {
    if (markings[studentId]) return markings[studentId];
    const existing = existingAttendance.find((a) => a.studentId === studentId);
    return existing?.status || "Present";
  };

  const setMark = (studentId: string, status: AttendanceStatus) => {
    setMarkings((prev) => ({ ...prev, [studentId]: status }));
  };

  const markAll = (status: AttendanceStatus) => {
    const all: Record<string, AttendanceStatus> = {};
    classStudents.forEach((s) => { all[s.id] = status; });
    setMarkings(all);
  };

  const saveAttendance = () => {
    const records: AttendanceRecord[] = classStudents.map((student) => ({
      id: `${student.id}-${selectedDate}`,
      studentId: student.id,
      studentName: student.fullName,
      class: selectedClass,
      section: selectedSection,
      date: selectedDate,
      status: getStatus(student.id),
    }));
    // Remove old records for this date/class/section and add new ones
    const filtered = attendance.filter((a) => !(a.class === selectedClass && a.section === selectedSection && a.date === selectedDate));
    setAttendance([...filtered, ...records]);
    setMarkings({});
    addToast(`Attendance saved for ${selectedClass}-${selectedSection} on ${selectedDate}`, "success");
  };

  const stats = useMemo(() => {
    const today = new Date().toISOString().split("T")[0];
    const todayRecs = attendance.filter((a) => a.date === today);
    const present = todayRecs.filter((a) => a.status === "Present").length;
    const absent = todayRecs.filter((a) => a.status === "Absent").length;
    const late = todayRecs.filter((a) => a.status === "Late").length;
    const total = todayRecs.length;
    return { present, absent, late, total, pct: total ? Math.round((present / total) * 100) : 0 };
  }, [attendance]);

  const statusButtons: { status: AttendanceStatus; label: string; color: string; icon: React.ReactNode }[] = [
    { status: "Present", label: "P", color: "bg-green-500 hover:bg-green-600 text-white", icon: <CheckCircle className="w-3.5 h-3.5" /> },
    { status: "Absent", label: "A", color: "bg-red-500 hover:bg-red-600 text-white", icon: <XCircle className="w-3.5 h-3.5" /> },
    { status: "Late", label: "L", color: "bg-orange-500 hover:bg-orange-600 text-white", icon: <Clock className="w-3.5 h-3.5" /> },
    { status: "Leave", label: "LV", color: "bg-purple-500 hover:bg-purple-600 text-white", icon: <Calendar className="w-3.5 h-3.5" /> },
  ];

  if (!loaded) return <DashboardLayout><div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div></DashboardLayout>;

  return (
    <DashboardLayout>
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard title="Present Today" value={stats.present} icon={<CheckCircle className="w-6 h-6" />} iconBg="bg-green-100" iconColor="text-green-600" />
        <StatCard title="Absent Today" value={stats.absent} icon={<XCircle className="w-6 h-6" />} iconBg="bg-red-100" iconColor="text-red-600" />
        <StatCard title="Late Today" value={stats.late} icon={<Clock className="w-6 h-6" />} iconBg="bg-orange-100" iconColor="text-orange-600" />
        <StatCard title="Attendance Rate" value={`${stats.pct}%`} icon={<TrendingUp className="w-6 h-6" />} iconBg="bg-blue-100" iconColor="text-blue-600" />
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-4">
        <div className="flex border-b border-gray-100">
          {[
            { id: "mark" as TabType, label: "Mark Attendance" },
            { id: "reports" as TabType, label: "Attendance Reports" },
          ].map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} className={`px-6 py-4 text-sm font-medium transition-colors border-b-2 ${tab === t.id ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === "mark" && (
          <div className="p-6">
            {/* Controls */}
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="w-40">
                <Select label="Class" options={CLASSES.map((c) => ({ value: c, label: c }))} value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)} />
              </div>
              <div className="w-36">
                <Select label="Section" options={SECTIONS.map((s) => ({ value: s, label: `Section ${s}` }))} value={selectedSection} onChange={(e) => setSelectedSection(e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Date</label>
                <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>

            {/* Quick Mark All */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="text-sm text-gray-600 self-center mr-2">Mark All:</span>
              {statusButtons.map((btn) => (
                <button key={btn.status} onClick={() => markAll(btn.status)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${btn.color}`}>
                  {btn.icon} {btn.status}
                </button>
              ))}
            </div>

            {/* Student List */}
            {classStudents.length === 0 ? (
              <div className="text-center py-8">
                <Users className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                <p className="text-gray-500 text-sm">No students in {selectedClass}-{selectedSection}</p>
              </div>
            ) : (
              <>
                <div className="space-y-2 mb-6">
                  {classStudents.map((student, idx) => {
                    const currentStatus = getStatus(student.id);
                    return (
                      <div key={student.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                        <span className="text-sm text-gray-400 w-6 text-center">{idx + 1}</span>
                        <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-blue-700 font-semibold text-sm">{student.fullName.charAt(0)}</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-800">{student.fullName}</p>
                          <p className="text-xs text-gray-400">{student.studentId}</p>
                        </div>
                        <div className="flex gap-1">
                          {statusButtons.map((btn) => (
                            <button
                              key={btn.status}
                              onClick={() => setMark(student.id, btn.status)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${currentStatus === btn.status ? btn.color + " ring-2 ring-offset-1 ring-current" : "bg-white border border-gray-200 text-gray-500 hover:bg-gray-100"}`}
                            >
                              {btn.label}
                            </button>
                          ))}
                        </div>
                        <Badge variant={statusToBadgeVariant(currentStatus)}>{currentStatus}</Badge>
                      </div>
                    );
                  })}
                </div>
                <div className="flex justify-end">
                  <Button variant="primary" icon={<Save className="w-4 h-4" />} onClick={saveAttendance}>
                    Save Attendance
                  </Button>
                </div>
              </>
            )}
          </div>
        )}

        {tab === "reports" && (
          <div className="p-6">
            <h3 className="font-semibold text-gray-800 mb-4">Attendance Records</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    {["Student", "Class", "Date", "Status"].map((h) => (
                      <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {attendance.slice(0, 20).map((rec) => (
                    <tr key={rec.id} className="hover:bg-gray-50/50">
                      <td className="px-6 py-3 text-sm font-medium text-gray-800">{rec.studentName}</td>
                      <td className="px-6 py-3 text-sm text-gray-600">{rec.class}-{rec.section}</td>
                      <td className="px-6 py-3 text-sm text-gray-600">{new Date(rec.date).toLocaleDateString("en-PK", { year: "numeric", month: "short", day: "numeric" })}</td>
                      <td className="px-6 py-3"><Badge variant={statusToBadgeVariant(rec.status)}>{rec.status}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {attendance.length === 0 && (
                <div className="text-center py-8">
                  <AlertCircle className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-500 text-sm">No attendance records yet</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
