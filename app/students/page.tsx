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
import { StudentForm } from "@/components/students/StudentForm";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useToast } from "@/hooks/useToast";
import { mockStudents, CLASSES } from "@/data/mockData";
import { Student } from "@/types";
import { Plus, Search, Eye, Pencil, Trash2, Users, Download, Filter } from "lucide-react";
import Link from "next/link";

const ITEMS_PER_PAGE = 8;

export default function StudentsPage() {
  const [students, setStudents, loaded] = useLocalStorage<Student[]>("students", mockStudents);
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("");
  const [genderFilter, setGenderFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [addOpen, setAddOpen] = useState(false);
  const [editStudent, setEditStudent] = useState<Student | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { toasts, addToast, removeToast } = useToast();

  const filtered = useMemo(() => {
    return students.filter((s) => {
      const q = search.toLowerCase();
      return (
        (!search || s.fullName.toLowerCase().includes(q) || s.studentId.toLowerCase().includes(q) || s.email.toLowerCase().includes(q)) &&
        (!classFilter || s.class === classFilter) &&
        (!genderFilter || s.gender === genderFilter) &&
        (!statusFilter || s.status === statusFilter)
      );
    });
  }, [students, search, classFilter, genderFilter, statusFilter]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const generateId = () => `STU-${new Date().getFullYear()}-${String(students.length + 1).padStart(3, "0")}`;

  const handleAdd = (data: Partial<Student>) => {
    const newStudent: Student = {
      ...data as Student,
      id: Date.now().toString(),
      studentId: generateId(),
      profilePicture: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.fullName}`,
      fees: 5000,
    };
    setStudents([...students, newStudent]);
    setAddOpen(false);
    addToast("Student added successfully!", "success");
  };

  const handleEdit = (data: Partial<Student>) => {
    setStudents(students.map((s) => s.id === editStudent?.id ? { ...s, ...data } : s));
    setEditStudent(null);
    addToast("Student updated successfully!", "success");
  };

  const handleDelete = (id: string) => {
    setStudents(students.filter((s) => s.id !== id));
    addToast("Student deleted.", "info");
  };

  if (!loaded) {
    return <DashboardLayout><div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div></DashboardLayout>;
  }

  return (
    <DashboardLayout>
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Students</h2>
          <p className="text-sm text-gray-500">{students.length} students enrolled</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" icon={<Download className="w-4 h-4" />}>Export</Button>
          <Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />} onClick={() => setAddOpen(true)}>
            Add Student
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4">
        <div className="flex flex-wrap gap-3">
          <div className="flex-1 min-w-48">
            <Input
              placeholder="Search students..."
              icon={<Search className="w-4 h-4" />}
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            />
          </div>
          <div className="w-40">
            <Select
              options={CLASSES.map((c) => ({ value: c, label: c }))}
              placeholder="All Classes"
              value={classFilter}
              onChange={(e) => { setClassFilter(e.target.value); setPage(1); }}
            />
          </div>
          <div className="w-36">
            <Select
              options={[{ value: "Male", label: "Male" }, { value: "Female", label: "Female" }, { value: "Other", label: "Other" }]}
              placeholder="All Genders"
              value={genderFilter}
              onChange={(e) => { setGenderFilter(e.target.value); setPage(1); }}
            />
          </div>
          <div className="w-36">
            <Select
              options={[{ value: "Active", label: "Active" }, { value: "Inactive", label: "Inactive" }, { value: "Graduated", label: "Graduated" }, { value: "Suspended", label: "Suspended" }]}
              placeholder="All Statuses"
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            />
          </div>
          {(search || classFilter || genderFilter || statusFilter) && (
            <Button variant="ghost" size="sm" onClick={() => { setSearch(""); setClassFilter(""); setGenderFilter(""); setStatusFilter(""); setPage(1); }}>
              Clear Filters
            </Button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        {paginated.length === 0 ? (
          <EmptyState
            icon={<Users className="w-8 h-8" />}
            title="No students found"
            description="Try adjusting your search or filters"
            action={<Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />} onClick={() => setAddOpen(true)}>Add Student</Button>}
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    {["Student", "Class", "Gender", "Phone", "Status", "Actions"].map((h) => (
                      <th key={h} className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {paginated.map((student) => (
                    <tr key={student.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                            <span className="text-blue-700 font-bold text-sm">{student.fullName.charAt(0)}</span>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-800">{student.fullName}</p>
                            <p className="text-xs text-gray-400">{student.studentId}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">{student.class} – {student.section}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{student.gender}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{student.phone}</td>
                      <td className="px-6 py-4"><Badge variant={statusToBadgeVariant(student.status)}>{student.status}</Badge></td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1">
                          <Link href={`/students/${student.id}`}>
                            <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View"><Eye className="w-4 h-4" /></button>
                          </Link>
                          <button className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors" title="Edit" onClick={() => setEditStudent(student)}>
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Delete" onClick={() => setDeleteId(student.id)}>
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4">
              <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length} itemsPerPage={ITEMS_PER_PAGE} />
            </div>
          </>
        )}
      </div>

      {/* Add Modal */}
      <Modal isOpen={addOpen} onClose={() => setAddOpen(false)} title="Add New Student" size="2xl">
        <StudentForm onSubmit={handleAdd} onCancel={() => setAddOpen(false)} />
      </Modal>

      {/* Edit Modal */}
      <Modal isOpen={!!editStudent} onClose={() => setEditStudent(null)} title="Edit Student" size="2xl">
        {editStudent && <StudentForm onSubmit={handleEdit} onCancel={() => setEditStudent(null)} initialData={editStudent} />}
      </Modal>

      {/* Delete Confirm */}
      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => { if (deleteId) handleDelete(deleteId); setDeleteId(null); }}
        title="Delete Student"
        message="Are you sure you want to delete this student? This action cannot be undone."
      />
    </DashboardLayout>
  );
}
