export type KinshipEntry = { relative: string; callThem: string; north?: string; callYourself: string; example: string; tip: string };

export const kinshipEntries: KinshipEntry[] = [
  { relative: "Her mother", callThem: "Má", north: "Mẹ", callYourself: "con", example: "Con chào Má.", tip: "Con is the respectful family word for yourself with parents." },
  { relative: "Her father", callThem: "Ba", north: "Bố", callYourself: "con", example: "Con chào Ba.", tip: "Use Ba in the South; keep con even once you are close." },
  { relative: "Her grandmother", callThem: "Bà", callYourself: "con (or cháu)", example: "Con chào Bà.", tip: "Cháu is also natural when you want to stress the grandchild generation." },
  { relative: "Her grandfather", callThem: "Ông", callYourself: "con (or cháu)", example: "Con chào Ông.", tip: "With Ông, slow and warm beats elaborate grammar." },
  { relative: "Her older brother", callThem: "anh", callYourself: "em", example: "Em chào anh.", tip: "If he is older, you become em—even as the future brother-in-law." },
  { relative: "Her older sister", callThem: "chị", callYourself: "em", example: "Em chào chị.", tip: "Chị is the respectful word for an older sister." },
  { relative: "Her younger brother", callThem: "em", callYourself: "anh", example: "Anh chào em.", tip: "As the older male, you are anh to a younger sibling." },
  { relative: "Her younger sister", callThem: "em", callYourself: "anh", example: "Anh chào em.", tip: "Em works for a younger brother or sister." },
  { relative: "Her parent’s older sibling", callThem: "bác", callYourself: "con", example: "Con chào bác.", tip: "Bác is for an older aunt or uncle in the parent generation." },
  { relative: "Her father’s younger brother", callThem: "chú", callYourself: "con", example: "Con chào chú.", tip: "Chú is specifically Dad’s younger brother." },
  { relative: "Her father’s sister", callThem: "cô", callYourself: "con", example: "Con chào cô.", tip: "Cô is Dad’s sister; use con for yourself." },
  { relative: "Her mother’s younger brother", callThem: "cậu", callYourself: "con", example: "Con chào cậu.", tip: "Cậu is Mum’s younger brother." },
  { relative: "Her mother’s sister", callThem: "dì", callYourself: "con", example: "Con chào dì.", tip: "Dì is Mum’s sister in Southern family speech." },
  { relative: "Her (your younger partner)", callThem: "em", callYourself: "anh", example: "Anh chào em.", tip: "With a younger partner, you are anh and she is em." },
];
