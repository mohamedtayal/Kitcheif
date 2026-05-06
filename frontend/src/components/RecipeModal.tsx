"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X, Clock, ChefHat, CheckCircle2 } from "lucide-react";

interface Recipe {
  title: string;
  ingredients: string[];
  instructions: string;
  time?: string;
  prep_time?: number;
}

interface RecipeModalProps {
  recipe: Recipe | null;
  onClose: () => void;
}

export default function RecipeModal({ recipe, onClose }: RecipeModalProps) {
  if (!recipe) return null;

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
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl shadow-2xl relative z-10 no-scrollbar"
        >
          <button 
            onClick={onClose}
            className="absolute top-6 left-6 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>

          <div className="p-8 md:p-12">
            <header className="mb-8 pt-4">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-4">{recipe.title}</h2>
              <div className="flex gap-4 items-center text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Clock size={16} className="text-[#4A7C59]" />
                  {recipe.time || `${recipe.prep_time} دقيقة`}
                </span>
                <span className="flex items-center gap-1">
                  <ChefHat size={16} className="text-[#4A7C59]" />
                  وصفة منزلية
                </span>
              </div>
            </header>

            <div className="space-y-10">
              <section>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-[#4A7C59] rounded-full" />
                  المكونات
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {recipe.ingredients?.length ? recipe.ingredients.map((ing, i) => (
                    <div key={i} className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
                      <div className="w-2 h-2 bg-[#4A7C59] rounded-full" />
                      <span className="text-gray-700 font-medium">{ing}</span>
                    </div>
                  )) : (
                    <p className="text-gray-400 italic">لا توجد مكونات مسجلة لهذه الوصفة.</p>
                  )}
                </div>
              </section>

              <section>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-[#4A7C59] rounded-full" />
                  طريقة التحضير
                </h3>
                <div className="bg-[#4A7C59]/5 p-6 rounded-2xl border border-[#4A7C59]/10 text-gray-700 leading-relaxed whitespace-pre-line">
                  {recipe.instructions || "طريقة التحضير غير متوفرة حالياً لهذه الوصفة."}
                </div>
              </section>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-100">
              <button 
                onClick={onClose}
                className="w-full py-4 bg-[#4A7C59] text-white rounded-2xl font-bold text-lg shadow-lg shadow-[#4A7C59]/20 hover:scale-[1.02] transition-transform"
              >
                فهمت، شكراً!
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
