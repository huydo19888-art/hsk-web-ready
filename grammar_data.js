// Sổ tay Ngữ pháp HSK 1–4 — 32 cấu trúc trọng tâm, MỖI CẤU TRÚC ĐỦ 5 CÂU VÍ DỤ
window.HSK_GRAMMAR = [
  // ==================== HSK 1 (8 cấu trúc × 5 ví dụ) ====================
  {
    id: "g_h1_01", level: "HSK 1", title: "Câu chữ 是 (là)",
    pattern: "Chủ ngữ + 是 + Danh từ (phủ định: 不是)",
    explain: "Dùng để khẳng định hoặc phủ định danh tính, nghề nghiệp, quốc tịch. Lưu ý: 是 KHÔNG đứng trước tính từ khi mô tả.",
    examples: [
      { cn: "我是越南人。", py: "Wǒ shì Yuènán rén.", vi: "Tôi là người Việt Nam." },
      { cn: "她是我的中文老师。", py: "Tā shì wǒ de Zhōngwén lǎoshī.", vi: "Cô ấy là giáo viên tiếng Trung của tôi." },
      { cn: "王小明不是医生，他是学生。", py: "Wáng Xiǎomíng bú shì yīshēng, tā shì xuésheng.", vi: "Vương Tiểu Minh không phải bác sĩ, anh ấy là học sinh." },
      { cn: "这是我爸爸的手机。", py: "Zhè shì wǒ bàba de shǒujī.", vi: "Đây là điện thoại của bố tôi." },
      { cn: "今天是星期六。", py: "Jīntiān shì Xīngqīliù.", vi: "Hôm nay là thứ Bảy." }
    ]
  },
  {
    id: "g_h1_02", level: "HSK 1", title: "Câu hỏi Có/Không với 吗",
    pattern: "Câu trần thuật + 吗？",
    explain: "Chỉ cần thêm trợ từ 吗 vào cuối câu trần thuật để tạo câu hỏi Có/Không. Không dùng 吗 cùng với đại từ nghi vấn (什么, 谁, 哪儿…).",
    examples: [
      { cn: "你是学生吗？", py: "Nǐ shì xuésheng ma?", vi: "Bạn là học sinh phải không?" },
      { cn: "他认识李月吗？", py: "Tā rènshi Lǐ Yuè ma?", vi: "Anh ấy có quen Lý Nguyệt không?" },
      { cn: "你明天上午有课吗？", py: "Nǐ míngtiān shàngwǔ yǒu kè ma?", vi: "Sáng mai bạn có tiết học không?" },
      { cn: "这个苹果好吃吗？", py: "Zhège píngguǒ hǎochī ma?", vi: "Quả táo này có ngon không?" },
      { cn: "爸爸现在在家吗？", py: "Bàba xiànzài zài jiā ma?", vi: "Bố bây giờ có ở nhà không?" }
    ]
  },
  {
    id: "g_h1_03", level: "HSK 1", title: "Phủ định với 不 và 没(有)",
    pattern: "不 + V/Adj (hiện tại/thói quen/ý muốn) · 没(有) + V/N (quá khứ/không có)",
    explain: "不 phủ định sự thật, thói quen, tương lai hoặc ý định. 没(有) dùng để nói 'không có' hoặc hành động chưa/không xảy ra trong quá khứ.",
    examples: [
      { cn: "我不喝咖啡。", py: "Wǒ bù hē kāfēi.", vi: "Tôi không uống cà phê (thói quen)." },
      { cn: "今天不冷。", py: "Jīntiān bù lěng.", vi: "Hôm nay không lạnh." },
      { cn: "我没有弟弟。", py: "Wǒ méiyǒu dìdi.", vi: "Tôi không có em trai." },
      { cn: "昨天他没来上课。", py: "Zuótiān tā méi lái shàngkè.", vi: "Hôm qua anh ấy đã không đến lớp." },
      { cn: "我还没吃早饭呢。", py: "Wǒ hái méi chī zǎofàn ne.", vi: "Tôi vẫn chưa ăn sáng." }
    ]
  },
  {
    id: "g_h1_04", level: "HSK 1", title: "Câu chữ 有 (sở hữu & tồn tại)",
    pattern: "Chủ ngữ / Địa điểm + 有 + Tân ngữ",
    explain: "Dùng để diễn tả sở hữu ('có') hoặc sự tồn tại ('ở đâu có gì'). Dạng phủ định luôn là 没有 (KHÔNG dùng 不有).",
    examples: [
      { cn: "我家有四口人。", py: "Wǒ jiā yǒu sì kǒu rén.", vi: "Nhà tôi có bốn người." },
      { cn: "我有两个中国朋友。", py: "Wǒ yǒu liǎng ge Zhōngguó péngyou.", vi: "Tôi có hai người bạn Trung Quốc." },
      { cn: "桌子上有一本书。", py: "Zhuōzi shàng yǒu yì běn shū.", vi: "Trên bàn có một quyển sách." },
      { cn: "学校里有很多学生。", py: "Xuéxiào lǐ yǒu hěn duō xuésheng.", vi: "Trong trường có rất nhiều học sinh." },
      { cn: "我今天没有时间。", py: "Wǒ jīntiān méiyǒu shíjiān.", vi: "Hôm nay tôi không có thời gian." }
    ]
  },
  {
    id: "g_h1_05", level: "HSK 1", title: "Định ngữ với 的",
    pattern: "Định ngữ (người sở hữu / miêu tả) + 的 + Danh từ trung tâm",
    explain: "Dùng để nối phần sở hữu hoặc miêu tả với danh từ phía sau. Với quan hệ thân thiết (bố, mẹ, nhà, trường), 的 có thể lược bỏ.",
    examples: [
      { cn: "这是我的书包。", py: "Zhè shì wǒ de shūbāo.", vi: "Đây là cặp sách của tôi." },
      { cn: "她是我妈妈的朋友。", py: "Tā shì wǒ māma de péngyou.", vi: "Cô ấy là bạn của mẹ tôi." },
      { cn: "我买了红色的衣服。", py: "Wǒ mǎi le hóngsè de yīfu.", vi: "Tôi đã mua bộ quần áo màu đỏ." },
      { cn: "今天的菜很好吃。", py: "Jīntiān de cài hěn hǎochī.", vi: "Món ăn hôm nay rất ngon." },
      { cn: "这本书是谁的？", py: "Zhè běn shū shì shéi de?", vi: "Quyển sách này là của ai?" }
    ]
  },
  {
    id: "g_h1_06", level: "HSK 1", title: "在 chỉ vị trí và đang diễn ra",
    pattern: "S + 在 + Địa điểm · S + 在 + (Địa điểm) + Động từ + (呢)",
    explain: "Vừa làm động từ 'ở đâu', vừa làm giới từ 'làm gì ở đâu', vừa làm phó từ 'đang làm gì' (thường đi kèm 呢 ở cuối câu).",
    examples: [
      { cn: "我的手机在房间里。", py: "Wǒ de shǒujī zài fángjiān lǐ.", vi: "Điện thoại của tôi ở trong phòng." },
      { cn: "医院在学校旁边。", py: "Yīyuàn zài xuéxiào pángbiān.", vi: "Bệnh viện ở bên cạnh trường học." },
      { cn: "爸爸在医院工作。", py: "Bàba zài yīyuàn gōngzuò.", vi: "Bố làm việc ở bệnh viện." },
      { cn: "我正在看电影呢。", py: "Wǒ zhèngzài kàn diànyǐng ne.", vi: "Tôi đang xem phim." },
      { cn: "妈妈在厨房做饭。", py: "Māma zài chúfáng zuò fàn.", vi: "Mẹ đang nấu cơm trong bếp." }
    ]
  },
  {
    id: "g_h1_07", level: "HSK 1", title: "Trợ từ động thái / ngữ khí 了",
    pattern: "S + V + 了 + Tân ngữ · Câu + 了",
    explain: "Đứng sau động từ chỉ hành động đã hoàn thành; đứng cuối câu chỉ tình huống mới hoặc thay đổi trạng thái.",
    examples: [
      { cn: "昨天我买了一个新手机。", py: "Zuótiān wǒ mǎi le yí ge xīn shǒujī.", vi: "Hôm qua tôi đã mua một chiếc điện thoại mới." },
      { cn: "昨天下雪了。", py: "Zuótiān xià xuě le.", vi: "Hôm qua tuyết rơi rồi." },
      { cn: "太晚了，我要睡觉了。", py: "Tài wǎn le, wǒ yào shuìjiào le.", vi: "Muộn quá rồi, tôi phải đi ngủ thôi." },
      { cn: "我吃晚饭了。", py: "Wǒ chī wǎnfàn le.", vi: "Tôi ăn cơm tối rồi." },
      { cn: "她今年二十岁了。", py: "Tā jīnnián èrshí suì le.", vi: "Cô ấy năm nay 20 tuổi rồi." }
    ]
  },
  {
    id: "g_h1_08", level: "HSK 1", title: "Động từ năng nguyện: 会, 想, 能, 可以",
    pattern: "Chủ ngữ + 会 / 想 / 能 / 可以 + Động từ",
    explain: "会 = biết (qua học tập); 想 = muốn/dự định; 能 = có khả năng/điều kiện; 可以 = được phép.",
    examples: [
      { cn: "我会说一点儿汉语。", py: "Wǒ huì shuō yìdiǎnr Hànyǔ.", vi: "Tôi biết nói một chút tiếng Trung." },
      { cn: "我想去中国旅游。", py: "Wǒ xiǎng qù Zhōngguó lǚyóu.", vi: "Tôi muốn đi du lịch Trung Quốc." },
      { cn: "我能做很多中国菜。", py: "Wǒ néng zuò hěn duō Zhōngguó cài.", vi: "Tôi có thể nấu rất nhiều món Trung Quốc." },
      { cn: "我可以坐在这儿吗？", py: "Wǒ kěyǐ zuò zài zhèr ma?", vi: "Tôi có thể ngồi ở đây được không?" },
      { cn: "她不会开车。", py: "Tā bú huì kāichē.", vi: "Cô ấy không biết lái xe." }
    ]
  },

  // ==================== HSK 2 (8 cấu trúc × 5 ví dụ) ====================
  {
    id: "g_h2_01", level: "HSK 2", title: "So sánh với 比",
    pattern: "A + 比 + B + Tính từ (+ 一点儿 / 多了) · Phủ định: A + 没有 + B + Adj",
    explain: "Mẫu câu so sánh trọng tâm HSK 2. TUYỆT ĐỐI không thêm 很 trước tính từ trong câu 比.",
    examples: [
      { cn: "哥哥比我高。", py: "Gēge bǐ wǒ gāo.", vi: "Anh trai cao hơn tôi." },
      { cn: "这里比北京冷多了。", py: "Zhèlǐ bǐ Běijīng lěng duō le.", vi: "Ở đây lạnh hơn Bắc Kinh nhiều." },
      { cn: "这件衣服比那件便宜一点儿。", py: "Zhè jiàn yīfu bǐ nà jiàn piányi yìdiǎnr.", vi: "Bộ quần áo này rẻ hơn bộ kia một chút." },
      { cn: "左边的笔比右边的长。", py: "Zuǒbian de bǐ bǐ yòubian de cháng.", vi: "Cây bút bên trái dài hơn cây bên phải." },
      { cn: "今天没有昨天那么热。", py: "Jīntiān méiyǒu zuótiān nàme rè.", vi: "Hôm nay không nóng như hôm qua." }
    ]
  },
  {
    id: "g_h2_02", level: "HSK 2", title: "Khoảng cách với 离",
    pattern: "A + 离 + B + 很近 / 很远 / (khoảng cách)",
    explain: "Dùng để diễn tả khoảng cách giữa hai địa điểm hoặc hai mốc thời gian.",
    examples: [
      { cn: "我家离学校很近。", py: "Wǒ jiā lí xuéxiào hěn jìn.", vi: "Nhà tôi cách trường học rất gần." },
      { cn: "机场离这里远吗？", py: "Jīchǎng lí zhèlǐ yuǎn ma?", vi: "Sân bay cách đây có xa không?" },
      { cn: "医院离公司不太远。", py: "Yīyuàn lí gōngsī bú tài yuǎn.", vi: "Bệnh viện cách công ty không xa lắm." },
      { cn: "这儿离地铁站很近。", py: "Zhèr lí dìtiězhàn hěn jìn.", vi: "Ở đây cách ga tàu điện ngầm rất gần." },
      { cn: "离考试还有三天。", py: "Lí kǎoshì hái yǒu sān tiān.", vi: "Cách kỳ thi còn ba ngày nữa." }
    ]
  },
  {
    id: "g_h2_03", level: "HSK 2", title: "Phân biệt 就 và 才",
    pattern: "Thời gian + 就 + V + (了) · Thời gian + 才 + V",
    explain: "就 nhấn mạnh hành động diễn ra SỚM, nhanh, thuận lợi (hay đi với 了). 才 nhấn mạnh hành động diễn ra MUỘN, lâu hơn dự kiến.",
    examples: [
      { cn: "他六点就起床了。", py: "Tā liù diǎn jiù qǐchuáng le.", vi: "Mới 6 giờ anh ấy đã thức dậy rồi." },
      { cn: "我十分钟就到。", py: "Wǒ shí fēnzhōng jiù dào.", vi: "10 phút nữa là tôi tới ngay." },
      { cn: "他十点才来上班。", py: "Tā shí diǎn cái lái shàngbān.", vi: "Tới tận 10 giờ anh ấy mới đến làm việc." },
      { cn: "妈妈晚上八点才回家。", py: "Māma wǎnshang bā diǎn cái huí jiā.", vi: "Tối 8 giờ mẹ mới về đến nhà." },
      { cn: "你明天早点儿来，我们八点就开始。", py: "Nǐ míngtiān zǎodiǎnr lái, wǒmen bā diǎn jiù kāishǐ.", vi: "Mai bạn đến sớm chút, 8 giờ chúng ta bắt đầu ngay." }
    ]
  },
  {
    id: "g_h2_04", level: "HSK 2", title: "Nhân quả 因为……所以……",
    pattern: "因为 + Nguyên nhân，所以 + Kết quả",
    explain: "Nối câu nguyên nhân – kết quả. Có thể dùng cả cặp 因为…所以… hoặc chỉ dùng 1 trong 2 vế.",
    examples: [
      { cn: "因为下雨，所以我不去跑步了。", py: "Yīnwèi xiàyǔ, suǒyǐ wǒ bú qù pǎobù le.", vi: "Vì trời mưa nên tôi không đi chạy bộ nữa." },
      { cn: "因为她生病了，所以没来上课。", py: "Yīnwèi tā shēngbìng le, suǒyǐ méi lái shàngkè.", vi: "Vì cô ấy bị ốm nên đã không đến lớp." },
      { cn: "我不去游泳，因为我很累。", py: "Wǒ bú qù yóuyǒng, yīnwèi wǒ hěn lèi.", vi: "Tôi không đi bơi vì tôi rất mệt." },
      { cn: "今天很冷，所以要多穿衣服。", py: "Jīntiān hěn lěng, suǒyǐ yào duō chuān yīfu.", vi: "Hôm nay rất lạnh nên phải mặc thêm áo." },
      { cn: "因为这家菜很好吃，所以人很多。", py: "Yīnwèi zhè jiā cài hěn hǎochī, suǒyǐ rén hěn duō.", vi: "Vì món ăn quán này rất ngon nên đông người lắm." }
    ]
  },
  {
    id: "g_h2_05", level: "HSK 2", title: "Nhượng bộ 虽然……但是……",
    pattern: "虽然 + Mệnh đề 1，但是 + Mệnh đề 2",
    explain: "Dịch là 'Mặc dù… nhưng…'. Trong tiếng Trung, 虽然 và 但是 thường đi thành cặp với nhau.",
    examples: [
      { cn: "虽然下雨了，但是不太冷。", py: "Suīrán xiàyǔ le, dànshì bú tài lěng.", vi: "Mặc dù trời mưa rồi nhưng không lạnh lắm." },
      { cn: "虽然很晚了，但是爸爸还没回来。", py: "Suīrán hěn wǎn le, dànshì bàba hái méi huílái.", vi: "Mặc dù muộn lắm rồi nhưng bố vẫn chưa về." },
      { cn: "虽然他很忙，但是每天都学习中文。", py: "Suīrán tā hěn máng, dànshì měitiān dōu xuéxí Zhōngwén.", vi: "Mặc dù anh ấy rất bận nhưng ngày nào cũng học tiếng Trung." },
      { cn: "虽然这件衣服有点儿贵，但是很漂亮。", py: "Suīrán zhè jiàn yīfu yǒudiǎnr guì, dànshì hěn piàoliang.", vi: "Tuy bộ quần áo này hơi đắt nhưng rất đẹp." },
      { cn: "虽然我喜欢踢足球，但是踢得不太好。", py: "Suīrán wǒ xǐhuan tī zúqiú, dànshì tī de bú tài hǎo.", vi: "Tuy tôi thích đá bóng nhưng đá chưa được giỏi lắm." }
    ]
  },
  {
    id: "g_h2_06", level: "HSK 2", title: "Bổ ngữ trình độ với 得",
    pattern: "Chủ ngữ + (Tân ngữ) + Động từ + 得 + 很 + Tính từ",
    explain: "Đánh giá mức độ, kết quả của một hành động (nói hay, chạy nhanh, nấu ngon…). Nếu có tân ngữ phải lặp lại động từ.",
    examples: [
      { cn: "他篮球打得很好。", py: "Tā lánqiú dǎ de hěn hǎo.", vi: "Anh ấy chơi bóng rổ rất giỏi." },
      { cn: "哥哥跑得很快。", py: "Gēge pǎo de hěn kuài.", vi: "Anh trai chạy rất nhanh." },
      { cn: "你中文说得不错。", py: "Nǐ Zhōngwén shuō de búcuò.", vi: "Tiếng Trung của bạn nói khá lắm." },
      { cn: "她今天起得很早。", py: "Tā jīntiān qǐ de hěn zǎo.", vi: "Hôm nay cô ấy dậy rất sớm." },
      { cn: "姐姐做饭做得非常好。", py: "Jiějie zuò fàn zuò de fēicháng hǎo.", vi: "Chị gái nấu ăn cực kỳ ngon." }
    ]
  },
  {
    id: "g_h2_07", level: "HSK 2", title: "Kinh nghiệm với 过",
    pattern: "Chủ ngữ + Động từ + 过 + Tân ngữ (phủ định: 没 + V + 过)",
    explain: "Diễn tả từng có trải nghiệm làm việc gì đó trong quá khứ (hiện tại đã kết thúc).",
    examples: [
      { cn: "我去过北京。", py: "Wǒ qù guo Běijīng.", vi: "Tôi đã từng đi Bắc Kinh." },
      { cn: "你吃过北京烤鸭吗？", py: "Nǐ chī guo Běijīng Kǎoyā ma?", vi: "Bạn đã từng ăn vịt quay Bắc Kinh chưa?" },
      { cn: "我没看过这个电影。", py: "Wǒ méi kàn guo zhège diànyǐng.", vi: "Tôi chưa từng xem bộ phim này." },
      { cn: "我给王老师打过电话了。", py: "Wǒ gěi Wáng lǎoshī dǎ guo diànhuà le.", vi: "Tôi đã từng gọi điện cho thầy Vương rồi." },
      { cn: "她学过两年汉语。", py: "Tā xué guo liǎng nián Hànyǔ.", vi: "Cô ấy từng học tiếng Trung hai năm." }
    ]
  },
  {
    id: "g_h2_08", level: "HSK 2", title: "Sắp xảy ra: 快要……了 / 就要……了",
    pattern: "S + 快要 / 就要 / 要 + Động từ + 了",
    explain: "Dùng để nói một sự việc sắp xảy ra. Nếu phía trước có thời gian cụ thể thì dùng 就要……了 (không dùng 快要).",
    examples: [
      { cn: "就要考试了。", py: "Jiù yào kǎoshì le.", vi: "Sắp thi rồi." },
      { cn: "电影快要开始了。", py: "Diànyǐng kuàiyào kāishǐ le.", vi: "Bộ phim sắp bắt đầu rồi." },
      { cn: "快走吧，要下雨了。", py: "Kuài zǒu ba, yào xiàyǔ le.", vi: "Đi nhanh thôi, trời sắp mưa rồi." },
      { cn: "火车就要开了。", py: "Huǒchē jiùyào kāi le.", vi: "Tàu hỏa sắp chạy rồi." },
      { cn: "我下个月就要回国了。", py: "Wǒ xià ge yuè jiùyào huíguó le.", vi: "Tháng sau tôi sắp về nước rồi." }
    ]
  },

  // ==================== HSK 3 (8 cấu trúc × 5 ví dụ) ====================
  {
    id: "g_h3_01", level: "HSK 3", title: "Câu chữ 把 (cơ bản)",
    pattern: "Chủ ngữ + 把 + Tân ngữ + Động từ + Thành phần khác",
    explain: "Nhấn mạnh việc xử lý, tác động lên một đối tượng xác định làm thay đổi vị trí hoặc trạng thái của nó.",
    examples: [
      { cn: "我把包放在桌子上了。", py: "Wǒ bǎ bāo fàng zài zhuōzi shàng le.", vi: "Tôi đã đặt túi lên bàn rồi." },
      { cn: "请把门打开。", py: "Qǐng bǎ mén dǎkāi.", vi: "Làm ơn mở cửa ra." },
      { cn: "弟弟把作业做完了。", py: "Dìdi bǎ zuòyè zuò wán le.", vi: "Em trai đã làm xong bài tập rồi." },
      { cn: "你把牛奶喝了吧。", py: "Nǐ bǎ niúnǎi hē le ba.", vi: "Bạn uống hết sữa đi nhé." },
      { cn: "我把你的名字忘了。", py: "Wǒ bǎ nǐ de míngzi wàng le.", vi: "Tôi quên mất tên của bạn rồi." }
    ]
  },
  {
    id: "g_h3_02", level: "HSK 3", title: "Câu bị động 被",
    pattern: "Đối tượng chịu tác động + 被 + (Tác nhân) + Động từ + Thành phần khác",
    explain: "Diễn tả ý bị động (thường mang sắc thái sự việc không mong muốn, nhưng cũng dùng trung tính).",
    examples: [
      { cn: "我的蛋糕被弟弟吃了。", py: "Wǒ de dàngāo bèi dìdi chī le.", vi: "Bánh kem của tôi bị em trai ăn mất rồi." },
      { cn: "他的自行车被偷了。", py: "Tā de zìxíngchē bèi tōu le.", vi: "Xe đạp của anh ấy bị lấy trộm rồi." },
      { cn: "我的杯子被小猫打坏了。", py: "Wǒ de bēizi bèi xiǎo māo dǎhuài le.", vi: "Cái cốc của tôi bị con mèo làm vỡ rồi." },
      { cn: "这个问题被解决了。", py: "Zhège wèntí bèi jiějué le.", vi: "Vấn đề này đã được giải quyết rồi." },
      { cn: "他被老师表扬了。", py: "Tā bèi lǎoshī biǎoyáng le.", vi: "Cậu ấy được thầy giáo khen ngợi." }
    ]
  },
  {
    id: "g_h3_03", level: "HSK 3", title: "Câu điều kiện 如果……就……",
    pattern: "如果 + Điều kiện，(S) + 就 + Kết quả",
    explain: "Cấu trúc 'Nếu… thì…' rất phổ biến trong giao tiếp và bài thi HSK 3.",
    examples: [
      { cn: "如果明天下雨，我就不去了。", py: "Rúguǒ míngtiān xiàyǔ, wǒ jiù bú qù le.", vi: "Nếu ngày mai trời mưa thì tôi không đi nữa." },
      { cn: "如果你累了，就休息一下吧。", py: "Rúguǒ nǐ lèi le, jiù xiūxi yíxià ba.", vi: "Nếu bạn mệt rồi thì nghỉ ngơi một chút đi." },
      { cn: "如果有时间，我就去北京旅游。", py: "Rúguǒ yǒu shíjiān, wǒ jiù qù Běijīng lǚyóu.", vi: "Nếu có thời gian tôi sẽ đi du lịch Bắc Kinh." },
      { cn: "如果你不喜欢这件，就换一件吧。", py: "Rúguǒ nǐ bù xǐhuan zhè jiàn, jiù huàn yí jiàn ba.", vi: "Nếu bạn không thích chiếc này thì đổi chiếc khác đi." },
      { cn: "如果不知道，你可以问老师。", py: "Rúguǒ bù zhīdào, nǐ kěyǐ wèn lǎoshī.", vi: "Nếu không biết thì bạn có thể hỏi thầy giáo." }
    ]
  },
  {
    id: "g_h3_04", level: "HSK 3", title: "Ngày càng: 越来越……",
    pattern: "Chủ ngữ + 越来越 + Tính từ / Động từ tâm lý",
    explain: "Diễn tả mức độ thay đổi tăng dần theo thời gian. Không dùng kèm với 很.",
    examples: [
      { cn: "天气越来越冷了。", py: "Tiānqì yuèláiyuè lěng le.", vi: "Thời tiết ngày càng lạnh rồi." },
      { cn: "你的汉语越来越好了。", py: "Nǐ de Hànyǔ yuèláiyuè hǎo le.", vi: "Tiếng Trung của bạn ngày càng giỏi rồi." },
      { cn: "我越来越喜欢中国菜。", py: "Wǒ yuèláiyuè xǐhuan Zhōngguó cài.", vi: "Tôi ngày càng thích món ăn Trung Quốc." },
      { cn: "这个城市的人越来越多。", py: "Zhège chéngshì de rén yuèláiyuè duō.", vi: "Người ở thành phố này ngày càng đông." },
      { cn: "冬天到了，天黑得越来越早。", py: "Dōngtiān dào le, tiān hēi de yuèláiyuè zǎo.", vi: "Mùa đông đến rồi, trời tối ngày càng sớm." }
    ]
  },
  {
    id: "g_h3_05", level: "HSK 3", title: "Không những… mà còn…: 不仅……而且……",
    pattern: "不仅 + A，而且 + B",
    explain: "Diễn tả ý bổ sung tăng tiến giữa hai vế cùng chiều.",
    examples: [
      { cn: "她不仅聪明，而且很努力。", py: "Tā bùjǐn cōngming, érqiě hěn nǔlì.", vi: "Cô ấy không những thông minh mà còn rất chăm chỉ." },
      { cn: "这个饭馆不仅好吃，而且不贵。", py: "Zhège fànguǎn bùjǐn hǎochī, érqiě bú guì.", vi: "Quán ăn này không những ngon mà còn không đắt." },
      { cn: "我不仅会说英语，而且会说中文。", py: "Wǒ bùjǐn huì shuō Yīngyǔ, érqiě huì shuō Zhōngwén.", vi: "Tôi không những biết nói tiếng Anh mà còn biết nói tiếng Trung." },
      { cn: "运动不仅对身体好，而且让人开心。", py: "Yùndòng bùjǐn duì shēntǐ hǎo, érqiě ràng rén kāixīn.", vi: "Vận động không những tốt cho sức khỏe mà còn khiến người ta vui vẻ." },
      { cn: "他不仅买了衣服，而且买了一双鞋。", py: "Tā bùjǐn mǎi le yīfu, érqiě mǎi le yì shuāng xié.", vi: "Anh ấy không những mua quần áo mà còn mua một đôi giày." }
    ]
  },
  {
    id: "g_h3_06", level: "HSK 3", title: "Trạng thái duy trì với 着",
    pattern: "Động từ + 着 (+ V2)",
    explain: "Chỉ trạng thái đang được giữ nguyên, hoặc hai hành động xảy ra đồng thời (hành động 1 là cách thức).",
    examples: [
      { cn: "门开着呢。", py: "Mén kāi zhe ne.", vi: "Cửa đang mở đấy." },
      { cn: "妹妹笑着对我说谢谢。", py: "Mèimei xiào zhe duì wǒ shuō xièxie.", vi: "Em gái vừa cười vừa nói cảm ơn tôi." },
      { cn: "他唱着歌走进教室。", py: "Tā chàng zhe gē zǒujìn jiàoshì.", vi: "Cậu ấy vừa hát vừa bước vào lớp học." },
      { cn: "别站着了，快请坐。", py: "Bié zhàn zhe le, kuài qǐng zuò.", vi: "Đừng đứng nữa, mau ngồi xuống đi." },
      { cn: "墙上挂着一张画。", py: "Qiáng shàng guà zhe yì zhāng huà.", vi: "Trên tường đang treo một bức tranh." }
    ]
  },
  {
    id: "g_h3_07", level: "HSK 3", title: "Vừa… vừa…: 一边……一边……",
    pattern: "S + 一边 + V1，一边 + V2",
    explain: "Diễn tả hai hành động diễn ra đồng thời bởi cùng một chủ ngữ.",
    examples: [
      { cn: "他一边吃饭，一边看电视。", py: "Tā yìbiān chīfàn, yìbiān kàn diànshì.", vi: "Anh ấy vừa ăn cơm vừa xem ti vi." },
      { cn: "我喜欢一边听音乐一边写作业。", py: "Wǒ xǐhuan yìbiān tīng yīnyuè yìbiān xiě zuòyè.", vi: "Tôi thích vừa nghe nhạc vừa làm bài tập." },
      { cn: "他们一边走一边说话。", py: "Tāmen yìbiān zǒu yìbiān shuōhuà.", vi: "Họ vừa đi vừa nói chuyện." },
      { cn: "妈妈一边做饭一边唱歌。", py: "Māma yìbiān zuò fàn yìbiān chànggē.", vi: "Mẹ vừa nấu cơm vừa hát." },
      { cn: "别一边开车一边看手机。", py: "Bié yìbiān kāichē yìbiān kàn shǒujī.", vi: "Đừng vừa lái xe vừa xem điện thoại." }
    ]
  },
  {
    id: "g_h3_08", level: "HSK 3", title: "Nhấn mạnh với 是……的",
    pattern: "S + 是 + [thời gian / địa điểm / cách thức] + V + 的",
    explain: "Dùng để nhấn mạnh thông tin đã xảy ra (khi nào, ở đâu, bằng cách nào, với ai).",
    examples: [
      { cn: "我是昨天到北京的。", py: "Wǒ shì zuótiān dào Běijīng de.", vi: "Tôi đến Bắc Kinh vào ngày hôm qua đấy." },
      { cn: "这本书是在网上买的。", py: "Zhè běn shū shì zài wǎngshang mǎi de.", vi: "Quyển sách này được mua trên mạng đấy." },
      { cn: "你是怎么来这里的？", py: "Nǐ shì zěnme lái zhèlǐ de?", vi: "Bạn đến đây bằng cách nào vậy?" },
      { cn: "我是坐飞机来的。", py: "Wǒ shì zuò fēijī lái de.", vi: "Tôi đi máy bay đến." },
      { cn: "我们是在大学认识的。", py: "Wǒmen shì zài dàxué rènshi de.", vi: "Chúng tôi quen nhau hồi học đại học." }
    ]
  },

  // ==================== HSK 4 (8 cấu trúc × 5 ví dụ) ====================
  {
    id: "g_h4_01", level: "HSK 4", title: "Chỉ cần… là…: 只要……就……",
    pattern: "只要 + Điều kiện đủ，(S) + 就 + Kết quả",
    explain: "Diễn tả điều kiện đủ: chỉ cần có điều kiện A thì chắc chắn có kết quả B.",
    examples: [
      { cn: "只要努力学习，就能学好中文。", py: "Zhǐyào nǔlì xuéxí, jiù néng xué hǎo Zhōngwén.", vi: "Chỉ cần chăm chỉ học là có thể học tốt tiếng Trung." },
      { cn: "只要不下雨，我们就去爬山。", py: "Zhǐyào bú xiàyǔ, wǒmen jiù qù páshān.", vi: "Chỉ cần không mưa thì chúng tôi sẽ đi leo núi." },
      { cn: "只要你开心，我就放心了。", py: "Zhǐyào nǐ kāixīn, wǒ jiù fàngxīn le.", vi: "Chỉ cần bạn vui là tôi yên tâm rồi." },
      { cn: "只要提前准备，考试就不难。", py: "Zhǐyào tíqián zhǔnbèi, kǎoshì jiù bù nán.", vi: "Chỉ cần chuẩn bị trước thì kỳ thi không khó." },
      { cn: "只要有手机，出门就很方便。", py: "Zhǐyào yǒu shǒujī, chūmén jiù hěn fāngbiàn.", vi: "Chỉ cần có điện thoại thì ra ngoài rất tiện." }
    ]
  },
  {
    id: "g_h4_02", level: "HSK 4", title: "Chỉ có… mới…: 只有……才……",
    pattern: "只有 + Điều kiện cần，(S) + 才 + Kết quả",
    explain: "Nhấn mạnh điều kiện duy nhất / bắt buộc để đạt được kết quả.",
    examples: [
      { cn: "只有每天练习，才能说好汉语。", py: "Zhǐyǒu měitiān liànxí, cái néng shuō hǎo Hànyǔ.", vi: "Chỉ có luyện tập mỗi ngày mới có thể nói giỏi tiếng Trung." },
      { cn: "只有他知道这个秘密。", py: "Zhǐyǒu tā zhīdào zhège mìmì.", vi: "Chỉ có anh ấy biết bí mật này." },
      { cn: "只有努力工作，才能成功。", py: "Zhǐyǒu nǔlì gōngzuò, cái néng chénggōng.", vi: "Chỉ có làm việc chăm chỉ mới có thể thành công." },
      { cn: "只有亲自去过，才会明白。", py: "Zhǐyǒu qīnzì qù guo, cái huì míngbai.", vi: "Chỉ có tự mình đi qua mới hiểu được." },
      { cn: "只有健康最重要。", py: "Zhǐyǒu jiànkāng zuì zhòngyào.", vi: "Chỉ có sức khỏe là quan trọng nhất." }
    ]
  },
  {
    id: "g_h4_03", level: "HSK 4", title: "Bất kể… đều…: 无论……都……",
    pattern: "无论 + Điều kiện / Câu hỏi，(S) + 都 + Kết quả",
    explain: "Kết quả không thay đổi dù bất cứ điều kiện nào xảy ra (tương đương 不管……都……).",
    examples: [
      { cn: "无论天气怎么样，他每天都跑步。", py: "Wúlùn tiānqì zěnmeyàng, tā měitiān dōu pǎobù.", vi: "Bất kể thời tiết thế nào, anh ấy ngày nào cũng chạy bộ." },
      { cn: "无论发生什么，我都会帮你。", py: "Wúlùn fāshēng shénme, wǒ dōu huì bāng nǐ.", vi: "Bất kể chuyện gì xảy ra, tôi đều sẽ giúp bạn." },
      { cn: "无论多忙，都要记得吃饭。", py: "Wúlùn duō máng, dōu yào jìde chīfàn.", vi: "Bất kể bận đến đâu cũng phải nhớ ăn cơm." },
      { cn: "无论去哪儿，我都带着书。", py: "Wúlùn qù nǎr, wǒ dōu dài zhe shū.", vi: "Bất kể đi đâu tôi cũng mang theo sách." },
      { cn: "无论成功还是失败，都要坚持。", py: "Wúlùn chénggōng háishi shībài, dōu yào jiānchí.", vi: "Bất kể thành công hay thất bại đều phải kiên trì." }
    ]
  },
  {
    id: "g_h4_04", level: "HSK 4", title: "Cho dù… cũng…: 即使……也……",
    pattern: "即使 + Giả thiết nhượng bộ，(S) + 也 + Kết quả",
    explain: "Đưa ra một tình huống giả định cực đoan nhưng kết quả vẫn không đổi.",
    examples: [
      { cn: "即使下雨，比赛也会继续进行。", py: "Jíshǐ xiàyǔ, bǐsài yě huì jìxù jìnxíng.", vi: "Cho dù trời mưa, trận đấu cũng sẽ tiếp tục diễn ra." },
      { cn: "即使很累，我也会完成工作。", py: "Jíshǐ hěn lèi, wǒ yě huì wánchéng gōngzuò.", vi: "Cho dù rất mệt, tôi cũng sẽ hoàn thành công việc." },
      { cn: "即使失败了，也没关系。", py: "Jíshǐ shībài le, yě méi guānxi.", vi: "Cho dù thất bại rồi cũng không sao." },
      { cn: "即使你忘了，我也记得你的生日。", py: "Jíshǐ nǐ wàng le, wǒ yě jìde nǐ de shēngrì.", vi: "Cho dù bạn quên, tôi vẫn nhớ sinh nhật của bạn." },
      { cn: "即使只有一次机会，也要试一试。", py: "Jíshǐ zhǐyǒu yí cì jīhuì, yě yào shì yi shì.", vi: "Cho dù chỉ có một cơ hội cũng phải thử xem sao." }
    ]
  },
  {
    id: "g_h4_05", level: "HSK 4", title: "Ngoài… ra: 除了……以外",
    pattern: "除了 + A + (以外)，还 / 也 / 都 + B",
    explain: "Dùng với 还/也 nghĩa là 'ngoài A ra còn có B'; dùng với 都 nghĩa là 'trừ A ra tất cả đều B'.",
    examples: [
      { cn: "除了中文以外，我还会说英语。", py: "Chúle Zhōngwén yǐwài, wǒ hái huì shuō Yīngyǔ.", vi: "Ngoài tiếng Trung ra tôi còn biết nói tiếng Anh." },
      { cn: "除了他以外，大家都来了。", py: "Chúle tā yǐwài, dàjiā dōu lái le.", vi: "Trừ anh ấy ra mọi người đều đã đến." },
      { cn: "除了北京，我还想去西安。", py: "Chúle Běijīng, wǒ hái xiǎng qù Xī'ān.", vi: "Ngoài Bắc Kinh ra tôi còn muốn đi Tây An." },
      { cn: "除了周末，他每天都很忙。", py: "Chúle zhōumò, tā měitiān dōu hěn máng.", vi: "Trừ cuối tuần ra ngày nào anh ấy cũng rất bận." },
      { cn: "除了便宜，这个房子也很舒服。", py: "Chúle piányi, zhège fángzi yě hěn shūfu.", vi: "Ngoài rẻ ra căn nhà này còn rất thoải mái." }
    ]
  },
  {
    id: "g_h4_06", level: "HSK 4", title: "Tuy rằng… nhưng…: 尽管……但是……",
    pattern: "尽管 + Sự thật，但是 / 可是 + Vế đối lập",
    explain: "Trang trọng hơn 虽然……但是……, nhấn mạnh sự thật đã tồn tại ở vế trước.",
    examples: [
      { cn: "尽管工作很忙，但是他坚持锻炼。", py: "Jǐnguǎn gōngzuò hěn máng, dànshì tā jiānchí duànliàn.", vi: "Tuy công việc rất bận nhưng anh ấy vẫn kiên trì tập luyện." },
      { cn: "尽管年纪大了，爷爷的身体还是很好。", py: "Jǐnguǎn niánjì dà le, yéye de shēntǐ háishi hěn hǎo.", vi: "Dù đã lớn tuổi nhưng sức khỏe của ông vẫn rất tốt." },
      { cn: "尽管路很远，我们还是准时到了。", py: "Jǐnguǎn lù hěn yuǎn, wǒmen háishi zhǔnshí dào le.", vi: "Dù đường rất xa nhưng chúng tôi vẫn đến đúng giờ." },
      { cn: "尽管外面很冷，屋里却很暖和。", py: "Jǐnguǎn wàimian hěn lěng, wūlǐ què hěn nuǎnhuo.", vi: "Dù bên ngoài rất lạnh nhưng trong phòng lại rất ấm áp." },
      { cn: "尽管第一次失败了，他也没有放弃。", py: "Jǐnguǎn dì-yī cì shībài le, tā yě méiyǒu fàngqì.", vi: "Dù lần đầu thất bại nhưng anh ấy không hề bỏ cuộc." }
    ]
  },
  {
    id: "g_h4_07", level: "HSK 4", title: "Không những… mà còn…: 不但……而且……",
    pattern: "不但 + A，而且 + B",
    explain: "Tương đương 不仅……而且……, rất hay xuất hiện trong văn viết và đề đọc hiểu HSK 4.",
    examples: [
      { cn: "他不但学习好，而且乐于助人。", py: "Tā búdàn xuéxí hǎo, érqiě lèyú zhùrén.", vi: "Anh ấy không những học giỏi mà còn thích giúp người." },
      { cn: "手机不但能打电话，而且能上网。", py: "Shǒujī búdàn néng dǎ diànhuà, érqiě néng shàngwǎng.", vi: "Điện thoại không những gọi được mà còn lên mạng được." },
      { cn: "这家酒店不但干净，而且服务很好。", py: "Zhè jiā jiǔdiàn búdàn gānjìng, érqiě fúwù hěn hǎo.", vi: "Khách sạn này không những sạch sẽ mà phục vụ còn rất tốt." },
      { cn: "她不但会做饭，而且做得非常好吃。", py: "Tā búdàn huì zuò fàn, érqiě zuò de fēicháng hǎochī.", vi: "Cô ấy không những biết nấu ăn mà còn nấu rất ngon." },
      { cn: "这个办法不但省钱，而且省时间。", py: "Zhège bànfǎ búdàn shěng qián, érqiě shěng shíjiān.", vi: "Cách này không những tiết kiệm tiền mà còn tiết kiệm thời gian." }
    ]
  },
  {
    id: "g_h4_08", level: "HSK 4", title: "Đã… thì…: 既然……就……",
    pattern: "既然 + Sự thật đã rõ，(S) + 就 + Kết luận / Đề nghị",
    explain: "Dựa vào một tình huống đã rõ ràng/đã xảy ra để đưa ra kết luận hoặc lời khuyên hợp lý.",
    examples: [
      { cn: "既然你来了，就多坐一会儿吧。", py: "Jìrán nǐ lái le, jiù duō zuò yíhuìr ba.", vi: "Đã đến đây rồi thì ngồi chơi thêm chút nhé." },
      { cn: "既然天气这么好，我们就出去玩吧。", py: "Jìrán tiānqì zhème hǎo, wǒmen jiù chūqù wán ba.", vi: "Thời tiết đã đẹp thế này thì mình ra ngoài chơi đi." },
      { cn: "既然不喜欢，就不要买了。", py: "Jìrán bù xǐhuan, jiù búyào mǎi le.", vi: "Đã không thích thì đừng mua nữa." },
      { cn: "既然决定学习中文，就要坚持下去。", py: "Jìrán juédìng xuéxí Zhōngwén, jiù yào jiānchí xiàqù.", vi: "Đã quyết định học tiếng Trung thì phải kiên trì đến cùng." },
      { cn: "既然已经很晚了，你还是打车回去吧。", py: "Jìrán yǐjīng hěn wǎn le, nǐ háishi dǎchē huíqù ba.", vi: "Đã muộn thế này rồi thì bạn nên bắt taxi về đi." }
    ]
  }
];
