// Giáo trình Ngữ pháp Sơ cấp HSK 3.0 (HSK 1–2–3–4)
// Biên soạn theo bố cục cuốn 《语法学习手册 – 初等》 (Tiêu chuẩn HSK 3.0):
// Mỗi điểm ngữ pháp có:
//   - code: mã bài học trong sách (一01, 二01, 三01...)
//   - titleCn + title: tiêu đề song ngữ Trung + Việt
//   - pattern: 结构特点 (Đặc điểm cấu trúc / Công thức)
//   - explainCn + explain: 基本意义及用法 (Ngữ nghĩa cơ bản & cách dùng)
//   - examples: 5 câu ví dụ đầy đủ Tiếng Trung + Pinyin La tinh + Nghĩa Việt
//   - tips: 小提示 (Gợi ý / Lỗi thường gặp)
window.HSK_GRAMMAR = [
  // ==================== 一级语法点 — HSK 1 (12 bài × 5 ví dụ) ====================
  {
    id: "g_h1_01", level: "HSK 1", code: "一01",
    titleCn: "方位名词 (1)：上、下、里、外、前、后、左、右、东、南、西、北",
    title: "Danh từ phương vị đơn (上/下/里/外/前/后/左/右/东/南/西/北)",
    pattern: "Danh từ + 上 / 下 / 里 / 外 / 前 / 后 (không chèn 的 ở giữa)",
    explainCn: "单纯方位名词，表示带有参照点的方向或相对位置。",
    explain: "Là những danh từ đơn chỉ phương hướng và vị trí tương đối so với một vật làm điểm tham chiếu.",
    examples: [
      { cn: "书在桌子上。", py: "Shū zài zhuōzi shàng.", vi: "Sách ở trên bàn." },
      { cn: "衣服在门后。", py: "Yīfu zài mén hòu.", vi: "Quần áo ở sau cửa." },
      { cn: "房间里没有人。", py: "Fángjiān lǐ méiyǒu rén.", vi: "Trong phòng không có ai." },
      { cn: "门前有很多树。", py: "Mén qián yǒu hěn duō shù.", vi: "Trước cửa có rất nhiều cây." },
      { cn: "我在教学楼外等你。", py: "Wǒ zài jiàoxuélóu wài děng nǐ.", vi: "Tôi đợi bạn bên ngoài tòa nhà học." }
    ],
    tips: [
      "✗ 书包在门的后面。 → ✓ 书包在门后。 (Không dùng 的 giữa danh từ và phương vị từ đơn.)",
      "✗ 北京里有很多外国人。 → ✓ 北京有很多外国人。 (Sau tên nước, địa danh thường KHÔNG dùng 里.)",
      "左、右、东、南、西、北 thường ghép thêm 面 / 边 / 方: 左边 (zuǒbiān), 东面 (dōngmiàn)."
    ]
  },
  {
    id: "g_h1_02", level: "HSK 1", code: "一03–06",
    titleCn: "能愿动词：会、能、想、要",
    title: "Động từ năng nguyện (会 / 能 / 想 / 要)",
    pattern: "S + 会 / 能 / 想 / 要 + Động từ (+ Tân ngữ)",
    explainCn: "放在动词前，表示能力、可能、意愿或需要。",
    explain: "Đứng trước động từ chính để biểu thị kỹ năng học được (会), khả năng/cho phép (能), mong muốn nhẹ (想), hoặc dự định/cần thiết mạnh (要).",
    examples: [
      { cn: "我会说一点儿汉语。", py: "Wǒ huì shuō yìdiǎnr Hànyǔ.", vi: "Tôi biết nói một chút tiếng Trung." },
      { cn: "这里不能抽烟。", py: "Zhèlǐ bù néng chōuyān.", vi: "Ở đây không được hút thuốc." },
      { cn: "我想去北京旅游。", py: "Wǒ xiǎng qù Běijīng lǚyóu.", vi: "Tôi muốn đi du lịch Bắc Kinh." },
      { cn: "我明天要去医院。", py: "Wǒ míngtiān yào qù yīyuàn.", vi: "Ngày mai tôi phải/sẽ đi bệnh viện." },
      { cn: "你明天能来上课吗？", py: "Nǐ míngtiān néng lái shàngkè ma?", vi: "Ngày mai bạn có thể đến lớp không?" }
    ],
    tips: [
      "会 chỉ kỹ năng phải học mới biết (bơi, lái xe, nói tiếng Trung); 能 chỉ điều kiện thực tế cho phép.",
      "Phủ định của 要 (muốn) thường dùng 不想 thay vì 不要 (đừng — dùng để khuyên/cấm)."
    ]
  },
  {
    id: "g_h1_03", level: "HSK 1", code: "一07–15",
    titleCn: "疑问代词：多少、几、哪、哪儿、谁、什么、怎么",
    title: "Đại từ nghi vấn (多少 / 几 / 哪 / 哪儿 / 谁 / 什么 / 怎么)",
    pattern: "Trật tự giống câu trần thuật, thay thông tin cần hỏi bằng đại từ nghi vấn",
    explainCn: "用来提问数量、地点、人物、事物或方式，句尾不加“吗”。",
    explain: "Dùng để hỏi số lượng, địa điểm, người, sự vật hoặc cách thức. Không thêm 吗 ở cuối câu đã có đại từ nghi vấn.",
    examples: [
      { cn: "你家有几口人？", py: "Nǐ jiā yǒu jǐ kǒu rén?", vi: "Nhà bạn có mấy người?" },
      { cn: "这个苹果多少钱？", py: "Zhège píngguǒ duōshao qián?", vi: "Quả táo này bao nhiêu tiền?" },
      { cn: "你是哪国人？", py: "Nǐ shì nǎ guó rén?", vi: "Bạn là người nước nào?" },
      { cn: "他是谁？", py: "Tā shì shéi?", vi: "Anh ấy là ai?" },
      { cn: "这个字怎么读？", py: "Zhège zì zěnme dú?", vi: "Chữ này đọc như thế nào?" }
    ],
    tips: [
      "几 dùng hỏi số nhỏ (< 10) và thường đi kèm lượng từ; 多少 hỏi mọi số lượng (lượng từ có thể lược).",
      "✗ 你叫什么名字吗？ → ✓ 你叫什么名字？ (Tuyệt đối không thêm 吗.)"
    ]
  },
  {
    id: "g_h1_04", level: "HSK 1", code: "一23–27",
    titleCn: "程度副词：很、非常、太、真、最",
    title: "Phó từ mức độ (很 / 非常 / 太 / 真 / 最)",
    pattern: "S + 很 / 非常 / 太 / 真 / 最 + Tính từ (hoặc động từ tâm lý)",
    explainCn: "放在形容词或心理动词前，表示程度高低。",
    explain: "Đứng trước tính từ hoặc động từ tâm lý (喜欢, 爱, 想) để diễn tả mức độ: rất, cực kỳ, quá, thật, nhất.",
    examples: [
      { cn: "今天天气很好。", py: "Jīntiān tiānqì hěn hǎo.", vi: "Hôm nay thời tiết rất đẹp." },
      { cn: "这个饭店的菜非常好吃。", py: "Zhège fàndiàn de cài fēicháng hǎochī.", vi: "Món ăn nhà hàng này vô cùng ngon." },
      { cn: "这件衣服太贵了！", py: "Zhè jiàn yīfu tài guì le!", vi: "Bộ quần áo này đắt quá!" },
      { cn: "你今天真漂亮！", py: "Nǐ jīntiān zhēn piàoliang!", vi: "Hôm nay bạn thật xinh đẹp!" },
      { cn: "我最喜欢吃北京烤鸭。", py: "Wǒ zuì xǐhuan chī Běijīng kǎoyā.", vi: "Tôi thích ăn vịt quay Bắc Kinh nhất." }
    ],
    tips: [
      "Trong câu vị ngữ tính từ tiếng Trung thường phải có 很 (không nói 今天好 mà nói 今天很好).",
      "Mẫu cảm thán: 太 + Tính từ + 了！ (ví dụ: 太好了！ — Tốt quá rồi!)."
    ]
  },
  {
    id: "g_h1_05", level: "HSK 1", code: "一30–33",
    titleCn: "时间副词：马上、先、有时、在、正、正在",
    title: "Phó từ thời gian (马上 / 先 / 有时 / 在 · 正 · 正在)",
    pattern: "S + 在 / 正 / 正在 + V (+ 呢) · S + 马上 / 先 + V",
    explainCn: "表示动作发生的时间先后或正在进行的状态。",
    explain: "Biểu thị hành động sắp xảy ra ngay (马上), xảy ra trước (先), thỉnh thoảng (有时), hoặc đang diễn ra (在/正/正在).",
    examples: [
      { cn: "我马上回来。", py: "Wǒ mǎshàng huílái.", vi: "Tôi sẽ quay lại ngay." },
      { cn: "你先吃吧，我一会儿来。", py: "Nǐ xiān chī ba, wǒ yíhuìr lái.", vi: "Bạn ăn trước đi, lát nữa tôi tới." },
      { cn: "她有时七点起床。", py: "Tā yǒushí qī diǎn qǐchuáng.", vi: "Có lúc cô ấy 7 giờ thức dậy." },
      { cn: "我正在看电影呢。", py: "Wǒ zhèngzài kàn diànyǐng ne.", vi: "Tôi đang xem phim." },
      { cn: "弟弟在房间里睡觉。", py: "Dìdi zài fángjiān lǐ shuìjiào.", vi: "Em trai đang ngủ trong phòng." }
    ],
    tips: [
      "Phủ định hành động đang diễn ra dùng 没(有) (KHÔNG dùng 不在 / 不正在)."
    ]
  },
  {
    id: "g_h1_06", level: "HSK 1", code: "一38–40",
    titleCn: "否定副词：不、没、没有、别",
    title: "Phó từ phủ định (不 / 没 · 没有 / 别)",
    pattern: "不 + V/Adj · 没(有) + V/N · 别 + V (+ 了)",
    explainCn: "“不”否定现在/习惯/意愿；“没(有)”否定过去或领有；“别”表示劝阻或禁止。",
    explain: "不 phủ định hiện tại, thói quen, ý định; 没(有) phủ định quá khứ hoặc sở hữu 'không có'; 别 dùng để khuyên ngăn 'đừng'.",
    examples: [
      { cn: "我不喝咖啡。", py: "Wǒ bù hē kāfēi.", vi: "Tôi không uống cà phê." },
      { cn: "今天不冷。", py: "Jīntiān bù lěng.", vi: "Hôm nay không lạnh." },
      { cn: "昨天他没来上课。", py: "Zuótiān tā méi lái shàngkè.", vi: "Hôm qua anh ấy không đến lớp." },
      { cn: "我没有弟弟。", py: "Wǒ méiyǒu dìdi.", vi: "Tôi không có em trai." },
      { cn: "别忘了吃药。", py: "Bié wàng le chī yào.", vi: "Đừng quên uống thuốc nhé." }
    ],
    tips: [
      "✗ 我不有钱。 → ✓ 我没有钱。 (Phủ định của 有 luôn là 没有.)",
      "Khi dùng 没 phủ định quá khứ thì KHÔNG giữ trợ từ 了 sau động từ: 没去 (đúng), 没去了 (sai)."
    ]
  },
  {
    id: "g_h1_07", level: "HSK 1", code: "一41–44",
    titleCn: "介词：从、在、跟、和、比",
    title: "Giới từ cơ bản (从 / 在 / 跟 · 和 / 比)",
    pattern: "S + 介词 + Danh từ/Đại từ + Động từ / Tính từ",
    explainCn: "用来引出时间起点、处所、动作对象或比较对象。",
    explain: "Đưa ra điểm xuất phát (从), địa điểm (在), đối tượng cùng làm (跟/和), hoặc đối tượng so sánh (比).",
    examples: [
      { cn: "我从越南来。", py: "Wǒ cóng Yuènán lái.", vi: "Tôi đến từ Việt Nam." },
      { cn: "爸爸在医院工作。", py: "Bàba zài yīyuàn gōngzuò.", vi: "Bố làm việc ở bệnh viện." },
      { cn: "我跟朋友一起去。", py: "Wǒ gēn péngyou yìqǐ qù.", vi: "Tôi đi cùng bạn." },
      { cn: "我和他是同学。", py: "Wǒ hé tā shì tóngxué.", vi: "Tôi và anh ấy là bạn học." },
      { cn: "今天比昨天冷。", py: "Jīntiān bǐ zuótiān lěng.", vi: "Hôm nay lạnh hơn hôm qua." }
    ],
    tips: [
      "Địa điểm (在…) trong tiếng Trung luôn đặt TRƯỚC động từ, ngược với tiếng Việt ('làm việc ở bệnh viện' → 在医院工作)."
    ]
  },
  {
    id: "g_h1_08", level: "HSK 1", code: "一49–53",
    titleCn: "助词：了、吧、吗、呢",
    title: "Trợ từ động thái & ngữ khí (了 / 吧 / 吗 / 呢)",
    pattern: "V + 了 + O · Câu + 了 / 吧 / 吗 / 呢",
    explainCn: "“了”表示完成或变化；“吧”表商量/猜测；“吗”表是非疑问；“呢”表反问/继续。",
    explain: "了 biểu thị hoàn thành hoặc thay đổi tình huống; 吧 dùng đề nghị/phỏng đoán; 吗 hỏi Có/Không; 呢 hỏi ngược/nhấn mạnh đang diễn ra.",
    examples: [
      { cn: "我买了一本书。", py: "Wǒ mǎi le yì běn shū.", vi: "Tôi đã mua một quyển sách." },
      { cn: "下雨了，我们回家吧。", py: "Xiàyǔ le, wǒmen huíjiā ba.", vi: "Mưa rồi, chúng ta về nhà nhé." },
      { cn: "你是学生吗？", py: "Nǐ shì xuésheng ma?", vi: "Bạn là học sinh phải không?" },
      { cn: "我很好，你呢？", py: "Wǒ hěn hǎo, nǐ ne?", vi: "Tôi rất khỏe, còn bạn thì sao?" },
      { cn: "妈妈在厨房做饭呢。", py: "Māma zài chúfáng zuò fàn ne.", vi: "Mẹ đang nấu cơm trong bếp đấy." }
    ],
    tips: [
      "呢 đặt sau danh từ/đại từ tạo câu hỏi rút gọn rất tự nhiên: 我的手机呢？ (Điện thoại của tôi đâu rồi?)"
    ]
  },
  {
    id: "g_h1_09", level: "HSK 1", code: "一63–65",
    titleCn: "“是”字句：表示等同、说明或存在",
    title: "Câu chữ 是 (khẳng định / phủ định / tồn tại)",
    pattern: "Chủ ngữ + 是 / 不是 + Danh từ",
    explainCn: "用动词“是”表示等同、类属、特征说明或某处存在某人某物。",
    explain: "Dùng để nêu danh tính, nghề nghiệp, quốc tịch hoặc nói rõ vật đang nằm ở một vị trí nào đó.",
    examples: [
      { cn: "我是越南人。", py: "Wǒ shì Yuènán rén.", vi: "Tôi là người Việt Nam." },
      { cn: "她是我的中文老师。", py: "Tā shì wǒ de Zhōngwén lǎoshī.", vi: "Cô ấy là giáo viên tiếng Trung của tôi." },
      { cn: "王小明不是医生。", py: "Wáng Xiǎomíng bú shì yīshēng.", vi: "Vương Tiểu Minh không phải bác sĩ." },
      { cn: "桌子上是一台电脑。", py: "Zhuōzi shàng shì yì tái diànnǎo.", vi: "Trên bàn là một chiếc máy tính." },
      { cn: "今天是星期六。", py: "Jīntiān shì Xīngqīliù.", vi: "Hôm nay là thứ Bảy." }
    ],
    tips: [
      "✗ 今天是冷。 → ✓ 今天很冷。 (Không đặt 是 trực tiếp trước tính từ để miêu tả thông thường.)"
    ]
  },
  {
    id: "g_h1_10", level: "HSK 1", code: "一66–67",
    titleCn: "“有”字句：表示领有或存在",
    title: "Câu chữ 有 (sở hữu & tồn tại)",
    pattern: "Chủ ngữ / Nơi chốn + 有 / 没有 + Tân ngữ",
    explainCn: "表示人或事物拥有某物，或某处存在某人某物。",
    explain: "Diễn tả sở hữu ('có') hoặc tồn tại ('ở đâu có gì'). Dạng phủ định luôn là 没有.",
    examples: [
      { cn: "我家有四口人。", py: "Wǒ jiā yǒu sì kǒu rén.", vi: "Nhà tôi có bốn người." },
      { cn: "桌子上有一本书。", py: "Zhuōzi shàng yǒu yì běn shū.", vi: "Trên bàn có một quyển sách." },
      { cn: "学校里有很多学生。", py: "Xuéxiào lǐ yǒu hěn duō xuésheng.", vi: "Trong trường có rất nhiều học sinh." },
      { cn: "我今天没有时间。", py: "Wǒ jīntiān méiyǒu shíjiān.", vi: "Hôm nay tôi không có thời gian." },
      { cn: "他有两个中国朋友。", py: "Tā yǒu liǎng ge Zhōngguó péngyou.", vi: "Anh ấy có hai người bạn Trung Quốc." }
    ],
    tips: [
      "So sánh: 书在桌子上 (nói quyển sách đang ở đâu) vs. 桌子上有一本书 (nói trên bàn có cái gì)."
    ]
  },
  {
    id: "g_h1_11", level: "HSK 1", code: "一68–69",
    titleCn: "比较句 1：A 比 B + 形容词 / A 没有 B + 形容词",
    title: "Câu so sánh cơ bản (比 / 没有)",
    pattern: "Khẳng định: A + 比 + B + Adj · Phủ định: A + 没有 + B + Adj",
    explainCn: "用介词“比”表示程度高低比较，否定式常用“没有”。",
    explain: "Dùng để so sánh hơn/kém giữa hai người hoặc vật. Trong câu 比 không dùng 很, 非常 trước tính từ.",
    examples: [
      { cn: "今天比昨天热。", py: "Jīntiān bǐ zuótiān rè.", vi: "Hôm nay nóng hơn hôm qua." },
      { cn: "哥哥比我高。", py: "Gēge bǐ wǒ gāo.", vi: "Anh trai cao hơn tôi." },
      { cn: "这件衣服比那件贵一点儿。", py: "Zhè jiàn yīfu bǐ nà jiàn guì yìdiǎnr.", vi: "Bộ quần áo này đắt hơn bộ kia một chút." },
      { cn: "我没有他高。", py: "Wǒ méiyǒu tā gāo.", vi: "Tôi không cao bằng anh ấy." },
      { cn: "火车比飞机慢。", py: "Huǒchē bǐ fēijī màn.", vi: "Tàu hỏa chậm hơn máy bay." }
    ],
    tips: [
      "✗ 他比我很高。 → ✓ 他比我高。 / 他比我高得多。"
    ]
  },
  {
    id: "g_h1_12", level: "HSK 1", code: "一73–76",
    titleCn: "时间与钱数表达法（年、月、日、星期、钟点、元/块/毛）",
    title: "Cách nói thời gian, thứ ngày & tiền tệ",
    pattern: "Năm + 月 + 日/号 + 星期 + Sáng/Chiều + 点 + 分",
    explainCn: "汉语时间表达由大到小排列；钱数口语常用“块、毛、分”。",
    explain: "Tiếng Trung luôn sắp xếp thời gian từ đơn vị lớn đến nhỏ. Tiền tệ trong giao tiếp dùng 块 (tệ), 毛 (hào), 分 (xu).",
    examples: [
      { cn: "今天是2027年1月1日星期五。", py: "Jīntiān shì èr líng èr qī nián yī yuè yī rì Xīngqīwǔ.", vi: "Hôm nay là thứ Sáu ngày 1 tháng 1 năm 2027." },
      { cn: "现在早上八点半。", py: "Xiànzài zǎoshang bā diǎn bàn.", vi: "Bây giờ là 8 giờ rưỡi sáng." },
      { cn: "我们九点一刻见。", py: "Wǒmen jiǔ diǎn yí kè jiàn.", vi: "Chúng ta gặp nhau lúc 9 giờ 15." },
      { cn: "这杯咖啡二十五块。", py: "Zhè bēi kāfēi èrshíwǔ kuài.", vi: "Ly cà phê này 25 tệ." },
      { cn: "苹果三块五一斤。", py: "Píngguǒ sān kuài wǔ yì jīn.", vi: "Táo 3 tệ 5 một cân (500g)." }
    ],
    tips: [
      "Nói giờ dùng 两点 (KHÔNG nói 二点). 15 phút gọi là 一刻 (yí kè), 30 phút là 半 (bàn)."
    ]
  },

  // ==================== 二级语法点 — HSK 2 (12 bài × 5 ví dụ) ====================
  {
    id: "g_h2_01", level: "HSK 2", code: "二01–04",
    titleCn: "能愿动词：可能、可以、应该、愿意",
    title: "Động từ năng nguyện mở rộng (可能 / 可以 / 应该 / 愿意)",
    pattern: "S + 可能 / 可以 / 应该 / 愿意 + Động từ",
    explainCn: "表示推测（可能）、许可（可以）、义务或建议（应该）、主观乐意（愿意）。",
    explain: "Diễn tả phán đoán có thể xảy ra (可能), sự cho phép (可以), lời khuyên/nghĩa vụ (应该), sự sẵn lòng (愿意).",
    examples: [
      { cn: "明天可能会下雨。", py: "Míngtiān kěnéng huì xiàyǔ.", vi: "Ngày mai có thể sẽ mưa." },
      { cn: "我可以进来吗？", py: "Wǒ kěyǐ jìnlái ma?", vi: "Tôi có thể vào trong không?" },
      { cn: "你应该多休息。", py: "Nǐ yīnggāi duō xiūxi.", vi: "Bạn nên nghỉ ngơi nhiều hơn." },
      { cn: "我愿意帮助你。", py: "Wǒ yuànyì bāngzhù nǐ.", vi: "Tôi sẵn lòng giúp đỡ bạn." },
      { cn: "他应该快到了。", py: "Tā yīnggāi kuài dào le.", vi: "Chắc anh ấy sắp đến rồi." }
    ],
    tips: [
      "可能 có thể đứng cả trước chủ ngữ: 可能他不知道 (Có lẽ anh ấy không biết)."
    ]
  },
  {
    id: "g_h2_02", level: "HSK 2", code: "二05",
    titleCn: "动词重叠：AA、A一A、A了A、ABAB",
    title: "Động từ lặp lại (AA / A一A / A了A / ABAB)",
    pattern: "1 âm tiết: 看看 / 看一看 / 看了看 · 2 âm tiết: 休息休息",
    explainCn: "表示动作时间短、次数少或尝试一下，语气更轻松自然。",
    explain: "Diễn tả hành động ngắn, nhẹ nhàng, làm thử hoặc làm cho thoải mái hơn.",
    examples: [
      { cn: "你累了，休息休息吧。", py: "Nǐ lèi le, xiūxi xiūxi ba.", vi: "Bạn mệt rồi, nghỉ ngơi chút đi." },
      { cn: "让我看一看你的照片。", py: "Ràng wǒ kàn yi kàn nǐ de zhàopiàn.", vi: "Để tôi xem ảnh của bạn chút nào." },
      { cn: "他想了想，说不知道。", py: "Tā xiǎng le xiǎng, shuō bù zhīdào.", vi: "Anh ấy nghĩ một lát rồi nói không biết." },
      { cn: "我们一起商量商量。", py: "Wǒmen yìqǐ shāngliang shāngliang.", vi: "Chúng ta cùng bàn bạc một chút." },
      { cn: "你去问问老师吧。", py: "Nǐ qù wènwen lǎoshī ba.", vi: "Bạn đi hỏi thầy cô thử xem." }
    ],
    tips: [
      "Động từ lặp lại KHÔNG đi cùng với 正在, 不, 没 hoặc bổ ngữ số lượng."
    ]
  },
  {
    id: "g_h2_03", level: "HSK 2", code: "二17",
    titleCn: "形容词重叠：AA、AABB",
    title: "Tính từ lặp lại (AA / AABB)",
    pattern: "1 âm tiết: 慢慢 / 高高 · 2 âm tiết: 高高兴兴 / 干干净净",
    explainCn: "表示程度加深，或带有喜爱、生动、轻松的感情色彩。",
    explain: "Lặp lại tính từ giúp nhấn mạnh mức độ và tạo cảm giác sinh động, gần gũi.",
    examples: [
      { cn: "你慢慢走，别着急。", py: "Nǐ mànman zǒu, bié zháojí.", vi: "Bạn đi từ từ thôi, đừng vội." },
      { cn: "房间打扫得干干净净。", py: "Fángjiān dǎsǎo de gāngānjìngjìng.", vi: "Phòng dọn dẹp sạch bóng." },
      { cn: "孩子们高高兴兴地去上学。", py: "Háizimen gāogāoxìngxìng de qù shàngxué.", vi: "Bọn trẻ vui vẻ đi học." },
      { cn: "头发长长的，很漂亮。", py: "Tóufa chángcháng de, hěn piàoliang.", vi: "Tóc dài dài rất xinh." },
      { cn: "她舒舒服服地坐在沙发上。", py: "Tā shūshufúfú de zuò zài shāfā shàng.", vi: "Cô ấy ngồi thoải mái trên ghế sofa." }
    ],
    tips: [
      "✗ 很慢慢。 → ✓ 慢慢的。 (Tính từ đã lặp lại thì KHÔNG dùng thêm phó từ 很, 非常.)"
    ]
  },
  {
    id: "g_h2_04", level: "HSK 2", code: "二28–32",
    titleCn: "时间副词：刚、刚刚、忽然、一直、已经",
    title: "Phó từ thời gian (刚 / 刚刚 / 忽然 / 一直 / 已经)",
    pattern: "S + 刚 / 刚刚 / 忽然 / 一直 / 已经 + Động từ",
    explainCn: "描述动作刚刚发生、突然出现、持续不断或已经完成。",
    explain: "Dùng để mô tả thời gian chính xác: vừa mới (刚/刚刚), bỗng nhiên (忽然), luôn luôn/liên tục (一直), đã rồi (已经).",
    examples: [
      { cn: "我刚吃完晚饭。", py: "Wǒ gāng chī wán wǎnfàn.", vi: "Tôi vừa ăn xong bữa tối." },
      { cn: "天忽然下起雨来了。", py: "Tiān hūrán xià qǐ yǔ lái le.", vi: "Trời bỗng nhiên đổ mưa." },
      { cn: "我一直在等你。", py: "Wǒ yìzhí zài děng nǐ.", vi: "Tôi vẫn luôn đợi bạn." },
      { cn: "妈妈已经睡觉了。", py: "Māma yǐjīng shuìjiào le.", vi: "Mẹ đã đi ngủ rồi." },
      { cn: "她刚刚离开办公室。", py: "Tā gānggāng líkāi bàngōngshì.", vi: "Cô ấy vừa mới rời văn phòng." }
    ],
    tips: [
      "刚刚 đứng được cả trước lẫn sau chủ ngữ; 刚 chỉ đứng sau chủ ngữ."
    ]
  },
  {
    id: "g_h2_05", level: "HSK 2", code: "二44–47",
    titleCn: "语气副词：就、才、都、正好",
    title: "Phó từ ngữ khí (就 / 才 / 都 / 正好)",
    pattern: "Thời gian + 就 + V + 了 (sớm/nhanh) · Thời gian + 才 + V (muộn/lâu)",
    explainCn: "“就”表示发生早、顺利；“才”表示发生晚、不容易；“正好”表示恰巧。",
    explain: "就 nhấn mạnh sự sớm/nhanh/dễ dàng; 才 nhấn mạnh sự muộn/chậm/khó khăn; 正好 nghĩa là 'vừa khéo / đúng lúc'.",
    examples: [
      { cn: "他六点就起床了。", py: "Tā liù diǎn jiù qǐchuáng le.", vi: "Mới 6 giờ anh ấy đã dậy rồi." },
      { cn: "他十点才来公司。", py: "Tā shí diǎn cái lái gōngsī.", vi: "Tận 10 giờ anh ấy mới đến công ty." },
      { cn: "都已经十一点了，快睡吧。", py: "Dōu yǐjīng shíyī diǎn le, kuài shuì ba.", vi: "Đã 11 giờ rồi đấy, ngủ mau đi." },
      { cn: "你来得正好，我们正要吃饭。", py: "Nǐ lái de zhènghǎo, wǒmen zhèng yào chīfàn.", vi: "Bạn đến vừa khéo, bọn tôi đang định ăn cơm." },
      { cn: "我坐十五分钟就到了。", py: "Wǒ zuò shíwǔ fēnzhōng jiù dào le.", vi: "Tôi ngồi xe 15 phút là tới rồi." }
    ],
    tips: [
      "Nhớ nhanh: 就 thường đi với 了 ở cuối câu; 才 thường KHÔNG có 了 cuối câu."
    ]
  },
  {
    id: "g_h2_06", level: "HSK 2", code: "二52–55",
    titleCn: "介词：对、给、离、为",
    title: "Giới từ thông dụng (对 / 给 / 离 / 为)",
    pattern: "A + 离 + B + 很近/很远 · S + 对 + O + Adj/V · S + 给/为 + O + V",
    explainCn: "引出态度对象（对）、服务对象（给/为）或距离参照点（离）。",
    explain: "Đưa ra đối tượng chịu thái độ/ảnh hưởng (对), người nhận/lợi ích (给/为), hoặc mốc đo khoảng cách (离).",
    examples: [
      { cn: "我家离学校很近。", py: "Wǒ jiā lí xuéxiào hěn jìn.", vi: "Nhà tôi cách trường học rất gần." },
      { cn: "喝茶对身体很好。", py: "Hē chá duì shēntǐ hěn hǎo.", vi: "Uống trà rất tốt cho sức khỏe." },
      { cn: "妈妈给我买了一件衣服。", py: "Māma gěi wǒ mǎi le yí jiàn yīfu.", vi: "Mẹ mua cho tôi một bộ quần áo." },
      { cn: "他每天为家人做饭。", py: "Tā měitiān wèi jiārén zuò fàn.", vi: "Anh ấy mỗi ngày nấu cơm cho gia đình." },
      { cn: "老师对我非常热情。", py: "Lǎoshī duì wǒ fēicháng rèqíng.", vi: "Thầy cô đối với tôi rất nhiệt tình." }
    ],
    tips: [
      "✗ 我家从学校很近。 → ✓ 我家离学校很近。 (Nói khoảng cách phải dùng 离.)"
    ]
  },
  {
    id: "g_h2_07", level: "HSK 2", code: "二60–61",
    titleCn: "动态助词：过、着",
    title: "Trợ từ động thái (过 — kinh nghiệm / 着 — duy trì)",
    pattern: "S + V + 过 + O (đã từng) · S + V + 着 + O (đang duy trì trạng thái)",
    explainCn: "“过”表示过去的经历；“着”表示动作或状态的持续。",
    explain: "过 nói về trải nghiệm từng có trong quá khứ (phủ định: 没 V 过). 着 nói về trạng thái giữ nguyên.",
    examples: [
      { cn: "我去过北京两次。", py: "Wǒ qù guo Běijīng liǎng cì.", vi: "Tôi đã từng đi Bắc Kinh hai lần." },
      { cn: "我没吃过北京烤鸭。", py: "Wǒ méi chī guo Běijīng kǎoyā.", vi: "Tôi chưa từng ăn vịt quay Bắc Kinh." },
      { cn: "门开着呢。", py: "Mén kāi zhe ne.", vi: "Cửa đang mở đấy." },
      { cn: "她穿着一件红色的裙子。", py: "Tā chuān zhe yí jiàn hóngsè de qúnzi.", vi: "Cô ấy đang mặc một chiếc váy màu đỏ." },
      { cn: "你看过这个电影吗？", py: "Nǐ kàn guo zhège diànyǐng ma?", vi: "Bạn đã xem bộ phim này chưa?" }
    ],
    tips: [
      "So sánh: 他穿红衣服 (thói quen/hành động) vs. 他穿着红衣服 (trạng thái đang mặc trên người)."
    ]
  },
  {
    id: "g_h2_08", level: "HSK 2", code: "二74",
    titleCn: "结果补语：动词 + 懂/错/完/好/清楚/到/见",
    title: "Bổ ngữ kết quả (V + 懂 / 错 / 完 / 好 / 清楚 / 到 / 见)",
    pattern: "S + Động từ + Bổ ngữ kết quả (+ 了 + Tân ngữ)",
    explainCn: "补充说明动作产生的具体结果。",
    explain: "Đặt ngay sau động từ để nói rõ kết quả của hành động: nghe hiểu (听懂), làm xong (做完), nhìn thấy (看见), mua được (买到).",
    examples: [
      { cn: "我听懂老师的话了。", py: "Wǒ tīng dǒng lǎoshī de huà le.", vi: "Tôi đã nghe hiểu lời thầy cô nói." },
      { cn: "作业我写完了。", py: "Zuòyè wǒ xiě wán le.", vi: "Bài tập tôi viết xong rồi." },
      { cn: "你打错电话了。", py: "Nǐ dǎ cuò diànhuà le.", vi: "Bạn gọi nhầm số rồi." },
      { cn: "饭已经做好了。", py: "Fàn yǐjīng zuò hǎo le.", vi: "Cơm đã nấu xong ngon lành rồi." },
      { cn: "我买到火车票了。", py: "Wǒ mǎi dào huǒchē piào le.", vi: "Tôi mua được vé tàu hỏa rồi." }
    ],
    tips: [
      "Phủ định luôn dùng 没(有): 没听懂 (nghe không hiểu), 没做完 (chưa làm xong)."
    ]
  },
  {
    id: "g_h2_09", level: "HSK 2", code: "二75",
    titleCn: "趋向补语 1：动词 + 来 / 去 / 上 / 下 / 进 / 出 / 回",
    title: "Bổ ngữ xu hướng đơn & kép (V + 来/去/进来/出去…)",
    pattern: "V + (上/下/进/出/回/过/起) + 来/去",
    explainCn: "“来”表示朝向说话人；“去”表示背离说话人。",
    explain: "来 biểu thị hướng tiến về phía người nói; 去 biểu thị hướng đi xa người nói.",
    examples: [
      { cn: "请进来坐吧。", py: "Qǐng jìnlái zuò ba.", vi: "Mời vào trong ngồi đi." },
      { cn: "他下楼去了。", py: "Tā xiàlóu qù le.", vi: "Anh ấy xuống lầu rồi." },
      { cn: "爸爸还没回来。", py: "Bàba hái méi huílái.", vi: "Bố vẫn chưa về." },
      { cn: "快出来吃饭吧！", py: "Kuài chūlái chīfàn ba!", vi: "Mau ra ăn cơm đi!" },
      { cn: "我带了一本书回来。", py: "Wǒ dài le yì běn shū huílái.", vi: "Tôi đã mang một quyển sách về." }
    ],
    tips: [
      "Nếu có tân ngữ chỉ địa điểm, luôn đặt TRƯỚC 来/去: 进房间来 (đúng), 进来房间 (sai)."
    ]
  },
  {
    id: "g_h2_10", level: "HSK 2", code: "二76",
    titleCn: "状态补语：动词 + 得 + 形容词性词语",
    title: "Bổ ngữ trạng thái với 得",
    pattern: "S + (V + O) + V + 得 + (很 / 非常) + Tính từ",
    explainCn: "用结构助词“得”引出对动作方式、状态或程度的评价。",
    explain: "Dùng để nhận xét, đánh giá mức độ hoặc trạng thái thực hiện hành động (làm rất tốt, chạy rất nhanh, nói rất lưu loát).",
    examples: [
      { cn: "她说汉语说得很流利。", py: "Tā shuō Hànyǔ shuō de hěn liúlì.", vi: "Cô ấy nói tiếng Trung rất lưu loát." },
      { cn: "你今天起得真早。", py: "Nǐ jīntiān qǐ de zhēn zǎo.", vi: "Hôm nay bạn dậy sớm thật." },
      { cn: "妈妈做菜做得非常好。", py: "Māma zuò cài zuò de fēicháng hǎo.", vi: "Mẹ nấu ăn rất giỏi." },
      { cn: "他跑得比我快。", py: "Tā pǎo de bǐ wǒ kuài.", vi: "Anh ấy chạy nhanh hơn tôi." },
      { cn: "昨晚我睡得不太好。", py: "Zuówǎn wǒ shuì de bú tài hǎo.", vi: "Tối qua tôi ngủ không ngon lắm." }
    ],
    tips: [
      "Phủ định luôn đặt 不 sau 得: 跑得不快 (KHÔNG nói 不跑得快)."
    ]
  },
  {
    id: "g_h2_11", level: "HSK 2", code: "二90",
    titleCn: "“是……的”句 1：强调时间、地点、方式、动作者",
    title: "Câu nhấn mạnh 是……的",
    pattern: "S + 是 + [Thời gian / Địa điểm / Cách thức / Người] + V + 的",
    explainCn: "针对已经发生的事情，强调动作发生的时间、地点、方式或发出者。",
    explain: "Nhấn mạnh THỜI GIAN, ĐỊA ĐIỂM, CÁCH THỨC hoặc AI là người thực hiện một việc đã xảy ra.",
    examples: [
      { cn: "我是昨天到北京的。", py: "Wǒ shì zuótiān dào Běijīng de.", vi: "Tôi đến Bắc Kinh vào ngày hôm qua." },
      { cn: "我们是坐飞机来的。", py: "Wǒmen shì zuò fēijī lái de.", vi: "Chúng tôi đi máy bay đến." },
      { cn: "这本书是在书店买的。", py: "Zhè běn shū shì zài shūdiàn mǎi de.", vi: "Quyển sách này là mua ở hiệu sách." },
      { cn: "这顿饭是妈妈做的。", py: "Zhè dùn fàn shì māma zuò de.", vi: "Bữa cơm này là mẹ nấu." },
      { cn: "你是什么时候认识他的？", py: "Nǐ shì shénme shíhou rènshi tā de?", vi: "Bạn quen anh ấy từ khi nào?" }
    ],
    tips: [
      "Trong câu khẳng định có thể lược 是 nhưng KHÔNG được bỏ 的; dạng phủ định bắt buộc giữ 不是."
    ]
  },
  {
    id: "g_h2_12", level: "HSK 2", code: "二100–106",
    titleCn: "常见复句：虽然……但是…… / 因为……所以…… / 如果……就…… / 一……就……",
    title: "Các câu ghép thông dụng (虽然…但是 / 因为…所以 / 如果…就 / 一…就)",
    pattern: "虽然 A，但是 B · 因为 A，所以 B · 如果 A，就 B · 一 A，就 B",
    explainCn: "用于表达转折、因果、假设和紧缩关系。",
    explain: "4 cặp liên từ xương sống của HSK 2: Tuy… nhưng…, Vì… nên…, Nếu… thì…, Hễ/vừa… là…",
    examples: [
      { cn: "虽然很累，但是我很开心。", py: "Suīrán hěn lèi, dànshì wǒ hěn kāixīn.", vi: "Tuy rất mệt nhưng tôi rất vui." },
      { cn: "因为下雨，所以比赛取消了。", py: "Yīnwèi xiàyǔ, suǒyǐ bǐsài qǔxiāo le.", vi: "Vì trời mưa nên trận đấu bị hủy." },
      { cn: "如果有时间，我就去看你。", py: "Rúguǒ yǒu shíjiān, wǒ jiù qù kàn nǐ.", vi: "Nếu có thời gian tôi sẽ đến thăm bạn." },
      { cn: "我一到家就给你打电话。", py: "Wǒ yí dào jiā jiù gěi nǐ dǎ diànhuà.", vi: "Tôi vừa về đến nhà là gọi cho bạn ngay." },
      { cn: "虽然这件衣服贵，但是质量很好。", py: "Suīrán zhè jiàn yīfu guì, dànshì zhìliàng hěn hǎo.", vi: "Tuy chiếc áo này đắt nhưng chất lượng rất tốt." }
    ],
    tips: [
      "Trong tiếng Trung có thể dùng cặp 虽然……但是…… và 因为……所以…… cùng lúc (khác tiếng Anh không dùng although… but)."
    ]
  },

  // ==================== 三级语法点 — HSK 3 (12 bài × 5 ví dụ) ====================
  {
    id: "g_h3_01", level: "HSK 3", code: "三01–02",
    titleCn: "能愿动词：敢、需要",
    title: "Động từ năng nguyện (敢 — dám / 需要 — cần)",
    pattern: "S + 敢 / 不敢 / 需要 / 不需要 + Động từ",
    explainCn: "“敢”表示有勇气做某事；“需要”表示必须有某种条件或行动。",
    explain: "敢 diễn tả sự can đảm ('dám làm gì'); 需要 diễn tả sự cần thiết ('cần').",
    examples: [
      { cn: "我不敢一个人走夜路。", py: "Wǒ bù gǎn yígèrén zǒu yèlù.", vi: "Tôi không dám đi đường tối một mình." },
      { cn: "你敢骑马吗？", py: "Nǐ gǎn qí mǎ ma?", vi: "Bạn có dám cưỡi ngựa không?" },
      { cn: "我们需要提前订票。", py: "Wǒmen xūyào tíqián dìng piào.", vi: "Chúng ta cần đặt vé trước." },
      { cn: "学好中文需要每天练习。", py: "Xué hǎo Zhōngwén xūyào měitiān liànxí.", vi: "Học tốt tiếng Trung cần luyện tập mỗi ngày." },
      { cn: "这件事不需要担心。", py: "Zhè jiàn shì bù xūyào dānxīn.", vi: "Chuyện này không cần phải lo lắng." }
    ],
    tips: [
      "Khi nói 'không cần', có thể dùng 不用 (búyòng) trong khẩu ngữ cho tự nhiên hơn."
    ]
  },
  {
    id: "g_h3_02", level: "HSK 3", code: "三03",
    titleCn: "动宾式离合词：帮忙、见面、结婚、睡觉、洗澡、散步",
    title: "Từ ly hợp động-tân (帮忙 / 见面 / 结婚 / 睡觉 / 洗澡)",
    pattern: "A + B → A + 了/过/着/数量词 + B (KHÔNG thêm tân ngữ trực tiếp sau AB)",
    explainCn: "两个语素之间可以插入“了、过、着”、数量词或定语。",
    explain: "Là từ có thể tách đôi để chèn 了, 过, số lượng hoặc đại từ vào giữa (ví dụ: 帮他的忙, 见个面).",
    examples: [
      { cn: "我想请你帮个忙。", py: "Wǒ xiǎng qǐng nǐ bāng ge máng.", vi: "Tôi muốn nhờ bạn giúp một tay." },
      { cn: "我们周末见了面。", py: "Wǒmen zhōumò jiàn le miàn.", vi: "Cuối tuần chúng tôi đã gặp mặt." },
      { cn: "她去年结婚了。", py: "Tā qùnián jié hūn le.", vi: "Cô ấy kết hôn năm ngoái." },
      { cn: "我睡了八个小时觉。", py: "Wǒ shuì le bā ge xiǎoshí jiào.", vi: "Tôi đã ngủ tám tiếng đồng hồ." },
      { cn: "饭后我们去散散步吧。", py: "Fàn hòu wǒmen qù sàn san bù ba.", vi: "Sau bữa ăn mình đi dạo chút đi." }
    ],
    tips: [
      "✗ 我想帮忙你。 → ✓ 我想帮你 / 帮你的忙。",
      "✗ 我见面他。 → ✓ 我跟他见面。"
    ]
  },
  {
    id: "g_h3_03", level: "HSK 3", code: "三05–06",
    titleCn: "疑问代词的非疑问用法（任指与不定指）",
    title: "Cách dùng phi nghi vấn của đại từ nghi vấn (任指 / 不定指)",
    pattern: "什么/谁/哪儿 + 都/也… · 什么…就… (lặp lại)",
    explainCn: "不表示提问，而是表示“任何（全称）”或“随便哪一个”。",
    explain: "Không dùng để hỏi mà mang nghĩa 'bất cứ ai/cái gì/đâu' hoặc dùng cặp song song (càng… càng / cái gì… cái đó).",
    examples: [
      { cn: "我什么都不想吃。", py: "Wǒ shénme dōu bù xiǎng chī.", vi: "Tôi chẳng muốn ăn gì cả." },
      { cn: "谁都可以参加这个活动。", py: "Shéi dōu kěyǐ cānjiā zhège huódòng.", vi: "Ai cũng có thể tham gia hoạt động này." },
      { cn: "你想吃什么就买什么。", py: "Nǐ xiǎng chī shénme jiù mǎi shénme.", vi: "Bạn muốn ăn gì thì mua cái đó." },
      { cn: "哪儿有好吃的，我们就去哪儿。", py: "Nǎr yǒu hǎochī de, wǒmen jiù qù nǎr.", vi: "Ở đâu có đồ ngon thì chúng tôi đi đó." },
      { cn: "周末他哪儿也没去。", py: "Zhōumò tā nǎr yě méi qù.", vi: "Cuối tuần anh ấy chẳng đi đâu cả." }
    ],
    tips: [
      "Trong câu任指 (chỉ tất cả), đại từ nghi vấn thường đi kèm 都 hoặc 也 ngay phía sau."
    ]
  },
  {
    id: "g_h3_04", level: "HSK 3", code: "三10–13",
    titleCn: "程度副词：比较、更加、还、相当",
    title: "Phó từ mức độ nâng cao (比较 / 更加 / 还 / 相当)",
    pattern: "S + 比较 / 更加 / 相当 + Tính từ / Động từ tâm lý",
    explainCn: "细微表达程度差异：“比较”（相对）、“更加”（递进）、“相当”（很高）。",
    explain: "Phân biệt sắc thái mức độ: 比较 (khá/tương đối), 更加 (càng thêm), 相当 (khá là cao), 还 (cũng tạm/cũng còn).",
    examples: [
      { cn: "这里的环境比较安静。", py: "Zhèlǐ de huánjìng bǐjiào ānjìng.", vi: "Môi trường ở đây khá yên tĩnh." },
      { cn: "锻炼以后身体更加健康了。", py: "Duànliàn yǐhòu shēntǐ gèngjiā jiànkāng le.", vi: "Sau khi tập thể dục cơ thể càng khỏe mạnh hơn." },
      { cn: "他的汉语水平相当高。", py: "Tā de Hànyǔ shuǐpíng xiāngdāng gāo.", vi: "Trình độ tiếng Trung của anh ấy khá cao." },
      { cn: "我觉得这个题还行。", py: "Wǒ juéde zhège tí hái xíng.", vi: "Tôi thấy bài này cũng ổn." },
      { cn: "今天比昨天更加冷了。", py: "Jīntiān bǐ zuótiān gèngjiā lěng le.", vi: "Hôm nay lại càng lạnh hơn hôm qua." }
    ],
    tips: [
      "比较 mang tính tương đối khách quan, rất thích hợp khi muốn nói giảm nói tránh lịch sự."
    ]
  },
  {
    id: "g_h3_05", level: "HSK 3", code: "三41–48",
    titleCn: "语气副词：当然、到底、反正、果然、简直、难道",
    title: "Phó từ ngữ khí HSK 3 (当然 / 到底 / 反正 / 果然 / 难道)",
    pattern: "Đứng trước vị ngữ hoặc đầu câu để nhấn mạnh thái độ người nói",
    explainCn: "增强句子语气，在听力和阅读理解中非常高频。",
    explain: "Tăng sắc thái cảm xúc, cực kỳ hay gặp trong bài đọc & nghe HSK 3: đương nhiên, rốt cuộc, dù sao đi nữa, quả nhiên, chẳng lẽ.",
    examples: [
      { cn: "我当然愿意帮你！", py: "Wǒ dāngrán yuànyì bāng nǐ!", vi: "Đương nhiên tôi sẵn lòng giúp bạn rồi!" },
      { cn: "你到底去不去？", py: "Nǐ dàodǐ qù bú qù?", vi: "Rốt cuộc bạn có đi hay không?" },
      { cn: "反正今天下雨，我们在家吧。", py: "Fǎnzhèng jīntiān xiàyǔ, wǒmen zài jiā ba.", vi: "Dù sao hôm nay cũng mưa, mình ở nhà đi." },
      { cn: "天气预报说下雨，下午果然下了。", py: "Tiānqì yùbào shuō xiàyǔ, xiàwǔ guǒrán xià le.", vi: "Dự báo thời tiết bảo mưa, chiều quả nhiên mưa thật." },
      { cn: "难道你忘了我们的约定？", py: "Nándào nǐ wàng le wǒmen de yuēdìng?", vi: "Chẳng lẽ bạn quên hẹn của chúng ta rồi?" }
    ],
    tips: [
      "Câu có 难道 thường là câu hỏi tu từ kết thúc bằng dấu chấm hỏi và mang hàm ý ngược lại."
    ]
  },
  {
    id: "g_h3_06", level: "HSK 3", code: "三63",
    titleCn: "介词：除了……（以外），还 / 也 / 都……",
    title: "Giới từ 除了 (bao gồm & loại trừ)",
    pattern: "除了 + A (以外)，还 / 也 + B (gồm) · 除了 + A，都 + B (trừ)",
    explainCn: "配“还/也”表示补充包含；配“都”表示排除例外。",
    explain: "Đi với 还/也 nghĩa là 'ngoài A ra còn có B'; đi với 都 nghĩa là 'trừ A ra tất cả đều…'.",
    examples: [
      { cn: "除了中文以外，我还会说英语。", py: "Chúle Zhōngwén yǐwài, wǒ hái huì shuō Yīngyǔ.", vi: "Ngoài tiếng Trung ra tôi còn biết nói tiếng Anh." },
      { cn: "除了他，大家都来了。", py: "Chúle tā, dàjiā dōu lái le.", vi: "Trừ anh ấy ra mọi người đều đã đến." },
      { cn: "除了北京，我还想去上海。", py: "Chúle Běijīng, wǒ hái xiǎng qù Shànghǎi.", vi: "Ngoài Bắc Kinh ra tôi còn muốn đi Thượng Hải." },
      { cn: "除了周末，他每天都很忙。", py: "Chúle zhōumò, tā měitiān dōu hěn máng.", vi: "Trừ cuối tuần ra ngày nào anh ấy cũng rất bận." },
      { cn: "除了便宜，这个房子也很舒服。", py: "Chúle piányi, zhège fángzi yě hěn shūfu.", vi: "Ngoài rẻ ra căn nhà này cũng rất thoải mái." }
    ],
    tips: [
      "Phần 以外 có thể lược bỏ hoàn toàn mà không đổi nghĩa."
    ]
  },
  {
    id: "g_h3_07", level: "HSK 3", code: "三74–75",
    titleCn: "固定格式：越……越…… / 一……也/都 + 不/没……",
    title: "Cấu trúc cố định (越……越…… / 一……也/都 + 不/没……)",
    pattern: "越 + V/Adj + 越 + V/Adj · 一 + Lượng từ + N + 也/都 + 不/没 + V",
    explainCn: "“越……越……”表示程度同步加深；“一……也/都……”强调完全没有。",
    explain: "越…越… diễn tả 'càng… càng…'; 一…也/都… nhấn mạnh phủ định tuyệt đối 'một chút/một cái cũng không'.",
    examples: [
      { cn: "雨越下越大。", py: "Yǔ yuè xià yuè dà.", vi: "Mưa càng lúc càng to." },
      { cn: "中文越学越有意思。", py: "Zhōngwén yuè xué yuè yǒuyìsi.", vi: "Tiếng Trung càng học càng thú vị." },
      { cn: "我一点儿也不累。", py: "Wǒ yìdiǎnr yě bú lèi.", vi: "Tôi không mệt chút nào cả." },
      { cn: "他一句话也没说。", py: "Tā yí jù huà yě méi shuō.", vi: "Anh ấy một câu cũng không nói." },
      { cn: "教室里一个人也没有。", py: "Jiàoshì lǐ yígèrén yě méiyǒu.", vi: "Trong lớp học không có lấy một bóng người." }
    ],
    tips: [
      "✗ 我一点儿很累。 → ✓ 我一点儿也不累。 (一点儿 chỉ dùng trong câu phủ định với 也/都.)"
    ]
  },
  {
    id: "g_h3_08", level: "HSK 3", code: "三78",
    titleCn: "可能补语：动词 + 得 / 不 + 结果/趋向/了",
    title: "Bổ ngữ khả năng (V + 得/不 + 结果/趋向/了)",
    pattern: "Khẳng định: V + 得 + 懂/完/到/了 · Phủ định: V + 不 + 懂/完/到/了",
    explainCn: "表示主观或客观条件下能不能完成某一动作。",
    explain: "Diễn tả có khả năng làm được hay không (听得懂 = nghe hiểu được, 听不懂 = nghe không hiểu được, 去不了 = không đi nổi).",
    examples: [
      { cn: "你听得懂他说的话吗？", py: "Nǐ tīng de dǒng tā shuō de huà ma?", vi: "Bạn có nghe hiểu lời anh ấy nói không?" },
      { cn: "这么多菜，我吃不完。", py: "Zhème duō cài, wǒ chī bù wán.", vi: "Nhiều món thế này tôi ăn không hết." },
      { cn: "太远了，我们走不到。", py: "Tài yuǎn le, wǒmen zǒu bú dào.", vi: "Xa quá, chúng tôi đi bộ không tới nổi." },
      { cn: "今天太忙了，我去不了。", py: "Jīntiān tài máng le, wǒ qù bù liǎo.", vi: "Hôm nay bận quá, tôi không đi được." },
      { cn: "这双鞋你穿得下吗？", py: "Zhè shuāng xié nǐ chuān de xià ma?", vi: "Đôi giày này bạn đi vừa không?" }
    ],
    tips: [
      "Bổ ngữ khả năng chủ yếu dùng trong câu phủ định và câu hỏi."
    ]
  },
  {
    id: "g_h3_09", level: "HSK 3", code: "三84",
    titleCn: "“把”字句：表示处置",
    title: "Câu chữ 把 (xử lý, tác động lên vật xác định)",
    pattern: "S + 把 + Tân ngữ (xác định) + Động từ + Thành phần khác (了/结果/趋向/地点)",
    explainCn: "强调动作对特定宾语产生的处置和结果。",
    explain: "Dùng khi người nói muốn nhấn mạnh tác động lên một đối tượng xác định làm thay đổi vị trí, trạng thái hoặc kết quả của nó.",
    examples: [
      { cn: "请把窗户关上。", py: "Qǐng bǎ chuānghu guān shàng.", vi: "Làm ơn đóng cửa sổ lại." },
      { cn: "我把作业做完了。", py: "Wǒ bǎ zuòyè zuò wán le.", vi: "Tôi đã làm xong bài tập rồi." },
      { cn: "他把手机放在桌子上。", py: "Tā bǎ shǒujī fàng zài zhuōzi shàng.", vi: "Anh ấy đặt điện thoại lên bàn." },
      { cn: "你把这句话翻译成中文。", py: "Nǐ bǎ zhè jù huà fānyì chéng Zhōngwén.", vi: "Bạn hãy dịch câu này sang tiếng Trung." },
      { cn: "别把钥匙忘了。", py: "Bié bǎ yàoshi wàng le.", vi: "Đừng quên chìa khóa nhé." }
    ],
    tips: [
      "✗ 我把书买。 → ✓ 我把书买了 / 放在包里。 (Sau động từ câu 把 BẮT BUỘC phải có thành phần khác.)"
    ]
  },
  {
    id: "g_h3_10", level: "HSK 3", code: "三85",
    titleCn: "被动句：主语 + 被 / 叫 / 让 + 施事 + 动词 + 其他成分",
    title: "Câu bị động (被 / 叫 / 让)",
    pattern: "Chủ ngữ chịu tác động + 被 (+ Tác nhân) + V + Thành phần khác",
    explainCn: "表示主语受到某种动作的影响，常带有不如意或强调结果之意。",
    explain: "Diễn tả hành động bị động. Trong văn nói thân mật hay dùng 叫 / 让 (bắt buộc có tác nhân phía sau).",
    examples: [
      { cn: "我的蛋糕被弟弟吃了。", py: "Wǒ de dàngāo bèi dìdi chī le.", vi: "Bánh ngọt của tôi bị em trai ăn mất rồi." },
      { cn: "手机被我放在家里了。", py: "Shǒujī bèi wǒ fàng zài jiālǐ le.", vi: "Điện thoại bị tôi để quên ở nhà rồi." },
      { cn: "他被老师表扬了。", py: "Tā bèi lǎoshī biǎoyáng le.", vi: "Anh ấy được cô giáo khen ngợi." },
      { cn: "杯子叫小猫打破了。", py: "Bēizi jiào xiǎo māo dǎ pò le.", vi: "Cái cốc bị mèo con làm vỡ mất rồi." },
      { cn: "这件事被大家知道了。", py: "Zhè jiàn shì bèi dàjiā zhīdào le.", vi: "Chuyện này đã bị mọi người biết rồi." }
    ],
    tips: [
      "Với 被 có thể lược bỏ người gây ra hành động (被偷了 = bị mất trộm), nhưng với 叫/让 bắt buộc phải có tân ngữ."
    ]
  },
  {
    id: "g_h3_11", level: "HSK 3", code: "三88",
    titleCn: "兼语句：主语 + 叫 / 派 / 请 / 让 + 兼语 + 动词 + 宾语",
    title: "Câu kiêm ngữ (叫 / 请 / 让 / 派)",
    pattern: "S + 让 / 请 / 叫 + Người + V (+ O)",
    explainCn: "第一个动词的宾语同时充当第二个动词的主语。",
    explain: "Tân ngữ của động từ thứ nhất đồng thời là chủ ngữ của động từ thứ hai ('bảo ai làm gì', 'mời ai làm gì').",
    examples: [
      { cn: "妈妈让我早点儿睡觉。", py: "Māma ràng wǒ zǎodiǎnr shuìjiào.", vi: "Mẹ bảo tôi đi ngủ sớm." },
      { cn: "老师请他回答问题。", py: "Lǎoshī qǐng tā huídá wèntí.", vi: "Thầy giáo mời anh ấy trả lời câu hỏi." },
      { cn: "经理派我去上海出差。", py: "Jīnglǐ pài wǒ qù Shànghǎi chūchāi.", vi: "Giám đốc cử tôi đi công tác Thượng Hải." },
      { cn: "爸爸叫我帮他买菜。", py: "Bàba jiào wǒ bāng tā mǎi cài.", vi: "Bố bảo tôi đi mua rau giúp bố." },
      { cn: "这个好消息让大家很高兴。", py: "Zhège hǎo xiāoxi ràng dàjiā hěn gāoxìng.", vi: "Tin vui này khiến mọi người rất vui." }
    ],
    tips: [
      "Phủ định luôn đặt trước động từ đầu tiên: 妈妈不让我去 (KHÔNG nói 妈妈让我不去)."
    ]
  },
  {
    id: "g_h3_12", level: "HSK 3", code: "三98–103",
    titleCn: "进阶复句：不仅……而且…… / 只有……才…… / 要是……就……",
    title: "Câu ghép nâng cao HSK 3 (不仅…而且 / 只有…才 / 要是…就)",
    pattern: "不仅 A，而且 B · 只有 A，才 B · 要是 A，就 B",
    explainCn: "表达递进、必要条件和口语假设关系。",
    explain: "Mở rộng diễn đạt tự nhiên hơn trong bài đọc & viết HSK 3: không những… mà còn…, chỉ có… mới…, nếu như… thì…",
    examples: [
      { cn: "他不仅会说中文，而且写得很好。", py: "Tā bùjǐn huì shuō Zhōngwén, érqiě xiě de hěn hǎo.", vi: "Anh ấy không những biết nói tiếng Trung mà còn viết rất đẹp." },
      { cn: "只有坚持下去，才能成功。", py: "Zhǐyǒu jiānchí xiàqù, cái néng chénggōng.", vi: "Chỉ có kiên trì đến cùng mới có thể thành công." },
      { cn: "要是明天不下雨，我们就去爬山。", py: "Yàoshi míngtiān bú xiàyǔ, wǒmen jiù qù páshān.", vi: "Nếu ngày mai không mưa thì chúng tôi đi leo núi." },
      { cn: "这家店不仅便宜，而且服务好。", py: "Zhè jiā diàn bùjǐn piányi, érqiě fúwù hǎo.", vi: "Cửa hàng này không những rẻ mà phục vụ còn tốt." },
      { cn: "要是你有困难，随时告诉我。", py: "Yàoshi nǐ yǒu kùnnan, suíshí gàosu wǒ.", vi: "Nếu bạn gặp khó khăn thì cứ nói với tôi bất cứ lúc nào." }
    ],
    tips: [
      "Phân biệt: 只要……就…… (điều kiện đủ) vs. 只有……才…… (điều kiện duy nhất / bắt buộc)."
    ]
  },

  // ==================== HSK 4 (8 bài × 5 ví dụ) ====================
  {
    id: "g_h4_01", level: "HSK 4", code: "四01",
    titleCn: "只要……就……",
    title: "Chỉ cần… là…: 只要……就……",
    pattern: "只要 + Điều kiện đủ，(S) + 就 + Kết quả",
    explainCn: "表示充分条件，只要具备前一个条件就能产生后面的结果。",
    explain: "Diễn tả điều kiện đủ: chỉ cần có điều kiện A thì chắc chắn có kết quả B.",
    examples: [
      { cn: "只要努力学习，就能学好中文。", py: "Zhǐyào nǔlì xuéxí, jiù néng xué hǎo Zhōngwén.", vi: "Chỉ cần chăm chỉ học là có thể học tốt tiếng Trung." },
      { cn: "只要不下雨，我们就去爬山。", py: "Zhǐyào bú xiàyǔ, wǒmen jiù qù páshān.", vi: "Chỉ cần không mưa thì chúng tôi sẽ đi leo núi." },
      { cn: "只要你开心，我就放心了。", py: "Zhǐyào nǐ kāixīn, wǒ jiù fàngxīn le.", vi: "Chỉ cần bạn vui là tôi yên tâm rồi." },
      { cn: "只要提前准备，考试就不难。", py: "Zhǐyào tíqián zhǔnbèi, kǎoshì jiù bù nán.", vi: "Chỉ cần chuẩn bị trước thì kỳ thi không khó." },
      { cn: "只要有手机，出门就很方便。", py: "Zhǐyào yǒu shǒujī, chūmén jiù hěn fāngbiàn.", vi: "Chỉ cần có điện thoại thì ra ngoài rất tiện." }
    ],
    tips: ["只要 luôn đi kèm với 就 ở vế kết quả."]
  },
  {
    id: "g_h4_02", level: "HSK 4", code: "四02",
    titleCn: "只有……才……",
    title: "Chỉ có… mới…: 只有……才……",
    pattern: "只有 + Điều kiện cần，(S) + 才 + Kết quả",
    explainCn: "表示唯一必要条件。",
    explain: "Nhấn mạnh điều kiện duy nhất / bắt buộc để đạt được kết quả.",
    examples: [
      { cn: "只有每天练习，才能说好汉语。", py: "Zhǐyǒu měitiān liànxí, cái néng shuō hǎo Hànyǔ.", vi: "Chỉ có luyện tập mỗi ngày mới có thể nói giỏi tiếng Trung." },
      { cn: "只有他知道这个秘密。", py: "Zhǐyǒu tā zhīdào zhège mìmì.", vi: "Chỉ có anh ấy biết bí mật này." },
      { cn: "只有努力工作，才能成功。", py: "Zhǐyǒu nǔlì gōngzuò, cái néng chénggōng.", vi: "Chỉ có làm việc chăm chỉ mới có thể thành công." },
      { cn: "只有亲自去过，才会明白。", py: "Zhǐyǒu qīnzì qù guo, cái huì míngbai.", vi: "Chỉ có tự mình đi qua mới hiểu được." },
      { cn: "只有健康最重要。", py: "Zhǐyǒu jiànkāng zuì zhòngyào.", vi: "Chỉ có sức khỏe là quan trọng nhất." }
    ],
    tips: ["只有 luôn đi kèm với 才 (không ghép với 就)."]
  },
  {
    id: "g_h4_03", level: "HSK 4", code: "四03",
    titleCn: "无论……都……",
    title: "Bất kể… đều…: 无论……都……",
    pattern: "无论 + Điều kiện / Câu hỏi，(S) + 都 + Kết quả",
    explainCn: "表示在任何条件下结果都不会改变。",
    explain: "Kết quả không thay đổi dù bất cứ điều kiện nào xảy ra (tương đương 不管……都……).",
    examples: [
      { cn: "无论天气怎么样，他每天都跑步。", py: "Wúlùn tiānqì zěnmeyàng, tā měitiān dōu pǎobù.", vi: "Bất kể thời tiết thế nào, anh ấy ngày nào cũng chạy bộ." },
      { cn: "无论发生什么，我都会帮你。", py: "Wúlùn fāshēng shénme, wǒ dōu huì bāng nǐ.", vi: "Bất kể chuyện gì xảy ra, tôi đều sẽ giúp bạn." },
      { cn: "无论多忙，都要记得吃饭。", py: "Wúlùn duō máng, dōu yào jìde chīfàn.", vi: "Bất kể bận đến đâu cũng phải nhớ ăn cơm." },
      { cn: "无论去哪儿，我都带着书。", py: "Wúlùn qù nǎr, wǒ dōu dài zhe shū.", vi: "Bất kể đi đâu tôi cũng mang theo sách." },
      { cn: "无论成功还是失败，都要坚持。", py: "Wúlùn chénggōng háishi shībài, dōu yào jiānchí.", vi: "Bất kể thành công hay thất bại đều phải kiên trì." }
    ],
    tips: ["Vế sau 无论 luôn cần 都 hoặc 也."]
  },
  {
    id: "g_h4_04", level: "HSK 4", code: "四04",
    titleCn: "即使……也……",
    title: "Cho dù… cũng…: 即使……也……",
    pattern: "即使 + Giả thiết nhượng bộ，(S) + 也 + Kết quả",
    explainCn: "提出假设性让步，强调结果不变。",
    explain: "Đưa ra một tình huống giả định cực đoan nhưng kết quả vẫn không đổi.",
    examples: [
      { cn: "即使下雨，比赛也会继续进行。", py: "Jíshǐ xiàyǔ, bǐsài yě huì jìxù jìnxíng.", vi: "Cho dù trời mưa, trận đấu cũng sẽ tiếp tục diễn ra." },
      { cn: "即使很累，我也会完成工作。", py: "Jíshǐ hěn lèi, wǒ yě huì wánchéng gōngzuò.", vi: "Cho dù rất mệt, tôi cũng sẽ hoàn thành công việc." },
      { cn: "即使失败了，也没关系。", py: "Jíshǐ shībài le, yě méi guānxi.", vi: "Cho dù thất bại rồi cũng không sao." },
      { cn: "即使你忘了，我也记得你的生日。", py: "Jíshǐ nǐ wàng le, wǒ yě jìde nǐ de shēngrì.", vi: "Cho dù bạn quên, tôi vẫn nhớ sinh nhật của bạn." },
      { cn: "即使只有一次机会，也要试一试。", py: "Jíshǐ zhǐyǒu yí cì jīhuì, yě yào shì yi shì.", vi: "Cho dù chỉ có một cơ hội cũng phải thử xem sao." }
    ],
    tips: ["So sánh: 即使 (giả thiết chưa xảy ra) vs. 虽然 (sự thật đã/đang xảy ra)."]
  },
  {
    id: "g_h4_05", level: "HSK 4", code: "四05",
    titleCn: "除了……以外",
    title: "Ngoài… ra: 除了……以外",
    pattern: "除了 + A + (以外)，还 / 也 / 都 + B",
    explainCn: "搭配“还/也”表追加；搭配“都”表排除。",
    explain: "Dùng với 还/也 nghĩa là 'ngoài A ra còn có B'; dùng với 都 nghĩa là 'trừ A ra tất cả đều B'.",
    examples: [
      { cn: "除了中文以外，我还会说英语。", py: "Chúle Zhōngwén yǐwài, wǒ hái huì shuō Yīngyǔ.", vi: "Ngoài tiếng Trung ra tôi còn biết nói tiếng Anh." },
      { cn: "除了他以外，大家都来了。", py: "Chúle tā yǐwài, dàjiā dōu lái le.", vi: "Trừ anh ấy ra mọi người đều đã đến." },
      { cn: "除了北京，我还想去西安。", py: "Chúle Běijīng, wǒ hái xiǎng qù Xī'ān.", vi: "Ngoài Bắc Kinh ra tôi còn muốn đi Tây An." },
      { cn: "除了周末，他每天都很忙。", py: "Chúle zhōumò, tā měitiān dōu hěn máng.", vi: "Trừ cuối tuần ra ngày nào anh ấy cũng rất bận." },
      { cn: "除了便宜，这个房子也很舒服。", py: "Chúle piányi, zhège fángzi yě hěn shūfu.", vi: "Ngoài rẻ ra căn nhà này còn rất thoải mái." }
    ],
    tips: ["Ở HSK 4, 以外 có thể thay bằng 之外 (zhīwài) cho trang trọng hơn."]
  },
  {
    id: "g_h4_06", level: "HSK 4", code: "四06",
    titleCn: "尽管……但是……",
    title: "Tuy rằng… nhưng…: 尽管……但是……",
    pattern: "尽管 + Sự thật，但是 / 可是 + Vế đối lập",
    explainCn: "比“虽然……但是……”语气更正式，常用于书面语。",
    explain: "Trang trọng hơn 虽然……但是……, nhấn mạnh sự thật đã tồn tại ở vế trước.",
    examples: [
      { cn: "尽管工作很忙，但是他坚持锻炼。", py: "Jǐnguǎn gōngzuò hěn máng, dànshì tā jiānchí duànliàn.", vi: "Tuy công việc rất bận nhưng anh ấy vẫn kiên trì tập luyện." },
      { cn: "尽管年纪大了，爷爷的身体还是很好。", py: "Jǐnguǎn niánjì dà le, yéye de shēntǐ háishi hěn hǎo.", vi: "Dù đã lớn tuổi nhưng sức khỏe của ông vẫn rất tốt." },
      { cn: "尽管路很远，我们还是准时到了。", py: "Jǐnguǎn lù hěn yuǎn, wǒmen háishi zhǔnshí dào le.", vi: "Dù đường rất xa nhưng chúng tôi vẫn đến đúng giờ." },
      { cn: "尽管外面很冷，屋里却很暖和。", py: "Jǐnguǎn wàimian hěn lěng, wūlǐ què hěn nuǎnhuo.", vi: "Dù bên ngoài rất lạnh nhưng trong phòng lại rất ấm áp." },
      { cn: "尽管第一次失败了，他也没有放弃。", py: "Jǐnguǎn dì-yī cì shībài le, tā yě méiyǒu fàngqì.", vi: "Dù lần đầu thất bại nhưng anh ấy không hề bỏ cuộc." }
    ],
    tips: ["Có thể kết hợp với 却 (què) ở vế sau để tăng tính đối lập."]
  },
  {
    id: "g_h4_07", level: "HSK 4", code: "四07",
    titleCn: "不但……而且……",
    title: "Không những… mà còn…: 不但……而且……",
    pattern: "不但 + A，而且 + B",
    explainCn: "书面语高频递进复句。",
    explain: "Tương đương 不仅……而且……, rất hay xuất hiện trong văn viết và đề đọc hiểu HSK 4.",
    examples: [
      { cn: "他不但学习好，而且乐于助人。", py: "Tā búdàn xuéxí hǎo, érqiě lèyú zhùrén.", vi: "Anh ấy không những học giỏi mà còn thích giúp người." },
      { cn: "手机不但能打电话，而且能上网。", py: "Shǒujī búdàn néng dǎ diànhuà, érqiě néng shàngwǎng.", vi: "Điện thoại không những gọi được mà còn lên mạng được." },
      { cn: "这家酒店不但干净，而且服务很好。", py: "Zhè jiā jiǔdiàn búdàn gānjìng, érqiě fúwù hěn hǎo.", vi: "Khách sạn này không những sạch sẽ mà phục vụ còn rất tốt." },
      { cn: "她不但会做饭，而且做得非常好吃。", py: "Tā búdàn huì zuò fàn, érqiě zuò de fēicháng hǎochī.", vi: "Cô ấy không những biết nấu ăn mà còn nấu rất ngon." },
      { cn: "这个办法不但省钱，而且省时间。", py: "Zhège bànfǎ búdàn shěng qián, érqiě shěng shíjiān.", vi: "Cách này không những tiết kiệm tiền mà còn tiết kiệm thời gian." }
    ],
    tips: ["Hai vế cùng chủ ngữ: chủ ngữ đứng TRƯỚC 不但; khác chủ ngữ: mỗi vế có chủ ngữ riêng sau 不但 và 而且."]
  },
  {
    id: "g_h4_08", level: "HSK 4", code: "四08",
    titleCn: "既然……就……",
    title: "Đã… thì…: 既然……就……",
    pattern: "既然 + Sự thật đã rõ，(S) + 就 + Kết luận / Đề nghị",
    explainCn: "根据既定事实推论出合理结果或建议。",
    explain: "Dựa vào một tình huống đã rõ ràng/đã xảy ra để đưa ra kết luận hoặc lời khuyên hợp lý.",
    examples: [
      { cn: "既然你来了，就多坐一会儿吧。", py: "Jìrán nǐ lái le, jiù duō zuò yíhuìr ba.", vi: "Đã đến đây rồi thì ngồi chơi thêm chút nhé." },
      { cn: "既然天气这么好，我们就出去玩吧。", py: "Jìrán tiānqì zhème hǎo, wǒmen jiù chūqù wán ba.", vi: "Thời tiết đã đẹp thế này thì mình ra ngoài chơi đi." },
      { cn: "既然不喜欢，就不要买了。", py: "Jìrán bù xǐhuan, jiù búyào mǎi le.", vi: "Đã không thích thì đừng mua nữa." },
      { cn: "既然决定学习中文，就要坚持下去。", py: "Jìrán juédìng xuéxí Zhōngwén, jiù yào jiānchí xiàqù.", vi: "Đã quyết định học tiếng Trung thì phải kiên trì đến cùng." },
      { cn: "既然已经很晚了，你还是打车回去吧。", py: "Jìrán yǐjīng hěn wǎn le, nǐ háishi dǎchē huíqù ba.", vi: "Đã muộn thế này rồi thì bạn nên bắt taxi về đi." }
    ],
    tips: ["Vế sau 既然 rất hay kết thúc bằng 吧 hoặc 还是……吧 để đưa ra lời khuyên."]
  }
];
