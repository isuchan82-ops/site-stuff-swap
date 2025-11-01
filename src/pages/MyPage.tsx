import { Header } from "@/components/Header";
import { MaterialCard, Material } from "@/components/MaterialCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings, Heart, Package, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

const MyPage = () => {
  // Mock data
  const user = {
    name: "김건설",
    email: "kim@example.com",
    avatar: "",
    rating: 4.8,
    reviews: 23,
    responseRate: 95,
    totalSales: 47,
  };

  const myListings: Material[] = [
    {
      id: "1",
      title: "H빔 철골 200x200 (10개)",
      price: 1500000,
      type: "sale",
      location: "서울 강남구",
      imageUrl: "https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800&auto=format&fit=crop",
      timeAgo: "2시간 전",
      status: "available",
    },
    {
      id: "4",
      title: "철근 D19 (1톤)",
      price: 2200000,
      type: "sale",
      location: "서울 송파구",
      imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&auto=format&fit=crop",
      timeAgo: "3시간 전",
      status: "available",
    },
  ];

  const likedListings: Material[] = [
    {
      id: "2",
      title: "콘크리트 블록 (200개 이상)",
      price: 800000,
      type: "sale",
      location: "인천 부평구",
      imageUrl: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=800&auto=format&fit=crop",
      timeAgo: "5시간 전",
      status: "available",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-6 lg:grid-cols-4">
          {/* Left Sidebar - Profile */}
          <Card className="lg:col-span-1">
            <CardContent className="p-6">
              <div className="mb-6 flex flex-col items-center text-center">
                <Avatar className="mb-4 h-24 w-24">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback className="bg-primary text-2xl text-primary-foreground">
                    {user.name[0]}
                  </AvatarFallback>
                </Avatar>
                <h2 className="mb-1 text-xl font-bold">{user.name}</h2>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>

              <div className="mb-6 space-y-3 rounded-lg bg-muted p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">평점</span>
                  <span className="font-medium">⭐ {user.rating}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">후기</span>
                  <span className="font-medium">{user.reviews}개</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">응답률</span>
                  <span className="font-medium">{user.responseRate}%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">총 거래</span>
                  <span className="font-medium">{user.totalSales}건</span>
                </div>
              </div>

              <Link to="/settings">
                <Button variant="outline" className="w-full">
                  <Settings className="mr-2 h-4 w-4" />
                  설정
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Right Content - Tabs */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="selling" className="w-full">
              <TabsList className="w-full justify-start">
                <TabsTrigger value="selling" className="flex-1">
                  <Package className="mr-2 h-4 w-4" />
                  판매중
                </TabsTrigger>
                <TabsTrigger value="liked" className="flex-1">
                  <Heart className="mr-2 h-4 w-4" />
                  관심목록
                </TabsTrigger>
                <TabsTrigger value="messages" className="flex-1">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  채팅
                </TabsTrigger>
              </TabsList>

              <TabsContent value="selling" className="mt-6">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-xl font-bold">내 판매 목록</h3>
                  <Link to="/create-listing">
                    <Button variant="hero">새 자재 등록</Button>
                  </Link>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {myListings.map((material) => (
                    <MaterialCard key={material.id} material={material} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="liked" className="mt-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold">관심 자재</h3>
                  <p className="text-sm text-muted-foreground">
                    마음에 드는 자재를 저장하세요
                  </p>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {likedListings.map((material) => (
                    <MaterialCard key={material.id} material={material} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="messages" className="mt-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold">채팅 목록</h3>
                </div>
                <Card>
                  <CardContent className="flex flex-col items-center justify-center p-12 text-center">
                    <MessageCircle className="mb-4 h-16 w-16 text-muted-foreground" />
                    <p className="mb-2 text-lg font-medium">채팅 내역이 없습니다</p>
                    <p className="text-sm text-muted-foreground">
                      관심있는 자재의 판매자와 채팅을 시작해보세요
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyPage;
