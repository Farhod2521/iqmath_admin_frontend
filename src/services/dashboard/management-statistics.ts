import { axiosApi } from "@/configs/api";

export const getManagementStatistics = () =>
  axiosApi.get("/management/statistics/");

export type OverviewTrend = {
  /** Oxirgi 30 kun va undan oldingi 30 kun solishtiruvi (foiz) */
  change: number;
  /** 8 haftalik kichik grafik qiymatlari */
  spark: number[];
};

export type OverviewActivityPoint = {
  date: string;
  new_students: number;
  payments: number;
  active_users: number;
};

export type DashboardOverview = {
  trends: {
    teachers: OverviewTrend;
    students: OverviewTrend;
    parents: OverviewTrend;
    tutors: OverviewTrend;
    revenue: OverviewTrend;
    student_cashback: OverviewTrend;
    teacher_cashback: OverviewTrend;
    subscribers: OverviewTrend;
    payments: OverviewTrend;
  };
  activity: OverviewActivityPoint[];
};

export type RevenueGroup = "day" | "month" | "year";

export type RevenueReport = {
  from: string;
  to: string;
  group: RevenueGroup;
  total_amount: number;
  original_amount: number;
  discount_amount: number;
  student_cashback: number;
  teacher_cashback: number;
  net_amount: number;
  payments_count: number;
  students_count: number;
  average_check: number;
  series: { period: string; amount: number; net: number; count: number }[];
  by_plan: { plan: string; months: number; amount: number; count: number }[];
};

/** Pul hisoboti: tanlangan oraliq (from/to — YYYY-MM-DD) va guruhlash (kun/oy/yil) */
export const getRevenueReport = (params: { from: string; to: string; group: RevenueGroup }) =>
  axiosApi.get<RevenueReport>("/management/statistics/revenue/", params);

export const getDashboardOverview = (days: number) =>
  axiosApi.get<DashboardOverview>("/management/statistics/overview/", { days });
