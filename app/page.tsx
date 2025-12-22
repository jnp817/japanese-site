import Header from "@/components/toppage/Header";
import MainVisual from "@/components/toppage/MainVisual";
import About from "@/components/toppage/About";
import Slider from "@/components/toppage/Slider";
import Access from "@/components/toppage/Access";
import Footer from "@/components/toppage/Footer";
import ReservationSystem from "@/components/toppage/Calender";

export default function Home() {
  return (
    <>
      <div className="relative flex flex-col gap-20">
        <Header />
        <MainVisual />
        <About />
        <Slider />
        <Access />
        <Footer />
      </div>
    </>
  );
}
