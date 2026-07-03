import React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Wallet,
  Coffee,
  Car,
  ShoppingBag,
  Film,
  MoreHorizontal,
  Download,
  Lightbulb,
} from "lucide-react";

// --- Helper Components ---

const CategoryRow = ({
  color,
  label,
  amount,
  percentage,
}: {
  color: string;
  label: string;
  amount: string;
  percentage: string;
}) => (
  <div className="flex items-center justify-between py-1">
    <div className="flex items-center gap-3">
      <div className={`w-3 h-3 rounded-full ${color}`}></div>
      <span className="text-slate-600 font-medium">{label}</span>
    </div>
    <div className="flex gap-4 text-sm">
      <span className="text-slate-900 font-bold">{amount}</span>
      <span className="text-slate-400 w-10 text-right">{percentage}</span>
    </div>
  </div>
);

const ReceiptItem = ({
  icon: Icon,
  title,
  date,
  category,
  amount,
  active,
}: {
  icon: any;
  title: string;
  date: string;
  category: string;
  amount: string;
  active?: boolean;
}) => (
  <div
    className={`flex items-center justify-between p-4 rounded-xl transition-colors ${active ? "bg-slate-50 border-l-4 border-blue-900" : "hover:bg-slate-50"}`}
  >
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-blue-50 text-blue-900 rounded-lg flex items-center justify-center">
        <Icon size={20} />
      </div>
      <div>
        <p className="font-bold text-slate-900">{title}</p>
        <p className="text-xs text-slate-500">
          {date} • {category}
        </p>
      </div>
    </div>
    <p className="font-bold text-slate-900 text-sm whitespace-nowrap">
      {amount}
    </p>
  </div>
);

// --- Main Dashboard Component ---

const Dashboard = () => {
  return (
    <main className=" bg-slate-50 ml-64 p-8 font-sans">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>

        <div className="flex items-center bg-white rounded-full border border-slate-200 p-1">
          <button className="p-2 hover:bg-slate-50 rounded-full transition-colors">
            <ChevronLeft size={18} className="text-slate-600" />
          </button>
          <span className="px-6 font-semibold text-blue-900">
            November 2024
          </span>
          <button className="p-2 hover:bg-slate-50 rounded-full transition-colors">
            <ChevronRight size={18} className="text-slate-600" />
          </button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-6">
        {/* Left Column: Stats and Charts */}
        <div className="col-span-8 space-y-6">
          {/* Total Spent Card */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 flex justify-between items-center shadow-sm">
            <div>
              <p className="text-slate-500 font-medium mb-1">Total Spent</p>
              <p className="text-5xl font-bold text-blue-900">Rp 4,250,000</p>
            </div>
            <div className="w-24 h-24 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-300">
              <Wallet size={48} />
            </div>
          </div>

          {/* Spending by Category Card */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold text-slate-900">
                Spending by Category
              </h2>
              <button className="text-slate-400 hover:text-slate-600 transition-colors">
                <MoreHorizontal size={24} />
              </button>
            </div>

            <div className="flex items-center gap-16">
              {/* Donut Chart Visual */}
              <div className="relative w-48 h-48 flex items-center justify-center">
                {/* Simplified SVG Donut for visual representation in code */}
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="96"
                    cy="96"
                    r="80"
                    stroke="currentColor"
                    strokeWidth="16"
                    fill="transparent"
                    className="text-slate-100"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="80"
                    stroke="currentColor"
                    strokeWidth="16"
                    fill="transparent"
                    strokeDasharray="502"
                    strokeDashoffset="200"
                    className="text-blue-600"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="80"
                    stroke="currentColor"
                    strokeWidth="16"
                    fill="transparent"
                    strokeDasharray="502"
                    strokeDashoffset="400"
                    className="text-green-500"
                  />
                </svg>
                <div className="absolute text-center">
                  <p className="text-[10px] uppercase tracking-wider text-slate-400 font-extrabold">
                    Top Category
                  </p>
                  <p className="text-xl font-bold text-blue-900">Food</p>
                </div>
              </div>

              {/* Legend / Breakdown */}
              <div className="flex-1 space-y-3">
                <CategoryRow
                  color="bg-blue-600"
                  label="Food & Drink"
                  amount="Rp 1,700,000"
                  percentage="40%"
                />
                <CategoryRow
                  color="bg-green-500"
                  label="Transport"
                  amount="Rp 1,000,000"
                  percentage="23%"
                />
                <CategoryRow
                  color="bg-cyan-400"
                  label="Shopping"
                  amount="Rp 850,000"
                  percentage="20%"
                />
                <CategoryRow
                  color="bg-purple-400"
                  label="Entertainment"
                  amount="Rp 400,000"
                  percentage="9%"
                />
                <CategoryRow
                  color="bg-slate-300"
                  label="Others"
                  amount="Rp 300,000"
                  percentage="7%"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Recent Activity */}
        <div className="col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-900">Recent (5)</h2>
              <button className="text-slate-400 hover:text-slate-600">
                <MoreHorizontal size={20} />
              </button>
            </div>

            <div className="space-y-1 flex-1">
              <ReceiptItem
                icon={Coffee}
                title="Starbucks"
                date="Nov 25"
                category="Food"
                amount="Rp 65,000"
              />
              <ReceiptItem
                icon={Car}
                title="Grab"
                date="Nov 24"
                category="Transport"
                amount="Rp 35,000"
              />
              <ReceiptItem
                icon={ShoppingBag}
                title="Tokopedia"
                date="Nov 22"
                category="Shopping"
                amount="Rp 450,000"
              />
              <ReceiptItem
                icon={Film}
                title="CGV Cinemas"
                date="Nov 20"
                category="Entertainment"
                amount="Rp 120,000"
                active
              />
            </div>

            <button className="w-full mt-6 py-3 flex items-center justify-center gap-2 text-blue-900 font-bold hover:gap-3 transition-all">
              View All Receipts <ChevronRight size={20} />
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button className="flex-1 bg-white border border-slate-200 py-3 rounded-xl font-bold text-slate-700 flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors shadow-sm">
              <Lightbulb size={20} className="text-blue-900" /> Insights
            </button>
            <button className="flex-1 bg-white border border-slate-200 py-3 rounded-xl font-bold text-slate-700 flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors shadow-sm">
              <Download size={20} className="text-blue-900" /> Export
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Dashboard;
