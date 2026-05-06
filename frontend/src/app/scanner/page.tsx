"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ScanLine, Upload, Camera } from "lucide-react";
import { useAppContext } from "@/context/AppContext";

export default function ScannerPage() {
  const { addItem } = useAppContext();
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<string[]>([]);

  const simulateScan = async () => {
    setIsScanning(true);
    // Simulate API call to FastAPI
    setTimeout(() => {
      const items = ["حليب كامل الدسم", "بيض (12 حبة)", "صدور دجاج", "أرز بسمتي"];
      setResult(items);
      setIsScanning(false);
    }, 2500);
  };

  const addAll = () => {
    result.forEach(item => addItem(item));
    alert("تمت إضافة جميع العناصر للمخزون!");
    setResult([]);
  };

  return (
    <div className="max-w-4xl mx-auto py-10">
      <header className="mb-12 text-center">
        <div className="w-20 h-20 bg-[#4A7C59]/10 text-[#4A7C59] rounded-3xl flex items-center justify-center mx-auto mb-6">
          <ScanLine size={40} />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">الماسح الذكي للفواتير 📸</h1>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto">
          ارفع صورة لفاتورة المشتريات وسيقوم الذكاء الاصطناعي باستخراج المنتجات وإضافتها لمخزونك تلقائياً.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center min-h-[300px] border-dashed border-2 border-gray-200 hover:border-[#4A7C59] transition-colors cursor-pointer group">
          <Upload size={48} className="text-gray-300 group-hover:text-[#4A7C59] mb-4 transition-colors" />
          <p className="text-gray-500 font-medium">اسحب الصورة هنا أو اضغط للرفع</p>
          <button 
            onClick={simulateScan}
            disabled={isScanning}
            className="mt-6 bg-[#4A7C59] text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-[#4A7C59]/20 hover:scale-105 transition-transform disabled:opacity-50"
          >
            {isScanning ? "جاري التحليل..." : "بدء المسح"}
          </button>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <span className="w-2 h-8 bg-[#4A7C59] rounded-full" />
            نتائج المسح
          </h3>
          
          {result.length > 0 ? (
            <div className="space-y-4">
              <div className="space-y-2">
                {result.map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-3 bg-gray-50 rounded-xl text-gray-700 font-medium border border-gray-100"
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
              <button 
                onClick={addAll}
                className="w-full py-4 bg-[#4A7C59] text-white rounded-xl font-bold shadow-lg"
              >
                إضافة الكل للمخزون
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 py-10">
              <p>لا توجد نتائج حالياً</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
