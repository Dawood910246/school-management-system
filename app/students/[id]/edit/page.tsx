"use client";
import React from "react";
import { useParams, useRouter } from "next/navigation";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StudentForm } from "@/components/students/StudentForm";
import { ToastContainer } from "@/components/ui/Toast";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useToast } from "@/hooks/useToast";
import { mockStudents } from "@/data/mockData";
import { Student } from "@/types";
import { ArrowLeft } from "lucide-react";

export default function EditStudentPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [students, setStudents] = useLocalStorage<Student[]>("students", mockStudents);
  const { toasts, addToast, removeToast } = useToast();
  const student = students.find((s) => s.id === id);

  const handleSubmit = (data: Partial<Student>) => {
    setStudents(students.map((s) => s.id === id ? { ...s, ...data } : s));
    addToast("Student updated successfully!", "success");
    setTimeout(() => router.push(`/students/${id}`), 1000);
  };

  if (!student) {
    return <DashboardLayout><p className="text-center py-16 text-gray-500">Student not found.</p></DashboardLayout>;
  }

  return (
    <DashboardLayout>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => router.back()} className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-gray-800">Edit Student</h2>
            <p className="text-sm text-gray-500">{student.studentId}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <StudentForm onSubmit={handleSubmit} onCancel={() => router.back()} initialData={student} />
        </div>
      </div>
    </DashboardLayout>
  );
}
