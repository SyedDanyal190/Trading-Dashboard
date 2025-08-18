"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  BarChart3Icon,
  WalletIcon,
  TrendingUpIcon,
  DollarSignIcon,
  BellIcon,
  SettingsIcon,
  XIcon,
  PieChartIcon,
  NewspaperIcon,
  ShieldIcon,
  HelpCircleIcon,
  CreditCardIcon,
  HistoryIcon,
  BookOpenIcon,
  UserIcon,
  LogOutIcon,
} from "lucide-react"

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname()

  const navigation = [
    { name: "Dashboard", href: "/", icon: BarChart3Icon },
    { name: "Portfolio", href: "/portfolio", icon: WalletIcon },
    { name: "Markets", href: "/markets", icon: TrendingUpIcon },
    { name: "Trade", href: "/trade", icon: DollarSignIcon },
    { name: "Orders", href: "/orders", icon: BookOpenIcon },
    { name: "History", href: "/history", icon: HistoryIcon },
    { name: "Analytics", href: "/analytics", icon: PieChartIcon },
    { name: "News", href: "/news", icon: NewspaperIcon },
    { name: "Wallet", href: "/wallet", icon: CreditCardIcon },
    { name: "Security", href: "/security", icon: ShieldIcon },
    { name: "Alerts", href: "/alerts", icon: BellIcon, badge: "3" },
    { name: "Settings", href: "/settings", icon: SettingsIcon },
    { name: "Help", href: "/help", icon: HelpCircleIcon },
  ]

  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />}

      {/* Sidebar */}
      <div
        className={`${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } fixed inset-y-0 left-0 z-50 w-64 bg-card border-r transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}
      >
        <div className="flex items-center justify-between p-6 border-b">
          <h1 className="text-2xl font-bold text-primary">CryptoTrade Pro</h1>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={onClose}>
            <XIcon className="h-6 w-6" />
          </Button>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link key={item.name} href={item.href}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className="w-full justify-start"
                  onClick={() => onClose()}
                >
                  <item.icon className="mr-3 h-4 w-4" />
                  {item.name}
                  {item.badge && (
                    <Badge variant="destructive" className="ml-auto">
                      {item.badge}
                    </Badge>
                  )}
                </Button>
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-medium">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">John Doe</p>
              <p className="text-xs text-muted-foreground truncate">john@example.com</p>
            </div>
          </div>
          <div className="flex gap-2 mt-3">
            <Button variant="ghost" size="sm" className="flex-1">
              <UserIcon className="h-4 w-4 mr-2" />
              Profile
            </Button>
            <Button variant="ghost" size="sm" className="flex-1">
              <LogOutIcon className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
