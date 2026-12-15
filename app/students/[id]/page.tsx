"use client";
import React from "react";
import { useParams, useRouter } from "next/navigation";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Badge, statusToBadgeVariant } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { mockStudents, mockAttendance, mockFees, mockResults } from "@/data/mockData";
import { ArrowLeft, Pencil, Mail, Phone, MapPin, Calendar, BookOpen, User } from "lucide-react";
import Link from "next/link";

export default function StudentProfilePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const student = mockStudents.find((s) => s.id === id);

  if (!student) {
    return (
      <DashboardLayout>
        <div className="text-center py-16">
          <p className="text-gray-500">Student not found.</p>
          <Button variant="primary" className="mt-4" onClick={() => router.push("/students")}>Go Back</Button>
        </div>
      </DashboardLayout>
    );
  }

  const attendance = mockAttendance.filter((a) => a.studentId === id);
  const fees = mockFees.filter((f) => f.studentId === id);
  const results = mockResults.filter((r) => r.studentId === id);
  const presentCount = attendance.filter((a) => a.status === "Present").length;
  const attendancePct = attendance.length ? Math.round((presentCount / attendance.length) * 100) : 0;

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => router.push("/students")} className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div className="flex-1">
          <h2 className="text-xl font-bold text-gray-800">Student Profile</h2>
          <p className="text-sm text-gray-500">{student.studentId}</p>
        </div>
        <Link href={`/students/${id}/edit`}>
          <Button variant="primary" size="sm" icon={<Pencil className="w-4 h-4" />}>Edit Student</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="xl:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                <span className="text-white text-3xl font-bold">{student.fullName.charAt(0)}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800">{student.fullName}</h3>
              <p className="text-gray-500 text-sm">{student.studentId}</p>
              <div className="mt-2">
                <Badge variant={statusToBadgeVariant(student.status)}>{student.status}</Badge>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-blue-50 rounded-lg"><Mail className="w-4 h-4 text-blue-500" /></div>
                <div>
                  <p className="text-gray-400 text-xs">Email</p>
                  <p className="text-gray-700 font-medium">{student.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-green-50 rounded-lg"><Phone className="w-4 h-4 text-green-500" /></div>
                <div>
                  <p className="text-gray-400 text-xs">Phone</p>
                  <p className="text-gray-700 font-medium">{student.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-orange-50 rounded-lg"><MapPin className="w-4 h-4 text-orange-500" /></div>
                <div>
                  <p className="text-gray-400 text-xs">Address</p>
                  <p className="text-gray-700 font-medium">{student.address}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-purple-50 rounded-lg"><BookOpen className="w-4 h-4 text-purple-500" /></div>
                <div>
                  <p className="text-gray-400 text-xs">Class</p>
                  <p className="text-gray-700 font-medium">{student.class} – Section {student.section}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-indigo-50 rounded-lg"><Calendar className="w-4 h-4 text-indigo-500" /></div>
                <div>
                  <p className="text-gray-400 text-xs">Admission Date</p>
                  <p className="text-gray-700 font-medium">{new Date(student.admissionDate).toLocaleDateString("en-PK", { year: "numeric", month: "long", day: "numeric" })}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-red-50 rounded-lg"><User className="w-4 h-4 text-red-500" /></div>
                <div>
                  <p className="text-gray-400 text-xs">Father's Name</p>
                  <p className="text-gray-700 font-medium">{student.fatherName}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
              <p className="text-2xl font-bold text-blue-600">{attendancePct}%</p>
              <p className="text-xs text-gray-500 mt-1">Attendance Rate</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
              <p className="text-2xl font-bold text-green-600">{fees.filter(f => f.paymentStatus === "Paid").length}</p>
              <p className="text-xs text-gray-500 mt-1">Fees Paid</p>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="xl:col-span-2 space-y-6">
          {/* Attendance History */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="font-semibold text-gray-800">Attendance History</h3>
            </div>
            <div className="p-6">
              {attendance.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">No attendance records found</p>
              ) : (
                <div className="space-y-2">
                  {attendance.map((a) => (
                    <div key={a.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                      <span className="text-sm text-gray-700">{new Date(a.date).toLocaleDateString("en-PK", { weekday: "short", year: "numeric", month: "short", day: "numeric" })}</span>
                      <Badge variant={statusToBadgeVariant(a.status)}>{a.status}</Badge>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Fee History */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="font-semibold text-gray-800">Fee History</h3>
            </div>
            <div className="overflow-x-auto">
              {fees.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-8">No fee records found</p>
              ) : (
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      {["Month", "Total", "Paid", "Balance", "Status"].map((h) => (
                        <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {fees.map((f) => (
                      <tr key={f.id} className="hover:bg-gray-50/50">
                        <td className="px-6 py-3 text-sm text-gray-700">{f.feeMonth}</td>
                        <td className="px-6 py-3 text-sm font-medium text-gray-800">Rs. {f.totalAmount.toLocaleString()}</td>
                        <td className="px-6 py-3 text-sm text-green-600 font-medium">Rs. {f.paidAmount.toLocaleString()}</td>
                        <td className="px-6 py-3 text-sm text-red-500 font-medium">Rs. {f.remainingBalance.toLocaleString()}</td>
                        <td className="px-6 py-3"><Badge variant={statusToBadgeVariant(f.paymentStatus)}>{f.paymentStatus}</Badge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

          {/* Academic Results */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h3 className="font-semibold text-gray-800">Academic Results</h3>
            </div>
            <div className="p-6">
              {results.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">No results found</p>
              ) : (
                <div className="space-y-4">
                  {results.map((r) => (
                    <div key={r.id} className="border border-gray-100 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="font-semibold text-gray-800 text-sm">{r.examName}</p>
                          <p className="text-xs text-gray-500">{r.obtainedMarks}/{r.totalMarks} marks</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold text-blue-600">{r.percentage.toFixed(1)}%</p>
                          <Badge variant={statusToBadgeVariant(r.status)}>{r.grade} – {r.status}</Badge>
                        </div>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div className="h-2 rounded-full bg-blue-500" style={{ width: `${r.percentage}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
