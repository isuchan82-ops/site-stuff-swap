import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  MapPin,
  Clock,
  MessageCircle,
  Heart,
  Share2,
  Phone,
  ChevronLeft,
} from "lucide-react";

const ListingDetail = () => {
  const { id } = useParams();
  const [isLiked, setIsLiked] = useState(false);

  // Mock data
  const listing = {
    id: id,
    title: "H빔 철골 200x200 (10개)",
    price: 1500000,
    type: "sale",
    location: "서울 강남구 역삼동",
    images: [
      "https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&auto=format&fit=crop",
    ],
    description: `H빔 철골 200x200 규격 제품 10개 판매합니다.

상태: 거의 새 것 (사용 기간 1개월 미만)
규격: 200x200x8x12mm
길이: 12m
수량: 10개

현장 철거 후 보관 중이며, 상태 매우 양호합니다.
직접 수령 가능하시면 가격 조율 가능합니다.

문의 및 실물 확인 환영합니다.`,
    timeAgo: "2시간 전",
    views: 145,
    likes: 12,
    status: "available",
    seller: {
      name: "김건설",
      avatar: "",
      rating: 4.8,
      reviews: 23,
      responseRate: 95,
    },
  };

  const [selectedImage, setSelectedImage] = useState(0);

  const typeLabels: Record<string, string> = {
    sale: "판매",
    buy: "구매",
    rent: "대여",
    lease: "임대",
  };

  const statusLabels: Record<string, string> = {
    available: "거래가능",
    reserved: "예약중",
    sold: "거래완료",
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-6">
        <Link to="/">
          <Button variant="ghost" size="sm" className="mb-4">
            <ChevronLeft className="mr-1 h-4 w-4" />
            목록으로
          </Button>
        </Link>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - Images and Details */}
          <div className="lg:col-span-2">
            {/* Main Image */}
            <div className="mb-4 aspect-video overflow-hidden rounded-lg bg-muted">
              <img
                src={listing.images[selectedImage]}
                alt={listing.title}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Thumbnail Images */}
            <div className="mb-6 flex gap-2 overflow-x-auto">
              {listing.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                    selectedImage === index
                      ? "border-primary"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${listing.title} ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Description */}
            <Card>
              <CardContent className="p-6">
                <h2 className="mb-4 text-xl font-bold">상품 설명</h2>
                <p className="whitespace-pre-line text-muted-foreground">
                  {listing.description}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Seller Info and Actions */}
          <div className="space-y-4">
            {/* Price and Info */}
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex items-start justify-between">
                  <div>
                    <Badge variant="outline" className="mb-2">
                      {typeLabels[listing.type]}
                    </Badge>
                    <h1 className="mb-2 text-2xl font-bold">{listing.title}</h1>
                    <p className="text-3xl font-bold text-primary">
                      {listing.price.toLocaleString()}원
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsLiked(!isLiked)}
                  >
                    <Heart
                      className={`h-5 w-5 ${isLiked ? "fill-primary text-primary" : ""}`}
                    />
                  </Button>
                </div>

                <div className="space-y-2 border-t border-border pt-4 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{listing.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{listing.timeAgo}</span>
                  </div>
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <span>조회 {listing.views}</span>
                    <span>•</span>
                    <span>관심 {listing.likes}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Seller Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4 font-semibold">판매자 정보</h3>
                <div className="mb-4 flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={listing.seller.avatar} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {listing.seller.name[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium">{listing.seller.name}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>⭐ {listing.seller.rating}</span>
                      <span>•</span>
                      <span>후기 {listing.seller.reviews}</span>
                    </div>
                  </div>
                </div>
                <div className="mb-4 rounded-lg bg-muted p-3 text-sm">
                  <p className="text-muted-foreground">
                    응답률: <span className="font-medium text-foreground">{listing.seller.responseRate}%</span>
                  </p>
                </div>
                <Link to="/my-page" className="block">
                  <Button variant="outline" className="w-full">
                    판매자 상점 보기
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-2">
              <Button variant="hero" size="lg" className="w-full">
                <MessageCircle className="mr-2 h-5 w-5" />
                채팅하기
              </Button>
              <div className="flex gap-2">
                <Button variant="outline" size="lg" className="flex-1">
                  <Phone className="mr-2 h-5 w-5" />
                  전화하기
                </Button>
                <Button variant="outline" size="icon" className="h-12">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetail;
