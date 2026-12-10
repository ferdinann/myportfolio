import { useState, useEffect } from "react";
import ReactDOM from "react-dom";
import PropTypes from "prop-types";
import {
  ExternalLink,
  ArrowUpRight,
  X,
  CheckCircle2,
  Layers,
  FolderGit2,
} from "lucide-react";

const CardProject = ({
  Img,
  Title,
  Description,
  Link: ProjectLink,
  id,
  Tect_stack,
  Fitur = [],
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  const cleanTitle = Title ? Title.trim() : "Untitled Project";
  const techList = Tect_stack
    ? Tect_stack.split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    : [];
  const featuresList = Array.isArray(Fitur) ? Fitur.filter(Boolean) : [];

  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  const openModal = () => {
    if (id) {
      setIsModalOpen(true);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const modalRoot =
    typeof document !== "undefined"
      ? document.getElementById("modal-root") || document.body
      : null;

  const modalContent = isModalOpen ? (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1F1B18]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`project-modal-title-${id}`}
      onClick={closeModal}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FBF9F5] border border-[#D8CFC2] shadow-2xl text-[#1F1B18]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeModal}
          aria-label="Close project details"
          className="absolute top-3 right-3 z-20 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-[#FBF9F5]/95 border border-[#D8CFC2] text-[#1F1B18] hover:bg-[#EAE3D7] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D5A3C]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-full aspect-[16/10] bg-[#EAE3D7] border-b border-[#D8CFC2] p-3 sm:p-5 flex items-center justify-center overflow-hidden">
          {!imgError && Img ? (
            <img
              src={Img}
              alt={cleanTitle}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-contain rounded-lg"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#685E54] bg-[#EAE3D7] rounded-lg">
              <FolderGit2 className="w-10 h-10 text-[#7D5A3C]" />
              <span className="text-sm font-medium text-[#1F1B18] px-4 text-center">
                {cleanTitle}
              </span>
            </div>
          )}
        </div>

        <div className="p-5 sm:p-7 space-y-5">
          <div className="space-y-1.5">
            {techList.length > 0 && (
              <p className="text-xs text-[#7D5A3C] font-medium">
                {techList.join(" · ")}
              </p>
            )}
            <h3
              id={`project-modal-title-${id}`}
              className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#1F1B18]"
            >
              {cleanTitle}
            </h3>
          </div>

          <p className="text-sm sm:text-base text-[#5A5047] leading-relaxed">
            {Description}
          </p>

          {featuresList.length > 0 && (
            <div className="space-y-2.5 pt-3 border-t border-[#EAE3D7]">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#685E54]">
                Key Features
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {featuresList.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[#3B332C]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#7D5A3C] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {techList.length > 0 && (
            <div className="space-y-1.5 pt-3 border-t border-[#EAE3D7]">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#685E54] flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#7D5A3C]" />
                Technologies Used
              </h4>
              <p className="text-sm text-[#5A5047] leading-relaxed">
                {techList.join(" · ")}
              </p>
            </div>
          )}

          <div className="pt-4 border-t border-[#EAE3D7] flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={closeModal}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-[#D8CFC2] text-sm font-medium text-[#5A5047] hover:text-[#1F1B18] hover:bg-[#EAE3D7] transition-colors duration-150 whitespace-nowrap"
            >
              Close
            </button>
            {ProjectLink && (
              <a
                href={ProjectLink}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#231F1C] hover:bg-[#3A332D] text-sm font-medium text-[#FBF9F5] transition-colors duration-150 whitespace-nowrap"
              >
                <span>Open Live Demo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <article className="group h-full flex flex-col rounded-2xl bg-[#FBF9F5] border border-[#D8CFC2] hover:border-[#7D5A3C] overflow-hidden transition-colors duration-150">
      <button
        type="button"
        onClick={openModal}
        className="flex-1 flex flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7D5A3C]"
      >
        <div className="w-full aspect-[16/10] bg-[#EAE3D7] border-b border-[#D8CFC2] p-3 flex items-center justify-center overflow-hidden">
          {!imgError && Img ? (
            <img
              src={Img}
              alt={cleanTitle}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-contain rounded-md transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#685E54] bg-[#EAE3D7] rounded-md">
              <FolderGit2 className="w-8 h-8 text-[#7D5A3C]" />
              <span className="text-xs font-medium text-[#1F1B18] px-3 text-center line-clamp-1">
                {cleanTitle}
              </span>
            </div>
          )}
        </div>

        <div className="p-5 flex-1 flex flex-col gap-2 w-full">
          {techList.length > 0 && (
            <p className="text-xs text-[#7D5A3C] font-medium truncate">
              {techList.slice(0, 3).join(" · ")}
              {techList.length > 3 ? ` · +${techList.length - 3}` : ""}
            </p>
          )}

          <h3 className="font-serif text-xl font-semibold text-[#1F1B18] tracking-tight leading-snug line-clamp-2 group-hover:text-[#7D5A3C] transition-colors duration-150">
            {cleanTitle}
          </h3>

          <p className="text-sm text-[#685E54] leading-relaxed line-clamp-2">
            {Description}
          </p>
        </div>
      </button>

      <div className="px-5 py-3.5 border-t border-[#EAE3D7] flex items-center justify-between gap-3">
        {ProjectLink ? (
          <a
            href={ProjectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-[#5A5047] hover:text-[#1F1B18] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Live Demo</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ) : (
          <span className="text-xs text-[#8C7F73]">Demo Unavailable</span>
        )}

        {id ? (
          <button
            type="button"
            onClick={openModal}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#EAE3D7] hover:bg-[#DFD7CB] text-sm font-medium text-[#1F1B18] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D5A3C]"
          >
            <span>Details</span>
            <ArrowUpRight className="w-4 h-4 text-[#7D5A3C]" />
          </button>
        ) : (
          <span className="text-xs text-[#8C7F73]">Details Unavailable</span>
        )}
      </div>

      {modalRoot && modalContent && ReactDOM.createPortal(modalContent, modalRoot)}
    </article>
  );
};

CardProject.propTypes = {
  Img: PropTypes.string,
  Title: PropTypes.string,
  Description: PropTypes.string,
  Link: PropTypes.string,
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  Tect_stack: PropTypes.string,
  Fitur: PropTypes.arrayOf(PropTypes.string),
};

export default CardProject;
