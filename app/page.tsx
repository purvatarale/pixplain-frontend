"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { UploadCloud, RefreshCcw, Sparkles, Image as ImageIcon } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { motion, AnimatePresence } from "framer-motion";

export default function PixplainPage() {
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImage(URL.createObjectURL(file));
    setResult("");
    setLoading(true);

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await fetch("/api/identify", { method: "POST", body: formData });
      const data = await res.json();
      setResult(data.explanation);
    } catch (err) {
      setResult("Failed to analyze image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResult("");
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-slate-50 p-6 md:p-12">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* Header */}
        <header className="text-center space-y-4">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
              PIXPLAIN
            </h1>
            <p className="text-slate-400 text-lg md:text-xl font-light">
              Turn complex visuals into clear explanations instantly.
            </p>
          </motion.div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Left Side: Upload/Preview */}
          <section className="space-y-4">
            {!image ? (
              <label className="group relative flex flex-col items-center justify-center w-full h-80 border-2 border-dashed border-slate-700 rounded-2xl cursor-pointer hover:border-blue-500/50 hover:bg-slate-900/50 transition-all">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <UploadCloud className="w-12 h-12 text-slate-500 group-hover:text-blue-400 transition-colors mb-4" />
                  <p className="text-sm text-slate-400">Click or drag to upload image</p>
                </div>
                <input type="file" className="hidden" onChange={handleUpload} accept="image/*" />
              </label>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative group">
                <img src={image} alt="Preview" className="rounded-2xl border border-slate-700 shadow-2xl w-full object-cover max-h-[500px]" />
                <Button 
                  variant="secondary" 
                  size="sm" 
                  onClick={reset}
                  className="absolute top-4 right-4 bg-black/60 backdrop-blur-md hover:bg-black/80 text-white border-white/10"
                >
                  <RefreshCcw className="w-4 h-4 mr-2" /> Change Image
                </Button>
              </motion.div>
            )}
          </section>

          {/* Right Side: Results */}
{/* Right Side: Results */}
<section>
  <AnimatePresence mode="wait">
    {loading ? (
      <Card key="loading" className="bg-slate-900/40 border-slate-800 backdrop-blur-xl">
        <CardContent className="p-8 space-y-4">
          <div className="flex items-center gap-2 text-blue-400 animate-pulse">
            <Sparkles className="w-5 h-5" />
            <span className="font-medium">Gemini is thinking...</span>
          </div>
          <Skeleton className="h-4 w-full bg-slate-800" />
          <Skeleton className="h-4 w-[90%] bg-slate-800" />
          <Skeleton className="h-4 w-[85%] bg-slate-800" />
        </CardContent>
      </Card>
    ) : result ? (
      <motion.div key="result" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
        <Card className="bg-slate-900/40 border-slate-800 backdrop-blur-xl shadow-2xl ring-1 ring-white/10">
          <CardContent className="p-8">
            {/* 1. We removed the className from ReactMarkdown */}
            {/* 2. We wrapped it in this div with the prose classes */}
            <div className="prose prose-invert prose-blue max-w-none prose-p:leading-relaxed prose-p:text-slate-200">
              <ReactMarkdown>
                {result}
              </ReactMarkdown>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    ) : (
      <div className="h-full flex items-center justify-center p-12 border-2 border-dotted border-slate-800 rounded-2xl text-slate-600">
        <div className="text-center">
          <ImageIcon className="w-12 h-12 mx-auto mb-2 opacity-20" />
          <p>Upload an image to see the breakdown</p>
        </div>
      </div>
    )}
  </AnimatePresence>
</section>
        </main>
      </div>
    </div>
  );
}