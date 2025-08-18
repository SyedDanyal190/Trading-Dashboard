"use client"

import { MainLayout } from "./Components/layout/main-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  ArrowUpIcon,
  ArrowDownIcon,
  TrendingUpIcon,
  DollarSignIcon,
  WalletIcon,
  BarChart3Icon,
  ActivityIcon,
  EyeIcon,
} from "lucide-react"

export default function Dashboard() {
  const portfolioData = {
    totalBalance: 125847.32,
    totalPnL: 12847.32,
    pnlPercentage: 11.35,
    assets: [
      { symbol: "BTC", name: "Bitcoin", amount: 2.5, value: 87500, price: 35000, change: 2.5 },
      { symbol: "ETH", name: "Ethereum", amount: 15.2, value: 30400, price: 2000, change: -1.2 },
      { symbol: "ADA", name: "Cardano", amount: 5000, value: 2500, price: 0.5, change: 5.8 },
      { symbol: "SOL", name: "Solana", amount: 50, value: 5000, price: 100, change: 3.2 },
    ],
  }

  const marketTrends = [
    { name: "DeFi Tokens", change: 8.5, trending: "up" },
    { name: "Layer 1", change: 3.2, trending: "up" },
    { name: "Meme Coins", change: -2.1, trending: "down" },
    { name: "NFT Tokens", change: 1.8, trending: "up" },
  ]

  const quickStats = [
    { label: "24h Volume", value: "$2.4B", change: "+12.5%" },
    { label: "Active Trades", value: "47", change: "+3" },
    { label: "Watchlist", value: "23", change: "+2" },
    { label: "Alerts", value: "8", change: "+1" },
  ]

  return (
    <MainLayout>
      <div className="p-6 space-y-6">
        {/* Welcome Section */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Welcome back, John!</h1>
            <p className="text-muted-foreground">Here's what's happening with your portfolio today.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <EyeIcon className="h-4 w-4 mr-2" />
              View All
            </Button>
            <Button>
              <ActivityIcon className="h-4 w-4 mr-2" />
              Quick Trade
            </Button>
          </div>
        </div>

        {/* Portfolio Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Portfolio Value</CardTitle>
              <WalletIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${portfolioData.totalBalance.toLocaleString()}</div>
              <div className="flex items-center text-sm">
                <ArrowUpIcon className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-green-500">
                  +${portfolioData.totalPnL.toLocaleString()} ({portfolioData.pnlPercentage}%)
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">24h P&L</CardTitle>
              <TrendingUpIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">+$2,847.32</div>
              <div className="text-sm text-muted-foreground">+2.31% from yesterday</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Best Performer</CardTitle>
              <BarChart3Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">ADA</div>
              <div className="text-sm text-green-500">+5.8% today</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Positions</CardTitle>
              <DollarSignIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{portfolioData.assets.length}</div>
              <div className="text-sm text-muted-foreground">Across multiple exchanges</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Portfolio Breakdown */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Portfolio Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {portfolioData.assets.map((asset) => (
                  <div key={asset.symbol} className="flex items-center justify-between p-4 rounded-lg border">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-sm font-bold">
                        {asset.symbol}
                      </div>
                      <div>
                        <div className="font-medium">{asset.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {asset.amount} {asset.symbol}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">${asset.value.toLocaleString()}</div>
                      <div
                        className={`text-sm flex items-center ${asset.change >= 0 ? "text-green-500" : "text-red-500"}`}
                      >
                        {asset.change >= 0 ? (
                          <ArrowUpIcon className="h-3 w-3 mr-1" />
                        ) : (
                          <ArrowDownIcon className="h-3 w-3 mr-1" />
                        )}
                        {Math.abs(asset.change)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Market Trends & Quick Stats */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Market Trends</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {marketTrends.map((trend) => (
                  <div key={trend.name} className="flex items-center justify-between">
                    <span className="text-sm font-medium">{trend.name}</span>
                    <div
                      className={`flex items-center text-sm ${trend.change >= 0 ? "text-green-500" : "text-red-500"}`}
                    >
                      {trend.change >= 0 ? (
                        <ArrowUpIcon className="h-3 w-3 mr-1" />
                      ) : (
                        <ArrowDownIcon className="h-3 w-3 mr-1" />
                      )}
                      {Math.abs(trend.change)}%
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {quickStats.map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{stat.label}</span>
                    <div className="text-right">
                      <div className="font-medium">{stat.value}</div>
                      <div className="text-xs text-green-500">{stat.change}</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                {
                  action: "Buy",
                  asset: "BTC",
                  amount: "0.5",
                  price: "$34,800",
                  time: "2 hours ago",
                  status: "completed",
                },
                {
                  action: "Sell",
                  asset: "ETH",
                  amount: "2.0",
                  price: "$2,010",
                  time: "5 hours ago",
                  status: "completed",
                },
                { action: "Buy", asset: "ADA", amount: "1000", price: "$0.48", time: "1 day ago", status: "completed" },
                {
                  action: "Alert",
                  asset: "SOL",
                  amount: "Price target",
                  price: "$100",
                  time: "2 days ago",
                  status: "triggered",
                },
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <Badge
                      variant={
                        activity.action === "Buy" ? "default" : activity.action === "Sell" ? "secondary" : "outline"
                      }
                    >
                      {activity.action}
                    </Badge>
                    <div>
                      <div className="font-medium">
                        {activity.amount} {activity.asset}
                      </div>
                      <div className="text-sm text-muted-foreground">{activity.time}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{activity.price}</div>
                    <Badge variant={activity.status === "completed" ? "default" : "outline"} className="text-xs">
                      {activity.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
