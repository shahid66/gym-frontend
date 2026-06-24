import Hero from "@/components/home/Hero";
import FeaturedClasses from "@/components/home/FeaturedClasses";
import LatestForum from "@/components/home/LatestForum";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import MeetTrainers from "@/components/home/MeetTrainers";
import TransformationSection from "@/components/home/TransformationSection";
import Testimonials from "@/components/home/Testimonials";
import Newsletter from "@/components/home/Newsletter";
import InstagramGallery from "@/components/home/InstagramGallery";
import ContactCTA from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedClasses />
      <LatestForum />
      <WhyChooseUs />
      <MeetTrainers />
      <TransformationSection />
      <Testimonials />
      <Newsletter />
      <InstagramGallery />
      <ContactCTA />
    </>
  );
}