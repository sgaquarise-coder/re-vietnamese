export type Phrase = { vietnamese: string; pronunciation: string; meaning: string; note: string; naturalNote: string; commonMistakes: string[] };
export type DialogueTurn = { prompt: string; reply: string; replyEn: string; correction: string; nextPrompt: string | null };
export type Scenario = { speaker: { name: string; avatar: string }; mission: { id: string; title: string; duration: string; scene: string; phrases: Phrase[] }; greeting: { vietnamese: string; english: string }; dialogue: DialogueTurn[] };
type Turn = Omit<Phrase, "commonMistakes"> & { reply: string; replyEn: string; correction?: string };

const registerNote = (text: string) => {
  if (text === "Con chào Má.") return "Respectful and correct for greeting an elder — real families keep ‘con’. Once you’re close, people often just say ‘Má ơi’ or ‘Con mới về nè Má’.";
  if (/^Dạ/.test(text)) return "Dạ is a warm Southern softener before an elder. Keep it in; it makes a short answer sound caring rather than abrupt.";
  if (/ạ\?$/.test(text)) return "Ạ is a polite sentence-ending softener. Use it with Ông Bà or elders; it sounds gentle, not stiff.";
  if (/nha|ơi/.test(text)) return "Nha and ơi soften the line in everyday Southern speech. They make warmth audible without making the sentence less respectful.";
  if (/mời/.test(text)) return "Xin mời/mời is the natural respectful way to invite an elder to eat or toast — keep it even once the family feels close.";
  if (/con/.test(text)) return "Keep con for yourself with Ba Má and elders. It is the natural family register, not textbook formality.";
  return "Say this warmly and a little slowly. With family, a relaxed smile and gentle ending sound more natural than perfect grammar.";
};

const makeScenario = (id: string, title: string, scene: string, speaker: Scenario["speaker"], greeting: Scenario["greeting"], turns: Omit<Turn, "naturalNote">[]): Scenario => ({
  speaker,
  mission: { id, title, duration: "5 min", scene, phrases: turns.map(({ reply, replyEn, correction, ...phrase }) => ({ ...phrase, naturalNote: registerNote(phrase.vietnamese), commonMistakes: ["Go slowly; clear tones matter more than speed.", "A warm, imperfect attempt is always welcome."] })) },
  greeting,
  dialogue: turns.map((turn, index) => ({ prompt: turn.vietnamese, reply: turn.reply, replyEn: turn.replyEn, correction: turn.correction || "Dễ thương quá. Cứ nói chậm thôi con.", nextPrompt: turns[index + 1]?.vietnamese || null })),
});

export const scenarios: Scenario[] = [
  makeScenario("tet-dinner-01", "First Tết dinner with Má", "The house is full, dinner is on the table, and Má turns to welcome you.", { name: "Má", avatar: "M" }, { vietnamese: "Má chào con! Má rất vui con đến ăn Tết với gia đình. Con nói thử: Con chào Má.", english: "Hello, dear! I’m so happy you came for Tết with the family. Try saying: Con chào Má (Hello, Má)." }, [
    { vietnamese: "Con chào Má.", pronunciation: "con chow mah", meaning: "Hello, Má.", note: "A warm, respectful hello to your mother-in-law.", reply: "Má chào con! Má rất vui con đến ăn Tết với gia đình.", replyEn: "Hello, dear! I’m so happy you came to celebrate Tết with the family." },
    { vietnamese: "Con rất vui được gặp Má.", pronunciation: "con zut voy duoc gap mah", meaning: "I’m very happy to meet you.", note: "A perfect first sentence at the table.", reply: "Má cũng rất vui được gặp con. Con nói dễ thương quá!", replyEn: "I’m very happy to meet you too. You speak so sweetly!" },
    { vietnamese: "Món này ngon quá, Má ơi.", pronunciation: "mon nyee ngon kwa, mah oy", meaning: "This dish is so delicious, Má.", note: "An excellent first dinner compliment.", reply: "Cảm ơn con! Con ăn nhiều vào nha. Hôm nay con là người nhà rồi.", replyEn: "Thank you, dear! Eat lots, okay? Today you’re family now." },
  ]),
  makeScenario("meet-ba", "Meeting Ba for the first time", "Ba opens the door and offers you a seat.", { name: "Ba", avatar: "B" }, { vietnamese: "Ba chào con. Vào nhà ngồi đi con.", english: "Hello, dear. Come in and have a seat." }, [
    { vietnamese: "Con chào Ba.", pronunciation: "con chow bah", meaning: "Hello, Ba.", note: "Use con when speaking respectfully to Ba.", reply: "Ba chào con. Đi đường có mệt không?", replyEn: "Hello, dear. Was the trip tiring?" },
    { vietnamese: "Dạ, con không mệt lắm.", pronunciation: "yah, con khong met lum", meaning: "No, I’m not very tired.", note: "Dạ makes this gentle and respectful.", reply: "Vậy thì tốt. Con uống nước nha.", replyEn: "That’s good. Have some water." },
    { vietnamese: "Dạ, con cảm ơn Ba.", pronunciation: "yah, con cam un bah", meaning: "Thank you, Ba.", note: "Simple gratitude goes a long way.", reply: "Không có gì con. Cứ tự nhiên như ở nhà.", replyEn: "You’re welcome. Make yourself at home." },
  ]),
  makeScenario("sunday-lunch", "Sunday family lunch", "The table is lively and Má asks about your week.", { name: "Má", avatar: "M" }, { vietnamese: "Cuối tuần con làm gì vậy?", english: "What did you do this weekend?" }, [
    { vietnamese: "Cuối tuần con làm việc một chút.", pronunciation: "cooy twun con lam vyek moat choot", meaning: "I worked a little this weekend.", note: "A simple small-talk answer.", reply: "Con siêng quá. Có nghỉ ngơi không?", replyEn: "You’re so hardworking. Did you get to rest?" },
    { vietnamese: "Dạ có, con cũng nghỉ ngơi.", pronunciation: "yah kaw, con coong nwee ngoy", meaning: "Yes, I rested too.", note: "Keep dạ soft at the start.", reply: "Vậy là tốt rồi.", replyEn: "That’s good then." },
    { vietnamese: "Hôm nay mọi người khỏe không?", pronunciation: "home nyee moy ngwoy kweh khong", meaning: "Is everyone well today?", note: "Turn the warmth back to the family.", reply: "Mọi người khỏe. Cảm ơn con hỏi.", replyEn: "Everyone is well. Thank you for asking." },
  ]),
  makeScenario("kitchen-help", "Helping Má in the kitchen", "Má is carrying bowls from the kitchen before lunch.", { name: "Má", avatar: "M" }, { vietnamese: "Má làm gần xong rồi.", english: "I’m almost finished cooking." }, [
    { vietnamese: "Để con giúp Má.", pronunciation: "day con zoop mah", meaning: "Let me help you, Má.", note: "Offer once, warmly, without insisting.", reply: "Con dễ thương quá. Con để cái này lên bàn giúp Má.", replyEn: "You’re so sweet. Put this on the table for me." },
    { vietnamese: "Dạ, món này thơm quá.", pronunciation: "yah, mon nyee tum kwa", meaning: "This dish smells so good.", note: "A natural compliment while helping.", reply: "Cảm ơn con. Lát nữa ăn nhiều nha.", replyEn: "Thank you. Eat lots in a little while." },
    { vietnamese: "Má nấu ăn ngon quá.", pronunciation: "mah now un ngon kwa", meaning: "You cook so deliciously, Má.", note: "One of the safest family compliments.", reply: "Nghe con nói Má vui lắm.", replyEn: "Hearing you say that makes me very happy." },
  ]),
  makeScenario("li-xi", "Giving lì xì at Tết", "You offer a red envelope to an elder with both hands.", { name: "Má", avatar: "M" }, { vietnamese: "Tết này con vui quá.", english: "I’m so happy this Tết." }, [
    { vietnamese: "Con chúc Má năm mới vui vẻ.", pronunciation: "con chook mah num moy voy veh", meaning: "I wish you a happy new year, Má.", note: "A classic Tết wish.", reply: "Cảm ơn con. Má cũng chúc con nhiều may mắn.", replyEn: "Thank you. I also wish you lots of luck." },
    { vietnamese: "Con biếu Má lì xì.", pronunciation: "con byew mah lee see", meaning: "I’m giving you a lucky envelope, Má.", note: "Biếu is respectful for giving to an elder.", reply: "Trời ơi, con khách sáo quá.", replyEn: "Oh my, you’re too kind." },
    { vietnamese: "Con chúc Ba mạnh khỏe.", pronunciation: "con chook bah mang kweh", meaning: "I wish Ba good health.", note: "Health is a warm, safe wish for Ba.", reply: "Ba cảm ơn con nhiều.", replyEn: "Ba thanks you very much." },
  ]),
  makeScenario("engagement-toast", "A toast at the engagement", "Glasses are raised at the đám hỏi.", { name: "Ba Má", avatar: "B" }, { vietnamese: "Hôm nay là ngày vui của gia đình.", english: "Today is a happy day for the family." }, [
    { vietnamese: "Con xin mời Ba Má một ly.", pronunciation: "con seen moy bah mah moat lee", meaning: "May I invite Ba and Má to a toast.", note: "Xin mời is polite before a toast.", reply: "Ừ, con nói đi.", replyEn: "Yes, go ahead." },
    { vietnamese: "Con rất vui được làm người nhà.", pronunciation: "con zut voy duoc lam ngwoy nyah", meaning: "I’m very happy to become family.", note: "Short and heartfelt is best.", reply: "Gia đình cũng vui có con.", replyEn: "The family is happy to have you too." },
    { vietnamese: "Con cảm ơn Ba Má.", pronunciation: "con cam un bah mah", meaning: "Thank you, Ba and Má.", note: "Finish simply and sincerely.", reply: "Cảm ơn con. Chúc hai đứa hạnh phúc.", replyEn: "Thank you. Wishing you two happiness." },
  ]),
  makeScenario("marriage-intentions", "Talking to Ba about marriage", "Ba asks what you hope for with his daughter.", { name: "Ba", avatar: "B" }, { vietnamese: "Ba muốn nghe con nói thật lòng.", english: "Ba wants to hear you speak honestly." }, [
    { vietnamese: "Con thương cô ấy nhiều lắm.", pronunciation: "con tuung co ay nyew lum", meaning: "I love her very much.", note: "Con is respectful; cô ấy means she/her.", reply: "Ba biết con thương nó.", replyEn: "Ba knows you love her." },
    { vietnamese: "Con sẽ chăm sóc cô ấy.", pronunciation: "con say chum sok co ay", meaning: "I will take care of her.", note: "A clear promise, without grand words.", reply: "Nghe con nói Ba yên tâm.", replyEn: "Hearing you say that puts Ba at ease." },
    { vietnamese: "Con mong Ba Má thương con.", pronunciation: "con mong bah mah tuung con", meaning: "I hope Ba and Má will care for me.", note: "Warm and humble.", reply: "Ba Má thương con mà.", replyEn: "Ba and Má care about you." },
  ]),
  makeScenario("meet-grandparents", "Meeting Ông Bà", "You are introduced to her grandparents at home.", { name: "Ông Bà", avatar: "ÔB" }, { vietnamese: "Ông Bà chào cháu.", english: "Grandpa and Grandma say hello to you." }, [
    { vietnamese: "Cháu chào Ông Bà.", pronunciation: "chow chow ong bah", meaning: "Hello, Grandpa and Grandma.", note: "Use cháu for yourself with grandparents.", reply: "Ừ, cháu ngoan quá.", replyEn: "Yes, you’re so well-mannered." },
    { vietnamese: "Cháu rất vui được gặp Ông Bà.", pronunciation: "chow zut voy duoc gap ong bah", meaning: "I’m very happy to meet you both.", note: "A safe, respectful first line.", reply: "Ông Bà cũng vui gặp cháu.", replyEn: "Grandpa and Grandma are happy to meet you too." },
    { vietnamese: "Ông Bà khỏe không ạ?", pronunciation: "ong bah kweh khong ah", meaning: "Are you both well?", note: "Ạ adds respect at the end.", reply: "Ông Bà khỏe. Cảm ơn cháu.", replyEn: "We’re well. Thank you, dear." },
  ]),
  makeScenario("younger-siblings", "Chatting with younger siblings", "Her younger brother and sister sit beside you.", { name: "em", avatar: "E" }, { vietnamese: "Anh/chị chào em.", english: "Your older sibling-in-law says hello." }, [
    { vietnamese: "Anh chào em.", pronunciation: "anh chow em", meaning: "Hello, younger sibling.", note: "Use anh if you are male and older than them.", reply: "Em chào anh!", replyEn: "Hello, older brother!" },
    { vietnamese: "Em thích làm gì?", pronunciation: "em tik lam zee", meaning: "What do you like to do?", note: "Easy, friendly small talk.", reply: "Em thích nghe nhạc.", replyEn: "I like listening to music." },
    { vietnamese: "Hay quá!", pronunciation: "hay kwa", meaning: "That’s great!", note: "A simple warm response.", reply: "Lần sau anh nghe với em nha.", replyEn: "Next time, listen with me." },
  ]),
  makeScenario("bring-gifts", "Bringing a gift", "You arrive with a small gift for Ba and Má.", { name: "Ba Má", avatar: "B" }, { vietnamese: "Con tới rồi hả?", english: "You’re here!" }, [
    { vietnamese: "Dạ, con có chút quà biếu Ba Má.", pronunciation: "yah, con kaw choot kwa byew bah mah", meaning: "I have a small gift for Ba and Má.", note: "Chút quà keeps the gesture modest.", reply: "Con khách sáo quá.", replyEn: "You’re too kind." },
    { vietnamese: "Con mong Ba Má thích.", pronunciation: "con mong bah mah tik", meaning: "I hope you both like it.", note: "Simple and sincere.", reply: "Ba Má thích lắm. Cảm ơn con.", replyEn: "Ba and Má really like it. Thank you." },
    { vietnamese: "Dạ, con vui lắm.", pronunciation: "yah, con voy lum", meaning: "I’m very happy.", note: "Let the warmth land.", reply: "Vào nhà đi con.", replyEn: "Come inside, dear." },
  ]),
  makeScenario("what-you-do", "Answering: what do you do?", "Má asks about your work with friendly curiosity.", { name: "Má", avatar: "M" }, { vietnamese: "Con làm công việc gì vậy?", english: "What work do you do?" }, [
    { vietnamese: "Con làm việc trong công nghệ.", pronunciation: "con lam vyek trong kong nwee", meaning: "I work in technology.", note: "Keep this broad and easy.", reply: "Ồ, công việc có bận không con?", replyEn: "Oh, is work busy?" },
    { vietnamese: "Dạ cũng bận, nhưng con thích.", pronunciation: "yah coong bun, nyung con tik", meaning: "It’s busy, but I like it.", note: "A balanced, positive answer.", reply: "Thích là tốt rồi.", replyEn: "It’s good that you like it." },
    { vietnamese: "Con còn phải học tiếng Việt nữa.", pronunciation: "con con fye hock tyeng vyet nwee-ah", meaning: "I also have to learn Vietnamese.", note: "A humble line that earns goodwill.", reply: "Má thấy con cố gắng là vui rồi.", replyEn: "Má is happy to see you trying." },
  ]),
  makeScenario("care-for-daughter", "Reassuring Má", "Má asks whether you will look after her daughter.", { name: "Má", avatar: "M" }, { vietnamese: "Con thương nó không?", english: "Do you love her?" }, [
    { vietnamese: "Dạ, con thương cô ấy nhiều lắm.", pronunciation: "yah, con tuung co ay nyew lum", meaning: "Yes, I love her very much.", note: "Answer plainly and warmly.", reply: "Má biết mà.", replyEn: "Má knows." },
    { vietnamese: "Con sẽ luôn tôn trọng cô ấy.", pronunciation: "con say luon ton trong co ay", meaning: "I will always respect her.", note: "Tôn trọng is a meaningful promise.", reply: "Nghe vậy Má yên tâm.", replyEn: "That makes Má feel at ease." },
    { vietnamese: "Con sẽ chăm sóc cô ấy.", pronunciation: "con say chum sok co ay", meaning: "I will take care of her.", note: "Say it slowly; it matters.", reply: "Cảm ơn con nhiều.", replyEn: "Thank you very much, dear." },
  ]),
  makeScenario("goodbye-visit", "Saying goodbye", "It’s time to leave after a warm meal.", { name: "Ba Má", avatar: "B" }, { vietnamese: "Về cẩn thận nha con.", english: "Travel home safely, dear." }, [
    { vietnamese: "Dạ, con cảm ơn Ba Má.", pronunciation: "yah, con cam un bah mah", meaning: "Thank you, Ba and Má.", note: "Start a goodbye with gratitude.", reply: "Không có gì con.", replyEn: "You’re welcome, dear." },
    { vietnamese: "Hôm nay con vui lắm.", pronunciation: "home nyee con voy lum", meaning: "I was very happy today.", note: "Let them know the visit mattered.", reply: "Ba Má cũng vui.", replyEn: "Ba and Má were happy too." },
    { vietnamese: "Con sẽ về thăm Ba Má sớm.", pronunciation: "con say vay tum bah mah sum", meaning: "I’ll come visit Ba and Má soon.", note: "A warm promise to return.", reply: "Ừ, nhớ về chơi nha con.", replyEn: "Yes, remember to come visit." },
  ]),
  makeScenario("video-call", "Long-distance video call", "The phone rings and Ba and Má appear on screen.", { name: "Ba Má", avatar: "B" }, { vietnamese: "Ba Má thấy con rồi nè.", english: "Ba and Má can see you now." }, [
    { vietnamese: "Con chào Ba Má, Ba Má khỏe không?", pronunciation: "con chow bah mah, bah mah kweh khong", meaning: "Hello Ba and Má, are you well?", note: "A complete video-call opening.", reply: "Ba Má khỏe. Con khỏe không?", replyEn: "We’re well. Are you well?" },
    { vietnamese: "Dạ, con khỏe. Con nhớ Ba Má.", pronunciation: "yah, con kweh. con nyaw bah mah", meaning: "I’m well. I miss Ba and Má.", note: "Short, affectionate, and natural.", reply: "Ba Má cũng nhớ con.", replyEn: "Ba and Má miss you too." },
    { vietnamese: "Hẹn gặp Ba Má sớm nha.", pronunciation: "hen gap bah mah sum nya", meaning: "See you soon, Ba and Má.", note: "A friendly call closing.", reply: "Ừ, hẹn gặp con sớm.", replyEn: "Yes, see you soon." },
  ]),
  makeScenario("small-slip", "Apologising after a small slip", "You accidentally interrupt an elder and want to reset warmly.", { name: "Má", avatar: "M" }, { vietnamese: "Không sao đâu con.", english: "It’s okay, dear." }, [
    { vietnamese: "Dạ, con xin lỗi Ba Má.", pronunciation: "yah, con seen loy bah mah", meaning: "I’m sorry, Ba and Má.", note: "Dạ and xin lỗi are enough.", reply: "Không sao đâu con.", replyEn: "It’s okay, dear." },
    { vietnamese: "Con chưa hiểu hết phong tục.", pronunciation: "con chwa hiew het phong took", meaning: "I don’t understand all the customs yet.", note: "Humble and honest.", reply: "Từ từ rồi con sẽ hiểu.", replyEn: "Little by little, you will understand." },
    { vietnamese: "Con sẽ cố gắng học.", pronunciation: "con say kaw gang hock", meaning: "I will try to learn.", note: "The key is willingness.", reply: "Vậy là tốt rồi con.", replyEn: "That’s good, dear." },
  ]),
  makeScenario("table-manners", "At the table: please eat", "Má puts another dish near you at dinner.", { name: "Má", avatar: "M" }, { vietnamese: "Con ăn thêm đi.", english: "Please eat more." }, [
    { vietnamese: "Dạ, con mời Ba Má ăn cơm.", pronunciation: "yah, con moy bah mah un com", meaning: "Please eat, Ba and Má.", note: "A respectful table phrase.", reply: "Ừ, con cũng ăn đi.", replyEn: "Yes, you eat too." },
    { vietnamese: "Dạ, con no rồi, cảm ơn Má.", pronunciation: "yah, con naw roy, cam un mah", meaning: "I’m full already, thank you Má.", note: "A gentle way to decline more food.", reply: "Ăn thêm chút nữa nha.", replyEn: "Have just a little more." },
    { vietnamese: "Dạ, con ăn thêm một chút.", pronunciation: "yah, con un tem moat choot", meaning: "Okay, I’ll have a little more.", note: "The classic family-table answer.", reply: "Ngoan, ăn đi con.", replyEn: "Good, eat up dear." },
  ]),
];

export const defaultScenarioId = "tet-dinner-01";
export function getScenario(id?: string) { return scenarios.find((scenario) => scenario.mission.id === id) || scenarios[0]; }
