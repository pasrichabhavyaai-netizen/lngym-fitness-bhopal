import { Hero } from '@/components/sections/Hero';
import { Marquee } from '@/components/sections/Marquee';
import { Identity } from '@/components/sections/Identity';
import { ProgramsPreview } from '@/components/sections/ProgramsPreview';
import { WhyLN } from '@/components/sections/WhyLN';
import { Trainers } from '@/components/sections/Trainers';
import { Testimonials } from '@/components/sections/Testimonials';
import { InstagramFeed } from '@/components/sections/InstagramFeed';
import { CTABanner } from '@/components/sections/CTABanner';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Identity />
      <ProgramsPreview />
      <WhyLN />
      <Trainers />
      <Testimonials />
      <InstagramFeed />
      <CTABanner />
    </>
  );
}
