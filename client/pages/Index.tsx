import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ReactPlayer from "react-player";

export default function Index() {
  // Karusel uchun state
  const [currentStudent, setCurrentStudent] = useState(0);
  const [disciples, setDisciples] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); // Qidiruv uchun state
  const studentsTrackRef = useRef(null);
  const carouselRef = useRef(null);
  // Video uchun state
  const [videoOpen, setVideoOpen] = useState(false);
  const navigate = useNavigate();

  // Filtrlangan shogirdlar
  const filteredDisciples = disciples.filter((student) => {
    const name = (student.fullName || student.name || "").toLowerCase();
    const title = (student.title || "").toLowerCase();
    const about = (student.about || student.text || "").toLowerCase();
    return (
      name.includes(searchTerm.toLowerCase()) ||
      title.includes(searchTerm.toLowerCase()) ||
      about.includes(searchTerm.toLowerCase())
    );
  });

  // Kurs tarkibi
  const courseContent = [
    {
      week: "1-hafta",
      title: "O'zini anglash",
      items: [
        "Ichki motivatsiya topish",
        "Maqsadlar belgilash",
        "Kuchli va zaif tomonlarni aniqlash",
      ],
    },
    {
      week: "2-hafta",
      title: "Fikrlash tarzini o'zgartirish",
      items: [
        "Salbiy fikrlarni bartaraf etish",
        "Ijobiy fikrlash o'rganish",
        "Qo'rquvlarni yengish",
      ],
    },
    {
      week: "3-hafta",
      title: "Odatlarni o'zgartirish",
      items: [
        "Yomon odatlarni tark etish",
        "Yangi ijobiy odatlar shakllantirish",
        "Kun tartibini tuzish",
      ],
    },
    {
      week: "4-hafta",
      title: "Muloqot va munosabatlar",
      items: [
        "Samarali muloqot qilish",
        "Munosabatlarni yaxshilash",
        "Liderlik ko'nikmalarini rivojlantirish",
      ],
    },
    {
      week: "Bonus",
      title: "Doimiy rivojlanish",
      items: [
        "Uzoq muddatli rejalar",
        "Motivatsiyani saqlab qolish",
        "Yutuqlarni baholash",
      ],
    },
    {
      week: "Qo'shimcha",
      title: "Shaxsiy maslahat",
      items: [
        "Individual sessiyalar",
        "Guruh muhokamasi",
        "Doimiy qo'llab-quvvatlash",
      ],
    },
  ];

  // Disciplesni backenddan olish
  useEffect(() => {
    fetch("/api/disciples")
      .then((res) => res.json())
      .then((data) => setDisciples(data.disciples || []));
  }, []);

  // Karusel dots uchun
  const handleDotClick = (idx) => setCurrentStudent(idx);
  // Karusel autoplay
  useEffect(() => {
    // Faqat qidiruv bo'lmasa va shogirdlar mavjud bo'lsa, autoplay ishlasin
    if (searchTerm.trim() === "" && filteredDisciples.length >= 1) {
      const interval = setInterval(() => {
        setCurrentStudent((prev) => (prev + 1) % filteredDisciples.length);
      }, 4000); // 4 soniya
      return () => clearInterval(interval);
    }
  }, [filteredDisciples, searchTerm]);
  // Karusel harakatini kuzatish
  useEffect(() => {
    if (studentsTrackRef.current) {
      studentsTrackRef.current.style.transform = `translateX(-${currentStudent * 100}%)`;
    }
  }, [currentStudent]);

  // Touch va mouse drag uchun (soddalashtirilgan)
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    let startX = 0;
    let isDragging = false;
    let deltaX = 0;
    const onTouchStart = (e) => {
      isDragging = true;
      startX = e.touches[0].clientX;
    };
    const onTouchMove = (e) => {
      if (!isDragging) return;
      deltaX = e.touches[0].clientX - startX;
    };
    const onTouchEnd = () => {
      if (!isDragging) return;
      if (deltaX < -30 && disciples.length) {
        setCurrentStudent((prev) => (prev + 1) % disciples.length);
      } else if (deltaX > 30 && disciples.length) {
        setCurrentStudent(
          (prev) => (prev - 1 + disciples.length) % disciples.length,
        );
      }
      isDragging = false;
      deltaX = 0;
    };
    carousel.addEventListener("touchstart", onTouchStart);
    carousel.addEventListener("touchmove", onTouchMove);
    carousel.addEventListener("touchend", onTouchEnd);
    return () => {
      carousel.removeEventListener("touchstart", onTouchStart);
      carousel.removeEventListener("touchmove", onTouchMove);
      carousel.removeEventListener("touchend", onTouchEnd);
    };
  }, [disciples]);

  return (
    <div className="bg-gray-900 text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-gray-900/95 backdrop-blur-sm z-50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <div className="flex items-center space-x-3">
              {/* Desktop: animatsion soatli logo */}
              <div className="w-16 h-16 relative md:flex hidden items-center justify-center">
                <img
                  src="/assets/border.png"
                  alt="Border"
                  className="absolute inset-0 w-full h-full animate-spin-slow"
                />
                <img
                  src="/assets/content.png"
                  alt="Content"
                  className="absolute w-12 h-12 object-contain z-10"
                  style={{
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                  }}
                />
              </div>
              {/* Mobile/Tablet: Instagram icon */}
              <div className="w-12 h-12 smooth-green-bg rounded-xl flex md:hidden items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  viewBox="0 0 16 16"
                  className="w-7 h-7"
                >
                  <g stroke="#fff" stroke-width="1.5" fill="none">
                    <rect x="2.5" y="2.5" width="11" height="11" rx="3.5" />
                    <circle cx="8" cy="8" r="3" />
                    <circle
                      cx="11.5"
                      cy="4.5"
                      r="0.8"
                      fill="#fff"
                      stroke="none"
                    />
                  </g>
                </svg>
              </div>
              <div className="absolute left-1/2 transform -translate-x-1/2">
                <div className="font-bold smooth-green-text text-xl sm:text-3xl md:text-4xl lg:text-5xl text-center hidden md:block">
                  Javohir Hakimov
                </div>
              </div>
            </div>
            <div className="flex items-center">
              <a
                href="tel:+998880818188"
                className="smooth-button text-white px-3 py-2 sm:px-6 sm:py-2 rounded-full font-semibold transition text-sm sm:text-base whitespace-nowrap"
              >
                <span className="hidden sm:inline">+998 88 081 81 88</span>
                <span className="sm:hidden">88-081-81-88</span>
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen bg-black overflow-hidden md:pt-20 pt-[70px]">
        <div className="absolute inset-0">
          <div className="w-full h-full bg-gradient-to-br from-gray-900 via-gray-800 to-black opacity-80"></div>
        </div>
        <div className="relative z-10 flex items-start sm:pt-20 pt-10 sm:mb-0 mb-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="text-white relative flex flex-col items-center md:items-start">
                <div className="w-full pl-[1vw]">
                  <div className="flex flex-row items-center mb-4">
                    <h1 className="text-[30px] sm:text-[40px] md:text-[40px] font-black sm:mb-1 leading-tight text-left flex-1">
                      Buyuk bolalar ortida, albatta, buyuk{" "}
                      <span className="smooth-green-text">OTA-ONA</span> turadi
                    </h1>
                    {/* Mobilda ko'rinadigan animatsion content */}
                    <div
                      className="block md:hidden relative flex-shrink-0 ml-2 mt-2"
                      style={{
                        width: "min(140px, 30vw)",
                        height: "min(140px, 30vw)",
                      }}
                    >
                      <img
                        src="/assets/border.png"
                        alt="Border"
                        className="absolute inset-0 w-full h-full animate-spin-slow"
                      />
                      <img
                        src="/assets/content.png"
                        alt="Content"
                        className="absolute w-4/5 h-4/5 object-contain z-10"
                        style={{
                          left: "50%",
                          top: "50%",
                          transform: "translate(-50%, -50%)",
                        }}
                      />
                    </div>
                  </div>
                  <p className="text-lg sm:text-xl mb-6 sm:mb-8 text-gray-300 font-medium">
                    Farzandingizni{" "}
                    <span className="smooth-green-text font-bold">
                      MUKAMMAL
                    </span>{" "}
                    tarbiyalamoqchi bo'lsangiz, hoziroq{" "}
                    <span className="smooth-green-text font-bold">
                      "MUKAMMAL OTA-ONA"
                    </span>{" "}
                    kursiga qo'shiling:
                  </p>
                </div>
                <div className="flex items-center gap-4 mb-6 sm:mb-8 md:block">
                  <a
                    href="https://t.me/Javohir_CEO"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="smooth-button text-white px-6 py-3 sm:px-10 sm:py-4 rounded-full font-bold text-base sm:text-lg transition-all duration-700 flex items-center space-x-2 sm:space-x-3 shadow-2xl smooth-glow"
                  >
                    <span>KURSGA QO'SHILISH</span>
                    <svg
                      className="w-5 h-5 sm:w-6 sm:h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5l7 7-7 7"
                      ></path>
                    </svg>
                  </a>
                </div>
              </div>
              {/* Right Content - Person Image */}
              <div className="flex justify-center lg:justify-end items-start">
                <div
                  className="relative self-start -mt-5"
                  style={{ height: "fit-content" }}
                >
                  <div className="hero-img-glow"></div>
                  <img
                    src="/assets/success-coach-hero.png"
                    alt="Success Coach"
                    className="w-full max-w-md h-auto object-cover rounded-3xl"
                    style={{ maxHeight: "calc(100vh - 250px)" }}
                  />
                  <div className="absolute bottom-10 left-0 w-12 h-12 smooth-green-bg rounded-full opacity-20"></div>
                  <div className="absolute top-20 right-10 w-8 h-8 smooth-green-bg rounded-full opacity-30"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-900 to-transparent"></div>
      </section>

      {/* Stats Section */}
      <section className="pt-0 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="stats-card p-8 pt-4 sm:pt-8 rounded-2xl text-center bg-green-900/10 border border-green-400/30 smooth-glow">
              <div className="text-4xl font-bold smooth-green-text mb-2">
                +100
              </div>
              <div className="text-sm text-gray-400">kishi</div>
              <p className="text-white mt-4">
                Ota -onalar shaxsiy rivojlanib farzandlarini MUKAMMAL
                tarbiyalayapti.
              </p>
            </div>
            <div className="stats-card p-8 rounded-2xl text-center bg-green-900/10 border border-green-400/30 smooth-glow">
              <div className="text-4xl font-bold smooth-green-text mb-2">
                +300
              </div>
              <div className="text-sm text-gray-400">muvaffaqiyat</div>
              <p className="text-white mt-4">
                O'quvchilar shaxsiy rivojlanib o'zini qayta kashf qilgan.
              </p>
            </div>
            <div className="stats-card p-8 rounded-2xl text-center bg-green-900/10 border border-green-400/30 smooth-glow">
              <div className="text-[45px] font-bold smooth-green-text">∞</div>
              <div className="text-sm text-gray-400">kun</div>
              <p className="text-white mt-0">
                Ota-onalar va o'quvchilar shaxsiy rivojlanish kurslari cheksiz
                davom etadi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}

      <section className="py-20 bg-gray-800 sm:pb-10 pb-0">
        <div className="text-center sm:mb-15 mb-10">
          <h2 className="text-4xl font-bold mb-4">
            <span className="smooth-green-text">
              MUKAMMAL <br /> OTA-ONA
            </span>
            <br />
            <span className="text-white">KURSI KIMLAR UCHUN ?</span>
          </h2>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="dark-card p-8 rounded-2xl hover:scale-105 transition bg-white/5 border border-white/10 backdrop-blur">
              <div className="flex items-center space-x-4 sm:mb-[30px] mb-[20px]">
                <div className="w-16 h-16 nimadirr rounded-full flex items-center justify-center shrink-0 shadow-lg">
                  <svg
                    className="w-12 h-12 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9 12l2 2l4-4" />
                  </svg>
                </div>
                <p className="text-base text-white">
                  Bularning hammasiga yechimni{" "}
                  <strong className="smooth-green-text">
                    "MUKAMMAL OTA-ONA"
                  </strong>{" "}
                  kursida topasiz.
                </p>
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">
                O'zini qaytakashf qilmoqchi bo'lgan ota-onalar uchun!
              </h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Asablaringiz charchaganmi?</li>
                <li>
                  • Hayot tashvishlari bilan farzand tarbiyasi va ta'limiga
                  ulgurmayapsizmi?
                </li>
                <li>• Shaxsiy rivojlanishda muammolaringiz bormi?</li>
              </ul>
            </div>
            <div className="dark-card p-8 rounded-2xl hover:scale-105 transition bg-white/5 border border-white/10 backdrop-blur">
              <div className="flex items-center space-x-4 sm:mb-[30px] mb-[20px]">
                <div className="w-16 h-16 nimadirr rounded-full flex items-center justify-center shrink-0 shadow-lg">
                  <svg
                    className="w-12 h-12 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9 12l2 2l4-4" />
                  </svg>
                </div>
                <p className="text-base text-white">
                  Bularning hammasiga yechimni{" "}
                  <strong className="smooth-green-text">
                    "MUKAMMAL OTA-ONA"
                  </strong>{" "}
                  kursida topasiz.
                </p>
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">
                Farzandini MUKAMMAL tarbiyalamoqchi bo'lganlar uchun!
              </h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  • Farzandingizdagi zamonaviy muammolarni yecha olmayapsizmi?
                </li>
                <li>
                  • Farzandingiz bilan to'liq hissiy, jismoniy, aqliy va ruhiy
                  aloqa o'rnata olmayapsizmi?
                </li>
                <li>
                  • Farzandingizga zamonaviy dunyo va kasblar haqida yo'nalish
                  bera olmayapsizmi?
                </li>
              </ul>
            </div>
            <div className="dark-card p-8 rounded-2xl hover:scale-105 transition bg-white/5 border border-white/10 backdrop-blur sm:mb-0   mb-10">
              <div className="flex items-center space-x-4 sm:mb-[30px] mb-[20px]">
                <div className="w-16 h-16 nimadirr rounded-full flex items-center justify-center shrink-0 shadow-lg">
                  <svg
                    className="w-12 h-12 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9 12l2 2l4-4" />
                  </svg>
                </div>
                <p className="text-base text-white">
                  Bularning hammasiga yechimni{" "}
                  <strong className="smooth-green-text">
                    "MUKAMMAL OTA-ONA"
                  </strong>{" "}
                  kursida topasiz.
                </p>
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">
                50-70 qarilik yoshlarida farzandlar muvaffaqqiyatida yana
                yosharib yurmoqchi bo'lganlar uchun
              </h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  • Farzandingizga uning qiziqishlari aosisda 20-30 yillik reja
                  tuzib bera olmayapsizmi??
                </li>
                <li>
                  • Sizni nega 100 yildan keyin chevaralaringiz eslash kerak
                  degan savolga javob topa olmayapasizmi?
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-900 sm:pt-10 pt-0 sm:pb-10 pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 lg:gap-12 gap-5 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                <span className="text-white lg:block hidden">JAVOHIR HAKIMOV</span>
                <span className="smooth-green-text lg:block hidden">KIM?</span>
              </h2>
              <div className="space-y-6">
                <div className="bg-gray-800 p-6 rounded-xl dark-card">
                  <h3 className="text-xl font-bold mb-2 text-white">
                    «Katta yo'ldagi Kichik ustoz»
                  </h3>
                  <p className="text-gray-300">
                    — Ta'lim sohasida 10 yillik tajribaga ega ustoz
                  </p>
                </div>
                <div className="bg-gray-800 p-6 rounded-xl dark-card">
                  <h3 className="text-xl font-bold mb-2 text-white">
                    «Barcha maktab o'quvchilarini shaxsiy rivojlantirishni niyat
                    qilgan MENTOR»
                  </h3>
                  <p className="text-gray-300">
                    — Oliy maqsadi: barcha maktab o'quvchilarini shaxsiy
                    rivojlantirish bo'lgan mentor
                  </p>
                </div>
                <div className="bg-gray-800 p-6 rounded-xl dark-card">
                  <h3 className="text-xl font-bold mb-2 text-white">
                    «TARBIYA VA TA'LIM UCHBURCHAGI» nomli xalqaro tarbiyaviy
                    dastur
                  </h3>
                  <p className="text-gray-300">
                    — Dunyo tan oladigan xaqaro tarbiyaviy dastur yaratishni
                    maqsad qilgan OTA
                  </p>
                </div>
              </div>
            </div>
            {/* Video Testimonial */}
            <div className="flex justify-center lg:justify-end">
              <div className="flex-row relative max-w-md">
                <h2 className="text-4xl font-bold mb-6">
                <span className="text-white lg:hidden block">JAVOHIR HAKIMOV</span>
                <span className="smooth-green-text lg:hidden block">KIM?</span>
              </h2>
                <div className="bg-gray-800 rounded-2xl p-6 shadow-2xl">
                  
                  <div className="relative bg-black rounded-xl overflow-hidden mb-4">
                    
                    {/* Video placeholder with play button */}
                    
                    {!videoOpen ? (
                      <div
                        className="aspect-video bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center relative group cursor-pointer"
                        onClick={() => setVideoOpen(true)}
                      >
                        <img
                          src="/assets/avatar.jpg"
                          alt="Video Testimonial"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 group-hover:bg-opacity-60 transition-all duration-300">
                          <div className="w-12 h-12 smooth-green-bg rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                            <svg
                              className="w-8 h-8 text-white ml-1"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                          2:34
                        </div>
                      </div>

                    ) : (
                      <div className="aspect-video bg-gray-900 flex items-center justify-center">
                        <video controls width="100%">
                          <source
                            src="http://javohirhakimov.uz/assets/video.mp4"
                            type="video/mp4"
                          />
                          Your browser does not support the video tag.
                        </video>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Students Section */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="dark-card p-10 rounded-3xl mt-10 sm:mt-0">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold mb-4">
              <span className="smooth-green-text">SHOGIRDLARIM</span>
            </h2>
            <p className="text-xl text-gray-300">
              O'zini boshqattam kashf qilgan va nomini tarixda qoldirishni
              maqsad qilgan shogirdlarim
            </p>
          </div>
          {/* Qidiruv inputi */}
          <div className="flex justify-center mb-10">
            <input
              type="text"
              className="w-full max-w-md px-4 py-2 rounded-full border border-gray-600 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
              placeholder="Shogirdlarni qidiring..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentStudent(0); // Qidiruvda karusel boshidan boshlansin
              }}
            />
          </div>
          <div className="relative">
            {/* Students Carousel */}
            <div
              className="students-carousel relative overflow-hidden min-h-[400px] sm:min-h-[300px] md:min-h-[300px]"
              ref={carouselRef}
            >
              <div
                className="students-track flex transition-transform duration-700 ease-out"
                ref={studentsTrackRef}
                style={{
                  width: "100%",
                  transform: `translateX(-${currentStudent * 100}%)`,
                }}
              >
                {filteredDisciples.length === 0 ? (
                  <div className="w-full flex justify-center items-center py-12">
                    <div className="text-gray-400 text-lg">
                      Hech qanday shogird topilmadi.
                    </div>
                  </div>
                ) : (
                  filteredDisciples.map((student, idx) => {
                    const isLast = idx === filteredDisciples.length - 1;
                    return (
                      <div
                        key={idx}
                        className={`min-w-full flex-shrink-0 flex justify-center items-center py-12`}
                      >
                        <div
                          className="student-content text-center max-w-full sm:max-w-xs w-full sm:w-[350px] rounded-2xl cursor-pointer transition"
                          onClick={() =>
                            navigate(`/profile/${student._id || student.id}`)
                          }
                        >
                          <div className="student-image mb-6 sm:mb-8">
                            <img
                              src={student.img || "/assets/student-1.png"}
                              alt={student.fullName || student.name}
                              className="w-24 h-24 sm:w-32 sm:h-32 rounded-full mx-auto object-cover border-4 border-white shadow-lg"
                            />
                          </div>
                          <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
                            {student.fullName || student.name}
                          </h3>
                          <p className="smooth-green-text font-semibold mb-3 sm:mb-4">
                            {student.title || ""}
                          </p>
                          <div className="bg-gray-700 p-4 sm:p-6 rounded-xl">
                            <p className="text-gray-300 italic text-base sm:text-lg leading-relaxed">
                              {student.about || student.text || ""}
                            </p>
                          </div>
                          <div className="mt-6 flex justify-center">
                            <button
                              className="bak text-white px-5 py-2 rounded-full font-semibold text-base transition-all duration-300 flex items-center space-x-2 shadow-lg mb-5 group"
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(
                                  `/profile/${student._id || student.id}`,
                                );
                              }}
                            >
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M15 12H9m6 0l-3-3m3 3l-3 3"
                                />
                              </svg>
                              <span className="text-white font-bold ">
                                Profilni ko‘rish
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
            {/* Navigation Dots */}
            <div className="flex justify-center mt-8 space-x-2">
              {filteredDisciples.map((_, idx) => (
                <button
                  key={idx}
                  className={`student-dot w-3 h-3 rounded-full transition-all duration-300 ${idx === currentStudent ? "smooth-green-bg" : "bg-gray-500"}`}
                  onClick={() => handleDotClick(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 sm:pt-10 pt-0 sm:mt-8 mt-5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="dark-card p-10 rounded-3xl">
            <h2 className="text-4xl font-bold text-white mb-8 text-center">
              HAYOTINGIZNI O'ZGARTIRISHGA TAYYORMISIZ?
            </h2>
            <p className="text-xl text-green-100 mb-8 text-center">
              Hoziroq ko'plab shaxsiy rivojlanayotgan va bolalarini MUKAMMAL
              tarbiyalayotgan ota-onalarga qo'shiling.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="border-2 border-green-400 text-green-400 px-8 py-4 rounded-full font-bold hover:bg-green-400 hover:text-white transition smooth-glow">
                <a href="https://t.me/Javohir_CEO">KURSGA QO'SHILISH</a>
              </button>
              <a
                href="tel:+998555002220"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-green-600 transition"
              >
                +998 88 081 81 88
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="students-section-bg dark-card bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div>
                  <div className="font-bold">Javohir Hakimov</div>
                </div>
              </div>
              <p className="text-gray-400">
                Ota - onalarga farzandlarini mukammal tarbiyalashga yordam
                berish markazi.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Bog'lanish</h3>
              <div className="space-y-2 text-gray-400">
                <p>+998 (88) 081 81 88</p>
                <p>javohir.uh@gmail.com</p>
                <p>Buxoro, O'zbekiston</p>
              </div>
            </div>
            <div>
              <h3 className="font-bold mb-4 sm:translate-x-[120px] translate-x-0">
                Ijtimoiy tarmoqlar
              </h3>
              <div className="flex space-x-4  md:justify-center justify-start ">
                <a href="https://t.me/JavohirHakimov_uz" className="transition" aria-label="Telegram">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="#229ED9"
                    className="bi bi-telegram"
                    viewBox="0 0 16 16"
                  >
                    <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.287 5.906q-1.168.486-4.666 2.01-.567.225-.595.442c-.03.243.275.339.69.47l.175.055c.408.133.958.288 1.243.294q.39.01.868-.32 3.269-2.206 3.374-2.23c.05-.012.12-.026.166.016s.042.12.037.141c-.03.129-1.227 1.241-1.846 1.817-.193.18-.33.307-.358.336a8 8 0 0 1-.188.186c-.38.366-.664.64.015 1.088.327.216.589.393.85.571.284.194.568.387.936.629q.14.092.27.187c.331.236.63.448.997.414.214-.02.435-.22.547-.82.265-1.417.786-4.486.906-5.751a1.4 1.4 0 0 0-.013-.315.34.34 0 0 0-.114-.217.53.53 0 0 0-.31-.093c-.3.005-.763.166-2.984 1.09" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/javohirhakimov.uz/"
                  className="transition"
                  aria-label="Instagram"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="#E4405F"
                    className="bi bi-instagram"
                    viewBox="0 0 16 16"
                  >
                    <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025. Barcha huquqlar himoyalangan.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
