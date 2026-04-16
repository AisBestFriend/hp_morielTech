import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Send,
  Snowflake,
  Thermometer,
  Factory,
  Package,
  Truck,
  Warehouse,
  Settings,
  Wrench,
  Award,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Building2,
  Target,
  Lightbulb,
  Users,
  ShieldCheck,
} from "lucide-react";

export default function MorielTechOneHomepage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    category: "제품 문의",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({
        name: "",
        company: "",
        email: "",
        phone: "",
        category: "제품 문의",
        message: "",
      });
    }, 3000);
  };

  const navItems = [
    { id: "home", label: "홈" },
    { id: "about", label: "회사소개" },
    { id: "products", label: "제품·기술" },
    { id: "portfolio", label: "납품 실적" },
    { id: "contact", label: "문의하기" },
  ];

  const products = [
    {
      icon: Snowflake,
      title: "산업용 냉동 시스템",
      desc: "식품·물류·제약 산업 현장의 영하 40℃급 초저온 환경까지 대응하는 고효율 산업용 냉동 유닛을 설계·제작합니다.",
      tags: ["-40℃ 대응", "고효율 압축기", "맞춤 설계"],
    },
    {
      icon: Warehouse,
      title: "냉장·냉동 창고 설비",
      desc: "대형 냉장·냉동 창고(콜드 스토리지)의 냉매 순환 시스템, 증발기, 응축기 패키지를 턴키 방식으로 공급합니다.",
      tags: ["턴키 공급", "대용량", "에너지 최적화"],
    },
    {
      icon: Truck,
      title: "콜드체인 · 물류 솔루션",
      desc: "신선식품·의약품·백신 등 정온 유통이 필수적인 제품을 위한 콜드체인 물류 설비와 온도 모니터링 시스템을 제공합니다.",
      tags: ["정온 유통", "IoT 모니터링", "HACCP 대응"],
    },
    {
      icon: Thermometer,
      title: "산업용 칠러 · 냉각 설비",
      desc: "제조 공정의 공정수 냉각, 사출·압출 설비 냉각 등 산업 현장에 최적화된 산업용 칠러와 냉각 플랜트를 공급합니다.",
      tags: ["공정용 냉각", "인버터 제어", "고내구성"],
    },
    {
      icon: Package,
      title: "급속 냉동기 (Quick Freezer)",
      desc: "식품 품질 유지를 위한 급속 냉동기(IQF 포함)와 쇼크 프리저를 고객 공정에 맞게 설계·제작합니다.",
      tags: ["IQF", "쇼크 프리저", "공정 맞춤"],
    },
    {
      icon: Settings,
      title: "유지보수 · 사후관리",
      desc: "설치 후 정기 점검, 부품 교체, 긴급 출동 대응까지 전문 엔지니어가 365일 유지보수 서비스를 제공합니다.",
      tags: ["365일 대응", "정기 점검", "부품 공급"],
    },
  ];

  const portfolio = [
    {
      category: "식품 가공",
      title: "대형 식품가공 공장 급속냉동 라인 구축",
      desc: "-35℃ 급속 냉동 터널 및 냉매 순환 시스템 일괄 공급",
      year: "플레이스홀더",
    },
    {
      category: "물류·유통",
      title: "수도권 신선물류센터 냉장·냉동 창고 설비",
      desc: "대용량 냉매 시스템 설계, 증발기·응축기 패키지 납품",
      year: "플레이스홀더",
    },
    {
      category: "제약·바이오",
      title: "백신 보관용 초저온 저장 설비 공급",
      desc: "-70℃급 초저온 저장고 및 이중 안전 모니터링 시스템 구축",
      year: "플레이스홀더",
    },
    {
      category: "수산·축산",
      title: "수산물 가공공장 IQF 급속냉동 설비",
      desc: "개별급속냉동(IQF) 터널 및 자동 반송 라인 설치",
      year: "플레이스홀더",
    },
    {
      category: "산업·제조",
      title: "정밀 제조설비용 산업용 칠러 공급",
      desc: "공정수 냉각용 고효율 칠러 및 배관 설비 턴키 시공",
      year: "플레이스홀더",
    },
    {
      category: "유통·리테일",
      title: "대형 물류센터 냉동창고 노후 설비 교체",
      desc: "기존 냉매 설비 철거 및 친환경 냉매 기반 시스템으로 개체",
      year: "플레이스홀더",
    },
  ];

  const stats = [
    { value: "-70℃", label: "초저온 대응 범위" },
    { value: "24/7", label: "긴급 유지보수" },
    { value: "HACCP", label: "대응 설계" },
    { value: "턴키", label: "설계·제작·시공" },
  ];

  const values = [
    {
      icon: Factory,
      title: "제조 역량",
      desc: "자체 생산 설비와 숙련 엔지니어를 기반으로 안정적인 품질을 확보합니다.",
    },
    {
      icon: ShieldCheck,
      title: "안전·품질",
      desc: "식품·의약품 콜드체인의 엄격한 기준에 맞춘 안전 설계를 추구합니다.",
    },
    {
      icon: Wrench,
      title: "책임 시공",
      desc: "설계부터 설치, 사후관리까지 전 과정을 한 곳에서 책임집니다.",
    },
  ];

  const capabilities = [
    "산업용 냉장·냉동 장비 설계 및 제작",
    "콜드체인 시스템 엔지니어링",
    "고효율 냉매 순환 시스템 구축",
    "식품·제약 HACCP 대응 설비",
    "에너지 절감형 인버터 칠러",
    "설치 후 정기 점검 및 긴급 대응",
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => scrollTo("home")}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-sky-600 to-cyan-700 rounded-lg flex items-center justify-center">
                <Snowflake className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-lg font-bold text-slate-900">
                  모리엘테크원(주)
                </div>
                <div className="text-xs text-slate-500 -mt-1">
                  MORIEL TECH ONE
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? "text-sky-600"
                      : "text-slate-700 hover:text-sky-600"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => scrollTo("contact")}
                className="bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
              >
                견적 상담
              </button>
            </div>

            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200">
            <div className="px-6 py-4 space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="block w-full text-left py-2 text-slate-700 font-medium"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-50 via-sky-50 to-cyan-50 pt-20 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-sky-400 rounded-full blur-3xl opacity-20"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-400 rounded-full blur-3xl opacity-20"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Snowflake className="w-4 h-4" />
                Industrial Refrigeration Solutions
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
                산업의 저온을
                <br />
                <span className="bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent">
                  기술로 책임집니다
                </span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                모리엘테크원(주)은 산업용 냉장·냉동 장비를 설계·제작하는 제조 전문
                기업입니다. 식품, 물류, 제약, 산업 공정의 엄격한 저온 환경을 안정적인
                냉동 기술로 구현합니다.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => scrollTo("products")}
                  className="bg-sky-600 hover:bg-sky-700 text-white px-8 py-4 rounded-lg font-semibold flex items-center gap-2 transition-colors shadow-lg shadow-sky-600/20"
                >
                  제품 · 기술 보기
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => scrollTo("contact")}
                  className="bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 px-8 py-4 rounded-lg font-semibold transition-colors"
                >
                  견적 문의
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="relative bg-white rounded-2xl shadow-2xl p-8 border border-slate-100">
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="bg-gradient-to-br from-slate-50 to-sky-50 rounded-xl p-5"
                    >
                      <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent mb-1">
                        {stat.value}
                      </div>
                      <div className="text-sm text-slate-600 font-medium">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="absolute -top-4 -right-4 bg-gradient-to-br from-sky-600 to-cyan-700 text-white rounded-xl p-4 shadow-lg">
                  <Snowflake className="w-6 h-6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-sky-600 font-semibold text-sm tracking-widest mb-3">
              ABOUT US
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              회사 소개
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              축적된 냉동 기술과 엔지니어링 역량을 바탕으로 고객 현장에
              최적화된 산업용 냉장·냉동 솔루션을 제공합니다.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 leading-snug">
                설계부터 시공, 사후관리까지
                <br />
                한 곳에서 책임지는 파트너
              </h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                모리엘테크원(주)은 산업용 냉장 및 냉동 장비 제조 분야의 전문 기업으로,
                식품 가공, 물류 유통, 제약·바이오, 제조 공정 등 정온 환경이 필수인
                다양한 산업 현장에 맞춤형 냉동 시스템을 공급합니다.
              </p>
              <p className="text-slate-600 leading-relaxed mb-6">
                고객사 현장의 요구 조건을 정밀하게 분석하여 최적의 냉매 시스템과
                장비 구성을 제안하고, 설계·제작·설치·시운전·사후관리까지 전 과정을
                일괄 책임지는 턴키 방식의 솔루션을 지향합니다.
              </p>
              <div className="space-y-3">
                {capabilities.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-sky-600 to-cyan-700 rounded-2xl p-8 text-white">
                <Award className="w-10 h-10 mb-4 opacity-90" />
                <div className="text-2xl font-bold mb-2">Mission</div>
                <p className="text-sky-100 text-sm leading-relaxed">
                  신뢰할 수 있는 냉동 기술로 산업의 가치를 지킵니다.
                </p>
              </div>
              <div className="bg-slate-900 rounded-2xl p-8 text-white mt-8">
                <Target className="w-10 h-10 mb-4 opacity-90" />
                <div className="text-2xl font-bold mb-2">Vision</div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  콜드체인 산업을 선도하는 기술 제조 기업
                </p>
              </div>
              <div className="bg-slate-100 rounded-2xl p-8 col-span-2">
                <div className="grid grid-cols-3 gap-4">
                  {values.map((v, idx) => (
                    <div key={idx} className="text-center">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-3 shadow-sm">
                        <v.icon className="w-6 h-6 text-sky-600" />
                      </div>
                      <div className="font-bold text-slate-900 mb-1">
                        {v.title}
                      </div>
                      <div className="text-xs text-slate-600 leading-relaxed">
                        {v.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Business classification strip */}
          <div className="bg-gradient-to-r from-sky-50 to-cyan-50 border border-sky-100 rounded-2xl p-8">
            <div className="grid md:grid-cols-2 gap-6 items-center">
              <div>
                <div className="text-sm font-semibold text-sky-700 mb-2">
                  국세청 산업분류
                </div>
                <div className="text-xl font-bold text-slate-900 leading-snug">
                  산업용 냉장 및 냉동 장비 제조업
                </div>
                <div className="text-sm text-slate-600 mt-2">
                  제조업 &gt; 기타 기계 및 장비 제조업 &gt; 일반 목적용 기계 제조업
                </div>
              </div>
              <div className="flex flex-wrap gap-2 md:justify-end">
                {[
                  "제조업",
                  "일반 목적용 기계",
                  "냉각·공기조화",
                  "산업용 냉동장비",
                ].map((tag, idx) => (
                  <span
                    key={idx}
                    className="bg-white text-sky-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-sky-200"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-sky-600 font-semibold text-sm tracking-widest mb-3">
              PRODUCTS & TECHNOLOGY
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              제품 · 기술 소개
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              산업 현장의 저온 요구를 완벽하게 충족시키는 통합 냉동 솔루션을
              제공합니다.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-2xl p-7 border border-slate-200 hover:border-sky-300 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-sky-600 to-cyan-700 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <p.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {p.title}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-4 text-sm">
                  {p.desc}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-sky-50 text-sky-700 text-xs font-medium px-2.5 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => scrollTo("contact")}
                  className="text-sky-600 font-semibold text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                >
                  자세히 문의하기
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white rounded-2xl p-8 border border-slate-200">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-6 h-6 text-sky-600" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 mb-1">설계 · 컨설팅</div>
                  <div className="text-sm text-slate-600">
                    현장 조건에 맞춘 최적 냉매 시스템 설계
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Factory className="w-6 h-6 text-sky-600" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 mb-1">제작 · 시공</div>
                  <div className="text-sm text-slate-600">
                    자체 제작 역량 기반 턴키 시공
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Wrench className="w-6 h-6 text-sky-600" />
                </div>
                <div>
                  <div className="font-bold text-slate-900 mb-1">사후관리</div>
                  <div className="text-sm text-slate-600">
                    정기 점검과 긴급 대응까지 365일 지원
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-sky-600 font-semibold text-sm tracking-widest mb-3">
              PROJECT PORTFOLIO
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              주요 납품 실적
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              식품, 물류, 제약·바이오, 산업 제조 등 다양한 현장에서 축적된
              기술 레퍼런스를 보유하고 있습니다.
            </p>
            <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 inline-block mt-4 px-3 py-1.5 rounded-full">
              ※ 아래 실적은 업종 예시를 위한 플레이스홀더입니다. 실제 납품 내역으로 교체 예정
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map((item, idx) => (
              <div
                key={idx}
                className="group bg-gradient-to-br from-slate-50 to-white rounded-2xl p-6 border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-sky-100 text-sky-700 text-xs font-bold px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                  <span className="text-slate-400 text-xs font-medium">
                    {item.year}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  {item.desc}
                </p>
                <div className="pt-4 border-t border-slate-200">
                  <div className="inline-flex items-center gap-1 text-sky-600 text-sm font-semibold group-hover:gap-2 transition-all">
                    프로젝트 상세
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-sky-900 text-white"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-sky-400 font-semibold text-sm tracking-widest mb-3">
              CONTACT US
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              견적 · 기술 상담 문의
            </h2>
            <p className="text-slate-300 max-w-2xl mx-auto">
              현장 조건과 요구 사양을 알려주시면 전문 엔지니어가 최적의
              냉동 솔루션을 제안해 드립니다.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sky-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400 mb-1">대표번호</div>
                    <div className="font-bold text-lg">000-0000-0000</div>
                    <div className="text-sm text-slate-400 mt-1">
                      평일 09:00 ~ 18:00 (실제 번호 입력 필요)
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sky-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400 mb-1">이메일</div>
                    <div className="font-bold text-lg">
                      contact@morieltechone.co.kr
                    </div>
                    <div className="text-sm text-slate-400 mt-1">
                      24시간 이내 회신 (실제 이메일 입력 필요)
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sky-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400 mb-1">공장 · 본사</div>
                    <div className="font-bold text-lg leading-snug">
                      실제 소재지 입력 필요
                    </div>
                    <div className="text-sm text-slate-400 mt-1">
                      산업분류: 산업용 냉장 및 냉동 장비 제조업
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-sky-600/20 backdrop-blur-sm rounded-2xl p-6 border border-sky-500/30">
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-sky-300 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold mb-1">긴급 유지보수 핫라인</div>
                    <div className="text-sm text-sky-100">
                      냉동 설비 긴급 상황 시 24시간 출동 대응
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl p-8 text-slate-900"
              >
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      담당자명 *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-sky-600 focus:ring-2 focus:ring-sky-100 outline-none transition"
                      placeholder="홍길동"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      회사명
                    </label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) =>
                        setForm({ ...form, company: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-sky-600 focus:ring-2 focus:ring-sky-100 outline-none transition"
                      placeholder="(주)회사명"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      이메일 *
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-sky-600 focus:ring-2 focus:ring-sky-100 outline-none transition"
                      placeholder="example@company.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      연락처
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-sky-600 focus:ring-2 focus:ring-sky-100 outline-none transition"
                      placeholder="010-0000-0000"
                    />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-semibold mb-2">
                    문의 유형
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-sky-600 focus:ring-2 focus:ring-sky-100 outline-none transition bg-white"
                  >
                    <option>제품 문의</option>
                    <option>견적 요청</option>
                    <option>기술 상담</option>
                    <option>유지보수 · A/S</option>
                    <option>기타</option>
                  </select>
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">
                    문의 내용 *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-sky-600 focus:ring-2 focus:ring-sky-100 outline-none transition resize-none"
                    placeholder="현장 환경, 요구 온도 조건, 설치 시기 등 상세 요구사항을 입력해 주십시오."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={submitted}
                  className={`w-full py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
                    submitted
                      ? "bg-green-600 text-white"
                      : "bg-sky-600 hover:bg-sky-700 text-white shadow-lg shadow-sky-600/20"
                  }`}
                >
                  {submitted ? (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      문의가 정상적으로 접수되었습니다
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      문의 접수하기
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-sky-600 to-cyan-700 rounded-lg flex items-center justify-center">
                  <Snowflake className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-lg font-bold text-white">
                    모리엘테크원(주)
                  </div>
                  <div className="text-xs text-slate-500 -mt-1">
                    MORIEL TECH ONE Co., Ltd.
                  </div>
                </div>
              </div>
              <p className="text-sm leading-relaxed max-w-md">
                산업용 냉장·냉동 장비 제조 전문 기업.
                설계부터 시공, 사후관리까지 한 곳에서 책임집니다.
              </p>
            </div>
            <div>
              <div className="text-white font-semibold mb-4">바로가기</div>
              <ul className="space-y-2 text-sm">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollTo(item.id)}
                      className="hover:text-white transition"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-white font-semibold mb-4">사업 분류</div>
              <ul className="space-y-2 text-sm">
                <li>업태: 제조업</li>
                <li>종목: 산업용 냉장 및 냉동 장비 제조업</li>
                <li>콜드체인 · 식품 · 제약 · 산업</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-sm text-center">
            © 2026 모리엘테크원(주) MORIEL TECH ONE Co., Ltd. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
