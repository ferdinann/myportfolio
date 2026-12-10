import { useEffect, useState, useCallback } from "react";
import PropTypes from "prop-types";
import CardProject from "../components/CardProject";
import TechStackIcon from "../components/TechStackIcon";
import Certificate from "../components/Certificate";
import { Code, Award, Boxes, ChevronDown, ChevronUp } from "lucide-react";
import sql from "../assets/sql.png";
import sqlp from "../assets/sqlp.png";
import vsdata from "../assets/vsdata.png";
import pengembangsoftware from "../assets/pengembangsoftware.png";
import logicprg from "../assets/logicprg.png";
import jsbasic from "../assets/jsbasic.png";
import github from "../assets/github.png";
import flutterbasic from "../assets/flutterbasic.png";
import datawpy from "../assets/datawpy.png";
import ccp from "../assets/ccp.png";
import dlprofesional from "../assets/dlprofesional.png";
import genai from "../assets/genai.png";
import maths from "../assets/math.png";
import mlspesial from "../assets/mlspesialis.png";
import pyos from "../assets/pyos.png";
import dsh from "../assets/dsh.png";
import ass from "../assets/as.png";
import analisis from "../assets/analisis.png";
import studypath from "../assets/studypath.png";
import lt from "../assets/lt.png";
import stdsh from "../assets/stdsh.png";
import dse from "../assets/dse.png";
import hw from "../assets/hw.png";
import msib from "../assets/msib.png";
import rha from "../assets/rha.png";
import pds from "../assets/pds.png";
import fgai from "../assets/fgai.png";
import cet from "../assets/cet.png";
import geo from "../assets/geo.png";
import homecheck from "../assets/hc.png";
import firstaid from "../assets/fa.png";
import lapor from "../assets/lapor.png";
import posko from "../assets/posko.png";

const projectsData = [
  {
    id: 1,
    Img: dsh,
    Title: "Retail Transaction Dashboard",
    Description:
      "Retail Transaction Dashboard adalah sebuah dashboard yang menampilkan data transaksi penjualan di sebuah perusahaan retail. Dashboard ini memuat informasi mengenai jumlah transaksi berdasarkan jenis pembayaran dan kategori produk, total penjualan, dan profit yang didapatkan.",
    Link: "https://lookerstudio.google.com/reporting/6c33273b-d64b-4cfa-b8d5-1c9bf05c144f",
    Tect_stack: "Looker Studio",
    Fitur: ["Profit", "Product summary", "Customer summary"],
  },
  {
    id: 2,
    Img: ass,
    Title: "Analisis Sentimen Meta AI",
    Description:
      "Analisis Sentimen Meta AI adalah sebuah project analisis sentimen umum(positif, negatif, netral) untuk melihat seberapa baik Meta Ai di terima di indonesia",
    Link: "https://colab.research.google.com/drive/1rIJ3HXg4mcphpzsP7IbC4Z2azAkh4HAF?usp=sharing",
    Tect_stack: "NLP, Matplotlib, TextBlob, Pandas, Numpy",
    Fitur: ["Sentiment umum", "Data Translate"],
  },
  {
    id: 3,
    Img: analisis,
    Title: "Analisis data penjulan produk",
    Description:
      "Analisis data penjulan produk adalah analisis yang dilakukan dengan tujuan mendapatkan jawaban dari pertanyaan bisnis dengan membuat visualisasi data yang mempermudah dalam mendapatkan kesimpulan.",
    Link: "https://colab.research.google.com/drive/1I_6Ao6Xlr4h6D8UNWkosg9E2T40DPHgA?usp=sharing",
    Tect_stack: "Matplotlib, Pandas, Numpy, Seaborn",
    Fitur: ["Insignt data", "Data visual", "Deskripsi data"],
  },
  {
    id: 4,
    Img: studypath,
    Title: "StudyPath Project",
    Description:
      "StudyPath Project adalah tugas akhir Bangkit Academy yang merupakan program MSIB batch 7 2024 yang dikerjakan secara berkelompok dengan 3 bidang ilmu berbeda yaitu Machine Learning, Cloud Computing dan Mobile Depelopment(Android).",
    Link: "https://github.com/C242-PS142",
    Tect_stack: "TensorFlow, Scikit learn, Kotlin, Flask, Google Cloud Platform",
    Fitur: [
      "Persentasi Big Five Personality",
      "Rekomendasi Konten Pembelajaran",
      "Statistik Kepribadian",
    ],
  },
  {
    id: 5,
    Img: lt,
    Title: "LiteBrain Project Frontend",
    Description:
      "Aplikasi Belajar yang dibangun dengan Flutter yang berisi UI course, profile, messege, notifications, dan quiz. Aplikasi ini juga dilengkapi dengan fitur mode dark dan light.",
    Link: "https://github.com/ferdinann/mobile",
    Tect_stack: "Flutter, Dart",
    Fitur: ["courses", "profile", "messege", "notifications", "quiz"],
  },
  {
    id: 6,
    Img: sqlp,
    Title: "DataBase Project",
    Description:
      "DataBase Project adalah project yang berisi tentang database yang digunakan untuk meyimpan data produk, customer id, transaksi, dan lain sebagainya dan juga disertai dengan beberapa fungsi dan triger.",
    Link: "https://github.com/ferdinann/Database_shop",
    Tect_stack: "SQL",
    Fitur: ["Fungsi Search", "Triger", "Prosedur"],
  },
  {
    id: 7,
    Img: stdsh,
    Title: "Dashboard Proyek analisis data dengan Streamlit",
    Description:
      "Dashboard Proyek analisis data dengan Streamlit adalah sebuah dashboard yang menampilkan data analisis data dengan menggunakan streamlit sebagai frameworknya.",
    Link: "https://latihan-68aw5vksefumj2n7xjxzuk.streamlit.app/",
    Tect_stack: "Python, Streamlit, Pandas, Matplotlib",
    Fitur: ["Bar chart permintaan customer", "Pie chart kelompok pengguna"],
  },
  {
    id: 8,
    Img: geo,
    Title: "GeoHeal",
    Description:
      "Deteksi jenis tanah pasca bencana untuk langkah pemulihan yang lebih cepat.",
    Link: "https://geo-heal.vercel.app/",
    Tect_stack: "Python, TensorFlow, Hugging Face",
    Fitur: [
      "Deteksi jenis tanah",
      "Rekomendasi Pemulihan",
      "Rekomendasi Jenis Tanaman",
    ],
  },
  {
    id: 9,
    Img: homecheck,
    Title: "HomeCheck",
    Description:
      "Deteksi kerusakan bangunan pasca bencana untuk keamanan ditempati.",
    Link: "https://home-check-sigma.vercel.app/",
    Tect_stack: "Python, TensorFlow, Hugging Face",
    Fitur: [
      "Klasifikasi tingkat kerusakan bangunan",
      "Rekomendasi kelayakan hunian",
    ],
  },
  {
    id: 10,
    Img: firstaid,
    Title: "FirstAidLens",
    Description: "Diagnosis luka & saran pertolongan pertama.",
    Link: "https://first-aid-lens.vercel.app/",
    Tect_stack: "Python, TensorFlow, Hugging Face",
    Fitur: [
      "Diagnosis jenis luka via gambar",
      "Panduan pertolongan pertama (first aid)",
    ],
  },
  {
    id: 11,
    Img: lapor,
    Title: "LaporDarurat",
    Description:
      "Pelaporan insiden real-time untuk mempercepat informasi sampai ke tim evakuasi.",
    Link: "https://lapor-darurat.vercel.app/",
    Tect_stack: "Python, TensorFlow, Hugging Face",
    Fitur: [
      "Form pelaporan insiden real-time",
      "Klasifikasi jenis insiden (kebakaran, banjir, gempa)",
    ],
  },
  {
    id: 12,
    Img: posko,
    Title: "PoskoLog",
    Description:
      "Sistem manajemen logistik dan pengumpulan umpan balik (feedback) mengenai kondisi posko bantuan.",
    Link: "https://posko-log.vercel.app/",
    Tect_stack: "Python, TensorFlow, Hugging Face",
    Fitur: [
      "Form input masukan kondisi posko",
      "Analisis kepuasan dan kebutuhan logistik",
    ],
  },
];

const certificatesData = [
  {
    id: 1,
    Img: msib,
    Title: "Studi Independen Bersertifikat Angkatan 7",
    Issuer: "Kampus Merdeka · Dicoding Indonesia",
    Date: "2024",
    CredentialId: "9432628",
    Category: "National Program",
    Description:
      "Program Studi Independen Bersertifikat (MSIB) Angkatan 7 di PT Dicoding Akademi Indonesia pada jalur pembelajaran teknologi.",
  },
  {
    id: 2,
    Img: rha,
    Title: "Red Hat System Administration I (RH124)",
    Issuer: "Red Hat Academy",
    Date: "25 Jul 2024",
    Category: "System Administration",
    Description:
      "Pelatihan administrasi sistem Linux enterprise mencakup manajemen file, user, layanan sistem, dan konfigurasi jaringan dasar.",
  },
  {
    id: 3,
    Img: dse,
    Title: "Data Science Intermediate",
    Issuer: "Coding Studio",
    Date: "19 Jun 2024",
    Category: "Data Science",
    Description:
      "Pengolahan data tingkat menengah, eksplorasi dataset, serta penerapan teknik analisis dan pemodelan data.",
  },
  {
    id: 4,
    Img: sql,
    Title: "Belajar Dasar Structured Query Language (SQL)",
    Issuer: "Dicoding Indonesia",
    Date: "18 Jul 2024",
    CredentialId: "0LZ0RQL43P65",
    Category: "Database",
    Description:
      "Dasar perancangan basis data relasional dan penulisan kueri SQL untuk manipulasi serta pengambilan data.",
  },
  {
    id: 5,
    Img: vsdata,
    Title: "Belajar Dasar Visualisasi Data",
    Issuer: "Dicoding Indonesia",
    Date: "17 Jun 2024",
    CredentialId: "MEPJN2NWJX3V",
    Category: "Data Visualization",
    Description:
      "Prinsip penyajian data secara efektif menggunakan grafik yang informatif dan mudah dipahami.",
  },
  {
    id: 6,
    Img: pengembangsoftware,
    Title: "Memulai Dasar Pemrograman untuk Menjadi Pengembang Software",
    Issuer: "Dicoding Indonesia",
    Date: "10 Sep 2024",
    CredentialId: "1OP8W35K2XQK",
    Category: "Software Engineering",
    Description:
      "Fondasi pengembangan perangkat lunak, alur kerja developer, serta pemahaman kebutuhan dan arsitektur aplikasi.",
  },
  {
    id: 7,
    Img: logicprg,
    Title: "Pengenalan ke Logika Pemrograman (Programming Logic 101)",
    Issuer: "Dicoding Indonesia",
    Date: "10 Sep 2024",
    CredentialId: "81P2NR468XOY",
    Category: "Programming Logic",
    Description:
      "Penguatan logika pemrograman dasar, algoritma, gerbang logika, dan pemecahan masalah terstruktur.",
  },
  {
    id: 8,
    Img: jsbasic,
    Title: "Belajar Dasar Pemrograman JavaScript",
    Issuer: "Dicoding Indonesia",
    Date: "30 Jul 2024",
    CredentialId: "EYX4G13VWZDL",
    Category: "Web Development",
    Description:
      "Fundamental bahasa pemrograman JavaScript meliputi struktur data, fungsi, OOP, asynchronous, dan testing dasar.",
  },
  {
    id: 9,
    Img: github,
    Title: "Belajar Dasar Git dengan GitHub",
    Issuer: "Dicoding Indonesia",
    Date: "11 Sep 2024",
    CredentialId: "N9ZOMK1W0PG5",
    Category: "Version Control",
    Description:
      "Pengelolaan kode sumber menggunakan Git dan kolaborasi tim berbasis repositori GitHub.",
  },
  {
    id: 10,
    Img: flutterbasic,
    Title: "Belajar Membuat Aplikasi Flutter untuk Pemula",
    Issuer: "Dicoding Indonesia",
    Date: "21 Dec 2024",
    CredentialId: "MRZMY97Y0ZYQ",
    Category: "Mobile Development",
    Description:
      "Membangun antarmuka aplikasi lintas platform dengan widget Flutter, navigasi, dan state dasar.",
  },
  {
    id: 11,
    Img: datawpy,
    Title: "Belajar Analisis Data dengan Python",
    Issuer: "Dicoding Indonesia",
    Date: "26 Sep 2024",
    CredentialId: "NVP741KQGPR0",
    Category: "Data Analysis",
    Description:
      "Alur kerja analisis data mulai dari data wrangling, exploratory data analysis, hingga dashboard interaktif.",
  },
  {
    id: 12,
    Img: ccp,
    Title: "Crash Course on Python",
    Issuer: "Google · Coursera",
    Date: "14 Sep 2024",
    CredentialId: "OAOTDZOTARF7",
    Category: "Python Programming",
    Description:
      "Dasar pemrograman Python untuk otomasi, struktur data, dan penyelesaian masalah pemrograman.",
  },
  {
    id: 13,
    Img: pyos,
    Title: "Using Python to Interact with the Operating System",
    Issuer: "Google · Coursera",
    Date: "24 Sep 2024",
    CredentialId: "61RTR32PLXE6",
    Category: "Automation & OS",
    Description:
      "Otomasi tugas sistem operasi, pemrosesan file, regular expressions, dan bash scripting dengan Python.",
  },
  {
    id: 14,
    Img: dlprofesional,
    Title: "DeepLearning.AI TensorFlow Developer",
    Issuer: "DeepLearning.AI · Coursera",
    Date: "12 Nov 2024",
    CredentialId: "4S8P1EMXAFFR",
    Category: "Deep Learning",
    Description:
      "Sertifikasi profesional 4 kursus membangun jaringan saraf, CNN untuk computer vision, NLP, dan time series forecasting dengan TensorFlow.",
  },
  {
    id: 15,
    Img: mlspesial,
    Title: "Machine Learning Specialization",
    Issuer: "Stanford University · DeepLearning.AI",
    Date: "18 Oct 2024",
    CredentialId: "ASD30UVNFEN",
    Category: "Machine Learning",
    Description:
      "Spesialisasi 3 kursus mencakup supervised learning, algoritma pembelajaran lanjutan, unsupervised learning, recommender systems, dan reinforcement learning.",
  },
  {
    id: 16,
    Img: genai,
    Title: "Generative AI for Everyone",
    Issuer: "DeepLearning.AI · Coursera",
    Date: "02 Nov 2024",
    CredentialId: "NADLBUVISO82",
    Category: "Generative AI",
    Description:
      "Pemahaman arsitektur Large Language Models, kapabilitas AI generatif, serta strategi implementasi di dunia nyata.",
  },
  {
    id: 17,
    Img: maths,
    Title: "Linear Algebra for Machine Learning and Data Science",
    Issuer: "DeepLearning.AI · Coursera",
    Date: "04 Oct 2024",
    CredentialId: "KA2IGB46EO87",
    Category: "Mathematics for ML",
    Description:
      "Fondasi aljabar linear meliputi vektor, matriks, transformasi linear, dan eigenvalue untuk pemodelan ML.",
  },
  {
    id: 18,
    Img: hw,
    Title: "HCIA-AI V3.5 Course",
    Issuer: "Huawei Talent Online",
    Date: "28 Jun 2024",
    CredentialId: "EBG20240628002697",
    Category: "Artificial Intelligence",
    Description:
      "Pelatihan kecerdasan buatan Huawei meliputi konsep AI, machine learning, deep learning, dan ekosistem MindSpore.",
  },
  {
    id: 19,
    Img: pds,
    Title: "Belajar Penerapan Data Science",
    Issuer: "Dicoding Indonesia",
    Date: "20 Mar 2026",
    CredentialId: "53XE14W9VZRN",
    Category: "Data Science",
    Description:
      "Implementasi end-to-end proyek Data Science untuk menyelesaikan permasalahan bisnis dan analitik nyata.",
  },
  {
    id: 20,
    Img: fgai,
    Title: "Belajar Fundamental Generative AI",
    Issuer: "Dicoding Indonesia",
    Date: "06 Apr 2026",
    CredentialId: "ERZRLL8GOZYV",
    Category: "Generative AI",
    Description:
      "Konsep fundamental dan teknik pengembangan solusi berbasis model generatif modern.",
  },
  {
    id: 21,
    Img: cet,
    Title: "Course Experience Test (Sertifikat Apresiasi)",
    Issuer: "Dicoding Indonesia",
    Date: "Jan 2026",
    CredentialId: "CET25/Academy/XXV-12/20",
    Category: "Appreciation",
    Description:
      "Sertifikat apresiasi kontribusi sebagai peserta evaluasi pengalaman pembelajaran kelas Dicoding Academy.",
  },
];

const ToggleButton = ({ onClick, isShowingMore }) => (
  <button
    type="button"
    onClick={onClick}
    className="min-h-[44px] px-5 py-2.5 text-[#1F1B18] text-sm font-medium transition-colors duration-150 inline-flex items-center gap-2 bg-[#FBF9F5] hover:bg-[#EAE3D7] rounded-xl border border-[#D8CFC2] hover:border-[#7D5A3C] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D5A3C]"
  >
    <span>{isShowingMore ? "See Less" : "See More"}</span>
    {isShowingMore ? (
      <ChevronUp className="w-4 h-4 text-[#7D5A3C]" />
    ) : (
      <ChevronDown className="w-4 h-4 text-[#7D5A3C]" />
    )}
  </button>
);

ToggleButton.propTypes = {
  onClick: PropTypes.func.isRequired,
  isShowingMore: PropTypes.bool.isRequired,
};

const techStacks = [
  { icon: "tf.svg", language: "TensorFlow" },
  { icon: "py.svg", language: "Python" },
  { icon: "sb.svg", language: "Seaborn" },
  { icon: "mpl.svg", language: "Matplotlib" },
  { icon: "lk.svg", language: "LookerStudio" },
  { icon: "pbi.svg", language: "Power BI" },
  { icon: "sql.svg", language: "MySQL" },
  { icon: "mdb.svg", language: "Mongo DB" },
  { icon: "html.svg", language: "HTML" },
  { icon: "css.svg", language: "CSS" },
  { icon: "javascript.svg", language: "JavaScript" },
  { icon: "reactjs.svg", language: "ReactJS" },
  { icon: "nodejs.svg", language: "Node JS" },
  { icon: "bootstrap.svg", language: "Bootstrap" },
  { icon: "flutter.svg", language: "Flutter" },
  { icon: "st.svg", language: "Streamlit" },
];

const TABS = [
  { id: 0, label: "Projects", icon: Code },
  { id: 1, label: "Certificates", icon: Award },
  { id: 2, label: "Tech Stack", icon: Boxes },
];

export default function FullWidthTabs() {
  const [value, setValue] = useState(0);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showAllCertificates, setShowAllCertificates] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );

  const initialItems = isMobile ? 4 : 6;

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };

    const handleTabEvent = (e) => {
      if (typeof e.detail === "number") {
        setValue(e.detail);
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("portfolio-tab", handleTabEvent);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("portfolio-tab", handleTabEvent);
    };
  }, []);

  const toggleShowMore = useCallback((type) => {
    if (type === "projects") {
      setShowAllProjects((prev) => !prev);
    } else {
      setShowAllCertificates((prev) => !prev);
    }
  }, []);

  const displayedProjects = showAllProjects
    ? projectsData
    : projectsData.slice(0, initialItems);
  const displayedCertificates = showAllCertificates
    ? certificatesData
    : certificatesData.slice(0, initialItems);

  return (
    <section
      id="Portofolio"
      className="relative z-10 py-16 sm:py-24 border-b border-[#D8CFC2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 mb-10 border-b border-[#D8CFC2]">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#7D5A3C] mb-2">
              03 · Selected Works &amp; Credentials
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#1F1B18]">
              Portfolio <span className="italic font-normal">Showcase</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Portfolio sections"
            className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#EAE3D7] border border-[#D8CFC2] w-full md:w-auto"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = value === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setValue(tab.id)}
                  className={`min-h-[42px] px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 flex items-center justify-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D5A3C] ${
                    isActive
                      ? "bg-[#FBF9F5] text-[#1F1B18] shadow-sm"
                      : "text-[#685E54] hover:text-[#1F1B18]"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? "text-[#7D5A3C]" : "text-[#685E54]"
                    }`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 0: Projects */}
        {value === 0 && (
          <div role="tabpanel">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {displayedProjects.map((project) => (
                <div key={project.id} className="h-full">
                  <CardProject
                    Img={project.Img}
                    Title={project.Title}
                    Description={project.Description}
                    Link={project.Link}
                    id={project.id}
                    Tect_stack={project.Tect_stack}
                    Fitur={project.Fitur}
                  />
                </div>
              ))}
            </div>
            {projectsData.length > initialItems && (
              <div className="mt-8 flex justify-start">
                <ToggleButton
                  onClick={() => toggleShowMore("projects")}
                  isShowingMore={showAllProjects}
                />
              </div>
            )}
          </div>
        )}

        {/* Tab 1: Certificates */}
        {value === 1 && (
          <div role="tabpanel">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {displayedCertificates.map((certificate) => (
                <div key={certificate.id} className="h-full">
                  <Certificate
                    ImgSertif={certificate.Img}
                    Title={certificate.Title}
                    Issuer={certificate.Issuer}
                    Date={certificate.Date}
                    CredentialId={certificate.CredentialId}
                    Category={certificate.Category}
                    Description={certificate.Description}
                  />
                </div>
              ))}
            </div>
            {certificatesData.length > initialItems && (
              <div className="mt-8 flex justify-start">
                <ToggleButton
                  onClick={() => toggleShowMore("certificates")}
                  isShowingMore={showAllCertificates}
                />
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Tech Stack */}
        {value === 2 && (
          <div role="tabpanel">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 lg:gap-5">
              {techStacks.map((stack) => (
                <TechStackIcon
                  key={stack.language}
                  TechStackIcon={stack.icon}
                  Language={stack.language}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}