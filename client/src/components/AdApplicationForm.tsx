import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Megaphone, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useMutation } from "@tanstack/react-query";

const AD_TYPES = [
  { value: "banner", label: "배너광고" },
  { value: "notification", label: "알림광고" },
  { value: "search", label: "검색광고" },
  { value: "sponsored", label: "스폰서 게시물" },
];

export default function AdApplicationForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    companyName: "",
    representativeName: "",
    phoneNumber: "",
    email: "",
    adType: "",
  });

  const submitMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const res = await apiRequest('POST', '/api/submit-ad', data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/ad-applications'] });
      toast({
        title: "신청 완료!",
        description: "광고 신청이 성공적으로 접수되었습니다.",
      });
      setFormData({
        companyName: "",
        representativeName: "",
        phoneNumber: "",
        email: "",
        adType: "",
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
        <Megaphone className="w-6 h-6 text-primary" />
        <h2 className="text-2xl md:text-3xl font-semibold">광고 신청</h2>
      </div>
      
      <p className="text-muted-foreground mb-6">
        카파인드의 광고주가 되어 타겟 고객에게 효과적으로 다가가세요. 다양한 광고 형태를 제공합니다.
      </p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="ad-companyName">기업명 *</Label>
          <Input
            id="ad-companyName"
            required
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
            placeholder="회사 이름을 입력하세요"
            data-testid="input-ad-company-name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="ad-representativeName">대표자명 *</Label>
          <Input
            id="ad-representativeName"
            required
            value={formData.representativeName}
            onChange={(e) => setFormData({ ...formData, representativeName: e.target.value })}
            placeholder="대표자 이름을 입력하세요"
            data-testid="input-ad-representative-name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="ad-phoneNumber">전화번호 *</Label>
          <Input
            id="ad-phoneNumber"
            type="tel"
            required
            value={formData.phoneNumber}
            onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
            placeholder="010-1234-5678"
            data-testid="input-ad-phone"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="ad-email">이메일 *</Label>
          <Input
            id="ad-email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="example@email.com"
            data-testid="input-ad-email"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="adType">희망 광고 형태 *</Label>
          <Select 
            value={formData.adType} 
            onValueChange={(value) => setFormData({ ...formData, adType: value })}
            required
          >
            <SelectTrigger id="adType" data-testid="select-ad-type">
              <SelectValue placeholder="광고 형태를 선택하세요" />
            </SelectTrigger>
            <SelectContent>
              {AD_TYPES.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button 
          type="submit" 
          className="w-full" 
          size="lg"
          disabled={submitMutation.isPending}
          data-testid="button-submit-ad"
        >
          <Send className="w-4 h-4 mr-2" />
          {submitMutation.isPending ? "제출 중..." : "신청하기"}
        </Button>
      </form>
    </Card>
  );
}
