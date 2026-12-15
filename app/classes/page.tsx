"use client";
import React, { useState, useMemo } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { Modal, ConfirmDialog } from "@/components/ui/Modal";
import { ToastContainer } from "@/components/ui/Toast";
import { EmptyState } from "@/components/ui/EmptyState";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useToast } from "@/hooks/useToast";
import { mockClasses, mockTeachers, CLASSES, SECTIONS, SUBJECTS } from "@/data/mockData";
import { ClassRoom } from "@/types";
import { Plus, Search, Pencil, Trash2, BookOpen, Users, Hash } from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  className: z.string().min(1, "Class required"),
  section: z.string().min(1, "Section required"),
  classTeacherId: z.string().min(1, "Class teacher required"),
  roomNumber: z.string().min(1, "Room number required"),
  capacity: z.number().min(1, "Capacity required"),
});
type FormData = z.infer<typeof schema>;

function ClassForm({ onSubmit, onCancel, initialData, teachers }: { onSubmit: (d: Partial<ClassRoom>) => void; onCancel: () => void; initialData?: Partial<ClassRoom>; teachers: typeof mockTeachers }) {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      className: initialData?.className || "",
      section: initialData?.section || "A",
      classTeacherId: initialData?.classTeacherId || "",
      roomNumber: initialData?.roomNumber || "",
      capacity: initialData?.capacity || 40,
    },
  });

  const submit = (data: FormData) => {
    const teacher = teachers.find((t) => t.id === data.classTeacherId);
    onSubmit({ ...data, classTeacher: teacher?.fullName || "", subjects: SUBJECTS.slice(0, 5) });
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select label="Class *" options={CLASSES.map((c) => ({ value: c, label: c }))} placeholder="Select Class" error={errors.className?.message} {...register("className")} />
        <Select label="Section *" options={SECTIONS.map((s) => ({ value: s, label: `Section ${s}` }))} error={errors.section?.message} {...register("section")} />
        <Select label="Class Teacher *" options={teachers.map((t) => ({ value: t.id, label: t.fullName }))} placeholder="Select Teacher" error={errors.classTeacherId?.message} {...register("classTeacherId")} />
        <Input label="Room Number *" placeholder="e.g. 101" error={errors.roomNumber?.message} {...register("roomNumber")} />
        <Input label="Capacity *" type="number" placeholder="40" error={errors.capacity?.message} {...register("capacity", { valueAsNumber: true })} />
      </div>
      <div className="flex gap-3 justify-end pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary">{initialData?.id ? "Update Class" : "Add Class"}</Button>
      </div>
    </form>
  );
}

export default function ClassesPage() {
  const [classes, setClasses, loaded] = useLocalStorage<ClassRoom[]>("classes", mockClasses);
  const [teachers] = useLocalStorage("teachers", mockTeachers);
  const [search, setSearch] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [editClass, setEditClass] = useState<ClassRoom | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [viewClass, setViewClass] = useState<ClassRoom | null>(null);
  const { toasts, addToast, removeToast } = useToast();

  const filtered = useMemo(() => classes.filter((c) => {
    const q = search.toLowerCase();
    return !search || c.className.toLowerCase().includes(q) || c.classTeacher.toLowerCase().includes(q) || c.roomNumber.toLowerCase().includes(q);
  }), [classes, search]);

  const handleAdd = (data: Partial<ClassRoom>) => {
    setClasses([...classes, { ...data as ClassRoom, id: Date.now().toString(), totalStudents: 0 }]);
    setAddOpen(false);
    addToast("Class added successfully!", "success");
  };

  const handleEdit = (data: Partial<ClassRoom>) => {
    setClasses(classes.map((c) => c.id === editClass?.id ? { ...c, ...data } : c));
    setEditClass(null);
    addToast("Class updated!", "success");
  };

  const handleDelete = (id: string) => {
    setClasses(classes.filter((c) => c.id !== id));
    addToast("Class deleted.", "info");
  };

  if (!loaded) return <DashboardLayout><div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div></DashboardLayout>;

  return (
    <DashboardLayout>
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Classes</h2>
          <p className="text-sm text-gray-500">{classes.length} classes configured</p>
        </div>
        <Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />} onClick={() => setAddOpen(true)}>Add Class</Button>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4">
        <Input placeholder="Search classes..." icon={<Search className="w-4 h-4" />} value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-sm" />
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <EmptyState icon={<BookOpen className="w-8 h-8" />} title="No classes found" action={<Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />} onClick={() => setAddOpen(true)}>Add Class</Button>} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((cls) => (
            <div key={cls.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-5 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold">{cls.className}</h3>
                    <p className="text-blue-200 text-sm">Section {cls.section}</p>
                  </div>
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
              <div className="p-5">
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-blue-400" />
                    <div>
                      <p className="text-gray-400 text-xs">Students</p>
                      <p className="font-semibold text-gray-800">{cls.totalStudents}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Hash className="w-4 h-4 text-orange-400" />
                    <div>
                      <p className="text-gray-400 text-xs">Room</p>
                      <p className="font-semibold text-gray-800">{cls.roomNumber}</p>
                    </div>
                  </div>
                </div>
                <div className="mb-4">
                  <p className="text-xs text-gray-400 mb-1">Class Teacher</p>
                  <p className="text-sm font-medium text-gray-800">{cls.classTeacher}</p>
                </div>
                <div className="mb-4">
                  <p className="text-xs text-gray-400 mb-2">Subjects</p>
                  <div className="flex flex-wrap gap-1">
                    {cls.subjects.slice(0, 4).map((s) => (
                      <span key={s} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">{s}</span>
                    ))}
                    {cls.subjects.length > 4 && (
                      <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">+{cls.subjects.length - 4} more</span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setViewClass(cls)} className="flex-1">Details</Button>
                  <Button variant="ghost" size="sm" icon={<Pencil className="w-3.5 h-3.5" />} onClick={() => setEditClass(cls)} className="flex-1">Edit</Button>
                  <button className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors" onClick={() => setDeleteId(cls.id)}>
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={addOpen} onClose={() => setAddOpen(false)} title="Add New Class" size="lg">
        <ClassForm onSubmit={handleAdd} onCancel={() => setAddOpen(false)} teachers={teachers} />
      </Modal>
      <Modal isOpen={!!editClass} onClose={() => setEditClass(null)} title="Edit Class" size="lg">
        {editClass && <ClassForm onSubmit={handleEdit} onCancel={() => setEditClass(null)} initialData={editClass} teachers={teachers} />}
      </Modal>
      <Modal isOpen={!!viewClass} onClose={() => setViewClass(null)} title="Class Details" size="lg">
        {viewClass && (
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-5 text-white">
              <h3 className="text-2xl font-bold">{viewClass.className} – Section {viewClass.section}</h3>
              <p className="text-blue-200 mt-1">Room {viewClass.roomNumber} · Capacity: {viewClass.capacity}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-gray-50 rounded-xl p-3"><p className="text-gray-400 text-xs mb-1">Class Teacher</p><p className="font-medium text-gray-800">{viewClass.classTeacher}</p></div>
              <div className="bg-gray-50 rounded-xl p-3"><p className="text-gray-400 text-xs mb-1">Total Students</p><p className="font-medium text-gray-800">{viewClass.totalStudents}</p></div>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="text-gray-500 text-xs font-semibold uppercase mb-3">Subjects ({viewClass.subjects.length})</p>
              <div className="flex flex-wrap gap-2">
                {viewClass.subjects.map((s) => (
                  <span key={s} className="bg-blue-50 text-blue-700 text-sm px-3 py-1 rounded-full">{s}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={() => { if (deleteId) handleDelete(deleteId); setDeleteId(null); }} title="Delete Class" message="Are you sure you want to delete this class?" />
    </DashboardLayout>
  );
}
