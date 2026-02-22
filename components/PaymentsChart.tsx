"use client";

import dynamic from "next/dynamic";
import type { ApexOptions } from "apexcharts";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

type PaymentsChartProps = {
  categories: string[];
  values: number[];
  className?: string;
};

export function PaymentsChart({ categories, values, className }: PaymentsChartProps) {
  const series = [
    {
      name: "Payments",
      data: values,
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: "area",
      toolbar: { show: false },
      zoom: { enabled: false },
      fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },
    dataLabels: { enabled: false },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 0.8,
        opacityFrom: 0.5,
        opacityTo: 0,
        stops: [0, 50, 100],
        colorStops: [
          {
            offset: 0,
            color: "#a855f7",
            opacity: 0.4,
          },
          {
            offset: 100,
            color: "#c4b5fd",
            opacity: 0,
          },
        ],
      },
    },
    colors: ["#8b5cf6"],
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
          colors: "#9ca3af",
          fontSize: "11px",
        },
      },
    },
    grid: {
      borderColor: "#e5e7eb",
      strokeDashArray: 4,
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
      <ReactApexChart options={options} series={series} type="area" height={220} />
    </div>
  );
}

