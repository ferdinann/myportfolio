import { useState, useEffect } from "react";
import ReactDOM from "react-dom";
import PropTypes from "prop-types";
import { Maximize2, X, Award, ArrowUpRight } from "lucide-react";

const Certificate = ({
  ImgSertif,
  Title = "Certificate of Completion",
  Issuer = "Verified Credential",
  Date: IssuedDate,
  CredentialId,
  Category,
  Description,
}) => {
  const [open, setOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const modalRoot =
    typeof document !== "undefined"
      ? document.getElementById("modal-root") || document.body
      : null;

  const metaLine = [Issuer, IssuedDate].filter(Boolean).join(" · ");

  const modalContent = open ? (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1F1B18]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={Title}
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FBF9F5] border border-[#D8CFC2] shadow-2xl text-[#1F1B18]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 p-4 sm:p-6 border-b border-[#EAE3D7]">
          <div className="space-y-1 min-w-0">
            {(Category || metaLine) && (
              <p className="text-xs text-[#7D5A3C] font-medium truncate">
                {[Category, metaLine].filter(Boolean).join(" · ")}
              </p>
            )}
            <h3 className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#1F1B18] leading-snug">
              {Title}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close certificate preview"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-[#EAE3D7] hover:bg-[#DFD7CB] text-[#1F1B18] transition-colors duration-150 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D5A3C]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-[#EAE3D7] p-3 sm:p-6 flex items-center justify-center">
          {!imgError && ImgSertif ? (
            <img
              src={ImgSertif}
              alt={Title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="max-h-[60vh] w-auto max-w-full object-contain rounded-lg shadow-sm"
            />
          ) : (
            <div className="w-full py-16 flex flex-col items-center justify-center gap-3 text-[#685E54]">
              <Award className="w-10 h-10 text-[#7D5A3C]" />
              <span className="text-sm text-[#1F1B18]">{Title}</span>
            </div>
          )}
        </div>

        <div className="p-4 sm:p-6 border-t border-[#EAE3D7] space-y-4">
          {Description && (
            <p className="text-sm text-[#5A5047] leading-relaxed">
              {Description}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#685E54]">
              {Issuer && (
                <span>
                  Issuer:{" "}
                  <strong className="font-medium text-[#1F1B18]">{Issuer}</strong>
                </span>
              )}
              {IssuedDate && (
                <span>
                  Issued:{" "}
                  <strong className="font-medium text-[#1F1B18] tabular-nums">
                    {IssuedDate}
                  </strong>
                </span>
              )}
              {CredentialId && (
                <span>
                  ID:{" "}
                  <strong className="font-mono font-medium text-[#7D5A3C] tabular-nums">
                    {CredentialId}
                  </strong>
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#231F1C] hover:bg-[#3A332D] text-sm font-medium text-[#FBF9F5] transition-colors duration-150 whitespace-nowrap ml-auto"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <article className="h-full">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group w-full h-full text-left rounded-2xl bg-[#FBF9F5] border border-[#D8CFC2] hover:border-[#7D5A3C] overflow-hidden transition-colors duration-150 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D5A3C]"
      >
        <div className="relative w-full aspect-[4/3] bg-[#EAE3D7] border-b border-[#D8CFC2] p-3 flex items-center justify-center overflow-hidden">
          {!imgError && ImgSertif ? (
            <img
              src={ImgSertif}
              alt={Title}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-contain rounded-md transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#685E54] bg-[#EAE3D7] rounded-md">
              <Award className="w-8 h-8 text-[#7D5A3C]" />
              <span className="text-xs text-[#1F1B18] px-3 text-center line-clamp-1">
                {Title}
              </span>
            </div>
          )}

          <span
            aria-hidden="true"
            className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#FBF9F5]/90 border border-[#D8CFC2] flex items-center justify-center text-[#5A5047] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-150"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </span>
        </div>

        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3 w-full">
          <div className="space-y-1.5">
            {metaLine && (
              <p className="text-xs text-[#7D5A3C] font-medium truncate">
                {metaLine}
              </p>
            )}
            <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#1F1B18] leading-snug line-clamp-2 group-hover:text-[#7D5A3C] transition-colors duration-150">
              {Title}
            </h3>
          </div>

          <div className="pt-2.5 border-t border-[#EAE3D7] flex items-center justify-between text-xs font-medium text-[#1F1B18]">
            <span>View certificate</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#7D5A3C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150" />
          </div>
        </div>
      </button>

      {modalRoot && modalContent && ReactDOM.createPortal(modalContent, modalRoot)}
    </article>
  );
};

Certificate.propTypes = {
  ImgSertif: PropTypes.string,
  Title: PropTypes.string,
  Issuer: PropTypes.string,
  Date: PropTypes.string,
  CredentialId: PropTypes.string,
  Category: PropTypes.string,
  Description: PropTypes.string,
};

export default Certificate;
