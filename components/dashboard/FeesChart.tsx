"use client";
import React from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from "recharts";
import { feesCollectionData } from "@/data/mockData";

export function FeesChart() {
  const currentMonth = new Date().getMonth();

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-semibold text-gray-800">Fees Collection</h3>
          <p className="text-sm text-gray-500 mt-0.5">Monthly revenue overview</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <div className="w-3 h-3 rounded-full bg-indigo-500" />
          Monthly Collection
        </div>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={feesCollectionData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }} barSize={22}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} tickFormatter={(v: unknown) => `${((v as number) / 1000).toFixed(0)}k`} />
          <Tooltip
            contentStyle={{ background: "#1e293b", border: "none", borderRadius: "8px", color: "white", fontSize: "12px" }}
            formatter={(value: unknown) => [`Rs. ${(value as number).toLocaleString()}`, "Collected"]}
          />
          <Bar dataKey="collected" radius={[6, 6, 0, 0]}>
            {feesCollectionData.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={index === currentMonth ? "#6366f1" : "#c7d2fe"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
