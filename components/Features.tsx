// const features = [
//   {
//     icon: (
//       <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
//         <path d="M14 2C7.373 2 2 7.373 2 14s5.373 12 12 12 12-5.373 12-12S20.627 2 14 2z" stroke="var(--gold)" strokeWidth="1.5"/>
//         <path d="M9 14l4 4 7-7" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//       </svg>
//     ),
//     title: "Calitate Muzeală",
//     description: "Utilizăm cerneali UV premium și suporturi testate pentru durabilitate de peste 75 de ani fără pierdere de culoare.",
//   },
//   {
//     icon: (
//       <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
//         <path d="M14 2l2.5 8.5H25l-7 5.1 2.5 8.5L14 19l-6.5 5.1 2.5-8.5L3 10.5h8.5L14 2z" stroke="var(--gold)" strokeWidth="1.5" strokeLinejoin="round"/>
//       </svg>
//     ),
//     title: "Garanție 30 Zile",
//     description: "Nu ești mulțumit de produs? Returnezi gratuit în 30 de zile și primești banii înapoi fără întrebări.",
//   },
//   {
//     icon: (
//       <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
//         <rect x="2" y="6" width="24" height="16" rx="2" stroke="var(--gold)" strokeWidth="1.5"/>
//         <path d="M8 14h12M8 10h6M8 18h9" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round"/>
//       </svg>
//     ),
//     title: "Producție în România",
//     description: "Printăm și producem în atelierele noastre din România. Susținem economia locală și reducem amprenta de carbon.",
//   },
//   {
//     icon: (
//       <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
//         <path d="M4 16l4-4 4 4 5-8 4 6" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//         <path d="M2 22h24" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round"/>
//       </svg>
//     ),
//     title: "Previzualizare Gratuită",
//     description: "Simulăm cum va arăta printul în camera ta înainte de comandă. Servicing gratuit pentru orice ajustare.",
//   },
//   {
//     icon: (
//       <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
//         <path d="M14 2L4 7v8c0 5.25 4.3 10.16 10 11 5.7-.84 10-5.75 10-11V7L14 2z" stroke="var(--gold)" strokeWidth="1.5" strokeLinejoin="round"/>
//         <path d="M10 14l3 3 6-6" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//       </svg>
//     ),
//     title: "Ambalare Securizată",
//     description: "Fiecare print este ambalat în tuburi rigide sau cutii cu colțare speciale pentru protecție maximă în transport.",
//   },
//   {
//     icon: (
//       <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
//         <path d="M2 14h4l3-9 5 18 4-11 2 5 4-3 2 0" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//       </svg>
//     ),
//     title: "Livrare Express",
//     description: "Opțiune de livrare în 24 de ore pe orice adresă din România. Urmărire colet în timp real prin SMS și email.",
//   },
// ];

// export default function Features() {
//   return (
//     <section className="py-20 lg:py-28 bg-[var(--cream)]">
//       <div className="max-w-7xl mx-auto px-6 lg:px-12">
//         {/* Header */}
//         <div className="text-center mb-14 max-w-2xl mx-auto">
//           <div className="flex items-center justify-center gap-4 mb-5">
//             <span className="gold-line" style={{ marginLeft: "auto" }} />
//             <span className="section-label">De ce PrintWall</span>
//             <span className="gold-line" style={{ marginRight: "auto" }} />
//           </div>
//           <h2
//             style={{
//               fontFamily: "var(--font-cormorant)",
//               fontSize: "clamp(32px, 4.5vw, 54px)",
//               fontWeight: 300,
//               lineHeight: 1.1,
//               color: "var(--charcoal)",
//             }}
//           >
//             Angajamentul nostru față de{" "}
//             <em style={{ fontStyle: "italic", color: "var(--gold)" }}>excelență</em>
//           </h2>
//         </div>

//         {/* Features grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[rgba(28,25,23,0.08)]">
//           {features.map((feat, i) => (
//             <div
//               key={i}
//               className="group p-8 lg:p-10 bg-[var(--cream)] hover:bg-[var(--cream-dark)] transition-colors duration-300"
//             >
//               <div className="mb-5 transition-transform duration-300 group-hover:-translate-y-1">
//                 {feat.icon}
//               </div>
//               <h3
//                 style={{
//                   fontFamily: "var(--font-cormorant)",
//                   fontSize: "22px",
//                   fontWeight: 500,
//                   color: "var(--charcoal)",
//                   marginBottom: "10px",
//                   lineHeight: 1.2,
//                 }}
//               >
//                 {feat.title}
//               </h3>
//               <p
//                 style={{
//                   fontFamily: "var(--font-dm-sans)",
//                   fontSize: "13px",
//                   fontWeight: 300,
//                   lineHeight: 1.75,
//                   color: "var(--warm-gray)",
//                 }}
//               >
//                 {feat.description}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
