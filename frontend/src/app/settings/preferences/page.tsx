"use client";
import { SlidersHorizontal, ShieldAlert, Heart, Users, Plus, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useAppContext } from "@/context/AppContext";

export default function Preferences() {
  const { diet, setDiet, allergies, addAllergy, removeAllergy, familySize, setFamilySize } = useAppContext();
  const [showAddAllergy, setShowAddAllergy] = useState(false);
  const [newAllergy, setNewAllergy] = useState("");

  const dietOptions = [
    { id: "تقليدي", label: "تقليدي", desc: "كل أنواع الطعام" },
    { id: "نباتي", label: "نباتي", desc: "بدون لحوم" },
    { id: "كيتو", label: "كيتو", desc: "قليل الكربوهيدرات" },
    { id: "صحي", label: "صحي", desc: "متوازن وقليل السعرات" },
  ];

  const handleAddAllergy = (e: React.FormEvent) => {
    e.preventDefault();
    if (newAllergy) {
      addAllergy(newAllergy);
      setNewAllergy("");
      setShowAddAllergy(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">تفضيلات العائلة 👨‍👩‍👧‍👦</h1>
        <p className="text-gray-500">خصص تجربة الذكاء الاصطناعي لتناسب احتياجات أسرتك الصحية.</p>
      </header>

      <div className="space-y-8">
        {/* Diet Profile */}
        <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#4A7C59]/10 text-[#4A7C59] rounded-xl flex items-center justify-center">
              <Heart size={20} />
            </div>
            <h3 className="text-xl font-bold">النظام الغذائي</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {dietOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setDiet(opt.id)}
                className={`p-4 rounded-2xl border-2 transition-all text-right ${
                  diet === opt.id 
                    ? "border-[#4A7C59] bg-[#4A7C59]/5" 
                    : "border-gray-50 bg-gray-50 hover:border-gray-200"
                }`}
              >
                <div className={`font-bold mb-1 ${diet === opt.id ? "text-[#4A7C59]" : "text-gray-700"}`}>
                  {opt.label}
                </div>
                <div className="text-[10px] text-gray-400">{opt.desc}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Allergies */}
        <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center">
              <ShieldAlert size={20} />
            </div>
            <h3 className="text-xl font-bold">الحساسية والممنوعات</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <AnimatePresence>
              {allergies.map((allergy) => (
                <motion.div
                  key={allergy}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="bg-gray-50 px-4 py-2 rounded-xl border border-gray-100 flex items-center gap-2 group"
                >
                  <span className="text-gray-700 font-medium">{allergy}</span>
                  <button 
                    onClick={() => removeAllergy(allergy)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
            <button 
              onClick={() => setShowAddAllergy(true)}
              className="border-2 border-dashed border-[#4A7C59]/30 text-[#4A7C59] px-4 py-2 rounded-xl hover:bg-[#4A7C59]/5 transition-colors font-bold flex items-center gap-2"
            >
              <Plus size={18} /> إضافة جديد
            </button>
          </div>
        </section>

        {/* Family Size */}
        <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center">
              <Users size={20} />
            </div>
            <h3 className="text-xl font-bold">عدد أفراد الأسرة</h3>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex gap-2">
              {[2, 3, 4, 5, 6].map((num) => (
                <button 
                  key={num}
                  onClick={() => setFamilySize(num)}
                  className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold transition-all ${
                    num === familySize ? "bg-[#4A7C59] text-white shadow-lg" : "bg-gray-50 text-gray-500"
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
            <p className="text-sm text-gray-500">سيتم تعديل كميات المقادير في الوصفات بناءً على هذا العدد.</p>
          </div>
        </section>
      </div>

      {/* Add Allergy Modal */}
      <AnimatePresence>
        {showAddAllergy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">إضافة حساسية جديدة ⚠️</h2>
                <button onClick={() => setShowAddAllergy(false)}><X /></button>
              </div>
              <form onSubmit={handleAddAllergy} className="space-y-4">
                <input 
                  autoFocus
                  required
                  placeholder="مثلاً: الفراولة، السمك، الجلوتين..." 
                  value={newAllergy}
                  onChange={e => setNewAllergy(e.target.value)}
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-[#4A7C59]"
                />
                <button type="submit" className="w-full py-4 bg-[#4A7C59] text-white rounded-xl font-bold text-lg shadow-lg">حفظ</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
