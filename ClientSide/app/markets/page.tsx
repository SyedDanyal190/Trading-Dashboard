"use client"

import { useState } from "react"
import { MainLayout } from "../Components/layout/main-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  ArrowUpIcon,
  ArrowDownIcon,
  SearchIcon,
  StarIcon,
  TrendingUpIcon,
  DollarSignIcon,
  BarChart3Icon,
  FilterIcon,
} from "lucide-react"

export default function Markets() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const marketData = [
    {
      rank: 1,
      symbol: "BTC",
      name: "Bitcoin",
      price: 35000,
      change: 2.5,
      volume: "28.5B",
      marketCap: "685B",
      supply: "19.5M",
      category: "layer1",
      watchlisted: true,
    },
    {
      rank: 2,
      symbol: "ETH",
      name: "Ethereum",
      price: 2000,
      change: -1.2,
      volume: "15.2B",
      marketCap: "240B",
      supply: "120M",
      category: "layer1",
      watchlisted: false,
    },
    {
      rank: 3,
      symbol: "BNB",
      name: "Binance Coin",
      price: 310,
      change: 1.8,
      volume: "2.1B",
      marketCap: "47B",
      supply: "153M",
      category: "exchange",
      watchlisted: true,
    },
    {
      rank: 4,
      symbol: "ADA",
      name: "Cardano",
      price: 0.5,
      change: 5.8,
      volume: "1.2B",
      marketCap: "17B",
      supply: "35B",
      category: "layer1",
      watchlisted: false,
    },
    {
      rank: 5,
      symbol: "SOL",
      name: "Solana",
      price: 100,
      change: 3.2,
      volume: "3.5B",
      marketCap: "43B",
      supply: "430M",
      category: "layer1",
      watchlisted: true,
    },
    {
      rank: 6,
      symbol: "DOGE",
      name: "Dogecoin",
      price: 0.08,
      change: -2.1,
      volume: "800M",
      marketCap: "11B",
      supply: "142B",
      category: "meme",
      watchlisted: false,
    },
    {
      rank: 7,
      symbol: "MATIC",
      name: "Polygon",
      price: 0.85,
      change: 4.2,
      volume: "450M",
      marketCap: "8B",
      supply: "9.3B",
      category: "layer2",
      watchlisted: false,
    },
    {
      rank: 8,
      symbol: "UNI",
      name: "Uniswap",
      price: 6.5,
      change: 1.5,
      volume: "200M",
      marketCap: "4.9B",
      supply: "753M",
      category: "defi",
      watchlisted: true,
    },
  ]

  const marketStats = {
    totalMarketCap: "1.2T",
    totalVolume: "45.2B",
    btcDominance: "52.3%",
    activeCoins: "2,847",
  }

  const topGainers = marketData
    .filter((coin) => coin.change > 0)
    .sort((a, b) => b.change - a.change)
    .slice(0, 5)

  const topLosers = marketData
    .filter((coin) => coin.change < 0)
    .sort((a, b) => a.change - b.change)
    .slice(0, 5)

  const filteredData = marketData.filter((coin) => {
    const matchesSearch =
      coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || coin.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <MainLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Markets</h1>
            <p className="text-muted-foreground">Explore cryptocurrency markets and prices</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <FilterIcon className="h-4 w-4 mr-2" />
              Filters
            </Button>
            <Button variant="outline">
              <StarIcon className="h-4 w-4 mr-2" />
              Watchlist
            </Button>
          </div>
        </div>

        {/* Market Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Market Cap</CardTitle>
              <DollarSignIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${marketStats.totalMarketCap}</div>
              <div className="text-sm text-green-500">+2.4% (24h)</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">24h Volume</CardTitle>
              <BarChart3Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${marketStats.totalVolume}</div>
              <div className="text-sm text-red-500">-1.2% (24h)</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">BTC Dominance</CardTitle>
              <TrendingUpIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{marketStats.btcDominance}</div>
              <div className="text-sm text-green-500">+0.3% (24h)</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Coins</CardTitle>
              <BarChart3Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{marketStats.activeCoins}</div>
              <div className="text-sm text-muted-foreground">Listed exchanges</div>
            </CardContent>
          </Card>
        </div>

        {/* Top Gainers/Losers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ArrowUpIcon className="h-5 w-5 text-green-500" />
                Top Gainers (24h)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topGainers.map((coin) => (
                  <div key={coin.symbol} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-xs font-bold">
                        {coin.symbol}
                      </div>
                      <div>
                        <div className="font-medium">{coin.symbol}</div>
                        <div className="text-sm text-muted-foreground">{coin.name}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">${coin.price.toLocaleString()}</div>
                      <div className="text-sm text-green-500">+{coin.change}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ArrowDownIcon className="h-5 w-5 text-red-500" />
                Top Losers (24h)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topLosers.map((coin) => (
                  <div key={coin.symbol} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-xs font-bold">
                        {coin.symbol}
                      </div>
                      <div>
                        <div className="font-medium">{coin.symbol}</div>
                        <div className="text-sm text-muted-foreground">{coin.name}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">${coin.price.toLocaleString()}</div>
                      <div className="text-sm text-red-500">{coin.change}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Market Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>All Cryptocurrencies</CardTitle>
              <div className="flex gap-2">
                <div className="relative">
                  <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search cryptocurrencies..."
                    className="pl-10 w-64"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="layer1">Layer 1</TabsTrigger>
                <TabsTrigger value="defi">DeFi</TabsTrigger>
                <TabsTrigger value="layer2">Layer 2</TabsTrigger>
                <TabsTrigger value="meme">Meme</TabsTrigger>
                <TabsTrigger value="exchange">Exchange</TabsTrigger>
              </TabsList>

              <TabsContent value={selectedCategory} className="mt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>#</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>24h %</TableHead>
                      <TableHead>24h Volume</TableHead>
                      <TableHead>Market Cap</TableHead>
                      <TableHead>Circulating Supply</TableHead>
                      <TableHead></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredData.map((coin) => (
                      <TableRow key={coin.symbol} className="hover:bg-muted/50">
                        <TableCell className="font-medium">{coin.rank}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-xs font-bold">
                              {coin.symbol}
                            </div>
                            <div>
                              <div className="font-medium">{coin.name}</div>
                              <div className="text-sm text-muted-foreground">{coin.symbol}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">${coin.price.toLocaleString()}</TableCell>
                        <TableCell>
                          <div className={`flex items-center ${coin.change >= 0 ? "text-green-500" : "text-red-500"}`}>
                            {coin.change >= 0 ? (
                              <ArrowUpIcon className="h-4 w-4 mr-1" />
                            ) : (
                              <ArrowDownIcon className="h-4 w-4 mr-1" />
                            )}
                            {Math.abs(coin.change)}%
                          </div>
                        </TableCell>
                        <TableCell>${coin.volume}</TableCell>
                        <TableCell>${coin.marketCap}</TableCell>
                        <TableCell>
                          <div>
                            <div>{coin.supply}</div>
                            <div className="text-sm text-muted-foreground">{coin.symbol}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="ghost" size="icon" className={coin.watchlisted ? "text-yellow-500" : ""}>
                              <StarIcon className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              Trade
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
