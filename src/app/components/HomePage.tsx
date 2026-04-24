import { HeroSection } from './home/HeroSection';
import { IntroSection } from './home/IntroSection';
import { TestimonialsSection } from './home/TestimonialsSection';
import { AboutSection } from './home/AboutSection';
import { AchievementsSection } from './home/AchievementsSection';
import { PlansSection } from './home/PlansSection';
import { TeamSection } from './home/TeamSection';
import { ScheduleSection } from './home/ScheduleSection';
import { StatsSection } from './home/StatsSection';
import { PartnersSection } from './home/PartnersSection';
import { BlogSection, BlogPost } from './home/BlogSection';
import { FAQSection } from './home/FAQSection';
import { NewsletterSection } from './home/NewsletterSection';
import { Footer } from './home/Footer';

interface HomePageProps {
  onLoginClick: () => void;
  onPostClick: (post: BlogPost) => void;
  onNavigate?: (page: string) => void;
}

// Helper to scroll to sections
const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

export function HomePage({ onLoginClick, onPostClick, onNavigate }: HomePageProps) {
  return (
    <main>
      <HeroSection onScheduleClick={() => scrollToSection('schedule')} />
      <IntroSection onNavigateToGallery={() => onNavigate?.('gallery')} />
      <TestimonialsSection />
      <AboutSection />
      <AchievementsSection />
      <PlansSection />
      <TeamSection />
      <ScheduleSection />
      <StatsSection />
      <PartnersSection />
      <BlogSection 
        onPostClick={onPostClick}
        onViewAll={() => onNavigate?.('blog')}
      />
      <FAQSection />
      <NewsletterSection />
      <Footer onNavigate={onNavigate} />
    </main>
  );
}