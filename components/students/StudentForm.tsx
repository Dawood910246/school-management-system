"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Student } from "@/types";
import { CLASSES, SECTIONS } from "@/data/mockData";

const schema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  fatherName: z.string().min(2, "Father's name required"),
  dateOfBirth: z.string().min(1, "Date of birth required"),
  gender: z.enum(["Male", "Female", "Other"]),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number required"),
  address: z.string().min(5, "Address required"),
  class: z.string().min(1, "Class required"),
  section: z.string().min(1, "Section required"),
  admissionDate: z.string().min(1, "Admission date required"),
  previousSchool: z.string().optional(),
  emergencyContact: z.string().min(10, "Emergency contact required"),
  status: z.enum(["Active", "Inactive", "Graduated", "Suspended"]),
});

type FormData = z.infer<typeof schema>;

interface StudentFormProps {
  onSubmit: (data: Partial<Student>) => void;
  onCancel: () => void;
  initialData?: Partial<Student>;
  loading?: boolean;
}

export function StudentForm({ onSubmit, onCancel, initialData, loading }: StudentFormProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: initialData?.fullName || "",
      fatherName: initialData?.fatherName || "",
      dateOfBirth: initialData?.dateOfBirth || "",
      gender: initialData?.gender || "Male",
      email: initialData?.email || "",
      phone: initialData?.phone || "",
      address: initialData?.address || "",
      class: initialData?.class || "",
      section: initialData?.section || "A",
      admissionDate: initialData?.admissionDate || new Date().toISOString().split("T")[0],
      previousSchool: initialData?.previousSchool || "",
      emergencyContact: initialData?.emergencyContact || "",
      status: initialData?.status || "Active",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input label="Full Name *" placeholder="Enter full name" error={errors.fullName?.message} {...register("fullName")} />
        <Input label="Father's Name *" placeholder="Enter father's name" error={errors.fatherName?.message} {...register("fatherName")} />
        <Input label="Date of Birth *" type="date" error={errors.dateOfBirth?.message} {...register("dateOfBirth")} />
        <Select
          label="Gender *"
          error={errors.gender?.message}
          options={[{ value: "Male", label: "Male" }, { value: "Female", label: "Female" }, { value: "Other", label: "Other" }]}
          {...register("gender")}
        />
        <Input label="Email *" type="email" placeholder="student@school.edu.pk" error={errors.email?.message} {...register("email")} />
        <Input label="Phone Number *" placeholder="0300-0000000" error={errors.phone?.message} {...register("phone")} />
        <Select
          label="Class *"
          error={errors.class?.message}
          options={CLASSES.map((c) => ({ value: c, label: c }))}
          placeholder="Select class"
          {...register("class")}
        />
        <Select
          label="Section *"
          error={errors.section?.message}
          options={SECTIONS.map((s) => ({ value: s, label: `Section ${s}` }))}
          {...register("section")}
        />
        <Input label="Admission Date *" type="date" error={errors.admissionDate?.message} {...register("admissionDate")} />
        <Input label="Previous School" placeholder="Enter previous school name" error={errors.previousSchool?.message} {...register("previousSchool")} />
        <Input label="Emergency Contact *" placeholder="0300-0000000" error={errors.emergencyContact?.message} {...register("emergencyContact")} />
        <Select
          label="Status *"
          error={errors.status?.message}
          options={[
            { value: "Active", label: "Active" },
            { value: "Inactive", label: "Inactive" },
            { value: "Graduated", label: "Graduated" },
            { value: "Suspended", label: "Suspended" },
          ]}
          {...register("status")}
        />
      </div>
      <Input label="Address *" placeholder="Enter full address" error={errors.address?.message} {...register("address")} />

      <div className="flex gap-3 pt-2 justify-end">
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary" loading={loading}>
          {initialData?.id ? "Update Student" : "Add Student"}
        </Button>
      </div>
    </form>
  );
}
