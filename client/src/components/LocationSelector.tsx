import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MapPin, Search } from "lucide-react";

const SEOUL_DISTRICTS = [
  "강남구", "강동구", "강북구", "강서구", "관악구", "광진구", "구로구", "금천구",
  "노원구", "도봉구", "동대문구", "동작구", "마포구", "서대문구", "서초구", "성동구",
  "성북구", "송파구", "양천구", "영등포구", "용산구", "은평구", "종로구", "중구", "중랑구"
];

const SAMPLE_DONGS: Record<string, string[]> = {
  "성동구": ["행당동", "응봉동", "금호동", "옥수동", "성수동", "송정동", "용답동"],
  "강남구": ["역삼동", "개포동", "청담동", "삼성동", "대치동", "신사동", "논현동", "압구정동"],
  "성북구": ["정릉동", "길음동", "종암동", "안암동", "보문동", "돈암동", "삼선동", "성북동"],
};

interface LocationSelectorProps {
  onSearch: (district: string, dong?: string) => void;
}

export default function LocationSelector({ onSearch }: LocationSelectorProps) {
  const [selectedDistrict, setSelectedDistrict] = useState<string>("");
  const [selectedDong, setSelectedDong] = useState<string>("");

  const handleSearch = () => {
    if (selectedDistrict) {
      onSearch(selectedDistrict, selectedDong || undefined);
    }
  };

  const availableDongs = selectedDistrict ? (SAMPLE_DONGS[selectedDistrict] || []) : [];

  return (
    <Card className="max-w-4xl mx-auto p-6 md:p-8 shadow-xl">
      <div className="flex items-center gap-2 mb-6">
        <MapPin className="w-6 h-6 text-primary" />
        <h2 className="text-2xl md:text-3xl font-semibold">카공 카페 찾기</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="space-y-2">
          <Label htmlFor="city">시/도</Label>
          <Select value="서울시" disabled>
            <SelectTrigger id="city" data-testid="select-city">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="서울시">서울시</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="district">구 *</Label>
          <Select 
            value={selectedDistrict} 
            onValueChange={(value) => {
              setSelectedDistrict(value);
              setSelectedDong("");
            }}
          >
            <SelectTrigger id="district" data-testid="select-district">
              <SelectValue placeholder="구를 선택하세요" />
            </SelectTrigger>
            <SelectContent>
              {SEOUL_DISTRICTS.map((district) => (
                <SelectItem key={district} value={district}>
                  {district}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="dong">동 (선택)</Label>
          <Select 
            value={selectedDong} 
            onValueChange={setSelectedDong}
            disabled={!selectedDistrict || availableDongs.length === 0}
          >
            <SelectTrigger id="dong" data-testid="select-dong">
              <SelectValue placeholder="동을 선택하세요" />
            </SelectTrigger>
            <SelectContent>
              {availableDongs.map((dong) => (
                <SelectItem key={dong} value={dong}>
                  {dong}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button 
        onClick={handleSearch}
        disabled={!selectedDistrict}
        className="w-full md:w-auto px-8"
        size="lg"
        data-testid="button-search"
      >
        <Search className="w-4 h-4 mr-2" />
        검색하기
      </Button>
    </Card>
  );
}
