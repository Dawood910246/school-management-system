"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Users, GraduationCap, BookOpen,
  ClipboardCheck, DollarSign, FileText, BarChart2,
  Calendar, Settings, ChevronLeft, ChevronRight,
  School, LogOut, User,
} from "lucide-react";

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/students", icon: Users, label: "Students" },
  { href: "/teachers", icon: GraduationCap, label: "Teachers" },
  { href: "/classes", icon: BookOpen, label: "Classes" },
  { href: "/attendance", icon: ClipboardCheck, label: "Attendance" },
  { href: "/fees", icon: DollarSign, label: "Fees Management" },
  { href: "/exams", icon: FileText, label: "Exams" },
  { href: "/results", icon: BarChart2, label: "Results" },
  { href: "/timetable", icon: Calendar, label: "Timetable" },
  { href: "/settings", icon: Settings, label: "Settings" },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-blue-800/40">
        <div className="w-9 h-9 bg-blue-400 rounded-xl flex items-center justify-center flex-shrink-0">
          <School className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <p className="text-white font-bold text-sm leading-tight truncate">Al-Noor Public</p>
            <p className="text-blue-300 text-xs truncate">School</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto">
        {navItems.map(({ href, icon: Icon, label }) => (
          <Link
            key={href}
            href={href}
            onClick={onMobileClose}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative ${
              isActive(href)
                ? "bg-blue-500 text-white shadow-lg shadow-blue-500/30"
                : "text-blue-100/70 hover:bg-blue-800/50 hover:text-white"
            }`}
            title={collapsed ? label : undefined}
          >
            <Icon className={`w-5 h-5 flex-shrink-0 ${isActive(href) ? "text-white" : "text-blue-300 group-hover:text-white"}`} />
            {!collapsed && (
              <span className="text-sm font-medium truncate">{label}</span>
            )}
            {collapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                {label}
              </div>
            )}
          </Link>
        ))}
      </nav>

      {/* User Profile */}
      <div className="border-t border-blue-800/40 p-3">
        <div className={`flex items-center gap-3 px-2 py-2 rounded-xl ${collapsed ? "justify-center" : ""}`}>
          <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center flex-shrink-0">
            <User className="w-4 h-4 text-white" />
          </div>
          {!collapsed && (
            <div className="flex-1 overflow-hidden">
              <p className="text-white text-sm font-medium truncate">Admin User</p>
              <p className="text-blue-300 text-xs truncate">Administrator</p>
            </div>
          )}
          {!collapsed && (
            <button className="text-blue-300 hover:text-white transition-colors p-1" title="Logout">
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Mobile Drawer */}
      <aside
        className={`fixed left-0 top-0 h-full z-40 lg:hidden transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } w-64 bg-[#0f2057] flex flex-col`}
      >
        {sidebarContent}
      </aside>

      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col h-full bg-[#0f2057] transition-all duration-300 ${
          collapsed ? "w-16" : "w-64"
        } flex-shrink-0 relative`}
      >
        {sidebarContent}
        {/* Collapse Toggle */}
        <button
          onClick={onToggle}
          className="absolute -right-3 top-20 w-6 h-6 bg-blue-600 hover:bg-blue-500 text-white rounded-full flex items-center justify-center shadow-lg transition-colors z-10"
        >
          {collapsed ? (
            <ChevronRight className="w-3.5 h-3.5" />
          ) : (
            <ChevronLeft className="w-3.5 h-3.5" />
          )}
        </button>
      </aside>
    </>
  );
}
