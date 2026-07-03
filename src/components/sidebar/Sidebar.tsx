import {
  LayoutDashboard,
  Receipt,
  PieChart,
  Settings,
  PlusCircle,
} from "lucide-react";
import { getCurrentUser } from "@/services/auth";
import LogoutButton from "./LogoutButton";
import ProfileCard from "./ProfileCard";

interface NavItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
}

const NavItem = ({ icon: Icon, label, active }: NavItemProps) => (
  <a
    href="#"
    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
      active
        ? "bg-blue-900 text-white"
        : "text-slate-600 hover:bg-slate-100 hover:text-blue-900"
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </a>
);

export const Sidebar = async () => {
  const profile = await getCurrentUser();

  return (
    <aside className="w-64 h-screen bg-white border-r border-slate-200 flex flex-col fixed left-0 top-0">
      <div className="p-6 flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-900 rounded flex items-center justify-center text-white font-bold">
          R
        </div>
        <span className="text-xl font-bold text-blue-900">Receiptly</span>
      </div>
      <div className="w-full border border-slate-200 " />
      <ProfileCard
        email={profile.email}
        fullname={profile.full_name}
        photo={profile.avatar_url}
      />
      <div className="w-full border border-slate-200 " />

      <nav className="flex-1 px-4 space-y-2 mt-4">
        <NavItem icon={LayoutDashboard} label="Dashboard" active />
        <NavItem icon={Receipt} label="Expenses" />
        <NavItem icon={PieChart} label="Reports" />
        <NavItem icon={Settings} label="Settings" />
      </nav>

      <div className="p-4 space-y-2 border-t border-slate-100">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-900 text-white hover:bg-blue-800 transition-colors">
          <PlusCircle size={20} />
          <span className="font-medium">Add Receipt</span>
        </button>
        <LogoutButton />
      </div>
    </aside>
  );
};
