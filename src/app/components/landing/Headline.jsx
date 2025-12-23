const Headline = () => {
  return (
    <div className="w-full flex justify-center items-center py-12 px-4 bg-white">
      <h1
        className="max-w-4xl text-center text-3xl md:text-5xl lg:text-6xl font-bold leading-tight"
        style={{
          fontFamily: "var(--font-serif)",
          color: "var(--color-text-primary)",
          letterSpacing: "-0.02em",
          lineHeight: "1.2",
        }}
      >
        Elon Musk is closer to becoming the first trillionaire in history as he
        marks a significant milestone
      </h1>
    </div>
  );
};

export default Headline;
