"use client";

import Hero from "../components/sections/Hero";
import SelectedWork from "../components/sections/SelectedWork";
import QuoteScroll from "../components/sections/QuoteScroll";
import AboutBento from "../components/sections/AboutBento";
import Experience from "../components/sections/Experience";
import Footer from "../components/sections/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <QuoteScroll />
      <AboutBento />
      <Experience />
      <Footer />
    </>
  );
}
