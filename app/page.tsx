import Image from "next/image";
import Navbar from "./components/navbar";
import Hero from "./components/banner";
import About from "./components/about";
import Categories from "./components/category";
import FeaturedCollection from "./components/collection";
import Gallery from "./components/gallery";
import Testimonials from "./components/testimonial";
import Contact from "./components/contact";
import Footer from "./components/footer";

export default function Home() {
  return (
    <>
    <Navbar/>
    <Hero/>
    <About/>
    <Categories/>
    <FeaturedCollection/>
    <Gallery/>
    <Testimonials/>
    <Contact/>
    <Footer/>
    </>
  );
}
