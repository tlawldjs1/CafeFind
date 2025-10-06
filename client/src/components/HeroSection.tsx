import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Cafe_study_atmosphere_hero_3412e74b.png";

interface HeroSectionProps {
  onSearchClick: () => void;
}

export default function HeroSection({ onSearchClick }: HeroSectionProps) {
  const problems = [
    { icon: "😰", text: "눈치 보이는 카공..." },
    { icon: "🔌", text: "충전기가 없어서 곤란" },
    { icon: "⏰", text: "이용 제한 시간 압박" },
  ];

  return (
    <div className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
          눈치 보지 말고<br />공부하세요
        </h1>
        
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {problems.map((problem, idx) => (
            <div 
              key={idx}
              className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white text-sm md:text-base"
            >
              <span className="mr-2">{problem.icon}</span>
              {problem.text}
            </div>
          ))}
        </div>

        <p className="text-xl md:text-2xl text-white/90 mb-8 font-light">
          서울에서 공부하기 좋은 카페를 찾아드립니다
        </p>
        
        <Button 
          size="lg"
          onClick={onSearchClick}
          className="px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
          data-testid="button-hero-search"
        >
          카공 카페 찾기
        </Button>
      </div>
    </div>
  );
}
