"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, ChevronUp } from "lucide-react";
import WorkerCard from "./WorkerCard";
import RangeFilter from "./RangeFilter";
import { filters, workers } from "./data";

export default function Candidates({ locale = "ar" }) {
  const english = locale === "en";
  const [profession, setProfession] = useState("الكل");
  const [nationality, setNationality] = useState("الكل");
  const [religion, setReligion] = useState("الكل");
  const [professionSearch, setProfessionSearch] = useState("");
  const [nationalitySearch, setNationalitySearch] = useState("");
  const [ageRange, setAgeRange] = useState([20, 70]);
  const [experienceRange, setExperienceRange] = useState([0, 20]);
  const [collapsed, setCollapsed] = useState({});

  const filtered = useMemo(() => workers.filter((worker) =>
    (profession === "الكل" || worker.job === profession) &&
    (nationality === "الكل" || worker.nationality === nationality) &&
    (religion === "الكل" || worker.religion === religion) &&
    worker.age >= ageRange[0] && worker.age <= ageRange[1] &&
    worker.experience >= experienceRange[0] && worker.experience <= experienceRange[1] &&
    worker.job.toLowerCase().includes(professionSearch.toLowerCase()) &&
    worker.nationality.toLowerCase().includes(nationalitySearch.toLowerCase())
  ), [profession, nationality, religion, ageRange, experienceRange, professionSearch, nationalitySearch]);

  const resetFilters = () => {
    setProfession("الكل");
    setNationality("الكل");
    setReligion("الكل");
    setProfessionSearch("");
    setNationalitySearch("");
    setAgeRange([20, 70]);
    setExperienceRange([0, 20]);
  };

  return (
    <section className="px-4 sm:px-6 mb-24 lg:px-15" dir={english ? "ltr" : "rtl"}>
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-8">
        <main className={`order-2 ${english ? "lg:order-1" : "lg:order-2"}`}>
          <header className="mb-5 flex items-end justify-between gap-4">
            <div><h1 className="text-2xl font-bold text-[#171411]">{english ? "Candidate list" : "قائمة المرشحين"}</h1><p className="mt-1 text-sm text-[#687386]">{english ? "Browse qualified workers and choose the right fit" : "تصفح الكوادر المؤهلة واختر الأنسب لاحتياجك"}</p></div>
            <span className="text-sm text-[#687386]">{filtered.length} {english ? "results" : "نتائج"}</span>
          </header>
          <div className="space-y-3">{filtered.length ? filtered.map((worker) => <WorkerCard key={worker.id} worker={worker} locale={locale} />) : <p className="rounded-lg border border-[#eee9e5] bg-white p-6 text-center text-sm text-[#687386]">{english ? "No workers match these filters." : "لا يوجد مرشحون بهذه المواصفات."}</p>}</div>
          <nav aria-label={english ? "Pagination" : "ترقيم الصفحات"} className="mt-5 flex items-center justify-center gap-2 text-sm text-[#687386]"><button type="button" aria-label={english ? "Previous page" : "الصفحة السابقة"} className="cursor-pointer rounded-full bg-[#765a3e] p-1.5 text-white"><ChevronLeft size={16} className="rtl:rotate-180" /></button>{[1, 2, 3, 4, 5].map((page) => <button type="button" key={page} aria-current={page === 1 ? "page" : undefined} className={`size-7 cursor-pointer rounded-full ${page === 1 ? "bg-[#d2ae6d] text-white" : ""}`}>{page}</button>)}<button type="button" aria-label={english ? "Next page" : "الصفحة التالية"} className="cursor-pointer rounded-full bg-[#eee9e5] p-1.5"><ChevronRight size={16} className="rtl:rotate-180" /></button></nav>
        </main>

        <aside className={`order-1 h-fit rounded-xl border border-[#eee9e5] bg-white px-3 py-4 text-[#765a3e] ${english ? "lg:order-2" : "lg:order-1"}`}>
          <div className="flex items-center justify-between gap-2"><h2 className="text-base font-bold text-black">{english ? "Filter results" : "تصفية النتائج"}</h2><button type="button" onClick={resetFilters} className="cursor-pointer text-xs font-medium underline">{english ? "Clear filters" : "إعادة تعيين"}</button></div>
          {filters.map((filter) => {
            const professionFilter = filter.key === "profession";
            const value = professionFilter ? profession : nationality;
            const setValue = professionFilter ? setProfession : setNationality;
            const search = professionFilter ? professionSearch : nationalitySearch;
            const setSearch = professionFilter ? setProfessionSearch : setNationalitySearch;
            const title = english ? (professionFilter ? "Profession" : "Nationality") : filter.title;
            const isCollapsed = Boolean(collapsed[filter.key]);
            return <fieldset key={filter.key} className="mt-3 border-b border-[#eee5da] pb-3"><legend className="w-full"><button type="button" aria-expanded={!isCollapsed} onClick={() => setCollapsed((state) => ({ ...state, [filter.key]: !state[filter.key] }))} className="flex w-full items-center justify-between py-1 text-sm font-semibold"><span>{title}</span><ChevronUp size={14} className={`text-[#d2ad6c] transition-transform ${isCollapsed ? "rotate-180" : ""}`} /></button></legend>{!isCollapsed && <><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={english ? `Search ${title.toLowerCase()}...` : `ابحث عن ${title}...`} className="mt-2 h-8 w-full rounded-md border border-[#eee5da] bg-[#fbf8f3] px-2 text-start text-[11px] outline-none placeholder:text-[#756c62] focus:border-[#c9a364]" />{filter.options.filter((option) => option === "الكل" || option.includes(search)).map((option) => <label key={option} className={`mt-3 flex cursor-pointer items-center justify-between text-xs text-[#81796f] ${value === option ? "font-semibold text-[#765a3e]" : ""}`}><span>{english && option === "الكل" ? "All" : option}</span><input type="radio" name={filter.key} checked={value === option} onChange={() => setValue(option)} className="size-3 cursor-pointer accent-[#765a3e]" /></label>)}</>}</fieldset>;
          })}
          <RangeFilter title={english ? "Experience" : "الخبرة"} min={0} max={20} value={experienceRange} onChange={setExperienceRange} unit={english ? "years" : "سنة"} />
          <fieldset className="border-b border-[#eee5da] py-3"><legend className="w-full"><button type="button" aria-expanded={!collapsed.religion} onClick={() => setCollapsed((state) => ({ ...state, religion: !state.religion }))} className="flex w-full items-center justify-between py-1 text-sm font-semibold"><span>{english ? "Religion" : "الديانة"}</span><ChevronUp size={14} className={`text-[#d2ad6c] transition-transform ${collapsed.religion ? "rotate-180" : ""}`} /></button></legend>{!collapsed.religion && <div className="mt-2 grid grid-cols-4 gap-1">{["الكل", "مسلم", "مسيحي", "أخرى"].map((option) => <button type="button" key={option} onClick={() => setReligion(option)} className={`cursor-pointer rounded-md border px-1 py-1.5 text-[11px] ${religion === option ? "border-[#d8c39f] bg-[#b69c67] text-white" : "border-[#dfc9a6] bg-white"}`}>{english ? ({ الكل: "All", مسلم: "Muslim", مسيحي: "Christian", أخرى: "Other" }[option]) : option}</button>)}</div>}</fieldset>
          <RangeFilter title={english ? "Age" : "العمر"} min={20} max={70} value={ageRange} onChange={setAgeRange} unit={english ? "years" : "سنة"} />
        </aside>
      </div>
    </section>
  );
}
