import { Building, User, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-4 text-primary">카파인드</h3>
            <p className="text-sm text-muted-foreground mb-4">
              서울에서 공부하기 좋은 카페를 찾는 가장 쉬운 방법
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3">사업자 정보</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 flex-shrink-0" />
                <span>사업자명: 카파인드</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 flex-shrink-0" />
                <span>개인정보책임자: 심지언</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>주소: 서울시 성북구 정릉로 77 국민대학교 경영관</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          © 2025 카파인드. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
