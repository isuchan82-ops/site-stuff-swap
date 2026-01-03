import { Header } from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, TrendingDown, Coins, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { useState, useEffect } from "react";
import { toast as sonnerToast } from "sonner";

export default function TokenMarket() {
  const [buyAmount, setBuyAmount] = useState("");
  const [sellAmount, setSellAmount] = useState("");
  const [myTokens, setMyTokens] = useState(50000);

  // GMT 토큰 가격
  const tokenPrice = 1250; // 1토큰당 원화 가격 (GMT)
  
  // 기본 보유 원화
  const baseBalance = 10000000; // 10,000,000원

  // localStorage에서 보유 토큰 불러오기
  useEffect(() => {
    const savedTokens = localStorage.getItem("userTokens");
    if (savedTokens) {
      setMyTokens(parseInt(savedTokens));
    } else {
      // 초기값 설정
      localStorage.setItem("userTokens", "50000");
      setMyTokens(50000);
    }
  }, []);

  // 보유 원화 계산 (기본 원화 + 보유 토큰 * GMT)
  const myBalance = baseBalance + (myTokens * tokenPrice);

  const priceHistory = [
    { date: "2025-10-28", price: 1100 },
    { date: "2025-10-29", price: 1150 },
    { date: "2025-10-30", price: 1200 },
    { date: "2025-10-31", price: 1180 },
    { date: "2025-11-01", price: 1220 },
    { date: "2025-11-02", price: 1250 },
  ];

  // localStorage에서 거래 내역 불러오기
  const [tradeHistory, setTradeHistory] = useState<Array<{
    id: number;
    type: string;
    amount: number;
    price: number;
    date: string;
  }>>([]);

  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem("tokenTradeHistory") || "[]");
    if (savedHistory.length > 0) {
      setTradeHistory(savedHistory);
    } else {
      // 초기 거래 내역
      const initialHistory = [
        { id: 1, type: "매수", amount: 10000, price: 1200, date: "2025-11-01 14:32" },
        { id: 2, type: "매도", amount: 5000, price: 1180, date: "2025-10-31 10:15" },
        { id: 3, type: "매수", amount: 20000, price: 1150, date: "2025-10-30 16:45" },
      ];
      setTradeHistory(initialHistory);
      localStorage.setItem("tokenTradeHistory", JSON.stringify(initialHistory));
    }
  }, []);

  // 거래 내역 업데이트를 위한 useEffect
  useEffect(() => {
    const handleTradeUpdate = () => {
      const savedHistory = JSON.parse(localStorage.getItem("tokenTradeHistory") || "[]");
      setTradeHistory(savedHistory);
    };
    window.addEventListener("tokensUpdated", handleTradeUpdate);
    return () => window.removeEventListener("tokensUpdated", handleTradeUpdate);
  }, []);

  const handleBuy = () => {
    if (!buyAmount || parseFloat(buyAmount) <= 0) {
      sonnerToast.error("구매할 토큰 수량을 입력해주세요.");
      return;
    }

    const buyTokens = parseFloat(buyAmount);
    const cost = buyTokens * tokenPrice;
    const currentBalance = baseBalance + (myTokens * tokenPrice);

    if (cost > currentBalance) {
      sonnerToast.error("보유 원화가 부족합니다.");
      return;
    }

    // 보유 토큰 증가
    const newTokens = myTokens + buyTokens;
    setMyTokens(newTokens);
    localStorage.setItem("userTokens", newTokens.toString());

    // 거래 내역 저장
    const savedHistory = JSON.parse(localStorage.getItem("tokenTradeHistory") || "[]");
    const newTrade = {
      id: Date.now(),
      type: "매수",
      amount: buyTokens,
      price: tokenPrice,
      date: new Date().toLocaleString("ko-KR"),
    };
    savedHistory.unshift(newTrade);
    localStorage.setItem("tokenTradeHistory", JSON.stringify(savedHistory));
    setTradeHistory(savedHistory);

    // Header 업데이트를 위한 이벤트 발생
    window.dispatchEvent(new Event("tokensUpdated"));

    sonnerToast.success(`${buyTokens.toLocaleString()} GMT를 ${cost.toLocaleString()}원에 구매했습니다.`);
    setBuyAmount("");
  };

  const handleSell = () => {
    if (!sellAmount || parseFloat(sellAmount) <= 0) {
      sonnerToast.error("판매할 토큰 수량을 입력해주세요.");
      return;
    }

    const sellTokens = parseFloat(sellAmount);

    if (sellTokens > myTokens) {
      sonnerToast.error("보유 토큰이 부족합니다.");
      return;
    }

    // 보유 토큰 감소
    const newTokens = myTokens - sellTokens;
    setMyTokens(newTokens);
    localStorage.setItem("userTokens", newTokens.toString());

    // 거래 내역 저장
    const savedHistory = JSON.parse(localStorage.getItem("tokenTradeHistory") || "[]");
    const newTrade = {
      id: Date.now(),
      type: "매도",
      amount: sellTokens,
      price: tokenPrice,
      date: new Date().toLocaleString("ko-KR"),
    };
    savedHistory.unshift(newTrade);
    localStorage.setItem("tokenTradeHistory", JSON.stringify(savedHistory));
    setTradeHistory(savedHistory);

    // Header 업데이트를 위한 이벤트 발생
    window.dispatchEvent(new Event("tokensUpdated"));

    const revenue = sellTokens * tokenPrice;
    sonnerToast.success(`${sellTokens.toLocaleString()} GMT를 ${revenue.toLocaleString()}원에 판매했습니다.`);
    setSellAmount("");
  };

  const priceChange = priceHistory[priceHistory.length - 1].price - priceHistory[priceHistory.length - 2].price;
  const priceChangePercent = ((priceChange / priceHistory[priceHistory.length - 2].price) * 100).toFixed(2);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">토큰 마켓</h1>
          <p className="text-muted-foreground">건설마켓 토큰을 거래하고 자산을 관리하세요</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 왼쪽: 현재 시세 & 차트 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 현재 시세 */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl">건마켓 토큰 (GMT)</CardTitle>
                    <CardDescription>1 GMT = {tokenPrice.toLocaleString()}원</CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-foreground">{tokenPrice.toLocaleString()}원</div>
                    <div className={`flex items-center gap-1 text-sm ${priceChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {priceChange >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                      <span>{priceChange >= 0 ? '+' : ''}{priceChange.toLocaleString()}원 ({priceChangePercent}%)</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* 간단한 가격 차트 */}
                <div className="h-64 flex items-end justify-between gap-2">
                  {priceHistory.map((item, index) => {
                    const maxPrice = Math.max(...priceHistory.map(h => h.price));
                    const minPrice = Math.min(...priceHistory.map(h => h.price));
                    const heightPercent = ((item.price - minPrice) / (maxPrice - minPrice)) * 100;
                    
                    return (
                      <div key={index} className="flex-1 flex flex-col items-center gap-2">
                        <div 
                          className="w-full bg-primary/20 hover:bg-primary/30 transition-colors rounded-t"
                          style={{ height: `${Math.max(heightPercent, 10)}%` }}
                        >
                          <div className="w-full h-full bg-gradient-to-t from-primary to-primary/60 rounded-t" />
                        </div>
                        <div className="text-xs text-muted-foreground text-center">
                          {item.date.split('-').slice(1).join('/')}
                        </div>
                        <div className="text-xs font-medium text-foreground">
                          {item.price.toLocaleString()}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* 거래 내역 */}
            <Card>
              <CardHeader>
                <CardTitle>최근 거래 내역</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {tradeHistory.map((trade) => (
                    <div key={trade.id} className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${trade.type === '매수' ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
                          {trade.type === '매수' ? (
                            <ArrowUpRight className="h-4 w-4 text-green-600" />
                          ) : (
                            <ArrowDownRight className="h-4 w-4 text-red-600" />
                          )}
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{trade.type}</div>
                          <div className="text-sm text-muted-foreground">{trade.date}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-foreground">{trade.amount.toLocaleString()} GMT</div>
                        <div className="text-sm text-muted-foreground">@{trade.price.toLocaleString()}원</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 오른쪽: 매수/매도 & 보유 현황 */}
          <div className="space-y-6">
            {/* 보유 현황 */}
            <Card>
              <CardHeader>
                <CardTitle>내 자산</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/20">
                  <div className="flex items-center gap-2">
                    <Coins className="h-5 w-5 text-primary" />
                    <span className="text-sm text-muted-foreground">보유 토큰</span>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-foreground">{myTokens.toLocaleString()} GMT</div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <span className="text-sm text-muted-foreground">보유 원화</span>
                  <span className="font-bold text-foreground">{myBalance.toLocaleString()}원</span>
                </div>
                <div className="text-xs text-muted-foreground text-center pt-2">
                  보유 원화 = {baseBalance.toLocaleString()} + (보유 토큰 × GMT)
                  <br />
                  = {baseBalance.toLocaleString()} + ({myTokens.toLocaleString()} × {tokenPrice.toLocaleString()})
                </div>
              </CardContent>
            </Card>

            {/* 매수/매도 */}
            <Card>
              <CardHeader>
                <CardTitle>거래</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="buy">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="buy">매수</TabsTrigger>
                    <TabsTrigger value="sell">매도</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="buy" className="space-y-4 mt-4">
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">매수 수량</label>
                      <Input
                        type="number"
                        placeholder="토큰 수량 입력"
                        value={buyAmount}
                        onChange={(e) => setBuyAmount(e.target.value)}
                      />
                      {buyAmount && (
                        <div className="text-xs text-muted-foreground mt-1">
                          총 비용: {(parseFloat(buyAmount) * tokenPrice).toLocaleString()}원
                        </div>
                      )}
                    </div>
                    <Button onClick={handleBuy} className="w-full" variant="default">
                      매수하기
                    </Button>
                  </TabsContent>

                  <TabsContent value="sell" className="space-y-4 mt-4">
                    <div>
                      <label className="text-sm text-muted-foreground mb-2 block">매도 수량</label>
                      <Input
                        type="number"
                        placeholder="토큰 수량 입력"
                        value={sellAmount}
                        onChange={(e) => setSellAmount(e.target.value)}
                      />
                      {sellAmount && (
                        <div className="text-xs text-muted-foreground mt-1">
                          예상 수익: {(parseFloat(sellAmount) * tokenPrice).toLocaleString()}원
                        </div>
                      )}
                    </div>
                    <Button onClick={handleSell} className="w-full" variant="destructive">
                      매도하기
                    </Button>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}