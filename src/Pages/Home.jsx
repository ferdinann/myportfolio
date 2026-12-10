import { memo } from "react";
import { ArrowRight, FileText } from "lucide-react";

const Home = () => {
  return (
    <section
      id="Home"
      className="relative z-10 pt-24 pb-16 sm:pt-28 sm:pb-24 border-b border-[#D8CFC2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column - Editorial Typography */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <p className="text-xs sm:text-sm uppercase tracking-widest font-medium text-[#7D5A3C]">
              Data Analysis · Machine Learning · BI
            </p>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#1F1B18] leading-[1.05] text-balance">
              Machine Learning{" "}
              <span className="italic font-normal text-[#7D5A3C]">
                &amp; Data Analyst
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#5A5047] max-w-xl leading-relaxed">
              Mengolah data menjadi insight yang terukur, dashboard analitik
              interaktif, serta model machine learning yang aplikatif untuk
              pengambilan keputusan berbasis data.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#Portofolio"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#231F1C] hover:bg-[#3A332D] text-[#FBF9F5] text-sm font-medium transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D5A3C]"
              >
                <span>Explore Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/assets/aistudio/FerdinantaGinting_CV_0396493e.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#FBF9F5] border border-[#D8CFC2] hover:border-[#7D5A3C] text-[#1F1B18] text-sm font-medium transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D5A3C]"
              >
                <FileText className="w-4 h-4 text-[#7D5A3C]" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Right Column - Coding GIF Visual */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#FBF9F5] border border-[#D8CFC2] p-6 sm:p-8 flex items-center justify-center aspect-square max-w-md mx-auto">
              <img
                src="/Coding.gif"
                alt="Animasi pengembangan perangkat lunak dan analisis data"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(Home);