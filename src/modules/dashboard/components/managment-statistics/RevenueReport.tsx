import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getRevenueReport, type RevenueGroup, type RevenueReport as Report } from "@/services";

const TEXT = {
  uz: {
    title: "Pul hisoboti",
    subtitle: "Tanlangan muddatdagi tushum va foyda",
    from: "Dan",
    to: "Gacha",
    day: "Kun",
    month: "Oy",
    year: "Yil",
    today: "Bugun",
    thisMonth: "Shu oy",
    thisYear: "Shu yil",
    last30: "30 kun",
    revenue: "Tushum",
    net: "Sof foyda",
    netHint: "Tushum − keshbeklar",
    payments: "To'lovlar soni",
    avg: "O'rtacha chek",
    discount: "Chegirmalar",
    cashback: "Keshbeklar",
    period: "Davr",
    count: "Soni",
    byPlan: "Tariflar bo'yicha",
    months: "oy",
    empty: "Bu muddatda muvaffaqiyatli to'lov yo'q",
    sum: "so'm",
  },
  ru: {
    title: "Финансовый отчёт",
    subtitle: "Выручка и прибыль за выбранный период",
    from: "С",
    to: "По",
    day: "День",
    month: "Месяц",
    year: "Год",
    today: "Сегодня",
    thisMonth: "Этот месяц",
    thisYear: "Этот год",
    last30: "30 дней",
    revenue: "Выручка",
    net: "Чистая прибыль",
    netHint: "Выручка − кэшбэки",
    payments: "Кол-во оплат",
    avg: "Средний чек",
    discount: "Скидки",
    cashback: "Кэшбэки",
    period: "Период",
    count: "Кол-во",
    byPlan: "По тарифам",
    months: "мес.",
    empty: "За этот период успешных оплат нет",
    sum: "сум",
  },
};

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const money = (v: number) => Math.round(v || 0).toLocaleString("ru-RU");

const RevenueReport = () => {
  const { i18n } = useTranslation();
  const tx = i18n.language === "ru" ? TEXT.ru : TEXT.uz;

  const today = new Date();
  const [from, setFrom] = useState(iso(new Date(today.getFullYear(), today.getMonth(), 1)));
  const [to, setTo] = useState(iso(today));
  const [group, setGroup] = useState<RevenueGroup>("day");

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["revenue-report", from, to, group],
    queryFn: () => getRevenueReport({ from, to, group }) as unknown as Promise<Report>,
    placeholderData: (prev) => prev,
    enabled: Boolean(from && to),
  });

  const presets = [
    { label: tx.today, from: iso(today), to: iso(today), group: "day" as RevenueGroup },
    {
      label: tx.last30,
      from: iso(new Date(today.getTime() - 29 * 86400000)),
      to: iso(today),
      group: "day" as RevenueGroup,
    },
    {
      label: tx.thisMonth,
      from: iso(new Date(today.getFullYear(), today.getMonth(), 1)),
      to: iso(today),
      group: "day" as RevenueGroup,
    },
    {
      label: tx.thisYear,
      from: iso(new Date(today.getFullYear(), 0, 1)),
      to: iso(today),
      group: "month" as RevenueGroup,
    },
  ];

  const maxAmount = useMemo(
    () => Math.max(1, ...(data?.series || []).map((s) => s.amount)),
    [data],
  );

  const cards = [
    { label: tx.revenue, value: `${money(data?.total_amount ?? 0)} ${tx.sum}`, color: "text-[#14B8A6]" },
    { label: tx.net, hint: tx.netHint, value: `${money(data?.net_amount ?? 0)} ${tx.sum}`, color: "text-[#5B74FF]" },
    { label: tx.payments, value: String(data?.payments_count ?? 0), color: "text-[#2A3547]" },
    { label: tx.avg, value: `${money(data?.average_check ?? 0)} ${tx.sum}`, color: "text-[#FF8A00]" },
  ];

  const inputCls =
    "h-10 rounded-xl border border-[#E5E7EB] bg-white px-3 text-sm text-[#2A3547] focus:outline-none focus:ring-2 focus:ring-[#5B74FF]/40";

  return (
    <div className="rounded-[18px] border border-[#E5E7EB] bg-white p-5 sm:p-6">
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h3 className="text-[20px] font-bold leading-8 text-[#2A3547]">{tx.title}</h3>
          <p className="text-sm text-[#7C8DB5]">{tx.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-end gap-2">
          <label className="flex flex-col gap-1 text-xs font-medium text-[#7C8DB5]">
            {tx.from}
            <input type="date" value={from} max={to} onChange={(e) => setFrom(e.target.value)} className={inputCls} />
          </label>
          <label className="flex flex-col gap-1 text-xs font-medium text-[#7C8DB5]">
            {tx.to}
            <input type="date" value={to} min={from} onChange={(e) => setTo(e.target.value)} className={inputCls} />
          </label>
          <div className="flex h-10 overflow-hidden rounded-xl border border-[#E5E7EB]">
            {(["day", "month", "year"] as RevenueGroup[]).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                className={`px-3 text-sm font-semibold ${
                  group === g ? "bg-[#5B74FF] text-white" : "bg-white text-[#2A3547] hover:bg-[#F3F4F6]"
                }`}
              >
                {tx[g]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {presets.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setFrom(p.from);
              setTo(p.to);
              setGroup(p.group);
            }}
            className="rounded-full border border-[#E5E7EB] px-3 py-1 text-xs font-semibold text-[#5B74FF] hover:bg-[#EEF2FF]"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className={`grid grid-cols-2 gap-3 lg:grid-cols-4 ${isFetching ? "opacity-60" : ""}`}>
        {cards.map((c) => (
          <div key={c.label} className="rounded-[14px] border border-[#E5E7EB] px-4 py-4">
            <p className="text-[13px] font-medium text-[#7C8DB5]">{c.label}</p>
            {isLoading ? (
              <div className="mt-2 h-6 w-28 animate-pulse rounded bg-[#F3F4F6]" />
            ) : (
              <p className={`mt-1 text-[18px] font-bold sm:text-[20px] ${c.color}`}>{c.value}</p>
            )}
            {c.hint && <p className="mt-0.5 text-[11px] text-[#9CA3AF]">{c.hint}</p>}
          </div>
        ))}
      </div>

      {data && (
        <p className="mt-3 text-xs text-[#7C8DB5]">
          {tx.discount}: <b>{money(data.discount_amount)} {tx.sum}</b> · {tx.cashback}:{" "}
          <b>{money(data.student_cashback + data.teacher_cashback)} {tx.sum}</b>
        </p>
      )}

      <div className="mt-5 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        {/* Davrlar bo'yicha */}
        <div className="overflow-x-auto">
          {!isLoading && !data?.series?.length ? (
            <p className="py-10 text-center text-sm text-[#7C8DB5]">{tx.empty}</p>
          ) : (
            <table className="w-full min-w-[420px] text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] text-left text-xs text-[#7C8DB5]">
                  <th className="py-2 pr-3 font-medium">{tx.period}</th>
                  <th className="py-2 pr-3 font-medium">{tx.revenue}</th>
                  <th className="py-2 pr-3 text-right font-medium">{tx.net}</th>
                  <th className="py-2 text-right font-medium">{tx.count}</th>
                </tr>
              </thead>
              <tbody>
                {(data?.series || []).map((row) => (
                  <tr key={row.period} className="border-b border-[#F3F4F6] last:border-0">
                    <td className="whitespace-nowrap py-2 pr-3 font-medium text-[#2A3547]">{row.period}</td>
                    <td className="py-2 pr-3">
                      <div className="flex items-center gap-2">
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#EEF2FF]">
                          <div
                            className="h-full rounded-full bg-[#5B74FF]"
                            style={{ width: `${(row.amount / maxAmount) * 100}%` }}
                          />
                        </div>
                        <span className="w-28 text-right font-semibold text-[#2A3547]">{money(row.amount)}</span>
                      </div>
                    </td>
                    <td className="py-2 pr-3 text-right text-[#14B8A6]">{money(row.net)}</td>
                    <td className="py-2 text-right text-[#2A3547]">{row.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Tariflar bo'yicha */}
        <div>
          <h4 className="mb-3 text-sm font-bold text-[#2A3547]">{tx.byPlan}</h4>
          <div className="space-y-2">
            {(data?.by_plan || []).map((p) => (
              <div
                key={`${p.plan}-${p.months}`}
                className="flex items-center justify-between rounded-xl bg-[#F9FAFB] px-3 py-2 text-sm"
              >
                <span className="text-[#2A3547]">
                  {p.plan} · {p.months} {tx.months}
                  <span className="ml-1 text-xs text-[#7C8DB5]">({p.count})</span>
                </span>
                <span className="font-semibold text-[#5B74FF]">
                  {money(p.amount)} {tx.sum}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RevenueReport;
