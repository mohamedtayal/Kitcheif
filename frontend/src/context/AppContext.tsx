"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface ShoppingItem {
  id: number;
  name: string;
  checked: boolean;
}

interface MealPlanEntry {
  day: string;
  type: string;
  title: string;
}

interface PrepTask {
  id: number;
  title: string;
  time: string;
  status: 'pending' | 'completed';
  priority: 'low' | 'medium' | 'high';
}

interface FavoriteRecipe {
  id: number;
  title: string;
  category: string;
  rating: number;
  image: string;
  ingredients: string[];
  instructions: string;
  time: string;
}

interface AppContextType {
  items: ShoppingItem[];
  addItem: (name: string) => void;
  toggleItem: (id: number) => void;
  removeItem: (id: number) => void;
  getIngredientNames: () => string[];
  mealPlan: MealPlanEntry[];
  addMealToPlan: (day: string, type: string, title: string) => void;
  removeMealFromPlan: (day: string, type: string) => void;
  favorites: FavoriteRecipe[];
  addFavorite: (recipe: Omit<FavoriteRecipe, 'id'>) => void;
  removeFavorite: (id: number) => void;
  prepTasks: PrepTask[];
  addPrepTask: (task: Omit<PrepTask, 'id'>) => void;
  togglePrepTask: (id: number) => void;
  removePrepTask: (id: number) => void;
  diet: string;
  setDiet: (diet: string) => void;
  allergies: string[];
  addAllergy: (allergy: string) => void;
  removeAllergy: (allergy: string) => void;
  familySize: number;
  setFamilySize: (size: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const DEFAULT_ITEMS: ShoppingItem[] = [
  { id: 101, name: "طماطم", checked: false },
  { id: 102, name: "مكرونة", checked: false },
  { id: 103, name: "دجاج فيليه", checked: false },
  { id: 104, name: "حليب", checked: false },
  { id: 105, name: "بيض", checked: false },
  { id: 106, name: "خبز", checked: false },
  { id: 107, name: "جبنة", checked: false },
  { id: 108, name: "خيار", checked: false },
  { id: 109, name: "شوفان", checked: false },
  { id: 110, name: "تونة", checked: false },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [mealPlan, setMealPlan] = useState<MealPlanEntry[]>([]);
  const [favorites, setFavorites] = useState<FavoriteRecipe[]>([]);
  const [prepTasks, setPrepTasks] = useState<PrepTask[]>([]);
  const [diet, setDiet] = useState("تقليدي");
  const [allergies, setAllergies] = useState<string[]>(["المكسرات", "اللاكتوز"]);
  const [familySize, setFamilySize] = useState(4);
  const [loaded, setLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("shopping_list");
    if (saved) {
      try { 
        let parsed = JSON.parse(saved);
        const seenIds = new Set();
        const uniqueItems = parsed.map((item: ShoppingItem) => {
          if (seenIds.has(item.id)) {
            return { ...item, id: Math.floor(Math.random() * 1000000000) + Date.now() + Math.random() };
          }
          seenIds.add(item.id);
          return item;
        });
        setItems(uniqueItems); 
      } catch { setItems(DEFAULT_ITEMS); }
    } else {
      setItems(DEFAULT_ITEMS);
    }

    const savedPlan = localStorage.getItem("meal_plan");
    if (savedPlan) {
      try { setMealPlan(JSON.parse(savedPlan)); } catch { setMealPlan([]); }
    }

    const savedFavs = localStorage.getItem("favorite_recipes");
    if (savedFavs) {
      try { setFavorites(JSON.parse(savedFavs)); } catch { setFavorites([]); }
    }

    const savedTasks = localStorage.getItem("prep_tasks");
    if (savedTasks) {
      try { setPrepTasks(JSON.parse(savedTasks)); } catch { setPrepTasks([]); }
    }

    const savedDiet = localStorage.getItem("family_diet");
    if (savedDiet) setDiet(savedDiet);

    const savedAllergies = localStorage.getItem("family_allergies");
    if (savedAllergies) {
      try { setAllergies(JSON.parse(savedAllergies)); } catch { setAllergies(["المكسرات", "اللاكتوز"]); }
    }

    const savedSize = localStorage.getItem("family_size");
    if (savedSize) setFamilySize(parseInt(savedSize));

    setLoaded(true);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (loaded) {
      localStorage.setItem("shopping_list", JSON.stringify(items));
      localStorage.setItem("meal_plan", JSON.stringify(mealPlan));
      localStorage.setItem("favorite_recipes", JSON.stringify(favorites));
      localStorage.setItem("prep_tasks", JSON.stringify(prepTasks));
      localStorage.setItem("family_diet", diet);
      localStorage.setItem("family_allergies", JSON.stringify(allergies));
      localStorage.setItem("family_size", familySize.toString());
    }
  }, [items, mealPlan, favorites, prepTasks, diet, allergies, familySize, loaded]);

  const addItem = (name: string) => {
    if (!name.trim()) return;
    setItems(prev => [{ id: Math.floor(Math.random() * 1000000000) + Date.now(), name: name.trim(), checked: false }, ...prev]);
  };

  const toggleItem = (id: number) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  const removeItem = (id: number) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const getIngredientNames = (): string[] => {
    return items.filter(i => !i.checked).map(i => i.name);
  };

  const addMealToPlan = (day: string, type: string, title: string) => {
    setMealPlan(prev => {
      const filtered = prev.filter(m => !(m.day === day && m.type === type));
      return [...filtered, { day, type, title }];
    });
  };

  const removeMealFromPlan = (day: string, type: string) => {
    setMealPlan(prev => prev.filter(m => !(m.day === day && m.type === type)));
  };

  const addFavorite = (recipe: Omit<FavoriteRecipe, 'id'>) => {
    setFavorites(prev => [{ ...recipe, id: Date.now() }, ...prev]);
  };

  const removeFavorite = (id: number) => {
    setFavorites(prev => prev.filter(f => f.id !== id));
  };

  const addPrepTask = (task: Omit<PrepTask, 'id'>) => {
    setPrepTasks(prev => [{ ...task, id: Date.now() }, ...prev]);
  };

  const togglePrepTask = (id: number) => {
    setPrepTasks(prev => prev.map(t => t.id === id ? { ...t, status: t.status === 'pending' ? 'completed' : 'pending' } : t));
  };

  const removePrepTask = (id: number) => {
    setPrepTasks(prev => prev.filter(t => t.id !== id));
  };

  const addAllergy = (allergy: string) => {
    if (!allergy.trim() || allergies.includes(allergy)) return;
    setAllergies(prev => [...prev, allergy.trim()]);
  };

  const removeAllergy = (allergy: string) => {
    setAllergies(prev => prev.filter(a => a !== allergy));
  };

  if (!loaded) return null;

  return (
    <AppContext.Provider value={{ 
      items, addItem, toggleItem, removeItem, getIngredientNames, 
      mealPlan, addMealToPlan, removeMealFromPlan,
      favorites, addFavorite, removeFavorite,
      prepTasks, addPrepTask, togglePrepTask, removePrepTask,
      diet, setDiet, allergies, addAllergy, removeAllergy,
      familySize, setFamilySize
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
}
