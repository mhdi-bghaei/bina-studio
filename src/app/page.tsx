import { HeroSection } from "@/components/home/HeroSection";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { SplitEditorialSection } from "@/components/home/SplitEditorialSection";
import { DoctorAndClinicSection } from "@/components/home/DoctorAndClinicSection";
import { TrustAndReviewsBand } from "@/components/home/TrustAndReviewsBand";
import { BookingCtaBanner } from "@/components/home/BookingCtaBanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <SplitEditorialSection />
      <DoctorAndClinicSection />
      <TrustAndReviewsBand />
      <BookingCtaBanner />
    </>
  );
}