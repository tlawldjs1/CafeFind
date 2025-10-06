import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shield, Search, Coffee, Building2, Megaphone, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import type { SearchLog, CafeSubmission, BusinessApplication, AdApplication } from "@shared/schema";

export default function AdminPage() {
  const { data: searchLogs = [] } = useQuery<SearchLog[]>({
    queryKey: ['/api/admin/search-logs'],
  });

  const { data: cafeSubmissions = [] } = useQuery<CafeSubmission[]>({
    queryKey: ['/api/admin/cafe-submissions'],
  });

  const { data: businessApplications = [] } = useQuery<BusinessApplication[]>({
    queryKey: ['/api/admin/business-applications'],
  });

  const { data: adApplications = [] } = useQuery<AdApplication[]>({
    queryKey: ['/api/admin/ad-applications'],
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold">카파인드 관리자</h1>
            </div>
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                홈으로
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <Tabs defaultValue="search-logs" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="search-logs" data-testid="tab-search-logs">
              <Search className="w-4 h-4 mr-2" />
              검색 로그
            </TabsTrigger>
            <TabsTrigger value="cafe-submissions" data-testid="tab-cafe-submissions">
              <Coffee className="w-4 h-4 mr-2" />
              카페 제보
            </TabsTrigger>
            <TabsTrigger value="business" data-testid="tab-business">
              <Building2 className="w-4 h-4 mr-2" />
              사업자 신청
            </TabsTrigger>
            <TabsTrigger value="ads" data-testid="tab-ads">
              <Megaphone className="w-4 h-4 mr-2" />
              광고 신청
            </TabsTrigger>
          </TabsList>

          <TabsContent value="search-logs">
            <Card>
              <CardHeader>
                <CardTitle>검색 로그 ({searchLogs.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {searchLogs.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">아직 검색 기록이 없습니다.</p>
                  ) : (
                    searchLogs.map((log: any) => (
                      <div key={log.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <div className="font-medium">{log.district}</div>
                          {log.dong && <div className="text-sm text-muted-foreground">{log.dong}</div>}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {new Date(log.createdAt).toLocaleString('ko-KR')}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="cafe-submissions">
            <Card>
              <CardHeader>
                <CardTitle>카페 제보 ({cafeSubmissions.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {cafeSubmissions.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">아직 제보된 카페가 없습니다.</p>
                  ) : (
                    cafeSubmissions.map((submission: any) => (
                      <div key={submission.id} className="p-4 border rounded-lg space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="font-semibold text-lg">{submission.cafeName}</div>
                            <div className="text-sm text-muted-foreground">{submission.cafeLocation}</div>
                          </div>
                          <Badge variant="secondary">
                            {new Date(submission.createdAt).toLocaleDateString('ko-KR')}
                          </Badge>
                        </div>
                        <div className="text-sm">
                          <span className="text-muted-foreground">제보자: </span>
                          {submission.submitterName} ({submission.phoneNumber})
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="business">
            <Card>
              <CardHeader>
                <CardTitle>사업자 신청 ({businessApplications.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {businessApplications.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">아직 사업자 신청이 없습니다.</p>
                  ) : (
                    businessApplications.map((app: any) => (
                      <div key={app.id} className="p-4 border rounded-lg space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="font-semibold text-lg">{app.companyName}</div>
                            <div className="text-sm text-muted-foreground">{app.cafeAddress}</div>
                          </div>
                          <Badge variant="secondary">
                            {new Date(app.createdAt).toLocaleDateString('ko-KR')}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <span className="text-muted-foreground">대표자: </span>
                            {app.representativeName}
                          </div>
                          <div>
                            <span className="text-muted-foreground">연락처: </span>
                            {app.phoneNumber}
                          </div>
                          <div>
                            <span className="text-muted-foreground">좌석 수: </span>
                            {app.seatCapacity}석
                          </div>
                          <div>
                            <span className="text-muted-foreground">콘센트: </span>
                            {app.hasOutlet ? "있음" : "없음"}
                          </div>
                          <div className="col-span-2">
                            <span className="text-muted-foreground">이메일: </span>
                            {app.email}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ads">
            <Card>
              <CardHeader>
                <CardTitle>광고 신청 ({adApplications.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {adApplications.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">아직 광고 신청이 없습니다.</p>
                  ) : (
                    adApplications.map((app: any) => (
                      <div key={app.id} className="p-4 border rounded-lg space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="font-semibold text-lg">{app.companyName}</div>
                            <Badge variant="outline" className="mt-1">
                              {app.adType === 'banner' && '배너광고'}
                              {app.adType === 'notification' && '알림광고'}
                              {app.adType === 'search' && '검색광고'}
                              {app.adType === 'sponsored' && '스폰서 게시물'}
                            </Badge>
                          </div>
                          <Badge variant="secondary">
                            {new Date(app.createdAt).toLocaleDateString('ko-KR')}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <span className="text-muted-foreground">대표자: </span>
                            {app.representativeName}
                          </div>
                          <div>
                            <span className="text-muted-foreground">연락처: </span>
                            {app.phoneNumber}
                          </div>
                          <div className="col-span-2">
                            <span className="text-muted-foreground">이메일: </span>
                            {app.email}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
