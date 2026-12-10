import { useState, useEffect } from "react";
import ReactDOM from "react-dom";
import {
  HeartHandshake,
  GraduationCap,
  Users,
  Calendar,
  ArrowUpRight,
  CheckCircle2,
  X,
} from "lucide-react";

const EXPERIENCE_DATA = [
  {
    id: 1,
    index: "01",
    role: "Google Skill Arcade Facilitator",
    organization: "Google",
    type: "Volunteer",
    period: "Juli 2026 – Oktober 2026",
    location: "Remote · Indonesia",
    summary:
      "Membimbing peserta menyelesaikan lab teknis serta challenge pembelajaran seputar teknologi Google Cloud dan AI.",
    responsibilities: [
      "Membimbing dan memfasilitasi peserta dalam menyelesaikan lab teknis serta challenge pembelajaran seputar teknologi Google Cloud dan AI.",
      "Memberikan dukungan troubleshooting teknis, memantau tingkat penyelesaian modul, dan mendorong keterlibatan aktif peserta program.",
    ],
    focus: ["Google Cloud", "Artificial Intelligence", "Mentoring", "Troubleshooting"],
  },
  {
    id: 2,
    index: "02",
    role: "Course Experience Tester (CET)",
    organization: "Dicoding Indonesia",
    type: "Volunteer",
    period: "Oktober 2025 – Desember 2025",
    location: "Remote · Indonesia",
    summary:
      "Mengevaluasi dan memvalidasi kualitas modul serta kurikulum Machine Learning agar relevan dengan standar industri.",
    responsibilities: [
      "Mengevaluasi dan memvalidasi kualitas modul serta kurikulum Machine Learning untuk memastikan relevansi materi dengan standar industri bagi ribuan pelajar.",
      "Memberikan umpan balik terstruktur terkait aspek teknis dan pedagogi guna mengidentifikasi hambatan belajar serta meningkatkan kualitas edukasi teknologi.",
    ],
    focus: ["Curriculum QA", "Machine Learning", "Pedagogical Feedback", "Technical Review"],
  },
  {
    id: 3,
    index: "03",
    role: "Machine Learning Cohort (MSIB Angkatan 7)",
    organization: "Bangkit Academy · Kampus Merdeka",
    type: "MSIB",
    period: "2024",
    location: "Remote · Studi Independen",
    summary:
      "Mengikuti program Studi Independen Bersertifikat jalur Machine Learning di PT Dicoding Akademi Indonesia dan membangun proyek capstone StudyPath.",
    responsibilities: [
      "Menyelesaikan program Studi Independen Bersertifikat (MSIB) Angkatan 7 jalur Machine Learning yang mencakup pembelajaran supervised/unsupervised learning, TensorFlow, dan penerapan data science.",
      "Berkolaborasi dalam tim lintas disiplin (Machine Learning, Cloud Computing, dan Mobile Development) untuk mengembangkan proyek akhir StudyPath.",
    ],
    focus: ["MSIB Batch 7", "Machine Learning", "TensorFlow", "Capstone StudyPath"],
  },
  {
    id: 4,
    index: "04",
    role: "Sekretaris Pembinaan Pemuda",
    organization: "Gereja GBKP",
    type: "Organization",
    period: "Oktober 2023 – Oktober 2025",
    location: "Kec. Pancur Batu",
    summary:
      "Membina 180 Pemuda/Pemudi anggota Gereja GBKP serta mengawasi dan menganalisis alur laporan kegiatan organisasi.",
    responsibilities: [
      "Membina 180 Pemuda/Pemudi anggota Gereja GBKP di Kecamatan Pancur Batu.",
      "Membina, mengawasi serta menganalisis alur dan laporan setiap kegiatan/aksi yang dilakukan organisasi terkait.",
    ],
    focus: ["Leadership", "Community Building", "Activity Reporting", "Coordination"],
  },
];

const FILTERS = ["All", "Volunteer", "MSIB", "Organization"];

const getCategoryIcon = (type) => {
  if (type === "MSIB") return GraduationCap;
  if (type === "Organization") return Users;
  return HeartHandshake;
};

const Experience = () => {
  const [filter, setFilter] = useState("All");
  const [selectedExp, setSelectedExp] = useState(null);

  useEffect(() => {
    if (!selectedExp) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedExp(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedExp]);

  const filteredExperiences =
    filter === "All"
      ? EXPERIENCE_DATA
      : EXPERIENCE_DATA.filter((item) => item.type === filter);

  const modalRoot =
    typeof document !== "undefined"
      ? document.getElementById("modal-root") || document.body
      : null;

  const modalContent = selectedExp ? (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1F1B18]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="experience-modal-title"
      onClick={() => setSelectedExp(null)}
    >
      <div
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FBF9F5] border border-[#D8CFC2] shadow-2xl text-[#1F1B18]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-[#EAE3D7]">
          <div className="space-y-1 min-w-0">
            <p className="text-xs text-[#7D5A3C] font-medium">
              {selectedExp.organization} · {selectedExp.type}
            </p>
            <h3
              id="experience-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1B18] leading-snug"
            >
              {selectedExp.role}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setSelectedExp(null)}
            aria-label="Close experience details"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-[#EAE3D7] hover:bg-[#DFD7CB] text-[#1F1B18] transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D5A3C]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#685E54]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#7D5A3C]" />
              <span className="tabular-nums">{selectedExp.period}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{selectedExp.location}</span>
          </div>

          <div className="space-y-3 pt-2 border-t border-[#EAE3D7]">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#685E54]">
              Peran &amp; Kontribusi
            </h4>
            <ul className="space-y-3">
              {selectedExp.responsibilities.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-[#3B332C] leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#7D5A3C] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-1.5 pt-3 border-t border-[#EAE3D7]">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#685E54]">
              Area Fokus
            </h4>
            <p className="text-sm text-[#5A5047]">
              {selectedExp.focus.join(" · ")}
            </p>
          </div>

          <div className="pt-4 border-t border-[#EAE3D7] flex justify-end">
            <button
              type="button"
              onClick={() => setSelectedExp(null)}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-[#231F1C] hover:bg-[#3A332D] text-[#FBF9F5] text-sm font-medium transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <section
      id="Experience"
      className="relative z-10 py-16 sm:py-24 border-b border-[#D8CFC2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 mb-10 border-b border-[#D8CFC2]">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#7D5A3C] mb-2">
              02 · Volunteer, MSIB &amp; Organization
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#1F1B18]">
              Experience{" "}
              <span className="italic font-normal">&amp; Involvement</span>
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter experience by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EAE3D7] border border-[#D8CFC2] self-start md:self-auto"
          >
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                    active
                      ? "bg-[#FBF9F5] text-[#1F1B18] shadow-sm"
                      : "text-[#685E54] hover:text-[#1F1B18]"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2x2 Balanced Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {filteredExperiences.map((exp) => {
            const Icon = getCategoryIcon(exp.type);
            return (
              <article key={exp.id} className="h-full">
                <button
                  type="button"
                  onClick={() => setSelectedExp(exp)}
                  className="group w-full h-full text-left rounded-2xl bg-[#FBF9F5] border border-[#D8CFC2] hover:border-[#7D5A3C] p-5 sm:p-6 transition-colors duration-150 flex flex-col justify-between gap-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D5A3C]"
                >
                  <div className="space-y-4 w-full">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-serif text-lg font-semibold text-[#7D5A3C] tabular-nums">
                        {exp.index}.{" "}
                        <span className="font-sans text-xs font-medium uppercase tracking-wider text-[#685E54] ml-1.5">
                          {exp.type}
                        </span>
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-[#EAE3D7] border border-[#D8CFC2] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#5A5047]" />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-xs text-[#685E54] font-medium">
                        {exp.organization} ·{" "}
                        <span className="tabular-nums">{exp.period}</span>
                      </p>
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1F1B18] leading-snug group-hover:text-[#7D5A3C] transition-colors">
                        {exp.role}
                      </h3>
                    </div>

                    <p className="text-sm text-[#5A5047] leading-relaxed line-clamp-3">
                      {exp.summary}
                    </p>
                  </div>

                  <div className="w-full pt-3.5 border-t border-[#EAE3D7] flex items-center justify-between gap-2 text-xs font-medium text-[#1F1B18]">
                    <span className="text-[#685E54] truncate">
                      {exp.focus.slice(0, 2).join(" · ")}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#7D5A3C] whitespace-nowrap shrink-0">
                      <span>Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {modalRoot && modalContent && ReactDOM.createPortal(modalContent, modalRoot)}
    </section>
  );
};

export default Experience;
