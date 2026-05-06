"use client";
import { ChefHat, CheckCircle2, Clock, Zap, Plus, Trash2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useAppContext } from "@/context/AppContext";

export default function PrepHub() {
  const { prepTasks, addPrepTask, togglePrepTask, removePrepTask } = useAppContext();
  const [showAdd, setShowAdd] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", time: "10 دقائق", priority: "medium" as any });

  const completedCount = prepTasks.filter(t => t.status === 'completed').length;
  const totalTime = prepTasks.length * 15; // Simple estimation

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addPrepTask({ ...newTask, status: 'pending' });
    setShowAdd(false);
    setNewTask({ title: "", time: "10 دقائق", priority: "medium" });
  };

  return (
    <div className="max-w-4xl mx-auto py-10">
      <header className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">تجهيزات الأسبوع 👨‍🍳</h1>
          <p className="text-gray-500">وفر وقتك خلال أيام الأسبوع بتجهيز المكونات مسبقاً.</p>
        </div>
        <button 
          onClick={() => setShowAdd(true)}
          className="bg-[#4A7C59] text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform"
        >
          <Plus size={20} /> إضافة تجهيز
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center mb-4">
            <Clock size={24} />
          </div>
          <p className="text-sm text-gray-500 font-medium">الوقت الإجمالي المتوقع</p>
          <h4 className="text-2xl font-bold text-gray-900">{totalTime} دقيقة</h4>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-green-50 text-green-500 rounded-2xl flex items-center justify-center mb-4">
            <CheckCircle2 size={24} />
          </div>
          <p className="text-sm text-gray-500 font-medium">المهام المكتملة</p>
          <h4 className="text-2xl font-bold text-gray-900">{completedCount} / {prepTasks.length}</h4>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center mb-4">
            <Zap size={24} />
          </div>
          <p className="text-sm text-gray-500 font-medium">مستوى توفير الوقت</p>
          <h4 className="text-2xl font-bold text-gray-900">عالي جداً</h4>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex justify-between items-center">
          <h3 className="font-bold text-lg">قائمة التجهيزات</h3>
        </div>
        <div className="divide-y divide-gray-50">
          <AnimatePresence>
            {prepTasks.map((task) => (
              <motion.div 
                key={task.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="p-6 flex items-center justify-between group"
              >
                <div className="flex items-center gap-4 flex-1 cursor-pointer" onClick={() => togglePrepTask(task.id)}>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    task.status === "completed" ? "bg-green-500 border-green-500" : "border-gray-200"
                  }`}>
                    {task.status === "completed" && <CheckCircle2 size={14} className="text-white" />}
                  </div>
                  <div>
                    <h4 className={`font-bold transition-all ${task.status === "completed" ? "text-gray-400 line-through" : "text-gray-700"}`}>
                      {task.title}
                    </h4>
                    <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                      <Clock size={12} /> {task.time}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase ${
                    task.priority === "high" ? "bg-red-50 text-red-500" : 
                    task.priority === "medium" ? "bg-amber-50 text-amber-500" : "bg-blue-50 text-blue-500"
                  }`}>
                    {task.priority}
                  </span>
                  <button 
                    onClick={() => removePrepTask(task.id)}
                    className="p-2 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {prepTasks.length === 0 && (
            <div className="p-10 text-center text-gray-400 italic">لا توجد مهام تحضير حالياً. ابدئي بإضافة واحدة!</div>
          )}
        </div>
      </div>

      {/* Add Task Modal */}
      <AnimatePresence>
        {showAdd && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">إضافة مهمة تجهيز 👨‍🍳</h2>
                <button onClick={() => setShowAdd(false)}><X /></button>
              </div>
              <form onSubmit={handleAdd} className="space-y-4">
                <input 
                  required
                  placeholder="ماذا تريدين أن تجهزي؟ (مثال: تقطيع البصل)" 
                  value={newTask.title}
                  onChange={e => setNewTask({...newTask, title: e.target.value})}
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:border-[#4A7C59]"
                />
                <div className="grid grid-cols-2 gap-4">
                   <select 
                    value={newTask.priority}
                    onChange={e => setNewTask({...newTask, priority: e.target.value})}
                    className="p-4 bg-gray-50 border border-gray-100 rounded-xl"
                  >
                    <option value="low">أولوية منخفضة</option>
                    <option value="medium">أولوية متوسطة</option>
                    <option value="high">أولوية عالية</option>
                  </select>
                  <input 
                    placeholder="الوقت المتوقع" 
                    value={newTask.time}
                    onChange={e => setNewTask({...newTask, time: e.target.value})}
                    className="p-4 bg-gray-50 border border-gray-100 rounded-xl"
                  />
                </div>
                <button type="submit" className="w-full py-4 bg-[#4A7C59] text-white rounded-xl font-bold text-lg shadow-lg">إضافة للقائمة</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
