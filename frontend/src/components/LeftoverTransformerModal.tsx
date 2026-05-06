"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Zap, ChefHat, Sparkles } from "lucide-react";
import RecipeModal from "./RecipeModal";

export default function LeftoverTransformerModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [ingredient, setIngredient] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<any>(null);

  const handleTransform = async () => {
    if (!ingredient.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/leftover-transformer?leftover_ingredient=${encodeURIComponent(ingredient)}`, {
        method: "POST"
      });
      const data = await res.json();
      if (data.success) {
        setResults(data.recipes);
      }
    } catch (e) {
      alert("تأكد من تشغيل الخادم الخلفي.");
    }
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }} 
          onClick={onClose} 
          className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }} 
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-white rounded-3xl w-full max-w-lg shadow-2xl relative z-10 overflow-hidden"
        >
          <div className="bg-[#4A7C59] p-8 text-white relative overflow-hidden">
             <Zap className="absolute -right-4 -top-4 w-32 h-32 opacity-10 rotate-12" />
             <button onClick={onClose} className="absolute top-4 left-4 p-2 hover:bg-white/20 rounded-full"><X size={20} /></button>
             <h2 className="text-3xl font-extrabold mb-2">محول البواقي ♻️</h2>
             <p className="opacity-90">حوّلي بواقي طعامك إلى وجبات ملكية بضغطة واحدة!</p>
          </div>

          <div className="p-8 space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-500 mr-2">ما هي البواقي المتوفرة؟</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={ingredient}
                  onChange={(e) => setIngredient(e.target.value)}
                  placeholder="مثلاً: دجاج مشوي، أرز مسلوق..." 
                  className="flex-1 p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-[#4A7C59]"
                />
                <button 
                  onClick={handleTransform}
                  disabled={loading}
                  className="bg-[#4A7C59] text-white px-6 rounded-2xl font-bold shadow-lg shadow-[#4A7C59]/20 hover:scale-105 transition-transform disabled:opacity-50"
                >
                  {loading ? "..." : <Sparkles />}
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {results.map((recipe, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setSelectedRecipe(recipe)}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 cursor-pointer hover:border-[#4A7C59] group transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                       <ChefHat size={20} className="text-[#4A7C59]" />
                    </div>
                    <span className="font-bold text-gray-700 group-hover:text-[#4A7C59]">{recipe.title}</span>
                  </div>
                  <span className="text-xs text-[#4A7C59] font-bold">عرض الوصفة ←</span>
                </motion.div>
              ))}
              {results.length === 0 && !loading && (
                <div className="text-center py-10 text-gray-400 italic">أدخلي نوع الطعام واضغطي على الزر السحري ✨</div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <RecipeModal 
        recipe={selectedRecipe} 
        onClose={() => setSelectedRecipe(null)} 
      />
    </AnimatePresence>
  );
}
