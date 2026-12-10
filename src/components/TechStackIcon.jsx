import PropTypes from "prop-types";

const TechStackIcon = ({ TechStackIcon: IconSrc, Language }) => {
  return (
    <div className="group p-5 rounded-2xl bg-[#FBF9F5] border border-[#D8CFC2] hover:border-[#7D5A3C] transition-colors duration-150 flex flex-col items-center justify-center gap-3">
      <div className="w-16 h-16 rounded-xl bg-[#EAE3D7]/60 flex items-center justify-center p-2.5">
        <img
          src={IconSrc}
          alt={`${Language} icon`}
          className="h-11 w-11 sm:h-12 sm:w-12 object-contain transition-transform duration-200 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <span className="text-[#3B332C] font-medium text-xs sm:text-sm tracking-wide group-hover:text-[#1F1B18] transition-colors duration-150 text-center">
        {Language}
      </span>
    </div>
  );
};

TechStackIcon.propTypes = {
  TechStackIcon: PropTypes.string.isRequired,
  Language: PropTypes.string.isRequired,
};

export default TechStackIcon;