// "use client"

// import { useState } from "react"
// import { Sidebar } from "@/components/sidebar"
// import { Header } from "@/components/header"
// import { SettlementsOverview } from "@/components/settlements-overview"
// import { SettlementsTable } from "@/components/settlements-table"
// import { OndemandPanel } from "@/components/ondemand-panel"
// import { Button } from "@/components/ui/button"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { Input } from "@/components/ui/input"
// import { Calendar } from "lucide-react"

// export default function SettlementsPage() {
//   const [activeTab, setActiveTab] = useState<"settlements" | "ondemand">("settlements")

//   return (
//     <div className="flex h-screen bg-background">
//       <Sidebar active="Settlements" />

//       <div className="flex-1 flex flex-col overflow-hidden">
//         <Header />

//         <main className="flex-1 overflow-y-auto">
//           <div className="p-6 space-y-6">
//             <SettlementsOverview />

//             {/* Tabs */}
//             <div className="border-b border-border">
//               <div className="flex gap-8">
//                 <button
//                   onClick={() => setActiveTab("settlements")}
//                   className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
//                     activeTab === "settlements"
//                       ? "border-primary text-primary"
//                       : "border-transparent text-muted-foreground hover:text-foreground"
//                   }`}
//                 >
//                   Settlements
//                 </button>
//                 <button
//                   onClick={() => setActiveTab("ondemand")}
//                   className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
//                     activeTab === "ondemand"
//                       ? "border-primary text-primary"
//                       : "border-transparent text-muted-foreground hover:text-foreground"
//                   }`}
//                 >
//                   Ondemand Settlements
//                 </button>
//               </div>
//             </div>

//             {activeTab === "settlements" ? (
//               <>
//                 {/* Filters */}
//                 <div className="flex flex-wrap gap-3 items-center">
//                   <div className="flex items-center gap-2">
//                     <Calendar className="h-4 w-4 text-muted-foreground" />
//                     <Select defaultValue="all">
//                       <SelectTrigger className="w-[160px] bg-secondary">
//                         <SelectValue placeholder="Duration" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectItem value="all">All Time</SelectItem>
//                         <SelectItem value="7d">Last 7 days</SelectItem>
//                         <SelectItem value="30d">Last 30 days</SelectItem>
//                         <SelectItem value="90d">Last 90 days</SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>

//                   <Input placeholder="UTR number" className="w-[200px]" />
//                   <Input placeholder="Settlement ID" className="w-[220px]" />

//                   <Select defaultValue="all">
//                     <SelectTrigger className="w-[140px] bg-secondary">
//                       <SelectValue placeholder="Status" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="all">All</SelectItem>
//                       <SelectItem value="processed">Processed</SelectItem>
//                       <SelectItem value="pending">Pending</SelectItem>
//                       <SelectItem value="failed">Failed</SelectItem>
//                     </SelectContent>
//                   </Select>

//                   <div className="flex gap-2">
//                     <Button>Search</Button>
//                     <Button variant="secondary">Clear</Button>
//                   </div>
//                 </div>

//                 <SettlementsTable />
//               </>
//             ) : (
//               <OndemandPanel />
//             )}
//           </div>
//         </main>
//       </div>
//     </div>
//   )
// }
