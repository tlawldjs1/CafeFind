import { useState, useRef } from "react";
import { useLocation } from "wouter";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import LocationSelector from "@/components/LocationSelector";
import SearchResults from "@/components/SearchResults";
import RankingSection from "@/components/RankingSection";
import SubmitCafeForm from "@/components/SubmitCafeForm";
import BusinessApplicationForm from "@/components/BusinessApplicationForm";
import AdApplicationForm from "@/components/AdApplicationForm";
import Footer from "@/components/Footer";
import { CafeData } from "@/components/CafeCard";
import { apiRequest } from "@/lib/queryClient";

export default function Home() {
  const [, navigate] = useLocation();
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

  const handleAdminClick = () => {
    navigate('/admin');
  };

  const handleSearch = async (district: string, dong?: string) => {
    setLoading(true);
    setSearchPerformed(true);
    
    try {
      const res = await apiRequest('POST', '/api/search', { district, dong });
      const cafes = await res.json();
      setSearchResults(cafes);
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation onAdminClick={handleAdminClick} />
      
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

        <section id="business" className="py-16">
          <BusinessApplicationForm />
        </section>

        <section id="ads" className="py-16 bg-muted/30">
          <AdApplicationForm />
        </section>
      </main>

      <Footer />
    </div>
  );
}
