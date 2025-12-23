// app/components/ElfSightWidget.js
import Script from "next/script";

export default function ElfSightWidget() {
  return (
    <>
      <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
      <div
        className="elfsight-app-62a6938e-c693-4ce3-a87a-ccdd5f37e7fe"
        data-elfsight-app-lazy
      />
    </>
  );
}
