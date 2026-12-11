import {
  BarChart3,
  BrainCircuit,
  Database,
  Laptop,
} from "lucide-react";

const SERVICES = [
  {
    title: "Data Entry & Data Cleaning",
    description:
      "Merapikan data mentah, standardisasi format spreadsheet/database, dan input data terstruktur bebas duplikasi.",
    icon: Database,
  },
  {
    title: "Data Analysis & Dashboard",
    description:
      "Mengubah data operasional menjadi laporan visual interaktif yang mudah dipantau lewat HP maupun desktop.",
    icon: BarChart3,
  },
  {
    title: "Machine Learning & AI",
    description:
      "Pengembangan model prediksi, klasifikasi sentimen, dan segmentasi (clustering) pelanggan sesuai kebutuhan bisnis.",
    icon: BrainCircuit,
  },
  {
    title: "Pembuatan Website & Sistem Web",
    description:
      "Pengembangan website profil usaha, katalog digital, dan aplikasi web modern yang cepat serta responsif.",
    icon: Laptop,
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative z-10 py-16 sm:py-24 border-b border-[#D8CFC2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm uppercase tracking-widest font-medium text-[#7D5A3C] mb-3">
            Freelance &amp; Digital Solutions
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#1F1B18]">
            Layanan Profesional &amp; Solusi Data
          </h2>
          <p className="text-sm sm:text-base text-[#5A5047] max-w-2xl mt-4 leading-relaxed">
            Membantu bisnis, UMKM, dan tim mengolah data mentah menjadi
            keputusan strategis serta membangun sistem digital yang efisien.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {SERVICES.map(({ title, description, icon: Icon }, index) => (
            <article
              key={title}
              className="rounded-2xl bg-[#FBF9F5] border border-[#D8CFC2] p-6 sm:p-8"
            >
              <div className="flex items-start gap-4">
                <span className="w-11 h-11 rounded-xl bg-[#EAE3D7] border border-[#D8CFC2] flex items-center justify-center shrink-0">
                  <Icon
                    className="w-5 h-5 text-[#7D5A3C]"
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="text-xs font-medium tracking-widest text-[#7D5A3C] mb-2">
                    0{index + 1}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1F1B18]">
                    {title}
                  </h3>
                  <p className="text-sm text-[#5A5047] mt-3 leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 sm:mt-10">
          <a
            href="https://nexora-steel-phi.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#231F1C] hover:bg-[#3A332D] text-[#FBF9F5] text-sm font-medium text-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D5A3C]"
          >
            Jelajahi Detail &amp; Harga di Nexora ↗
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
