import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Coffee, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useMutation } from "@tanstack/react-query";

export default function SubmitCafeForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    cafeName: "",
    cafeLocation: "",
    submitterName: "",
    phoneNumber: "",
  });

  const submitMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const res = await apiRequest('POST', '/api/submit-cafe', data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/cafe-submissions'] });
      toast({
        title: "제보 완료!",
        description: "소중한 정보 감사합니다. 검토 후 등록하겠습니다.",
      });
      setFormData({
        cafeName: "",
        cafeLocation: "",
        submitterName: "",
        phoneNumber: "",
      });
    },
    onError: () => {
      toast({
        title: "제보 실패",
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
      <div className="flex items-center gap-2 mb-6">
        <Coffee className="w-6 h-6 text-primary" />
        <h2 className="text-2xl md:text-3xl font-semibold">카공 카페 제보</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="cafeName">카페 이름 *</Label>
          <Input
            id="cafeName"
            required
            value={formData.cafeName}
            onChange={(e) => setFormData({ ...formData, cafeName: e.target.value })}
            placeholder="예: 카공족 성수점"
            data-testid="input-cafe-name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="cafeLocation">카페 위치 *</Label>
          <Input
            id="cafeLocation"
            required
            value={formData.cafeLocation}
            onChange={(e) => setFormData({ ...formData, cafeLocation: e.target.value })}
            placeholder="예: 서울시 성동구 성수동 123-45"
            data-testid="input-cafe-location"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="submitterName">제보자 이름 *</Label>
          <Input
            id="submitterName"
            required
            value={formData.submitterName}
            onChange={(e) => setFormData({ ...formData, submitterName: e.target.value })}
            placeholder="이름을 입력하세요"
            data-testid="input-submitter-name"
          />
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

        <Button 
          type="submit" 
          className="w-full" 
          size="lg"
          disabled={submitMutation.isPending}
          data-testid="button-submit-cafe"
        >
          <Send className="w-4 h-4 mr-2" />
          {submitMutation.isPending ? "제출 중..." : "제보하기"}
        </Button>
      </form>
    </Card>
  );
}
