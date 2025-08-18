"use client"

import { MainLayout } from "../Components/layout/main-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ArrowUpIcon,
  ArrowDownIcon,
  TrendingUpIcon,
  PieChartIcon,
  BarChart3Icon,
  DownloadIcon,
  RefreshCwIcon,
  DollarSignIcon,
  PercentIcon,
} from "lucide-react"

export default function Analytics() {
  const performanceMetrics = {
    totalReturn: 145.89,
    annualizedReturn: 67.23,
    sharpeRatio: 1.85,
    maxDrawdown: -15.2,
    winRate: 68.5,
    avgWin: 8.2,
    avgLoss: -4.1,
    profitFactor: 2.1,
  }

  const monthlyReturns = [
    { month: "Jan", return: 12.5, pnl: 5420 },
    { month: "Feb", return: -3.2, pnl: -1380 },
    { month: "Mar", return: 18.7, pnl: 8950 },
    { month: "Apr", return: 8.1, pnl: 3890 },
    { month: "May", return: -5.8, pnl: -2780 },
    { month: "Jun", return: 22.3, pnl: 12450 },
    { month: "Jul", return: 15.6, pnl: 7890 },
    { month: "Aug", return: 9.4, pnl: 4560 },
  ]

  const assetPerformance = [
    { symbol: "BTC", allocation: 69.5, return: 145.2, pnl: 15420, risk: "Medium" },
    { symbol: "ETH", allocation: 24.2, return: 89.7, pnl: 8950, risk: "Medium" },
    { symbol: "ADA", allocation: 2.0, return: 234.5, pnl: 1250, risk: "High" },
    { symbol: "SOL", allocation: 4.0, return: 178.9, pnl: 2890, risk: "High" },
  ]

  const riskMetrics = [
    { metric: "Portfolio Beta", value: "1.15", description: "Relative to market" },
    { metric: "Value at Risk (95%)", value: "$8,450", description: "1-day VaR" },
    { metric: "Correlation to BTC", value: "0.78", description: "30-day correlation" },
    { metric: "Volatility", value: "45.2%", description: "Annualized" },
  ]

  return (
    <MainLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Analytics</h1>
            <p className="text-muted-foreground">Advanced portfolio analytics and performance metrics</p>
          </div>
          <div className="flex gap-2">
            <Select defaultValue="1y">
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1m">1 Month</SelectItem>
                <SelectItem value="3m">3 Months</SelectItem>
                <SelectItem value="6m">6 Months</SelectItem>
                <SelectItem value="1y">1 Year</SelectItem>
                <SelectItem value="all">All Time</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <RefreshCwIcon className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button variant="outline">
              <DownloadIcon className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Performance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Return</CardTitle>
              <TrendingUpIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">+{performanceMetrics.totalReturn}%</div>
              <div className="text-sm text-muted-foreground">Since inception</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Annualized Return</CardTitle>
              <PercentIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">+{performanceMetrics.annualizedReturn}%</div>
              <div className="text-sm text-muted-foreground">Risk-adjusted</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sharpe Ratio</CardTitle>
              <BarChart3Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{performanceMetrics.sharpeRatio}</div>
              <div className="text-sm text-muted-foreground">Excellent performance</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Max Drawdown</CardTitle>
              <ArrowDownIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-500">{performanceMetrics.maxDrawdown}%</div>
              <div className="text-sm text-muted-foreground">Peak to trough</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="performance" className="space-y-6">
          <TabsList>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="allocation">Allocation</TabsTrigger>
            <TabsTrigger value="risk">Risk Analysis</TabsTrigger>
            <TabsTrigger value="trading">Trading Stats</TabsTrigger>
          </TabsList>

          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Portfolio Performance Chart</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <TrendingUpIcon className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground">Portfolio performance over time</p>
                      <p className="text-sm text-muted-foreground mt-1">Interactive chart would be here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Monthly Returns</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {monthlyReturns.map((month) => (
                      <div key={month.month} className="flex items-center justify-between">
                        <span className="text-sm font-medium">{month.month}</span>
                        <div className="flex items-center gap-4">
                          <div className={`text-sm ${month.return >= 0 ? "text-green-500" : "text-red-500"}`}>
                            {month.return >= 0 ? "+" : ""}
                            {month.return}%
                          </div>
                          <div className={`text-sm font-medium ${month.pnl >= 0 ? "text-green-500" : "text-red-500"}`}>
                            {month.pnl >= 0 ? "+" : ""}${month.pnl.toLocaleString()}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="allocation" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Asset Allocation</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <PieChartIcon className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground">Portfolio allocation pie chart</p>
                      <p className="text-sm text-muted-foreground mt-1">Visual breakdown by asset</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Asset Performance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {assetPerformance.map((asset) => (
                    <div key={asset.symbol} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-xs font-bold">
                            {asset.symbol}
                          </div>
                          <span className="font-medium">{asset.symbol}</span>
                          <Badge variant="outline">{asset.risk}</Badge>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-green-500">+{asset.return}%</div>
                          <div className="text-xs text-muted-foreground">+${asset.pnl.toLocaleString()}</div>
                        </div>
                      </div>
                      <Progress value={asset.allocation} className="h-2" />
                      <div className="text-xs text-muted-foreground">{asset.allocation}% allocation</div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="risk" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Risk Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {riskMetrics.map((risk) => (
                    <div key={risk.metric} className="flex justify-between items-center p-3 rounded-lg border">
                      <div>
                        <div className="font-medium">{risk.metric}</div>
                        <div className="text-sm text-muted-foreground">{risk.description}</div>
                      </div>
                      <div className="text-lg font-bold">{risk.value}</div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Risk vs Return</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3Icon className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground">Risk-return scatter plot</p>
                      <p className="text-sm text-muted-foreground mt-1">Asset positioning analysis</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="trading" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Win Rate</CardTitle>
                  <TrendingUpIcon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-500">{performanceMetrics.winRate}%</div>
                  <div className="text-sm text-muted-foreground">Successful trades</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Avg Win</CardTitle>
                  <ArrowUpIcon className="h-4 w-4 text-green-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-500">+{performanceMetrics.avgWin}%</div>
                  <div className="text-sm text-muted-foreground">Per winning trade</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Profit Factor</CardTitle>
                  <DollarSignIcon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{performanceMetrics.profitFactor}</div>
                  <div className="text-sm text-muted-foreground">Gross profit / loss</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Trading Performance Chart</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3Icon className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">Trading performance over time</p>
                    <p className="text-sm text-muted-foreground mt-1">Win/loss ratio and frequency</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  )
}
