"use client";

import dynamic from "next/dynamic";
import type { ApexOptions } from "apexcharts";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

type PaymentsByMethodChartProps = {
  categories: string[];
  values: number[];
  className?: string;
};

export function PaymentsByMethodChart({
  categories,
  values,
  className,
}: PaymentsByMethodChartProps) {
  const series = [
    {
      name: "Total amount",
      data: values,
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: "bar",
      toolbar: { show: false },
      stacked: false,
      fontFamily:
        "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    },
    plotOptions: {
      bar: {
        horizontal: true,
        borderRadius: 6,
        barHeight: "60%",
      },
    },
    dataLabels: { enabled: false },
    colors: ["#6366f1"],
    xaxis: {
      categories,
      labels: {
        style: {
          colors: "#9ca3af",
          fontSize: "11px",
        },
      },
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#6b7280",
          fontSize: "11px",
        },
      },
    },
    grid: {
      borderColor: "#e5e7eb",
      strokeDashArray: 4,
      xaxis: { lines: { show: true } },
      yaxis: { lines: { show: false } },
    },
    tooltip: {
      theme: "light",
      y: {
        formatter: (val: number) => `฿${val.toLocaleString()}`,
      },
    },
  };

  return (
    <div className={className}>
      <ReactApexChart options={options} series={series} type="bar" height={240} />
    </div>
  );
}

