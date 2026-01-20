import Script from "next/script";

export default function Home() {
  return (
    <>
      <div id="root"></div>
      <Script
        src="/assets/index-Dfm7tHgY.js"
        strategy="afterInteractive"
        crossOrigin="anonymous"
      />
    </>
  );
}
