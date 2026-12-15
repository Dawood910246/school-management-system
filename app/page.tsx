"use client";
import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/ui/StatCard";
import { AttendanceChart } from "@/components/dashboard/AttendanceChart";
import { FeesChart } from "@/components/dashboard/FeesChart";
import { RecentStudents } from "@/components/dashboard/RecentStudents";
import { Users, GraduationCap, DollarSign, TrendingUp, BookOpen, Award } from "lucide-react";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard
          title="Total Students"
          value={1248}
          icon={<Users className="w-6 h-6" />}
          trend={3.2}
          iconBg="bg-blue-100"
          iconColor="text-blue-600"
        />
        <StatCard
          title="Total Teachers"
          value={76}
          icon={<GraduationCap className="w-6 h-6" />}
          trend={1.5}
          iconBg="bg-purple-100"
          iconColor="text-purple-600"
        />
        <StatCard
          title="Fees Collected"
          value="Rs. 4,258,000"
          icon={<DollarSign className="w-6 h-6" />}
          trend={8.1}
          iconBg="bg-green-100"
          iconColor="text-green-600"
        />
        <StatCard
          title="Attendance Today"
          value="94.2%"
          icon={<TrendingUp className="w-6 h-6" />}
          trend={-1.3}
          iconBg="bg-orange-100"
          iconColor="text-orange-600"
        />
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-200 text-sm font-medium">Active Classes</p>
              <p className="text-3xl font-bold mt-1">24</p>
              <p className="text-blue-200 text-xs mt-1">Across all grades</p>
            </div>
            <BookOpen className="w-10 h-10 text-blue-300" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-200 text-sm font-medium">Upcoming Exams</p>
              <p className="text-3xl font-bold mt-1">3</p>
              <p className="text-purple-200 text-xs mt-1">Scheduled this month</p>
            </div>
            <Award className="w-10 h-10 text-purple-300" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-2xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-200 text-sm font-medium">Pass Rate</p>
              <p className="text-3xl font-bold mt-1">96.8%</p>
              <p className="text-green-200 text-xs mt-1">Last examination</p>
            </div>
            <TrendingUp className="w-10 h-10 text-green-300" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-6">
        <AttendanceChart />
        <FeesChart />
      </div>

      {/* Recent Students */}
      <RecentStudents />
    </DashboardLayout>
  );
}
