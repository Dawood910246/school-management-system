"use client";
import React, { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { ToastContainer } from "@/components/ui/Toast";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useToast } from "@/hooks/useToast";
import { defaultSchoolSettings } from "@/data/mockData";
import { SchoolSettings } from "@/types";
import { School, User, Lock, Palette, Bell, ChevronRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

type SettingsTab = "school" | "profile" | "security" | "notifications" | "appearance";

const settingsTabs: { id: SettingsTab; label: string; icon: React.ReactNode }[] = [
  { id: "school", label: "School Information", icon: <School className="w-4 h-4" /> },
  { id: "profile", label: "Profile Settings", icon: <User className="w-4 h-4" /> },
  { id: "security", label: "Security & Password", icon: <Lock className="w-4 h-4" /> },
  { id: "notifications", label: "Notifications", icon: <Bell className="w-4 h-4" /> },
  { id: "appearance", label: "Appearance", icon: <Palette className="w-4 h-4" /> },
];

const schoolSchema = z.object({
  schoolName: z.string().min(2, "School name required"),
  address: z.string().min(5, "Address required"),
  phone: z.string().min(10, "Phone required"),
  email: z.string().email("Invalid email"),
  website: z.string().optional(),
  academicYear: z.string().min(4, "Academic year required"),
  principalName: z.string().min(2, "Principal name required"),
  motto: z.string().optional(),
});

const passwordSchema = z.object({
  currentPassword: z.string().min(6, "Current password required"),
  newPassword: z.string().min(8, "New password must be at least 8 characters"),
  confirmPassword: z.string().min(8, "Confirm password required"),
}).refine((data: { newPassword: string; confirmPassword: string }) => data.newPassword === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("school");
  const [settings, setSettings] = useLocalStorage<SchoolSettings>("schoolSettings", defaultSchoolSettings);
  const { toasts, addToast, removeToast } = useToast();

  const { register: registerSchool, handleSubmit: handleSchoolSubmit, formState: { errors: schoolErrors } } = useForm({
    resolver: zodResolver(schoolSchema),
    defaultValues: settings,
  });

  const { register: registerPassword, handleSubmit: handlePasswordSubmit, formState: { errors: passwordErrors }, reset: resetPassword } = useForm({
    resolver: zodResolver(passwordSchema),
  });

  const saveSchool = (data: Partial<SchoolSettings>) => {
    setSettings(data as SchoolSettings);
    addToast("School settings saved!", "success");
  };

  const changePassword = () => {
    resetPassword();
    addToast("Password updated successfully!", "success");
  };

  return (
    <DashboardLayout>
      <ToastContainer toasts={toasts} removeToast={removeToast} />

      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-800">Settings</h2>
        <p className="text-sm text-gray-500">Manage school configuration and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {settingsTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center justify-between px-4 py-3.5 text-sm transition-colors border-b border-gray-50 last:border-0 ${activeTab === tab.id ? "bg-blue-50 text-blue-700 font-semibold" : "text-gray-600 hover:bg-gray-50"}`}
              >
                <div className="flex items-center gap-3">
                  <div className={activeTab === tab.id ? "text-blue-600" : "text-gray-400"}>{tab.icon}</div>
                  {tab.label}
                </div>
                <ChevronRight className={`w-4 h-4 ${activeTab === tab.id ? "text-blue-500" : "text-gray-300"}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {/* School Information */}
          {activeTab === "school" && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800">School Information</h3>
                <p className="text-sm text-gray-500">Update your school's basic information</p>
              </div>
              <form onSubmit={handleSchoolSubmit(saveSchool)} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <Input label="School Name *" placeholder="Al-Noor Public School" error={schoolErrors.schoolName?.message} {...registerSchool("schoolName")} />
                  </div>
                  <Input label="Principal Name *" placeholder="Dr. Khalid Mehmood" error={schoolErrors.principalName?.message} {...registerSchool("principalName")} />
                  <Input label="Academic Year *" placeholder="2026-2027" error={schoolErrors.academicYear?.message} {...registerSchool("academicYear")} />
                  <Input label="Phone Number *" placeholder="021-34567890" error={schoolErrors.phone?.message} {...registerSchool("phone")} />
                  <Input label="Email Address *" type="email" placeholder="info@school.edu.pk" error={schoolErrors.email?.message} {...registerSchool("email")} />
                  <Input label="Website" placeholder="www.school.edu.pk" {...registerSchool("website")} />
                  <Input label="School Motto" placeholder="Enlightening Minds, Building Futures" {...registerSchool("motto")} />
                  <div className="sm:col-span-2">
                    <Input label="School Address *" placeholder="Full address" error={schoolErrors.address?.message} {...registerSchool("address")} />
                  </div>
                </div>
                <div className="pt-2 flex justify-end">
                  <Button type="submit" variant="primary">Save Changes</Button>
                </div>
              </form>
            </div>
          )}

          {/* Profile Settings */}
          {activeTab === "profile" && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Profile Settings</h3>
                <p className="text-sm text-gray-500">Update your personal information</p>
              </div>
              <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl font-bold">AU</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Admin User</p>
                  <p className="text-sm text-gray-500">System Administrator</p>
                  <Button variant="outline" size="sm" className="mt-2">Change Avatar</Button>
                </div>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="Full Name" defaultValue="Admin User" />
                  <Input label="Role" defaultValue="Administrator" disabled />
                  <Input label="Email" type="email" defaultValue="admin@alnoor.edu.pk" />
                  <Input label="Phone" defaultValue="0300-0000000" />
                </div>
                <div className="pt-2 flex justify-end">
                  <Button variant="primary" onClick={() => addToast("Profile updated!", "success")}>Save Profile</Button>
                </div>
              </div>
            </div>
          )}

          {/* Security */}
          {activeTab === "security" && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Change Password</h3>
                <p className="text-sm text-gray-500">Update your account password</p>
              </div>
              <form onSubmit={handlePasswordSubmit(changePassword)} className="space-y-4 max-w-md">
                <Input label="Current Password *" type="password" placeholder="Enter current password" error={passwordErrors.currentPassword?.message as string} {...registerPassword("currentPassword")} />
                <Input label="New Password *" type="password" placeholder="Minimum 8 characters" error={passwordErrors.newPassword?.message as string} {...registerPassword("newPassword")} />
                <Input label="Confirm New Password *" type="password" placeholder="Repeat new password" error={passwordErrors.confirmPassword?.message as string} {...registerPassword("confirmPassword")} />
                <div className="pt-2 flex justify-end">
                  <Button type="submit" variant="primary">Update Password</Button>
                </div>
              </form>
              <div className="mt-8 pt-6 border-t border-gray-100">
                <h4 className="font-semibold text-gray-800 mb-4">Security Settings</h4>
                <div className="space-y-3">
                  {[
                    { label: "Two-Factor Authentication", description: "Add an extra layer of security", enabled: false },
                    { label: "Login Activity Alerts", description: "Get notified of new logins", enabled: true },
                    { label: "Session Timeout", description: "Auto logout after 30 minutes", enabled: true },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div>
                        <p className="text-sm font-medium text-gray-800">{item.label}</p>
                        <p className="text-xs text-gray-500">{item.description}</p>
                      </div>
                      <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${item.enabled ? "bg-blue-600" : "bg-gray-300"}`}>
                        <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${item.enabled ? "translate-x-5" : "translate-x-0.5"}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Notifications */}
          {activeTab === "notifications" && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Notification Preferences</h3>
                <p className="text-sm text-gray-500">Choose what notifications you receive</p>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Fee Payment Reminders", description: "Notify when fees are overdue" },
                  { label: "Attendance Alerts", description: "Alert for low attendance rates" },
                  { label: "Exam Reminders", description: "Remind about upcoming exams" },
                  { label: "New Student Admissions", description: "Notify on new admissions" },
                  { label: "Teacher Absences", description: "Alert when teachers are absent" },
                  { label: "System Reports", description: "Weekly summary reports" },
                ].map((item, i) => (
                  <div key={item.label} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{item.label}</p>
                      <p className="text-xs text-gray-500">{item.description}</p>
                    </div>
                    <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${i % 2 === 0 ? "bg-blue-600" : "bg-gray-300"}`}>
                      <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${i % 2 === 0 ? "translate-x-5" : "translate-x-0.5"}`} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-6 flex justify-end">
                <Button variant="primary" onClick={() => addToast("Notification preferences saved!", "success")}>Save Preferences</Button>
              </div>
            </div>
          )}

          {/* Appearance */}
          {activeTab === "appearance" && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Appearance Settings</h3>
                <p className="text-sm text-gray-500">Customize the look and feel</p>
              </div>
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-3">Color Theme</label>
                  <div className="grid grid-cols-4 gap-3">
                    {[
                      { name: "Blue (Default)", color: "bg-blue-600" },
                      { name: "Green", color: "bg-green-600" },
                      { name: "Purple", color: "bg-purple-600" },
                      { name: "Red", color: "bg-red-600" },
                    ].map((theme, i) => (
                      <button key={theme.name} className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${i === 0 ? "border-blue-500 bg-blue-50" : "border-gray-100 hover:border-gray-300"}`}>
                        <div className={`w-8 h-8 rounded-full ${theme.color}`} />
                        <span className="text-xs text-gray-600">{theme.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-3">Interface Density</label>
                  <div className="grid grid-cols-3 gap-3">
                    {["Compact", "Default", "Comfortable"].map((density, i) => (
                      <button key={density} className={`py-2 px-4 rounded-xl border-2 text-sm font-medium transition-all ${i === 1 ? "border-blue-500 text-blue-700 bg-blue-50" : "border-gray-100 text-gray-600 hover:border-gray-300"}`}>
                        {density}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-3">Language</label>
                  <Select options={[{ value: "en", label: "English" }, { value: "ur", label: "Urdu" }]} defaultValue="en" className="max-w-xs" />
                </div>
                <div className="pt-2 flex justify-end">
                  <Button variant="primary" onClick={() => addToast("Appearance settings saved!", "success")}>Save Appearance</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
