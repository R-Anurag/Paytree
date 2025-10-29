// DELETE LATER

// "use client"

// import { Badge } from "@/components/ui/badge"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Separator } from "@/components/ui/separator"
// import { CheckCircle2, ArrowLeft } from "lucide-react"
// import Link from "next/link"

// type Props = {
//   id: string
// }

// const MOCK = {
//   amount: "$ 1.95",
//   status: "Processed",
//   createdAt: "Tue Oct 7, 01:43pm",
//   payment: "$ 2.00",
//   tax: "$ 0.00",
//   fee: "$ 0.05",
//   net: "$ 1.95",
//   utr: "CB0097672491",
// }

// export function SettlementDetails({ id }: Props) {
//   return (
//     <div className="flex">
//       {/* Left column spacing handled by container outside */}
//       <div className="flex-1 space-y-6">
//         <div>
//           <Link href="/settlements" className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
//             <ArrowLeft className="h-4 w-4" /> Go Back
//           </Link>
//         </div>

//         <Card>
//           <CardContent className="flex items-center justify-between py-6">
//             <div className="flex items-center gap-4">
//               <div className="grid h-10 w-10 place-items-center rounded-md bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
//                 <CheckCircle2 className="h-6 w-6" />
//               </div>
//               <div>
//                 <div className="flex items-center gap-3">
//                   <div className="text-3xl font-semibold">{MOCK.amount}</div>
//                   <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
//                     {MOCK.status}
//                   </Badge>
//                 </div>
//                 <div className="text-sm text-muted-foreground">Created on {MOCK.createdAt}</div>
//               </div>
//             </div>
//             {/* right space reserved */}
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader>
//             <CardTitle className="text-base">Gross settlement</CardTitle>
//           </CardHeader>
//           <CardContent className="pb-0">
//             <div className="flex items-center justify-between py-2">
//               <div className="flex items-center gap-2">
//                 <span>Payment</span>
//               </div>
//               <div className="text-emerald-600 dark:text-emerald-300">{MOCK.payment}</div>
//             </div>
//           </CardContent>
//           <Separator />
//           <CardHeader>
//             <CardTitle className="text-base">Deductions</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="flex items-center justify-between py-2">
//               <span>Tax</span>
//               <div className="text-destructive">$ 0.00</div>
//             </div>
//             <div className="flex items-center justify-between py-2">
//               <span>Fee</span>
//               <div className="text-destructive">{MOCK.fee}</div>
//             </div>
//             <Separator className="my-2" />
//             <div className="flex items-center justify-between py-1 font-medium">
//               <span>Net settlements</span>
//               <span>{MOCK.net}</span>
//             </div>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader>
//             <CardTitle className="text-base">Details</CardTitle>
//           </CardHeader>
//           <CardContent className="space-y-4">
//             <div className="flex items-center justify-between">
//               <span className="text-muted-foreground">Settlement ID</span>
//               <span className="font-mono text-sm">{id}</span>
//             </div>
//             <div className="flex items-center justify-between">
//               <span className="text-muted-foreground">UTR number</span>
//               <span className="font-mono text-sm">{MOCK.utr}</span>
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       {/* Right column: Timeline */}
//       <div className="w-full max-w-sm pl-6">
//         <Card>
//           <CardHeader>
//             <CardTitle>Timeline</CardTitle>
//           </CardHeader>
//           <CardContent className="space-y-6">
//             <TimelineItem title="Settlement created" subtitle="Tue, Oct 7, 2025 1:43 PM" />
//             <TimelineItem
//               title="Settlement processed"
//               description="We have successfully processed the settlement. It may take 2–3 hours for the funds to reflect in your bank account. If the money has still not been deposited after this time, please contact your bank using the UTR number (CB0097672491)."
//             />
//             <TimelineItem
//               title="Money deposited in bank account"
//               description={`Net amount: ${MOCK.net}\nUTR number: ${MOCK.utr}`}
//             />
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   )
// }

// function TimelineItem({
//   title,
//   subtitle,
//   description,
// }: {
//   title: string
//   subtitle?: string
//   description?: string
// }) {
//   return (
//     <div className="flex gap-3">
//       <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600 dark:text-emerald-300" />
//       <div className="space-y-1">
//         <div className="font-medium">{title}</div>
//         {subtitle && <div className="text-sm text-muted-foreground">{subtitle}</div>}
//         {description && <p className="text-sm text-muted-foreground whitespace-pre-line">{description}</p>}
//       </div>
//     </div>
//   )
// }
