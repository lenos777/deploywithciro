import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const skillList = [
  "Maqsad qo'yish",
  "Vaqtni boshqarish",
  "Muloqot",
  "Mojaroni hal qilish",
  "Hissiy intelekt",
  "Tanqidiy fikrlash",
  "Qadriyat",
  "O'zini hurmat qilish",
  "Mentalitet",
  "Meditatsiya",
  "Sog'lom do'stlashish",
  "Diqqat",
  "Yaxshi odatlar",
  "Raqamli dunyoda",
  "Nutq madaniyati (notiqlik)",
  "Moliyaviy savodxonlik",
  "Tozalik va estetika",
  "Qat’iyat va chidamlilik",
  "Risk menejment",
  "Liderlik",
];

export default function ProfilePage() {
  const { id } = useParams();
  const [disciple, setDisciple] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/disciples/${id}`)
      .then(res => res.json())
      .then(data => {
        setDisciple(data.disciple || null);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-800 via-slate-700 to-slate-600"><span className="text-green-300 text-xl">Yuklanmoqda...</span></div>;
  }
  if (!disciple) {
    return <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-800 via-slate-700 to-slate-600"><span className="text-red-400 text-xl">Shogird topilmadi</span></div>;
  }

  const skills = disciple.skills && disciple.skills.length === 20 ? disciple.skills : Array(20).fill(0);

  // 2 tadan skill qatorlarga bo'lish
  const skillRows = [];
  for (let i = 0; i < 20; i += 2) {
    skillRows.push([
      { name: skillList[i], value: skills[i] },
      { name: skillList[i + 1], value: skills[i + 1] },
    ]);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-800 via-slate-700 to-slate-600 p-8">
      <div className="profile-card rounded-2xl p-8 max-w-md w-full text-white shadow-2xl" style={{background: "rgba(255,255,255,0.08)", backdropFilter: "blur(20px)", border: "1px solid rgba(16,185,129,0.3)"}}>
        {/* Profile Section */}
        <div className="flex items-center mb-8">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center mr-4 overflow-hidden border-2 border-green-500">
            <img src={disciple.img || '/api/placeholder/200/200'} alt={disciple.fullName} className="w-full h-full object-cover" />
          </div>
          <div>
            <h2 className="text-xl font-bold">{disciple.fullName}</h2>
            <p className="text-sm opacity-80">{disciple.about || '-'}</p>
          </div>
        </div>
        {/* Skills Section */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-6 smooth-green-text">Rivojlanish darajasi</h3>
          <div className="space-y-4">
            {skillRows.map((row, idx) => (
              <div key={idx} className="flex gap-3">
                {row.map((skill, i) => (
                  <div key={i} className="skill-item rounded-lg p-3 flex-1" style={{background: "rgba(255,255,255,0.05)", backdropFilter: "blur(10px)", border: "1px solid rgba(16,185,129,0.2)"}}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm">{skill.name}</span>
                      <span className="text-sm font-medium">{skill.value}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div className="progress-bar rounded-full h-2 smooth-progress" style={{width: `${skill.value}%`, transition: "width 0.3s ease"}}></div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        {/* Achievements Section */}
        <div className="mb-2">
          <h3 className="text-lg font-semibold mb-4 smooth-green-text">Yutuqlar</h3>
          <div className="achievement-area rounded-xl p-6 min-h-[100px]" style={{background: "rgba(0,0,0,0.3)", backdropFilter: "blur(10px)", border: "1px solid rgba(16,185,129,0.2)"}}>
            {disciple.yutuq && disciple.yutuq.length ? (
              <ul className="space-y-2 w-full">
                {disciple.yutuq.map((y, i) => (
                  <li key={i} className="flex items-center gap-2 text-green-100 text-base">
                    <span className="inline-block w-2 h-2 smooth-green-bg rounded-full"></span>
                    <span>{y.sana ? `${y.sana}: ` : ''}{y.yutuq}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-green-200 text-center text-lg">Yutuqlar mavjud emas</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 