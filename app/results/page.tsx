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
import { mockResults, mockStudents, mockExams, SUBJECTS } from "@/data/mockData";
import { Result, SubjectResult } from "@/types";
import { Plus, Pencil, Trash2, BarChart2, Printer, Award } from "lucide-react";
import { useForm, useFieldArray } from "react-hook-form";

function calculateGrade(percentage: number): string {
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B+";
  if (percentage >= 60) return "B";
  if (percentage >= 50) return "C";
  if (percentage >= 40) return "D";
  return "F";
}

type FormSubject = { subject: string; totalMarks: number; obtainedMarks: number };
type FormData = { studentId: string; examId: string; subjects: FormSubject[] };

function ResultForm({ onSubmit, onCancel, initialData }: { onSubmit: (d: Partial<Result>) => void; onCancel: () => void; initialData?: Partial<Result> }) {
  const [students] = useLocalStorage("students", mockStudents);
  const [exams] = useLocalStorage("exams", mockExams);
  const { register, handleSubmit, control, watch } = useForm<FormData>({
    defaultValues: {
      studentId: initialData?.studentId || "",
      examId: initialData?.examId || "",
      subjects: initialData?.subjects?.map((s) => ({ subject: s.subject, totalMarks: s.totalMarks, obtainedMarks: s.obtainedMarks })) ||
        SUBJECTS.slice(0, 5).map((s) => ({ subject: s, totalMarks: 100, obtainedMarks: 0 })),
    },
  });
  const { fields } = useFieldArray({ control, name: "subjects" });
  const watchedSubjects = watch("subjects");

  const submit = (data: FormData) => {
    const student = students.find((s) => s.id === data.studentId);
    const exam = exams.find((e) => e.id === data.examId);
    const totalMarks = data.subjects.reduce((sum, s) => sum + Number(s.totalMarks), 0);
    const obtainedMarks = data.subjects.reduce((sum, s) => sum + Number(s.obtainedMarks), 0);
    const percentage = totalMarks > 0 ? (obtainedMarks / totalMarks) * 100 : 0;
    const grade = calculateGrade(percentage);
    const subjects: SubjectResult[] = data.subjects.map((s) => ({
      subject: s.subject,
      totalMarks: Number(s.totalMarks),
      obtainedMarks: Number(s.obtainedMarks),
      grade: calculateGrade(Number(s.totalMarks) > 0 ? (Number(s.obtainedMarks) / Number(s.totalMarks)) * 100 : 0),
    }));
    onSubmit({
      studentId: data.studentId,
      studentName: student?.fullName || "",
      class: student?.class || "",
      section: student?.section || "",
      examId: data.examId,
      examName: exam?.examName || "",
      subjects,
      totalMarks,
      obtainedMarks,
      percentage: parseFloat(percentage.toFixed(2)),
      grade,
      status: percentage >= 40 ? "Pass" : "Fail",
    });
  };

  const liveObtained = watchedSubjects?.reduce((sum, s) => sum + Number(s.obtainedMarks || 0), 0) || 0;
  const liveTotal = watchedSubjects?.reduce((sum, s) => sum + Number(s.totalMarks || 0), 0) || 0;
  const livePct = liveTotal > 0 ? ((liveObtained / liveTotal) * 100).toFixed(1) : "0.0";

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Select label="Student *" options={students.map((s) => ({ value: s.id, label: `${s.fullName} (${s.class})` }))} placeholder="Select Student" {...register("studentId")} />
        <Select label="Exam *" options={exams.map((e) => ({ value: e.id, label: e.examName }))} placeholder="Select Exam" {...register("examId")} />
      </div>
      <div className="bg-gray-50 rounded-xl p-4">
        <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Subject Marks</p>
        <div className="space-y-2">
          {fields.map((field, i) => (
            <div key={field.id} className="grid grid-cols-3 gap-3 items-center">
              <input className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white" placeholder="Subject" defaultValue={SUBJECTS[i]} {...register(`subjects.${i}.subject`)} />
              <input type="number" className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white" placeholder="Total" {...register(`subjects.${i}.totalMarks`, { valueAsNumber: true })} />
              <input type="number" className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white" placeholder="Obtained" {...register(`subjects.${i}.obtainedMarks`, { valueAsNumber: true })} />
            </div>
          ))}
        </div>
      </div>
      <div className="bg-blue-50 rounded-xl p-4 flex items-center justify-between">
        <span className="text-sm text-gray-600">Auto-calculated: {liveObtained}/{liveTotal} = <strong>{livePct}%</strong></span>
        <Badge variant={Number(livePct) >= 40 ? "success" : "danger"}>{calculateGrade(Number(livePct))} – {Number(livePct) >= 40 ? "Pass" : "Fail"}</Badge>
      </div>
      <div className="flex gap-3 justify-end">
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary">{initialData?.id ? "Update Result" : "Save Result"}</Button>
      </div>
    </form>
  );
}

function ResultCard({ result }: { result: Result }) {
  return (
    <div className="bg-white p-8 text-sm font-sans max-w-2xl mx-auto">
      <div className="text-center mb-6 border-b-2 border-blue-800 pb-4">
        <h1 className="text-2xl font-bold text-blue-800">Al-Noor Public School</h1>
        <p className="text-gray-500 text-xs">Student Progress Report Card</p>
        <div className="mt-2">
          <span className={`inline-block px-4 py-1 rounded-full text-sm font-bold ${result.status === "Pass" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{result.status}</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-6 text-xs">
        <div><span className="text-gray-400">Student Name:</span> <strong>{result.studentName}</strong></div>
        <div><span className="text-gray-400">Class:</span> <strong>{result.class} – {result.section}</strong></div>
        <div><span className="text-gray-400">Exam:</span> <strong>{result.examName}</strong></div>
        <div><span className="text-gray-400">Grade:</span> <strong>{result.grade}</strong></div>
      </div>
      <table className="w-full border-collapse border border-gray-300 text-xs mb-4">
        <thead><tr className="bg-blue-50">{["Subject", "Total Marks", "Obtained Marks", "Percentage", "Grade"].map((h) => <th key={h} className="border border-gray-200 px-3 py-2 text-left">{h}</th>)}</tr></thead>
        <tbody>
          {result.subjects.map((s) => (
            <tr key={s.subject}><td className="border border-gray-200 px-3 py-2">{s.subject}</td><td className="border border-gray-200 px-3 py-2">{s.totalMarks}</td><td className="border border-gray-200 px-3 py-2">{s.obtainedMarks}</td><td className="border border-gray-200 px-3 py-2">{s.totalMarks > 0 ? ((s.obtainedMarks / s.totalMarks) * 100).toFixed(1) : 0}%</td><td className="border border-gray-200 px-3 py-2 font-bold">{s.grade}</td></tr>
          ))}
        </tbody>
        <tfoot><tr className="bg-blue-50 font-bold"><td className="border border-gray-200 px-3 py-2">Total</td><td className="border border-gray-200 px-3 py-2">{result.totalMarks}</td><td className="border border-gray-200 px-3 py-2">{result.obtainedMarks}</td><td className="border border-gray-200 px-3 py-2">{result.percentage.toFixed(1)}%</td><td className="border border-gray-200 px-3 py-2">{result.grade}</td></tr></tfoot>
      </table>
    </div>
  );
}

export default function ResultsPage() {
  const [results, setResults, loaded] = useLocalStorage<Result[]>("results", mockResults);
  const [search, setSearch] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [editResult, setEditResult] = useState<Result | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [reportCard, setReportCard] = useState<Result | null>(null);
  const { toasts, addToast, removeToast } = useToast();

  const filtered = useMemo(() => results.filter((r) => {
    const q = search.toLowerCase();
    return !search || r.studentName.toLowerCase().includes(q) || r.examName.toLowerCase().includes(q) || r.class.toLowerCase().includes(q);
  }), [results, search]);

  const handleAdd = (data: Partial<Result>) => {
    setResults([...results, { ...data as Result, id: Date.now().toString() }]);
    setAddOpen(false);
    addToast("Result saved!", "success");
  };

  const handleEdit = (data: Partial<Result>) => {
    setResults(results.map((r) => r.id === editResult?.id ? { ...r, ...data } : r));
    setEditResult(null);
    addToast("Result updated!", "success");
  };

  const handleDelete = (id: string) => {
    setResults(results.filter((r) => r.id !== id));
    addToast("Result deleted.", "info");
  };

  if (!loaded) return <DashboardLayout><div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div></DashboardLayout>;

  return (
    <DashboardLayout>
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Results Management</h2>
          <p className="text-sm text-gray-500">{results.length} result records</p>
        </div>
        <Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />} onClick={() => setAddOpen(true)}>Add Result</Button>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4">
        <Input placeholder="Search by student, exam or class..." icon={<BarChart2 className="w-4 h-4" />} value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-sm" />
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <EmptyState icon={<Award className="w-8 h-8" />} title="No results found" action={<Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />} onClick={() => setAddOpen(true)}>Add Result</Button>} />
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  {["Student", "Exam", "Total Marks", "Obtained", "Percentage", "Grade", "Status", "Actions"].map((h) => (
                    <th key={h} className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((result) => (
                  <tr key={result.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-semibold text-gray-800">{result.studentName}</p>
                        <p className="text-xs text-gray-400">{result.class}-{result.section}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{result.examName}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{result.totalMarks}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">{result.obtainedMarks}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-100 rounded-full h-1.5 w-16">
                          <div className={`h-1.5 rounded-full ${result.percentage >= 70 ? "bg-green-500" : result.percentage >= 40 ? "bg-orange-500" : "bg-red-500"}`} style={{ width: `${Math.min(result.percentage, 100)}%` }} />
                        </div>
                        <span className="text-sm font-medium text-gray-800">{result.percentage.toFixed(1)}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-bold text-blue-600">{result.grade}</span>
                    </td>
                    <td className="px-6 py-4"><Badge variant={statusToBadgeVariant(result.status)}>{result.status}</Badge></td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Report Card" onClick={() => setReportCard(result)}><Printer className="w-4 h-4" /></button>
                        <button className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors" title="Edit" onClick={() => setEditResult(result)}><Pencil className="w-4 h-4" /></button>
                        <button className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Delete" onClick={() => setDeleteId(result.id)}><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal isOpen={addOpen} onClose={() => setAddOpen(false)} title="Add Student Result" size="2xl">
        <ResultForm onSubmit={handleAdd} onCancel={() => setAddOpen(false)} />
      </Modal>
      <Modal isOpen={!!editResult} onClose={() => setEditResult(null)} title="Edit Result" size="2xl">
        {editResult && <ResultForm onSubmit={handleEdit} onCancel={() => setEditResult(null)} initialData={editResult} />}
      </Modal>
      <Modal isOpen={!!reportCard} onClose={() => setReportCard(null)} title="Student Report Card" size="2xl">
        {reportCard && (
          <div>
            <ResultCard result={reportCard} />
            <div className="flex justify-end mt-4">
              <Button variant="primary" icon={<Printer className="w-4 h-4" />} onClick={() => window.print()}>Print Report Card</Button>
            </div>
          </div>
        )}
      </Modal>
      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={() => { if (deleteId) handleDelete(deleteId); setDeleteId(null); }} title="Delete Result" message="Are you sure you want to delete this result?" />
    </DashboardLayout>
  );
}
