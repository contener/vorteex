import React from "react";
import { StatCard } from "@/components/dashboard/StatCard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { StatusDonutChart } from "@/components/dashboard/StatusDonutChart";
import { LatestInvoicesTable } from "@/components/dashboard/LatestInvoicesTable";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { Reminders } from "@/components/dashboard/Reminders";
import {
  mockDashboardStats,
  mockRevenueData,
  mockStatusDistribution,
  mockLatestInvoices,
  mockQuickActions,
  mockReminders,
} from "@/lib/data/mock/dashboard";

export default function DashboardPage() {
  return (
    <div className="space-y-6 pb-8">
      {/* Top 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          id="total_invoices"
          title="Total Factures"
          value={mockDashboardStats.totalInvoicesCount}
          trend={mockDashboardStats.totalInvoicesTrend}
        />
        <StatCard
          id="total_billed"
          title="Montant Facturé"
          value={mockDashboardStats.totalBilledAmount}
          isCurrency
          trend={mockDashboardStats.totalBilledTrend}
        />
        <StatCard
          id="total_paid"
          title="Montant Payé"
          value={mockDashboardStats.totalPaidAmount}
          isCurrency
          trend={mockDashboardStats.totalPaidTrend}
        />
        <StatCard
          id="pending"
          title="En Attente"
          value={mockDashboardStats.pendingAmount}
          isCurrency
          trend={mockDashboardStats.pendingTrend}
        />
      </div>

      {/* Middle Row: Revenue Chart & Status Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 xl:col-span-8">
          <RevenueChart data={mockRevenueData} />
        </div>
        <div className="lg:col-span-5 xl:col-span-4">
          <StatusDonutChart
            data={mockStatusDistribution}
            totalCount={mockDashboardStats.totalInvoicesCount}
          />
        </div>
      </div>

      {/* Bottom Row: Latest Invoices Table & Right Sidebar Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 xl:col-span-8">
          <LatestInvoicesTable invoices={mockLatestInvoices} />
        </div>
        <div className="lg:col-span-5 xl:col-span-4 space-y-6">
          <QuickActions actions={mockQuickActions} />
          <Reminders reminders={mockReminders} />
        </div>
      </div>
    </div>
  );
}
