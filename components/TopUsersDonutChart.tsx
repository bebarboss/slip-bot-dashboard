"use client";

import dynamic from "next/dynamic";
import type { ApexOptions } from "apexcharts";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

type TopUsersDonutChartProps = {
  labels: string[];
  values: number[];
  className?: string;
};

export function TopUsersDonutChart({
  labels,
  values,
  className,
}: TopUsersDonutChartProps) {
  const options: ApexOptions = {
    chart: {
      type: "donut",
      toolbar: { show: false },
      fontFamily:
        "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    },
    labels,
    colors: ["#6366f1", "#a855f7", "#ec4899", "#22c55e", "#fbbf24"],
    legend: {
      position: "bottom",
      labels: {
        colors: "#6b7280",
      },
    },
    dataLabels: {
      enabled: false,
    },
    tooltip: {
      theme: "light",
      y: {
        formatter: (val: number) => `฿${val.toLocaleString()}`,
      },
    },
    stroke: {
      width: 0,
    },
    plotOptions: {
      pie: {
        donut: {
          size: "65%",
          labels: {
            show: true,
            value: {
              formatter: (val: string) => `฿${Number(val).toLocaleString()}`,
              color: "#111827",
              fontSize: "16px",
            },
            total: {
              show: true,
              label: "Total",
              color: "#6b7280",
            },
          },
        },
      },
    },
  };

  return (
    <div className={className}>
      <ReactApexChart options={options} series={values} type="donut" height={260} />
    </div>
  );
}

