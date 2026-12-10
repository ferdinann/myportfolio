import { memo, useMemo } from "react";
import PropTypes from "prop-types";
import {
  Code,
  Award,
  Users,
  ArrowUpRight,
  GraduationCap,
} from "lucide-react";

const StatCard = memo(
  ({ icon: Icon, value, label, description, meta, href, targetTab }) => {
    const handleClick = () => {
      if (typeof targetTab === "number") {
        window.dispatchEvent(
          new CustomEvent("portfolio-tab", { detail: targetTab })
        );
      }
    };

    return (
      <a
        href={href}
        onClick={handleClick}
        className="group flex flex-col justify-between gap-4 rounded-2xl bg-[#FBF9F5] border border-[#D8CFC2] hover:border-[#7D5A3C] p-5 sm:p-6 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D5A3C]"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#EAE3D7] border border-[#D8CFC2] flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4 text-[#7D5A3C]" />
            </div>
            <p className="text-sm font-medium text-[#3B332C] truncate">
              {label}
            </p>
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#8C7F73] group-hover:text-[#1F1B18] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150 shrink-0" />
        </div>

        <div className="flex items-baseline justify-between gap-4">
          <span className="font-serif text-4xl font-semibold tracking-tight text-[#1F1B18] tabular-nums">
            {value}
          </span>
          {meta && (
            <span className="text-xs text-[#7D5A3C] font-medium whitespace-nowrap">
              {meta}
            </span>
          )}
        </div>

        <p className="text-xs sm:text-sm text-[#685E54] leading-relaxed border-t border-[#EAE3D7] pt-3">
          {description}
        </p>
      </a>
    );
  }
);
StatCard.displayName = "StatCard";
StatCard.propTypes = {
  icon: PropTypes.elementType.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  label: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  meta: PropTypes.string,
  href: PropTypes.string.isRequired,
  targetTab: PropTypes.number,
};

const AboutPage = () => {
  const statsData = useMemo(
    () => [
      {
        icon: Users,
        value: "04",
        label: "Experience",
        meta: "Volunteer · MSIB · Org",
        description:
          "Kontribusi melalui program volunteer, MSIB Bangkit Academy, dan organisasi pemuda.",
        href: "#Experience",
      },
      {
        icon: Code,
        value: "12",
        label: "Projects",
        meta: "ML · BI · Apps",
        description:
          "Eksplorasi analisis data, dashboard interaktif, serta pemodelan machine learning.",
        href: "#Portofolio",
        targetTab: 0,
      },
      {
        icon: Award,
        value: "21",
        label: "Certificates",
        meta: "Kampus Merdeka · Coursera",
        description:
          "Sertifikasi kompetensi bidang Data Science, TensorFlow, Cloud, dan Python.",
        href: "#Portofolio",
        targetTab: 1,
      },
    ],
    []
  );

  return (
    <section
      id="About"
      className="relative z-10 py-16 sm:py-24 border-b border-[#D8CFC2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-10 border-b border-[#D8CFC2]">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#7D5A3C] mb-2">
              01 · Profile &amp; Education
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#1F1B18]">
              About <span className="italic font-normal">Me</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#685E54] max-w-md">
            Latar belakang akademik, fokus riset skripsi, dan ringkasan rekam
            jejak pembelajaran.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Single Personal Portrait */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#EAE3D7] border border-[#D8CFC2] p-3.5 sm:p-4">
              <div className="aspect-[4/4] w-full overflow-hidden rounded-xl bg-[#DFD7CB]">
                <img
                  src="/Photo1.jpeg"
                  alt="Ferdinanta Ginting"
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
              </div>
              <div className="mt-3 pt-3 border-t border-[#D8CFC2] flex items-center justify-between text-xs text-[#685E54]">
                <span className="font-medium text-[#1F1B18]">
                  Ferdinanta Ginting
                </span>
                <span>Medan, Indonesia</span>
              </div>
            </div>
          </div>

          {/* Bio & Education Column */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm sm:text-base text-[#5A5047] leading-relaxed">
              Lulusan S1 Teknik Informatika yang berfokus pada analisis data,
              visualisasi dashboard (Power BI &amp; Looker Studio), dan
              analisis statistik berbasis Python maupun SQL. Berkomitmen pada
              ketelitian data serta pelaporan yang terstruktur untuk mendukung
              keputusan berbasis data (data-driven decisions).
            </p>

            {/* Education Card from CV */}
            <div className="rounded-2xl bg-[#FBF9F5] border border-[#D8CFC2] p-5 sm:p-6 space-y-3">
              <div className="flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-[#7D5A3C] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm sm:text-base font-semibold text-[#1F1B18]">
                    S1 Teknik Informatika — Universitas Mikroskil
                  </h3>
                  <p className="text-xs text-[#685E54] mt-0.5 tabular-nums">
                    Agustus 2022 – Agustus 2026 · IPK 3.67 / 4.00
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#EAE3D7] space-y-2 text-xs sm:text-sm text-[#5A5047]">
                <p>
                  <span className="font-medium text-[#1F1B18]">Skripsi:</span>{" "}
                  Analisis Sentimen Acara Clash of Champion Ruangguru Pada
                  Komentar YouTube Menggunakan Arsitektur Hibrida LSTM dan GRU
                  Berbasis Web.
                </p>
                <p>
                  <span className="font-medium text-[#1F1B18]">
                    Mata Kuliah Relevan:
                  </span>{" "}
                  Pembelajaran Mesin · Pemodelan &amp; Implementasi Basis Data ·
                  Statistika Komputasi · Rekayasa Data · Visi Komputer
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 mt-12">
          {statsData.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default memo(AboutPage);