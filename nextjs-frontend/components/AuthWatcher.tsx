// "use client";

// import { useEffect, useRef } from "react";
// import { useRouter } from "next/navigation";

// export default function AuthWatcher() {
//   const router = useRouter();
//   const redirecting = useRef(false);

//   useEffect(() => {
//     const verifySession = async () => {
//       try {
//         const res = await fetch("/frontend-api/auth/me", {
//           method: "GET",
//           credentials: "include",
//         });

//         if (!res.ok && !redirecting.current) {
//           redirecting.current = true;
//           router.replace("/login");
//         }
//       } catch (err) {
//         if (!redirecting.current) {
//           redirecting.current = true;
//           router.replace("/login");
//         }
//       }
//     };

//     // Run after hydration
//     const initial = setTimeout(verifySession, 500);

//     // Silent recheck every 45 seconds
//     const interval = setInterval(verifySession, 45_000);

//     return () => {
//       clearTimeout(initial);
//       clearInterval(interval);
//     };
//   }, [router]);

//   return null;
// }
