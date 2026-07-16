export const tetDinnerMission = {
  id: "tet-dinner-01",
  title: "First Tết dinner with Má",
  duration: "5 min",
  scene: "The house is full, dinner is on the table, and Má turns to welcome you.",
  phrases: [
    {
      vietnamese: "Con chào Má.",
      pronunciation: "con chow mah",
      meaning: "Hello, Má.",
      note: "A warm, respectful hello to your mother-in-law.",
      commonMistakes: ["Keep Má rising at the end — not a flat 'ma'.", "Use con, the respectful family word for yourself."],
    },
    {
      vietnamese: "Con rất vui được gặp Má.",
      pronunciation: "con zut voy duoc gap mah",
      meaning: "I’m very happy to meet you.",
      note: "A perfect first sentence at the table.",
      commonMistakes: ["Let rất be short and crisp.", "Don’t rush gặp; Má will understand an imperfect attempt."],
    },
    {
      vietnamese: "Món này ngon quá, Má ơi.",
      pronunciation: "mon nyee ngon kwa, mah oy",
      meaning: "This dish is so delicious, Má.",
      note: "Vietnamese mothers reliably appreciate this one.",
      commonMistakes: ["Ngon ends softly, not like English 'gone'.", "Quá rises slightly at the end."],
    },
  ],
};

export const tetDinnerDialogue = [
  { prompt: "Con chào Má.", reply: "Má chào con! Má rất vui con đến ăn Tết với gia đình.", english: "Hello, dear! I’m so happy you came to celebrate Tết with the family.", correction: "Lovely. Say it once more whenever you’re ready: Con chào Má.", nextPrompt: "Con rất vui được gặp Má." },
  { prompt: "Con rất vui được gặp Má.", reply: "Má cũng rất vui được gặp con. Con nói dễ thương quá!", english: "I’m very happy to meet you too. You speak so sweetly!", correction: "Beautiful. Try the food compliment next.", nextPrompt: "Món này ngon quá, Má ơi." },
  { prompt: "Món này ngon quá, Má ơi.", reply: "Cảm ơn con! Con ăn nhiều vào nha. Hôm nay con là người nhà rồi.", english: "Thank you, dear! Eat lots, okay? Today you’re family now.", correction: "You did it. Má understood every word.", nextPrompt: null },
] as const;

export const tetDinnerGreeting = {
  vietnamese: "Má chào con! Má rất vui con đến ăn Tết với gia đình. Con nói thử: Con chào Má.",
  english: "Hello, dear! I’m so happy you came for Tết with the family. Try saying: Con chào Má (Hello, Má).",
} as const;
