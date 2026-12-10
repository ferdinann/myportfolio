const AnimatedBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 bg-[#F4F0E8]"
    >
      <div className="absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-[#E6DDD0]/60 blur-3xl" />
      <div className="absolute bottom-0 -left-32 w-[480px] h-[480px] rounded-full bg-[#EAE2D6]/70 blur-3xl" />
    </div>
  );
};

export default AnimatedBackground;
