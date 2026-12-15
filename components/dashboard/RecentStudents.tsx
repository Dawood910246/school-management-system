"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Eye, Pencil, ArrowRight } from "lucide-react";
import { mockStudents } from "@/data/mockData";
import { Badge, statusToBadgeVariant } from "@/components/ui/Badge";
import { Pagination } from "@/components/ui/Pagination";

const ITEMS_PER_PAGE = 5;

export function RecentStudents() {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(mockStudents.length / ITEMS_PER_PAGE);
  const paginated = mockStudents.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
      <div className="flex items-center justify-between p-6 border-b border-gray-100">
        <div>
          <h3 className="font-semibold text-gray-800">Recent Students</h3>
          <p className="text-sm text-gray-500 mt-0.5">Latest student registrations</p>
        </div>
        <Link href="/students" className="flex items-center gap-1 text-sm text-blue-600 font-medium hover:underline">
          View All <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              {["Student", "Class", "Status", "Fees", "Admission Date", "Actions"].map((h) => (
                <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {paginated.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-700 font-semibold text-sm">
                        {student.fullName.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{student.fullName}</p>
                      <p className="text-xs text-gray-400">{student.studentId}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-700">{student.class} – {student.section}</span>
                </td>
                <td className="px-6 py-4">
                  <Badge variant={statusToBadgeVariant(student.status)}>{student.status}</Badge>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-gray-800">Rs. {student.fees?.toLocaleString()}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-500">{new Date(student.admissionDate).toLocaleDateString("en-PK", { year: "numeric", month: "short", day: "numeric" })}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Link href={`/students/${student.id}`}>
                      <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View">
                        <Eye className="w-4 h-4" />
                      </button>
                    </Link>
                    <Link href={`/students/${student.id}/edit`}>
                      <button className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors" title="Edit">
                        <Pencil className="w-4 h-4" />
                      </button>
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-6 py-4">
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
          totalItems={mockStudents.length}
          itemsPerPage={ITEMS_PER_PAGE}
        />
      </div>
    </div>
  );
}
