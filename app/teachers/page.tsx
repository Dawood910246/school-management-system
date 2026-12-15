"use client";
import React, { useState, useMemo } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { Badge, statusToBadgeVariant } from "@/components/ui/Badge";
import { Modal, ConfirmDialog } from "@/components/ui/Modal";
import { Pagination } from "@/components/ui/Pagination";
import { EmptyState } from "@/components/ui/EmptyState";
import { ToastContainer } from "@/components/ui/Toast";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useToast } from "@/hooks/useToast";
import { mockTeachers, SUBJECTS, CLASSES } from "@/data/mockData";
import { Teacher } from "@/types";
import { Plus, Search, Eye, Pencil, Trash2, GraduationCap, Mail, Phone } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  fullName: z.string().min(2, "Name required"),
  gender: z.enum(["Male", "Female", "Other"]),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Phone required"),
  address: z.string().min(5, "Address required"),
  qualification: z.string().min(2, "Qualification required"),
  subject: z.string().min(1, "Subject required"),
  joiningDate: z.string().min(1, "Joining date required"),
  salary: z.number().min(1, "Salary required"),
  employmentStatus: z.enum(["Active", "On Leave", "Resigned", "Retired"]),
});
type FormData = z.infer<typeof schema>;

function TeacherForm({ onSubmit, onCancel, initialData }: { onSubmit: (d: Partial<Teacher>) => void; onCancel: () => void; initialData?: Partial<Teacher> }) {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: initialData?.fullName || "",
      gender: initialData?.gender || "Male",
      email: initialData?.email || "",
      phone: initialData?.phone || "",
      address: initialData?.address || "",
      qualification: initialData?.qualification || "",
      subject: initialData?.subject || "",
      joiningDate: initialData?.joiningDate || new Date().toISOString().split("T")[0],
      salary: initialData?.salary || 50000,
      employmentStatus: initialData?.employmentStatus || "Active",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Full Name *" placeholder="Dr. / Mr. / Ms." error={errors.fullName?.message} {...register("fullName")} />
        <Select label="Gender *" options={[{ value: "Male", label: "Male" }, { value: "Female", label: "Female" }, { value: "Other", label: "Other" }]} error={errors.gender?.message} {...register("gender")} />
        <Input label="Email *" type="email" placeholder="teacher@school.edu.pk" error={errors.email?.message} {...register("email")} />
        <Input label="Phone *" placeholder="0300-0000000" error={errors.phone?.message} {...register("phone")} />
        <Input label="Qualification *" placeholder="M.Sc / M.Ed / PhD" error={errors.qualification?.message} {...register("qualification")} />
        <Select label="Subject *" options={SUBJECTS.map((s) => ({ value: s, label: s }))} placeholder="Select Subject" error={errors.subject?.message} {...register("subject")} />
        <Input label="Joining Date *" type="date" error={errors.joiningDate?.message} {...register("joiningDate")} />
        <Input label="Monthly Salary (Rs.) *" type="number" placeholder="50000" error={errors.salary?.message} {...register("salary", { valueAsNumber: true })} />
        <Select label="Employment Status *" options={[{ value: "Active", label: "Active" }, { value: "On Leave", label: "On Leave" }, { value: "Resigned", label: "Resigned" }, { value: "Retired", label: "Retired" }]} error={errors.employmentStatus?.message} {...register("employmentStatus")} />
      </div>
      <Input label="Address *" placeholder="Full address" error={errors.address?.message} {...register("address")} />
      <div className="flex gap-3 justify-end pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary">{initialData?.id ? "Update Teacher" : "Add Teacher"}</Button>
      </div>
    </form>
  );
}

const ITEMS_PER_PAGE = 8;

export default function TeachersPage() {
  const [teachers, setTeachers, loaded] = useLocalStorage<Teacher[]>("teachers", mockTeachers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [addOpen, setAddOpen] = useState(false);
  const [editTeacher, setEditTeacher] = useState<Teacher | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [viewTeacher, setViewTeacher] = useState<Teacher | null>(null);
  const { toasts, addToast, removeToast } = useToast();

  const filtered = useMemo(() => teachers.filter((t) => {
    const q = search.toLowerCase();
    return (!search || t.fullName.toLowerCase().includes(q) || t.teacherId.toLowerCase().includes(q) || t.subject.toLowerCase().includes(q)) && (!statusFilter || t.employmentStatus === statusFilter);
  }), [teachers, search, statusFilter]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const generateId = () => `TCH-${new Date().getFullYear()}-${String(teachers.length + 1).padStart(3, "0")}`;

  const handleAdd = (data: Partial<Teacher>) => {
    setTeachers([...teachers, { ...data as Teacher, id: Date.now().toString(), teacherId: generateId(), assignedClasses: [], profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.fullName}` }]);
    setAddOpen(false);
    addToast("Teacher added successfully!", "success");
  };

  const handleEdit = (data: Partial<Teacher>) => {
    setTeachers(teachers.map((t) => t.id === editTeacher?.id ? { ...t, ...data } : t));
    setEditTeacher(null);
    addToast("Teacher updated!", "success");
  };

  const handleDelete = (id: string) => {
    setTeachers(teachers.filter((t) => t.id !== id));
    addToast("Teacher deleted.", "info");
  };

  if (!loaded) return <DashboardLayout><div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div></DashboardLayout>;

  return (
    <DashboardLayout>
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Teachers</h2>
          <p className="text-sm text-gray-500">{teachers.length} teaching staff members</p>
        </div>
        <Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />} onClick={() => setAddOpen(true)}>Add Teacher</Button>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4">
        <div className="flex flex-wrap gap-3">
          <div className="flex-1 min-w-48">
            <Input placeholder="Search teachers..." icon={<Search className="w-4 h-4" />} value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
          </div>
          <div className="w-40">
            <Select options={[{ value: "Active", label: "Active" }, { value: "On Leave", label: "On Leave" }, { value: "Resigned", label: "Resigned" }, { value: "Retired", label: "Retired" }]} placeholder="All Statuses" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }} />
          </div>
          {(search || statusFilter) && <Button variant="ghost" size="sm" onClick={() => { setSearch(""); setStatusFilter(""); setPage(1); }}>Clear</Button>}
        </div>
      </div>

      {/* Teacher Cards */}
      {paginated.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
          <EmptyState icon={<GraduationCap className="w-8 h-8" />} title="No teachers found" action={<Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />} onClick={() => setAddOpen(true)}>Add Teacher</Button>} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {paginated.map((teacher) => (
            <div key={teacher.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full flex items-center justify-center">
                    <span className="text-purple-700 font-bold text-lg">{teacher.fullName.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{teacher.fullName}</p>
                    <p className="text-xs text-gray-400">{teacher.teacherId}</p>
                  </div>
                </div>
                <Badge variant={statusToBadgeVariant(teacher.employmentStatus)}>{teacher.employmentStatus}</Badge>
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <GraduationCap className="w-4 h-4 text-purple-400" />
                  <span>{teacher.subject}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Mail className="w-4 h-4 text-blue-400" />
                  <span className="truncate">{teacher.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Phone className="w-4 h-4 text-green-400" />
                  <span>{teacher.phone}</span>
                </div>
              </div>
              <div className="text-xs text-gray-500 mb-4">
                Classes: {teacher.assignedClasses.length > 0 ? teacher.assignedClasses.join(", ") : "Not assigned"}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" icon={<Eye className="w-3.5 h-3.5" />} onClick={() => setViewTeacher(teacher)} className="flex-1">View</Button>
                <Button variant="ghost" size="sm" icon={<Pencil className="w-3.5 h-3.5" />} onClick={() => setEditTeacher(teacher)} className="flex-1">Edit</Button>
                <button className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors" onClick={() => setDeleteId(teacher.id)}>
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="mt-4">
        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length} itemsPerPage={ITEMS_PER_PAGE} />
      </div>

      {/* Modals */}
      <Modal isOpen={addOpen} onClose={() => setAddOpen(false)} title="Add New Teacher" size="2xl">
        <TeacherForm onSubmit={handleAdd} onCancel={() => setAddOpen(false)} />
      </Modal>
      <Modal isOpen={!!editTeacher} onClose={() => setEditTeacher(null)} title="Edit Teacher" size="2xl">
        {editTeacher && <TeacherForm onSubmit={handleEdit} onCancel={() => setEditTeacher(null)} initialData={editTeacher} />}
      </Modal>
      <Modal isOpen={!!viewTeacher} onClose={() => setViewTeacher(null)} title="Teacher Details" size="lg">
        {viewTeacher && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white text-2xl font-bold">{viewTeacher.fullName.charAt(0)}</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">{viewTeacher.fullName}</h3>
                <p className="text-gray-500">{viewTeacher.teacherId} · {viewTeacher.subject}</p>
                <Badge variant={statusToBadgeVariant(viewTeacher.employmentStatus)} className="mt-1">{viewTeacher.employmentStatus}</Badge>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[
                ["Email", viewTeacher.email],
                ["Phone", viewTeacher.phone],
                ["Qualification", viewTeacher.qualification],
                ["Joining Date", new Date(viewTeacher.joiningDate).toLocaleDateString("en-PK", { year: "numeric", month: "long", day: "numeric" })],
                ["Monthly Salary", `Rs. ${viewTeacher.salary.toLocaleString()}`],
                ["Gender", viewTeacher.gender],
              ].map(([label, value]) => (
                <div key={label} className="bg-gray-50 rounded-xl p-3">
                  <p className="text-gray-400 text-xs mb-0.5">{label}</p>
                  <p className="text-gray-800 font-medium">{value}</p>
                </div>
              ))}
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-sm">
              <p className="text-gray-400 text-xs mb-1">Address</p>
              <p className="text-gray-800">{viewTeacher.address}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-sm">
              <p className="text-gray-400 text-xs mb-1">Assigned Classes</p>
              <p className="text-gray-800">{viewTeacher.assignedClasses.length > 0 ? viewTeacher.assignedClasses.join(", ") : "None assigned"}</p>
            </div>
          </div>
        )}
      </Modal>
      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={() => { if (deleteId) handleDelete(deleteId); setDeleteId(null); }} title="Delete Teacher" message="Are you sure you want to delete this teacher?" />
    </DashboardLayout>
  );
}
