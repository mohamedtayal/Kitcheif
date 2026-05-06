"use client";
import { useState, useEffect } from "react";
import { useAppContext } from "@/context/AppContext";
import { motion, AnimatePresence } from "framer-motion";

export default function ShoppingListPage() {
  const { items, addItem, toggleItem, removeItem } = useAppContext();
  const [newItem, setNewItem] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [predictions, setPredictions] = useState<any[]>([]);

  useEffect(() => {
    // Fetch smart predictions on mount
    fetch("http://127.0.0.1:8000/api/predict-restock")
      .then(res => res.json())
      .then(data => {
        if (data.success) setPredictions(data.predictions);
      })
      .catch(err => console.error("Prediction API failed", err));
  }, []);

  const handleAdd = () => {
    if (newItem.trim()) {
      addItem(newItem);
      setNewItem("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleAdd();
  };

  const handleScanReceipt = async () => {
    setIsScanning(true);
    try {
      const formData = new FormData();
      formData.append("file", new Blob(["dummy content"], { type: "text/plain" }), "receipt.jpg");
      
      const res = await fetch("http://127.0.0.1:8000/api/scan-receipt", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        data.extracted_items.forEach((item: string) => addItem(item));
        alert("تم استخراج المكونات بنجاح من الفاتورة!");
      }
    } catch (e) {
      alert("فشل في مسح الفاتورة. تأكد أن الخادم يعمل.");
    }
    setIsScanning(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <header className="text-center">
        <h2 className="text-3xl font-bold text-[var(--foreground)] mb-2">قائمة المشتريات الذكية 🛒</h2>
        <p className="text-gray-600">المحرك الأساسي للموقع مع دعم التنبؤ بالذكاء الاصطناعي.</p>
      </header>

      {/* Predictions Section */}
      {predictions.length > 0 && (
        <section className="bg-orange-50 border border-orange-200 rounded-2xl p-6 shadow-sm">
          <h3 className="text-orange-800 font-bold mb-3 flex items-center gap-2">
            <span>🔮</span> توقعات نفاد المخزون (الذكاء الاصطناعي)
          </h3>
          <div className="space-y-2">
            {predictions.map((p, i) => (
              <div key={i} className="flex justify-between items-center bg-white p-3 rounded-xl shadow-sm border border-orange-100">
                <div>
                  <span className="font-bold text-orange-700">{p.name}</span>
                  <p className="text-xs text-orange-500 mt-1">{p.reason}</p>
                </div>
                <button 
                  onClick={() => addItem(p.name)}
                  className="bg-orange-100 text-orange-700 px-3 py-1 rounded-lg text-sm font-bold hover:bg-orange-200 transition-colors"
                >
                  + أضف للقائمة
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Main List Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="mb-6 flex flex-col md:flex-row gap-2">
          <input 
            type="text" 
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="إضافة مكون جديد..." 
            className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
          />
          <div className="flex gap-2">
            <button onClick={handleAdd} className="bg-[var(--color-primary)] text-white px-6 py-3 rounded-xl font-bold hover:opacity-90 transition-opacity">إضافة</button>
            <button 
              onClick={handleScanReceipt} 
              disabled={isScanning}
              className="bg-gray-800 text-white px-4 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-gray-700 transition-colors disabled:opacity-50"
            >
              {isScanning ? "⏳ جاري المسح..." : "📸 مسح فاتورة"}
            </button>
          </div>
        </div>

        <ul className="space-y-3">
          <AnimatePresence>
            {items.map((item) => (
              <motion.li 
                key={item.id} 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors group border border-transparent hover:border-gray-100"
              >
                <div className="flex items-center gap-4 cursor-pointer flex-1" onClick={() => toggleItem(item.id)}>
                  <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${item.checked ? 'bg-gray-300 border-gray-300' : 'bg-[var(--color-primary)] border-[var(--color-primary)]'}`}>
                    {!item.checked && <span className="text-white text-sm font-bold">✓</span>}
                  </div>
                  <div className="flex flex-col">
                    <span className={`text-lg font-medium transition-all ${item.checked ? 'line-through text-gray-400' : 'text-[var(--color-primary)]'}`}>
                      {item.name}
                    </span>
                    <span className="text-xs text-gray-400">{item.checked ? 'مستهلك / غير متوفر' : 'متوفر في المخزون'}</span>
                  </div>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); removeItem(item.id); }}
                  className="text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-red-50 rounded-lg"
                >
                  ✖
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
          {items.length === 0 && (
            <div className="text-center text-gray-400 py-8">لا توجد عناصر. أضف مكونات لتبدأ!</div>
          )}
        </ul>
      </div>
    </div>
  );
}
