import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#F4F0E8] px-5 text-[#1F1B18]">
      <div className="max-w-xl text-center">
        <p className="font-serif text-8xl font-semibold tracking-tight text-[#7D5A3C]">
          404
        </p>
        <h1 className="mt-4 font-serif text-3xl sm:text-4xl font-semibold tracking-tight">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5A5047]">
          Maaf, halaman yang kamu cari tidak tersedia atau sudah dipindahkan.
        </p>
        <Link
          to="/"
          className="mt-8 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#231F1C] px-6 py-3 text-sm font-medium text-[#FBF9F5] transition-colors hover:bg-[#3A332D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D5A3C] focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
