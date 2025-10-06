import CafeCard, { CafeData } from "./CafeCard";
import { AlertCircle } from "lucide-react";

interface SearchResultsProps {
  cafes: CafeData[];
  loading?: boolean;
  searchPerformed?: boolean;
}

export default function SearchResults({ cafes, loading, searchPerformed }: SearchResultsProps) {
  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-muted rounded-xl h-64 mb-4" />
              <div className="bg-muted rounded h-4 w-3/4 mb-2" />
              <div className="bg-muted rounded h-4 w-1/2" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (searchPerformed && cafes.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">해당 지역의 카공 카페 정보를 준비 중입니다</h3>
          <p className="text-muted-foreground">다른 지역을 검색해보시거나, 카페를 제보해주세요!</p>
        </div>
      </div>
    );
  }

  if (cafes.length === 0) {
    return null;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-2xl md:text-3xl font-semibold mb-2">검색 결과</h2>
      <p className="text-muted-foreground mb-8">총 {cafes.length}개의 카페를 찾았습니다</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cafes.map((cafe, idx) => (
          <CafeCard key={idx} cafe={cafe} />
        ))}
      </div>
    </div>
  );
}
