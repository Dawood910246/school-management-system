"use client";
import React, { useState, useMemo } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { Badge, statusToBadgeVariant } from "@/components/ui/Badge";
import { Modal, ConfirmDialog } from "@/components/ui/Modal";
import { ToastContainer } from "@/components/ui/Toast";
import { EmptyState } from "@/components/ui/EmptyState";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useToast } from "@/hooks/useToast";
import { mockExams, mockExamSchedules, CLASSES, SUBJECTS } from "@/data/mockData";
import { Exam, ExamSchedule } from "@/types";
import { Plus, Pencil, Trash2, FileText, Calendar, Clock, BookOpen } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  examName: z.string().min(2, "Exam name required"),
  examType: z.enum(["Monthly", "Mid-Term", "Final", "Unit Test"]),
  startDate: z.string().min(1, "Start date required"),
  endDate: z.string().min(1, "End date required"),
  totalMarks: z.number().min(1, "Total marks required"),
  passingMarks: z.number().min(1, "Passing marks required"),
  status: z.enum(["Upcoming", "Ongoing", "Completed"]),
  description: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

function ExamForm({ onSubmit, onCancel, initialData }: { onSubmit: (d: Partial<Exam>) => void; onCancel: () => void; initialData?: Partial<Exam> }) {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      examName: initialData?.examName || "",
      examType: initialData?.examType || "Monthly",
      startDate: initialData?.startDate || "",
      endDate: initialData?.endDate || "",
      totalMarks: initialData?.totalMarks || 100,
      passingMarks: initialData?.passingMarks || 40,
      status: initialData?.status || "Upcoming",
      description: initialData?.description || "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <Input label="Exam Name *" placeholder="e.g. Annual Examination 2026" error={errors.examName?.message} {...register("examName")} />
        </div>
        <Select label="Exam Type *" options={[{ value: "Monthly", label: "Monthly Test" }, { value: "Mid-Term", label: "Mid-Term Exam" }, { value: "Final", label: "Final Exam" }, { value: "Unit Test", label: "Unit Test" }]} error={errors.examType?.message} {...register("examType")} />
        <Select label="Status *" options={[{ value: "Upcoming", label: "Upcoming" }, { value: "Ongoing", label: "Ongoing" }, { value: "Completed", label: "Completed" }]} error={errors.status?.message} {...register("status")} />
        <Input label="Start Date *" type="date" error={errors.startDate?.message} {...register("startDate")} />
        <Input label="End Date *" type="date" error={errors.endDate?.message} {...register("endDate")} />
        <Input label="Total Marks *" type="number" error={errors.totalMarks?.message} {...register("totalMarks", { valueAsNumber: true })} />
        <Input label="Passing Marks *" type="number" error={errors.passingMarks?.message} {...register("passingMarks", { valueAsNumber: true })} />
        <div className="sm:col-span-2">
          <Input label="Description" placeholder="Optional description" {...register("description")} />
        </div>
      </div>
      <div className="flex gap-3 justify-end pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary">{initialData?.id ? "Update Exam" : "Create Exam"}</Button>
      </div>
    </form>
  );
}

export default function ExamsPage() {
  const [exams, setExams, loaded] = useLocalStorage<Exam[]>("exams", mockExams);
  const [schedules] = useLocalStorage<ExamSchedule[]>("examSchedules", mockExamSchedules);
  const [addOpen, setAddOpen] = useState(false);
  const [editExam, setEditExam] = useState<Exam | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [viewExam, setViewExam] = useState<Exam | null>(null);
  const [statusFilter, setStatusFilter] = useState("");
  const { toasts, addToast, removeToast } = useToast();

  const filtered = useMemo(() => exams.filter((e) => !statusFilter || e.status === statusFilter), [exams, statusFilter]);

  const upcoming = filtered.filter((e) => e.status === "Upcoming");
  const ongoing = filtered.filter((e) => e.status === "Ongoing");
  const completed = filtered.filter((e) => e.status === "Completed");

  const handleAdd = (data: Partial<Exam>) => {
    setExams([...exams, { ...data as Exam, id: Date.now().toString(), classes: CLASSES.slice(0, 3), subjects: SUBJECTS.slice(0, 4) }]);
    setAddOpen(false);
    addToast("Exam created!", "success");
  };

  const handleEdit = (data: Partial<Exam>) => {
    setExams(exams.map((e) => e.id === editExam?.id ? { ...e, ...data } : e));
    setEditExam(null);
    addToast("Exam updated!", "success");
  };

  const handleDelete = (id: string) => {
    setExams(exams.filter((e) => e.id !== id));
    addToast("Exam deleted.", "info");
  };

  if (!loaded) return <DashboardLayout><div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div></DashboardLayout>;

  const ExamCard = ({ exam }: { exam: Exam }) => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl ${exam.status === "Upcoming" ? "bg-blue-100" : exam.status === "Ongoing" ? "bg-orange-100" : "bg-green-100"}`}>
            <FileText className={`w-5 h-5 ${exam.status === "Upcoming" ? "text-blue-600" : exam.status === "Ongoing" ? "text-orange-600" : "text-green-600"}`} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 text-sm">{exam.examName}</h3>
            <p className="text-xs text-gray-400">{exam.examType}</p>
          </div>
        </div>
        <Badge variant={statusToBadgeVariant(exam.status)}>{exam.status}</Badge>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
        <div className="flex items-center gap-2 text-gray-600">
          <Calendar className="w-3.5 h-3.5 text-gray-400" />
          <span>{new Date(exam.startDate).toLocaleDateString("en-PK", { month: "short", day: "numeric" })} – {new Date(exam.endDate).toLocaleDateString("en-PK", { month: "short", day: "numeric", year: "numeric" })}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <BookOpen className="w-3.5 h-3.5 text-gray-400" />
          <span>{exam.classes.length} classes</span>
        </div>
        <div className="text-gray-600">
          <span className="text-gray-400">Total: </span><strong>{exam.totalMarks}</strong>
        </div>
        <div className="text-gray-600">
          <span className="text-gray-400">Pass: </span><strong>{exam.passingMarks}</strong>
        </div>
      </div>
      {exam.description && <p className="text-xs text-gray-500 mb-4 line-clamp-2">{exam.description}</p>}
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={() => setViewExam(exam)} className="flex-1">Details</Button>
        <Button variant="ghost" size="sm" icon={<Pencil className="w-3.5 h-3.5" />} onClick={() => setEditExam(exam)} className="flex-1">Edit</Button>
        <button className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors" onClick={() => setDeleteId(exam.id)}>
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  return (
    <DashboardLayout>
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Examinations</h2>
          <p className="text-sm text-gray-500">{exams.length} exams scheduled</p>
        </div>
        <div className="flex gap-2">
          <div className="w-40">
            <Select options={[{ value: "Upcoming", label: "Upcoming" }, { value: "Ongoing", label: "Ongoing" }, { value: "Completed", label: "Completed" }]} placeholder="All Statuses" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} />
          </div>
          <Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />} onClick={() => setAddOpen(true)}>Create Exam</Button>
        </div>
      </div>

      {/* Upcoming */}
      {upcoming.length > 0 && (
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Upcoming ({upcoming.length})</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {upcoming.map((e) => <ExamCard key={e.id} exam={e} />)}
          </div>
        </div>
      )}

      {/* Ongoing */}
      {ongoing.length > 0 && (
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-orange-500 uppercase mb-3">Ongoing ({ongoing.length})</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {ongoing.map((e) => <ExamCard key={e.id} exam={e} />)}
          </div>
        </div>
      )}

      {/* Completed */}
      {completed.length > 0 && (
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-green-600 uppercase mb-3">Completed ({completed.length})</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {completed.map((e) => <ExamCard key={e.id} exam={e} />)}
          </div>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <EmptyState icon={<FileText className="w-8 h-8" />} title="No exams found" action={<Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />} onClick={() => setAddOpen(true)}>Create Exam</Button>} />
        </div>
      )}

      {/* Exam Schedule Table */}
      {schedules.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mt-6">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-semibold text-gray-800">Exam Schedule</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  {["Exam", "Subject", "Class", "Date", "Time", "Room"].map((h) => (
                    <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {schedules.map((s) => (
                  <tr key={s.id} className="hover:bg-gray-50/50">
                    <td className="px-6 py-3 text-sm text-gray-800 font-medium">{s.examName}</td>
                    <td className="px-6 py-3 text-sm text-gray-700">{s.subject}</td>
                    <td className="px-6 py-3 text-sm text-gray-700">{s.class}</td>
                    <td className="px-6 py-3 text-sm text-gray-600">{new Date(s.date).toLocaleDateString("en-PK", { year: "numeric", month: "short", day: "numeric" })}</td>
                    <td className="px-6 py-3 text-sm text-gray-600">{s.startTime} – {s.endTime}</td>
                    <td className="px-6 py-3 text-sm text-gray-600">Room {s.room}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal isOpen={addOpen} onClose={() => setAddOpen(false)} title="Create Examination" size="xl">
        <ExamForm onSubmit={handleAdd} onCancel={() => setAddOpen(false)} />
      </Modal>
      <Modal isOpen={!!editExam} onClose={() => setEditExam(null)} title="Edit Examination" size="xl">
        {editExam && <ExamForm onSubmit={handleEdit} onCancel={() => setEditExam(null)} initialData={editExam} />}
      </Modal>
      <Modal isOpen={!!viewExam} onClose={() => setViewExam(null)} title="Exam Details" size="lg">
        {viewExam && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-800">{viewExam.examName}</h3>
                <p className="text-gray-500 text-sm">{viewExam.examType}</p>
              </div>
              <Badge variant={statusToBadgeVariant(viewExam.status)}>{viewExam.status}</Badge>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[["Start Date", new Date(viewExam.startDate).toLocaleDateString("en-PK", { year: "numeric", month: "long", day: "numeric" })], ["End Date", new Date(viewExam.endDate).toLocaleDateString("en-PK", { year: "numeric", month: "long", day: "numeric" })], ["Total Marks", String(viewExam.totalMarks)], ["Passing Marks", String(viewExam.passingMarks)]].map(([label, value]) => (
                <div key={label} className="bg-gray-50 rounded-xl p-3"><p className="text-gray-400 text-xs mb-1">{label}</p><p className="font-medium text-gray-800">{value}</p></div>
              ))}
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Classes ({viewExam.classes.length})</p>
              <div className="flex flex-wrap gap-2">{viewExam.classes.map((c) => <span key={c} className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full">{c}</span>)}</div>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Subjects ({viewExam.subjects.length})</p>
              <div className="flex flex-wrap gap-2">{viewExam.subjects.map((s) => <span key={s} className="bg-purple-50 text-purple-700 text-xs px-2 py-1 rounded-full">{s}</span>)}</div>
            </div>
            {viewExam.description && <p className="text-sm text-gray-600 bg-gray-50 rounded-xl p-3">{viewExam.description}</p>}
          </div>
        )}
      </Modal>
      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={() => { if (deleteId) handleDelete(deleteId); setDeleteId(null); }} title="Delete Exam" message="Are you sure you want to delete this examination?" />
    </DashboardLayout>
  );
}
