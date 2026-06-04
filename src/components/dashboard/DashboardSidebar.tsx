"use client";

import { Link } from "@/i18n/navigation";
import { useNavigationMetadata } from "@/hooks/useNavigationMetadata";
import { DASHBOARD_LINKS } from "@/constants/navigation";
import { IDashboardNavLink } from "@/types/navigation.type";

export default function DashboardSidebar() {
  const { currentLocale, pathName } = useNavigationMetadata();

  return (
    <aside className="fixed glass-sidebar flex flex-col gap-1 p-4 w-60 h-screen overflow-y-auto">
      {DASHBOARD_LINKS.map((link) => (
        <NavItem
          key={link.href}
          item={link}
          pathName={pathName}
          currentLocale={currentLocale}
        />
      ))}
    </aside>
  );
}

function NavItem({
  item,
  pathName,
  currentLocale,
}: {
  item: IDashboardNavLink;
  pathName: string;
  currentLocale: string;
}) {
  const { label, href, icon: Icon, path } = item;
  const isActive = pathName === `/${currentLocale}${path}`;

  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 group ${
        isActive
          ? "btn-maroon shadow-lg"
          : "text-white/60 hover:text-white hover:bg-white/8"
      }`}
    >
      <Icon
        className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
          isActive ? "text-white" : "text-white/50 group-hover:text-white"
        }`}
      />
      <span>{label}</span>
      {isActive && (
        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white/60" />
      )}
    </Link>
  );
}
