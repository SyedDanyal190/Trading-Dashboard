"use client"

import { useState } from "react"
import { MainLayout } from "../Components/layout/main-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { BarChart3Icon } from "lucide-react"

export default function Trade() {
  const [selectedPair, setSelectedPair] = useState("BTC/USDT")
  const [orderType, setOrderType] = useState("market")
  const [tradeType, setTradeType] = useState("buy")
  const [amount, setAmount] = useState("")
  const [price, setPrice] = useState("")
  const [percentage, setPercentage] = useState([0])

  const tradingPairs = [
    { pair: "BTC/USDT", price: 35000, change: 2.5, volume: "28.5B" },
    { pair: "ETH/USDT", price: 2000, change: -1.2, volume: "15.2B" },
    { pair: "ADA/USDT", price: 0.5, change: 5.8, volume: "1.2B" },
    { pair: "SOL/USDT", price: 100, change: 3.2, volume: "3.5B" },
  ]

  const orderBook = {
    asks: [
      { price: 35050, amount: 0.5, total: 17525 },
      { price: 35040, amount: 1.2, total: 42048 },
      { price: 35030, amount: 0.8, total: 28024 },
      { price: 35020, amount: 2.1, total: 73542 },
      { price: 35010, amount: 1.5, total: 52515 },
    ],
    bids: [
      { price: 34990, amount: 1.8, total: 62982 },
      { price: 34980, amount: 0.9, total: 31482 },
      { price: 34970, amount: 2.3, total: 80431 },
      { price: 34960, amount: 1.1, total: 38456 },
      { price: 34950, amount: 0.7, total: 24465 },
    ],
  }

  const recentTrades = [
    { price: 35000, amount: 0.5, time: "14:32:15", type: "buy" },
    { price: 34995, amount: 1.2, time: "14:32:10", type: "sell" },
    { price: 35005, amount: 0.8, time: "14:32:05", type: "buy" },
    { price: 34990, amount: 2.1, time: "14:32:00", type: "sell" },
  ]

  const openOrders = [
    {
      id: "1",
      pair: "BTC/USDT",
      type: "Buy",
      orderType: "Limit",
      amount: 0.5,
      price: 34500,
      filled: 0,
      status: "Open",
    },
    {
      id: "2",
      pair: "ETH/USDT",
      type: "Sell",
      orderType: "Limit",
      amount: 2.0,
      price: 2050,
      filled: 0,
      status: "Open",
    },
    {
      id: "3",
      pair: "ADA/USDT",
      type: "Buy",
      orderType: "Market",
      amount: 1000,
      price: 0.48,
      filled: 100,
      status: "Partial",
    },
  ]

  return (
    <MainLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Trading</h1>
            <p className="text-muted-foreground">Advanced cryptocurrency trading interface</p>
          </div>
          <div className="flex gap-2">
            <Select value={selectedPair} onValueChange={setSelectedPair}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {tradingPairs.map((pair) => (
                  <SelectItem key={pair.pair} value={pair.pair}>
                    {pair.pair}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Trading Pairs */}
          <Card>
            <CardHeader>
              <CardTitle>Markets</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {tradingPairs.map((pair) => (
                  <div
                    key={pair.pair}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedPair === pair.pair ? "bg-primary/10 border border-primary" : "hover:bg-muted"
                    }`}
                    onClick={() => setSelectedPair(pair.pair)}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-medium">{pair.pair}</div>
                        <div className="text-sm text-muted-foreground">${pair.price.toLocaleString()}</div>
                      </div>
                      <div className="text-right">
                        <div className={`text-sm ${pair.change >= 0 ? "text-green-500" : "text-red-500"}`}>
                          {pair.change >= 0 ? "+" : ""}
                          {pair.change}%
                        </div>
                        <div className="text-xs text-muted-foreground">{pair.volume}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{selectedPair} Chart</CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    1m
                  </Button>
                  <Button variant="outline" size="sm">
                    5m
                  </Button>
                  <Button variant="outline" size="sm">
                    1h
                  </Button>
                  <Button variant="default" size="sm">
                    1d
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-96 bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3Icon className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                  <p className="text-muted-foreground">Advanced trading chart for {selectedPair}</p>
                  <p className="text-sm text-muted-foreground mt-1">TradingView integration would be here</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Form */}
          <Card>
            <CardHeader>
              <CardTitle>Place Order</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Tabs value={tradeType} onValueChange={setTradeType}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="buy" className="text-green-600">
                    Buy
                  </TabsTrigger>
                  <TabsTrigger value="sell" className="text-red-600">
                    Sell
                  </TabsTrigger>
                </TabsList>
              </Tabs>

              <div className="space-y-2">
                <Label>Order Type</Label>
                <Select value={orderType} onValueChange={setOrderType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="market">Market</SelectItem>
                    <SelectItem value="limit">Limit</SelectItem>
                    <SelectItem value="stop">Stop Loss</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {orderType === "limit" && (
                <div className="space-y-2">
                  <Label>Price (USDT)</Label>
                  <Input type="number" placeholder="0.00" value={price} onChange={(e) => setPrice(e.target.value)} />
                </div>
              )}

              <div className="space-y-2">
                <Label>Amount ({selectedPair.split("/")[0]})</Label>
                <Input type="number" placeholder="0.00" value={amount} onChange={(e) => setAmount(e.target.value)} />
              </div>

              <div className="space-y-2">
                <Label>Percentage</Label>
                <Slider value={percentage} onValueChange={setPercentage} max={100} step={25} className="w-full" />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>0%</span>
                  <span>25%</span>
                  <span>50%</span>
                  <span>75%</span>
                  <span>100%</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Available:</span>
                  <span>1,250.00 USDT</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Total:</span>
                  <span>0.00 USDT</span>
                </div>
              </div>

              <Button
                className={`w-full ${
                  tradeType === "buy" ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {tradeType === "buy" ? "Buy" : "Sell"} {selectedPair.split("/")[0]}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Order Book and Recent Trades */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Order Book</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="text-sm font-medium text-red-500 mb-2">Asks</div>
                  <div className="space-y-1">
                    {orderBook.asks.reverse().map((ask, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-red-500">{ask.price.toLocaleString()}</span>
                        <span>{ask.amount}</span>
                        <span className="text-muted-foreground">{ask.total.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="text-sm font-medium text-green-500 mb-2">Bids</div>
                  <div className="space-y-1">
                    {orderBook.bids.map((bid, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-green-500">{bid.price.toLocaleString()}</span>
                        <span>{bid.amount}</span>
                        <span className="text-muted-foreground">{bid.total.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Trades</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {recentTrades.map((trade, index) => (
                  <div key={index} className="flex justify-between items-center text-sm">
                    <span className={trade.type === "buy" ? "text-green-500" : "text-red-500"}>
                      {trade.price.toLocaleString()}
                    </span>
                    <span>{trade.amount}</span>
                    <span className="text-muted-foreground">{trade.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Open Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {openOrders.map((order) => (
                  <div key={order.id} className="p-3 rounded-lg border">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="font-medium">{order.pair}</div>
                        <div className="text-sm text-muted-foreground">
                          {order.type} • {order.orderType}
                        </div>
                      </div>
                      <Badge variant={order.status === "Open" ? "default" : "secondary"}>{order.status}</Badge>
                    </div>
                    <div className="text-sm space-y-1">
                      <div className="flex justify-between">
                        <span>Amount:</span>
                        <span>{order.amount}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Price:</span>
                        <span>${order.price.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Filled:</span>
                        <span>{order.filled}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  )
}
