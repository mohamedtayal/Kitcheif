"use client";
import { BookHeart, Search, Filter, Heart, Plus, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useAppContext } from "@/context/AppContext";
import RecipeModal from "@/components/RecipeModal";

export default function Cookbook() {
  const { favorites, addFavorite, removeFavorite } = useAppContext();
  const [selectedRecipe, setSelectedRecipe] = useState<any>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [newRecipe, setNewRecipe] = useState({
    title: "",
    category: "غداء",
    image: "🍳",
    time: "20 دقيقة",
    ingredients: "",
    instructions: ""
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addFavorite({
      ...newRecipe,
      rating: 5.0,
      ingredients: newRecipe.ingredients.split(",").map(i => i.trim()),
    });
    setShowAddModal(false);
    setNewRecipe({ title: "", category: "غداء", image: "🍳", time: "20 دقيقة", ingredients: "", instructions: "" });
  };

  const filteredRecipes = favorites.filter(r => r.title.includes(searchTerm));

  return (
    <div className="max-w-5xl mx-auto py-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">وصفاتي المفضلة ❤️</h1>
          <p className="text-gray-500">مجموعتك الخاصة من أفضل الوصفات المجربة.</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ابحث عن وصفة..." 
              className="w-full bg-white border border-gray-100 rounded-xl pr-10 pl-4 py-2.5 focus:outline-none focus:border-[#4A7C59]"
            />
          </div>
          <button className="bg-white border border-gray-100 p-2.5 rounded-xl text-gray-500">
            <Filter size={20} />
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnimatePresence>
          {filteredRecipes.map((recipe) => (
            <motion.div 
              key={recipe.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedRecipe(recipe)}
              className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden group cursor-pointer"
            >
              <div className="h-40 bg-gray-50 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform">
                {recipe.image}
              </div>
              <div className="p-5 relative">
                <button 
                  onClick={(e) => { e.stopPropagation(); removeFavorite(recipe.id); }}
                  className="absolute -top-6 left-4 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-red-500 hover:bg-red-50"
                >
                  <X size={18} />
                </button>
                <span className="text-[10px] font-bold text-[#4A7C59] bg-[#4A7C59]/5 px-2 py-0.5 rounded-full uppercase mb-2 inline-block">
                  {recipe.category}
                </span>
                <h3 className="font-bold text-gray-800 mb-1 group-hover:text-[#4A7C59] transition-colors">{recipe.title}</h3>
                <div className="flex items-center gap-1 text-xs text-amber-500 font-bold">
                  ⭐ {recipe.rating}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center p-8 text-gray-400 hover:border-[#4A7C59] hover:text-[#4A7C59] transition-all min-h-[240px]"
        >
          <Plus size={32} className="mb-2" />
          <span className="font-bold">إضافة وصفة جديدة</span>
        </button>
      </div>

      {/* Add Recipe Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">إضافة وصفة جديدة ❤️</h2>
                <button onClick={() => setShowAddModal(false)}><X /></button>
              </div>
              <form onSubmit={handleAdd} className="space-y-4">
                <input 
                  required
                  placeholder="اسم الوصفة" 
                  value={newRecipe.title}
                  onChange={e => setNewRecipe({...newRecipe, title: e.target.value})}
                  className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl"
                />
                <div className="grid grid-cols-2 gap-2">
                   <input 
                    placeholder="التصنيف (مثلاً غداء)" 
                    value={newRecipe.category}
                    onChange={e => setNewRecipe({...newRecipe, category: e.target.value})}
                    className="p-3 bg-gray-50 border border-gray-100 rounded-xl"
                  />
                  <input 
                    placeholder="الوقت (مثلاً 30 دقيقة)" 
                    value={newRecipe.time}
                    onChange={e => setNewRecipe({...newRecipe, time: e.target.value})}
                    className="p-3 bg-gray-50 border border-gray-100 rounded-xl"
                  />
                </div>
                <textarea 
                  required
                  placeholder="المكونات (افصلي بينها بفاصلة ,)" 
                  value={newRecipe.ingredients}
                  onChange={e => setNewRecipe({...newRecipe, ingredients: e.target.value})}
                  className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl h-24"
                />
                <textarea 
                  required
                  placeholder="طريقة التحضير" 
                  value={newRecipe.instructions}
                  onChange={e => setNewRecipe({...newRecipe, instructions: e.target.value})}
                  className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl h-32"
                />
                <button type="submit" className="w-full py-4 bg-[#4A7C59] text-white rounded-xl font-bold">حفظ الوصفة</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <RecipeModal 
        recipe={selectedRecipe} 
        onClose={() => setSelectedRecipe(null)} 
      />
    </div>
  );
}
