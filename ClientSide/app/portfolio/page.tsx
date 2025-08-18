"use client"

import { MainLayout } from "../Components/layout/main-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  ArrowUpIcon,
  ArrowDownIcon,
  PlusIcon,
  DownloadIcon,
  RefreshCwIcon,
  PieChartIcon,
  TrendingUpIcon,
  DollarSignIcon,
} from "lucide-react"

export default function Portfolio() {
  const portfolioData = {
    totalBalance: 125847.32,
    totalPnL: 12847.32,
    pnlPercentage: 11.35,
    totalInvested: 113000,
    assets: [
      {
        symbol: "BTC",
        name: "Bitcoin",
        amount: 2.5,
        value: 87500,
        price: 35000,
        change: 2.5,
        allocation: 69.5,
        avgBuyPrice: 32000,
        pnl: 7500,
      },
      {
        symbol: "ETH",
        name: "Ethereum",
        amount: 15.2,
        value: 30400,
        price: 2000,
        change: -1.2,
        allocation: 24.2,
        avgBuyPrice: 1800,
        pnl: 3040,
      },
      {
        symbol: "ADA",
        name: "Cardano",
        amount: 5000,
        value: 2500,
        price: 0.5,
        change: 5.8,
        allocation: 2.0,
        avgBuyPrice: 0.45,
        pnl: 250,
      },
      {
        symbol: "SOL",
        name: "Solana",
        amount: 50,
        value: 5000,
        price: 100,
        change: 3.2,
        allocation: 4.0,
        avgBuyPrice: 90,
        pnl: 500,
      },
    ],
  }

  const performanceData = [
    { period: "1D", value: "+2.31%", amount: "+$2,847" },
    { period: "1W", value: "+8.45%", amount: "+$9,847" },
    { period: "1M", value: "+15.23%", amount: "+$16,234" },
    { period: "3M", value: "+28.67%", amount: "+$28,234" },
    { period: "1Y", value: "+145.89%", amount: "+$67,234" },
    { period: "ALL", value: "+234.56%", amount: "+$89,234" },
  ]

  return (
    <MainLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Portfolio</h1>
            <p className="text-muted-foreground">Track and manage your cryptocurrency investments</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <RefreshCwIcon className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button variant="outline">
              <DownloadIcon className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button>
              <PlusIcon className="h-4 w-4 mr-2" />
              Add Asset
            </Button>
          </div>
        </div>

        {/* Portfolio Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Value</CardTitle>
              <DollarSignIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${portfolioData.totalBalance.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">
                Invested: ${portfolioData.totalInvested.toLocaleString()}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total P&L</CardTitle>
              <TrendingUpIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">+${portfolioData.totalPnL.toLocaleString()}</div>
              <div className="text-sm text-green-500">+{portfolioData.pnlPercentage}%</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Best Performer</CardTitle>
              <ArrowUpIcon className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">ADA</div>
              <div className="text-sm text-green-500">+5.8% today</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Assets</CardTitle>
              <PieChartIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{portfolioData.assets.length}</div>
              <div className="text-sm text-muted-foreground">Active positions</div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="holdings" className="space-y-6">
          <TabsList>
            <TabsTrigger value="holdings">Holdings</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="allocation">Allocation</TabsTrigger>
          </TabsList>

          <TabsContent value="holdings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Current Holdings</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Asset</TableHead>
                      <TableHead>Holdings</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Value</TableHead>
                      <TableHead>24h Change</TableHead>
                      <TableHead>Avg Buy Price</TableHead>
                      <TableHead>P&L</TableHead>
                      <TableHead>Allocation</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {portfolioData.assets.map((asset) => (
                      <TableRow key={asset.symbol}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-xs font-bold">
                              {asset.symbol}
                            </div>
                            <div>
                              <div className="font-medium">{asset.symbol}</div>
                              <div className="text-sm text-muted-foreground">{asset.name}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {asset.amount} {asset.symbol}
                        </TableCell>
                        <TableCell>${asset.price.toLocaleString()}</TableCell>
                        <TableCell className="font-medium">${asset.value.toLocaleString()}</TableCell>
                        <TableCell>
                          <div className={`flex items-center ${asset.change >= 0 ? "text-green-500" : "text-red-500"}`}>
                            {asset.change >= 0 ? (
                              <ArrowUpIcon className="h-4 w-4 mr-1" />
                            ) : (
                              <ArrowDownIcon className="h-4 w-4 mr-1" />
                            )}
                            {Math.abs(asset.change)}%
                          </div>
                        </TableCell>
                        <TableCell>${asset.avgBuyPrice.toLocaleString()}</TableCell>
                        <TableCell className="text-green-500 font-medium">+${asset.pnl.toLocaleString()}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={asset.allocation} className="w-16 h-2" />
                            <span className="text-sm">{asset.allocation}%</span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Performance Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                  {performanceData.map((perf) => (
                    <div key={perf.period} className="text-center p-4 rounded-lg border">
                      <div className="text-sm text-muted-foreground">{perf.period}</div>
                      <div className="text-lg font-bold text-green-500">{perf.value}</div>
                      <div className="text-sm text-muted-foreground">{perf.amount}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Portfolio Chart</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <TrendingUpIcon className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">Portfolio performance chart</p>
                    <p className="text-sm text-muted-foreground mt-1">Interactive chart would be implemented here</p>
                  </div>
                </div>
              </CardContent>
            </Card>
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
                      <p className="text-muted-foreground">Pie chart visualization</p>
                      <p className="text-sm text-muted-foreground mt-1">Shows portfolio distribution</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Allocation Breakdown</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {portfolioData.assets.map((asset) => (
                    <div key={asset.symbol} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-primary rounded-full"></div>
                          <span className="font-medium">{asset.symbol}</span>
                        </div>
                        <span className="text-sm font-medium">{asset.allocation}%</span>
                      </div>
                      <Progress value={asset.allocation} className="h-2" />
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>${asset.value.toLocaleString()}</span>
                        <span>
                          {asset.amount} {asset.symbol}
                        </span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  )
}
