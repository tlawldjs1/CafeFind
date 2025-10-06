import { useState, useRef } from "react";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import LocationSelector from "@/components/LocationSelector";
import SearchResults from "@/components/SearchResults";
import RankingSection from "@/components/RankingSection";
import SubmitCafeForm from "@/components/SubmitCafeForm";
import Footer from "@/components/Footer";
import AdminModal from "@/components/AdminModal";
import { CafeData } from "@/components/CafeCard";

export default function Home() {
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [searchResults, setSearchResults] = useState<CafeData[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchPerformed, setSearchPerformed] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const handleHeroSearch = () => {
    const searchSection = document.getElementById('search');
    if (searchSection) {
      searchSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearch = async (district: string, dong?: string) => {
    setLoading(true);
    setSearchPerformed(true);
    
    console.log('Searching for:', district, dong);
    
    setTimeout(() => {
      const mockResults: CafeData[] = [
        {
          name: `카공족 ${district}점`,
          address: `서울시 ${district} ${dong || '대표동'} 123-45`,
          hasOutlet: true,
          seats: 50,
          rating: 4.5,
          reviewCount: 128,
          link: `https://map.naver.com/p/search/${encodeURIComponent('카페 ' + district)}`
        },
        {
          name: `스터디카페 ${district}`,
          address: `서울시 ${district} ${dong || '중심동'} 456-78`,
          hasOutlet: true,
          seats: 80,
          rating: 4.7,
          reviewCount: 256,
          link: `https://map.naver.com/p/search/${encodeURIComponent('스터디카페 ' + district)}`
        },
        {
          name: `조용한 카페 ${dong || district}`,
          address: `서울시 ${district} ${dong || '역삼동'} 789-01`,
          hasOutlet: false,
          seats: 30,
          rating: 4.2,
          reviewCount: 64,
          link: `https://map.naver.com/p/search/${encodeURIComponent('카페 ' + (dong || district))}`
        },
      ];
      
      setSearchResults(mockResults);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation onAdminClick={() => setAdminModalOpen(true)} />
      
      <main className="flex-1">
        <section id="hero">
          <HeroSection onSearchClick={handleHeroSearch} />
        </section>

        <section id="search" className="py-16" ref={searchRef}>
          <LocationSelector onSearch={handleSearch} />
        </section>

        <SearchResults 
          cafes={searchResults} 
          loading={loading}
          searchPerformed={searchPerformed}
        />

        <section id="ranking">
          <RankingSection />
        </section>

        <section id="submit" className="py-16 bg-muted/30">
          <SubmitCafeForm />
        </section>
      </main>

      <Footer />
      
      <AdminModal 
        open={adminModalOpen} 
        onOpenChange={setAdminModalOpen}
      />
    </div>
  );
}
