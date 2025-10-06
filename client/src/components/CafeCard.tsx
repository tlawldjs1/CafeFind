import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Plug, Users, Star, MessageSquare, ExternalLink } from "lucide-react";

export interface CafeData {
  name: string;
  address: string;
  hasOutlet: boolean;
  seats: number;
  rating: number;
  reviewCount: number;
  link?: string;
}

interface CafeCardProps {
  cafe: CafeData;
}

export default function CafeCard({ cafe }: CafeCardProps) {
  const handleClick = () => {
    if (cafe.link) {
      window.open(cafe.link, '_blank');
    }
  };

  return (
    <Card 
      className="overflow-hidden hover:shadow-xl transition-all duration-200 cursor-pointer group hover-elevate"
      onClick={handleClick}
      data-testid={`card-cafe-${cafe.name}`}
    >
      <div className="aspect-[4/3] bg-gradient-to-br from-muted to-accent relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
          <MapPin className="w-16 h-16 opacity-20" />
        </div>
        {cafe.link && (
          <div className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
            <ExternalLink className="w-4 h-4" />
          </div>
        )}
      </div>
      
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold mb-2 line-clamp-1" data-testid="text-cafe-name">
          {cafe.name}
        </h3>
        
        <div className="flex items-start gap-1 text-sm text-muted-foreground mb-4">
          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <p className="line-clamp-2" data-testid="text-cafe-address">{cafe.address}</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <Badge variant="secondary" className="flex items-center gap-1">
            <Plug className="w-3 h-3" />
            콘센트 {cafe.hasOutlet ? "있음" : "없음"}
          </Badge>
          <Badge variant="secondary" className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            좌석 {cafe.seats}개
          </Badge>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-primary text-primary" />
            <span className="font-semibold" data-testid="text-rating">{cafe.rating.toFixed(1)}</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MessageSquare className="w-4 h-4" />
            <span data-testid="text-review-count">리뷰 {cafe.reviewCount}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
