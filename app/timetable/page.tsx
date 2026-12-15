"use client";
import React, { useState, useMemo } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Input";
import { Input } from "@/components/ui/Input";
import { Modal, ConfirmDialog } from "@/components/ui/Modal";
import { ToastContainer } from "@/components/ui/Toast";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useToast } from "@/hooks/useToast";
import { mockTimetable, mockTeachers, CLASSES, SECTIONS, SUBJECTS, DAYS } from "@/data/mockData";
import { TimetableEntry } from "@/types";
import { Plus, Pencil, Trash2, Calendar } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  class: z.string().min(1, "Class required"),
  section: z.string().min(1, "Section required"),
  day: z.string().min(1, "Day required"),
  period: z.number().min(1).max(8),
  subject: z.string().min(1, "Subject required"),
  teacherId: z.string().min(1, "Teacher required"),
  startTime: z.string().min(1, "Start time required"),
  endTime: z.string().min(1, "End time required"),
  room: z.string().min(1, "Room required"),
});
type FormData = z.infer<typeof schema>;

function TimetableForm({ onSubmit, onCancel, initialData, teachers }: { onSubmit: (d: Partial<TimetableEntry>) => void; onCancel: () => void; initialData?: Partial<TimetableEntry>; teachers: typeof mockTeachers }) {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      class: initialData?.class || "",
      section: initialData?.section || "A",
      day: initialData?.day || "Monday",
      period: initialData?.period || 1,
      subject: initialData?.subject || "",
      teacherId: initialData?.teacherId || "",
      startTime: initialData?.startTime || "08:00",
      endTime: initialData?.endTime || "08:45",
      room: initialData?.room || "",
    },
  });

  const submit = (data: FormData) => {
    const teacher = teachers.find((t) => t.id === data.teacherId);
    onSubmit({ ...data, teacherName: teacher?.fullName || "" });
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Select label="Class *" options={CLASSES.map((c) => ({ value: c, label: c }))} placeholder="Select Class" error={errors.class?.message} {...register("class")} />
        <Select label="Section *" options={SECTIONS.map((s) => ({ value: s, label: `Section ${s}` }))} error={errors.section?.message} {...register("section")} />
        <Select label="Day *" options={DAYS.map((d) => ({ value: d, label: d }))} error={errors.day?.message} {...register("day")} />
        <Input label="Period *" type="number" min={1} max={8} error={errors.period?.message} {...register("period", { valueAsNumber: true })} />
        <Select label="Subject *" options={SUBJECTS.map((s) => ({ value: s, label: s }))} placeholder="Select Subject" error={errors.subject?.message} {...register("subject")} />
        <Select label="Teacher *" options={teachers.map((t) => ({ value: t.id, label: t.fullName }))} placeholder="Select Teacher" error={errors.teacherId?.message} {...register("teacherId")} />
        <Input label="Start Time *" type="time" error={errors.startTime?.message} {...register("startTime")} />
        <Input label="End Time *" type="time" error={errors.endTime?.message} {...register("endTime")} />
        <Input label="Room *" placeholder="e.g. 201 or Lab" error={errors.room?.message} {...register("room")} />
      </div>
      <div className="flex gap-3 justify-end pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary">{initialData?.id ? "Update Entry" : "Add Entry"}</Button>
      </div>
    </form>
  );
}

const SUBJECT_COLORS = [
  "bg-blue-50 text-blue-700 border-blue-200",
  "bg-green-50 text-green-700 border-green-200",
  "bg-purple-50 text-purple-700 border-purple-200",
  "bg-orange-50 text-orange-700 border-orange-200",
  "bg-pink-50 text-pink-700 border-pink-200",
  "bg-indigo-50 text-indigo-700 border-indigo-200",
  "bg-teal-50 text-teal-700 border-teal-200",
];

export default function TimetablePage() {
  const [entries, setEntries, loaded] = useLocalStorage<TimetableEntry[]>("timetable", mockTimetable);
  const [teachers] = useLocalStorage("teachers", mockTeachers);
  const [selectedClass, setSelectedClass] = useState("Class 8");
  const [selectedSection, setSelectedSection] = useState("A");
  const [addOpen, setAddOpen] = useState(false);
  const [editEntry, setEditEntry] = useState<TimetableEntry | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { toasts, addToast, removeToast } = useToast();

  const filtered = useMemo(() => entries.filter((e) => e.class === selectedClass && e.section === selectedSection), [entries, selectedClass, selectedSection]);

  const getEntry = (day: string, period: number) => filtered.find((e) => e.day === day && e.period === period);

  const subjectColorMap = useMemo(() => {
    const subjects = [...new Set(filtered.map((e) => e.subject))];
    const map: Record<string, string> = {};
    subjects.forEach((s, i) => { map[s] = SUBJECT_COLORS[i % SUBJECT_COLORS.length]; });
    return map;
  }, [filtered]);

  const periods = [1, 2, 3, 4, 5, 6, 7, 8];
  const periodTimes = ["08:00–08:45", "08:45–09:30", "09:30–10:15", "Break", "10:30–11:15", "11:15–12:00", "12:00–12:45", "13:30–14:15"];

  const handleAdd = (data: Partial<TimetableEntry>) => {
    setEntries([...entries, { ...data as TimetableEntry, id: Date.now().toString() }]);
    setAddOpen(false);
    addToast("Timetable entry added!", "success");
  };

  const handleEdit = (data: Partial<TimetableEntry>) => {
    setEntries(entries.map((e) => e.id === editEntry?.id ? { ...e, ...data } : e));
    setEditEntry(null);
    addToast("Entry updated!", "success");
  };

  const handleDelete = (id: string) => {
    setEntries(entries.filter((e) => e.id !== id));
    addToast("Entry deleted.", "info");
  };

  if (!loaded) return <DashboardLayout><div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div></DashboardLayout>;

  return (
    <DashboardLayout>
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Timetable</h2>
          <p className="text-sm text-gray-500">Weekly class schedule</p>
        </div>
        <Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />} onClick={() => setAddOpen(true)}>Add Entry</Button>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="w-40">
            <Select label="Class" options={CLASSES.map((c) => ({ value: c, label: c }))} value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)} />
          </div>
          <div className="w-36">
            <Select label="Section" options={SECTIONS.map((s) => ({ value: s, label: `Section ${s}` }))} value={selectedSection} onChange={(e) => setSelectedSection(e.target.value)} />
          </div>
          <div className="text-sm text-gray-500 self-end pb-1">
            Showing timetable for <strong>{selectedClass} – Section {selectedSection}</strong>
          </div>
        </div>
      </div>

      {/* Timetable Grid */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-4 py-4 text-left text-xs font-semibold text-gray-500 uppercase w-28">Period</th>
                {DAYS.map((day) => (
                  <th key={day} className="px-4 py-4 text-center text-xs font-semibold text-blue-700 uppercase">{day}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {periods.map((period, idx) => {
                const isBreak = period === 4;
                return (
                  <tr key={period} className={isBreak ? "bg-amber-50" : "hover:bg-gray-50/30"}>
                    <td className="px-4 py-3 text-xs text-gray-500 font-medium border-r border-gray-100">
                      <div className="font-semibold text-gray-700">{isBreak ? "Break" : `P${period}`}</div>
                      <div className="text-gray-400">{periodTimes[idx]}</div>
                    </td>
                    {DAYS.map((day) => {
                      const entry = isBreak ? null : getEntry(day, period);
                      return (
                        <td key={day} className="px-2 py-2 text-center">
                          {isBreak ? (
                            <div className="text-xs text-amber-600 font-medium">Break Time</div>
                          ) : entry ? (
                            <div className={`rounded-xl p-2 border text-xs ${subjectColorMap[entry.subject] || "bg-gray-50 text-gray-700 border-gray-200"} cursor-pointer hover:opacity-80 transition-opacity group relative`}>
                              <p className="font-semibold truncate">{entry.subject}</p>
                              <p className="text-opacity-70 truncate">{entry.teacherName.split(" ").pop()}</p>
                              <p>Room {entry.room}</p>
                              <div className="absolute top-1 right-1 hidden group-hover:flex gap-0.5">
                                <button onClick={() => setEditEntry(entry)} className="p-0.5 bg-white rounded shadow hover:bg-gray-50"><Pencil className="w-2.5 h-2.5" /></button>
                                <button onClick={() => setDeleteId(entry.id)} className="p-0.5 bg-white rounded shadow hover:bg-red-50 text-red-500"><Trash2 className="w-2.5 h-2.5" /></button>
                              </div>
                            </div>
                          ) : (
                            <button onClick={() => setAddOpen(true)} className="w-full h-14 border-2 border-dashed border-gray-200 rounded-xl text-gray-300 hover:border-blue-300 hover:text-blue-400 transition-colors flex items-center justify-center">
                              <Plus className="w-4 h-4" />
                            </button>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Subject Legend */}
      {Object.entries(subjectColorMap).length > 0 && (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mt-4">
          <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Subject Legend</p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(subjectColorMap).map(([subject, color]) => (
              <span key={subject} className={`text-xs px-3 py-1 rounded-full border ${color}`}>{subject}</span>
            ))}
          </div>
        </div>
      )}

      <Modal isOpen={addOpen} onClose={() => setAddOpen(false)} title="Add Timetable Entry" size="xl">
        <TimetableForm onSubmit={handleAdd} onCancel={() => setAddOpen(false)} teachers={teachers} />
      </Modal>
      <Modal isOpen={!!editEntry} onClose={() => setEditEntry(null)} title="Edit Timetable Entry" size="xl">
        {editEntry && <TimetableForm onSubmit={handleEdit} onCancel={() => setEditEntry(null)} initialData={editEntry} teachers={teachers} />}
      </Modal>
      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={() => { if (deleteId) handleDelete(deleteId); setDeleteId(null); }} title="Delete Entry" message="Remove this timetable entry?" />
    </DashboardLayout>
  );
}
