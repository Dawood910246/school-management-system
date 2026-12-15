import React from "react";

type BadgeVariant = "success" | "danger" | "warning" | "info" | "default" | "purple";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  success: "bg-green-100 text-green-700 border-green-200",
  danger: "bg-red-100 text-red-700 border-red-200",
  warning: "bg-orange-100 text-orange-700 border-orange-200",
  info: "bg-blue-100 text-blue-700 border-blue-200",
  default: "bg-gray-100 text-gray-700 border-gray-200",
  purple: "bg-purple-100 text-purple-700 border-purple-200",
};

export function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

export function statusToBadgeVariant(status: string): BadgeVariant {
  const map: Record<string, BadgeVariant> = {
    Active: "success",
    Inactive: "danger",
    Graduated: "info",
    Suspended: "danger",
    "On Leave": "warning",
    Resigned: "danger",
    Retired: "default",
    Paid: "success",
    Pending: "warning",
    Partial: "info",
    Pass: "success",
    Fail: "danger",
    Upcoming: "info",
    Ongoing: "warning",
    Completed: "success",
    Present: "success",
    Absent: "danger",
    Late: "warning",
    Leave: "purple",
  };
  return map[status] || "default";
}
