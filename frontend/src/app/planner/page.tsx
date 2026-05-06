"use client";
import { useAppContext } from "@/context/AppContext";

export default function PlannerPage() {
  const days = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  const { mealPlan, addMealToPlan, removeMealFromPlan, getIngredientNames } = useAppContext();

  const generatePlan = async () => {
    const ingredients = getIngredientNames();
    if (ingredients.length === 0) {
      alert("⚠️ يرجى إضافة بعض المكونات إلى قائمة المشتريات أولاً لكي يتمكن الذكاء الاصطناعي من توليد خطة.");
      return;
    }
    alert(`جاري الاتصال بالذكاء الاصطناعي لتوليد خطة أسبوعية تعتمد على: ${ingredients.join("، ")}...`);
    // في بيئة الإنتاج سيتم استدعاء API من Groq هنا لملء الجدول بالكامل
  };

  const addMeal = (day: string, type: string) => {
    const meal = prompt(`ما هي وجبة الـ${type} ليوم ${day}؟`);
    if (meal && meal.trim()) {
      addMealToPlan(day, type, meal.trim());
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <header className="mb-8 flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-3xl font-bold text-[var(--foreground)] mb-2">مخطط الأسبوع 📅</h2>
          <p className="text-gray-600">جدول وجباتك مرتبط بمخزون قائمة المشتريات.</p>
        </div>
        <button onClick={generatePlan} className="bg-[var(--color-primary)] text-white px-6 py-2 rounded-xl font-bold shadow-sm hover:opacity-90 transition-opacity">
          ✨ توليد خطة ذكية من المخزون
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
        {days.map((day, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 min-h-[400px] flex flex-col">
            <h3 className="font-bold text-center border-b pb-2 mb-4 text-[var(--color-primary)]">{day}</h3>
            
            <div className="flex-1 flex flex-col gap-3">
              {['إفطار', 'غداء', 'عشاء'].map((type) => {
                const mealEntry = mealPlan.find(m => m.day === day && m.type === type);
                return mealEntry ? (
                  <div key={type} onClick={() => {
                    if (confirm("هل تريد إزالة هذه الوجبة من الجدول؟")) {
                      removeMealFromPlan(day, type);
                    }
                  }} className="border-2 border-[var(--color-primary)] bg-[var(--color-primary)]/5 rounded-lg p-3 text-center transition-colors cursor-pointer relative group shadow-sm hover:bg-red-50 hover:border-red-300">
                    <span className="text-sm font-bold block text-[var(--color-primary)]">{mealEntry.title}</span>
                    <span className="text-xs text-gray-500">{type}</span>
                    <span className="absolute top-1 right-2 text-red-500 opacity-0 group-hover:opacity-100 text-xs font-bold transition-opacity">✖</span>
                  </div>
                ) : (
                  <div key={type} onClick={() => addMeal(day, type)} className="border-2 border-dashed border-gray-200 rounded-lg p-3 text-center text-sm text-gray-400 hover:border-[var(--color-primary)] transition-colors cursor-pointer hover:bg-gray-50">
                    + إضافة {type}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
