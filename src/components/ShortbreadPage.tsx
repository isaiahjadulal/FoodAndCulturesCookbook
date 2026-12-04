import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Award,
  CheckCircle2,
  Clock,
  UtensilsCrossed,
  Wrench,
  Sparkles,
} from 'lucide-react';
import { ShortbreadRecipe, IngredientSticker } from '../types';
import { ImageSlideshow } from './ImageSlideshow';

interface Props {
  recipe: ShortbreadRecipe;
}

export const ShortbreadPage: React.FC<Props> = ({ recipe }) => {
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});
  const [checkedTools, setCheckedTools] = useState<Record<number, boolean>>({});

  const handleStickerClick = (sticker: IngredientSticker, e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 30,
      spread: 65,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
      colors: [sticker.color, '#facc15', '#fbbf24', '#f472b6', '#38bdf8', '#fde68a'],
    });
  };

  const toggleIngredientCheck = (idx: number) => {
    setCheckedIngredients((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleToolCheck = (idx: number) => {
    setCheckedTools((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <article className="w-full max-w-4xl mx-auto my-6 px-4 space-y-8 select-text">

      {/* Horizontal Divider at top */}
      <div className="flex items-center justify-center">
        <div className="w-full border-t-4 border-dashed border-neutral-300 relative">
          <span className="absolute left-1/2 -top-3.5 -translate-x-1/2 bg-amber-100 px-4 py-0.5 border-2 border-black rounded-full font-mono text-xs font-bold text-neutral-800 shadow-sm transition-transform hover:scale-110 cursor-default">
            --- COOKBOOK ENTRY #7 ---
          </span>
        </div>
      </div>

      {/* Main Slide Card Container */}
      <div className="bg-white border-2 sm:border-4 border-black rounded-2xl sm:rounded-3xl shadow-pop sm:shadow-pop-lg hover:shadow-pop-xl transition-all duration-300 overflow-hidden">

        {/* ============================================================== */}
        {/* 1. 📌 HEADER BAR */}
        {/* ============================================================== */}
        <section className="p-4 sm:p-6 md:p-8 bg-gradient-to-r from-amber-200 via-yellow-100 to-pink-100 border-b-3 sm:border-b-4 border-black relative">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-2">
                <span className="px-2.5 sm:px-3 py-1 bg-black text-amber-300 font-mono text-[11px] sm:text-xs font-bold rounded-lg border border-white/30 shadow-xs">
                  📌 {recipe.course}
                </span>
                <span className="px-2 sm:px-2.5 py-1 bg-white/90 backdrop-blur-xs text-neutral-900 text-[11px] sm:text-xs font-bold rounded-lg border border-black shadow-xs">
                  {recipe.date}
                </span>
              </div>

              <h1 className="font-bubble text-2xl sm:text-4xl md:text-5xl font-black text-black tracking-tight leading-tight drop-shadow-[1px_1px_0px_rgba(255,255,255,0.8)] transition-all duration-300 hover:tracking-wide">
                {recipe.title}
              </h1>

              {/* Byline */}
              <div className="mt-2 sm:mt-3 flex items-center gap-1.5 sm:gap-2 text-sm sm:text-lg font-medium text-neutral-900 group inline-flex transition-transform duration-200 hover:scale-105 cursor-default">
                <Award className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-900 fill-amber-400 group-hover:rotate-12 transition-transform duration-300" />
                <span>
                  Created & Crafted by{' '}
                  <strong className="font-black text-black underline decoration-black decoration-2 underline-offset-4 group-hover:text-amber-950 transition-colors">
                    {recipe.author}
                  </strong>
                </span>
              </div>
            </div>

            {/* Bake & Rest Quick Badges */}
            <div className="flex flex-row sm:flex-col gap-2 self-start sm:self-center">
              <div className="px-3 py-1.5 bg-white/95 border-2 border-black rounded-xl shadow-xs flex items-center gap-1.5 text-xs font-mono font-bold text-neutral-900">
                <Clock className="w-3.5 h-3.5 text-amber-600" />
                <span>Bake: {recipe.bakeTime}</span>
              </div>
              <div className="px-3 py-1.5 bg-white/95 border-2 border-black rounded-xl shadow-xs flex items-center gap-1.5 text-xs font-mono font-bold text-neutral-900">
                <span>❄️</span>
                <span>Rest: {recipe.restTime}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Card Body */}
        <div className="p-4 sm:p-6 md:p-8 space-y-6 sm:space-y-8">

          {/* ============================================================== */}
          {/* 2. 📸 VISUAL SPOTLIGHT (9 Chronological Lab Photos) */}
          {/* ============================================================== */}
          <section className="space-y-3 sm:space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-300 border-2 border-black flex items-center justify-center font-bubble text-base shadow-xs">
                  📸
                </div>
                <div>
                  <h2 className="font-bubble text-lg sm:text-2xl font-bold text-neutral-900 tracking-tight">
                    Lab Photo Timeline ({recipe.slideshow.length} Photos)
                  </h2>
                  <p className="text-xs font-mono text-neutral-500">
                    Step-by-step from sifting dry ingredients and mixing butter to cut-outs and plating
                  </p>
                </div>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 bg-neutral-100 border border-neutral-300 rounded-lg font-mono text-xs text-neutral-700">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Click image to zoom</span>
              </span>
            </div>

            {/* Slideshow Component (hideSlideIds prevents showing raw file names) */}
            <ImageSlideshow
              slides={recipe.slideshow}
              recipeTitle={recipe.title}
              hideSlideIds={true}
            />

            {/* Ingredients (Hover & Click To Pop!) */}
            <div className="pt-2">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] sm:text-xs font-black uppercase text-neutral-700 font-mono flex items-center gap-1">
                  <span className="animate-spin" style={{ animationDuration: '6s' }}>✨</span>
                  <span>Ingredients (Hover & Click To Pop!)</span>
                </span>
                <span className="text-[10px] sm:text-xs text-neutral-500 font-mono">
                  {recipe.ingredientStickers.length} Key Elements
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5 sm:gap-2.5">
                {recipe.ingredientStickers.map((sticker) => (
                  <button
                    key={sticker.id}
                    onClick={(e) => handleStickerClick(sticker, e)}
                    className="group flex items-center gap-1 sm:gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 bg-white border-2 border-black rounded-xl sm:rounded-2xl shadow-xs sm:shadow-pop hover:shadow-pop hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer text-left"
                  >
                    <span className="text-xl sm:text-2xl filter drop-shadow group-hover:scale-125 transition-transform duration-200">
                      {sticker.emoji}
                    </span>
                    <span className="font-bubble text-[11px] sm:text-sm font-bold text-neutral-900 group-hover:text-amber-700 transition-colors">
                      {sticker.name}
                    </span>
                    {sticker.tag && (
                      <span className="text-[9px] sm:text-[10px] font-mono font-bold text-neutral-500 ml-0.5">
                        {sticker.tag}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* ============================================================== */}
          {/* 3. 🥣 INGREDIENTS & TOOLS USED CHECKLIST */}
          {/* ============================================================== */}
          <section className="space-y-3">
            <h2 className="font-bubble text-xl sm:text-2xl font-bold flex items-center gap-2 text-black transition-transform duration-200 hover:scale-105 cursor-default">
              <UtensilsCrossed className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600" />
              <span>Ingredients & Tools Used</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 p-4 sm:p-5 bg-amber-50/60 border-2 sm:border-3 border-black rounded-2xl sm:rounded-3xl shadow-xs sm:shadow-pop">
              {/* Pantry Ingredients Group */}
              <div className="space-y-2">
                <h3 className="font-bubble text-sm sm:text-base font-bold text-neutral-900 flex items-center gap-1.5">
                  <span>🍪</span>
                  <span>Pantry Ingredients</span>
                </h3>
                <div className="space-y-1.5">
                  {recipe.ingredients.map((item, idx) => {
                    const isChecked = !!checkedIngredients[idx];
                    return (
                      <button
                        type="button"
                        key={item.name}
                        onClick={() => toggleIngredientCheck(idx)}
                        className={`w-full p-2.5 rounded-xl border border-black/25 flex items-center justify-between gap-2 cursor-pointer transition-all text-left ${
                          isChecked
                            ? 'bg-emerald-50 border-emerald-500 line-through opacity-70'
                            : 'bg-white hover:bg-amber-50'
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="flex items-center gap-2 text-xs sm:text-sm font-bold text-neutral-900">
                            <span>{item.emoji}</span>
                            <span>{item.name}</span>
                          </span>
                          {item.note && (
                            <span className="block text-[11px] font-mono text-neutral-500 pl-6">
                              {item.note}
                            </span>
                          )}
                        </div>
                        <div
                          className={`w-5 h-5 rounded-md border flex items-center justify-center flex-shrink-0 transition-colors ${
                            isChecked ? 'bg-amber-500 border-amber-500 text-white' : 'border-neutral-400 bg-white'
                          }`}
                        >
                          {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tools Used Group */}
              <div className="space-y-2">
                <h3 className="font-bubble text-sm sm:text-base font-bold text-neutral-900 flex items-center gap-1.5">
                  <Wrench className="w-4 h-4 text-amber-700" />
                  <span>Tools Used</span>
                </h3>
                <div className="space-y-1.5">
                  {recipe.toolsUsed.map((tool, idx) => {
                    const isChecked = !!checkedTools[idx];
                    return (
                      <button
                        type="button"
                        key={tool.name}
                        onClick={() => toggleToolCheck(idx)}
                        className={`w-full p-2.5 rounded-xl border border-black/25 flex items-center justify-between gap-2 cursor-pointer transition-all text-left ${
                          isChecked
                            ? 'bg-emerald-50 border-emerald-500 line-through opacity-70'
                            : 'bg-white hover:bg-amber-50'
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="flex items-center gap-2 text-xs sm:text-sm font-bold text-neutral-900">
                            <span>{tool.emoji}</span>
                            <span>{tool.name}</span>
                          </span>
                          <span className="block text-[11px] font-mono text-neutral-500 pl-6">
                            {tool.purpose}
                          </span>
                        </div>
                        <div
                          className={`w-5 h-5 rounded-md border flex items-center justify-center flex-shrink-0 transition-colors ${
                            isChecked ? 'bg-amber-500 border-amber-500 text-white' : 'border-neutral-400 bg-white'
                          }`}
                        >
                          {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* ============================================================== */}
          {/* 4. ⭐ THINGS I LIKED */}
          {/* ============================================================== */}
          <section className="space-y-3">
            <h2 className="font-bubble text-xl sm:text-2xl font-bold flex items-center gap-2 text-black transition-transform duration-200 hover:scale-105 cursor-default">
              <span className="text-xl sm:text-2xl animate-spin" style={{ animationDuration: '10s' }}>⭐</span>
              <span>Things I Liked</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {recipe.likes.map((item, index) => (
                <div
                  key={index}
                  className="group p-4 sm:p-5 bg-emerald-50/80 border-2 border-black rounded-2xl sm:rounded-3xl shadow-xs sm:shadow-pop hover:shadow-pop hover:scale-102 transition-all duration-200 cursor-default"
                >
                  <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                    <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-emerald-600 text-white font-mono text-xs font-black flex items-center justify-center border-2 border-black group-hover:scale-115 transition-transform duration-200 flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="font-bubble text-xs sm:text-base font-bold text-emerald-950">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-900 font-medium leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ============================================================== */}
          {/* 5. ⚠️ THINGS I DISLIKED */}
          {/* ============================================================== */}
          <section className="space-y-3">
            <h2 className="font-bubble text-xl sm:text-2xl font-bold flex items-center gap-2 text-black transition-transform duration-200 hover:scale-105 cursor-default">
              <span className="text-xl sm:text-2xl animate-pulse">⚠️</span>
              <span>Things I Disliked</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {recipe.dislikes.map((item, index) => (
                <div
                  key={index}
                  className="group p-4 sm:p-5 bg-amber-50 border-2 border-black rounded-2xl sm:rounded-3xl shadow-xs sm:shadow-pop hover:shadow-pop hover:scale-102 transition-all duration-200 cursor-default"
                >
                  <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                    <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-amber-600 text-white font-mono text-xs font-black flex items-center justify-center border-2 border-black group-hover:scale-115 transition-transform duration-200 flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="font-bubble text-xs sm:text-base font-bold text-amber-950">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-900 font-medium leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ============================================================== */}
          {/* 6. 💡 SUMMARY */}
          {/* ============================================================== */}
          <section className="space-y-3">
            <h2 className="font-bubble text-xl sm:text-2xl font-bold flex items-center gap-2 text-black transition-transform duration-200 hover:scale-105 cursor-default">
              <span className="text-xl sm:text-2xl">💡</span>
              <span>Summary</span>
            </h2>

            <div className="p-4 sm:p-6 bg-gradient-to-br from-amber-50 via-yellow-50 to-pink-50 border-2 sm:border-3 border-black rounded-2xl sm:rounded-3xl shadow-xs sm:shadow-pop relative overflow-hidden group">
              <div className="space-y-3 relative z-10 text-xs sm:text-sm text-neutral-900 font-medium leading-relaxed">
                {recipe.summary.split('\n\n').map((paragraph, pIdx) => (
                  <p key={pIdx}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </section>

        </div>

      </div>

      {/* Horizontal Divider at bottom */}
      <div className="flex items-center justify-center pt-4">
        <div className="w-full border-t-4 border-dashed border-neutral-300 relative">
          <span className="absolute left-1/2 -top-3.5 -translate-x-1/2 bg-amber-100 px-4 py-0.5 border-2 border-black rounded-full font-mono text-xs font-bold text-neutral-800 shadow-sm transition-transform hover:scale-110 cursor-default">
            --- END OF SHORTBREAD COOKIES ENTRY ---
          </span>
        </div>
      </div>

    </article>
  );
};
