import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  BIOTECH_FOODS,
  FOOD_CATEGORIES,
  type FoodCategory,
} from '../data/biotechData';

interface BiotechFoodsStageProps {
  selectedFoodId: number;
  onSelectFoodId: (id: number) => void;
}

export function BiotechFoodsStage({
  selectedFoodId,
  onSelectFoodId,
}: BiotechFoodsStageProps) {
  const [category, setCategory] = useState<FoodCategory>('all');
  const [query, setQuery] = useState('');

  const filteredFoods = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BIOTECH_FOODS.filter((item) => {
      const catMatch = category === 'all' || item.cat === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.cn.toLowerCase().includes(q) ||
        item.en.toLowerCase().includes(q) ||
        item.functions.some((f) => f.toLowerCase().includes(q)) ||
        item.ingredients.some(
          (ing) =>
            ing.label.toLowerCase().includes(q) ||
            ing.detail.toLowerCase().includes(q)
        )
      );
    });
  }, [category, query]);

  const activeFood =
    filteredFoods.find((p) => p.id === selectedFoodId) ||
    filteredFoods[0] ||
    BIOTECH_FOODS[0];

  return (
    <section
      id="biotech-foods"
      className="relative border-t border-teal-950/10 bg-white py-24 px-6 lg:px-12"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Section Header + Search & Filter */}
        <div className="flex flex-col justify-between gap-6 border-b border-teal-950/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-teal-700">
              02. 生技食品全系列
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-teal-950 md:text-4xl">
              18 項科學實證機能配方
            </h2>
          </div>

          <div className="flex flex-col gap-4 lg:items-end">
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-teal-800/50" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜尋產品名稱、成分或機能..."
                aria-label="搜尋生技食品配方"
                className="w-full rounded-full border border-teal-950/15 bg-teal-50/35 py-2 pr-9 pl-10 text-sm text-teal-950 placeholder:text-teal-900/45 focus:border-teal-700 focus:bg-white focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="清除搜尋"
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-teal-900/50 hover:text-teal-950"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Clean Underline Category Tabs */}
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {FOOD_CATEGORIES.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCategory(tab.id)}
                    className={`whitespace-nowrap shrink-0 border-b-2 py-1 text-sm font-medium transition-colors ${
                      active
                        ? 'border-teal-700 text-teal-800'
                        : 'border-transparent text-teal-900/55 hover:text-teal-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Non-Card Split Stage */}
        <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Typographic Index List */}
          <div className="lg:col-span-5">
            {filteredFoods.length === 0 ? (
              <div className="border-b border-teal-950/10 py-12 text-center text-sm text-teal-900/65">
                找不到符合「{query}」的生技配方，請嘗試其他關鍵字或切換分類。
              </div>
            ) : (
              <ul className="max-h-[600px] overflow-y-auto pr-2">
                {filteredFoods.map((item) => {
                  const isActive = item.id === activeFood.id;
                  return (
                    <li key={item.id} className="border-b border-teal-950/10">
                      <button
                        type="button"
                        onClick={() => onSelectFoodId(item.id)}
                        className={`flex w-full items-center justify-between gap-4 py-3.5 text-left transition-all duration-200 ${
                          isActive
                            ? 'bg-teal-50/70 px-3 text-teal-800'
                            : 'px-1 text-teal-950 hover:bg-teal-50/35 hover:pl-2'
                        }`}
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="w-6 font-mono text-xs font-semibold tabular-nums text-teal-700">
                            {String(item.id).padStart(2, '0')}
                          </span>
                          <span className="text-base font-semibold">{item.cn}</span>
                        </span>
                        <span className="truncate font-[var(--font-serif-display)] text-sm text-teal-900/55">
                          {item.en}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Right Sticky Borderless Editorial Stage with Real Scene Backdrop */}
          <div className="relative overflow-hidden border border-teal-950/10 bg-teal-50/20 p-7 sm:p-10 lg:sticky lg:top-20 lg:col-span-7">
            <div className="pointer-events-none absolute inset-0 z-0 opacity-20">
              <img
                src={activeFood.backdrop}
                alt={`${activeFood.cn} 自然植萃與生技研發背景`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover saturate-110 transition-opacity duration-500"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-white/95 via-white/85 to-teal-50/70"
            />

            <div key={activeFood.id} className="animate-fade-slide relative z-10">
              {/* Unboxed Metadata Line (Zero Pill Discipline) */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-teal-900/70">
                <span className="font-mono font-semibold tabular-nums text-teal-800">
                  配方 {String(activeFood.id).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeFood.catLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-amber-800">
                  {activeFood.spec}
                </span>
              </div>

              <h3 className="mt-3 text-3xl font-bold text-teal-950 md:text-4xl">
                {activeFood.cn}
              </h3>
              <p className="mt-1 font-[var(--font-serif-display)] text-xl text-teal-900/60">
                {activeFood.en}
              </p>

              {/* Functional Benefits Line */}
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-teal-950/12 py-4 text-sm font-semibold text-teal-900">
                {activeFood.functions.map((fn, idx) => (
                  <span key={fn} className="inline-flex items-center gap-4">
                    <span>{fn}</span>
                    {idx < activeFood.functions.length - 1 && (
                      <span aria-hidden="true" className="text-teal-700/45">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>

              {/* Ingredients Breakdown */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-[0.14em] text-teal-900/60">
                  完整科學成分與專利配方
                </h4>
                <ul className="mt-3 divide-y divide-teal-950/10">
                  {activeFood.ingredients.map((ing) => (
                    <li key={ing.label} className="py-3 text-sm leading-relaxed text-teal-900/85">
                      <strong className="font-semibold text-teal-950">{ing.label}：</strong>
                      <span>{ing.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Safety / Allergen Notice */}
              <p className="mt-6 border-t border-amber-700/20 pt-4 text-xs leading-relaxed text-amber-900">
                {activeFood.notice}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
