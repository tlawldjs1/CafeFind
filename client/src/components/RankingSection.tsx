import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trophy, TrendingUp, MapPin, Star } from "lucide-react";

interface RankedCafe {
  rank: number;
  name: string;
  district: string;
  rating: number;
  reviewCount: number;
}

export default function RankingSection() {
  const [showRanking, setShowRanking] = useState(false);

  const rankings: RankedCafe[] = [
    { rank: 1, name: "카공족 강남점", district: "강남구", rating: 4.8, reviewCount: 342 },
    { rank: 2, name: "스터디카페 성수", district: "성동구", rating: 4.7, reviewCount: 289 },
    { rank: 3, name: "조용한 카페", district: "성북구", rating: 4.6, reviewCount: 234 },
    { rank: 4, name: "북카페 혜화", district: "종로구", rating: 4.6, reviewCount: 198 },
    { rank: 5, name: "커피&스터디", district: "마포구", rating: 4.5, reviewCount: 176 },
  ];

  const getRankBadgeColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-400 to-yellow-600 text-white";
      case 2:
        return "bg-gradient-to-r from-gray-300 to-gray-500 text-white";
      case 3:
        return "bg-gradient-to-r from-orange-400 to-orange-600 text-white";
      default:
        return "bg-muted";
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <Card className="overflow-hidden">
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-4">
            <Trophy className="w-8 h-8 text-primary" />
            <h2 className="text-2xl md:text-3xl font-semibold">카공 카페 랭킹</h2>
          </div>
          <p className="text-muted-foreground mb-6">
            사용자들이 가장 많이 찾는 카공 카페를 확인하세요
          </p>
          
          {!showRanking && (
            <Button 
              onClick={() => setShowRanking(true)}
              size="lg"
              data-testid="button-show-ranking"
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              실시간 순위 보기
            </Button>
          )}
        </div>

        {showRanking && (
          <div className="p-6 md:p-8 space-y-4" data-testid="ranking-list">
            {rankings.map((cafe) => (
              <Card 
                key={cafe.rank}
                className="hover:shadow-md transition-all cursor-pointer hover-elevate"
                data-testid={`rank-item-${cafe.rank}`}
              >
                <CardContent className="p-4 flex items-center gap-4">
                  <Badge 
                    className={`${getRankBadgeColor(cafe.rank)} w-12 h-12 flex items-center justify-center text-xl font-bold flex-shrink-0 rounded-full`}
                  >
                    {cafe.rank}
                  </Badge>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg mb-1 truncate">
                      {cafe.name}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground flex-wrap">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {cafe.district}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-primary text-primary" />
                        {cafe.rating.toFixed(1)} ({cafe.reviewCount})
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
