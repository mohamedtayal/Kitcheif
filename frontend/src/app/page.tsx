"use client";
import { useState } from "react";
import { useAppContext } from "@/context/AppContext";
import RecipeModal from "@/components/RecipeModal";

interface Recipe {
  id: number;
  title: string;
  prep_time: number;
  score: number;
  type: string;
  ingredients: string[];
  instructions: string;
}

export default function Dashboard() {
  const { getIngredientNames, addMealToPlan, items, diet, allergies } = useAppContext();
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<Recipe[]>([]);
  const [adopted, setAdopted] = useState<number[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const fetchSuggestions = async () => {
    setLoading(true);
    const ingredients = getIngredientNames();
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/suggest-meals?ingredients=${encodeURIComponent(ingredients.join(","))}&diet=${encodeURIComponent(diet)}&allergies=${encodeURIComponent(allergies.join(","))}`);
      const data = await res.json();
      if (data.success) {
        setRecommendations(data.recommended_recipes);
        setAdopted([]);
      }
    } catch (error) {
      alert("تأكد أن الخادم الخلفي يعمل على http://127.0.0.1:8000");
    }
    setLoading(false);
  };

  const adoptMeal = (recipe: Recipe) => {
    const days = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
    const today = days[new Date().getDay()];
    addMealToPlan(today, recipe.type, recipe.title);
    setAdopted(prev => [...prev, recipe.id]);
    alert(`✅ تم اعتماد "${recipe.title}" كوجبة ${recipe.type} ليوم ${today}!\nيمكنك رؤيتها في مخطط الأسبوع.`);
  };

  const uncheckedCount = items.filter(i => !i.checked).length;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-[var(--foreground)] mb-2">مرحباً بك في مطبخ أسماء 👋</h2>
        <p className="text-gray-600 text-lg">إليك نظرة سريعة على وجبات اليوم المقترحة لراحتك.</p>
      </header>

      {/* Hero Action */}
      <section className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-[var(--color-primary)]/10 text-[var(--color-primary)] rounded-full flex items-center justify-center text-3xl mb-4">
          ✨
        </div>
        <h3 className="text-2xl font-bold mb-2">محتارة في الغداء؟</h3>
        <p className="text-gray-500 mb-3 max-w-md">
          الذكاء الاصطناعي سيحلل قائمة مشترياتك ({uncheckedCount} مكون متوفر) ويقترح أفضل الوجبات.
        </p>
        {uncheckedCount === 0 && (
          <p className="text-[var(--color-accent)] text-sm mb-3 font-bold">⚠️ قائمة مشترياتك فارغة! أضف مكونات أولاً من صفحة قائمة المشتريات.</p>
        )}
        <button
          onClick={fetchSuggestions}
          disabled={loading || uncheckedCount === 0}
          className="bg-[var(--color-primary)] text-white px-8 py-3 rounded-xl font-bold shadow-md hover:opacity-90 transition-all transform hover:scale-105 disabled:opacity-50"
        >
          {loading ? "⏳ جاري التفكير بالذكاء الاصطناعي..." : "اقترح وجبة الآن"}
        </button>
      </section>

      {/* AI Recommendations */}
      {recommendations.length > 0 && (
        <section className="bg-[var(--color-primary)]/5 p-6 rounded-2xl border border-[var(--color-primary)]/20">
          <h3 className="text-xl font-bold mb-4 text-[var(--color-primary)]">✨ اقتراحات الذكاء الاصطناعي بناءً على مشترياتك:</h3>
          <p className="text-xs text-gray-500 mb-4">(اضغطي على كرت الوصفة لمشاهدة المكونات والخطوات)</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendations.map((recipe) => (
              <div 
                key={recipe.id} 
                className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:border-[#4A7C59] transition-all group"
                onClick={() => setSelectedRecipe(recipe)}
              >
                <div className="text-xs text-[var(--color-accent)] font-bold mb-2">{recipe.type} — تقييم: {recipe.score}%</div>
                <h4 className="text-lg font-bold mb-1 group-hover:text-[#4A7C59] transition-colors">{recipe.title}</h4>
                <p className="text-gray-500 text-sm mb-4">⏱️ {recipe.prep_time} دقيقة</p>
                <button
                  onClick={(e) => { e.stopPropagation(); adoptMeal(recipe); }}
                  disabled={adopted.includes(recipe.id)}
                  className={`text-sm font-bold w-full py-2 rounded-lg transition-colors ${
                    adopted.includes(recipe.id)
                      ? 'bg-green-100 text-green-700'
                      : 'bg-[var(--color-primary)]/10 text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white'
                  }`}
                >
                  {adopted.includes(recipe.id) ? '✅ تم الاعتماد' : `اعتماد كـ${recipe.type}`}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Current Ingredients Preview */}
      <section>
        <h3 className="text-xl font-bold mb-4">المكونات المتوفرة حالياً</h3>
        <div className="flex flex-wrap gap-2">
          {items.filter(i => !i.checked).map(item => (
            <span key={item.id} className="bg-white px-3 py-1 rounded-full text-sm border border-gray-200 text-gray-700">
              {item.name}
            </span>
          ))}
          {uncheckedCount === 0 && <p className="text-gray-400">لا توجد مكونات. أضف من قائمة المشتريات.</p>}
        </div>
      </section>

      <RecipeModal 
        recipe={selectedRecipe} 
        onClose={() => setSelectedRecipe(null)} 
      />
    </div>
  );
}
