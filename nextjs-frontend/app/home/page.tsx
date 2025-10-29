"use client";

import { Sidebar } from "@/components/sidebar";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useEffect, useState } from "react";
import { User } from "lucide-react";

export interface BalanceItem {
  currencySymbol: string;
  balance: number;
}

export interface BalanceResponse {
  success: boolean;
  balanceData: BalanceItem[];
  errorCode?: number;
  msg?: string;
}

const thisWeek = [
  { day: "Oct 02", value: 0 },
  { day: "Oct 03", value: 0 },
  { day: "Oct 04", value: 2 },
  { day: "Oct 05", value: 0 },
  { day: "Oct 06", value: 0 },
  { day: "Oct 07", value: 0 },
  { day: "Oct 08", value: 0 },
];

const lastWeek = [
  { day: "Oct 02", value: 0 },
  { day: "Oct 03", value: 0 },
  { day: "Oct 04", value: 0 },
  { day: "Oct 05", value: 0 },
  { day: "Oct 06", value: 0 },
  { day: "Oct 07", value: 0 },
  { day: "Oct 08", value: 0 },
];

export default function HomePage() {
  const [balances, setBalances] = useState<BalanceItem[]>([]);
  const [username, setUsername] = useState<string>("");

  useEffect(() => {
    async function fetchData() {
      try {
        const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
        const headers = {
          "Content-Type": "application/json",
          ...(token && { "Authorization": `Bearer ${token}` })
        };

        // Fetch balance
        const balanceRes = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/merchant/balance`,
          { method: "GET", headers }
        );

        if (balanceRes.ok) {
          const balanceData = await balanceRes.json();
          if (balanceData.data && Array.isArray(balanceData.data)) {
            setBalances(balanceData.data);
          } else if (balanceData.success && Array.isArray(balanceData.balanceData)) {
            setBalances(balanceData.balanceData);
          }
        }

        // Fetch user profile using same endpoint as profile page
        try {
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/me`, {
            credentials: 'include'
          });
          
          if (res.ok) {
            const data = await res.json();
            if (data.success && data.user) {
              const name = data.user.name || data.user.username || 'User';
              setUsername(name);
              if (typeof window !== 'undefined') {
                localStorage.setItem('username', name);
              }
            }
          }
        } catch (err) {
          console.log('Failed to fetch user profile:', err);
        }
      } catch (err) {
        console.error("Error fetching data:", err);
        setBalances([]);
      }
    }

    fetchData();
  }, []);

  return (
    <div className="flex h-screen bg-background">
      <Sidebar active="Home" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            <GreetingBanner balances={balances} username={username} />
            <PaymentsOverview />
            <TopInsights />
          </div>
        </main>
      </div>
    </div>
  );
}

function GreetingBanner({ balances, username }: { balances: BalanceItem[]; username: string }) {
  const today = new Date().toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  // ✅ Extract USDT and USDC balances
  const usdtBalance = balances.find(b => b.currencySymbol === "USDT")?.balance ?? 0;
  const usdcBalance = balances.find(b => b.currencySymbol === "USDC")?.balance ?? 0;
  const daiBalance = balances.find(b => b.currencySymbol === "DAI")?.balance ?? 0;

  return (
    <div className="rounded-lg p-6 bg-primary text-primary-foreground">
      <div className="text-center">
        <h2 className="text-2xl font-semibold">Hello, {username || "User"}</h2>
        <p className="opacity-90">{today}</p>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {/* ✅ USDT Card */}
        <Card className="bg-background text-foreground p-4">
          <div className="text-sm opacity-80">USDT Balance</div>
          <div className="text-3xl font-semibold mt-1">
            $ {usdtBalance.toFixed(2)}
          </div>
        </Card>

        {/* ✅ USDC Card */}
        <Card className="bg-background text-foreground p-4">
          <div className="text-sm opacity-80">USDC Balance</div>
          <div className="text-3xl font-semibold mt-1">
            $ {usdcBalance.toFixed(2)}
          </div>
        </Card>

        {/* ✅ DAI Card */}
        <Card className="bg-background text-foreground p-4">
          <div className="text-sm opacity-80">DAI Balance</div>
          <div className="text-3xl font-semibold mt-1">
            $ {daiBalance.toFixed(2)}
          </div>
        </Card>

         
      </div>
    </div>
  );
}

function PaymentsOverview() {
  return (
    <Card className="p-0 overflow-hidden">
      <div className="p-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold">Payments Overview</h3>
        <div className="flex items-center gap-2">
          <Input className="w-[230px]" placeholder="02/10/2025 – 08/10/2025" />
          <Select defaultValue="7">
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Last 7 days" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">Today</SelectItem>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-border">
        <div className="p-4">
          <div className="text-sm opacity-80">Collected Amount</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-semibold">$ 2.00</span>
            <span className="text-red-600 text-sm">0%</span>
          </div>
          <div className="text-sm opacity-80 mt-1">
            $2.00 more than the week before
          </div>
        </div>
        <div className="p-4 bg-muted/40">
          <div className="text-sm opacity-80">Refunds</div>
          <div className="mt-1 text-2xl font-semibold">$ 0.00</div>
        </div>
        <div className="p-4 bg-muted/40">
          <div className="text-sm opacity-80">Orders</div>
          <div className="mt-1 text-2xl font-semibold">$ 0.00</div>
        </div>
      </div>

      <div className="p-4">
        <ChartContainer
          config={{
            thisWeek: { label: "This Week", color: "hsl(var(--primary))" },
            lastWeek: {
              label: "Last Week",
              color: "hsl(var(--muted-foreground))",
            },
          }}
          className="h-[300px] w-full"
        >
          <ResponsiveContainer>
            <AreaChart
              data={thisWeek.map((d, i) => ({
                day: d.day,
                thisWeek: d.value,
                lastWeek: lastWeek[i]?.value ?? 0,
              }))}
              margin={{ left: 8, right: 8, top: 8, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="thisWeek"
                stroke="hsl(var(--primary))"
                fill="hsl(var(--primary)/0.15)"
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Area
                type="monotone"
                dataKey="lastWeek"
                stroke="hsl(var(--muted-foreground))"
                fill="hsl(var(--muted-foreground)/0.08)"
                strokeWidth={2}
                dot={false}
              />
              <ChartLegend
                verticalAlign="bottom"
                align="left"
                content={<ChartLegendContent />}
                payload={[
                  {
                    value: "This Week",
                    color: "hsl(var(--primary))",
                    type: "square",
                    dataKey: "thisWeek",
                  },
                  {
                    value: "Last Week",
                    color: "hsl(var(--muted-foreground))",
                    type: "square",
                    dataKey: "lastWeek",
                  },
                ]}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>

        <div className="flex items-center justify-end mt-2">
          <Button variant="link" className="text-primary">
            View collected amount →
          </Button>
        </div>
      </div>
    </Card>
  );
}

function TopInsights() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Top Insights</h3>
        <div className="flex items-center gap-2">
          <Input className="w-[230px]" placeholder="02/10/2025 – 08/10/2025" />
          <Select defaultValue="7">
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Last 7 days" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">Today</SelectItem>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InsightCard
          title="Payment count"
          value="1"
          deltaText="1 more than the week before"
          deltaTone="positive"
        />
        <InsightCard
          title="Payment failure count"
          value="1"
          deltaText="1 more than the week before"
          deltaTone="negative"
        />
        <InsightCard title="Refund count" value="0" />
        <InsightCard title="Refund failure count" value="0" />
      </div>

      <Card className="p-4">
        <div className="text-sm font-medium">Payment method split</div>
        <div className="text-sm opacity-80">Last week</div>
        <div className="mt-4 grid grid-cols-2 gap-4 items-center">
          <div className="text-sm">
            Upl<span className="sr-only">i</span>
          </div>
          <div className="text-right font-medium">$ 2</div>
        </div>
        {/* Simple ring placeholder to echo the screenshot */}
        <div className="mt-6 h-40 w-40 rounded-full border-8 border-primary/20 relative mx-auto">
          <div className="absolute inset-0 rounded-full border-8 border-muted" />
        </div>
      </Card>
    </div>
  );
}

function InsightCard({
  title,
  value,
  deltaText,
  deltaTone = "neutral",
}: {
  title: string;
  value: string;
  deltaText?: string;
  deltaTone?: "neutral" | "positive" | "negative";
}) {
  const tone =
    deltaTone === "positive"
      ? "text-green-600"
      : deltaTone === "negative"
      ? "text-red-600"
      : "text-muted-foreground";

  return (
    <Card className="p-4">
      <div className="text-sm font-medium">
        {title} <span className="text-muted-foreground">i</span>
      </div>
      <div className="text-sm text-muted-foreground">Last week</div>
      <div className="mt-4 text-3xl font-semibold">{value}</div>
      {deltaText ? (
        <div className={`mt-2 text-sm ${tone}`}>▲ {deltaText}</div>
      ) : null}
      <div className="mt-6">
        <Button variant="link" className="text-primary p-0 h-auto">
          View Details →
        </Button>
      </div>
    </Card>
  );
}
