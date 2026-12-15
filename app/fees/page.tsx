"use client";
import React, { useState, useMemo, useRef } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { Badge, statusToBadgeVariant } from "@/components/ui/Badge";
import { Modal, ConfirmDialog } from "@/components/ui/Modal";
import { Pagination } from "@/components/ui/Pagination";
import { ToastContainer } from "@/components/ui/Toast";
import { StatCard } from "@/components/ui/StatCard";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useToast } from "@/hooks/useToast";
import { mockFees, mockStudents } from "@/data/mockData";
import { FeeRecord, PaymentStatus } from "@/types";
import { Plus, Search, Eye, Pencil, Trash2, DollarSign, CheckCircle, Clock, AlertCircle, Printer } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  studentId: z.string().min(1, "Student required"),
  feeMonth: z.string().min(1, "Month required"),
  tuitionFee: z.number().min(0),
  admissionFee: z.number().min(0),
  otherCharges: z.number().min(0),
  discount: z.number().min(0),
  paidAmount: z.number().min(0),
  paymentDate: z.string().optional(),
  paymentStatus: z.enum(["Paid", "Pending", "Partial"]),
});
type FormData = z.infer<typeof schema>;

function FeeForm({ onSubmit, onCancel, initialData, students }: { onSubmit: (d: Partial<FeeRecord>) => void; onCancel: () => void; initialData?: Partial<FeeRecord>; students: typeof mockStudents }) {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      studentId: initialData?.studentId || "",
      feeMonth: initialData?.feeMonth || "",
      tuitionFee: initialData?.tuitionFee || 5000,
      admissionFee: initialData?.admissionFee || 0,
      otherCharges: initialData?.otherCharges || 500,
      discount: initialData?.discount || 0,
      paidAmount: initialData?.paidAmount || 0,
      paymentDate: initialData?.paymentDate || "",
      paymentStatus: initialData?.paymentStatus || "Pending",
    },
  });
  const tuition = watch("tuitionFee") || 0;
  const admission = watch("admissionFee") || 0;
  const other = watch("otherCharges") || 0;
  const discount = watch("discount") || 0;
  const totalAmount = tuition + admission + other - discount;

  const submit = (data: FormData) => {
    const student = students.find((s) => s.id === data.studentId);
    const totalAmount = data.tuitionFee + data.admissionFee + data.otherCharges - data.discount;
    onSubmit({
      ...data,
      studentName: student?.fullName || "",
      class: student?.class || "",
      totalAmount,
      remainingBalance: totalAmount - data.paidAmount,
      invoiceNumber: `INV-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 1000)).padStart(3, "0")}`,
    });
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select label="Student *" options={students.map((s) => ({ value: s.id, label: `${s.fullName} (${s.class})` }))} placeholder="Select Student" error={errors.studentId?.message} {...register("studentId")} />
        <Input label="Fee Month *" placeholder="e.g. December 2026" error={errors.feeMonth?.message} {...register("feeMonth")} />
        <Input label="Tuition Fee (Rs.)" type="number" error={errors.tuitionFee?.message} {...register("tuitionFee", { valueAsNumber: true })} />
        <Input label="Admission Fee (Rs.)" type="number" error={errors.admissionFee?.message} {...register("admissionFee", { valueAsNumber: true })} />
        <Input label="Other Charges (Rs.)" type="number" error={errors.otherCharges?.message} {...register("otherCharges", { valueAsNumber: true })} />
        <Input label="Discount (Rs.)" type="number" error={errors.discount?.message} {...register("discount", { valueAsNumber: true })} />
        <Input label="Paid Amount (Rs.)" type="number" error={errors.paidAmount?.message} {...register("paidAmount", { valueAsNumber: true })} />
        <Input label="Payment Date" type="date" {...register("paymentDate")} />
        <Select label="Payment Status *" options={[{ value: "Paid", label: "Paid" }, { value: "Pending", label: "Pending" }, { value: "Partial", label: "Partial" }]} error={errors.paymentStatus?.message} {...register("paymentStatus")} />
      </div>
      <div className="bg-blue-50 rounded-xl p-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Total Amount:</span>
          <span className="font-bold text-blue-700 text-lg">Rs. {totalAmount.toLocaleString()}</span>
        </div>
      </div>
      <div className="flex gap-3 justify-end pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary">{initialData?.id ? "Update Fee" : "Add Fee Record"}</Button>
      </div>
    </form>
  );
}

function FeeInvoice({ fee }: { fee: FeeRecord }) {
  return (
    <div className="bg-white p-8 text-sm font-sans">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-blue-800">Al-Noor Public School</h1>
        <p className="text-gray-500">Plot 45, Main Shahrah-e-Faisal, Karachi</p>
        <p className="text-gray-500">Tel: 021-34567890 | Email: info@alnoorschool.edu.pk</p>
        <div className="mt-3 inline-block bg-blue-50 border border-blue-200 rounded-lg px-4 py-1">
          <span className="font-bold text-blue-700">FEE RECEIPT</span>
        </div>
      </div>
      <div className="flex justify-between mb-6 text-xs">
        <div>
          <p><span className="text-gray-500">Invoice No:</span> <strong>{fee.invoiceNumber}</strong></p>
          <p><span className="text-gray-500">Student:</span> <strong>{fee.studentName}</strong></p>
          <p><span className="text-gray-500">Class:</span> <strong>{fee.class}</strong></p>
        </div>
        <div className="text-right">
          <p><span className="text-gray-500">Date:</span> <strong>{fee.paymentDate ? new Date(fee.paymentDate).toLocaleDateString() : "N/A"}</strong></p>
          <p><span className="text-gray-500">Month:</span> <strong>{fee.feeMonth}</strong></p>
        </div>
      </div>
      <table className="w-full border-collapse border border-gray-200 text-xs mb-4">
        <thead><tr className="bg-blue-50">{["Description", "Amount (Rs.)"].map((h) => <th key={h} className="border border-gray-200 px-4 py-2 text-left">{h}</th>)}</tr></thead>
        <tbody>
          {[["Tuition Fee", fee.tuitionFee], ["Admission Fee", fee.admissionFee], ["Other Charges", fee.otherCharges], ["Discount", `-${fee.discount}`]].map(([label, amount]) => (
            <tr key={label as string}><td className="border border-gray-200 px-4 py-2">{label}</td><td className="border border-gray-200 px-4 py-2">{typeof amount === "number" ? amount.toLocaleString() : amount}</td></tr>
          ))}
          <tr className="bg-blue-50 font-bold"><td className="border border-gray-200 px-4 py-2">Total Amount</td><td className="border border-gray-200 px-4 py-2">{fee.totalAmount.toLocaleString()}</td></tr>
          <tr><td className="border border-gray-200 px-4 py-2">Paid Amount</td><td className="border border-gray-200 px-4 py-2 text-green-700">{fee.paidAmount.toLocaleString()}</td></tr>
          <tr className={fee.remainingBalance > 0 ? "text-red-600" : "text-green-600"}><td className="border border-gray-200 px-4 py-2 font-bold">Remaining Balance</td><td className="border border-gray-200 px-4 py-2 font-bold">{fee.remainingBalance.toLocaleString()}</td></tr>
        </tbody>
      </table>
      <div className="flex justify-between mt-8 text-xs text-gray-400">
        <div><p className="border-t border-gray-300 pt-1 mt-8 w-32 text-center">Student Signature</p></div>
        <div><p className="border-t border-gray-300 pt-1 mt-8 w-32 text-center">Authorized Signature</p></div>
      </div>
    </div>
  );
}

const ITEMS_PER_PAGE = 10;

export default function FeesPage() {
  const [fees, setFees, loaded] = useLocalStorage<FeeRecord[]>("fees", mockFees);
  const [students] = useLocalStorage("students", mockStudents);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<PaymentStatus | "">("");
  const [page, setPage] = useState(1);
  const [addOpen, setAddOpen] = useState(false);
  const [editFee, setEditFee] = useState<FeeRecord | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [invoiceFee, setInvoiceFee] = useState<FeeRecord | null>(null);
  const { toasts, addToast, removeToast } = useToast();

  const filtered = useMemo(() => fees.filter((f) => {
    const q = search.toLowerCase();
    return (!search || f.studentName.toLowerCase().includes(q) || f.studentId.toLowerCase().includes(q) || f.feeMonth.toLowerCase().includes(q)) && (!statusFilter || f.paymentStatus === statusFilter);
  }), [fees, search, statusFilter]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const stats = useMemo(() => {
    const paid = fees.filter((f) => f.paymentStatus === "Paid");
    const pending = fees.filter((f) => f.paymentStatus === "Pending");
    const partial = fees.filter((f) => f.paymentStatus === "Partial");
    const totalCollected = fees.reduce((sum, f) => sum + f.paidAmount, 0);
    return { paid: paid.length, pending: pending.length, partial: partial.length, totalCollected };
  }, [fees]);

  const handleAdd = (data: Partial<FeeRecord>) => {
    setFees([...fees, { ...data as FeeRecord, id: Date.now().toString() }]);
    setAddOpen(false);
    addToast("Fee record added!", "success");
  };

  const handleEdit = (data: Partial<FeeRecord>) => {
    setFees(fees.map((f) => f.id === editFee?.id ? { ...f, ...data } : f));
    setEditFee(null);
    addToast("Fee record updated!", "success");
  };

  const handleDelete = (id: string) => {
    setFees(fees.filter((f) => f.id !== id));
    addToast("Fee record deleted.", "info");
  };

  if (!loaded) return <DashboardLayout><div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div></DashboardLayout>;

  return (
    <DashboardLayout>
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Collected" value={`Rs. ${stats.totalCollected.toLocaleString()}`} icon={<DollarSign className="w-6 h-6" />} iconBg="bg-green-100" iconColor="text-green-600" />
        <StatCard title="Paid Records" value={stats.paid} icon={<CheckCircle className="w-6 h-6" />} iconBg="bg-blue-100" iconColor="text-blue-600" />
        <StatCard title="Pending Records" value={stats.pending} icon={<Clock className="w-6 h-6" />} iconBg="bg-orange-100" iconColor="text-orange-600" />
        <StatCard title="Partial Records" value={stats.partial} icon={<AlertCircle className="w-6 h-6" />} iconBg="bg-purple-100" iconColor="text-purple-600" />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Fee Records</h2>
          <p className="text-sm text-gray-500">{fees.length} records total</p>
        </div>
        <Button variant="primary" size="sm" icon={<Plus className="w-4 h-4" />} onClick={() => setAddOpen(true)}>Add Fee Record</Button>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4">
        <div className="flex flex-wrap gap-3">
          <div className="flex-1 min-w-48">
            <Input placeholder="Search by student or month..." icon={<Search className="w-4 h-4" />} value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
          </div>
          <div className="w-40">
            <Select options={[{ value: "Paid", label: "Paid" }, { value: "Pending", label: "Pending" }, { value: "Partial", label: "Partial" }]} placeholder="All Statuses" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value as PaymentStatus | ""); setPage(1); }} />
          </div>
          {(search || statusFilter) && <Button variant="ghost" size="sm" onClick={() => { setSearch(""); setStatusFilter(""); setPage(1); }}>Clear</Button>}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                {["Student", "Month", "Total", "Paid", "Balance", "Status", "Actions"].map((h) => (
                  <th key={h} className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginated.map((fee) => (
                <tr key={fee.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{fee.studentName}</p>
                      <p className="text-xs text-gray-400">{fee.class}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{fee.feeMonth}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-800">Rs. {fee.totalAmount.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm font-medium text-green-600">Rs. {fee.paidAmount.toLocaleString()}</td>
                  <td className="px-6 py-4 text-sm font-medium text-red-500">Rs. {fee.remainingBalance.toLocaleString()}</td>
                  <td className="px-6 py-4"><Badge variant={statusToBadgeVariant(fee.paymentStatus)}>{fee.paymentStatus}</Badge></td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Invoice" onClick={() => setInvoiceFee(fee)}>
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors" title="Edit" onClick={() => setEditFee(fee)}>
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Delete" onClick={() => setDeleteId(fee.id)}>
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginated.length === 0 && (
                <tr><td colSpan={7} className="px-6 py-12 text-center text-gray-500 text-sm">No fee records found</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4">
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length} itemsPerPage={ITEMS_PER_PAGE} />
        </div>
      </div>

      <Modal isOpen={addOpen} onClose={() => setAddOpen(false)} title="Add Fee Record" size="2xl">
        <FeeForm onSubmit={handleAdd} onCancel={() => setAddOpen(false)} students={students} />
      </Modal>
      <Modal isOpen={!!editFee} onClose={() => setEditFee(null)} title="Edit Fee Record" size="2xl">
        {editFee && <FeeForm onSubmit={handleEdit} onCancel={() => setEditFee(null)} initialData={editFee} students={students} />}
      </Modal>
      <Modal isOpen={!!invoiceFee} onClose={() => setInvoiceFee(null)} title="Fee Invoice" size="lg">
        {invoiceFee && (
          <div>
            <FeeInvoice fee={invoiceFee} />
            <div className="flex justify-end mt-4 no-print">
              <Button variant="primary" icon={<Printer className="w-4 h-4" />} onClick={() => window.print()}>Print Invoice</Button>
            </div>
          </div>
        )}
      </Modal>
      <ConfirmDialog isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={() => { if (deleteId) handleDelete(deleteId); setDeleteId(null); }} title="Delete Fee Record" message="Are you sure you want to delete this fee record?" />
    </DashboardLayout>
  );
}
