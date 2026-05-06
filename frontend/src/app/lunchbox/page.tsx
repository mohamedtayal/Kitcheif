"use client";
import { useState } from "react";
import { useAppContext } from "@/context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import RecipeModal from "@/components/RecipeModal";

interface LunchboxIdea {
  title: string;
  time: string;
  type: string;
  ingredients: string[];
  instructions: string;
}

export default function LunchboxPage() {
  const { getIngredientNames } = useAppContext();
  const [ideas, setIdeas] = useState<LunchboxIdea[]>([
    { 
      title: "ساندوتش كلوب سريع", 
      time: "5 دقائق", 
      type: "بارد",
      ingredients: ["خبز توست", "جبنة شيدر", "خس", "طماطم", "مرتديلا"],
      instructions: "قم بتحميص التوست قليلاً، ثم ضع الطبقات فوق بعضها وقطعها لمثلثات."
    },
    { 
      title: "بان كيك الشوفان والموز", 
      time: "10 دقائق", 
      type: "حلو وصحي",
      ingredients: ["شوفان مطحون", "موز ناضج", "بيض", "قرفة"],
      instructions: "اهرس الموز، اخلطه مع باقي المكونات، واطبخه على مقلاة غير لاصقة."
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<LunchboxIdea | null>(null);

  const generateSmartIdeas = async () => {
    const ingredients = getIngredientNames();
    if (ingredients.length === 0) {
      alert("⚠️ مخزون المشتريات فارغ! أضف مكونات لكي نقترح أفكاراً مناسبة.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/lunchbox?ingredients=${encodeURIComponent(ingredients.join(","))}`);
      const data = await res.json();
      if (data.success && data.ideas) {
        setIdeas(data.ideas);
      } else {
        alert("لم نتمكن من جلب أفكار جديدة.");
      }
    } catch (error) {
      alert("تأكد أن الخادم الخلفي يعمل.");
    }
    setLoading(false);
  };

  const handleSave = (title: string) => {
    if (!saved.includes(title)) {
      setSaved([...saved, title]);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-bold text-[var(--foreground)] mb-2">أفكار اللانش بوكس 🍱</h2>
          <p className="text-gray-600">توليد تلقائي يعتمد حصرياً على مخزونك الحالي لتجنب أي شراء إضافي.</p>
        </div>
        <button 
          onClick={generateSmartIdeas}
          disabled={loading}
          className="bg-[var(--color-primary)] text-white px-6 py-2 rounded-xl font-bold text-sm hover:opacity-90 transition-opacity shadow-sm disabled:opacity-50 flex items-center gap-2"
        >
          {loading ? "⏳ جاري التفكير..." : "✨ توليد أفكار من المخزون"}
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence>
          {ideas.map((idea, i) => (
            <motion.div 
              key={idea.title + i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedRecipe(idea)}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between group hover:border-[var(--color-primary)] transition-colors cursor-pointer"
            >
              <div>
                <h3 className="text-xl font-bold mb-1 group-hover:text-[#4A7C59] transition-colors">{idea.title}</h3>
                <div className="flex gap-3 text-sm text-gray-500">
                  <span>⏱️ {idea.time}</span>
                  <span>• {idea.type}</span>
                </div>
              </div>
              <motion.button 
                whileTap={{ scale: 0.9 }}
                onClick={(e) => { e.stopPropagation(); handleSave(idea.title); }}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${saved.includes(idea.title) ? 'bg-[var(--color-primary)] text-white' : 'bg-gray-50 text-gray-400 group-hover:bg-[var(--color-primary)] group-hover:text-white'}`}
              >
                {saved.includes(idea.title) ? '✓' : '+'}
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <RecipeModal 
        recipe={selectedRecipe} 
        onClose={() => setSelectedRecipe(null)} 
      />
    </div>
  );
}
