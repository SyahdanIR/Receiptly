"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Receipt, PieChart, Settings } from "lucide-react";

const menus = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/receipts", label: "Expenses", icon: Receipt },
  { href: "/reports", label: "Reports", icon: PieChart },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function SidebarNav() {
  const pathname = usePathname();

  menus.map((menu) => {
    const Icon = menu.icon;

    return (
      <Link
        href={menu.href}
        className={pathname === menu.href ? "bg-blue-900 text-white" : "..."}
      >
        <Icon />
        {menu.label}
      </Link>
    );
  });
}
