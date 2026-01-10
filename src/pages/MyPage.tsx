import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { MaterialCard, Material } from "@/components/MaterialCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings, Heart, Package, MessageCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

interface ChatRoom {
  listingId: string;
  listingTitle: string;
  sellerName: string;
  sellerAvatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

const MyPage = () => {
  const navigate = useNavigate();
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

  const [myListings, setMyListings] = useState<Material[]>([]);

  // Mock materials (same as in Index.tsx)
  const mockMaterials: Material[] = [
    {
      id: "1",
      title: "H빔 철골 200x200 (10개)",
      price: 1500000,
      tokenPrice: 3,
      type: "sale",
      category: "steel",
      location: "서울 강남구",
      imageUrl: "https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800&auto=format&fit=crop",
      timeAgo: "2시간 전",
      status: "available",
    },
    {
      id: "2",
      title: "콘크리트 블록 (200개 이상)",
      price: 800000,
      tokenPrice: 2,
      type: "sale",
      category: "concrete",
      location: "인천 부평구",
      imageUrl: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=800&auto=format&fit=crop",
      timeAgo: "5시간 전",
      status: "available",
    },
    {
      id: "3",
      title: "건설용 비계파이프 일괄",
      price: 3000000,
      tokenPrice: 6,
      type: "rent",
      category: "scaffold",
      location: "경기 성남시",
      imageUrl: "https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?w=800&auto=format&fit=crop",
      timeAgo: "1일 전",
      status: "reserved",
    },
    {
      id: "4",
      title: "철근 D19 (1톤)",
      price: 2200000,
      tokenPrice: 4,
      type: "sale",
      category: "steel",
      location: "서울 송파구",
      imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&auto=format&fit=crop",
      timeAgo: "3시간 전",
      status: "available",
    },
    {
      id: "5",
      title: "각파이프 100x100x5T",
      price: 450000,
      tokenPrice: 1,
      type: "sale",
      category: "steel",
      location: "부산 해운대구",
      imageUrl: "https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800&auto=format&fit=crop",
      timeAgo: "6시간 전",
      status: "available",
    },
    {
      id: "6",
      title: "타워크레인 임대 (월단위)",
      price: 15000000,
      tokenPrice: 30,
      type: "lease",
      category: "equipment",
      location: "경기 광명시",
      imageUrl: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&auto=format&fit=crop",
      timeAgo: "2일 전",
      status: "sold",
    },
  ];

  const [likedListings, setLikedListings] = useState<Material[]>([]);
  const [chatRooms, setChatRooms] = useState<ChatRoom[]>([]);

  useEffect(() => {
    // Load user's own listings from localStorage
    const userListings = JSON.parse(localStorage.getItem("userListings") || "[]");
    setMyListings(userListings);
    
    // Load liked items from localStorage
    const likedItemIds = JSON.parse(localStorage.getItem("likedItems") || "[]");
    
    // Get all materials (user listings + mock materials)
    const allMaterials = [...userListings, ...mockMaterials];
    
    // Find materials that match liked item IDs
    const likedMaterials = allMaterials.filter((material: Material) =>
      likedItemIds.includes(material.id)
    );
    
    setLikedListings(likedMaterials);
    
    // Load chat rooms from localStorage
    const savedChatRooms = JSON.parse(localStorage.getItem("chatRooms") || "[]");
    setChatRooms(savedChatRooms);
  }, []);

  // Listen for storage changes to update listings in real-time
  useEffect(() => {
    const handleStorageChange = () => {
      const userListings = JSON.parse(localStorage.getItem("userListings") || "[]");
      setMyListings(userListings);
    };

    // Listen for custom storage event
    window.addEventListener("storage", handleStorageChange);
    
    // Also listen for custom event for same-tab updates
    window.addEventListener("userListingsUpdated", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("userListingsUpdated", handleStorageChange);
    };
  }, []);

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
                {myListings.length > 0 ? (
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {myListings.map((material) => (
                      <MaterialCard key={material.id} material={material} />
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center p-12 text-center">
                      <Package className="mb-4 h-16 w-16 text-muted-foreground" />
                      <p className="mb-2 text-lg font-medium">등록된 자재가 없습니다</p>
                      <p className="mb-4 text-sm text-muted-foreground">
                        새 자재를 등록하여 판매를 시작해보세요
                      </p>
                      <Link to="/create-listing">
                        <Button variant="hero">자재 등록하기</Button>
                      </Link>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="liked" className="mt-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold">관심 자재</h3>
                  <p className="text-sm text-muted-foreground">
                    마음에 드는 자재를 저장하세요
                  </p>
                </div>
                {likedListings.length > 0 ? (
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {likedListings.map((material) => (
                      <MaterialCard key={material.id} material={material} />
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center p-12 text-center">
                      <Heart className="mb-4 h-16 w-16 text-muted-foreground" />
                      <p className="mb-2 text-lg font-medium">관심 자재가 없습니다</p>
                      <p className="text-sm text-muted-foreground">
                        자재 상세 페이지에서 하트를 눌러 관심 자재로 저장하세요
                      </p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="messages" className="mt-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold">채팅 목록</h3>
                </div>
                {chatRooms.length > 0 ? (
                  <div className="space-y-2">
                    {chatRooms.map((room) => (
                      <Card
                        key={room.listingId}
                        className="cursor-pointer transition-colors hover:bg-muted/50"
                        onClick={() => navigate(`/chat?listingId=${room.listingId}`)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-12 w-12">
                              <AvatarImage src={room.sellerAvatar} />
                              <AvatarFallback>
                                {room.sellerName[0]}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between mb-1">
                                <h4 className="font-semibold text-foreground truncate">
                                  {room.sellerName}
                                </h4>
                                <span className="text-xs text-muted-foreground ml-2">
                                  {new Date(room.lastMessageTime).toLocaleDateString("ko-KR", {
                                    month: "short",
                                    day: "numeric",
                                  })}
                                </span>
                              </div>
                              <p className="text-sm text-muted-foreground truncate">
                                {room.listingTitle}
                              </p>
                              <p className="text-sm text-muted-foreground truncate mt-1">
                                {room.lastMessage}
                              </p>
                            </div>
                            {room.unreadCount > 0 && (
                              <div className="flex-shrink-0">
                                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                                  {room.unreadCount}
                                </div>
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center p-12 text-center">
                      <MessageCircle className="mb-4 h-16 w-16 text-muted-foreground" />
                      <p className="mb-2 text-lg font-medium">채팅 내역이 없습니다</p>
                      <p className="text-sm text-muted-foreground">
                        관심있는 자재의 판매자와 채팅을 시작해보세요
                      </p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyPage;
