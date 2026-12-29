"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { QuarterlySlice } from "@/lib/dashboard-data";

interface QuarterlyDonutProps {
  data: QuarterlySlice[];
}

export function QuarterlyDonut({ data }: QuarterlyDonutProps) {
  return (
    <div className="h-52 w-full sm:w-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="share"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={38}
            outerRadius={66}
            paddingAngle={0}
            stroke="none"
            label={({ name, value }) => `${name} ${value}%`}
            labelLine={false}
          >
            {data.map((slice) => (
              <Cell key={slice.name} fill={slice.color} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => `${value ?? 0}%`}
            contentStyle={{
              backgroundColor: "#ffffff",
              borderRadius: "10px",
              border: "1px solid #e2e8f0",
              fontSize: "12px",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
