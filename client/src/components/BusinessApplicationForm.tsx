import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Building2, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useMutation } from "@tanstack/react-query";

const SEAT_OPTIONS = [
  { value: 30, label: "30석 이하" },
  { value: 50, label: "30-50석" },
  { value: 80, label: "50-80석" },
  { value: 100, label: "80석 이상" },
];

export default function BusinessApplicationForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    companyName: "",
    representativeName: "",
    cafeAddress: "",
    seatCapacity: 50,
    hasOutlet: false,
    phoneNumber: "",
    email: "",
  });

  const submitMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const res = await apiRequest('POST', '/api/submit-business', data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/business-applications'] });
      toast({
        title: "신청 완료!",
        description: "사업자 신청이 성공적으로 접수되었습니다.",
      });
      setFormData({
        companyName: "",
        representativeName: "",
        cafeAddress: "",
        seatCapacity: 50,
        hasOutlet: false,
        phoneNumber: "",
        email: "",
      });
    },
    onError: () => {
      toast({
        title: "신청 실패",
        description: "다시 시도해주세요.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitMutation.mutate(formData);
  };

  return (
    <Card className="max-w-2xl mx-auto p-6 md:p-8">
      <div className="flex items-center gap-2 mb-4">
        <Building2 className="w-6 h-6 text-primary" />
        <h2 className="text-2xl md:text-3xl font-semibold">사업자 신청</h2>
      </div>
      
      <p className="text-muted-foreground mb-6">
        카공족 파트너로 함께하세요! 귀하의 카페를 카파인드에 등록하고 더 많은 고객을 만나보세요.
      </p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="companyName">기업명 *</Label>
          <Input
            id="companyName"
            required
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
            placeholder="카페 이름을 입력하세요"
            data-testid="input-company-name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="representativeName">대표자명 *</Label>
          <Input
            id="representativeName"
            required
            value={formData.representativeName}
            onChange={(e) => setFormData({ ...formData, representativeName: e.target.value })}
            placeholder="대표자 이름을 입력하세요"
            data-testid="input-representative-name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="cafeAddress">카페 주소 *</Label>
          <Input
            id="cafeAddress"
            required
            value={formData.cafeAddress}
            onChange={(e) => setFormData({ ...formData, cafeAddress: e.target.value })}
            placeholder="예: 서울시 성동구 성수동 123-45"
            data-testid="input-cafe-address"
          />
        </div>

        <div className="space-y-2">
          <Label>수용 좌석 수 *</Label>
          <div className="grid grid-cols-2 gap-3">
            {SEAT_OPTIONS.map((option) => (
              <div 
                key={option.value}
                className={`flex items-center space-x-2 p-3 border rounded-md cursor-pointer transition-colors ${
                  formData.seatCapacity === option.value 
                    ? 'border-primary bg-primary/5' 
                    : 'hover:border-muted-foreground'
                }`}
                onClick={() => setFormData({ ...formData, seatCapacity: option.value })}
              >
                <Checkbox
                  checked={formData.seatCapacity === option.value}
                  onCheckedChange={() => setFormData({ ...formData, seatCapacity: option.value })}
                  data-testid={`checkbox-seats-${option.value}`}
                />
                <label className="text-sm cursor-pointer flex-1">
                  {option.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox
            id="hasOutlet"
            checked={formData.hasOutlet}
            onCheckedChange={(checked) => setFormData({ ...formData, hasOutlet: !!checked })}
            data-testid="checkbox-outlet"
          />
          <Label htmlFor="hasOutlet" className="cursor-pointer">
            콘센트 제공 가능
          </Label>
        </div>

        <div className="space-y-2">
          <Label htmlFor="phoneNumber">전화번호 *</Label>
          <Input
            id="phoneNumber"
            type="tel"
            required
            value={formData.phoneNumber}
            onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
            placeholder="010-1234-5678"
            data-testid="input-phone"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">이메일 *</Label>
          <Input
            id="email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="example@email.com"
            data-testid="input-email"
          />
        </div>

        <Button 
          type="submit" 
          className="w-full" 
          size="lg"
          disabled={submitMutation.isPending}
          data-testid="button-submit-business"
        >
          <Send className="w-4 h-4 mr-2" />
          {submitMutation.isPending ? "제출 중..." : "신청하기"}
        </Button>
      </form>
    </Card>
  );
}
