"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppContext } from "@/context/AppContext";
import { useRouter } from "next/navigation";

export default function KidsVote() {
  const { addMealToPlan } = useAppContext();
  const [voted, setVoted] = useState(false);
  const router = useRouter();

  const handleVote = (meal: string) => {
    const days = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
    const tomorrow = days[(new Date().getDay() + 1) % 7];
    addMealToPlan(tomorrow, "لانش بوكس", meal);
    setVoted(true);
    setTimeout(() => {
      router.push("/planner");
    }, 3000);
  };

  if (voted) {
    return (
      <div className="fixed inset-0 bg-[var(--color-primary)] z-50 flex flex-col items-center justify-center text-white">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1, rotate: 360 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="text-8xl mb-8"
        >
          🌟
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center"
        >
          رائع! تمت إضافة الوجبة لجدول الغد. <br/> أنت بطل المطبخ!
        </motion.h1>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-[var(--color-secondary)] z-50 overflow-y-auto">
      <div className="max-w-4xl mx-auto py-12 px-6">
        <motion.header 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-extrabold text-[var(--color-primary)] mb-4 drop-shadow-sm">ماذا تريد في اللانش بوكس غداً؟ 🎒</h1>
          <p className="text-xl text-gray-600 font-bold">اختر وجبتك المفضلة بضغطة زر واحدة!</p>
        </motion.header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { id: 1, title: "ميني بيتزا 🍕", color: "bg-red-100", textColor: "text-red-600", borderColor: "border-red-300" },
            { id: 2, title: "بان كيك الشوفان 🥞", color: "bg-orange-100", textColor: "text-orange-600", borderColor: "border-orange-300" }
          ].map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2, type: "spring", stiffness: 100 }}
              whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleVote(item.title)}
              className={`${item.color} ${item.borderColor} border-4 rounded-3xl p-12 flex flex-col items-center justify-center cursor-pointer shadow-xl`}
            >
              <h2 className={`text-4xl font-extrabold ${item.textColor} text-center leading-tight`}>{item.title}</h2>
              <div className="mt-8 bg-white/50 px-6 py-3 rounded-full text-lg font-bold text-gray-700">
                أنا أختار هذا! 👍
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button onClick={() => router.push("/")} className="text-gray-500 font-bold underline hover:text-gray-700">
            العودة للرئيسية
          </button>
        </div>
      </div>
    </div>
  );
}
