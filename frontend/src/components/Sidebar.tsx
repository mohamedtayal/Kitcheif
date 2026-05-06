"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { 
  Home, 
  ShoppingCart, 
  ScanLine, 
  Calendar, 
  Box, 
  ChefHat, 
  BookHeart, 
  Gamepad2, 
  SlidersHorizontal,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";
import LeftoverTransformerModal from "./LeftoverTransformerModal";

const navGroups = [
  {
    title: "الأساسية",
    links: [
      { path: "/", icon: Home, label: "الرئيسية" },
      { path: "/shopping-list", icon: ShoppingCart, label: "قائمة المشتريات" },
      { path: "/scanner", icon: ScanLine, label: "الماسح الذكي" },
      { path: "/planner", icon: Calendar, label: "مخطط الأسبوع" },
    ]
  },
  {
    title: "التخصيص",
    links: [
      { path: "/lunchbox", icon: Box, label: "أفكار اللانش بوكس" },
      { path: "/prep-hub", icon: ChefHat, label: "تجهيزات الأسبوع" },
      { path: "/cookbook", icon: BookHeart, label: "وصفاتي المفضلة" },
      { path: "/kids-vote", icon: Gamepad2, label: "ركن الأبطال" },
    ]
  }
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [showLeftover, setShowLeftover] = useState(false);

  // Hide sidebar if in kids-vote full screen mode
  if (pathname === "/kids-vote") return null;

  const NavLink = ({ link }: { link: any }) => {
    const isActive = pathname === link.path;
    const Icon = link.icon;

    return (
      <Link 
        href={link.path}
        onClick={() => setIsOpen(false)}
        className={`relative flex items-center gap-3 p-3 rounded-xl transition-all group ${
          isActive 
            ? "bg-[#4A7C59]/10 text-[#4A7C59] font-bold" 
            : "text-gray-500 hover:bg-gray-50"
        }`}
      >
        {isActive && (
          <motion.div 
            layoutId="active-pill"
            className="absolute right-0 w-1 h-6 bg-[#4A7C59] rounded-l-full"
          />
        )}
        <Icon size={20} className={isActive ? "text-[#4A7C59]" : "group-hover:text-[#4A7C59] transition-colors"} />
        <span className="text-sm">{link.label}</span>
        
        {/* Hover Animation effect */}
        <motion.div 
          className="absolute inset-0 bg-gray-100/50 rounded-xl -z-10 opacity-0 group-hover:opacity-100"
          initial={false}
          whileHover={{ x: -5 }}
        />
      </Link>
    );
  };

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 right-4 z-50 p-2 bg-white rounded-lg shadow-md text-[#4A7C59]"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed md:relative z-40
        w-64 h-screen bg-white shadow-xl border-l border-gray-100
        flex flex-col p-6 transition-transform duration-300
        ${isOpen ? "translate-x-0" : "translate-x-full md:translate-x-0"}
      `}>
        <div className="mb-10 flex items-center gap-2">
          <div className="w-8 h-8 bg-[#4A7C59] rounded-lg flex items-center justify-center text-white">
            <ChefHat size={20} />
          </div>
          <h1 className="text-xl font-bold text-[#4A7C59]">مطبخ أسماء</h1>
        </div>

        <div className="flex-1 overflow-y-auto space-y-8 no-scrollbar">
          {navGroups.map((group, idx) => (
            <div key={idx} className="space-y-3">
              <h3 className="px-3 text-xs font-bold text-gray-400 uppercase tracking-wider">
                {group.title}
              </h3>
              <div className="space-y-1">
                {group.links.map((link, lIdx) => (
                  <NavLink key={lIdx} link={link} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Anchored Settings */}
        <div className="pt-6 border-t border-gray-100 mt-6">
          <NavLink link={{ path: "/settings/preferences", icon: SlidersHorizontal, label: "تفضيلات العائلة" }} />
          <button 
            onClick={() => setShowLeftover(true)}
            className="w-full mt-4 py-3 bg-[var(--color-accent)] text-white rounded-xl shadow-sm hover:opacity-90 transition-opacity font-bold text-sm flex items-center justify-center gap-2"
          >
            محول البواقي ♻️
          </button>
        </div>
      </aside>

      <LeftoverTransformerModal isOpen={showLeftover} onClose={() => setShowLeftover(false)} />
    </>
  );
}
