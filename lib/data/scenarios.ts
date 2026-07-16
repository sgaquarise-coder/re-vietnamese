export type Phrase = { vietnamese: string; pronunciation: string; meaning: string; note: string; naturalNote: string; commonMistakes: string[] };
export type DialogueTurn = { prompt: string; reply: string; replyEn: string; correction: string; nextPrompt: string | null };
export type ScenarioCategory = "First impressions" | "Daily life & warmth" | "Celebrations & rituals" | "Milestones & the relationship" | "Food & hospitality" | "Heart-to-hearts & hard moments";
export type Scenario = { category: ScenarioCategory; speaker: { name: string; avatar: string }; mission: { id: string; title: string; duration: string; scene: string; phrases: Phrase[] }; greeting: { vietnamese: string; english: string }; dialogue: DialogueTurn[] };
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

const categoryFor = (id: string): ScenarioCategory => ({ "tet-dinner-01": "First impressions", "meet-ba": "First impressions", "meet-grandparents": "First impressions", "younger-siblings": "First impressions", "video-call": "First impressions", "sunday-lunch": "Daily life & warmth", "kitchen-help": "Daily life & warmth", "table-manners": "Daily life & warmth", "li-xi": "Celebrations & rituals", "engagement-toast": "Celebrations & rituals", "marriage-intentions": "Milestones & the relationship", "care-for-daughter": "Milestones & the relationship", "what-you-do": "Milestones & the relationship", "bring-gifts": "Food & hospitality", "goodbye-visit": "Heart-to-hearts & hard moments", "small-slip": "Heart-to-hearts & hard moments" }[id] || "Daily life & warmth") as ScenarioCategory;
const makeScenario = (id: string, title: string, scene: string, speaker: Scenario["speaker"], greeting: Scenario["greeting"], turns: Omit<Turn, "naturalNote">[], category = categoryFor(id)): Scenario => ({
  category,
  speaker,
  mission: { id, title, duration: "5 min", scene, phrases: turns.map(({ reply, replyEn, correction, ...phrase }) => ({ ...phrase, naturalNote: registerNote(phrase.vietnamese), commonMistakes: ["Go slowly; clear tones matter more than speed.", "A warm, imperfect attempt is always welcome."] })) },
  greeting,
  dialogue: turns.map((turn, index) => ({ prompt: turn.vietnamese, reply: turn.reply, replyEn: turn.replyEn, correction: turn.correction || "Dễ thương quá. Cứ nói chậm thôi con.", nextPrompt: turns[index + 1]?.vietnamese || null })),
});

type QuickReply = { reply: string; replyEn: string; correction: string };
const quickReplies: Record<string, QuickReply[]> = {
  "meet-older-brother": [
    { reply: "Anh chào em. Vào ngồi chơi nha.", replyEn: "Hello. Come in and relax.", correction: "Em chào anh is spot on—keep it light and friendly." },
    { reply: "Anh cũng vui gặp em.", replyEn: "I’m happy to meet you too.", correction: "Beautiful—vui gặp anh sounds warm and natural." },
    { reply: "Anh khỏe, cảm ơn em. Em khỏe không?", replyEn: "I’m well, thanks. How are you?", correction: "Great question. Let khỏe rise clearly at the end." },
  ],
  "meet-older-sister": [
    { reply: "Chị chào em. Em cứ tự nhiên nha.", replyEn: "Hello. Make yourself at home.", correction: "Lovely greeting—chị is exactly right here." },
    { reply: "Được chứ, chị chỉ em vài câu nha.", replyEn: "Of course, I’ll teach you a few phrases.", correction: "Nice and humble. Keep mong chị gentle." },
    { reply: "Không có gì em. Có gì cứ hỏi chị.", replyEn: "You’re welcome. Ask me anything.", correction: "That landed warmly—cảm ơn chị is perfect." },
  ],
  "aunts-uncles": [
    { reply: "Bác chào con. Con dễ thương quá.", replyEn: "Hello, dear. You’re so sweet.", correction: "Excellent—bác and con show the right respect." },
    { reply: "Chú cũng chào con. Vui quá có con tới.", replyEn: "Hello to you too. We’re happy you came.", correction: "Good work. Chú is the right word for Ba’s younger brother." },
    { reply: "Cô, dì, cậu đều vui gặp con.", replyEn: "Auntie, dì, and cậu are all happy to meet you.", correction: "Those family words are a big win—take them slowly." },
  ],
  "big-family": [
    { reply: "Mọi người chào con. Vào ăn cơm nha.", replyEn: "Everyone says hello. Come eat with us.", correction: "A clear, confident group greeting." },
    { reply: "Gia đình cũng rất vui gặp con.", replyEn: "The family is very happy to meet you too.", correction: "Warmly said—được gặp gia đình is a lovely phrase." },
    { reply: "Con nói được vậy là giỏi rồi.", replyEn: "You’re doing great already.", correction: "Humility works beautifully here. Keep the tones relaxed." },
  ],
  "food-compliment": [
    { reply: "Cảm ơn con. Con ăn thêm nha.", replyEn: "Thank you, dear. Have some more.", correction: "Great warmth—Má ơi makes the compliment feel personal." },
    { reply: "Con thích là Má vui rồi.", replyEn: "If you like it, Má is happy.", correction: "Excellent. Let thích finish cleanly." },
    { reply: "Má làm quen tay thôi con.", replyEn: "I just cook it by habit, dear.", correction: "That compliment sounds very natural at the table." },
  ],
  "wash-dishes": [
    { reply: "Thôi để Má rửa cho, con ngồi chơi đi.", replyEn: "Let Má wash them; you go sit and relax.", correction: "A kind offer—rửa chén is exactly the everyday phrase." },
    { reply: "Má không mệt đâu, cảm ơn con.", replyEn: "I’m not tired, thank you.", correction: "Soft and caring. Keep nghỉ a little short." },
    { reply: "Má biết con làm được mà.", replyEn: "I know you can do it.", correction: "Confident and affectionate—nice use of mà." },
  ],
  "morning-greetings": [
    { reply: "Ba Má chào con. Con ngủ ngon không?", replyEn: "Good morning, dear. Did you sleep well?", correction: "A lovely family morning greeting." },
    { reply: "Ba Má ngủ ngon. Cảm ơn con hỏi.", replyEn: "We slept well. Thank you for asking.", correction: "Perfect care question—say it with an easy smile." },
    { reply: "Không có gì con. Ra ăn sáng nha.", replyEn: "You’re welcome. Come have breakfast.", correction: "Simple and polite—cảm ơn Má always lands well." },
  ],
  "market-with-ba": [
    { reply: "Vậy đi với Ba, mình mua ít đồ.", replyEn: "Then come with Ba; we’ll buy a few things.", correction: "Great. Dạ at the start makes it respectful." },
    { reply: "Ba mua rau với cá cho bữa trưa.", replyEn: "I’m buying vegetables and fish for lunch.", correction: "Nice question—Ba mua gì vậy is easy and useful." },
    { reply: "Cảm ơn con, cái này hơi nặng.", replyEn: "Thank you, dear, this is a little heavy.", correction: "Helpful and natural—xách helps sound very caring." },
  ],
  "groceries-for-ma": [
    { reply: "Cảm ơn con, để Má đưa một túi.", replyEn: "Thank you. Let Má give you one bag.", correction: "That’s a thoughtful offer—để con xách is perfect." },
    { reply: "Không nặng lắm, con cầm được không?", replyEn: "Not too heavy—can you carry it?", correction: "Good caring question. Make nặng crisp." },
    { reply: "Ừ, để đó được rồi con.", replyEn: "Yes, that’s fine there.", correction: "Nice use of nha—it keeps the offer gentle." },
  ],
  neighbourhood: [
    { reply: "Ừ, ở đây yên bình lắm con.", replyEn: "Yes, it’s very peaceful here.", correction: "Lovely observation—yên bình is clear and warm." },
    { reply: "Đúng rồi, hàng xóm tốt lắm.", replyEn: "That’s right, the neighbours are very kind.", correction: "Great small talk. Let thân thiện flow together." },
    { reply: "Con thích là Ba vui rồi.", replyEn: "If you like it, Ba is happy.", correction: "Short and sincere—very natural with Ba." },
  ],
  "tet-elder-wishes": [
    { reply: "Ông Bà cảm ơn cháu. Cháu cũng mạnh khỏe nha.", replyEn: "Grandpa and Grandma thank you. Stay healthy too.", correction: "A beautiful Tết wish—mạnh khỏe is a safe choice." },
    { reply: "Cảm ơn cháu, Ông Bà vui lắm.", replyEn: "Thank you, dear. We’re very happy.", correction: "Warmly done. Cháu is exactly right with grandparents." },
    { reply: "Ông Bà chúc cháu gặp nhiều may mắn.", replyEn: "We wish you lots of good luck too.", correction: "Nice Tết energy—keep năm mới bright." },
  ],
  "wedding-toast": [
    { reply: "Cảm ơn con đã nói lời đẹp vậy.", replyEn: "Thank you for saying such lovely words.", correction: "A graceful opening. Keep hai gia đình even and clear." },
    { reply: "Ba Má cũng hạnh phúc cho hai đứa.", replyEn: "Ba and Má are happy for you two as well.", correction: "That is heartfelt and beautifully simple." },
    { reply: "Cảm ơn con. Mời mọi người cùng vui nha.", replyEn: "Thank you. Let’s all celebrate together.", correction: "Great close—sức khỏe is a warm, classic wish." },
  ],
  birthday: [
    { reply: "Cảm ơn con. Má vui quá.", replyEn: "Thank you, dear. Má is so happy.", correction: "Lovely birthday wish—sinh nhật vui vẻ sounds perfect." },
    { reply: "Má cảm ơn con nhiều nha.", replyEn: "Thank you so much, dear.", correction: "A thoughtful wish. Let mạnh khỏe land clearly." },
    { reply: "Có con chúc là Má vui rồi.", replyEn: "Having you wish me well is enough to make me happy.", correction: "Sweet and simple—always is conveyed naturally here." },
  ],
  "death-anniversary": [
    { reply: "Ừ, con thắp nhang với Ba nha.", replyEn: "Yes, light incense with Ba.", correction: "Respectful and appropriate—say thắp nhang calmly." },
    { reply: "Ừ, mình cùng kính nhớ Ông Bà.", replyEn: "Yes, we’ll respectfully remember Grandpa and Grandma together.", correction: "A quiet, respectful line. Keep the pace slow." },
    { reply: "Được con, đứng cạnh Ba là được.", replyEn: "Of course, standing beside Ba is fine.", correction: "Good to ask first—this is thoughtful cultural care." },
  ],
  "mid-autumn": [
    { reply: "Đẹp ha anh! Em thích cái màu đỏ.", replyEn: "Pretty, right? I like the red one.", correction: "Nice enthusiasm—đẹp quá is easy and warm." },
    { reply: "Em cũng thích bánh trung thu lắm.", replyEn: "I really like mooncakes too.", correction: "Friendly sharing—keep bánh trung thu in three gentle beats." },
    { reply: "Em vui lắm. Anh chơi với em nha.", replyEn: "I’m very happy. Play with me, okay?", correction: "A lovely question for a younger sibling." },
  ],
  housewarming: [
    { reply: "Cảm ơn con. Có con tới là vui rồi.", replyEn: "Thank you. Having you here makes us happy.", correction: "A warm house-warming wish—nhà mới is clear." },
    { reply: "Con khen cô vui quá.", replyEn: "Your compliment makes me so happy.", correction: "Lovely compliment. Cô ơi makes it affectionate." },
    { reply: "Trời, con khách sáo quá. Cô cảm ơn.", replyEn: "Oh, you’re too kind. Thank you.", correction: "Biếu is respectful and perfect for a small gift." },
  ],
  "ask-blessing": [
    { reply: "Ba Má chúc phúc cho hai đứa.", replyEn: "Ba and Má give you both our blessing.", correction: "That is a sincere, respectful way to ask." },
    { reply: "Ba Má biết con thương nó.", replyEn: "We know you love her.", correction: "Good—keep thương gentle rather than rushed." },
    { reply: "Con cứ thương nhau tử tế là Ba Má vui.", replyEn: "If you treat each other well, Ba and Má are happy.", correction: "A humble promise. It lands beautifully." },
  ],
  "future-together": [
    { reply: "Má chỉ mong hai đứa hạnh phúc.", replyEn: "Má only hopes you two will be happy.", correction: "Clear and heartfelt—hạnh phúc is worth saying slowly." },
    { reply: "Gần Ba Má thì Má vui lắm.", replyEn: "Má would be very happy if you lived close by.", correction: "Warm answer. Ba Má gives the family feeling." },
    { reply: "Ừ, hai đứa bàn kỹ rồi tính nha.", replyEn: "Yes, talk it through carefully together.", correction: "Thoughtful and mature—bàn is a useful family verb." },
  ],
  "parents-meet": [
    { reply: "Ba Má cũng vui lắm con.", replyEn: "Ba and Má are very happy too.", correction: "A strong, inclusive line for both families." },
    { reply: "Có dịp gặp nhau là quý rồi.", replyEn: "Having the chance to meet is precious.", correction: "Gentle and gracious—mọi người works well here." },
    { reply: "Ba Má cảm ơn con đã lo chu đáo.", replyEn: "Thank you for arranging everything so thoughtfully.", correction: "Simple gratitude is perfect in this moment." },
  ],
  "good-news": [
    { reply: "Tin vui gì vậy con? Nói Má nghe.", replyEn: "What good news, dear? Tell Má.", correction: "Great opening—dạ keeps the excitement respectful." },
    { reply: "Má vui vì con kể Ba Má đầu tiên.", replyEn: "I’m happy you told Ba and Má first.", correction: "That shows closeness. Say trước with a gentle finish." },
    { reply: "Má cũng vui cho con lắm.", replyEn: "Má is so happy for you too.", correction: "Lovely emotion—Má ơi makes it feel intimate." },
  ],
  "more-food": [
    { reply: "Ngoan, Má gắp thêm cho con nha.", replyEn: "Good—Má will put a little more on your plate.", correction: "A gracious way to accept. Keep một chút modest." },
    { reply: "Không có gì, con ăn ngon là Má vui.", replyEn: "You’re welcome. Má is happy when you enjoy the food.", correction: "Warm and polite—excellent family-table gratitude." },
    { reply: "Vậy ăn thêm miếng nữa nha con.", replyEn: "Then have another bite, dear.", correction: "That compliment will make any Má smile." },
  ],
  "new-dish": [
    { reply: "Ừ, con ăn thử đi. Không cay đâu.", replyEn: "Go on, try it. It isn’t spicy.", correction: "Brave and polite—dạ makes trying it sound warm." },
    { reply: "Con ăn được là Ba mừng rồi.", replyEn: "Ba is glad you can eat it.", correction: "Nice reaction—lạ mà ngon is very natural." },
    { reply: "Vậy Ba gắp thêm cho con nha.", replyEn: "Then Ba will give you some more.", correction: "Simple and honest. Let thích finish clearly." },
  ],
  "dish-name": [
    { reply: "Món này là cá kho đó con.", replyEn: "This dish is braised fish, dear.", correction: "Excellent question—món này tên gì is genuinely useful." },
    { reply: "Ừ, Má nấu từ sáng.", replyEn: "Yes, Má cooked it this morning.", correction: "Nice curiosity. Keep the question light." },
    { reply: "Để bữa nào Má chỉ con nấu.", replyEn: "One day Má will show you how to cook it.", correction: "That enthusiasm is lovely—Má will enjoy hearing it." },
  ],
  "pour-tea": [
    { reply: "Cảm ơn cháu. Cháu khéo quá.", replyEn: "Thank you, dear. You’re very thoughtful.", correction: "Respectful and attentive—rót trà is perfect here." },
    { reply: "Ừ, Ông Bà cảm ơn cháu.", replyEn: "Thank you, dear.", correction: "Lovely use of ạ; it softens the invitation." },
    { reply: "Cháu cũng uống trà nha.", replyEn: "You have some tea too.", correction: "Excellent table manners—mời Ông Bà is very warm." },
  ],
  "drinking-etiquette": [
    { reply: "Ba cảm ơn con. Mình cụng ly nhẹ thôi.", replyEn: "Thank you. Let’s clink glasses gently.", correction: "Polite and easy—mời Ba is a good toast opener." },
    { reply: "Được con, uống vừa thôi nha.", replyEn: "That’s fine—drink only as much as you like.", correction: "A respectful boundary, said very naturally." },
    { reply: "Ba cũng cảm ơn con. Ăn thêm đi.", replyEn: "Ba thanks you too. Have some more food.", correction: "A clean, warm close to the toast." },
  ],
  "tired-ma": [
    { reply: "Má nghỉ chút là khỏe thôi con.", replyEn: "A little rest and I’ll be fine.", correction: "Caring and natural—nghỉ một chút is gentle." },
    { reply: "Cảm ơn con, con phụ Má cái này nha.", replyEn: "Thank you; help Má with this, okay?", correction: "A thoughtful offer—helping matters more than perfect tones." },
    { reply: "Má biết rồi. Con cũng giữ sức khỏe nha.", replyEn: "I know. You take care too.", correction: "Warm concern. Let sức khỏe sound unhurried." },
  ],
  hometown: [
    { reply: "Đẹp lắm con, có sông với vườn cây.", replyEn: "It’s very beautiful, with rivers and orchards.", correction: "Great question—quê Ba makes the interest personal." },
    { reply: "Có chứ, lâu lâu Ba vẫn nhớ.", replyEn: "Of course. Ba still misses it sometimes.", correction: "Lovely follow-up. Keep nhớ soft and clear." },
    { reply: "Được, Ba kể con nghe hồi Ba còn nhỏ.", replyEn: "Of course. I’ll tell you about when I was young.", correction: "That invitation to share a story is wonderfully warm." },
  ],
  "unwell-elder": [
    { reply: "Bà cảm ơn con. Bà đỡ rồi.", replyEn: "Thank you, dear. I’m feeling better now.", correction: "A tender wish—mau khỏe is exactly right." },
    { reply: "Ừ, Bà sẽ nghỉ ngơi.", replyEn: "Yes, I’ll get some rest.", correction: "Gentle care. Nha keeps it affectionate." },
    { reply: "Bà biết con thương Bà.", replyEn: "Grandma knows you care about her.", correction: "That sincerity matters more than speed." },
  ],
  "thank-you-accepting": [
    { reply: "Ba Má thương con như con trong nhà.", replyEn: "Ba and Má care for you like family.", correction: "A beautiful, heartfelt thank-you—say it slowly." },
    { reply: "Có con trong gia đình, Ba Má cũng quý lắm.", replyEn: "Having you in the family means a lot to us too.", correction: "Quý gia đình is warm and sincere." },
    { reply: "Con cứ là con thôi, vậy là đủ.", replyEn: "Just be yourself; that is enough.", correction: "A humble close—excellent feeling behind the words." },
  ],
  "meet-di": [
    { reply: "Dì chào con. Ngồi chơi nha con.", replyEn: "Hello, dear. Sit and make yourself comfortable.", correction: "Perfect—dì and con are the right family pair." },
    { reply: "Dì cũng rất vui gặp con.", replyEn: "I’m very happy to meet you too.", correction: "Warm and clear. Let được gặp flow naturally." },
    { reply: "Dì khỏe, cảm ơn con. Con khỏe không?", replyEn: "I’m well, thanks. How are you?", correction: "A caring question—great use of dì." },
  ],
  "meet-cau": [
    { reply: "Cậu chào con. Gặp con vui quá.", replyEn: "Hello, dear. It’s so nice to meet you.", correction: "Excellent kinship word—cậu is just right here." },
    { reply: "Má con kể tốt về con lắm.", replyEn: "Your Má has said many good things about you.", correction: "Lovely personal line. Keep nghe Má kể smooth." },
    { reply: "Cậu cũng vui gặp con.", replyEn: "I’m happy to meet you too.", correction: "Short, warm, and respectful—well done." },
  ],
  "coffee-with-ba": [
    { reply: "Ừ, con uống thử đi.", replyEn: "Sure, give it a try.", correction: "Dạ, con cảm ơn Ba is respectful and easy." },
    { reply: "Ba pha quen tay thôi con.", replyEn: "I just make it by habit, dear.", correction: "A natural compliment—Ba will appreciate it." },
    { reply: "Ngày nào Ba cũng uống một ly.", replyEn: "I have one cup every day.", correction: "Nice everyday question. Keep buổi sáng clear." },
  ],
  "bring-fruit": [
    { reply: "Trời, con mua trái cây cho Má hả? Cảm ơn con.", replyEn: "Oh, you bought fruit for Má? Thank you.", correction: "Biếu Má is thoughtful and respectfully modest." },
    { reply: "Má thích lắm. Con khách sáo quá.", replyEn: "Má really likes it. You’re too kind.", correction: "Lovely. Mong Má thích is warm and simple." },
    { reply: "Ừ, lát Má rửa rồi cùng ăn nha.", replyEn: "Yes, I’ll wash it and we’ll eat it together later.", correction: "Friendly and natural—ăn thử nha is a gentle invitation." },
  ],
  "rainy-day": [
    { reply: "Ừ, mưa vậy ở nhà cũng dễ chịu.", replyEn: "Yes, rain like this makes staying home pleasant.", correction: "Nice observation—mát quá sounds relaxed and natural." },
    { reply: "Má cũng thích nói chuyện với con.", replyEn: "I like sitting and talking with you too.", correction: "That is a very warm way to build closeness." },
    { reply: "Được, để Má kể con nghe hồi xưa nha.", replyEn: "Sure, I’ll tell you about the old days.", correction: "A lovely invitation—kể con nghe is beautifully natural." },
  ],
};

const quick = (id: string, title: string, scene: string, category: ScenarioCategory, speaker: Scenario["speaker"], greeting: Scenario["greeting"], lines: Array<[string, string, string]>) => {
  const replies = quickReplies[id];
  if (!replies || replies.length !== lines.length) throw new Error(`Missing contextual dialogue for ${id}`);
  return makeScenario(id, title, scene, speaker, greeting, lines.map(([vietnamese, pronunciation, meaning], index) => ({ vietnamese, pronunciation, meaning, note: "A short, warm family line.", ...replies[index] })), category);
};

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
  quick("meet-older-brother", "Meeting her older brother", "Her older brother comes over to say hello.", "First impressions", { name: "anh", avatar: "A" }, { vietnamese: "Anh chào em.", english: "Hello, younger sibling." }, [["Em chào anh.", "em chow anh", "Hello, older brother."], ["Em rất vui gặp anh.", "em zut voy gap anh", "I’m happy to meet you."], ["Anh khỏe không?", "anh kweh khong", "How are you?"]]),
  quick("meet-older-sister", "Meeting her older sister", "Her older sister welcomes you in.", "First impressions", { name: "chị", avatar: "C" }, { vietnamese: "Chị chào em.", english: "Hello, younger sibling." }, [["Em chào chị.", "em chow chee", "Hello, older sister."], ["Em mong chị chỉ cho em.", "em mong chee chee cho em", "I hope you’ll teach me."], ["Em cảm ơn chị.", "em cam un chee", "Thank you, older sister."]]),
  quick("aunts-uncles", "Meeting the aunts and uncles", "You are introduced around the living room.", "First impressions", { name: "bác", avatar: "B" }, { vietnamese: "Bác chào con.", english: "Hello, dear." }, [["Con chào bác.", "con chow bak", "Hello, aunt/uncle."], ["Con chào chú.", "con chow choo", "Hello, uncle."], ["Con chào cô, dì, cậu.", "con chow co dee cow", "Hello, aunts and uncles."]]),
  quick("big-family", "A big family gathering", "Relatives gather around a long table.", "First impressions", { name: "Ba Má", avatar: "B" }, { vietnamese: "Hôm nay đông đủ quá con ha.", english: "There are so many people here today." }, [["Con chào mọi người.", "con chow moy ngwoy", "Hello, everyone."], ["Con rất vui được gặp gia đình.", "con zut voy duoc gap ya dinh", "I’m happy to meet the family."], ["Con mới học tiếng Việt.", "con moy hock tyeng vyet", "I’m just learning Vietnamese."]]),
  quick("food-compliment", "Complimenting the food", "Má watches as you take your first bite.", "Daily life & warmth", { name: "Má", avatar: "M" }, { vietnamese: "Con ăn thử món này đi.", english: "Try this dish." }, [["Món này ngon quá Má ơi.", "mon nyee ngon kwa mah oy", "This dish is so delicious, Má."], ["Con thích món này lắm.", "con tik mon nyee lum", "I really like this dish."], ["Má nấu khéo quá.", "mah now kheo kwa", "You cook so skilfully, Má."]]),
  quick("wash-dishes", "Offering to wash the dishes", "Lunch is over and the dishes are piled up.", "Daily life & warmth", { name: "Má", avatar: "M" }, { vietnamese: "Má dọn một chút là xong.", english: "I’ll tidy up in a moment." }, [["Để con rửa chén cho Má.", "day con rua chen cho mah", "Let me wash the dishes for you."], ["Má nghỉ một chút đi.", "mah nwee moat choot dee", "Rest a little, Má."], ["Con làm được mà.", "con lam duoc mah", "I can do it."]]),
  quick("morning-greetings", "Morning greetings", "You come downstairs in the morning.", "Daily life & warmth", { name: "Má", avatar: "M" }, { vietnamese: "Con dậy rồi hả?", english: "You’re up already?" }, [["Con chào Ba Má buổi sáng.", "con chow bah mah buoy sang", "Good morning, Ba and Má."], ["Ba Má ngủ ngon không?", "bah mah ngu ngon khong", "Did you sleep well?"], ["Con cảm ơn Má.", "con cam un mah", "Thank you, Má."]]),
  quick("market-with-ba", "Going to the market with Ba", "Ba asks you to come along to the market.", "Daily life & warmth", { name: "Ba", avatar: "B" }, { vietnamese: "Con đi chợ với Ba nha.", english: "Come to the market with Ba." }, [["Dạ, con đi với Ba.", "yah con dee voy bah", "Yes, I’ll go with you."], ["Ba mua gì vậy?", "bah mua zee vay", "What are you buying?"], ["Con xách giúp Ba.", "con sach zoop bah", "I’ll carry it for you."]]),
  quick("groceries-for-ma", "Carrying groceries for Má", "Má returns home with heavy bags.", "Daily life & warmth", { name: "Má", avatar: "M" }, { vietnamese: "Má mua hơi nhiều.", english: "Má bought rather a lot." }, [["Để con xách cho Má.", "day con sach cho mah", "Let me carry that for you."], ["Nặng không Má?", "nang khong mah", "Is it heavy, Má?"], ["Con để ở đây nha.", "con day oh day nya", "I’ll put it here, okay?"]]),
  quick("neighbourhood", "Small talk about the neighbourhood", "Ba points out the street outside.", "Daily life & warmth", { name: "Ba", avatar: "B" }, { vietnamese: "Con thấy khu này sao?", english: "What do you think of this neighbourhood?" }, [["Con thấy yên bình lắm.", "con thay yen binh lum", "I think it’s very peaceful."], ["Mọi người thân thiện quá.", "moy ngwoy tun tyen kwa", "Everyone is so friendly."], ["Con thích ở đây.", "con tik oh day", "I like it here."]]),
  quick("tet-elder-wishes", "Tết wishes for elders", "You greet an elder on New Year’s morning.", "Celebrations & rituals", { name: "Ông Bà", avatar: "ÔB" }, { vietnamese: "Tết đến rồi cháu.", english: "Tết is here, dear." }, [["Cháu chúc Ông Bà mạnh khỏe.", "chow chook ong bah mang kweh", "I wish you good health."], ["Cháu chúc Ông Bà vui vẻ.", "chow chook ong bah voy veh", "I wish you happiness."], ["Cháu chúc năm mới may mắn.", "chow chook num moy may mun", "I wish you luck in the new year."]]),
  quick("wedding-toast", "A wedding toast", "The family asks you to say a few words.", "Celebrations & rituals", { name: "Ba Má", avatar: "B" }, { vietnamese: "Con nói vài lời nha.", english: "Say a few words, dear." }, [["Con cảm ơn hai gia đình.", "con cam un hai ya dinh", "Thank you to both families."], ["Con rất hạnh phúc hôm nay.", "con zut hanh fook home nyee", "I’m very happy today."], ["Con xin chúc mọi người sức khỏe.", "con seen chook moy ngwoy suc kweh", "I wish everyone good health."]]),
  quick("birthday", "A family birthday", "Everyone gathers around the birthday cake.", "Celebrations & rituals", { name: "Má", avatar: "M" }, { vietnamese: "Hôm nay sinh nhật Má.", english: "Today is Má’s birthday." }, [["Con chúc Má sinh nhật vui vẻ.", "con chook mah sing nyat voy veh", "Happy birthday, Má."], ["Con chúc Má luôn mạnh khỏe.", "con chook mah luon mang kweh", "I wish you lasting good health."], ["Con mong Má luôn vui.", "con mong mah luon voy", "I hope you are always happy."]]),
  quick("death-anniversary", "A death anniversary", "The family lights incense for the ancestors.", "Celebrations & rituals", { name: "Ba", avatar: "B" }, { vietnamese: "Hôm nay nhà mình cúng giỗ.", english: "Today the family honours our ancestors." }, [["Con thắp nhang với Ba.", "con thap nyang voy bah", "I’ll light incense with Ba."], ["Con xin kính nhớ Ông Bà.", "con seen king nyaw ong bah", "I respectfully remember Grandpa and Grandma."], ["Con đứng đây được không Ba?", "con dung day duoc khong bah", "May I stand here, Ba?"]]),
  quick("mid-autumn", "Mid-Autumn with the kids", "The children show you lanterns.", "Celebrations & rituals", { name: "em", avatar: "E" }, { vietnamese: "Anh xem đèn lồng nè.", english: "Look at the lanterns." }, [["Đèn lồng đẹp quá.", "den long dep kwa", "The lanterns are beautiful."], ["Anh thích bánh trung thu.", "anh tik banh chung too", "I like mooncakes."], ["Em vui không?", "em voy khong", "Are you happy?"]]),
  quick("housewarming", "A house-warming visit", "You visit relatives in their new home.", "Celebrations & rituals", { name: "cô", avatar: "C" }, { vietnamese: "Cô mời con vào nhà.", english: "Come into the house." }, [["Con chúc nhà mới vui vẻ.", "con chook nyah moy voy veh", "Congratulations on the new home."], ["Nhà đẹp quá cô ơi.", "nyah dep kwa co oy", "Your home is beautiful."], ["Con có chút quà biếu cô.", "con kaw choot kwa byew co", "I have a small gift for you."]]),
  quick("ask-blessing", "Asking for their blessing", "You speak with Ba and Má before the engagement.", "Milestones & the relationship", { name: "Ba Má", avatar: "B" }, { vietnamese: "Ba Má nghe con nói đây.", english: "Ba and Má are listening." }, [["Con xin Ba Má chúc phúc.", "con seen bah mah chook fook", "I ask for your blessing."], ["Con thương cô ấy nhiều.", "con tuung co ay nyew", "I love her very much."], ["Con sẽ cố gắng làm con tốt.", "con say kaw gang lam con tot", "I’ll try to be a good son-in-law."]]),
  quick("future-together", "Talking about your future", "Má asks about the future you imagine.", "Milestones & the relationship", { name: "Má", avatar: "M" }, { vietnamese: "Sau này hai đứa tính sao?", english: "What are you two planning for the future?" }, [["Con muốn hai đứa hạnh phúc.", "con muon hai dua hanh fook", "I want us to be happy."], ["Con muốn gần Ba Má.", "con muon gan bah mah", "I want to be close to Ba and Má."], ["Con sẽ bàn với cô ấy.", "con say ban voy co ay", "I’ll discuss it with her."]]),
  quick("parents-meet", "Introducing your parents", "Your parents meet hers for the first time.", "Milestones & the relationship", { name: "Ba Má", avatar: "B" }, { vietnamese: "Hôm nay hai gia đình gặp nhau.", english: "Today the two families meet." }, [["Con rất vui hai gia đình gặp nhau.", "con zut voy hai ya dinh gap nyau", "I’m happy both families are meeting."], ["Con mong mọi người vui.", "con mong moy ngwoy voy", "I hope everyone is happy."], ["Con cảm ơn Ba Má.", "con cam un bah mah", "Thank you, Ba and Má."]]),
  quick("good-news", "Sharing good news", "You have happy news to tell the family.", "Milestones & the relationship", { name: "Má", avatar: "M" }, { vietnamese: "Con có tin vui hả?", english: "Do you have good news?" }, [["Dạ, con có tin vui.", "yah con kaw tin voy", "Yes, I have good news."], ["Con muốn nói với Ba Má trước.", "con muon noy voy bah mah truoc", "I wanted to tell you first."], ["Con vui lắm Má ơi.", "con voy lum mah oy", "I’m so happy, Má."]]),
  quick("more-food", "Accepting more food", "Má offers another serving.", "Food & hospitality", { name: "Má", avatar: "M" }, { vietnamese: "Con ăn thêm nha.", english: "Have some more." }, [["Dạ, con ăn thêm một chút.", "yah con un tem moat choot", "I’ll have a little more."], ["Con cảm ơn Má.", "con cam un mah", "Thank you, Má."], ["Ngon quá Má ơi.", "ngon kwa mah oy", "So delicious, Má."]]),
  quick("new-dish", "Trying a new dish", "Ba puts an unfamiliar dish in front of you.", "Food & hospitality", { name: "Ba", avatar: "B" }, { vietnamese: "Con thử món này đi.", english: "Try this dish." }, [["Dạ, con thử.", "yah con tu", "Yes, I’ll try it."], ["Món này lạ mà ngon.", "mon nyee la mah ngon", "This is new but delicious."], ["Con thích lắm.", "con tik lum", "I like it a lot."]]),
  quick("dish-name", "Asking a dish’s name", "Má serves something you do not recognise.", "Food & hospitality", { name: "Má", avatar: "M" }, { vietnamese: "Con ăn món này đi.", english: "Try this dish." }, [["Món này tên gì Má?", "mon nyee ten zee mah", "What is this dish called, Má?"], ["Má nấu món này hả?", "mah now mon nyee ha", "Did you cook this?"], ["Con muốn học món này.", "con muon hock mon nyee", "I want to learn this dish."]]),
  quick("pour-tea", "Pouring tea for elders", "Tea is ready at the table.", "Food & hospitality", { name: "Ông Bà", avatar: "ÔB" }, { vietnamese: "Cháu rót trà cho Ông Bà nha.", english: "Pour tea for us, dear." }, [["Dạ, cháu rót trà cho Ông Bà.", "yah chow rot cha cho ong bah", "I’ll pour tea for you."], ["Ông Bà dùng trà ạ.", "ong bah zoong cha ah", "Please have tea."], ["Cháu mời Ông Bà.", "chow moy ong bah", "Please, Grandpa and Grandma."]]),
  quick("drinking-etiquette", "Drinking with Ba and uncles", "Ba raises a small glass at dinner.", "Food & hospitality", { name: "Ba", avatar: "B" }, { vietnamese: "Ba mời con một ly.", english: "Ba invites you to a drink." }, [["Dạ, con mời Ba.", "yah con moy bah", "Cheers, Ba."], ["Con uống ít thôi Ba nha.", "con uong it thoy bah nya", "I’ll drink just a little, Ba."], ["Con cảm ơn Ba.", "con cam un bah", "Thank you, Ba."]]),
  quick("tired-ma", "Comforting Má when she’s tired", "Má looks tired after a busy day.", "Heart-to-hearts & hard moments", { name: "Má", avatar: "M" }, { vietnamese: "Má hơi mệt hôm nay.", english: "I’m a little tired today." }, [["Má nghỉ một chút đi.", "mah nwee moat choot dee", "Rest a little, Má."], ["Để con giúp Má.", "day con zoop mah", "Let me help you."], ["Má giữ sức khỏe nha.", "mah zu suc kweh nya", "Take care of your health, Má."]]),
  quick("hometown", "Asking about their hometown", "Ba tells you where he grew up.", "Heart-to-hearts & hard moments", { name: "Ba", avatar: "B" }, { vietnamese: "Ba quê ở miền Tây.", english: "Ba is from the Mekong Delta." }, [["Quê Ba đẹp không?", "kwe bah dep khong", "Is Ba’s hometown beautiful?"], ["Ba nhớ quê không?", "bah nyaw kwe khong", "Do you miss it?"], ["Con muốn nghe Ba kể.", "con muon nghe bah kay", "I want to hear you tell stories."]]),
  quick("unwell-elder", "Wishing an elder good health", "An elder has not been feeling well.", "Heart-to-hearts & hard moments", { name: "Bà", avatar: "B" }, { vietnamese: "Bà hơi mệt.", english: "Grandma is a little tired." }, [["Con chúc Bà mau khỏe.", "con chook bah mau kweh", "I wish you a quick recovery."], ["Bà nhớ nghỉ ngơi nha.", "bah nyaw nwee ngoy nya", "Please remember to rest."], ["Con lo cho Bà.", "con law cho bah", "I worry about you." ]]),
  quick("thank-you-accepting", "Thank you for accepting me", "You share a quiet moment with Ba and Má.", "Heart-to-hearts & hard moments", { name: "Ba Má", avatar: "B" }, { vietnamese: "Ba Má thương con mà.", english: "Ba and Má care about you." }, [["Con cảm ơn Ba Má đã thương con.", "con cam un bah mah da tuung con", "Thank you for accepting me."], ["Con rất quý gia đình.", "con zut kwee ya dinh", "I value this family very much."], ["Con sẽ cố gắng hơn.", "con say kaw gang hun", "I’ll keep trying."]]),
  quick("meet-di", "Meeting dì", "You are introduced to Má’s sister.", "First impressions", { name: "dì", avatar: "D" }, { vietnamese: "Dì chào con.", english: "Hello, dear." }, [["Con chào dì.", "con chow dee", "Hello, Auntie."], ["Con rất vui được gặp dì.", "con zut voy duoc gap dee", "I’m very happy to meet you."], ["Dì khỏe không?", "dee kweh khong", "How are you, dì?"]]),
  quick("meet-cau", "Meeting cậu", "You meet Má’s younger brother.", "First impressions", { name: "cậu", avatar: "C" }, { vietnamese: "Cậu chào con.", english: "Hello, dear." }, [["Con chào cậu.", "con chow cow", "Hello, Uncle."], ["Con nghe Má kể về cậu.", "con nge mah kay vay cow", "I’ve heard Má tell stories about you."], ["Con rất vui gặp cậu.", "con zut voy gap cow", "I’m very happy to meet you."]]),
  quick("coffee-with-ba", "Coffee with Ba", "Ba sits down with a morning coffee.", "Daily life & warmth", { name: "Ba", avatar: "B" }, { vietnamese: "Ba mời con cà phê.", english: "Ba offers you coffee." }, [["Dạ, con cảm ơn Ba.", "yah con cam un bah", "Thank you, Ba."], ["Cà phê ngon quá Ba.", "ca phe ngon kwa bah", "The coffee is very good, Ba."], ["Ba hay uống cà phê sáng hả?", "bah hay uong ca phe sang ha", "Do you often drink coffee in the morning?"]]),
  quick("bring-fruit", "Bringing fruit for Má", "You arrive with fruit for the family.", "Food & hospitality", { name: "Má", avatar: "M" }, { vietnamese: "Con mang gì tới vậy?", english: "What did you bring?" }, [["Con mua ít trái cây biếu Má.", "con mua it chai cay byew mah", "I bought some fruit for you, Má."], ["Con mong Má thích.", "con mong mah tik", "I hope you like it."], ["Má ăn thử nha.", "mah un tu nya", "Please try some, Má."]]),
  quick("rainy-day", "A rainy afternoon at home", "Rain keeps everyone inside after lunch.", "Daily life & warmth", { name: "Má", avatar: "M" }, { vietnamese: "Hôm nay mưa nhiều quá.", english: "It’s raining a lot today." }, [["Dạ, mưa mát quá Má.", "yah mua mat kwa mah", "Yes, the rain feels so cool, Má."], ["Con thích ngồi nói chuyện với Má.", "con tik ngoy noy chuyen voy mah", "I like sitting and talking with you, Má."], ["Má kể con nghe chuyện xưa nha.", "mah kay con nge chuyen sua nya", "Tell me an old story, Má."]]),
];

export const defaultScenarioId = "tet-dinner-01";
export function getScenario(id?: string) { return scenarios.find((scenario) => scenario.mission.id === id) || scenarios[0]; }
