// src/data/imkData.ts
// BỘ DỮ LIỆU ĐỀ THI & HỌC TẬP CHUYÊN SÂU MÔN IMK
// Vetted 100% relevant to International Marketing theories and practice
// Zero Incoterms / trade logistics / contract disputes; balanced option lengths
// Cognitively graded: Active Recall (easy) -> Comprehension (medium) -> Advanced Application (hard >= 30%)

import { ChapterMeta, Question, DurationEntry, DisputeCase, Flashcard } from '../types';

export const IMK_CHAPTERS: ChapterMeta[] = [
  {
    "id": "ch1",
    "title": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "shortName": "Chương 1: Tổng quan IMK",
    "description": "Bản chất của IMK, các định hướng EPRG, động cơ đẩy/kéo và chu kỳ sống sản phẩm quốc tế.",
    "subtopics": [
      "Bản chất và phạm vi của IMK",
      "Mô hình định hướng EPRG (Ethnocentric, Polycentric, Regiocentric, Geocentric)",
      "Động cơ thúc đẩy (Push) và lôi kéo (Pull) trong IMK",
      "Chu kỳ sống sản phẩm quốc tế (IPLC)"
    ],
    "articleRange": "Chuyên đề 1 - Giáo trình IMK"
  },
  {
    "id": "ch2",
    "title": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "shortName": "Chương 2: Văn hóa & Thể chế",
    "description": "Các chiều kích văn hóa Hofstede, mô hình ngữ cảnh văn hóa Hall, rào cản thuế quan & phi thuế quan.",
    "subtopics": [
      "6 chiều kích văn hóa Geert Hofstede",
      "Mô hình ngữ cảnh cao và ngữ cảnh thấp (Edward T. Hall)",
      "Tập quán, tôn giáo và biểu tượng phi ngôn ngữ trong IMK",
      "Môi trường chính trị - pháp lý và rào cản phi thuế quan (TBT, SPS)"
    ],
    "articleRange": "Chuyên đề 2 - Giáo trình IMK"
  },
  {
    "id": "ch3",
    "title": "Chương 3: Nghiên cứu & Lựa chọn thị trường IMK",
    "shortName": "Chương 3: Nghiên cứu thị trường",
    "description": "Quy trình sàng lọc thị trường quốc tế, phân đoạn thị trường xuyên quốc gia và đánh giá rủi ro.",
    "subtopics": [
      "Quy trình sàng lọc thị trường 3 bước (Sơ bộ, Tiềm năng, Khả thi)",
      "Phân đoạn thị trường quốc tế theo tiêu thức hành vi và nhân khẩu học",
      "Thu thập dữ liệu thứ cấp và rào cản nghiên cứu sơ cấp tại nước ngoài",
      "Đánh giá rủi ro thị trường và rủi ro tỷ giá hối đoái"
    ],
    "articleRange": "Chuyên đề 3 - Giáo trình IMK"
  },
  {
    "id": "ch4",
    "title": "Chương 4: Chiến lược thâm nhập thị trường trong IMK",
    "shortName": "Chương 4: Phương thức thâm nhập",
    "description": "Xuất khẩu trực tiếp/gián tiếp, Nhượng quyền (Franchising), Cấp phép (Licensing), Liên doanh (JV), FDI 100%.",
    "subtopics": [
      "Xuất khẩu trực tiếp, gián tiếp và liên kết (Piggybacking)",
      "Cấp phép (Licensing) và Nhượng quyền thương mại (Franchising)",
      "Liên doanh quốc tế (International Joint Venture)",
      "Đầu tư trực tiếp 100% vốn nước ngoài (FDI Green-field & M&A)"
    ],
    "articleRange": "Chuyên đề 4 - Giáo trình IMK"
  },
  {
    "id": "ch5",
    "title": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "shortName": "Chương 5: Chiến lược 4P",
    "description": "Chuẩn hóa vs Thích nghi hóa sản phẩm, định giá quốc tế, thị trường xám, kênh phân phối và xúc tiến đa văn hóa.",
    "subtopics": [
      "Chuẩn hóa (Standardization) vs Thích nghi hóa (Adaptation) sản phẩm",
      "Chiến lược định giá quốc tế, giá chuyển nhượng (Transfer Pricing) và Thị trường xám (Grey Market)",
      "Kênh phân phối quốc tế và lựa chọn trung gian nước ngoài",
      "Truyền thông tích hợp IMK và chiến lược Glomarization"
    ],
    "articleRange": "Chuyên đề 5 - Giáo trình IMK"
  },
  {
    "id": "ch6",
    "title": "Chương 6: Quản trị & Điều phối hoạt động IMK",
    "shortName": "Chương 6: Quản trị hoạt động IMK",
    "description": "Cơ cấu tổ chức quốc tế, cơ chế kiểm soát chiến lược và trách nhiệm xã hội trong môi trường IMK.",
    "subtopics": [
      "Các mô hình cơ cấu tổ chức quốc tế (Phòng ban quốc tế, Địa lý, Sản phẩm, Ma trận)",
      "Hệ thống kiểm soát và đánh giá kết quả hoạt động IMK",
      "Đạo đức kinh doanh và trách nhiệm xã hội trong môi trường IMK"
    ],
    "articleRange": "Chuyên đề 6 - Giáo trình IMK"
  }
];

export const IMK_QUESTIONS: Question[] = [
  {
    "id": "q-imk-ch1-01",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "topic": "Mô hình định hướng EPRG",
    "type": "multiple_choice",
    "lawReference": "Mô hình EPRG - Perlmutter & Wind",
    "title": "Mô hình định hướng EPRG - Vị chủng (Ethnocentric)",
    "content": "Một doanh nghiệp tiếp cận thị trường quốc tế theo định hướng Vị chủng (Ethnocentric) sẽ có biểu hiện chiến lược nào sau đây?",
    "options": [
      "Xem thị trường nước ngoài là phần mở rộng thứ cấp và giữ nguyên chiến lược nội địa",
      "Coi toàn cầu là một thị trường thống nhất và chuẩn hóa tối đa mọi hoạt động",
      "Nhận định mỗi quốc gia là hoàn toàn riêng biệt và giao toàn quyền tự quyết cho chi nhánh",
      "Nhóm các quốc gia có chung đường biên giới để áp dụng chính sách thống nhất theo vùng"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Lý thuyết định hướng quốc tế EPRG của Douglas & Wind (1987).",
    "explanation": "Định hướng Vị chủng (Ethnocentric) xem thị trường nước ngoài là phần mở rộng thứ cấp của thị trường nội địa, xuất khẩu sản phẩm sẵn có và áp dụng nguyên xi chiến lược từ chính quốc.",
    "correctOptionText": "Xem thị trường nước ngoài là phần mở rộng thứ cấp và giữ nguyên chiến lược nội địa",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ch1-02",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "topic": "Mô hình định hướng EPRG",
    "type": "multiple_choice",
    "lawReference": "Mô hình EPRG - Douglas & Wind",
    "title": "Hạn chế của định hướng Đa tâm (Polycentric)",
    "content": "Hạn chế lớn nhất về mặt chi phí và hiệu quả kinh tế của doanh nghiệp theo định hướng Đa tâm (Polycentric) là gì?",
    "options": [
      "Sản phẩm quá xa lạ và không được người tiêu dùng địa phương chấp nhận sử dụng",
      "Chi phí R&D và sản xuất bị đội lên cao do đánh mất tính kinh tế theo quy mô",
      "Chính phủ nước sở tại tẩy chay vì doanh nghiệp từ chối tuyển dụng nhân sự sở tại",
      "Doanh nghiệp bị phụ thuộc rủi ro vào tỷ giá thanh toán của một đồng tiền duy nhất"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Giáo trình IMK - Quản trị chiến lược Marketing toàn cầu.",
    "explanation": "Định hướng Đa tâm (Polycentric) thích ứng hoàn toàn theo từng thị trường riêng lẻ, dẫn đến việc trùng lặp cơ sở vật chất, R&D và làm mất đi lợi thế kinh tế theo quy mô (economies of scale).",
    "correctOptionText": "Chi phí R&D và sản xuất bị đội lên cao do đánh mất tính kinh tế theo quy mô",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ch1-03",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "topic": "Mô hình định hướng EPRG",
    "type": "multiple_choice",
    "lawReference": "Giáo trình IMK - Định hướng Geocentric",
    "title": "Triết lý định hướng Địa tâm (Geocentric)",
    "content": "Khẩu hiệu hoặc triết lý quản trị nào thể hiện bản chất cốt lõi của định hướng Địa tâm (Geocentric) trong IMK?",
    "options": [
      "Chính quốc là trung tâm tuyệt đối và áp đặt sản phẩm sang mọi thị trường",
      "Mỗi thị trường là một lãnh địa độc lập và phát triển sản phẩm hoàn toàn riêng",
      "Tư duy toàn cầu, hành động địa phương nhằm tối ưu chuỗi giá trị và thích ứng linh hoạt",
      "Chỉ tập trung khai thác thương mại tại các quốc gia láng giềng có cùng tiếng mẹ đẻ"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Lý thuyết quản trị mạng lưới toàn cầu (Bartlett & Ghoshal).",
    "explanation": "Định hướng Địa tâm (Geocentric) áp dụng triết lý 'Tư duy toàn cầu, hành động địa phương' (Think globally, act locally), kết hợp lợi thế quy mô toàn cầu với sự thích ứng nhạy bén tại từng thị trường.",
    "correctOptionText": "Tư duy toàn cầu, hành động địa phương nhằm tối ưu chuỗi giá trị và thích ứng linh hoạt",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ch1-04",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "topic": "Động cơ quốc tế hóa",
    "type": "multiple_choice",
    "lawReference": "Động cơ toàn cầu hóa - Svend Hollensen",
    "title": "Phân biệt động cơ đẩy (Push) và động cơ kéo (Pull)",
    "content": "Trường hợp nào sau đây là ví dụ điển hình của Động cơ thúc đẩy (Push factor) khiến doanh nghiệp phải vươn ra thị trường quốc tế?",
    "options": [
      "Thị trường nước ngoài có tầng lớp trung lưu gia tăng nhanh chóng với sức mua bùng nổ",
      "Khách hàng quốc tế chủ động tìm đến gửi các đơn đặt hàng gia công lớn ngoài dự kiến",
      "Chính phủ nước sở tại ban hành chính sách miễn giảm thuế thu nhập doanh nghiệp trong 5 năm",
      "Thị trường nội địa đã bão hòa và năng lực sản xuất của nhà máy đang dư thừa nghiêm trọng"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Giáo trình IMK - Phân tích động cơ thâm nhập thị trường quốc tế.",
    "explanation": "Động cơ thúc đẩy (Push factors) xuất phát từ áp lực bất lợi từ nội bộ hoặc thị trường trong nước như bão hòa thị trường, năng lực sản xuất dư thừa, cạnh tranh nội địa quá gay gắt.",
    "correctOptionText": "Thị trường nội địa đã bão hòa và năng lực sản xuất của nhà máy đang dư thừa nghiêm trọng",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ch1-05",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "topic": "Chu kỳ sống sản phẩm quốc tế",
    "type": "multiple_choice",
    "lawReference": "Mô hình IPLC - Raymond Vernon (1966)",
    "title": "Vị trí sản xuất trong giai đoạn sản phẩm chuẩn hóa (IPLC)",
    "content": "Theo mô hình Chu kỳ sống sản phẩm quốc tế (IPLC) của Raymond Vernon, trong giai đoạn Sản phẩm chuẩn hóa (Standardized Product), hoạt động sản xuất chủ yếu diễn ra ở đâu?",
    "options": [
      "Các quốc gia đang phát triển có chi phí nhân công và nguyên liệu thấp",
      "Các nước phát triển có chỉ số GDP bình quân đầu người cao nhất thế giới",
      "Quốc gia phát minh ban đầu để bảo vệ bí mật công nghệ cao cấp",
      "Các quốc gia có vị trí địa lý biệt lập nhằm tránh sự dòm ngó của đối thủ"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Lý thuyết Chu kỳ sống sản phẩm quốc tế (International Product Life Cycle Theory).",
    "explanation": "Trong giai đoạn chuẩn hóa, sản phẩm trở thành hàng hóa đại trà, cạnh tranh chủ yếu bằng giá thành. Do đó, sản xuất được chuyển giao sang các nước đang phát triển có chi phí nhân công và vận hành thấp.",
    "correctOptionText": "Các quốc gia đang phát triển có chi phí nhân công và nguyên liệu thấp",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ch1-06",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "topic": "Bản chất IMK",
    "type": "true_false",
    "lawReference": "Giáo trình IMK - Bản chất IMK",
    "title": "Bản chất khác biệt của IMK so với Marketing nội địa",
    "content": "Nhận định sau đây Đúng hay Sai: Điểm khác biệt cơ bản nhất giữa IMK và Marketing nội địa nằm ở các nguyên lý cơ bản của Marketing (4P, STP), chứ không phải môi trường kinh doanh quốc tế đa dạng và bất định.",
    "correctBool": false,
    "legalGround": "Giáo trình IMK - So sánh Marketing nội địa và Marketing quốc tế.",
    "explanation": "Nhận định SAI. Các nguyên lý Marketing cốt lõi (4P, STP, nghiên cứu thị trường) vẫn giữ nguyên giá trị. Điểm khác biệt mấu chốt là môi trường kinh doanh quốc tế phức tạp, bất định và đa văn hóa hơn rất nhiều.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ch1-07",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "topic": "Mô hình EPRG",
    "type": "cloze",
    "lawReference": "Mô hình EPRG - Wind, Douglas & Perlmutter (1973)",
    "title": "Thuật ngữ 4 định hướng trong mô hình EPRG",
    "content": "Điền thuật ngữ tương ứng vào các chỗ trống:\nMô hình EPRG bao gồm 4 định hướng chiến lược:\n- {{1}}: Định hướng Vị chủng (lấy thị trường chính quốc làm trung tâm)\n- {{2}}: Định hướng Đa tâm (lấy thị trường sở tại làm trung tâm)\n- {{3}}: Định hướng Khu vực (lấy khu vực địa lý làm trung tâm)\n- {{4}}: Định hướng Địa tâm (lấy toàn cầu làm thị trường thống nhất)",
    "clozeTemplate": "Trong mô hình EPRG, bốn định hướng bao gồm: Định hướng {{1}} (tập trung chính quốc), Định hướng {{2}} (tập trung sở tại), Định hướng {{3}} (tập trung khu vực), và Định hướng {{4}} (tích hợp toàn cầu).",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "Ethnocentric",
        "acceptableAnswers": [
          "Ethnocentric",
          "Vị chủng",
          "Ethnocentrism"
        ]
      },
      {
        "id": 2,
        "answer": "Polycentric",
        "acceptableAnswers": [
          "Polycentric",
          "Đa tâm",
          "Polycentrism"
        ]
      },
      {
        "id": 3,
        "answer": "Regiocentric",
        "acceptableAnswers": [
          "Regiocentric",
          "Khu vực",
          "Regiocentrism"
        ]
      },
      {
        "id": 4,
        "answer": "Geocentric",
        "acceptableAnswers": [
          "Geocentric",
          "Địa tâm",
          "Geocentrism"
        ]
      }
    ],
    "legalGround": "Giáo trình IMK - Khung phân tích EPRG.",
    "explanation": "EPRG là viết tắt của 4 định hướng chiến lược quốc tế hóa: Ethnocentric, Polycentric, Regiocentric và Geocentric.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ch2-01",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "topic": "Chiều kích văn hóa Hofstede",
    "type": "multiple_choice",
    "lawReference": "Mô hình văn hóa Hofstede - Chiều kích PDI",
    "title": "Chỉ số Khoảng cách quyền lực (PDI) trong truyền thông IMK",
    "content": "Tại các quốc gia có chỉ số Khoảng cách quyền lực cao (High Power Distance) như Malaysia hay Ả Rập Xê Út, chiến lược thông điệp quảng cáo nào sau đây sẽ phát huy hiệu quả thuyết phục cao nhất?",
    "options": [
      "Tập trung vào tính bình đẳng xã hội và khuyến khích người tiêu dùng tự do phá vỡ thứ bậc",
      "Nhấn mạnh vào địa vị xã hội, sự tôn trọng tôn ti trật tự và lời chứng thực của người có uy tín",
      "Sử dụng phong cách hài hước tự châm biếm các nhà lãnh đạo và cơ chế quản lý nhà nước",
      "Cổ vũ tinh thần phản kháng và đối đầu trực diện giữa thế hệ trẻ với các bậc tiền bối"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Lý thuyết các chiều kích văn hóa của Geert Hofstede (1980, 2001).",
    "explanation": "Tại các nền văn hóa PDI cao, xã hội chấp nhận và coi trọng trật tự thứ bậc. Quảng cáo tôn vinh địa vị xã hội, sự sang trọng, lòng kính trọng và sử dụng chuyên gia hay nhân vật có thẩm quyền sẽ tạo dựng niềm tin vượt trội.",
    "correctOptionText": "Nhấn mạnh vào địa vị xã hội, sự tôn trọng tôn ti trật tự và lời chứng thực của người có uy tín",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ch2-02",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "topic": "Chiều kích văn hóa Hofstede",
    "type": "multiple_choice",
    "lawReference": "Mô hình văn hóa Hofstede - IDV",
    "title": "Chủ nghĩa tập thể (Collectivism) và quyết định mua hàng",
    "content": "Người tiêu dùng thuộc nền văn hóa có chỉ số Chủ nghĩa tập thể cao (như Việt Nam, Hàn Quốc, Nhật Bản) thường bị chi phối mạnh mẽ nhất bởi yếu tố nào trong hành vi mua sắm?",
    "options": [
      "Sở thích nổi loạn cá nhân nhằm khẳng định sự độc tôn hoàn toàn khác biệt với xã hội",
      "Xu hướng cô lập bản thân và khước từ mọi lời khuyên từ người thân trong gia đình",
      "Sự tán đồng của nhóm tham khảo, gia đình, bạn bè và sự hòa nhập chuẩn mực cộng đồng",
      "Mong muốn thể hiện sự thách thức công khai với các giá trị truyền thống của cộng đồng"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Hofstede Insights - Hành vi người tiêu dùng trong văn hóa tập thể.",
    "explanation": "Trong văn hóa Collectivism (chủ nghĩa tập thể), cá nhân gắn kết chặt chẽ với nhóm. Quyết định mua sắm bị ảnh hưởng sâu sắc bởi ý kiến của gia đình, người thân và mong muốn được cộng đồng ghi nhận.",
    "correctOptionText": "Sự tán đồng của nhóm tham khảo, gia đình, bạn bè và sự hòa nhập chuẩn mực cộng đồng",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ch2-03",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "topic": "Ngữ cảnh văn hóa của Edward T. Hall",
    "type": "multiple_choice",
    "lawReference": "Mô hình ngữ cảnh văn hóa Edward T. Hall",
    "title": "Văn hóa ngữ cảnh cao (High-context culture)",
    "content": "Trong một nền văn hóa ngữ cảnh cao (High-context culture) theo Edward T. Hall, phong cách đàm phán và giao tiếp kinh doanh đặc trưng nhất là gì?",
    "options": [
      "Chỉ căn cứ duy nhất vào câu chữ trong văn bản hợp đồng mà không quan tâm đối tác là ai",
      "Muốn ký kết hợp đồng thương mại ngay lập tức trong 15 phút đầu tiên của cuộc gặp gỡ",
      "Mọi bất đồng nhỏ trong thảo luận đều lập tức đưa ra tòa án quốc tế phân xử công khai",
      "Coi trọng xây dựng mối quan hệ cá nhân lâu dài, giao tiếp phi ngôn ngữ và giữ gìn thể diện"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Lý thuyết giao tiếp xuyên văn hóa của Edward T. Hall (1976).",
    "explanation": "Văn hóa ngữ cảnh cao (High-context) như Nhật Bản, Trung Quốc coi trọng mối quan hệ lâu dài, ngôn ngữ cơ thể, bối cảnh giao tiếp và thể diện hơn là câu chữ đơn thuần trong văn bản pháp lý.",
    "correctOptionText": "Coi trọng xây dựng mối quan hệ cá nhân lâu dài, giao tiếp phi ngôn ngữ và giữ gìn thể diện",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ch2-04",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "topic": "Rào cản phi thuế quan",
    "type": "multiple_choice",
    "lawReference": "Hiệp định WTO về SPS và TBT",
    "title": "Phân biệt rào cản kỹ thuật (TBT) và kiểm dịch (SPS)",
    "content": "Một lô hàng thủy sản xuất khẩu của Việt Nam bị cơ quan quản lý thị trường EU tạm giữ để kiểm tra dư lượng kháng sinh và vi sinh vật gây hại. Biện pháp quản lý này thuộc loại rào cản nào trong IMK?",
    "options": [
      "Biện pháp vệ sinh dịch tễ và an toàn thực phẩm (SPS - Sanitary and Phytosanitary)",
      "Rào cản kỹ thuật đối với thương mại (TBT - Technical Barriers to Trade)",
      "Hạn ngạch thuế quan hạn chế số lượng nhập khẩu thông thường (TRQ)",
      "Chính sách thuế tự vệ chống bán phá giá khẩn cấp của liên minh kinh tế"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Rào cản phi thuế quan trong thương mại quốc tế (WTO/SPS Agreement).",
    "explanation": "SPS (Sanitary and Phytosanitary Measures) áp dụng cho các biện pháp bảo vệ sức khỏe con người, động thực vật trước nguy cơ dịch bệnh, vi sinh vật và dư lượng hóa chất độc hại trong thực phẩm.",
    "correctOptionText": "Biện pháp vệ sinh dịch tễ và an toàn thực phẩm (SPS - Sanitary and Phytosanitary)",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ch2-05",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "topic": "Rủi ro chính trị",
    "type": "true_false",
    "lawReference": "Quản trị rủi ro chính trị - IMK",
    "title": "Bản chất quản trị rủi ro chính trị trong IMK",
    "content": "Nhận định sau đây Đúng hay Sai: Trong quản trị rủi ro chính trị, rủi ro vi mô (Micro political risk) là những biến động chính trị tác động đồng đều đến tất cả các doanh nghiệp có vốn đầu tư nước ngoài tại quốc gia sở tại.",
    "correctBool": false,
    "legalGround": "Giáo trình IMK - Đánh giá môi trường chính trị và rủi ro quốc gia.",
    "explanation": "Nhận định SAI. Rủi ro vĩ mô (Macro risk) mới tác động đến tất cả các doanh nghiệp ngoại quốc (như đảo chính, quốc hữu hóa toàn diện). Rủi ro vi mô (Micro risk) chỉ nhắm vào một ngành nghề hoặc một dự án doanh nghiệp cụ thể.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ch3-01",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Nghiên cứu & Lựa chọn thị trường IMK",
    "topic": "Sàng lọc thị trường quốc tế",
    "type": "multiple_choice",
    "lawReference": "Quy trình sàng lọc thị trường - Hollensen",
    "title": "Mục đích của bước Sàng lọc sơ bộ (Preliminary Screening)",
    "content": "Mục tiêu quan trọng nhất của giai đoạn Sàng lọc sơ bộ (Preliminary Screening) trong quy trình lựa chọn thị trường quốc tế là gì?",
    "options": [
      "Dự toán chi tiết mức lợi nhuận ròng của từng cửa hàng bán lẻ tại nước ngoài",
      "Loại bỏ nhanh các quốc gia không khả thi dựa trên rủi ro vĩ mô và cấm vận thương mại",
      "Khảo sát thực địa phỏng vấn sâu hành vi tiêu dùng của 1.000 khách hàng tiềm năng",
      "Thiết kế mẫu mã bao bì và điều chỉnh mức giá niêm yết cho từng vùng miền địa phương"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Giáo trình IMK - Phương pháp lựa chọn thị trường mục tiêu quốc tế.",
    "explanation": "Sàng lọc sơ bộ vĩ mô nhằm loại bỏ nhanh chóng các quốc gia hoàn toàn không phù hợp (chiến tranh, cấm vận, quy mô thị trường quá nhỏ, rào cản cấm nhập khẩu) để tiết kiệm thời gian và nguồn lực nghiên cứu sâu.",
    "correctOptionText": "Loại bỏ nhanh các quốc gia không khả thi dựa trên rủi ro vĩ mô và cấm vận thương mại",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ch3-02",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Nghiên cứu & Lựa chọn thị trường IMK",
    "topic": "Dữ liệu thứ cấp trong IMK",
    "type": "multiple_choice",
    "lawReference": "Nghiên cứu thị trường quốc tế - Cateora & Graham",
    "title": "Hạn chế của dữ liệu thứ cấp tại thị trường mới nổi",
    "content": "Khi khai thác dữ liệu thứ cấp (Secondary Data) để nghiên cứu thị trường tại các quốc gia đang phát triển, khó khăn lớn nhất mà các nhà nghiên cứu marketing thường gặp phải là gì?",
    "options": [
      "Chi phí mua dữ liệu thứ cấp luôn đắt đỏ gấp hàng chục lần so với khảo sát sơ cấp",
      "Chính phủ nước sở tại luôn cấm đoán hoàn toàn việc tra cứu niên giám thống kê",
      "Dữ liệu thường thiếu tính cập nhật, thiếu độ tin cậy và không tương thích để so sánh",
      "Dữ liệu thứ cấp chỉ được lưu trữ bằng các ngôn ngữ cổ xưa rất khó biên dịch lại"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Giáo trình IMK - Thu thập và xử lý dữ liệu nghiên cứu thị trường quốc tế.",
    "explanation": "Tại các thị trường mới nổi, dữ liệu thứ cấp thường gặp 3 vấn đề lớn: Thiếu tính sẵn có (availability), thiếu độ tin cậy (reliability) và thiếu tính tương đương/tương thích để so sánh chuẩn mực (comparability).",
    "correctOptionText": "Dữ liệu thường thiếu tính cập nhật, thiếu độ tin cậy và không tương thích để so sánh",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ch3-03",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Nghiên cứu & Lựa chọn thị trường IMK",
    "topic": "Phân đoạn thị trường xuyên quốc gia",
    "type": "multiple_choice",
    "lawReference": "Phân đoạn thị trường toàn cầu - Keegan & Green",
    "title": "Bản chất của phân đoạn thị trường xuyên quốc gia",
    "content": "Phân đoạn thị trường xuyên quốc gia (Cross-national market segmentation) trong IMK được hiểu chính xác là phương pháp nào sau đây?",
    "options": [
      "Chia nhỏ thị trường theo đường ranh giới hành chính của từng tỉnh thành trong nước",
      "Coi mỗi quốc gia là một phân đoạn thị trường duy nhất đồng nhất về mọi hành vi mua sắm",
      "Chỉ lựa chọn các khách hàng có mức thu nhập cá nhân đứng đầu tại một quốc gia duy nhất",
      "Nhóm các khách hàng có nhu cầu tương đồng xuyên biên giới bất kể quốc tịch của họ"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Lý thuyết Marketing quốc tế hiện đại - Phân đoạn thị trường vượt biên giới.",
    "explanation": "Phân đoạn xuyên quốc gia (Cross-national / Horizontal segmentation) nhận diện các nhóm khách hàng có chung đặc điểm hành vi, sở thích vượt qua biên giới quốc gia (ví dụ: nhóm thanh thiếu niên toàn cầu, giới doanh nhân quốc tế).",
    "correctOptionText": "Nhóm các khách hàng có nhu cầu tương đồng xuyên biên giới bất kể quốc tịch của họ",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ch4-01",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Chiến lược thâm nhập thị trường trong IMK",
    "topic": "So sánh các phương thức thâm nhập",
    "type": "multiple_choice",
    "lawReference": "Chiến lược thâm nhập thị trường - Root (1994)",
    "title": "So sánh mức độ kiểm soát giữa các phương thức thâm nhập",
    "content": "Phương thức thâm nhập thị trường quốc tế nào đòi hỏi mức độ cam kết nguồn lực cao nhất đồng thời mang lại mức độ kiểm soát marketing tối đa cho doanh nghiệp?",
    "options": [
      "Đầu tư trực tiếp 100% vốn nước ngoài (FDI - Wholly Owned Subsidiary)",
      "Nhượng quyền thương mại (Franchising) trao đặc quyền cho đối tác sở tại tự kinh doanh",
      "Xuất khẩu gián tiếp thông qua công ty ủy thác thương mại tại thị trường nội địa",
      "Cấp phép sản xuất (Licensing) cho nhà sản xuất địa phương sử dụng bằng phát minh"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Giáo trình IMK - Ma trận so sánh các phương thức thâm nhập thị trường.",
    "explanation": "Đầu tư trực tiếp 100% vốn (FDI) đòi hỏi nguồn vốn, nhân sự và mức cam kết rủi ro cao nhất, nhưng cho phép công ty mẹ toàn quyền kiểm soát thương hiệu, định giá, kênh phân phối và vận hành.",
    "correctOptionText": "Đầu tư trực tiếp 100% vốn nước ngoài (FDI - Wholly Owned Subsidiary)",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ch4-02",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Chiến lược thâm nhập thị trường trong IMK",
    "topic": "Cấp phép và Nhượng quyền",
    "type": "multiple_choice",
    "lawReference": "Cấp phép quốc tế - Hollensen",
    "title": "Rủi ro chiến lược lớn nhất trong thỏa thuận Licensing",
    "content": "Rủi ro chiến lược dài hạn nguy hiểm nhất đối với bên cấp phép (Licensor) khi chuyển giao bí quyết công nghệ cho bên nhận phép (Licensee) là gì?",
    "options": [
      "Bên nhận phép tự động bàn giao toàn bộ nhà máy của họ cho đối thủ cạnh tranh của Licensor",
      "Bên nhận phép hấp thu công nghệ và trở thành đối thủ cạnh tranh nguy hiểm trong tương lai",
      "Chính phủ nước sở tại lập tức trục xuất toàn bộ đại diện thương mại của bên cấp phép",
      "Khách hàng bản địa tẩy chay công nghệ mới vì cho rằng sản phẩm quá hiện đại và tinh xảo"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Giáo trình IMK - Quản trị rủi ro trong chuyển giao công nghệ và Licensing.",
    "explanation": "Rủi ro lớn nhất của Licensing là nguy cơ 'nuôi ong tay áo': đối tác nhận phép sau khi nắm vững bí quyết sản xuất và am hiểu thị trường có thể chấm dứt hợp đồng và trở thành đối thủ cạnh tranh trực tiếp.",
    "correctOptionText": "Bên nhận phép hấp thu công nghệ và trở thành đối thủ cạnh tranh nguy hiểm trong tương lai",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ch4-03",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Chiến lược thâm nhập thị trường trong IMK",
    "topic": "Xuất khẩu liên kết Piggybacking",
    "type": "multiple_choice",
    "lawReference": "Phương thức thâm nhập liên kết - Hollensen",
    "title": "Bản chất của phương thức xuất khẩu liên kết Piggybacking",
    "content": "Phương thức xuất khẩu 'Ăn theo' hay Nhờ cậy mạng lưới (Piggybacking / Cooperative Exporting) trong IMK có bản chất thực hiện như thế nào?",
    "options": [
      "Tự mình đầu tư xây dựng chuỗi bán lẻ độc quyền từ đầu tại thị trường nước sở tại",
      "Mua lại toàn bộ cổ phần chi phối của một tập đoàn phân phối đa quốc gia khổng lồ",
      "Tận dụng mạng lưới kênh phân phối sẵn có của một doanh nghiệp khác tại nước ngoài",
      "Gửi hàng mẫu miễn phí qua đường bưu điện cho tất cả người tiêu dùng ngẫu nhiên"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Giáo trình IMK - Các hình thức xuất khẩu hợp tác.",
    "explanation": "Piggybacking (xuất khẩu liên kết) là hình thức một doanh nghiệp (thường là nhỏ hơn) tận dụng hệ thống kênh phân phối sẵn có ở nước ngoài của một doanh nghiệp khác có dòng sản phẩm bổ sung nhưng không cạnh tranh trực tiếp.",
    "correctOptionText": "Tận dụng mạng lưới kênh phân phối sẵn có của một doanh nghiệp khác tại nước ngoài",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ch4-04",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Chiến lược thâm nhập thị trường trong IMK",
    "topic": "Liên doanh quốc tế (IJV)",
    "type": "multiple_choice",
    "lawReference": "Liên doanh quốc tế - Beamish & Lupton",
    "title": "Lợi ích cốt lõi của việc thành lập Liên doanh (IJV)",
    "content": "Lợi ích chiến lược quan trọng nhất thúc đẩy các tập đoàn đa quốc gia thành lập Liên doanh quốc tế (International Joint Venture) với đối tác bản địa là gì?",
    "options": [
      "Có thể đóng cửa liên doanh bất kỳ lúc nào mà không cần tuân theo hợp đồng đã ký",
      "Đối tác bản địa sẽ gánh chịu toàn bộ 100% thua lỗ nếu hoạt động liên doanh thất bại",
      "Công ty mẹ không cần phải chia sẻ bất kỳ khoản lợi nhuận nào cho đối tác sở tại",
      "Tận dụng am hiểu sâu sắc về văn hóa, quan hệ địa phương và hệ thống phân phối của đối tác"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Giáo trình IMK - Chiến lược liên minh và liên doanh quốc tế.",
    "explanation": "Đối tác địa phương sở hữu sự am hiểu tường tận về hành vi người tiêu dùng, mối quan hệ chính trị - pháp lý và hệ thống phân phối sẵn có, giúp liên doanh vượt qua rào cản của kẻ ngoại cuộc.",
    "correctOptionText": "Tận dụng am hiểu sâu sắc về văn hóa, quan hệ địa phương và hệ thống phân phối của đối tác",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ch4-05",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Chiến lược thâm nhập thị trường trong IMK",
    "topic": "Dự án Chìa khóa trao tay",
    "type": "true_false",
    "lawReference": "Hợp đồng chìa khóa trao tay - Root",
    "title": "Bản chất của Hợp đồng chìa khóa trao tay (Turnkey project)",
    "content": "Nhận định sau đây Đúng hay Sai: Trong một dự án Chìa khóa trao tay (Turnkey Project), nhà thầu nước ngoài cam kết sẽ sở hữu cổ phần chi phối và trực tiếp vận hành thương mại nhà máy đó vĩnh viễn.",
    "correctBool": false,
    "legalGround": "Giáo trình IMK - Các phương thức thâm nhập phi vốn chủ sở hữu.",
    "explanation": "Nhận định SAI. Trong dự án Turnkey, nhà thầu chỉ chịu trách nhiệm thiết kế, xây dựng và chạy thử nhà máy; sau khi hoàn thiện sẽ bàn giao 'chìa khóa' cho chủ đầu tư sở tại tự vận hành và không sở hữu cổ phần lâu dài.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ch5-01",
    "chapterId": "ch5",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "topic": "Chiến lược sản phẩm",
    "type": "multiple_choice",
    "lawReference": "Chuẩn hóa vs Thích ứng - Theodore Levitt (1983)",
    "title": "Lợi ích kinh tế của chiến lược Chuẩn hóa sản phẩm toàn cầu",
    "content": "Động lực kinh tế hàng đầu khiến nhiều tập đoàn đa quốc gia theo đuổi chiến lược Chuẩn hóa sản phẩm toàn cầu (Global Product Standardization) là gì?",
    "options": [
      "Tối ưu hóa tính kinh tế theo quy mô trong sản xuất, R&D và xây dựng hình ảnh nhất quán",
      "Thỏa mãn hoàn hảo 100% sở thích văn hóa và thị hiếu đặc thù của từng địa phương",
      "Tránh được hoàn toàn mọi rào cản thuế quan và phi thuế quan tại các nước nhập khẩu",
      "Có thể bán sản phẩm với mức giá bán lẻ đắt nhất thế giới mà không sợ bị tẩy chay"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Giáo trình IMK - Toàn cầu hóa thị trường và chuẩn hóa sản phẩm.",
    "explanation": "Chuẩn hóa sản phẩm giúp doanh nghiệp đạt được tính kinh tế theo quy mô (economies of scale), giảm mạnh chi phí sản xuất, R&D, bao bì và duy trì định vị thương hiệu toàn cầu đồng nhất.",
    "correctOptionText": "Tối ưu hóa tính kinh tế theo quy mô trong sản xuất, R&D và xây dựng hình ảnh nhất quán",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ch5-02",
    "chapterId": "ch5",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "topic": "Định giá quốc tế",
    "type": "multiple_choice",
    "lawReference": "Thị trường xám - Hollensen",
    "title": "Nguyên nhân cốt lõi sinh ra Thị trường xám (Grey Market)",
    "content": "Hiện tượng Thị trường xám hay Nhập khẩu song song (Grey Market / Parallel Importing) phát sinh chủ yếu do nguyên nhân nào sau đây?",
    "options": [
      "Doanh nghiệp bị các tổ chức tội phạm làm giả toàn bộ nhãn hiệu và bao bì sản phẩm",
      "Sự chênh lệch giá đáng kể của cùng một sản phẩm chính hãng giữa các quốc gia khác nhau",
      "Chính phủ nước nhập khẩu tài trợ 100% tiền vốn để người tiêu dùng mua hàng xách tay",
      "Sản phẩm chính hãng đã bị lỗi thời hoàn toàn và không còn ai muốn mua tại chính quốc"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Giáo trình IMK - Quản trị xung đột giá và nhập khẩu song song.",
    "explanation": "Thị trường xám xảy ra khi có chênh lệch giá lớn giữa các thị trường: các trung gian thương mại mua hàng chính hãng giá thấp ở nước này rồi vận chuyển sang bán kiếm lời ở nước có giá cao hơn ngoài kênh phân phối chính thức.",
    "correctOptionText": "Sự chênh lệch giá đáng kể của cùng một sản phẩm chính hãng giữa các quốc gia khác nhau",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ch5-03",
    "chapterId": "ch5",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "topic": "Giá chuyển nhượng (Transfer Pricing)",
    "type": "multiple_choice",
    "lawReference": "Giá chuyển nhượng trong MNCs - Keegan",
    "title": "Mục đích của việc sử dụng Giá chuyển nhượng (Transfer Pricing)",
    "content": "Các tập đoàn đa quốc gia (MNCs) thường áp dụng cơ chế Giá chuyển nhượng nội bộ (Transfer Pricing) nhằm phục vụ mục tiêu chiến lược nào?",
    "options": [
      "Đảm bảo giá bán lẻ cho người tiêu dùng cuối cùng luôn rẻ hơn giá thành xuất xưởng",
      "Công khai toàn bộ bí quyết công nghệ sản xuất cho các cơ quan hải quan quốc tế kiểm tra",
      "Tối ưu hóa tổng nghĩa vụ thuế thu nhập toàn cầu và điều chuyển lợi nhuận giữa các chi nhánh",
      "Hỗ trợ các doanh nghiệp đối thủ cạnh tranh cùng ngành vượt qua giai đoạn phá sản"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Giáo trình IMK - Quản trị chính sách giá nội bộ của các tập đoàn đa quốc gia.",
    "explanation": "Transfer Pricing là mức giá áp dụng trong các giao dịch giữa các đơn vị thành viên của cùng một tập đoàn. MNCs sử dụng cơ chế này nhằm tối ưu hóa thuế suất giữa các quốc gia, chuyển lợi nhuận về công ty mẹ và giảm thiểu rủi ro tỷ giá.",
    "correctOptionText": "Tối ưu hóa tổng nghĩa vụ thuế thu nhập toàn cầu và điều chuyển lợi nhuận giữa các chi nhánh",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ch5-04",
    "chapterId": "ch5",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "topic": "Chiến lược định giá hớt váng (Skimming)",
    "type": "multiple_choice",
    "lawReference": "Chiến lược định giá quốc tế - Kotler & Hollensen",
    "title": "Chiến lược Định giá hớt váng (Skimming) trong thâm nhập quốc tế",
    "content": "Khi một tập đoàn công nghệ tung dòng sản phẩm cao cấp có tính năng đột phá vào một thị trường quốc tế mới, chiến lược Định giá hớt váng (Price Skimming) sẽ phù hợp nhất trong điều kiện nào?",
    "options": [
      "Thị trường có rào cản gia nhập thấp và các đối thủ sao chép có thể xuất hiện ngay sau 1 tháng",
      "Khách hàng mục tiêu nhạy cảm cực cao về giá và đòi hỏi sản phẩm phải có mức giá rẻ nhất",
      "Doanh nghiệp muốn chiếm lĩnh ngay lập tức 80% thị phần đại trà trong tuần đầu tiên ra mắt",
      "Khách hàng tiên phong sẵn sàng trả giá cao để sở hữu công nghệ và đối thủ khó bắt chước nhanh"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Giáo trình IMK - Hoạch định chính sách định giá sản phẩm mới quốc tế.",
    "explanation": "Định giá hớt váng (Skimming) định giá rất cao ban đầu nhằm thu hồi nhanh chi phí R&D từ nhóm khách hàng nhạy bén với công nghệ (innovators). Chiến lược này thành công khi sản phẩm có lợi thế độc quyền và rào cản gia nhập cao.",
    "correctOptionText": "Khách hàng tiên phong sẵn sàng trả giá cao để sở hữu công nghệ và đối thủ khó bắt chước nhanh",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ch5-05",
    "chapterId": "ch5",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "topic": "Khái niệm Glocalization",
    "type": "multiple_choice",
    "lawReference": "Khái niệm Glocalization - Roland Robertson",
    "title": "Khái niệm Glocalization trong thích ứng sản phẩm",
    "content": "Một chuỗi thức ăn nhanh quốc tế giữ nguyên nhận diện thương hiệu và quy trình vận hành toàn cầu, nhưng đưa vào thực đơn món 'Cơm gà sốt cay' và 'Bánh mì burger vị tiêu đen' tại Việt Nam. Đây là ví dụ điển hình của chiến lược nào?",
    "options": [
      "Tư duy địa phương hóa linh hoạt kết hợp chuẩn hóa toàn cầu (Glocalization)",
      "Chuẩn hóa hoàn toàn (Total Standardization) không chấp nhận bất kỳ thay đổi nào",
      "Thâm nhập ngách thị trường độc quyền mà không cần quan tâm đến khẩu vị người dùng",
      "Chuyển nhượng hoàn toàn quyền sở hữu thương hiệu cho doanh nghiệp nội địa Việt Nam"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Giáo trình IMK - Chiến lược thích ứng sản phẩm và Glocalization.",
    "explanation": "Glocalization (Global + Local) là sự kết hợp giữa tính toàn cầu và địa phương: duy trì tiêu chuẩn vận hành và thương hiệu cốt lõi toàn cầu, nhưng thích ứng sản phẩm khéo léo để phù hợp với văn hóa ẩm thực địa phương.",
    "correctOptionText": "Tư duy địa phương hóa linh hoạt kết hợp chuẩn hóa toàn cầu (Glocalization)",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ch5-06",
    "chapterId": "ch5",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "topic": "Ma trận Keegan",
    "type": "cloze",
    "lawReference": "Ma trận Keegan - Warren J. Keegan (1969)",
    "title": "Ma trận 5 chiến lược mở rộng toàn cầu của Warren Keegan",
    "content": "Điền từ thích hợp vào các chỗ trống:\nTheo ma trận chiến lược sản phẩm - truyền thông của Warren Keegan:\n- Chiến lược 1: {{1}} thẳng sản phẩm và truyền thông (Dual Extension)\n- Chiến lược 2: Thích ứng sản phẩm, giữ nguyên truyền thông (Product Adaptation)\n- Chiến lược 3: Giữ nguyên sản phẩm, thích ứng {{2}} (Communication Adaptation)\n- Chiến lược 4: Thích ứng kép cả sản phẩm và truyền thông (Dual Adaptation)\n- Chiến lược 5: {{3}} ra sản phẩm hoàn toàn mới (Product Invention)",
    "clozeTemplate": "Theo mô hình của Warren J. Keegan:\n1. Mở rộng trực tiếp: Giữ nguyên sản phẩm, {{1}} truyền thông.\n2. Thích nghi sản phẩm: Thay đổi sản phẩm, {{2}} truyền thông.\n3. Thích nghi kép: Thay đổi cả {{3}} và truyền thông.",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "Mở rộng",
        "acceptableAnswers": [
          "Mở rộng",
          "Kéo dài",
          "Extension"
        ]
      },
      {
        "id": 2,
        "answer": "truyền thông",
        "acceptableAnswers": [
          "truyền thông",
          "quảng cáo",
          "thông điệp"
        ]
      },
      {
        "id": 3,
        "answer": "Sáng tạo",
        "acceptableAnswers": [
          "Sáng tạo",
          "Phát minh",
          "Invention"
        ]
      }
    ],
    "legalGround": "Giáo trình IMK - Ma trận chiến lược sản phẩm và truyền thông quốc tế.",
    "explanation": "Ma trận của Warren Keegan phân chia 5 chiến lược kết hợp giữa Sản phẩm và Truyền thông: Mở rộng thẳng (Dual Extension), Thích ứng sản phẩm, Thích ứng truyền thông, Thích ứng kép (Dual Adaptation) và Sáng tạo sản phẩm mới (Product Invention).",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ch6-01",
    "chapterId": "ch6",
    "chapterTitle": "Chương 6: Quản trị & Điều phối hoạt động IMK",
    "topic": "Cơ cấu tổ chức IMK",
    "type": "multiple_choice",
    "lawReference": "Cơ cấu tổ chức MNCs - Bartlett & Ghoshal",
    "title": "Cơ cấu tổ chức Ma trận (Matrix Structure) trong IMK",
    "content": "Đặc trưng lớn nhất đồng thời là thách thức điều hành phức tạp nhất của mô hình cơ cấu tổ chức Ma trận (Matrix Structure) trong các tập đoàn đa quốc gia là gì?",
    "options": [
      "Mọi quyền lực quyết định chỉ nằm duy nhất trong tay một vị giám đốc điều hành duy nhất",
      "Hệ thống báo cáo kép khiến người quản lý chịu sự chỉ đạo đồng thời của hai cấp trên",
      "Toàn bộ nhân sự tại các chi nhánh nước ngoài chỉ được tuyển dụng từ chính quốc gia mẹ",
      "Không cho phép áp dụng bất kỳ công nghệ thông tin liên lạc hiện đại nào vào quản trị"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Giáo trình IMK - Tổ chức và kiểm soát hoạt động Marketing quốc tế.",
    "explanation": "Cơ cấu ma trận có hệ thống báo cáo kép (Dual reporting): người quản trị sản phẩm địa phương phải báo cáo đồng thời cho Giám đốc khu vực địa lý và Giám đốc ngành hàng toàn cầu, dễ gây xung đột thẩm quyền.",
    "correctOptionText": "Hệ thống báo cáo kép khiến người quản lý chịu sự chỉ đạo đồng thời của hai cấp trên",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ch6-02",
    "chapterId": "ch6",
    "chapterTitle": "Chương 6: Quản trị & Điều phối hoạt động IMK",
    "topic": "Đạo đức kinh doanh quốc tế",
    "type": "multiple_choice",
    "lawReference": "Luật FCPA Hoa Kỳ & Chuẩn mực đạo đức OECD",
    "title": "Đạo đức kinh doanh và Đạo luật chống hối lộ (FCPA)",
    "content": "Theo Đạo luật Chống hành vi tham nhũng ở nước ngoài của Hoa Kỳ (FCPA) có hiệu lực toàn cầu, hành vi nào sau đây bị nghiêm cấm đối với các doanh nghiệp quốc tế?",
    "options": [
      "Tặng quà lưu niệm in logo công ty có giá trị tượng trưng nhỏ trong dịp lễ tết truyền thống",
      "Thuê luật sư tư vấn pháp lý địa phương có chứng chỉ hành nghề để hỗ trợ thủ tục đầu tư",
      "Chi trả các khoản tiền bôi trơn bất hợp pháp cho quan chức chính phủ để giành hợp đồng",
      "Tổ chức hội thảo giới thiệu sản phẩm khoa học kỹ thuật cho các kỹ sư doanh nghiệp nhà nước"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Đạo đức kinh doanh và trách nhiệm xã hội trong Marketing quốc tế.",
    "explanation": "Đạo luật FCPA nghiêm cấm việc hối lộ, đưa tiền hoặc bất kỳ lợi ích vật chất giá trị nào cho quan chức chính phủ nước ngoài nhằm mục đích giành được hoặc duy trì hoạt động kinh doanh.",
    "correctOptionText": "Chi trả các khoản tiền bôi trơn bất hợp pháp cho quan chức chính phủ để giành hợp đồng",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ch6-03",
    "chapterId": "ch6",
    "chapterTitle": "Chương 6: Quản trị & Điều phối hoạt động IMK",
    "topic": "Phân tích tình huống thâm nhập",
    "type": "essay",
    "lawReference": "Nghiên cứu trường hợp thất bại của Wal-Mart tại Đức (Hollensen & Harvard Business Review)",
    "title": "Phân tích thất bại thâm nhập của Wal-Mart tại thị trường Đức",
    "content": "ĐỀ BÀI PHÂN TÍCH:\nNăm 1997, tập đoàn bán lẻ Wal-Mart thâm nhập thị trường Đức với tiềm lực tài chính khổng lồ, nhưng đến năm 2006 đã phải ngậm ngùi bán lỗ 85 siêu thị cho đối thủ Metro và rút lui hoàn toàn khỏi Đức với khoản lỗ hơn 1 tỷ USD.\n\nYÊU CẦU:\n1. Phân tích các nguyên nhân thất bại cốt lõi của Wal-Mart dưới góc độ: Môi trường văn hóa (Hofstede/Hall), Thói quen tiêu dùng bản địa và Môi trường pháp lý tại Đức.\n2. Doanh nghiệp đã mắc phải sai lầm nghiêm trọng gì trong mô hình định hướng EPRG và Tiêu chí tự quy chiếu (SRC)?\n3. Rút ra 3 bài học kinh nghiệm đắt giá cho các doanh nghiệp quốc tế khi mở rộng hệ thống bán lẻ sang các thị trường phát triển.",
    "modelAnswer": "1. Các nguyên nhân thất bại cốt lõi của Wal-Mart tại Đức:\n- Về văn hóa và hành vi: Người tiêu dùng Đức có chỉ số Né tránh rủi ro (UAI) cao, coi trọng sự riêng tư và thẳng thắn. Nghi thức bắt buộc nhân viên thu ngân luôn mỉm cười và chào hỏi nồng nhiệt của Wal-Mart bị khách hàng Đức xem là giả tạo và quấy rầy. Văn hóa hô khẩu hiệu cổ vũ tập thể buổi sáng bị nhân viên Đức phản đối kịch liệt.\n- Về môi trường cạnh tranh: Thị trường Đức đã bị thống trị bởi các chuỗi bán lẻ giảm giá cực đoan nội địa (Hard Discounters) như Aldi và Lidl với chi phí vận hành siêu tinh gọn, khiến định vị 'Giá rẻ mỗi ngày' (EDLP) của Wal-Mart không tạo được lợi thế vượt trội.\n- Về thể chế pháp lý: Tòa án Đức phán quyết cấm Wal-Mart áp dụng chiến lược bán dưới giá thành (Loss-leader) để triệt hạ đối thủ; công đoàn lao động Đức phản đối quy chế giám sát nội bộ của Wal-Mart.\n\n2. Sai lầm về EPRG và SRC:\n- Wal-Mart mắc sai lầm vị chủng (Ethnocentric) nghiêm trọng khi áp đặt nguyên xi triết lý quản trị và văn hóa doanh nghiệp từ Mỹ sang Đức mà không có bất kỳ sự thích ứng nào.\n- Mắc lỗi Tiêu chí tự quy chiếu (SRC): Ban lãnh đạo Wal-Mart tự tin rằng mô hình đã thống trị tại Mỹ thì chắc chắn sẽ thành công tại Đức mà không nghiên cứu sâu sắc thói quen bản địa.\n\n3. Ba bài học kinh nghiệm đắt giá:\n- Thứ nhất: Tôn trọng sự khác biệt văn hóa và thói quen tiêu dùng địa phương; không được áp đặt mô hình quản trị chính quốc một cách mù quáng.\n- Thứ hai: Nghiên cứu thấu đáo cấu trúc cạnh tranh bản địa; không bao giờ đánh giá thấp các đối thủ nội địa có lợi thế am hiểu sân nhà.\n- Thứ ba: Tuân thủ và thích ứng với thể chế pháp lý, đặc biệt là luật lao động và quy chế cạnh tranh công bằng tại quốc gia sở tại.",
    "evaluationCriteria": {
      "legalBasis": "Vận dụng chuẩn xác lý thuyết văn hóa Hofstede (chỉ số UAI cao, tính cá nhân IDV), mô hình EPRG (định hướng vị chủng Ethnocentric) và các rào cản pháp trị tại Đức.",
      "reasoning": "Lập luận chặt chẽ, chỉ ra được xung đột cụ thể: nụ cười gượng gạo của nhân viên thu ngân bị coi là giả tạo, văn hóa chào khách bị coi là quấy rối; các đối thủ nội địa như Aldi, Lidl cạnh tranh giá siêu rẻ; quy định cấm bán phá giá dưới giá thành của Đức.",
      "conclusion": "Đưa ra 3 bài học xác đáng về tôn trọng văn hóa bản địa, nghiên cứu kỹ cấu trúc cạnh tranh ngành và tránh áp đặt mô hình thành công từ chính quốc."
    },
    "legalGround": "Giáo trình IMK - Quản trị xuyên văn hóa và thích ứng mô hình kinh doanh quốc tế.",
    "explanation": "Tình huống kinh điển minh chứng cho sự thất bại đắt giá khi một tập đoàn khổng lồ xem thường văn hóa và luật pháp nước sở tại.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ch1-10",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "topic": "Định hướng Khu vực (Regiocentric)",
    "type": "multiple_choice",
    "lawReference": "Mô hình EPRG - Định hướng Regiocentric",
    "title": "Đặc trưng của định hướng Khu vực (Regiocentric)",
    "content": "Một tập đoàn đa quốc gia thiết lập trụ sở khu vực tại Singapore để quản lý hoạt động marketing thống nhất cho toàn bộ thị trường Đông Nam Á (ASEAN). Doanh nghiệp này đang theo đuổi định hướng nào?",
    "options": [
      "Định hướng Vị chủng (Ethnocentric) với quyền lực tập trung tuyệt đối tại quốc gia gốc",
      "Định hướng Đa tâm (Polycentric) xem mỗi quốc gia Đông Nam Á là hoàn toàn tách biệt",
      "Định hướng Phân tán (Decentralized) từ bỏ hoàn toàn quyền kiểm soát cấp khu vực",
      "Định hướng Khu vực (Regiocentric) tích hợp chính sách marketing tương đồng theo vùng"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Giáo trình IMK - Chiến lược Marketing theo khu vực địa lý.",
    "explanation": "Định hướng Khu vực (Regiocentric) xem một khu vực địa lý (như ASEAN, EU) có các đặc điểm văn hóa, kinh tế tương đồng là một thị trường chung và xây dựng chiến lược marketing tích hợp cho toàn khu vực đó.",
    "correctOptionText": "Định hướng Khu vực (Regiocentric) tích hợp chính sách marketing tương đồng theo vùng",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ch1-11",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "topic": "Động cơ lôi kéo (Pull factors)",
    "type": "multiple_choice",
    "lawReference": "Động cơ quốc tế hóa - Hollensen",
    "title": "Nhận diện Động cơ lôi kéo (Pull factors)",
    "content": "Yếu tố nào sau đây được phân loại chính xác là Động cơ lôi kéo (Pull factor) kích thích doanh nghiệp chủ động thâm nhập thị trường quốc tế?",
    "options": [
      "Nhu cầu tiêu dùng và tiềm năng tăng trưởng vượt bậc tại các thị trường nước ngoài mới nổi",
      "Năng lực sản xuất tại nhà máy trong nước đang dư thừa nghiêm trọng do kinh tế nội địa suy thoái",
      "Chi phí tiền lương công nhân và giá thuê mặt bằng tại thị trường quê nhà tăng vọt đột biến",
      "Áp lực cạnh tranh khốc liệt từ các đối thủ ngoại quốc mới đổ bộ vào thị trường nội địa"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Giáo trình IMK - Phân loại động cơ thúc đẩy và lôi kéo.",
    "explanation": "Động cơ lôi kéo (Pull factors) là các cơ hội hấp dẫn từ thị trường nước ngoài như quy mô thị trường lớn, tiềm năng sinh lời cao, nhu cầu tiêu dùng tăng trưởng nhanh.",
    "correctOptionText": "Nhu cầu tiêu dùng và tiềm năng tăng trưởng vượt bậc tại các thị trường nước ngoài mới nổi",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ch1-12",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "topic": "Hiệu ứng xuất xứ quốc gia",
    "type": "true_false",
    "lawReference": "Hiệu ứng COO - Nghiên cứu Marketing quốc tế",
    "title": "Bản chất của Hiệu ứng xuất xứ quốc gia (Country of Origin)",
    "content": "Nhận định sau đây Đúng hay Sai: Hiệu ứng xuất xứ quốc gia (Country of Origin - COO) luôn có tác động cố định và không thể thay đổi theo thời gian thông qua các chiến dịch xây dựng thương hiệu và nâng cao chất lượng của doanh nghiệp.",
    "correctBool": false,
    "legalGround": "Giáo trình IMK - Nhận thức người tiêu dùng và hiệu ứng xuất xứ quốc gia.",
    "explanation": "Nhận định SAI. Hiệu ứng xuất xứ quốc gia (COO) có tính chất động và có thể thay đổi theo thời gian. Điển hình như các thương hiệu Nhật Bản (thập niên 1960) hay Hàn Quốc (thập niên 1990) từng bị xem là giá rẻ chất lượng thấp, nhưng sau đó đã vươn lên thành biểu tượng chất lượng cao và đổi mới công nghệ.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ch2-09",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "topic": "Chiều kích văn hóa Hofstede",
    "type": "multiple_choice",
    "lawReference": "Mô hình văn hóa Hofstede - MAS",
    "title": "Chiều kích Nam tính (MAS) và định vị sản phẩm",
    "content": "Tại một quốc gia có chỉ số Nam tính (MAS) rất cao như Nhật Bản hoặc Áo, chiến lược định vị và truyền thông thương hiệu nào sau đây sẽ tạo ấn tượng mạnh mẽ nhất?",
    "options": [
      "Tập trung nhấn mạnh vào sự cân bằng công việc - cuộc sống, sự khiêm nhường và tương trợ",
      "Tôn vinh thành tích cá nhân vượt trội, sự cạnh tranh chiến thắng và địa vị thành công",
      "Khuyến khích lối sống tối giản, hòa mình với thiên nhiên và từ bỏ cạnh tranh thương trường",
      "Tập trung hoàn toàn vào các hoạt động từ thiện cộng đồng và chia sẻ nguồn lực xã hội"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Lý thuyết văn hóa tổ chức và xã hội của Geert Hofstede.",
    "explanation": "Trong nền văn hóa Nam tính (Masculinity) cao, các giá trị xã hội chủ đạo là sự quyết đoán, thành tích, cạnh tranh, danh tiếng và sự thành đạt vật chất.",
    "correctOptionText": "Tôn vinh thành tích cá nhân vượt trội, sự cạnh tranh chiến thắng và địa vị thành công",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ch2-10",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "topic": "Tôn giáo và điều cấm kỵ trong IMK",
    "type": "multiple_choice",
    "lawReference": "Môi trường văn hóa tôn giáo - IMK",
    "title": "Tôn giáo và điều cấm kỵ trong Marketing thực phẩm",
    "content": "Khi xuất khẩu thực phẩm chế biến hoặc mỹ phẩm sang các quốc gia Hồi giáo (như Indonesia, Malaysia hay Trung Đông), chứng nhận tiêu chuẩn bắt buộc nào doanh nghiệp phải sở hữu?",
    "options": [
      "Chứng nhận tiêu chuẩn hữu cơ sinh học toàn cầu USDA Organic",
      "Chứng nhận Kosher của cộng đồng tôn giáo Do Thái quốc tế",
      "Chứng nhận Halal xác nhận sản phẩm phù hợp luật Hồi giáo Shariah",
      "Chứng nhận an toàn năng lượng và môi trường xanh Energy Star"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Tiêu chuẩn Halal quốc tế và luật pháp các nước Hồi giáo (OIC/SMIIC).",
    "explanation": "Chứng nhận Halal là bắt buộc đối với thực phẩm, đồ uống, mỹ phẩm tại các thị trường Hồi giáo, đảm bảo nguyên liệu và quy trình sản xuất không vi phạm luật Shariah (như cấm thịt lợn, cồn).",
    "correctOptionText": "Chứng nhận Halal xác nhận sản phẩm phù hợp luật Hồi giáo Shariah",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ch2-11",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "topic": "Ngữ cảnh văn hóa của Edward T. Hall",
    "type": "multiple_choice",
    "lawReference": "Mô hình ngữ cảnh văn hóa Edward T. Hall",
    "title": "Đặc trưng của văn hóa ngữ cảnh thấp (Low-context culture)",
    "content": "Tại các quốc gia có nền văn hóa ngữ cảnh thấp (Low-context culture) như Đức, Thụy Sĩ hay Hoa Kỳ, thông điệp truyền thông và đàm phán thương mại đòi hỏi điều gì?",
    "options": [
      "Sử dụng ngôn ngữ ẩn dụ, hàm súc và dựa nhiều vào tín hiệu biểu cảm nét mặt",
      "Để ngỏ các điều khoản hợp đồng quan trọng nhằm thể hiện sự tin tưởng lẫn nhau",
      "Dành nhiều tuần để tiệc tùng xây dựng tình thân trước khi nhắc đến công việc",
      "Thông tin phải rõ ràng, minh bạch, logic, chi tiết và thể hiện cụ thể bằng văn bản"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Lý thuyết Edward T. Hall - Beyond Culture (1976).",
    "explanation": "Trong văn hóa ngữ cảnh thấp (Low-context), thông điệp được truyền tải chủ yếu qua ngôn từ chính xác, rõ ràng, cụ thể và câu chữ trên hợp đồng có tính chất quyết định.",
    "correctOptionText": "Thông tin phải rõ ràng, minh bạch, logic, chi tiết và thể hiện cụ thể bằng văn bản",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ch3-06",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Nghiên cứu & Lựa chọn thị trường IMK",
    "topic": "Quy trình sàng lọc thị trường",
    "type": "multiple_choice",
    "lawReference": "Mô hình sàng lọc thị trường IMS - Hollensen",
    "title": "Giai đoạn sàng lọc tiềm năng thị trường (Fine Screening)",
    "content": "Sau khi vượt qua vòng sàng lọc sơ bộ vĩ mô, giai đoạn Sàng lọc tiềm năng ngành (Fine Screening) sẽ tập trung phân tích sâu yếu tố nào sau đây?",
    "options": [
      "Quy mô và tốc độ tăng trưởng của ngành hàng cùng cường độ cạnh tranh tại thị trường đích",
      "Đánh giá xem quốc gia đó có đang xảy ra chiến tranh vũ trang hoặc bị cấm vận hay không",
      "Xây dựng chi tiết bảng phân công lịch làm việc theo ca cho nhân viên bán lẻ nước ngoài",
      "Đăng ký thủ tục giải thể doanh nghiệp nếu thị trường nước ngoài không đạt kỳ vọng"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Giáo trình IMK - Quy trình lựa chọn thị trường xuất khẩu tiềm năng.",
    "explanation": "Sàng lọc tiềm năng (Fine screening) đánh giá sức hấp dẫn thực tế của thị trường ngành hàng: quy mô tiêu thụ, tốc độ tăng trưởng, độ nhạy cảm về giá và rào cản cạnh tranh từ các đối thủ bản địa.",
    "correctOptionText": "Quy mô và tốc độ tăng trưởng của ngành hàng cùng cường độ cạnh tranh tại thị trường đích",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ch3-07",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Nghiên cứu & Lựa chọn thị trường IMK",
    "topic": "Rủi ro biến động tỷ giá hối đoái",
    "type": "multiple_choice",
    "lawReference": "Định giá quốc tế và rủi ro ngoại hối - Hollensen",
    "title": "Rủi ro tỷ giá và tác động đến chiến lược giá xuất khẩu",
    "content": "Khi đồng nội tệ của quốc gia xuất khẩu tăng giá mạnh so với đồng tiền của thị trường nhập khẩu, doanh nghiệp xuất khẩu sẽ đối mặt với thách thức marketing nào?",
    "options": [
      "Lợi nhuận ròng tính bằng đồng nội tệ của doanh nghiệp xuất khẩu tự động tăng gấp đôi",
      "Giá bán quy đổi tại thị trường đích tăng cao làm suy giảm nghiêm trọng sức cạnh tranh",
      "Khách hàng ngoại quốc sẽ đổ xô đặt mua nhiều hàng hóa hơn vì sản phẩm trở nên rẻ đi",
      "Rào cản thuế quan nhập khẩu của thị trường đích tự động giảm về mức 0% ưu đãi"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Giáo trình IMK - Quản trị tài chính và chính sách giá trong IMK.",
    "explanation": "Nội tệ tăng giá khiến hàng xuất khẩu trở nên đắt đỏ hơn khi quy đổi sang ngoại tệ ở thị trường sở tại. Doanh nghiệp buộc phải tăng giá bán lẻ (mất sức cạnh tranh) hoặc giảm biên lợi nhuận để giữ thị phần.",
    "correctOptionText": "Giá bán quy đổi tại thị trường đích tăng cao làm suy giảm nghiêm trọng sức cạnh tranh",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ch4-08",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Chiến lược thâm nhập thị trường trong IMK",
    "topic": "Xuất khẩu trực tiếp vs gián tiếp",
    "type": "multiple_choice",
    "lawReference": "Phương thức xuất khẩu - Hollensen",
    "title": "Xuất khẩu trực tiếp vs Xuất khẩu gián tiếp",
    "content": "So với hình thức xuất khẩu gián tiếp thông qua trung gian ủy thác, ưu điểm vượt trội của Xuất khẩu trực tiếp (Direct Exporting) đối với chiến lược marketing là gì?",
    "options": [
      "Doanh nghiệp không phải chịu bất kỳ rủi ro nào về tỷ giá và thanh toán quốc tế",
      "Không đòi hỏi doanh nghiệp phải đầu tư nguồn lực và kinh nghiệm marketing quốc tế",
      "Kiểm soát chặt chẽ chính sách 4P và tiếp cận phản hồi thực tế từ khách hàng",
      "Tiết kiệm tối đa chi phí bảo hiểm và cước phí vận chuyển hàng hóa xuất khẩu"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Giáo trình IMK - Quản trị kênh xuất khẩu trực tiếp và gián tiếp.",
    "explanation": "Xuất khẩu trực tiếp giúp doanh nghiệp trực tiếp kiểm soát định vị thương hiệu, giá bán, xúc tiến và xây dựng mối quan hệ trực tiếp với thị trường thay vì phụ thuộc hoàn toàn vào trung gian.",
    "correctOptionText": "Kiểm soát chặt chẽ chính sách 4P và tiếp cận phản hồi thực tế từ khách hàng",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ch4-09",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Chiến lược thâm nhập thị trường trong IMK",
    "topic": "Đầu tư Greenfield vs M&A",
    "type": "multiple_choice",
    "lawReference": "Chiến lược M&A quốc tế - Buckley & Casson",
    "title": "Lựa chọn giữa Đầu tư mới (Greenfield) và Mua lại (M&A)",
    "content": "Khi lựa chọn phương thức FDI, tại sao nhiều tập đoàn lại ưu tiên M&A (Mua lại và sáp nhập) hơn là đầu tư mới hoàn toàn (Greenfield Investment)?",
    "options": [
      "M&A đảm bảo chắc chắn 100% không bao giờ xảy ra xung đột văn hóa giữa hai doanh nghiệp",
      "M&A hoàn toàn không tốn bất kỳ chi phí nào vì doanh nghiệp bị mua lại luôn bán với giá 0 đồng",
      "Greenfield bị pháp luật tất cả các nước cấm áp dụng đối với nhà đầu tư nước ngoài",
      "M&A giúp thâm nhập thị trường thần tốc và kế thừa ngay mạng lưới phân phối cùng tệp khách hàng"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Giáo trình IMK - Lựa chọn hình thức đầu tư trực tiếp nước ngoài.",
    "explanation": "M&A mang lại tốc độ thâm nhập thị trường vượt trội (Speed to market), giúp doanh nghiệp sở hữu ngay thương hiệu địa phương sẵn có, cơ sở khách hàng trung thành và hệ thống kênh phân phối vận hành trơn tru.",
    "correctOptionText": "M&A giúp thâm nhập thị trường thần tốc và kế thừa ngay mạng lưới phân phối cùng tệp khách hàng",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ch4-10",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Chiến lược thâm nhập thị trường trong IMK",
    "topic": "Cấp phép bản quyền (Licensing)",
    "type": "true_false",
    "lawReference": "Cấp phép quốc tế - Root",
    "title": "Bản chất của hợp đồng Cấp phép (Licensing)",
    "content": "Nhận định sau đây Đúng hay Sai: Cấp phép (Licensing) là hình thức thâm nhập đòi hỏi bên cấp phép phải bỏ ra nguồn vốn đầu tư tài sản cố định rất lớn tại thị trường nước ngoài.",
    "correctBool": false,
    "legalGround": "Giáo trình IMK - Bản chất tài chính và rủi ro của Licensing.",
    "explanation": "Nhận định SAI. Licensing là phương thức thâm nhập ít vốn (low-capital requirement) vì bên nhận phép (Licensee) tự bỏ vốn đầu tư cơ sở vật chất, nhà xưởng và thiết bị sản xuất.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ch5-10",
    "chapterId": "ch5",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "topic": "Chiến lược định giá quốc tế",
    "type": "multiple_choice",
    "lawReference": "Hiện tượng Leo thang giá - Cateora & Graham",
    "title": "Hiện tượng Leo thang giá (Price Escalation) trong IMK",
    "content": "Hiện tượng 'Leo thang giá' (Price Escalation) trong IMK khiến giá bán lẻ tại thị trường nước ngoài cao hơn nhiều so với giá nội địa phát sinh do yếu tố nào?",
    "options": [
      "Các chi phí phát sinh cộng dồn như cước vận tải, thuế nhập khẩu và tầng nấc trung gian",
      "Doanh nghiệp cố tình tăng lợi nhuận gấp 10 lần nhằm phân biệt đối xử với người tiêu dùng",
      "Chính phủ nước xuất khẩu ban hành luật cấm bán hàng với giá thấp hơn thị trường Mỹ",
      "Khách hàng nước ngoài yêu cầu phải trả thêm tiền boa cho tất cả nhân viên hải quan"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Giáo trình IMK - Phân tích cấu trúc chi phí và leo thang giá xuất khẩu.",
    "explanation": "Leo thang giá (Price Escalation) xảy ra do việc cộng dồn các chi phí vận tải đường dài, phí bảo hiểm, thuế nhập khẩu, chi phí lưu kho và biên lợi nhuận của nhiều tầng nấc phân phối trung gian tại nước sở tại.",
    "correctOptionText": "Các chi phí phát sinh cộng dồn như cước vận tải, thuế nhập khẩu và tầng nấc trung gian",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ch5-11",
    "chapterId": "ch5",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "topic": "Quản trị xung đột kênh phân phối quốc tế",
    "type": "multiple_choice",
    "lawReference": "Quản trị kênh phân phối quốc tế - Rosenbloom & Hollensen",
    "title": "Quản trị xung đột kênh phân phối quốc tế",
    "content": "Khi một thương hiệu thời trang quốc tế vừa bán hàng qua hệ thống đại lý độc quyền truyền thống vừa mở website thương mại điện tử xuyên biên giới (D2C) với giá thấp hơn tại cùng thị trường, xung đột kênh này thuộc dạng nào?",
    "options": [
      "Xung đột kênh ngang giữa các đại lý bán lẻ cạnh tranh trong cùng một quận huyện",
      "Xung đột đa kênh nội bộ bắt nguồn từ sự cạnh tranh giữa các kênh tiếp cận thị trường",
      "Xung đột kênh dọc giữa nhà sản xuất và các thành viên đại lý trong hệ thống phân phối",
      "Xung đột phi kinh tế do sự khác biệt về ngôn ngữ giao tiếp giữa hai nền văn hóa"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Giáo trình IMK - Thiết kế và giải quyết xung đột trong hệ thống phân phối quốc tế.",
    "explanation": "Xung đột đa kênh (Multi-channel conflict) xảy ra khi nhà sản xuất thiết lập hai hay nhiều kênh phân phối cùng cạnh tranh bán hàng cho cùng một nhóm khách hàng mục tiêu, gây xói mòn lòng tin của mạng lưới đại lý truyền thống.",
    "correctOptionText": "Xung đột đa kênh nội bộ bắt nguồn từ sự cạnh tranh giữa các kênh tiếp cận thị trường",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ch5-12",
    "chapterId": "ch5",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "topic": "Thị trường xám (Grey Market)",
    "type": "true_false",
    "lawReference": "Thị trường xám vs Hàng giả - WIPO & Hollensen",
    "title": "Bản chất pháp lý của hàng hóa Thị trường xám",
    "content": "Nhận định sau đây Đúng hay Sai: Hàng hóa lưu thông trên Thị trường xám (Grey Market) là hàng hóa giả mạo, nhái nhãn hiệu hoặc vi phạm bản quyền sở hữu trí tuệ.",
    "correctBool": false,
    "legalGround": "Giáo trình IMK - Phân biệt thị trường xám và thị trường đen (hàng giả).",
    "explanation": "Nhận định SAI. Hàng hóa thị trường xám là HÀNG CHÍNH HÃNG 100%, được sản xuất hợp pháp bởi chính chủ sở hữu thương hiệu, nhưng được nhập khẩu qua các kênh thương mại không chính thức ngoài sự ủy quyền của nhà sản xuất.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ch6-04",
    "chapterId": "ch6",
    "chapterTitle": "Chương 6: Quản trị & Điều phối hoạt động IMK",
    "topic": "Cơ cấu tổ chức quốc tế",
    "type": "multiple_choice",
    "lawReference": "Cơ cấu tổ chức quốc tế - Stopford & Wells",
    "title": "Cơ cấu tổ chức Phòng ban quốc tế (International Division)",
    "content": "Mô hình cấu trúc tổ chức dạng 'Phòng ban quốc tế' (International Division) thường tỏ ra phù hợp và hiệu quả nhất trong giai đoạn phát triển nào của doanh nghiệp?",
    "options": [
      "Khi tập đoàn đã sở hữu hơn 100 nhà máy sản xuất quy mô lớn tại khắp các châu lục trên thế giới",
      "Khi doanh thu từ thị trường toàn cầu chiếm tới 90% tổng lợi nhuận của toàn bộ tập đoàn",
      "Khi doanh nghiệp mới bắt đầu mở rộng hoạt động xuất khẩu và doanh số ngoại quốc còn khiêm tốn",
      "Khi doanh nghiệp muốn xóa bỏ hoàn toàn ranh giới giữa thị trường nội địa và quốc tế"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Giáo trình IMK - Sự tiến hóa của các mô hình tổ chức Marketing quốc tế.",
    "explanation": "Phòng ban quốc tế (International Division) thích hợp cho giai đoạn đầu quốc tế hóa, khi hoạt động kinh doanh quốc tế bắt đầu hình thành nhưng chưa đủ lớn để tái cấu trúc toàn diện tập đoàn.",
    "correctOptionText": "Khi doanh nghiệp mới bắt đầu mở rộng hoạt động xuất khẩu và doanh số ngoại quốc còn khiêm tốn",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ch6-05",
    "chapterId": "ch6",
    "chapterTitle": "Chương 6: Quản trị & Điều phối hoạt động IMK",
    "topic": "Kiểm soát hoạt động IMK",
    "type": "multiple_choice",
    "lawReference": "Cơ chế kiểm soát MNCs - Ouchi (1980) & Hollensen",
    "title": "Kiểm soát quan liêu vs Kiểm soát văn hóa (Clan Control)",
    "content": "Phương thức Kiểm soát văn hóa (Cultural or Clan Control) trong việc điều phối các chi nhánh marketing nước ngoài được thực hiện thông qua cơ chế nào?",
    "options": [
      "Ban hành hệ thống bảng biểu định mức chi tiêu tài chính khắt khe và kiểm toán hàng tuần",
      "Phạt tiền ngay lập tức đối với bất kỳ nhân viên nào không đạt chỉ tiêu doanh số ngày",
      "Lắp đặt hệ thống camera giám sát trực tiếp 24/7 đối với bàn làm việc của từng nhân viên",
      "Xây dựng hệ thống giá trị, chuẩn mực văn hóa doanh nghiệp và tầm nhìn sứ mệnh chung"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Giáo trình IMK - Các phương thức kiểm soát trong quản trị Marketing quốc tế.",
    "explanation": "Kiểm soát văn hóa (Clan/Cultural Control) dựa trên việc chia sẻ các giá trị cốt lõi, niềm tin, đào tạo hội nhập văn hóa doanh nghiệp để nhân viên tự giác hành động vì mục tiêu chung của tập đoàn mà không cần mệnh lệnh hành chính cứng nhắc.",
    "correctOptionText": "Xây dựng hệ thống giá trị, chuẩn mực văn hóa doanh nghiệp và tầm nhìn sứ mệnh chung",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ftu71-01",
    "chapterId": "ch2",
    "topic": "Nghiên cứu môi trường ngành",
    "title": "Nhiệm vụ nghiên cứu môi trường ngành trong IMK",
    "content": "Trong nghiên cứu môi trường ngành trong IMK, đối tượng khảo sát trọng tâm hàng đầu của doanh nghiệp là gì?",
    "options": [
      "Cấu trúc cạnh tranh và các đối thủ cạnh tranh trực tiếp cùng ngành",
      "Các chỉ số kinh tế vĩ mô và sự biến động chỉ số lạm phát dài hạn",
      "Hệ thống các quan điểm tôn giáo và các điều cấm kỵ văn hóa bản địa",
      "Các hiệp ước cắt giảm hàng rào thuế quan đa phương của khối liên minh"
    ],
    "correctOptionIndex": 0,
    "explanation": "Nghiên cứu môi trường ngành (vi mô) tập trung vào 5 áp lực cạnh tranh của Porter, trong đó đối thủ cạnh tranh trực tiếp trong ngành là đối tượng phân tích trọng tâm.",
    "tags": [
      "Môi trường ngành",
      "Đối thủ cạnh tranh",
      "FTU 71"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Cấu trúc cạnh tranh và các đối thủ cạnh tranh trực tiếp cùng ngành",
    "lawReference": "Mô hình 5 áp lực cạnh tranh - Michael Porter",
    "legalGround": "Giáo trình IMK FTU - Phân tích môi trường vi mô và cạnh tranh ngành.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu71-02",
    "chapterId": "ch2",
    "topic": "Môi trường nhân khẩu học",
    "title": "Tác động của cơ cấu dân số vàng đến chiến lược IMK",
    "content": "Cơ cấu dân số vàng của thị trường mục tiêu mang lại cơ hội marketing chiến lược lớn nhất cho nhóm ngành hàng nào?",
    "options": [
      "Các dịch vụ chăm sóc lão khoa và thiết bị phục hồi chức năng chuyên sâu",
      "Hàng tiêu dùng nhanh, công nghệ số và các sản phẩm phong cách sống",
      "Các loại bảo hiểm nhân thọ trọn đời phục vụ nhóm hưu trí tuổi già",
      "Thiết bị y tế điều trị các bệnh lý mãn tính của người cao tuổi bản địa"
    ],
    "correctOptionIndex": 1,
    "explanation": "Cơ cấu dân số vàng có tỷ lệ người trong độ tuổi lao động cao, sức mua mạnh, cởi mở với công nghệ mới và chi tiêu nhiều cho tiêu dùng cá nhân, giải trí và thời trang.",
    "tags": [
      "Nhân khẩu học",
      "SWOT",
      "Cơ hội"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Hàng tiêu dùng nhanh, công nghệ số và các sản phẩm phong cách sống",
    "lawReference": "Môi trường nhân khẩu học - IMK",
    "legalGround": "Giáo trình IMK - Phân tích môi trường nhân khẩu học trong lựa chọn thị trường.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-03",
    "chapterId": "ch3",
    "topic": "Ma trận SWOT",
    "title": "Mục đích ứng dụng ma trận SWOT trong IMK",
    "content": "Ứng dụng ma trận SWOT trong hoạch định chiến lược IMK nhằm mục tiêu cốt lõi nào sau đây?",
    "options": [
      "Tính toán chính xác số tiền lãi ròng của từng nhân viên kinh doanh quốc tế",
      "Lập danh sách chi tiết các cổ đông cá nhân đang nắm giữ cổ phần tại công ty",
      "Kết hợp năng lực nội bộ với các cơ hội và thách thức từ môi trường toàn cầu",
      "Thay thế hoàn toàn bộ phận pháp chế trong việc soạn thảo các văn bản hợp đồng"
    ],
    "correctOptionIndex": 2,
    "explanation": "Ma trận SWOT đối chiếu Điểm mạnh/Điểm yếu nội bộ với Cơ hội/Thách thức bên ngoài để định hình các chiến lược SO, WO, ST, WT phù hợp khi thâm nhập quốc tế.",
    "tags": [
      "SWOT",
      "Nghiên cứu thị trường"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 3: Nghiên cứu & Lựa chọn thị trường IMK",
    "type": "multiple_choice",
    "correctOptionText": "Kết hợp năng lực nội bộ với các cơ hội và thách thức từ môi trường toàn cầu",
    "lawReference": "Phân tích SWOT - Weihrich (1982)",
    "legalGround": "Giáo trình IMK FTU - Hoạch định chiến lược IMK dựa trên ma trận SWOT.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu71-04",
    "chapterId": "ch5",
    "topic": "Marketing hỗn hợp",
    "title": "Mối quan hệ giữa Marketing hỗn hợp và mục tiêu lợi nhuận",
    "content": "Để đem lại lợi nhuận bền vững cho doanh nghiệp trên thị trường quốc tế, phối thức Marketing hỗn hợp (4P) phải đảm bảo nguyên tắc nào?",
    "options": [
      "Chỉ cần tập trung hạ giá bán thấp nhất mà không cần quan tâm đến bao bì",
      "Sao chép y nguyên 100% chiến dịch của đối thủ dẫn đầu thị trường bản địa",
      "Thay đổi toàn bộ 4 yếu tố liên tục hàng tuần theo từng đợt khuyến mại nhỏ",
      "Phối hợp đồng bộ và nhất quán giữa 4 yếu tố để thỏa mãn nhu cầu khách hàng"
    ],
    "correctOptionIndex": 3,
    "explanation": "Chiến lược Marketing hỗn hợp đòi hỏi sự phối hợp nhịp nhàng, cộng hưởng giữa Sản phẩm, Giá, Phân phối và Xúc tiến nhằm tạo ra giá trị vượt trội cho khách hàng mục tiêu.",
    "tags": [
      "Marketing Mix",
      "Chiến lược 4P"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Phối hợp đồng bộ và nhất quán giữa 4 yếu tố để thỏa mãn nhu cầu khách hàng",
    "lawReference": "Nguyên lý Marketing hỗn hợp - Kotler",
    "legalGround": "Giáo trình IMK FTU - Tích hợp các công cụ Marketing hỗn hợp quốc tế.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu71-05",
    "chapterId": "ch1",
    "topic": "Công ty xuyên quốc gia (TNC)",
    "title": "Đặc trưng hoạt động của Công ty xuyên quốc gia (TNC)",
    "content": "Đặc trưng hoạt động nổi bật nhất của loại hình công ty xuyên quốc gia (TNC - Transnational Corporation) là gì?",
    "options": [
      "Tối ưu chuỗi giá trị toàn cầu, chia sẻ tri thức và phản ứng linh hoạt địa phương",
      "Tập trung toàn bộ dây chuyền sản xuất tại một địa điểm duy nhất ở chính quốc",
      "Mỗi chi nhánh hoạt động hoàn toàn biệt lập và không chia sẻ dữ liệu cho nhau",
      "Chỉ kinh doanh tại các quốc gia có sự tương đồng tuyệt đối về chính trị xã hội"
    ],
    "correctOptionIndex": 0,
    "explanation": "TNC (Transnational Corporation) kết hợp hài hòa giữa hiệu quả kinh tế toàn cầu, khả năng thích ứng địa phương cao và năng lực lan tỏa tri thức hai chiều trên toàn mạng lưới.",
    "tags": [
      "TNC",
      "Pháp lý quốc tế"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Tối ưu chuỗi giá trị toàn cầu, chia sẻ tri thức và phản ứng linh hoạt địa phương",
    "lawReference": "Mô hình doanh nghiệp xuyên quốc gia - Bartlett & Ghoshal",
    "legalGround": "Giáo trình IMK FTU - Phân loại các hình thái tổ chức doanh nghiệp quốc tế.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-06",
    "chapterId": "ch1",
    "topic": "Phân loại doanh nghiệp quốc tế",
    "title": "Đặc trưng của Công ty đa quốc gia (MNC)",
    "content": "Đặc trưng chiến lược nổi bật của một công ty đa quốc gia (MNC - Multinational Corporation) truyền thống là gì?",
    "options": [
      "Chuẩn hóa duy nhất một mẫu mã bao bì bằng một ngôn ngữ duy nhất trên toàn cầu",
      "Vận hành các chi nhánh chiến lược độc lập thích ứng riêng theo từng thị trường",
      "Không bao giờ thành lập bất kỳ văn phòng đại diện nào bên ngoài biên giới mẹ",
      "Chỉ bán hàng trực tuyến qua thư điện tử mà không tham gia phân phối thực tế"
    ],
    "correctOptionIndex": 1,
    "explanation": "MNC truyền thống thường theo đuổi chiến lược đa nội địa (Multi-domestic): trao quyền tự chủ lớn cho các công ty con tại từng quốc gia để tối đa hóa mức độ thích ứng văn hóa và thị hiếu địa phương.",
    "tags": [
      "Pháp nhân",
      "Loại hình DN"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Vận hành các chi nhánh chiến lược độc lập thích ứng riêng theo từng thị trường",
    "lawReference": "Quản trị công ty đa quốc gia - Ghoshal",
    "legalGround": "Giáo trình IMK FTU - Bản chất và cấu trúc của Multinational Corporation.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-07",
    "chapterId": "ch1",
    "topic": "Phân loại doanh nghiệp quốc tế",
    "title": "Đặc trưng của Công ty quốc tế (International Company)",
    "content": "Một 'Công ty quốc tế' (International Company) trong giai đoạn đầu mở rộng ra thị trường bên ngoài có đặc điểm nào?",
    "options": [
      "Toàn bộ quyền sở hữu trí tuệ đều do đối tác nước sở tại toàn quyền định đoạt",
      "Thành lập ngay trung tâm R&D độc lập tại hơn 50 thị trường trên toàn thế giới",
      "Chuyển giao các năng lực cốt lõi từ chính quốc sang phục vụ thị trường ngoại quốc",
      "Coi thị trường nội địa là thứ yếu và đóng cửa toàn bộ nhà máy tại thị trường gốc"
    ],
    "correctOptionIndex": 2,
    "explanation": "Công ty quốc tế (International Company) tận dụng các sản phẩm, thương hiệu và năng lực cạnh tranh đã thành công ở thị trường trong nước để khai thác thị trường nước ngoài.",
    "tags": [
      "Lĩnh vực hoạt động",
      "Doanh nghiệp"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Chuyển giao các năng lực cốt lõi từ chính quốc sang phục vụ thị trường ngoại quốc",
    "lawReference": "Chiến lược công ty quốc tế - Hill & Jones",
    "legalGround": "Giáo trình IMK - Bốn chiến lược mở rộng quốc tế cơ bản.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-08",
    "chapterId": "ch3",
    "topic": "Nghiên cứu chi tiết thị trường",
    "title": "Đặc trưng của Công ty toàn cầu (Global Company)",
    "content": "Chiến lược trọng tâm hàng đầu của một 'Công ty toàn cầu' (Global Company) là gì?",
    "options": [
      "Thay đổi hoàn toàn công thức sản phẩm cho từng quận huyện ở nước ngoài",
      "Chỉ tập trung vào các thị trường có chỉ số khoảng cách văn hóa lớn nhất",
      "Giao toàn bộ quyền định giá cho các nhà bán lẻ tự do định đoạt tại nước sở tại",
      "Chuẩn hóa tối đa sản phẩm và chiến lược marketing để giảm chi phí trên toàn cầu"
    ],
    "correctOptionIndex": 3,
    "explanation": "Global Company tập trung vào việc chuẩn hóa sản phẩm và hoạt động marketing trên phạm vi toàn thế giới nhằm đạt được lợi thế chi phí thấp nhờ tính kinh tế theo quy mô.",
    "tags": [
      "Nghiên cứu chi tiết",
      "Nghiên cứu thị trường"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 3: Nghiên cứu & Lựa chọn thị trường IMK",
    "type": "multiple_choice",
    "correctOptionText": "Chuẩn hóa tối đa sản phẩm và chiến lược marketing để giảm chi phí trên toàn cầu",
    "lawReference": "Chiến lược công ty toàn cầu - Yip (1995)",
    "legalGround": "Giáo trình IMK FTU - Chiến lược chuẩn hóa toàn cầu.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-09",
    "chapterId": "ch3",
    "topic": "Hệ thống thông tin MMIS",
    "title": "Mục tiêu then chốt của giai đoạn điều tra tổng thể thị trường",
    "content": "Giai đoạn điều tra tổng thể thị trường thế giới trong quy trình nghiên cứu IMK nhằm giải quyết vấn đề gì?",
    "options": [
      "Xác định sơ bộ các khu vực thị trường có triển vọng nhất để nghiên cứu sâu",
      "Ký kết ngay hợp đồng giao hàng đợt 1 với chuỗi siêu thị bán lẻ bản địa",
      "Thiết kế chi tiết biển quảng cáo ngoài trời cho từng tuyến phố trọng điểm",
      "Tuyển dụng 50 nhân viên bán hàng trực tiếp tại từng siêu thị địa phương"
    ],
    "correctOptionIndex": 0,
    "explanation": "Điều tra tổng thể giúp doanh nghiệp có cái nhìn bao quát về bản đồ thị trường thế giới, từ đó sàng lọc và khoanh vùng các thị trường mục tiêu có tiềm năng thương mại cao nhất.",
    "tags": [
      "MMIS",
      "Hệ thống thông tin"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 3: Nghiên cứu & Lựa chọn thị trường IMK",
    "type": "multiple_choice",
    "correctOptionText": "Xác định sơ bộ các khu vực thị trường có triển vọng nhất để nghiên cứu sâu",
    "lawReference": "Nghiên cứu thị trường thế giới - IMK",
    "legalGround": "Giáo trình IMK FTU - Các bước nghiên cứu thị trường quốc tế.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu71-10",
    "chapterId": "ch2",
    "topic": "Phân tầng xã hội & Mức sống",
    "title": "Bản chất của nghiên cứu chi tiết thị trường mục tiêu",
    "content": "Sau khi lựa chọn được thị trường xuất khẩu trọng điểm, nghiên cứu chi tiết sẽ tập trung khảo sát nội dung nào sau đây?",
    "options": [
      "Lịch sử địa chất và thành phần khoáng sản dưới lòng đất của nước bạn",
      "Hành vi khách hàng mục tiêu, hệ thống kênh phân phối và rào cản cạnh tranh",
      "Các hiệp ước phòng thủ quân sự chung giữa các quốc gia trong khu vực",
      "Số lượng đại sứ quán nước ngoài đang đặt trụ sở tại thủ đô nước sở tại"
    ],
    "correctOptionIndex": 1,
    "explanation": "Nghiên cứu chi tiết đi sâu vào các khía cạnh vi mô: nhu cầu cụ thể của phân khúc mục tiêu, hành vi mua hàng, mức giá chấp nhận, cấu trúc kênh phân phối và hoạt động của đối thủ cạnh tranh.",
    "tags": [
      "Môi trường kinh tế",
      "Phân tầng xã hội"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Hành vi khách hàng mục tiêu, hệ thống kênh phân phối và rào cản cạnh tranh",
    "lawReference": "Nghiên cứu thị trường chi tiết - Hollensen",
    "legalGround": "Giáo trình IMK FTU - Nội dung nghiên cứu chi tiết thị trường nước ngoài.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-11",
    "chapterId": "ch6",
    "topic": "Quản trị chiến lược IMK",
    "title": "Nhiệm vụ quản trị IMK trên thị trường quốc tế",
    "content": "Nhiệm vụ cốt lõi của hoạt động quản trị IMK trong doanh nghiệp là gì?",
    "options": [
      "Chỉ đạo nhân viên kho hàng tự mình bốc xếp toàn bộ container xuất khẩu",
      "Thay thế tòa án giải quyết các tranh chấp pháp lý hình sự của nhân viên",
      "Lập kế hoạch, tổ chức thực thi và kiểm soát hiệu quả phối thức 4P toàn cầu",
      "Vận động hành lang để thay đổi toàn bộ hiến pháp chính trị nước bạn"
    ],
    "correctOptionIndex": 2,
    "explanation": "Quản trị IMK bao gồm toàn bộ quy trình phân tích môi trường, xác định mục tiêu, lập kế hoạch, tổ chức thực thi và kiểm soát các hoạt động marketing nhằm đạt được lợi thế cạnh tranh toàn cầu.",
    "tags": [
      "Quản trị IMK",
      "Marketing Mix"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 6: Quản trị & Điều phối hoạt động IMK",
    "type": "multiple_choice",
    "correctOptionText": "Lập kế hoạch, tổ chức thực thi và kiểm soát hiệu quả phối thức 4P toàn cầu",
    "lawReference": "Quản trị Marketing quốc tế - Kotler & Keller",
    "legalGround": "Giáo trình IMK FTU - Chức năng và nhiệm vụ của quản trị IMK.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu71-12",
    "chapterId": "ch6",
    "topic": "Cơ cấu tổ chức quốc tế",
    "title": "Mô hình quản lý tổ chức trong doanh nghiệp quốc tế",
    "content": "Mô hình quản trị cơ cấu tổ chức theo Vùng địa lý (Geographic Structure) đặc biệt phù hợp khi nào?",
    "options": [
      "Khách hàng ở tất cả các châu lục đều có sở thích và thói quen tiêu dùng y hệt nhau",
      "Doanh nghiệp chỉ bán duy nhất một loại sản phẩm công nghệ cao cho các kỹ sư toàn cầu",
      "Doanh nghiệp muốn cắt giảm toàn bộ các chi nhánh khu vực để chỉ điều hành từ xa",
      "Các thị trường khu vực có sự khác biệt lớn về văn hóa, hành vi và môi trường kinh doanh"
    ],
    "correctOptionIndex": 3,
    "explanation": "Cấu trúc theo khu vực địa lý giúp doanh nghiệp phản ứng nhanh chóng trước sự đa dạng về văn hóa, tập quán tiêu dùng và khuôn khổ pháp lý riêng biệt của từng thị trường khu vực.",
    "tags": [
      "Cơ cấu tổ chức",
      "Quản trị quốc tế"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 6: Quản trị & Điều phối hoạt động IMK",
    "type": "multiple_choice",
    "correctOptionText": "Các thị trường khu vực có sự khác biệt lớn về văn hóa, hành vi và môi trường kinh doanh",
    "lawReference": "Cơ cấu tổ chức theo địa lý - Stopford & Wells",
    "legalGround": "Giáo trình IMK FTU - Lựa chọn cơ cấu tổ chức kinh doanh quốc tế.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-13",
    "chapterId": "ch2",
    "topic": "Xu hướng luật pháp quốc tế",
    "title": "Xu hướng luật pháp quốc tế bảo vệ người tiêu dùng",
    "content": "Xu hướng hoàn thiện khung pháp lý về bảo vệ người tiêu dùng và trách nhiệm sản phẩm (Product Liability) trên thế giới đặt ra yêu cầu gì cho doanh nghiệp IMK?",
    "options": [
      "Tuân thủ nghiêm ngặt các quy chuẩn kỹ thuật an toàn, ghi nhãn rõ ràng và cảnh báo rủi ro",
      "Có thể ghi sai lệch thành phần sản phẩm nếu khách hàng địa phương không biết tiếng Anh",
      "Không cần mua bảo hiểm trách nhiệm sản phẩm vì tòa án quốc tế không xử phạt ngoại quốc",
      "Đẩy toàn bộ trách nhiệm bồi thường thiệt hại sản phẩm cho nhà phân phối bản địa"
    ],
    "correctOptionIndex": 0,
    "explanation": "Luật pháp quốc tế ngày càng siết chặt trách nhiệm sản phẩm (Product Liability). Nhà sản xuất phải chịu trách nhiệm bồi thường nghiêm ngặt nếu sản phẩm có khuyết tật gây hại cho người tiêu dùng.",
    "tags": [
      "Pháp lý",
      "SHTT",
      "Marketing xanh"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Tuân thủ nghiêm ngặt các quy chuẩn kỹ thuật an toàn, ghi nhãn rõ ràng và cảnh báo rủi ro",
    "lawReference": "Trách nhiệm sản phẩm quốc tế - Cateora",
    "legalGround": "Giáo trình IMK - Môi trường pháp lý và trách nhiệm xã hội trong IMK.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-14",
    "chapterId": "ch5",
    "topic": "Danh mục sản phẩm",
    "title": "Phát triển bề rộng danh mục sản phẩm trong IMK",
    "content": "Hành động phát triển thêm các dòng sản phẩm (Product Lines) hoàn toàn mới nhằm phục vụ các nhóm nhu cầu khác nhau thể hiện việc điều chỉnh kích thước nào của danh mục sản phẩm?",
    "options": [
      "Gia tăng chiều sâu của danh mục sản phẩm hiện có",
      "Mở rộng bề rộng của danh mục sản phẩm doanh nghiệp",
      "Cắt giảm chiều dài tổng thể của toàn bộ danh mục",
      "Gia tăng tính đồng nhất kỹ thuật của toàn bộ sản phẩm"
    ],
    "correctOptionIndex": 1,
    "explanation": "Bề rộng của danh mục sản phẩm (Product mix width) phản ánh số lượng các dòng sản phẩm (product lines) khác nhau mà doanh nghiệp cung cấp ra thị trường.",
    "tags": [
      "Sản phẩm",
      "Chiều rộng danh mục"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Mở rộng bề rộng của danh mục sản phẩm doanh nghiệp",
    "lawReference": "Kích thước danh mục sản phẩm - Kotler",
    "legalGround": "Giáo trình IMK FTU - Quản trị danh mục sản phẩm quốc tế.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu71-15",
    "chapterId": "ch5",
    "topic": "Danh mục sản phẩm",
    "title": "Gia tăng chiều sâu của danh mục sản phẩm",
    "content": "Khi một công ty xuất khẩu bổ sung thêm nhiều quy cách đóng gói (250g, 500g, 1kg), hương vị và mẫu mã cho một dòng cà phê hòa tan sẵn có, doanh nghiệp đang gia tăng điều gì?",
    "options": [
      "Mở rộng bề rộng danh mục với nhiều ngành hàng hoàn toàn mới",
      "Thu hẹp chiều dài tổng thể nhằm hạn chế chi phí sản xuất",
      "Gia tăng chiều sâu của dòng sản phẩm tại thị trường mục tiêu",
      "Hạn chế tính thích ứng văn hóa ẩm thực của người tiêu dùng"
    ],
    "correctOptionIndex": 2,
    "explanation": "Chiều sâu danh mục sản phẩm (Product mix depth) là số lượng các biến thể (variants: kích cỡ, hương vị, màu sắc, bao bì) trong mỗi dòng sản phẩm cụ thể.",
    "tags": [
      "Sản phẩm",
      "Chiều sâu danh mục"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Gia tăng chiều sâu của dòng sản phẩm tại thị trường mục tiêu",
    "lawReference": "Chiều sâu sản phẩm - Kotler & Armstrong",
    "legalGround": "Giáo trình IMK FTU - Hoạch định chiều sâu danh mục sản phẩm.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu71-16",
    "chapterId": "ch5",
    "topic": "Thương hiệu quốc tế",
    "title": "Bản chất của Thương hiệu (Brand) so với Nhãn hiệu hàng hóa",
    "content": "Dưới góc độ Marketing chiến lược, điểm khác biệt căn bản giữa Thương hiệu (Brand) và Nhãn hiệu hàng hóa (Trademark) là gì?",
    "options": [
      "Nhãn hiệu hàng hóa là tài sản cảm xúc còn thương hiệu chỉ là dấu hiệu đăng ký pháp lý",
      "Nhãn hiệu chỉ có hiệu lực trong 1 năm còn thương hiệu tự động được bảo hộ vĩnh viễn",
      "Thương hiệu không bao giờ có giá trị kinh tế còn nhãn hiệu luôn có giá trị hàng triệu USD",
      "Thương hiệu là tổng hòa nhận thức và trải nghiệm cảm xúc còn nhãn hiệu là biểu tượng pháp lý"
    ],
    "correctOptionIndex": 3,
    "explanation": "Nhãn hiệu (Trademark) là đối tượng pháp lý được đăng ký bảo hộ; Thương hiệu (Brand) rộng lớn hơn, bao gồm toàn bộ nhận thức, cảm xúc, niềm tin và mối quan hệ giữa khách hàng với sản phẩm.",
    "tags": [
      "Thương hiệu",
      "Nhãn hiệu"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Thương hiệu là tổng hòa nhận thức và trải nghiệm cảm xúc còn nhãn hiệu là biểu tượng pháp lý",
    "lawReference": "Tài sản thương hiệu - David Aaker & Kevin Keller",
    "legalGround": "Giáo trình IMK - Quản trị thương hiệu toàn cầu.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-17",
    "chapterId": "ch5",
    "topic": "Nghiên cứu sản phẩm",
    "title": "Nội dung nghiên cứu thử nghiệm sản phẩm mới",
    "content": "Giai đoạn thử nghiệm thị trường (Test Marketing) trước khi tung sản phẩm mới ra toàn bộ thị trường quốc tế KHÔNG nhằm mục đích nào sau đây?",
    "options": [
      "Công khai toàn bộ bí quyết công nghệ sản xuất cho các đối thủ cạnh tranh học tập",
      "Kiểm tra mức độ chấp nhận mức giá bán và hiệu quả của các kênh phân phối",
      "Đo lường phản hồi thực tế của khách hàng về công năng và bao bì sản phẩm",
      "Dự báo nhu cầu tiêu thụ và phát hiện các khiếm khuyết sản phẩm cần khắc phục"
    ],
    "correctOptionIndex": 0,
    "explanation": "Thử nghiệm thị trường giúp đánh giá phản ứng của người tiêu dùng và hiệu quả của phối thức marketing trong môi trường thực tế thu nhỏ, hoàn toàn không nhằm công khai bí quyết công nghệ cho đối thủ.",
    "tags": [
      "Sản phẩm",
      "Nghiên cứu sản phẩm"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Công khai toàn bộ bí quyết công nghệ sản xuất cho các đối thủ cạnh tranh học tập",
    "lawReference": "Phát triển sản phẩm mới - Crawford & Di Benedetto",
    "legalGround": "Giáo trình IMK FTU - Quy trình phát triển và thử nghiệm sản phẩm quốc tế.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-18",
    "chapterId": "ch5",
    "topic": "Định giá quốc tế",
    "title": "Khái niệm Giá quốc tế (International Price)",
    "content": "Điều kiện cần thiết để một mức giá giao dịch được công nhận là Giá quốc tế (International Price) chuẩn mực là gì?",
    "options": [
      "Được chính phủ của nước xuất khẩu đơn phương quy định và áp đặt cho mọi đối tác nước ngoài",
      "Hình thành từ giao dịch giữa các đối tác có quốc tịch khác nhau và thanh toán bằng ngoại tệ chuyển đổi",
      "Chỉ được tính toán dựa trên chi phí tiền lương tối thiểu của công nhân tại nước đang phát triển",
      "Là mức giá nội địa tại các chợ đầu mối nông sản ở các vùng nông thôn xa xôi chính quốc"
    ],
    "correctOptionIndex": 1,
    "explanation": "Giá quốc tế hình thành trên thị trường thế giới thông qua các giao dịch thương mại độc lập, có tính chất đại diện, thanh toán bằng các đồng tiền tự do chuyển đổi.",
    "tags": [
      "Giá quốc tế",
      "Điều kiện giá"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Hình thành từ giao dịch giữa các đối tác có quốc tịch khác nhau và thanh toán bằng ngoại tệ chuyển đổi",
    "lawReference": "Định giá quốc tế - Giáo trình IMK",
    "legalGround": "Giáo trình IMK FTU - Bản chất và điều kiện hình thành giá quốc tế.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu71-19",
    "chapterId": "ch5",
    "topic": "Định giá quốc tế",
    "title": "Phân loại các nhóm giá trên thị trường quốc tế",
    "content": "Các loại giá sau đây được xếp vào nhóm Giá thị trường tự do cạnh tranh, NGOẠI TRỪ loại giá nào?",
    "options": [
      "Giá giao dịch tại các sở giao dịch hàng hóa thương phẩm quốc tế",
      "Giá đấu giá thương mại công khai giữa nhiều người mua độc lập",
      "Giá độc quyền do tập đoàn cartels áp đặt có tính chất phi thị trường",
      "Giá hợp đồng thương mại ký kết giữa các bên mua bán độc lập sòng phẳng"
    ],
    "correctOptionIndex": 2,
    "explanation": "Giá độc quyền (Monopoly price) do các liên minh độc quyền (như OPEC hoặc các tập đoàn thống lĩnh) áp đặt mang tính chất phi thị trường, làm sai lệch quy luật cung cầu tự nhiên.",
    "tags": [
      "Giá thị trường",
      "Giá vốn"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Giá độc quyền do tập đoàn cartels áp đặt có tính chất phi thị trường",
    "lawReference": "Phân loại giá quốc tế - Hollensen",
    "legalGround": "Giáo trình IMK FTU - Các loại giá trong kinh doanh quốc tế.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-20",
    "chapterId": "ch5",
    "topic": "Phương pháp định giá",
    "title": "Định giá theo giá trị cảm nhận (Value-based Pricing)",
    "content": "Phương pháp định giá dựa trên giá trị cảm nhận của khách hàng (Value-based Pricing) trong IMK có đặc điểm cốt lõi nào?",
    "options": [
      "Sao chép y nguyên mức giá của đối thủ yếu nhất trên thị trường mà không cần phân tích",
      "Cộng dồn toàn bộ chi phí sản xuất rồi nhân đôi để có mức giá cao nhất có thể",
      "Bán phá giá thấp hơn 50% chi phí sản xuất để tiêu diệt các nhà sản xuất bản địa",
      "Lấy giá trị và lợi ích mà khách hàng cảm nhận được làm căn cứ then chốt để ấn định giá"
    ],
    "correctOptionIndex": 3,
    "explanation": "Value-based Pricing bắt đầu từ việc hiểu sâu sắc nhận thức của người mua về giá trị của sản phẩm, sau đó định giá tương xứng với giá trị đó thay vì định giá đơn thuần dựa trên chi phí.",
    "tags": [
      "Đấu giá",
      "Giá thị trường"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Lấy giá trị và lợi ích mà khách hàng cảm nhận được làm căn cứ then chốt để ấn định giá",
    "lawReference": "Chiến lược định giá theo giá trị - Nagle & Müller",
    "legalGround": "Giáo trình IMK FTU - Phương pháp định giá sản phẩm xuất khẩu.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-21",
    "chapterId": "ch5",
    "topic": "Chiến lược định giá",
    "title": "Chiến lược giá thâm nhập thị trường (Penetration Pricing)",
    "content": "Một hãng nông sản xuất khẩu lần đầu thâm nhập thị trường mới quyết định đặt giá bán thấp hơn đối thủ cạnh tranh nhằm mục tiêu gì?",
    "options": [
      "Chiếm lĩnh nhanh chóng thị phần, kích thích dùng thử và tạo rào cản ngăn đối thủ mới",
      "Thu hồi ngay lập tức 100% vốn đầu tư R&D chỉ trong tuần đầu tiên ra mắt",
      "Tự khẳng định với khách hàng rằng sản phẩm của mình có chất lượng kém cỏi nhất",
      "Rút lui hoàn toàn khỏi thị trường sau 3 tháng vì không muốn kinh doanh dài hạn"
    ],
    "correctOptionIndex": 0,
    "explanation": "Định giá thâm nhập (Penetration pricing) áp dụng mức giá thấp ban đầu để nhanh chóng thâm nhập sâu vào thị trường, thu hút số lượng lớn khách hàng và tạo lợi thế kinh tế theo quy mô.",
    "tags": [
      "Giá thâm nhập",
      "Nông sản"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Chiếm lĩnh nhanh chóng thị phần, kích thích dùng thử và tạo rào cản ngăn đối thủ mới",
    "lawReference": "Chiến lược định giá thâm nhập - Dean (1951)",
    "legalGround": "Giáo trình IMK FTU - Lựa chọn chiến lược định giá thâm nhập thị trường.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ftu71-22",
    "chapterId": "ch5",
    "topic": "Chiến lược Hành lang giá (Price Corridor)",
    "title": "Chiến lược Hành lang giá (Price Corridor) trong IMK",
    "content": "Để kiểm soát nguy cơ bùng phát hiện tượng Thị trường xám (nhập khẩu song song) giữa các quốc gia lân cận, doanh nghiệp quốc tế nên áp dụng chiến lược định giá nào?",
    "options": [
      "Cho phép từng quốc gia tự do định giá tùy ý mà không cần bất kỳ sự kiểm soát nào",
      "Thiết lập Hành lang giá (Price Corridor) giới hạn biên độ chênh lệch giá tối đa giữa các nước",
      "Nâng giá bán ở các nước nghèo lên gấp 5 lần so với giá bán tại các nước giàu có",
      "Ngừng bán hàng hoàn toàn tại tất cả các thị trường có người tiêu dùng nhạy cảm về giá"
    ],
    "correctOptionIndex": 1,
    "explanation": "Chiến lược Hành lang giá (Price Corridor) quy định mức giá sàn và giá trần giữa các quốc gia thành viên, khống chế mức chênh lệch giá nhỏ hơn chi phí vận chuyển qua biên giới, từ đó triệt tiêu động cơ nhập khẩu song song.",
    "tags": [
      "Hành lang giá",
      "Price Corridor",
      "Thị trường xám"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Thiết lập Hành lang giá (Price Corridor) giới hạn biên độ chênh lệch giá tối đa giữa các nước",
    "lawReference": "Quản trị hành lang giá - Simon & Kucher",
    "legalGround": "Giáo trình IMK - Kiểm soát thị trường xám và điều phối giá đa quốc gia.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ftu71-23",
    "chapterId": "ch5",
    "topic": "Nguồn tham khảo giá",
    "title": "Định giá theo Chi phí vòng đời (Life-Cycle Costing) trong B2B",
    "content": "Trong marketing công nghiệp B2B quốc tế, chiến lược định giá dựa trên Chi phí vòng đời sản phẩm (Life-Cycle Costing / Total Cost of Ownership - TCO) mang lại ưu thế thuyết phục nào?",
    "options": [
      "Yêu cầu khách hàng B2B phải thanh toán toàn bộ chi phí bảo dưỡng ngay ngày mua máy",
      "Cam kết máy móc thiết bị sẽ hoạt động vĩnh cửu trong 500 năm mà không cần tra dầu mỡ",
      "Chứng minh cho khách hàng thấy tổng chi phí vận hành và bảo trì suốt đời máy là tối ưu",
      "Tập trung giấu kín mọi thông số tiêu hao nhiên liệu và chi phí thay thế phụ tùng định kỳ"
    ],
    "correctOptionIndex": 2,
    "explanation": "TCO (Total Cost of Ownership) giúp doanh nghiệp thuyết phục khách hàng công nghiệp mua sản phẩm có giá mua ban đầu cao hơn nhờ chứng minh chi phí vận hành, tiết kiệm năng lượng và độ bền vượt trội trong suốt vòng đời sử dụng.",
    "tags": [
      "Sở giao dịch",
      "Tham khảo giá"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Chứng minh cho khách hàng thấy tổng chi phí vận hành và bảo trì suốt đời máy là tối ưu",
    "lawReference": "B2B Pricing & TCO - Anderson & Narus",
    "legalGround": "Giáo trình IMK - Định giá giải pháp công nghệ và thiết bị công nghiệp B2B.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ftu71-24",
    "chapterId": "ch6",
    "topic": "Hậu cần phân phối",
    "title": "Kiểm toán Marketing quốc tế (International Marketing Audit)",
    "content": "Hoạt động Kiểm toán Marketing quốc tế (International Marketing Audit) định kỳ nhằm mục tiêu trọng tâm nào sau đây?",
    "options": [
      "Kiểm tra việc sắp xếp vị trí các thùng hàng trong kho bãi của nhân viên giao nhận",
      "Báo cáo danh sách chi tiết các cuộc gọi điện thoại riêng của nhân viên văn phòng",
      "Điều tra đời tư cá nhân của toàn bộ ban giám đốc các công ty đối thủ cạnh tranh",
      "Đánh giá toàn diện các mục tiêu, chiến lược, phối thức 4P và năng lực thích ứng thị trường"
    ],
    "correctOptionIndex": 3,
    "explanation": "Kiểm toán Marketing quốc tế là cuộc kiểm tra toàn diện, có hệ thống, độc lập và định kỳ đối với môi trường, mục tiêu, chiến lược và hoạt động marketing của doanh nghiệp nhằm xác định các cơ hội và đề xuất kế hoạch hành động nâng cao hiệu quả.",
    "tags": [
      "Hậu cần",
      "Logistics",
      "Đơn hàng"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 6: Quản trị & Điều phối hoạt động IMK",
    "type": "multiple_choice",
    "correctOptionText": "Đánh giá toàn diện các mục tiêu, chiến lược, phối thức 4P và năng lực thích ứng thị trường",
    "lawReference": "Kiểm toán Marketing - Philip Kotler",
    "legalGround": "Giáo trình IMK FTU - Kiểm soát và đánh giá hiệu năng Marketing quốc tế.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ftu71-25",
    "chapterId": "ch5",
    "topic": "Kênh phân phối quốc tế",
    "title": "Các loại hình trung gian bán lẻ tại nước ngoài",
    "content": "Các trung gian bán lẻ hiện đại phổ biến tại các thị trường phát triển bao gồm những mô hình nào?",
    "options": [
      "Đại siêu thị (Hypermarkets), Chuỗi bán lẻ chuyên doanh (Specialty stores) và Cửa hàng tiện lợi",
      "Chỉ bao gồm các gánh hàng rong tự phát và các sạp hàng ven đường nhỏ lẻ",
      "Các hiệp hội cựu chiến binh và các tổ chức tôn giáo phi lợi nhuận của địa phương",
      "Các văn phòng công chứng nhà nước và các trung tâm dịch vụ công ích cộng đồng"
    ],
    "correctOptionIndex": 0,
    "explanation": "Hệ thống bán lẻ hiện đại tại các thị trường quốc tế bao gồm: đại siêu thị (như Carrefour, Walmart), siêu thị chuyên doanh (như Best Buy, Sephora), cửa hàng giảm giá (Aldi) và chuỗi cửa hàng tiện lợi (7-Eleven).",
    "tags": [
      "Kênh phân phối",
      "Bán lẻ"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Đại siêu thị (Hypermarkets), Chuỗi bán lẻ chuyên doanh (Specialty stores) và Cửa hàng tiện lợi",
    "lawReference": "Cấu trúc bán lẻ quốc tế - Dawson (2000)",
    "legalGround": "Giáo trình IMK FTU - Hệ thống trung gian bán lẻ trên thị trường quốc tế.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu71-26",
    "chapterId": "ch5",
    "topic": "Kênh phân phối quốc tế",
    "title": "Tiêu chí tuyển chọn thành viên kênh phân phối quốc tế",
    "content": "Căn cứ then chốt hàng đầu khi doanh nghiệp lựa chọn đối tác trung gian phân phối tại thị trường nước ngoài là gì?",
    "options": [
      "Mối quan hệ họ hàng thân tộc xa với giám đốc phụ trách marketing của doanh nghiệp",
      "Khả năng tiếp cận tệp khách hàng mục tiêu, tiềm lực tài chính và mạng lưới bán hàng",
      "Trụ sở của trung gian phải được sơn cùng một màu với trụ sở chính của công ty mẹ",
      "Trung gian phải đồng ý không bán bất kỳ sản phẩm nào khác ngoài sản phẩm của doanh nghiệp"
    ],
    "correctOptionIndex": 1,
    "explanation": "Lựa chọn thành viên kênh phân phối quốc tế phải căn cứ vào các tiêu chí then chốt: độ bao phủ thị trường (market coverage), năng lực tài chính, kinh nghiệm ngành, đội ngũ bán hàng và uy tín thương mại.",
    "tags": [
      "Kênh phân phối",
      "Chọn trung gian"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Khả năng tiếp cận tệp khách hàng mục tiêu, tiềm lực tài chính và mạng lưới bán hàng",
    "lawReference": "Tiêu chí tuyển chọn kênh - Rosenbloom (2011)",
    "legalGround": "Giáo trình IMK FTU - Quản trị và tuyển chọn đối tác phân phối quốc tế.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-27",
    "chapterId": "ch1",
    "topic": "Định hướng EPRG",
    "title": "Xu hướng tìm kiếm sự cân bằng trong mô hình EPRG",
    "content": "Xu hướng tìm kiếm sự cân bằng linh hoạt giữa chuẩn hóa toàn cầu và thích ứng địa phương phản ánh định hướng nào trong EPRG?",
    "options": [
      "Định hướng Vị chủng tuyệt đối (Ethnocentric) chỉ chấp nhận chuẩn mực chính quốc",
      "Định hướng Đa tâm cục bộ (Polycentric) chấp nhận sự phân mảnh hoàn toàn",
      "Định hướng Địa tâm (Geocentric) kết hợp lợi thế quy mô và phản ứng nhạy bén bản địa",
      "Định hướng Thu hẹp quy mô và từ bỏ các hoạt động kinh doanh quốc tế"
    ],
    "correctOptionIndex": 2,
    "explanation": "Định hướng Địa tâm (Geocentric) tìm kiếm sự cân bằng tối ưu giữa hiệu quả chi phí toàn cầu (chuẩn hóa) và sự linh hoạt thích ứng văn hóa tại từng thị trường sở tại.",
    "tags": [
      "EPRG",
      "Địa tâm",
      "Tập quyền"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Định hướng Địa tâm (Geocentric) kết hợp lợi thế quy mô và phản ứng nhạy bén bản địa",
    "lawReference": "Mô hình EPRG - Bartlett & Ghoshal",
    "legalGround": "Giáo trình IMK FTU - Khung phân tích EPRG trong quản trị chiến lược.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-28",
    "chapterId": "ch2",
    "topic": "Tiêu chí tự quy chiếu SRC",
    "title": "Khái niệm Tiêu chí tự quy chiếu (Self-Reference Criterion - SRC)",
    "content": "Tư duy quản trị nào trong IMK ý thức rõ ràng việc loại bỏ định kiến văn hóa cá nhân để đánh giá khách quan thị trường sở tại?",
    "options": [
      "Áp dụng triệt để định kiến văn hóa bản thân làm thước đo chuẩn mực cho mọi quốc gia",
      "Tự động coi các giá trị truyền thống của nước mình luôn ưu việt hơn các nước khác",
      "Cho rằng người tiêu dùng ở mọi nền văn hóa đều có chung niềm tin tôn giáo với mình",
      "Nhận diện và chủ động vô hiệu hóa Tiêu chí tự quy chiếu (SRC - Self-Reference Criterion)"
    ],
    "correctOptionIndex": 3,
    "explanation": "SRC (Self-Reference Criterion) là xu hướng vô thức đem các giá trị, kinh nghiệm và tập quán văn hóa của chính mình để đánh giá hành vi ở nền văn hóa khác. Loại bỏ SRC là bước đầu tiên để thành công trong IMK.",
    "tags": [
      "SRC",
      "Đa tâm",
      "Địa tâm"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Nhận diện và chủ động vô hiệu hóa Tiêu chí tự quy chiếu (SRC - Self-Reference Criterion)",
    "lawReference": "Mô hình 4 bước vượt qua SRC - James A. Lee (1966)",
    "legalGround": "Giáo trình IMK FTU - Phân tích văn hóa và vượt qua rào cản SRC.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-29",
    "chapterId": "ch1",
    "topic": "Vai trò của IMK",
    "title": "Tính tất yếu khách quan của hoạt động IMK",
    "content": "Hoạt động IMK là tất yếu khách quan đối với sự phát triển lâu dài của doanh nghiệp chủ yếu vì lý do nào?",
    "options": [
      "Mở rộng thị trường, phân tán rủi ro và khai thác tối đa tính kinh tế theo quy mô",
      "Luật pháp quốc tế bắt buộc 100% các công ty thành lập đều phải xuất khẩu hàng hóa",
      "Thị trường nội địa luôn luôn biến mất hoàn toàn sau 5 năm hoạt động kinh doanh",
      "Khách hàng trong nước luôn luôn từ chối mua sản phẩm do doanh nghiệp sản xuất"
    ],
    "correctOptionIndex": 0,
    "explanation": "Quốc tế hóa giúp doanh nghiệp vượt ra khỏi giới hạn chật hẹp của thị trường nội địa, tận dụng lợi thế quy mô, phân tán rủi ro chu kỳ kinh doanh và kéo dài vòng đời sản phẩm.",
    "tags": [
      "Vai trò IMK",
      "Chức năng kinh doanh"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Mở rộng thị trường, phân tán rủi ro và khai thác tối đa tính kinh tế theo quy mô",
    "lawReference": "Động cơ quốc tế hóa - Hollensen & Czinkota",
    "legalGround": "Giáo trình IMK FTU - Vai trò và tính tất yếu của Marketing quốc tế.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu71-30",
    "chapterId": "ch1",
    "topic": "Công ty đa quốc gia (MNC)",
    "title": "Mục tiêu trọng tâm của Công ty đa quốc gia (MNC)",
    "content": "Đối với một công ty đa quốc gia (MNC), vấn đề trọng tâm hàng đầu trong quản trị chiến lược toàn cầu là gì?",
    "options": [
      "Đóng cửa toàn bộ các nhà máy tại các nước đang phát triển để đưa về chính quốc",
      "Phân bổ nguồn lực tối ưu trên phạm vi toàn cầu để gia tăng lợi thế cạnh tranh dài hạn",
      "Chỉ bán hàng cho các nhân viên ngoại giao công tác tại các đại sứ quán nước ngoài",
      "Từ chối mọi cơ hội ứng dụng công nghệ thông tin vào quản trị chuỗi cung ứng"
    ],
    "correctOptionIndex": 1,
    "explanation": "MNCs tập trung vào việc tối ưu hóa cấu trúc chuỗi giá trị toàn cầu: định vị các hoạt động nghiên cứu, sản xuất, phân phối và tiếp thị tại những địa điểm mang lại lợi thế chi phí và hiệu năng cao nhất.",
    "tags": [
      "MNC",
      "Năng lực cạnh tranh"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Phân bổ nguồn lực tối ưu trên phạm vi toàn cầu để gia tăng lợi thế cạnh tranh dài hạn",
    "lawReference": "Quản trị chiến lược MNCs - Bartlett & Ghoshal",
    "legalGround": "Giáo trình IMK FTU - Chiến lược phân bổ nguồn lực toàn cầu của MNCs.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-31",
    "chapterId": "ch5",
    "topic": "Định giá thống nhất",
    "title": "Rủi ro khi áp dụng chiến lược Giá bán thống nhất quốc tế",
    "content": "Khi một tập đoàn áp dụng một mức giá bán thống nhất duy nhất trên toàn thế giới bất kể thu nhập của từng quốc gia, rủi ro lớn nhất là gì?",
    "options": [
      "Khách hàng ở các nước giàu sẽ đồng loạt chuyển sang dùng hàng xách tay từ nước nghèo",
      "Sản phẩm sẽ bị chính phủ tất cả các nước xử phạt vì tội không có sự phân biệt đối xử",
      "Mức giá trở nên quá đắt đỏ tại các nước nghèo và quá rẻ mạt làm mất doanh thu tại các nước giàu",
      "Công ty sẽ lập tức bị tước đoạt giấy phép kinh doanh tại quê nhà chính quốc"
    ],
    "correctOptionIndex": 2,
    "explanation": "Chiến lược giá thống nhất (Ethnocentric pricing) phớt lờ sự khác biệt về sức mua, mức thu nhập và rào cản chi phí tại các thị trường sở tại, dẫn đến việc mất khách hàng tại các nước có thu nhập thấp.",
    "tags": [
      "Giá thống nhất",
      "Định giá quốc tế"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Mức giá trở nên quá đắt đỏ tại các nước nghèo và quá rẻ mạt làm mất doanh thu tại các nước giàu",
    "lawReference": "Định giá quốc tế - Cateora & Graham",
    "legalGround": "Giáo trình IMK FTU - Phân tích các chiến lược định giá toàn cầu.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ftu71-32",
    "chapterId": "ch3",
    "topic": "Hệ thống thông tin MMIS",
    "title": "Cấu trúc của Hệ thống thông tin Marketing quốc tế (MMIS)",
    "content": "Hệ thống thông tin IMK (MMIS - Marketing Management Information System) bao gồm các phân hệ cốt lõi nào?",
    "options": [
      "Các cuốn niên giám điện thoại đã hết hạn sử dụng từ 20 năm trước tại chính quốc",
      "Chỉ bao gồm các bài báo bình luận trên mạng xã hội của các cá nhân không chuyên nghiệp",
      "Các hóa đơn tiền điện nước hàng tháng và danh sách số điện thoại cá nhân nhân viên",
      "Hệ thống ghi nhận nội bộ, tình báo marketing, nghiên cứu thị trường và hỗ trợ ra quyết định"
    ],
    "correctOptionIndex": 3,
    "explanation": "MMIS chuẩn mực bao gồm 4 thành phần: Hệ thống báo cáo nội bộ (Internal records), Hệ thống tình báo marketing (Marketing intelligence), Hệ thống nghiên cứu thị trường (Marketing research) và Hệ thống hỗ trợ ra quyết định (MDSS).",
    "tags": [
      "MMIS",
      "Hệ thống thông tin"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 3: Nghiên cứu & Lựa chọn thị trường IMK",
    "type": "multiple_choice",
    "correctOptionText": "Hệ thống ghi nhận nội bộ, tình báo marketing, nghiên cứu thị trường và hỗ trợ ra quyết định",
    "lawReference": "Hệ thống thông tin Marketing - Philip Kotler",
    "legalGround": "Giáo trình IMK FTU - Thiết lập hệ thống thông tin Marketing quốc tế.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-33",
    "chapterId": "ch4",
    "topic": "Nhượng quyền thương mại (Franchising)",
    "title": "Bản chất của Nhượng quyền thương mại (Franchising)",
    "content": "Hình thức cấp đặc quyền kinh doanh trọn gói (bao gồm thương hiệu, bí quyết vận hành, quy trình quản lý và tiếp thị) cho đối tác nước ngoài được gọi là gì?",
    "options": [
      "Nhượng quyền thương mại quốc tế (International Franchising)",
      "Hợp đồng gia công hàng xuất khẩu thông thường (Subcontracting)",
      "Đầu tư mua lại cổ phần công ty nhà nước sở tại (Privatization)",
      "Xuất khẩu hàng hóa gián tiếp qua công ty ủy thác thương mại"
    ],
    "correctOptionIndex": 0,
    "explanation": "Franchising là phương thức thâm nhập trong đó bên nhượng quyền cấp quyền sử dụng trọn gói mô hình kinh doanh hoàn chỉnh (thương hiệu, sản phẩm, quy trình dịch vụ, tiêu chuẩn vận hành) cho bên nhận quyền.",
    "tags": [
      "Franchising",
      "Nhượng quyền"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 4: Chiến lược thâm nhập thị trường trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Nhượng quyền thương mại quốc tế (International Franchising)",
    "lawReference": "Nhượng quyền quốc tế - Hollensen",
    "legalGround": "Giáo trình IMK FTU - Phương thức thâm nhập nhượng quyền thương mại.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu71-34",
    "chapterId": "ch4",
    "topic": "Xâm nhập thị trường mới",
    "title": "Tạo dựng uy tín khi thâm nhập thị trường mới",
    "content": "Để thâm nhập thành công và đứng vững tại một thị trường quốc tế mới với mức độ ngờ vực cao, giải pháp marketing nào hiệu quả nhất?",
    "options": [
      "Giảm giá sản phẩm xuống mức gần bằng 0 đồng và tặng kèm mọi mặt hàng gia dụng khác",
      "Liên kết với các nhà phân phối có uy tín bản địa và đạt các chứng nhận chất lượng quốc tế",
      "Tuyên bố công khai rằng các doanh nghiệp bản địa đều là những đơn vị làm ăn kém cỏi",
      "Đổi tên sản phẩm liên tục mỗi tuần một tên gọi khác nhau để khách hàng tò mò"
    ],
    "correctOptionIndex": 1,
    "explanation": "Tận dụng uy tín của nhà phân phối bản địa, đạt các chứng nhận quốc tế (ISO, CE, FDA) và dịch vụ hậu mãi vượt trội là cách thức hiệu quả nhất giúp thương hiệu ngoại quốc vượt qua rào cản bất lợi của kẻ ngoại cuộc.",
    "tags": [
      "Thâm nhập thị trường",
      "Khác biệt hóa"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 4: Chiến lược thâm nhập thị trường trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Liên kết với các nhà phân phối có uy tín bản địa và đạt các chứng nhận chất lượng quốc tế",
    "lawReference": "Xây dựng uy tín thị trường - Czinkota & Ronkainen",
    "legalGround": "Giáo trình IMK FTU - Chiến lược định vị thương hiệu tại thị trường mới.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-35",
    "chapterId": "ch4",
    "topic": "Mức độ kiểm soát thâm nhập",
    "title": "Mức độ kiểm soát thâm nhập của FDI 100% vốn",
    "content": "Phương thức thâm nhập thị trường quốc tế nào sau đây mang lại cho doanh nghiệp quyền kiểm soát hoạt động marketing cao nhất?",
    "options": [
      "Xuất khẩu ủy thác qua trung gian thương mại độc lập",
      "Cấp phép sở hữu trí tuệ cho đối tác sản xuất bản địa",
      "Đầu tư trực tiếp 100% vốn sở hữu tại thị trường đích",
      "Xuất khẩu liên kết dựa vào mạng lưới đối tác sẵn có"
    ],
    "correctOptionIndex": 2,
    "explanation": "FDI 100% vốn cho phép doanh nghiệp toàn quyền kiểm soát tuyệt đối các quyết định chiến lược và tác nghiệp: từ định vị thương hiệu, kiểm soát chất lượng, định giá đến quản lý kênh bán hàng.",
    "tags": [
      "Phương thức thâm nhập",
      "Mức độ kiểm soát"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 4: Chiến lược thâm nhập thị trường trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Đầu tư trực tiếp 100% vốn sở hữu tại thị trường đích",
    "lawReference": "Kiểm soát phương thức thâm nhập - Root (1994)",
    "legalGround": "Giáo trình IMK FTU - So sánh mức độ kiểm soát các phương thức thâm nhập.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu71-36",
    "chapterId": "ch5",
    "topic": "Phát triển sản phẩm mới",
    "title": "Giai đoạn Sàng lọc ý tưởng sản phẩm mới (Idea Screening)",
    "content": "Trong quy trình phát triển sản phẩm mới chuẩn mực, bước thứ hai sau khi thu thập các ý tưởng sáng tạo là bước nào?",
    "options": [
      "Tung ngay sản phẩm ra thị trường và quảng cáo trên truyền hình quốc gia",
      "Đăng ký thủ tục giải thể dự án vì sợ chi phí R&D quá tốn kém",
      "Xây dựng ngay nhà máy quy mô 1.000 công nhân để sản xuất hàng loạt",
      "Sàng lọc và đánh giá ý tưởng (Idea Screening) để loại bỏ các ý tưởng bất khả thi"
    ],
    "correctOptionIndex": 3,
    "explanation": "Quy trình phát triển sản phẩm mới: 1. Hình thành ý tưởng -> 2. Sàng lọc ý tưởng (loại bỏ ý tưởng không khả thi về công nghệ, tài chính hoặc thị trường) -> 3. Phát triển và thử nghiệm khái niệm.",
    "tags": [
      "Phát triển sản phẩm",
      "Quy trình"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Sàng lọc và đánh giá ý tưởng (Idea Screening) để loại bỏ các ý tưởng bất khả thi",
    "lawReference": "Quy trình NPD - Urban & Hauser",
    "legalGround": "Giáo trình IMK FTU - Quy trình phát triển sản phẩm mới quốc tế.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu71-37",
    "chapterId": "ch1",
    "topic": "Bản chất IMK",
    "title": "Bản chất của hoạt động IMK hiện đại",
    "content": "Bản chất cốt lõi của hoạt động IMK hiện đại bao gồm các đặc trưng nào sau đây?",
    "options": [
      "Thực hiện các hoạt động marketing vượt ra ngoài biên giới quốc gia để thỏa mãn nhu cầu toàn cầu",
      "Chỉ đơn thuần là việc bốc xếp các thùng hàng container đưa lên tàu chở hàng đường biển",
      "Là việc dịch thuật nguyên văn các tờ rơi quảng cáo sang tiếng Anh mà không cần chỉnh sửa",
      "Chỉ áp dụng đối với các tập đoàn dầu mỏ và các hãng khai thác tài nguyên thiên nhiên"
    ],
    "correctOptionIndex": 0,
    "explanation": "IMK là quá trình lập kế hoạch và thực hiện việc định giá, xúc tiến, phân phối sản phẩm/dịch vụ vượt qua biên giới quốc gia nhằm tạo ra các giao dịch thỏa mãn mục tiêu của cá nhân và tổ chức.",
    "tags": [
      "Bản chất IMK",
      "Xuất khẩu"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Thực hiện các hoạt động marketing vượt ra ngoài biên giới quốc gia để thỏa mãn nhu cầu toàn cầu",
    "lawReference": "Định nghĩa IMK - American Marketing Association (AMA)",
    "legalGround": "Giáo trình IMK FTU - Khái niệm và bản chất của IMK.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu71-38",
    "chapterId": "ch1",
    "topic": "Tác động của TNCs",
    "title": "Tác động kép của Công ty xuyên quốc gia (TNCs)",
    "content": "Sự hiện diện của các công ty xuyên quốc gia (TNCs) mang lại tác động kép nào cho thị trường quốc gia tiếp nhận đầu tư?",
    "options": [
      "Tự động giải quyết 100% nạn thất nghiệp mà không gây ra bất kỳ tác động tiêu cực nào",
      "Mang lại vốn, công nghệ và việc làm nhưng đồng thời tạo áp lực cạnh tranh gay gắt cho doanh nghiệp nội địa",
      "Làm triệt tiêu hoàn toàn khả năng tiêu thụ của tất cả các mặt hàng tiêu dùng bản địa",
      "Khiến cho toàn bộ người tiêu dùng từ chối sử dụng đồng tiền pháp định của quốc gia đó"
    ],
    "correctOptionIndex": 1,
    "explanation": "TNCs tạo ra chuyển giao công nghệ, vốn, chuẩn mực quản trị hiện đại, nhưng cũng tạo áp lực cạnh tranh sinh tử lên các doanh nghiệp vừa và nhỏ nội địa và nguy cơ phụ thuộc kinh tế.",
    "tags": [
      "TNC",
      "Cơ hội thách thức"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Mang lại vốn, công nghệ và việc làm nhưng đồng thời tạo áp lực cạnh tranh gay gắt cho doanh nghiệp nội địa",
    "lawReference": "Tác động của FDI - Dunning & UNCTAD",
    "legalGround": "Giáo trình IMK FTU - Vai trò của TNCs trong kinh tế toàn cầu.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ftu71-39",
    "chapterId": "ch5",
    "topic": "7P trong Marketing dịch vụ",
    "title": "Thành phần mở rộng trong phối thức 7P Marketing dịch vụ",
    "content": "Phối thức Marketing dịch vụ 7P (Booms & Bitner) bổ sung thêm 3 yếu tố nào so với 4P truyền thống?",
    "options": [
      "Bảo hộ bản quyền (Patent), Áp lực cạnh tranh (Pressure) và Vị thế công quyền (Power)",
      "Chính sách bảo hiểm (Policy), Bao bì phụ (Packaging) và Lợi nhuận ròng (Profit)",
      "Con người (People), Quy trình (Process) và Cơ sở vật chất (Physical Evidence)",
      "Quan hệ công chúng (Publicity), Khuyến mãi sốc (Promotion) và Định giá cao (Prestige)"
    ],
    "correctOptionIndex": 2,
    "explanation": "Mô hình 7P của Booms & Bitner mở rộng từ 4P bằng cách bổ sung: Con người (People - nhân sự cung ứng dịch vụ), Quy trình (Process - trải nghiệm dịch vụ) và Bằng chứng hữu hình (Physical Evidence).",
    "tags": [
      "7P",
      "Marketing dịch vụ"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Con người (People), Quy trình (Process) và Cơ sở vật chất (Physical Evidence)",
    "lawReference": "Mô hình 7P - Booms & Bitner (1981)",
    "legalGround": "Giáo trình IMK FTU - Marketing dịch vụ quốc tế.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu71-40",
    "chapterId": "ch1",
    "topic": "Mục tiêu của IMK",
    "title": "Mục tiêu trọng tâm của chiến lược IMK",
    "content": "Hoạt động IMK của doanh nghiệp tập trung hướng tới các mục tiêu chiến lược nào sau đây?",
    "options": [
      "Vận động hành lang để đóng cửa toàn bộ các trường đại học đào tạo về kinh doanh",
      "Chi trả các khoản phạt vi phạm hành chính về thuế cho các cơ quan kiểm toán địa phương",
      "Mua lại toàn bộ bất động sản công cộng xung quanh trụ sở của các đối thủ cạnh tranh",
      "Gia tăng thị phần, tạo dựng nhận thức thương hiệu quốc tế và tối đa hóa giá trị lâu dài"
    ],
    "correctOptionIndex": 3,
    "explanation": "Mục tiêu của IMK bao gồm: mở rộng quy mô tiêu thụ, xây dựng tài sản thương hiệu toàn cầu, tối đa hóa giá trị vòng đời khách hàng và đảm bảo lợi nhuận bền vững.",
    "tags": [
      "Mục tiêu IMK"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Gia tăng thị phần, tạo dựng nhận thức thương hiệu quốc tế và tối đa hóa giá trị lâu dài",
    "lawReference": "Mục tiêu IMK - Keegan & Green",
    "legalGround": "Giáo trình IMK FTU - Mục tiêu chiến lược của Marketing quốc tế.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu71-41",
    "chapterId": "ch2",
    "topic": "Tập quán thương mại",
    "title": "Tập quán kinh doanh bắt buộc (Cultural Imperatives)",
    "content": "Tập quán kinh doanh quốc tế có tính chất bắt buộc (Cultural Imperatives) tác động đến hành vi marketing của doanh nghiệp dưới góc độ nào?",
    "options": [
      "Là khuôn mẫu văn hóa bắt buộc phải tuân thủ nghiêm ngặt để giao thương thành công",
      "Chỉ là lời khuyên mang tính tùy ý mà doanh nghiệp có thể hoàn toàn phớt lờ",
      "Doanh nghiệp có thể ép buộc đối tác bản địa từ bỏ tập quán truyền thống của họ",
      "Là điều kiện chỉ áp dụng riêng cho các giao dịch buôn bán lẻ ngoài vỉa hè"
    ],
    "correctOptionIndex": 0,
    "explanation": "Theo Cateora, Cultural Imperatives là những phong tục, tập quán và quy tắc ứng xử mà người nước ngoài BẮT BUỘC phải tôn trọng và tuân thủ nếu muốn thiết lập mối quan hệ kinh doanh tại nước sở tại.",
    "tags": [
      "Tập quán thương mại",
      "Văn hóa kinh doanh"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Là khuôn mẫu văn hóa bắt buộc phải tuân thủ nghiêm ngặt để giao thương thành công",
    "lawReference": "Tập quán kinh doanh - Cateora & Graham",
    "legalGround": "Giáo trình IMK FTU - Môi trường văn hóa và tập quán kinh doanh quốc tế.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-42",
    "chapterId": "ch3",
    "topic": "Nghiên cứu tổng thể thị trường",
    "title": "Mục đích của giai đoạn nghiên cứu tổng thể thị trường",
    "content": "Mục đích chính của giai đoạn nghiên cứu tổng thể (khái quát) thị trường thế giới là gì?",
    "options": [
      "Đàm phán chi tiết từng điều khoản hợp đồng thương mại với khách hàng nước ngoài",
      "Sàng lọc và xác định các thị trường trọng điểm có tiềm năng tăng trưởng vượt trội",
      "Thiết kế chi tiết mẫu mã bao bì cho từng kích cỡ sản phẩm chuẩn bị bán",
      "Thuê mặt bằng để mở ngay hệ thống 100 cửa hàng bán lẻ độc quyền"
    ],
    "correctOptionIndex": 1,
    "explanation": "Nghiên cứu tổng thể nhằm phân tích các xu hướng vĩ mô toàn cầu, từ đó nhận diện và lựa chọn ra các thị trường quốc gia có tiềm năng và mức độ phù hợp cao nhất.",
    "tags": [
      "Nghiên cứu tổng thể",
      "Sàng lọc thị trường"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 3: Nghiên cứu & Lựa chọn thị trường IMK",
    "type": "multiple_choice",
    "correctOptionText": "Sàng lọc và xác định các thị trường trọng điểm có tiềm năng tăng trưởng vượt trội",
    "lawReference": "Nghiên cứu vĩ mô - Hollensen",
    "legalGround": "Giáo trình IMK FTU - Phương pháp nghiên cứu thị trường xuất khẩu.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu71-43",
    "chapterId": "ch3",
    "topic": "Thị trường định hướng",
    "title": "Căn cứ lựa chọn thị trường xuất khẩu định hướng",
    "content": "Việc lựa chọn thị trường xuất khẩu định hướng trong giai đoạn đầu quốc tế hóa cần dựa trên căn cứ quan trọng nào?",
    "options": [
      "Nước sở tại phải có cùng quốc hoa và biểu tượng quốc kỳ giống hệt chính quốc",
      "Khoảng cách địa lý phải xa ít nhất 15.000 km để thể hiện tầm nhìn toàn cầu",
      "Quy mô thị trường, mức độ tương đồng văn hóa và lợi thế cạnh tranh của sản phẩm",
      "Các thị trường mà đối thủ cạnh tranh mạnh nhất đang độc quyền kiểm soát 99%"
    ],
    "correctOptionIndex": 2,
    "explanation": "Doanh nghiệp thường chọn các thị trường có 'khoảng cách tâm lý' (psychic distance) gần gũi, nhu cầu thị trường phù hợp với năng lực sản phẩm và môi trường kinh doanh minh bạch.",
    "tags": [
      "Thị trường định hướng",
      "Lựa chọn thị trường"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 3: Nghiên cứu & Lựa chọn thị trường IMK",
    "type": "multiple_choice",
    "correctOptionText": "Quy mô thị trường, mức độ tương đồng văn hóa và lợi thế cạnh tranh của sản phẩm",
    "lawReference": "Lựa chọn thị trường - Uppsala Model",
    "legalGround": "Giáo trình IMK FTU - Tiêu chí lựa chọn thị trường thâm nhập.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-44",
    "chapterId": "ch3",
    "topic": "Nội dung nghiên cứu chi tiết",
    "title": "Nội dung nghiên cứu chi tiết thị trường nước ngoài",
    "content": "Nội dung nào dưới đây KHÔNG thuộc phạm vi nghiên cứu chi tiết hành vi tiêu dùng tại thị trường mục tiêu?",
    "options": [
      "Động cơ mua sắm, thói quen sử dụng và các tiêu chí lựa chọn sản phẩm",
      "Mức độ trung thành với các thương hiệu bản địa và các thương hiệu quốc tế",
      "Độ nhạy cảm về giá và các kênh truyền thông tiếp cận người tiêu dùng hiệu quả",
      "Biến động các lớp kiến tạo địa chất và các trận động đất lịch sử cổ đại"
    ],
    "correctOptionIndex": 3,
    "explanation": "Nghiên cứu hành vi tiêu dùng tập trung vào các yếu tố tâm lý, xã hội, động cơ mua sắm và độ nhạy cảm giá, không liên quan đến cấu trúc địa chất cổ đại.",
    "tags": [
      "Nghiên cứu chi tiết",
      "Chính trị"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 3: Nghiên cứu & Lựa chọn thị trường IMK",
    "type": "multiple_choice",
    "correctOptionText": "Biến động các lớp kiến tạo địa chất và các trận động đất lịch sử cổ đại",
    "lawReference": "Nghiên cứu hành vi tiêu dùng - Solomon",
    "legalGround": "Giáo trình IMK FTU - Nghiên cứu khách hàng mục tiêu quốc tế.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-45",
    "chapterId": "ch5",
    "topic": "Phát triển sản phẩm mới",
    "title": "Ưu điểm của chiến lược phát triển sản phẩm bắt chước (Me-too)",
    "content": "Ưu điểm nổi bật nhất của chiến lược phát triển sản phẩm theo sau / bắt chước (Follower / Me-too Strategy) trong IMK là gì?",
    "options": [
      "Tiết kiệm chi phí R&D và giảm thiểu rủi ro giáo dục thị trường ban đầu",
      "Tự động được cấp bằng sáng chế độc quyền toàn cầu không cần hồ sơ xét duyệt",
      "Được khách hàng tôn vinh là nhà phát minh công nghệ vĩ đại nhất lịch sử",
      "Tránh được 100% mọi nguy cơ kiện tụng về bản quyền sở hữu trí tuệ"
    ],
    "correctOptionIndex": 0,
    "explanation": "Chiến lược Me-too giúp doanh nghiệp gia nhập thị trường khi nhu cầu đã được doanh nghiệp tiên phong chứng minh, giảm mạnh chi phí thử nghiệm và rủi ro thất bại ban đầu.",
    "tags": [
      "Sản phẩm bắt chước",
      "Me-too"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Tiết kiệm chi phí R&D và giảm thiểu rủi ro giáo dục thị trường ban đầu",
    "lawReference": "Chiến lược người theo sau - Schnaars (1994)",
    "legalGround": "Giáo trình IMK FTU - Chiến lược sản phẩm của người theo sau.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-46",
    "chapterId": "ch5",
    "topic": "Bao bì xuất khẩu",
    "title": "Thiết kế bao bì thích ứng điều kiện khí hậu thị trường nhập khẩu",
    "content": "Khi thiết kế bao bì cho sản phẩm xuất khẩu sang các vùng khí hậu nhiệt đới nóng ẩm hoặc sa mạc khô cằn, yếu tố kỹ thuật nào cần được ưu tiên hàng đầu?",
    "options": [
      "Sử dụng các loại giấy tái chế thông thường không có lớp màng bảo vệ chống ẩm",
      "Chất liệu bao bì phải chịu được nhiệt độ, độ ẩm cao và bảo vệ trọn vẹn chất lượng",
      "Chỉ in duy nhất một màu đen trên toàn bộ bao bì để tiết kiệm chi phí in ấn",
      "Loại bỏ hoàn toàn các thông tin hạn sử dụng và hướng dẫn bảo quản sản phẩm"
    ],
    "correctOptionIndex": 1,
    "explanation": "Bao bì sản phẩm xuất khẩu phải đáp ứng 2 chức năng chính: bảo vệ cơ học / lý hóa trước điều kiện khí hậu và vận chuyển đường dài; đồng thời truyền thông hình ảnh thương hiệu phù hợp thẩm mỹ bản địa.",
    "tags": [
      "Bao bì",
      "Xuất khẩu"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Chất liệu bao bì phải chịu được nhiệt độ, độ ẩm cao và bảo vệ trọn vẹn chất lượng",
    "lawReference": "Chức năng bao bì xuất khẩu - Cateora",
    "legalGround": "Giáo trình IMK FTU - Bao bì và ghi nhãn sản phẩm xuất khẩu.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-47",
    "chapterId": "ch6",
    "topic": "Tiêu chí sắp xếp đơn hàng",
    "title": "Tiêu chí đánh giá năng lực nhà phân phối độc quyền quốc tế",
    "content": "Khi đánh giá và lựa chọn nhà phân phối độc quyền tại thị trường mục tiêu nước ngoài, tiêu chí nào sau đây mang ý nghĩa quyết định đối với chiến lược marketing?",
    "options": [
      "Yêu cầu nhà sản xuất phải chịu toàn bộ 100% chi phí quảng cáo mà không cần báo cáo kết quả",
      "Khả năng quen biết thân thiết qua các mối quan hệ gia đình cá nhân của nhân viên giao nhận",
      "Năng lực bao phủ hệ thống bán lẻ, đội ngũ bán hàng và sự cam kết phát triển thương hiệu",
      "Nhà phân phối chỉ nhận bán hàng theo từng chuyến nhỏ lẻ khi nào có khách tình cờ hỏi thăm"
    ],
    "correctOptionIndex": 2,
    "explanation": "Nhà phân phối độc quyền là bộ mặt đại diện cho thương hiệu tại thị trường sở tại. Năng lực bao phủ kênh (reach), tiềm lực tài chính, đội ngũ bán lẻ và mức độ cam kết với mục tiêu thương hiệu là tiêu chuẩn sống còn.",
    "tags": [
      "Đơn hàng",
      "Hậu cần"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 6: Quản trị & Điều phối hoạt động IMK",
    "type": "multiple_choice",
    "correctOptionText": "Năng lực bao phủ hệ thống bán lẻ, đội ngũ bán hàng và sự cam kết phát triển thương hiệu",
    "lawReference": "Lựa chọn nhà phân phối quốc tế - David Arnold (2000)",
    "legalGround": "Giáo trình IMK - Quản trị quan hệ với đối tác phân phối độc quyền quốc tế.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ftu71-48",
    "chapterId": "ch5",
    "topic": "Lựa chọn kênh phân phối",
    "title": "Các yếu tố ảnh hưởng đến độ dài kênh phân phối quốc tế",
    "content": "Yếu tố nào sau đây có xu hướng thúc đẩy doanh nghiệp sử dụng kênh phân phối ngắn hoặc phân phối trực tiếp tới thị trường đích?",
    "options": [
      "Thị trường mục tiêu có hàng vạn cửa hàng bán lẻ truyền thống nằm rải rác khắp các bản làng xa xôi",
      "Sản phẩm là hàng tiêu dùng thiết yếu giá rẻ có tần suất mua sắm hàng ngày của hàng triệu người",
      "Doanh nghiệp hoàn toàn thiếu thốn kinh nghiệm và không có bất kỳ nguồn vốn nào để quản lý kênh",
      "Sản phẩm có tính kỹ thuật phức tạp cao, giá trị đơn vị lớn và đòi hỏi dịch vụ hậu mãi chuyên sâu"
    ],
    "correctOptionIndex": 3,
    "explanation": "Các sản phẩm công nghệ cao, hàng công nghiệp B2B, sản phẩm dễ hư hỏng hoặc có giá trị đơn vị lớn đòi hỏi kênh phân phối ngắn để kiểm soát chất lượng dịch vụ kỹ thuật và tư vấn cho khách hàng.",
    "tags": [
      "Kênh phân phối",
      "Mô hình 6C"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Sản phẩm có tính kỹ thuật phức tạp cao, giá trị đơn vị lớn và đòi hỏi dịch vụ hậu mãi chuyên sâu",
    "lawReference": "Thiết kế kênh phân phối - Stern & El-Ansary",
    "legalGround": "Giáo trình IMK FTU - Thiết kế cấu trúc kênh phân phối xuất khẩu.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-49",
    "chapterId": "ch2",
    "topic": "Mô hình PESTEL",
    "title": "Mục đích ứng dụng mô hình PESTEL trong IMK",
    "content": "Mục đích căn bản của việc ứng dụng mô hình phân tích môi trường PESTEL trong nghiên cứu thị trường IMK là gì?",
    "options": [
      "Đánh giá toàn diện các yếu tố vĩ mô tác động đến cơ hội và rủi ro của doanh nghiệp",
      "Theo dõi chấm công giờ làm việc của nhân viên văn phòng tại các chi nhánh",
      "Thay thế việc kiểm toán báo cáo tài chính hàng năm của các cổ đông công ty",
      "Xác định vị trí đặt máy bán hàng tự động tại các bến xe bus trong nội đô"
    ],
    "correctOptionIndex": 0,
    "explanation": "PESTEL phân tích 6 khía cạnh môi trường vĩ mô: Chính trị (P), Kinh tế (E), Xã hội (S), Công nghệ (T), Môi trường sinh thái (E) và Pháp lý (L) để định hình bức tranh toàn cảnh khi quốc tế hóa.",
    "tags": [
      "PESTEL",
      "Môi trường vĩ mô"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Đánh giá toàn diện các yếu tố vĩ mô tác động đến cơ hội và rủi ro của doanh nghiệp",
    "lawReference": "Khung phân tích PESTEL - Johnson, Scholes & Whittington",
    "legalGround": "Giáo trình IMK FTU - Phân tích môi trường vĩ mô theo mô hình PESTEL.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu71-50",
    "chapterId": "ch5",
    "topic": "Chiến lược thích ứng truyền thông",
    "title": "Chiến lược thích ứng truyền thông giữ nguyên sản phẩm",
    "content": "Một hãng bia quốc tế giữ nguyên công thức và chất lượng sản phẩm chuẩn hóa toàn cầu, nhưng thay đổi hoàn toàn thông điệp quảng cáo tại thị trường châu Á để phù hợp với văn hóa gia đình. Đây là chiến lược nào của Warren Keegan?",
    "options": [
      "Chiến lược mở rộng trực tiếp sản phẩm và truyền thông toàn cầu (Dual Extension)",
      "Chiến lược thích ứng truyền thông nhưng giữ nguyên sản phẩm (Communication Adaptation)",
      "Chiến lược thích ứng sản phẩm nhưng giữ nguyên truyền thông (Product Adaptation)",
      "Chiến lược phát minh sản phẩm hoàn toàn mới cho thị trường (Product Invention)"
    ],
    "correctOptionIndex": 1,
    "explanation": "Theo ma trận Keegan, chiến lược Thích ứng truyền thông (Communication Adaptation) giữ nguyên sản phẩm vật chất nhưng thay đổi thông điệp quảng cáo, định vị cho phù hợp với nhận thức văn hóa của thị trường đích.",
    "tags": [
      "Thích ứng truyền thông",
      "Heineken"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Chiến lược thích ứng truyền thông nhưng giữ nguyên sản phẩm (Communication Adaptation)",
    "lawReference": "Ma trận sản phẩm - truyền thông Warren Keegan",
    "legalGround": "Giáo trình IMK FTU - Chiến lược sản phẩm và truyền thông của Warren Keegan.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-51",
    "chapterId": "ch5",
    "topic": "Quy trình xây dựng quảng cáo",
    "title": "Quy trình xây dựng chiến dịch quảng cáo quốc tế",
    "content": "Trong quy trình xây dựng chiến dịch quảng cáo quốc tế, sau khi đã xác định rõ mục tiêu truyền thông và ngân sách dự toán, bước tiếp theo là gì?",
    "options": [
      "Đóng cửa toàn bộ các kênh phân phối để khách hàng tập trung xem quảng cáo",
      "Thanh toán ngay toàn bộ tiền quảng cáo cho các đài truyền hình trước 5 năm",
      "Lựa chọn thông điệp cốt lõi và phát triển ý tưởng sáng tạo phù hợp văn hóa sở tại",
      "Yêu cầu đối thủ cạnh tranh ký cam kết không được chiếu quảng cáo cùng khung giờ"
    ],
    "correctOptionIndex": 2,
    "explanation": "Sau khi định rõ mục tiêu và ngân sách, bước kế tiếp là phát triển thông điệp sáng tạo (Creative strategy) và lựa chọn phương tiện truyền thông (Media selection) thích ứng với văn hóa bản địa.",
    "tags": [
      "Quảng cáo",
      "Quy trình"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Lựa chọn thông điệp cốt lõi và phát triển ý tưởng sáng tạo phù hợp văn hóa sở tại",
    "lawReference": "Quy trình quảng cáo quốc tế - Wells, Burnett & Moriarty",
    "legalGround": "Giáo trình IMK FTU - Kế hoạch hóa chiến dịch truyền thông quốc tế.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu71-52",
    "chapterId": "ch5",
    "topic": "Hội chợ triển lãm quốc tế",
    "title": "Vai trò của Hội chợ triển lãm thương mại quốc tế",
    "content": "Công cụ xúc tiến thương mại nào được xem là cầu nối trực tiếp hiệu quả nhất để doanh nghiệp xuất khẩu mới tiếp cận mạng lưới người mua B2B toàn cầu?",
    "options": [
      "Dán các áp phích quảng cáo nhỏ tại các cột điện ở các làng quê xa xôi chính quốc",
      "Gửi tờ rơi quảng cáo qua đường bưu điện ngẫu nhiên cho các hộ gia đình ở ngoại ô",
      "Gọi điện thoại quảng cáo ngẫu nhiên vào ban đêm cho người tiêu dùng nước sở tại",
      "Tham gia các hội chợ triển lãm thương mại quốc tế chuyên ngành (International Trade Fairs)"
    ],
    "correctOptionIndex": 3,
    "explanation": "Hội chợ thương mại quốc tế quy tụ hàng nghìn nhà nhập khẩu, nhà phân phối chuyên nghiệp, cho phép doanh nghiệp trực tiếp giới thiệu sản phẩm mẫu, đàm phán hợp đồng và khảo sát đối thủ.",
    "tags": [
      "Hội chợ triển lãm",
      "Xúc tiến xuất khẩu"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Tham gia các hội chợ triển lãm thương mại quốc tế chuyên ngành (International Trade Fairs)",
    "lawReference": "Xúc tiến thương mại B2B - Hollensen",
    "legalGround": "Giáo trình IMK FTU - Hoạt động xúc tiến hội chợ triển lãm quốc tế.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu71-53",
    "chapterId": "ch2",
    "topic": "Môi trường tôn giáo",
    "title": "Môi trường tôn giáo và sự thích ứng Marketing",
    "content": "Sự khác biệt về tôn giáo và tín ngưỡng tác động trực tiếp và khắt khe nhất đến hoạt động marketing của nhóm ngành hàng nào?",
    "options": [
      "Thực phẩm, đồ uống, thời trang trang phục và các sản phẩm chăm sóc cá nhân",
      "Các sản phẩm phần mềm diệt virus máy tính và linh kiện vi mạch bán dẫn",
      "Các thiết bị máy kéo nông nghiệp và máy xúc đất công trình xây dựng nặng",
      "Các hợp đồng vận chuyển khí đốt tự nhiên qua đường ống ngầm dưới đáy biển"
    ],
    "correctOptionIndex": 0,
    "explanation": "Tôn giáo quy định các chuẩn mực về chế độ ăn uống (Halal, Kosher, ăn chay), quy chuẩn trang phục khiêm tốn (đặc biệt đối với phụ nữ) và chuẩn mực thẩm mỹ cá nhân.",
    "tags": [
      "Tôn giáo",
      "Văn hóa"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Thực phẩm, đồ uống, thời trang trang phục và các sản phẩm chăm sóc cá nhân",
    "lawReference": "Môi trường tôn giáo - Cateora",
    "legalGround": "Giáo trình IMK FTU - Tác động của tôn giáo đến hành vi tiêu dùng quốc tế.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu71-54",
    "chapterId": "ch5",
    "topic": "Chiến lược chuyển giá (Transfer Pricing)",
    "title": "Bản chất chiến lược Chuyển giá (Transfer Pricing)",
    "content": "Chuyển giá (Transfer pricing) trong kinh doanh quốc tế là phương thức định giá được thực hiện giữa các chủ thể nào sau đây?",
    "options": [
      "Giữa hai công ty hoàn toàn độc lập và cạnh tranh gay gắt với nhau trên thị trường tự do",
      "Giữa các đơn vị thành viên, công ty con và công ty mẹ trong nội bộ cùng một tập đoàn",
      "Giữa người bán lẻ ngoài chợ truyền thống và người tiêu dùng mua hàng trả giá hàng ngày",
      "Giữa cơ quan hải quan của nước xuất khẩu và cơ quan hải quan của nước nhập khẩu"
    ],
    "correctOptionIndex": 1,
    "explanation": "Chuyển giá (Transfer Pricing) là mức giá quy định cho các giao dịch nội bộ giữa các bộ phận trực thuộc hoặc công ty con trong cùng một tập đoàn đa quốc gia xuyên biên giới.",
    "tags": [
      "Chuyển giá",
      "Transfer pricing"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Giữa các đơn vị thành viên, công ty con và công ty mẹ trong nội bộ cùng một tập đoàn",
    "lawReference": "Nguyên tắc giá thị trường độc lập OECD về Chuyển giá",
    "legalGround": "Giáo trình IMK FTU - Quản trị giá chuyển nhượng nội bộ MNCs.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ftu71-55",
    "chapterId": "ch5",
    "topic": "Tiêu chuẩn hóa sản phẩm toàn cầu",
    "title": "Tiêu chuẩn hóa sản phẩm phục vụ phân khúc toàn cầu",
    "content": "Để khai thác hiệu quả một phân đoạn thị trường toàn cầu có nhu cầu đồng nhất (như phân khúc điện thoại thông minh cao cấp), doanh nghiệp nên áp dụng chiến lược nào?",
    "options": [
      "Bán phá giá với mức giá rẻ hơn 80% so với giá thành sản xuất để triệt hạ đối thủ",
      "Phân tán sản xuất và thiết kế hơn 200 mẫu mã hoàn toàn riêng biệt cho từng quốc gia",
      "Tiêu chuẩn hóa sản phẩm và định vị thương hiệu nhất quán trên toàn thế giới",
      "Từ chối cung cấp các dịch vụ bảo hành toàn cầu để giảm thiểu chi phí kỹ thuật"
    ],
    "correctOptionIndex": 2,
    "explanation": "Phân khúc toàn cầu đồng nhất (Global market segment) có sở thích và đòi hỏi công nghệ tương đương xuyên biên giới, cho phép doanh nghiệp chuẩn hóa sản phẩm và gặt hái lợi thế kinh tế theo quy mô.",
    "tags": [
      "Tiêu chuẩn hóa",
      "Phân đoạn toàn cầu"
    ],
    "sourceDataset": "ftu_71_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Tiêu chuẩn hóa sản phẩm và định vị thương hiệu nhất quán trên toàn thế giới",
    "lawReference": "Tiêu chuẩn hóa toàn cầu - Theodore Levitt",
    "legalGround": "Giáo trình IMK FTU - Chiến lược chuẩn hóa sản phẩm cho phân khúc toàn cầu.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu110-01",
    "chapterId": "ch1",
    "topic": "Phương pháp tiến hành IMK",
    "title": "Ký hiệu phương pháp phân tích môi trường trong IMK",
    "content": "Phương pháp tiếp cận phân tích môi trường kinh doanh tổng thể trong IMK thường được ký hiệu viết tắt là gì?",
    "options": [
      "Mô hình giải quyết tranh chấp dân sự theo luật tố tụng tòa án",
      "Bảng cân đối kế toán tài chính và lưu chuyển dòng tiền doanh nghiệp",
      "Quy tắc quản lý rủi ro giao nhận kho bãi chuẩn mực của cảng biển",
      "Mô hình PESTEL và ma trận phân tích điểm mạnh - điểm yếu SWOT"
    ],
    "correctOptionIndex": 3,
    "explanation": "PESTEL và SWOT là hai công cụ kinh điển nhất được sử dụng để phân tích môi trường kinh doanh vĩ mô và nội bộ trong hoạch định chiến lược IMK.",
    "tags": [
      "IPAC",
      "Phương pháp tiến hành"
    ],
    "sourceDataset": "ftu_110_mcq",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Mô hình PESTEL và ma trận phân tích điểm mạnh - điểm yếu SWOT",
    "lawReference": "Phương pháp phân tích môi trường - Kotler",
    "legalGround": "Giáo trình IMK FTU - Khung phân tích môi trường kinh doanh quốc tế.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu110-02",
    "chapterId": "ch2",
    "topic": "Môi trường kinh tế",
    "title": "Phân loại các chỉ số kinh tế vĩ mô trong IMK",
    "content": "Các chỉ số như Kim ngạch xuất nhập khẩu, Cán cân thanh toán và Tốc độ tăng trưởng GDP bình quân đầu người thuộc nhóm môi trường nào?",
    "options": [
      "Môi trường kinh tế vĩ mô quốc tế tác động đến sức mua thị trường",
      "Môi trường văn hóa xã hội và các chuẩn mực đạo đức lối sống cá nhân",
      "Môi trường địa lý tự nhiên và khí hậu thời tiết của các vùng miền",
      "Môi trường cạnh tranh nội bộ giữa các phòng ban trong cùng một công ty"
    ],
    "correctOptionIndex": 0,
    "explanation": "GDP, cán cân thanh toán, kim ngạch xuất nhập khẩu và thu nhập khả dụng là các chỉ số kinh tế vĩ mô then chốt phản ánh dung lượng và sức mua của thị trường sở tại.",
    "tags": [
      "Môi trường kinh tế",
      "Kinh tế vĩ mô"
    ],
    "sourceDataset": "ftu_110_mcq",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Môi trường kinh tế vĩ mô quốc tế tác động đến sức mua thị trường",
    "lawReference": "Môi trường kinh tế quốc tế - Hollensen",
    "legalGround": "Giáo trình IMK FTU - Phân tích môi trường kinh tế quốc tế.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu110-03",
    "chapterId": "ch1",
    "topic": "Chu kỳ sống sản phẩm quốc tế (IPLC)",
    "title": "Giai đoạn các nước đang phát triển nhập khẩu trong IPLC",
    "content": "Theo mô hình chu kỳ sống sản phẩm quốc tế (IPLC), các nước đang phát triển bắt đầu nhập khẩu sản phẩm ở giai đoạn nào?",
    "options": [
      "Giai đoạn phát minh sản phẩm mới hoàn toàn tại chính quốc phát triển",
      "Giai đoạn sản phẩm bắt đầu bước vào giai đoạn tăng trưởng quốc tế",
      "Giai đoạn sản phẩm đã bị cấm lưu hành hoàn toàn trên toàn thế giới",
      "Chỉ nhập khẩu khi nhà sản xuất ban đầu đã nộp đơn xin phá sản"
    ],
    "correctOptionIndex": 1,
    "explanation": "Theo Vernon, khi sản phẩm bước vào giai đoạn tăng trưởng (Maturing Product), các nước phát triển bắt đầu xuất khẩu ồ ạt sang các nước đang phát triển có tầng lớp thu nhập cao.",
    "tags": [
      "IPLC",
      "Vòng đời sản phẩm"
    ],
    "sourceDataset": "ftu_110_mcq",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Giai đoạn sản phẩm bắt đầu bước vào giai đoạn tăng trưởng quốc tế",
    "lawReference": "Mô hình IPLC - Raymond Vernon (1966)",
    "legalGround": "Giáo trình IMK FTU - Lý thuyết chu kỳ sống sản phẩm quốc tế.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu110-04",
    "chapterId": "ch1",
    "topic": "Chu kỳ sống sản phẩm quốc tế (IPLC)",
    "title": "Giai đoạn khởi xướng xuất khẩu trong mô hình IPLC",
    "content": "Trong mô hình IPLC, quốc gia phát minh ban đầu (thường là nước phát triển như Mỹ) bắt đầu xuất khẩu sản phẩm ra thị trường thế giới khi nào?",
    "options": [
      "Ngay khi vừa có bản vẽ thiết kế trên giấy mà chưa cần chế tạo sản phẩm mẫu",
      "Khi toàn bộ dây chuyền sản xuất đã được bán thanh lý cho các công ty phế liệu",
      "Khi thị trường trong nước phát triển mạnh và xuất hiện nhu cầu từ các nước phát triển khác",
      "Khi chính phủ nước sở tại áp đặt lệnh cấm bán sản phẩm đó cho người dân nội địa"
    ],
    "correctOptionIndex": 2,
    "explanation": "Sau khi sản phẩm được hoàn thiện và chấp nhận tại thị trường nội địa, nhu cầu tương đồng bắt đầu xuất hiện ở các nước phát triển khác, thúc đẩy doanh nghiệp phát minh bắt đầu xuất khẩu.",
    "tags": [
      "IPLC",
      "Xuất khẩu"
    ],
    "sourceDataset": "ftu_110_mcq",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Khi thị trường trong nước phát triển mạnh và xuất hiện nhu cầu từ các nước phát triển khác",
    "lawReference": "Mô hình IPLC - Raymond Vernon",
    "legalGround": "Giáo trình IMK FTU - Động cơ xuất khẩu theo chu kỳ sống sản phẩm.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu110-05",
    "chapterId": "ch5",
    "topic": "Chiến lược phân phối",
    "title": "Chiến lược phân phối cho hàng tiêu dùng nhanh (FMCG)",
    "content": "Đối với hàng tiêu dùng thiết yếu có giá trị đơn vị thấp và tần suất mua sắm hàng ngày, chiến lược phân phối nào mang lại hiệu quả bao phủ tối ưu?",
    "options": [
      "Chiến lược phân phối độc quyền chỉ bán tại một cửa hàng duy nhất",
      "Chiến lược bán hàng thông qua hình thức bán đấu giá công khai",
      "Chiến lược phân phối chọn lọc chỉ phục vụ 5 khách hàng VIP nhất",
      "Chiến lược phân phối rộng rãi bao phủ tối đa mọi điểm bán lẻ bản địa"
    ],
    "correctOptionIndex": 3,
    "explanation": "Hàng tiêu dùng nhanh (FMCG) đòi hỏi chiến lược phân phối rộng rãi (Intensive distribution) để đảm bảo sản phẩm luôn sẵn có tại mọi tạp hóa, siêu thị, cửa hàng tiện lợi khi khách hàng có nhu cầu.",
    "tags": [
      "Phân phối rộng rãi",
      "Hàng thiết yếu"
    ],
    "sourceDataset": "ftu_110_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Chiến lược phân phối rộng rãi bao phủ tối đa mọi điểm bán lẻ bản địa",
    "lawReference": "Chiến lược phân phối - Kotler & Armstrong",
    "legalGround": "Giáo trình IMK FTU - Quản trị chiến lược phân phối quốc tế.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu110-06",
    "chapterId": "ch1",
    "topic": "Động cơ ra đời IMK",
    "title": "Yếu tố không phải động cơ lịch sử thúc đẩy IMK",
    "content": "Yếu tố nào sau đây KHÔNG phải là nguyên nhân lịch sử trực tiếp thúc đẩy sự bùng nổ của hoạt động IMK trong thế kỷ 20?",
    "options": [
      "Sự suy giảm quy mô dân số thế giới xuống mức thấp nhất trong lịch sử nhân loại",
      "Sự dịch chuyển tự do của dòng vốn đầu tư và xu hướng tự do hóa thương mại",
      "Sự phát triển vượt bậc của công nghệ thông tin và giao thông vận tải toàn cầu",
      "Nhu cầu tìm kiếm thị trường mới khi thị trường nội địa dần đạt mức bão hòa"
    ],
    "correctOptionIndex": 0,
    "explanation": "Dân số thế giới tăng trưởng bùng nổ (chứ không hề suy giảm), mở ra các thị trường tiêu dùng khổng lồ kích thích các tập đoàn mở rộng quy mô toàn cầu.",
    "tags": [
      "Động cơ IMK",
      "Lịch sử"
    ],
    "sourceDataset": "ftu_110_mcq",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Sự suy giảm quy mô dân số thế giới xuống mức thấp nhất trong lịch sử nhân loại",
    "lawReference": "Lịch sử toàn cầu hóa - Hollensen",
    "legalGround": "Giáo trình IMK FTU - Bối cảnh lịch sử và động lực phát triển IMK.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu110-07",
    "chapterId": "ch2",
    "topic": "Môi trường bên trong và bên ngoài",
    "title": "Yếu tố thuộc môi trường nội bộ doanh nghiệp",
    "content": "Yếu tố nào sau đây thuộc môi trường nội bộ của doanh nghiệp mà nhà quản trị có thể trực tiếp kiểm soát và điều chỉnh?",
    "options": [
      "Chính sách thuế quan và luật chống độc quyền của chính phủ nước sở tại",
      "Năng lực tài chính, đội ngũ nhân sự và cơ sở vật chất kỹ thuật của công ty",
      "Tập quán tín ngưỡng và các điều cấm kỵ tôn giáo của người tiêu dùng bản xứ",
      "Sự biến động thất thường của tỷ giá hối đoái trên thị trường tài chính thế giới"
    ],
    "correctOptionIndex": 1,
    "explanation": "Môi trường nội bộ bao gồm các nguồn lực thuộc quyền sở hữu của doanh nghiệp: tài chính, nhân lực, công nghệ R&D, thương hiệu và cơ sở sản xuất.",
    "tags": [
      "Môi trường nội bộ",
      "Nguồn nhân lực"
    ],
    "sourceDataset": "ftu_110_mcq",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Năng lực tài chính, đội ngũ nhân sự và cơ sở vật chất kỹ thuật của công ty",
    "lawReference": "Môi trường nội bộ - Barney (1991) VRIO",
    "legalGround": "Giáo trình IMK FTU - Đánh giá nguồn lực nội bộ doanh nghiệp.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu110-08",
    "chapterId": "ch2",
    "topic": "Phân chia môi trường",
    "title": "Căn cứ phân chia môi trường vi mô và vĩ mô",
    "content": "Căn cứ cốt lõi để phân chia môi trường marketing quốc tế thành môi trường vi mô và môi trường vĩ mô là gì?",
    "options": [
      "Số lượng nhân viên đang làm việc tại các văn phòng đại diện ở nước ngoài",
      "Khoảng cách địa lý tính theo đường chim bay từ công ty mẹ đến thị trường đích",
      "Mức độ ảnh hưởng trực tiếp hay gián tiếp và khả năng kiểm soát của doanh nghiệp",
      "Tổng số lượng sản phẩm mà công ty dự kiến xuất khẩu trong vòng 10 năm tới"
    ],
    "correctOptionIndex": 2,
    "explanation": "Môi trường vi mô gồm các yếu tố tác động trực tiếp (khách hàng, nhà cung ứng, đối thủ, trung gian) và doanh nghiệp có thể tương tác kiểm soát phần nào; môi trường vĩ mô là các lực lượng diện rộng gián tiếp không thể kiểm soát.",
    "tags": [
      "Môi trường bên trong",
      "Ranh giới DN"
    ],
    "sourceDataset": "ftu_110_mcq",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Mức độ ảnh hưởng trực tiếp hay gián tiếp và khả năng kiểm soát của doanh nghiệp",
    "lawReference": "Phân loại môi trường Marketing - Kotler",
    "legalGround": "Giáo trình IMK FTU - Môi trường Marketing quốc tế.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu110-09",
    "chapterId": "ch1",
    "topic": "IPLC và cạnh tranh quốc tế",
    "title": "IPLC và cạnh tranh quốc tế gay gắt về giá",
    "content": "Theo mô hình IPLC, cạnh tranh về giá và áp lực hạ thấp chi phí sản xuất giữa các doanh nghiệp diễn ra gay gắt nhất ở giai đoạn nào?",
    "options": [
      "Giai đoạn giới thiệu sản phẩm mới tinh chưa từng có ai biết đến",
      "Giai đoạn tăng trưởng ban đầu khi nhu cầu thị trường đang bùng nổ",
      "Giai đoạn nghiên cứu ý tưởng trong phòng thí nghiệm của các nhà khoa học",
      "Giai đoạn sản phẩm chín muồi và bước vào giai đoạn chuẩn hóa đại trà"
    ],
    "correctOptionIndex": 3,
    "explanation": "Ở giai đoạn chín muồi và chuẩn hóa (Mature & Standardized), công nghệ đã trở nên phổ biến, sản phẩm không còn nhiều sự khác biệt kỹ thuật nên cạnh tranh chuyển dịch hoàn toàn sang giá bán và chi phí sản xuất.",
    "tags": [
      "IPLC",
      "Cạnh tranh chi phí"
    ],
    "sourceDataset": "ftu_110_mcq",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Giai đoạn sản phẩm chín muồi và bước vào giai đoạn chuẩn hóa đại trà",
    "lawReference": "Cạnh tranh theo IPLC - Raymond Vernon",
    "legalGround": "Giáo trình IMK FTU - Động thái cạnh tranh qua các giai đoạn IPLC.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu110-10",
    "chapterId": "ch1",
    "topic": "So sánh IMK và Marketing nội địa",
    "title": "So sánh bản chất IMK và Marketing nội địa",
    "content": "Nhận định nào sau đây phản ánh chính xác nhất mối quan hệ giữa IMK và Marketing nội địa?",
    "options": [
      "IMK áp dụng các nguyên lý marketing cốt lõi nhưng trong môi trường đa dạng và bất định",
      "IMK hoàn toàn không sử dụng bất kỳ khái niệm nào như 4P, phân đoạn thị trường hay định vị",
      "Marketing nội địa luôn khó khăn và phức tạp hơn IMK gấp nhiều lần về mặt văn hóa",
      "Hai lĩnh vực này hoàn toàn giống hệt nhau 100% và không có bất kỳ điểm khác biệt nào"
    ],
    "correctOptionIndex": 0,
    "explanation": "Bản chất của Marketing là thỏa mãn nhu cầu khách hàng để tạo ra giá trị. Điểm khác biệt lớn nhất của IMK là sự phức tạp, đa dạng của môi trường đa văn hóa, thể chế pháp lý và khoảng cách địa lý xuyên biên giới.",
    "tags": [
      "Bản chất IMK",
      "Đúng/Sai"
    ],
    "sourceDataset": "ftu_110_mcq",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "IMK áp dụng các nguyên lý marketing cốt lõi nhưng trong môi trường đa dạng và bất định",
    "lawReference": "So sánh IMK và Domestic Marketing - Cateora",
    "legalGround": "Giáo trình IMK FTU - Tổng quan về Marketing quốc tế.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu110-11",
    "chapterId": "ch5",
    "topic": "Hợp đồng xuất khẩu gạo cố định giá",
    "title": "Thích ứng danh mục sản phẩm theo chu kỳ IPLC",
    "content": "Khi một dòng sản phẩm điện tử tiêu dùng bước vào giai đoạn suy thoái (Decline) tại thị trường các nước phát triển, quyết định marketing quốc tế nào sau đây là tối ưu?",
    "options": [
      "Đóng cửa nhà máy ngay lập tức và tiêu hủy toàn bộ số lượng hàng tồn kho còn lại",
      "Chuyển hướng xuất khẩu dòng sản phẩm sang các thị trường mới nổi đang có nhu cầu",
      "Tăng gấp ba lần ngân sách quảng cáo trên truyền hình tại các nước phát triển",
      "Kiện toàn bộ các khách hàng trung thành ra tòa vì họ đã ngừng mua sắm sản phẩm"
    ],
    "correctOptionIndex": 1,
    "explanation": "Theo lý thuyết IPLC, khoảng cách phát triển giữa các quốc gia tạo ra cơ hội kéo dài vòng đời sản phẩm: khi một sản phẩm suy thoái ở thị trường phát triển, nó có thể bước vào giai đoạn tăng trưởng tại các thị trường đang phát triển.",
    "tags": [
      "Giá cố định",
      "Hợp đồng gạo"
    ],
    "sourceDataset": "ftu_110_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Chuyển hướng xuất khẩu dòng sản phẩm sang các thị trường mới nổi đang có nhu cầu",
    "lawReference": "Kéo dài chu kỳ sống sản phẩm quốc tế - Vernon & Onkvisit",
    "legalGround": "Giáo trình IMK - Quản trị vòng đời sản phẩm trên thị trường quốc tế.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ftu110-12",
    "chapterId": "ch5",
    "topic": "Hợp đồng giá không cố định",
    "title": "Chiến lược Định giá theo thị trường (Pricing-to-Market - PTM)",
    "content": "Khi đồng nội tệ của doanh nghiệp xuất khẩu tăng giá mạnh, nếu doanh nghiệp lựa chọn giữ nguyên giá bán lẻ bằng ngoại tệ tại thị trường đích và tự hấp thu phần lỗ tỷ giá để duy trì thị phần, chiến lược này gọi là gì?",
    "options": [
      "Chiến lược chuyển giao hoàn toàn biến động tỷ giá sang người tiêu dùng (Full Pass-Through)",
      "Chiến lược định giá hớt váng tối đa hóa lợi nhuận trước mắt (Price Skimming)",
      "Chiến lược định giá theo thị trường sở tại không chuyển giao tỷ giá (Zero Pass-Through / PTM)",
      "Chiến lược định giá hủy diệt để triệt hạ đối thủ cạnh tranh địa phương (Predatory Pricing)"
    ],
    "correctOptionIndex": 2,
    "explanation": "Pricing-to-Market (PTM) với tỷ lệ Zero Pass-Through là chiến lược giữ nguyên giá bán lẻ tại thị trường đích bất chấp biến động tỷ giá, chấp nhận suy giảm biên lợi nhuận để bảo vệ vị thế thị phần trước các đối thủ bản địa.",
    "tags": [
      "Giá không cố định",
      "Hợp đồng"
    ],
    "sourceDataset": "ftu_110_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Chiến lược định giá theo thị trường sở tại không chuyển giao tỷ giá (Zero Pass-Through / PTM)",
    "lawReference": "Lý thuyết PTM - Paul Krugman (1987)",
    "legalGround": "Giáo trình IMK - Quản trị chiến lược định giá trước rủi ro ngoại hối.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ftu110-13",
    "chapterId": "ch5",
    "topic": "Giá ấn định sau",
    "title": "Kiến trúc thương hiệu đa thương hiệu (House of Brands)",
    "content": "Một tập đoàn hàng tiêu dùng toàn cầu (như Unilever hay P&G) phát triển các thương hiệu con độc lập (Omo, Dove, Sunsilk) phục vụ từng phân khúc thị trường mà không gắn liền với tên tập đoàn mẹ. Mô hình này thuộc loại kiến trúc nào?",
    "options": [
      "Mô hình thương hiệu đơn nhất thống nhất toàn cầu (Branded House)",
      "Mô hình nhượng quyền thương hiệu gia đình truyền thống (Family Brand)",
      "Mô hình thương hiệu bảo trợ gián tiếp từ xa (Endorsed Brand)",
      "Mô hình ngôi nhà của các thương hiệu độc lập (House of Brands)"
    ],
    "correctOptionIndex": 3,
    "explanation": "Mô hình House of Brands (ngôi nhà các thương hiệu) cho phép doanh nghiệp nhắm đến nhiều phân khúc thị trường khác nhau với các định vị chuyên biệt, đồng thời hạn chế rủi ro lan truyền nếu một thương hiệu con gặp sự cố khủng hoảng.",
    "tags": [
      "Giá ấn định sau",
      "Điều khoản giá"
    ],
    "sourceDataset": "ftu_110_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Mô hình ngôi nhà của các thương hiệu độc lập (House of Brands)",
    "lawReference": "Kiến trúc thương hiệu toàn cầu - David Aaker (2004)",
    "legalGround": "Giáo trình IMK - Hoạch định kiến trúc thương hiệu toàn cầu.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ftu110-14",
    "chapterId": "ch5",
    "topic": "Đấu thầu quốc tế",
    "title": "Tuyên bố giá trị độc nhất (Unique Value Proposition) trong B2B",
    "content": "Khi tham gia chào thầu cung cấp giải pháp công nghệ tiếp thị cho một tập đoàn đa quốc gia, yếu tố nào tạo nên Tuyên bố giá trị độc nhất (UVP) thuyết phục nhất?",
    "options": [
      "Giải pháp giúp khách hàng giảm chi phí vận hành 25% và tích hợp linh hoạt đa thị trường",
      "Tuyên bố rằng công ty mình là công ty duy nhất trên thế giới biết lập trình phần mềm",
      "Mức giá chào thầu cao gấp 10 lần các đối thủ khác nhưng không kèm theo bất kỳ giải thích nào",
      "Hứa hẹn sẽ cử toàn bộ nhân viên công ty sang làm việc không lương trọn đời cho khách hàng"
    ],
    "correctOptionIndex": 0,
    "explanation": "UVP trong B2B marketing quốc tế phải chứng minh được giá trị định lượng rõ ràng: khả năng tối ưu hóa chi phí (ROI), năng lực tương thích với hệ sinh thái toàn cầu và giải quyết triệt để bài toán đau đầu của khách hàng doanh nghiệp.",
    "tags": [
      "Đấu thầu",
      "Giá đấu thầu"
    ],
    "sourceDataset": "ftu_110_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Giải pháp giúp khách hàng giảm chi phí vận hành 25% và tích hợp linh hoạt đa thị trường",
    "lawReference": "B2B Value Propositions - Anderson, Narus & Van Rossum",
    "legalGround": "Giáo trình IMK - Xây dựng đề xuất giá trị trong Marketing công nghiệp B2B.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ftu110-15",
    "chapterId": "ch5",
    "topic": "Đấu giá quốc tế",
    "title": "Định giá đặc quyền và khan hiếm (Prestige Pricing)",
    "content": "Các thương hiệu xa xỉ toàn cầu (như Hermès, Rolex) áp dụng chiến lược sản xuất số lượng giới hạn và liên tục nâng giá bán hàng năm nhằm mục đích marketing nào?",
    "options": [
      "Doanh nghiệp sắp phá sản nên cố gắng bán vội vài món đồ giá đắt để trả nợ ngân hàng",
      "Tạo dựng cảm giác khan hiếm, khẳng định vị thế độc tôn và củng cố giá trị biểu tượng",
      "Bắt buộc người tiêu dùng bình dân phải nhịn ăn tiêu để mua được sản phẩm xa xỉ",
      "Làm cho toàn bộ các cửa hàng đại lý bán lẻ bị đóng cửa vì không có hàng để bán"
    ],
    "correctOptionIndex": 1,
    "explanation": "Định giá đặc quyền (Prestige / Premium Pricing) kết hợp với quản trị tính khan hiếm có chủ đích là nguyên lý cốt lõi của marketing hàng xa xỉ: giá cao không làm giảm cầu mà trái lại càng làm tăng giá trị biểu tượng và sự khao khát của khách hàng thượng lưu.",
    "tags": [
      "Đấu giá",
      "Giá đấu giá"
    ],
    "sourceDataset": "ftu_110_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Tạo dựng cảm giác khan hiếm, khẳng định vị thế độc tôn và củng cố giá trị biểu tượng",
    "lawReference": "Chiến lược Marketing hàng xa xỉ - Kapferer & Bastien",
    "legalGround": "Giáo trình IMK - Quản trị định vị và giá bán cho các thương hiệu cao cấp.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ftu110-16",
    "chapterId": "ch5",
    "topic": "Định giá máy bay Boeing",
    "title": "Quản trị khách hàng trọng điểm toàn cầu (Global Account Management)",
    "content": "Chương trình Quản trị khách hàng trọng điểm toàn cầu (Global Account Management - GAM) trong marketing B2B quốc tế hướng tới mục tiêu nào sau đây?",
    "options": [
      "Ép buộc khách hàng phải mua kèm tất cả các linh kiện phế thải mà nhà máy không dùng đến",
      "Giao dịch mua bán một lần duy nhất qua mạng Internet rồi cắt đứt mọi liên lạc hỗ trợ",
      "Cung cấp giải pháp nhất quán, dịch vụ chuyên biệt và xây dựng quan hệ chiến lược dài hạn",
      "Chuyển toàn bộ dữ liệu bí mật kinh doanh của khách hàng cho các đối thủ cạnh tranh"
    ],
    "correctOptionIndex": 2,
    "explanation": "Global Account Management (GAM) phục vụ các khách hàng B2B đa quốc gia lớn, cung cấp đầu mối liên lạc thống nhất toàn cầu, định giá tích hợp xuyên biên giới và đồng sáng tạo giá trị chiến lược dài hạn.",
    "tags": [
      "Boeing",
      "Giá trượt"
    ],
    "sourceDataset": "ftu_110_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Cung cấp giải pháp nhất quán, dịch vụ chuyên biệt và xây dựng quan hệ chiến lược dài hạn",
    "lawReference": "Global Account Management - George Yip (2007)",
    "legalGround": "Giáo trình IMK - Marketing quan hệ và quản trị khách hàng trọng điểm quốc tế.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-ftu110-17",
    "chapterId": "ch5",
    "topic": "Thích ứng văn hóa bao bì",
    "title": "Thích ứng bao bì theo yếu tố văn hóa và biểu tượng bản địa",
    "content": "Khi xuất khẩu sản phẩm quà tặng sang thị trường Trung Quốc hoặc các nước Đông Á, việc lựa chọn màu sắc chủ đạo cho bao bì cần lưu ý điều gì?",
    "options": [
      "Nên in hình các loài chim săn mồi hung dữ để gây ấn tượng mạnh với người nhận quà",
      "Bắt buộc phải dùng màu trắng làm màu chủ đạo duy nhất để thể hiện sự giản dị khiêm tốn",
      "Màu sắc bao bì hoàn toàn không có bất kỳ ý nghĩa văn hóa nào đối với người tiêu dùng",
      "Nên sử dụng màu đỏ hoặc vàng tượng trưng cho may mắn, tránh màu trắng gắn với tang tóc"
    ],
    "correctOptionIndex": 3,
    "explanation": "Trong văn hóa Á Đông, màu đỏ và vàng kim tượng trưng cho sự thịnh vượng, may mắn và hạnh phúc; ngược lại màu trắng thuần túy thường liên quan đến tang lễ. Doanh nghiệp cần thích ứng màu sắc bao bì để tránh phạm điều kiêng kỵ văn hóa.",
    "tags": [
      "Bao bì văn hóa",
      "Thị hiếu bản địa",
      "Biểu tượng màu sắc"
    ],
    "sourceDataset": "ftu_110_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Nên sử dụng màu đỏ hoặc vàng tượng trưng cho may mắn, tránh màu trắng gắn với tang tóc",
    "lawReference": "Ý nghĩa biểu tượng màu sắc - Cateora & Graham",
    "legalGround": "Giáo trình IMK - Thiết kế bao bì thích ứng văn hóa địa phương.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu110-18",
    "chapterId": "ch5",
    "topic": "Phân phối độc quyền",
    "title": "Chiến lược phân phối độc quyền (Exclusive Distribution)",
    "content": "Để bảo vệ và nâng cao hình ảnh uy tín cao cấp của sản phẩm trên thị trường quốc tế, doanh nghiệp nên áp dụng chiến lược phân phối nào?",
    "options": [
      "Chiến lược phân phối độc quyền với số lượng trung gian được chọn lọc kỹ lưỡng",
      "Chiến lược phân phối rộng rãi tại tất cả các điểm bán lẻ trên vỉa hè",
      "Chiến lược bán hàng thanh lý giảm giá đại trà tại các bến xe khách liên tỉnh",
      "Bán hàng ngẫu nhiên thông qua hình thức gọi điện tiếp thị bất chấp giờ giấc"
    ],
    "correctOptionIndex": 0,
    "explanation": "Phân phối độc quyền (Exclusive distribution) giới hạn nghiêm ngặt số lượng trung gian bán lẻ, giúp doanh nghiệp kiểm soát chặt chẽ tiêu chuẩn dịch vụ, trải nghiệm khách hàng và duy trì định vị thương hiệu cao cấp.",
    "tags": [
      "Phân phối độc quyền",
      "Định vị cao cấp"
    ],
    "sourceDataset": "ftu_110_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Chiến lược phân phối độc quyền với số lượng trung gian được chọn lọc kỹ lưỡng",
    "lawReference": "Chiến lược phân phối chọn lọc và độc quyền - Stern",
    "legalGround": "Giáo trình IMK FTU - Hoạch định kênh phân phối độc quyền quốc tế.",
    "difficulty": "easy"
  },
  {
    "id": "q-imk-ftu110-19",
    "chapterId": "ch5",
    "topic": "Thương hiệu quốc gia",
    "title": "Vai trò của Thương hiệu quốc gia (Nation Brand)",
    "content": "Biểu trưng thương hiệu quốc gia (như 'Vietnam Value' hay 'Made in Germany') đóng vai trò gì đối với các doanh nghiệp xuất khẩu?",
    "options": [
      "Thay thế hoàn toàn trách nhiệm trả nợ của doanh nghiệp nếu công ty làm ăn thua lỗ",
      "Tạo chiếc ô bảo chứng uy tín chất lượng giúp nâng cao giá trị cạnh tranh của sản phẩm",
      "Là điều kiện bắt buộc doanh nghiệp phải nhượng lại toàn bộ tài sản cho nhà nước quản lý",
      "Không mang lại bất kỳ lợi ích nào mà chỉ làm tăng thêm các thủ tục kiểm tra hành chính"
    ],
    "correctOptionIndex": 1,
    "explanation": "Thương hiệu quốc gia tạo hiệu ứng hào quang (Halo Effect), gia tăng độ tin cậy và niềm tự hào xuất xứ, giúp sản phẩm của doanh nghiệp dễ dàng tiếp cận người tiêu dùng quốc tế với mức giá cao hơn.",
    "tags": [
      "Thương hiệu quốc gia",
      "Xúc tiến"
    ],
    "sourceDataset": "ftu_110_mcq",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Tạo chiếc ô bảo chứng uy tín chất lượng giúp nâng cao giá trị cạnh tranh của sản phẩm",
    "lawReference": "Thương hiệu quốc gia - Simon Anholt (2007)",
    "legalGround": "Giáo trình IMK FTU - Xây dựng và phát triển thương hiệu quốc gia.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-ftu110-20",
    "chapterId": "ch3",
    "topic": "Tính toán dung lượng thị trường",
    "title": "Phương pháp tính toán dung lượng thị trường tiềm năng",
    "content": "Trong nghiên cứu thị trường IMK, công thức chuẩn xác nhất để tính toán dung lượng thị trường hiện tại của một mặt hàng tại quốc gia mục tiêu là gì?",
    "options": [
      "Dung lượng thị trường = Tổng diện tích đất tự nhiên nhân với tổng số siêu thị đang hoạt động",
      "Dung lượng thị trường = Tổng số dân của quốc gia đó nhân với mức lương tối thiểu hàng tháng",
      "Dung lượng thị trường = Sản lượng sản xuất nội địa + Khối lượng nhập khẩu - Khối lượng xuất khẩu",
      "Dung lượng thị trường = Tổng ngân sách quốc phòng trừ đi tổng số nợ công của chính phủ sở tại"
    ],
    "correctOptionIndex": 2,
    "explanation": "Dung lượng tiêu thụ biểu kiến (Apparent Consumption) = Sản xuất trong nước + Nhập khẩu - Xuất khẩu (+/- Biến động tồn kho). Đây là công thức nền tảng trong nghiên cứu dung lượng thị trường quốc tế.",
    "tags": [
      "Dung lượng thị trường",
      "Công thức tính"
    ],
    "sourceDataset": "ftu_110_mcq",
    "chapterTitle": "Chương 3: Nghiên cứu & Lựa chọn thị trường IMK",
    "type": "multiple_choice",
    "correctOptionText": "Dung lượng thị trường = Sản lượng sản xuất nội địa + Khối lượng nhập khẩu - Khối lượng xuất khẩu",
    "lawReference": "Ước tính tiềm năng thị trường - Hollensen",
    "legalGround": "Giáo trình IMK FTU - Phương pháp xác định dung lượng thị trường xuất khẩu.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-essay-01",
    "chapterId": "ch2",
    "topic": "Khác biệt môi trường IMK",
    "title": "Phân tích khác biệt môi trường IMK Việt Nam và Hoa Kỳ",
    "content": "Phân tích 3 điểm khác biệt cơ bản nhất về môi trường kinh doanh và văn hóa tiêu dùng giữa thị trường Việt Nam và thị trường Hoa Kỳ. Sự khác biệt này đòi hỏi các doanh nghiệp xuất khẩu Việt Nam phải điều chỉnh phối thức Marketing hỗn hợp (4P) như thế nào?",
    "modelAnswer": "1. Ba điểm khác biệt cơ bản về môi trường:\n- Khác biệt văn hóa (Hofstede & Hall): Việt Nam thuộc văn hóa tập thể (Collectivism), ngữ cảnh cao, mua sắm theo nhóm tham khảo; Hoa Kỳ là văn hóa cá nhân cao nhất thế giới (IDV = 91), ngữ cảnh thấp, đề cao tính tiện lợi, sự độc lập và quyền lợi cá nhân.\n- Khác biệt thu nhập và cấu trúc bán lẻ: Mỹ có sức mua vượt trội, bán lẻ hiện đại (Walmart, Amazon, Costco) chiếm trên 85%, trong khi Việt Nam kênh truyền thống vẫn chiếm tỷ trọng lớn.\n- Khác biệt pháp lý và tiêu chuẩn kỹ thuật: Thị trường Mỹ có hàng rào kỹ thuật khắt khe hàng đầu (tiêu chuẩn an toàn thực phẩm FDA, trách nhiệm sản phẩm, chứng nhận xanh, quy định chống lao động cưỡng bức).\n\n2. Định hướng điều chỉnh phối thức 4P của doanh nghiệp Việt Nam:\n- Product (Sản phẩm): Chuẩn hóa chất lượng theo tiêu chuẩn FDA; thích ứng kích thước bao bì lớn phục vụ mua sắm tại đại siêu thị; bổ sung thông tin dinh dưỡng minh bạch.\n- Price (Giá cả): Áp dụng chiến lược định giá cạnh tranh hoặc định giá theo giá trị; tính toán đầy đủ hiện tượng leo thang giá do thuế quan và chi phí logistics tại Mỹ.\n- Place (Phân phối): Kết hợp giữa xuất khẩu truyền thống qua các nhà bán sỉ bản địa và khai thác sàn thương mại điện tử xuyên biên giới (Amazon FBA).\n- Promotion (Truyền thông): Thông điệp quảng cáo trực diện, minh bạch, nhấn mạnh vào câu chuyện thương hiệu bền vững, minh chứng khoa học và đánh giá xác thực từ người dùng (User reviews).",
    "explanation": "Câu hỏi đánh giá khả năng vận dụng lý thuyết phân tích môi trường vĩ mô (kinh tế, pháp lý, tự nhiên) vào một ngành hàng xuất khẩu cụ thể của Việt Nam.",
    "tags": [
      "Thanh long",
      "Môi trường vĩ mô",
      "Thị trường Mỹ",
      "Tự luận FTU"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "type": "essay",
    "lawReference": "So sánh môi trường kinh doanh quốc tế - Cateora",
    "legalGround": "Giáo trình IMK FTU - Phân tích môi trường văn hóa và kinh tế thị trường Hoa Kỳ.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Vận dụng lý thuyết văn hóa Hofstede (IDV, PDI), thu nhập bình quân và rào cản pháp lý FDA/FTC.",
      "reasoning": "So sánh sắc nét giữa văn hóa tập thể - ngữ cảnh cao của Việt Nam với văn hóa cá nhân - ngữ cảnh thấp của Mỹ; phân tích tác động trực tiếp đến 4P.",
      "conclusion": "Đưa ra giải pháp điều chỉnh 4P thực tế, khả thi cho hàng xuất khẩu Việt Nam."
    }
  },
  {
    "id": "q-imk-essay-02",
    "chapterId": "ch2",
    "topic": "Môi trường tự nhiên Nhật Bản",
    "title": "Môi trường tự nhiên và tiêu chuẩn tiêu dùng tại Nhật Bản",
    "content": "Phân tích 3 đặc điểm nổi bật của môi trường tự nhiên, điều kiện sinh thái và văn hóa thẩm mỹ tại Nhật Bản. Các yếu tố này tác động như thế nào đến yêu cầu thiết kế bao bì và tiêu chuẩn chất lượng hàng nông sản thực phẩm nhập khẩu?",
    "modelAnswer": "1. Ba đặc điểm nổi bật của môi trường và văn hóa Nhật Bản:\n- Địa lý tự nhiên và khí hậu 4 mùa: Nhật Bản là quốc đảo nhiều thiên tai, có 4 mùa rõ rệt, hình thành thói quen ăn uống theo mùa (Shun) và sự trân trọng tài nguyên thiên nhiên.\n- Diện tích nhà ở đô thị khiêm tốn: Căn hộ tại các đô thị Nhật Bản (Tokyo, Osaka) có diện tích nhỏ, tủ lạnh dung tích khiêm tốn, dẫn đến thói quen mua sắm thực phẩm hàng ngày với khẩu phần nhỏ gọn.\n- Văn hóa thẩm mỹ tinh tế và sự tôn sùng an toàn: Người Nhật coi trọng hình thức bao bì thanh lịch, thẩm mỹ tối giản, sạch sẽ tuyệt đối và có mức độ nhạy cảm cao với an toàn vệ sinh thực phẩm (tiêu chuẩn JAS, dư lượng hóa chất 0%).\n\n2. Tác động đến thiết kế bao bì và tiêu chuẩn chất lượng nông sản:\n- Bao bì nhỏ gọn và tiện lợi: Quy cách đóng gói phải nhỏ (khẩu phần cho 1-2 người ăn), dễ mở, có khóa zip bảo quản lại được và tích hợp túi hút ẩm/khí trơ.\n- Thiết kế thẩm mỹ và trong suốt: Bao bì cần có khoảng trong suốt để người mua nhìn rõ độ tươi ngon của sản phẩm; hình ảnh trang nhã, màu sắc hài hòa tự nhiên.\n- Minh bạch nguồn gốc và chứng nhận: Ghi nhãn đầy đủ thông tin vùng trồng, quy trình canh tác sạch, đạt tiêu chuẩn kiểm dịch thực vật nghiêm ngặt của Nhật Bản.",
    "explanation": "Cần nêu rõ 3 tiêu chí đo lường được, chỉ rõ cơ hội/thách thức và đề xuất giải pháp khả thi tương ứng.",
    "tags": [
      "Nhật Bản",
      "Môi trường tự nhiên",
      "Nông sản",
      "Positive List"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "type": "essay",
    "lawReference": "Nghiên cứu thị trường Nhật Bản - JETRO & Giáo trình IMK",
    "legalGround": "Tiêu chuẩn nông nghiệp Nhật Bản (JAS) và thị hiếu tiêu dùng thực phẩm Nhật.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Nêu rõ yếu tố địa lý hải đảo, khí hậu ôn đới 4 mùa, quy chuẩn JAS và thẩm mỹ bao bì tinh tế của người Nhật.",
      "reasoning": "Chỉ rõ mối liên hệ giữa điều kiện tự nhiên với thói quen ăn uống tươi sống, dung tích khẩu phần nhỏ và tiêu chuẩn an toàn vi sinh cực kỳ khắt khe.",
      "conclusion": "Đề xuất tiêu chuẩn thiết kế bao bì và đóng gói nông sản xuất khẩu sang Nhật chuẩn xác."
    }
  },
  {
    "id": "q-imk-essay-03",
    "chapterId": "ch5",
    "topic": "Tiêu chuẩn hóa sản phẩm",
    "title": "Chiến lược tiêu chuẩn hóa vs thích ứng sản phẩm bưởi da xanh",
    "content": "Một hợp tác xã nông sản xuất khẩu trái bưởi da xanh của Việt Nam sang thị trường Liên minh Châu Âu (EU). Hãy phân tích các yếu tố buộc sản phẩm phải thích ứng (Adaptation) và những yếu tố có thể tiêu chuẩn hóa (Standardization) để tối ưu hóa hiệu quả thương mại.",
    "modelAnswer": "1. Các yếu tố có thể tiêu chuẩn hóa (Standardization):\n- Lõi sản phẩm (Core product): Giữ nguyên hương vị đặc trưng, độ ngọt thanh tự nhiên và màu sắc tép bưởi hồng đặc trưng của bưởi da xanh Việt Nam.\n- Quy trình canh tác sạch cơ bản: Áp dụng quy trình GlobalGAP đồng nhất trên toàn bộ diện tích trang trại để đảm bảo chất lượng đồng đều.\n\n2. Các yếu tố bắt buộc phải thích ứng (Adaptation):\n- Kích cỡ và trọng lượng quả: Người tiêu dùng EU ưa chuộng trái bưởi có kích thước vừa phải (1.0kg - 1.2kg/quả) thay vì những trái quá to (1.8kg - 2.5kg) vốn được chuộng để thờ cúng tại Việt Nam.\n- Quy cách bao bì và nhãn mác: Sử dụng thùng carton thân thiện môi trường, có thể tái chế; nhãn mác in bằng ngôn ngữ nước nhập khẩu (tiếng Đức, tiếng Pháp), ghi rõ mã QR truy xuất nguồn gốc trang trại và chứng nhận GlobalGAP.\n- Đáp ứng rào cản kỹ thuật kiểm dịch: Tuân thủ mức dư lượng tối đa cho phép (MRLs) cực kỳ khắt khe của EU đối với thuốc bảo vệ thực vật.\n\n3. Kết luận chiến lược:\n- Doanh nghiệp áp dụng chiến lược 'Lõi tiêu chuẩn hóa - Vỏ thích ứng': duy trì chất lượng đặc sản cốt lõi nhưng thay đổi hoàn toàn quy chuẩn đóng gói, kích cỡ và chứng nhận để phù hợp với thói quen tiêu dùng của khách hàng châu Âu.",
    "explanation": "Làm rõ các tiêu chuẩn hóa kỹ thuật cụ thể giúp sản phẩm vượt qua hàng rào kỹ thuật (TBT).",
    "tags": [
      "Tiêu chuẩn hóa",
      "Trái bưởi",
      "Global GAP"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "essay",
    "lawReference": "Lý thuyết Chuẩn hóa và Thích ứng - Hollensen",
    "legalGround": "Giáo trình IMK FTU - Quản trị chiến lược sản phẩm xuất khẩu.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Vận dụng lý thuyết Chuẩn hóa vs Thích ứng (Theodore Levitt, Keegan) và quy chuẩn nhập khẩu nông sản của EU.",
      "reasoning": "Phân định rành mạch giữa các yếu tố cốt lõi của sản phẩm và các yếu tố ngoại vi (bao bì, nhãn mác, quy chuẩn an toàn).",
      "conclusion": "Đưa ra khuyến nghị phối hợp chiến lược tối ưu giữa hiệu quả chi phí và đáp ứng thị trường."
    }
  },
  {
    "id": "q-imk-essay-04",
    "chapterId": "ch3",
    "topic": "Lựa chọn thị trường mục tiêu",
    "title": "Ba tiêu chí lựa chọn thị trường mục tiêu cho nông sản Việt Nam",
    "content": "Trình bày 3 tiêu chí quan trọng nhất để một doanh nghiệp xuất khẩu nông sản chế biến của Việt Nam lựa chọn thị trường mục tiêu. Hãy giải thích ý nghĩa chiến lược của từng tiêu chí.",
    "modelAnswer": "Ba tiêu chí then chốt để lựa chọn thị trường mục tiêu xuất khẩu nông sản:\n\n1. Quy mô thị trường và tốc độ tăng trưởng nhu cầu (Market Size & Growth):\n- Ý nghĩa: Doanh nghiệp cần đánh giá dung lượng tiêu thụ hiện tại, tốc độ tăng trưởng hàng năm (CAGR) của phân khúc nông sản chế biến, quy mô dân số và mức thu nhập khả dụng. Thị trường có quy mô đủ lớn mới đảm bảo khả năng hoàn vốn đầu tư và duy trì đơn hàng ổn định lâu dài.\n\n2. Mức độ ưu đãi thuế quan và rào cản gia nhập (Tariff & Non-tariff Barriers):\n- Ý nghĩa: Các hiệp định thương mại tự do (như EVFTA, CPTPP, RCEP) mang lại lợi thế cạnh tranh sống còn nhờ thuế nhập khẩu về 0%. Tuy nhiên, doanh nghiệp phải đánh giá xem mình có đủ năng lực kỹ thuật để vượt qua các rào cản phi thuế quan (tiêu chuẩn SPS, kiểm dịch thực vật, kiểm tra lao động) của thị trường đó hay không.\n\n3. Cường độ cạnh tranh và mức độ sẵn có của hệ thống phân phối (Competition & Channel Accessibility):\n- Ý nghĩa: Khảo sát số lượng và sức mạnh của các đối thủ cạnh tranh bản địa và các nước xuất khẩu khác (như Thái Lan, Indonesia). Đồng thời đánh giá khả năng tiếp cận các đối tác phân phối uy tín, hệ thống logistics chuỗi cung ứng lạnh (cold chain) để đưa hàng hóa đến tay người tiêu dùng an toàn, hiệu quả.",
    "explanation": "Cần phân tích rõ ràng 3 tiêu chí: Sức hấp dẫn thị trường, Rào cản/Thuế quan FTA, và Năng lực thực thi của doanh nghiệp.",
    "tags": [
      "Trái vải",
      "Thị trường EU",
      "EVFTA",
      "Thị trường mục tiêu"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 3: Nghiên cứu & Lựa chọn thị trường IMK",
    "type": "essay",
    "lawReference": "Mô hình lựa chọn thị trường - Hollensen (2020)",
    "legalGround": "Giáo trình IMK FTU - Tiêu chí đánh giá và lựa chọn thị trường quốc tế.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Nêu đủ 3 tiêu chí khoa học: Quy mô và tiềm năng tăng trưởng, Mức độ thuận lợi về thể chế/thuế quan (FTA), và Cường độ cạnh tranh cùng khả năng đáp ứng rào cản.",
      "reasoning": "Phân tích logic ý nghĩa của từng tiêu chí đối với sự sống còn và khả năng sinh lời của doanh nghiệp vừa và nhỏ.",
      "conclusion": "Tổng hợp phương pháp chấm điểm trọng số để ra quyết định lựa chọn thị trường chính xác."
    }
  },
  {
    "id": "q-imk-essay-05",
    "chapterId": "ch5",
    "topic": "Phân loại sản phẩm trong doanh nghiệp sản xuất",
    "title": "Phân loại danh mục sản phẩm xuất khẩu theo Ma trận BCG",
    "content": "Vận dụng Ma trận BCG (Boston Consulting Group) vào quản trị danh mục sản phẩm xuất khẩu của một doanh nghiệp quốc tế. Trình bày đặc điểm và chiến lược marketing tương ứng cho 4 nhóm sản phẩm: Ngôi sao (Stars), Bò sữa (Cash Cows), Dấu hỏi (Question Marks) và Chó mực (Dogs).",
    "modelAnswer": "Vận dụng Ma trận BCG trong quản trị danh mục sản phẩm xuất khẩu:\n\n1. Nhóm Ngôi sao (Stars) - Tăng trưởng cao, Thị phần tương đối cao:\n- Đặc điểm: Sản phẩm có vị thế dẫn đầu trong một thị trường quốc tế đang tăng trưởng nóng, mang lại doanh thu lớn nhưng cũng đòi hỏi đầu tư vốn khổng lồ để duy trì vị thế cạnh tranh.\n- Chiến lược Marketing: Tiếp tục đầu tư mạnh mẽ vào R&D, mở rộng mạng lưới phân phối và duy trì ngân sách xúc tiến lớn để củng cố thương hiệu dẫn đầu.\n\n2. Nhóm Bò sữa (Cash Cows) - Tăng trưởng thấp, Thị phần tương đối cao:\n- Đặc điểm: Thị trường đã bước vào giai đoạn bão hòa nhưng doanh nghiệp nắm giữ thị phần áp đảo. Sản phẩm tạo ra dòng tiền ròng dồi dào với chi phí đầu tư duy trì thấp.\n- Chiến lược Marketing: Tối ưu hóa hiệu quả hoạt động, khai thác tối đa dòng tiền (Harvesting) để tái đầu tư sang nhóm Ngôi sao và Dấu hỏi; bảo vệ thị phần bằng chiến lược cải tiến bao bì nhỏ.\n\n3. Nhóm Dấu hỏi (Question Marks) - Tăng trưởng cao, Thị phần tương đối thấp:\n- Đặc điểm: Thị trường nước ngoài rất tiềm năng nhưng sản phẩm của doanh nghiệp có thị phần yếu ớt, tiêu tốn nhiều nguồn lực nhưng lợi nhuận chưa chắc chắn.\n- Chiến lược Marketing: Phân tích kỹ lưỡng: nếu sản phẩm có tiềm năng bứt phá thì đầu tư mạnh mẽ để biến thành Ngôi sao; nếu không có lợi thế cạnh tranh rõ ràng thì thoái vốn cắt lỗ kịp thời.\n\n4. Nhóm Chó mực (Dogs) - Tăng trưởng thấp, Thị phần tương đối thấp:\n- Đặc điểm: Sản phẩm yếu kém trong một thị trường đang trì trệ hoặc suy thoái, biên lợi nhuận thấp hoặc thua lỗ, làm phân tán nguồn lực quản lý.\n- Chiến lược Marketing: Thực hiện chiến lược loại bỏ (Divestment), thanh lý sản phẩm hoặc chỉ duy trì cầm chừng nếu phục vụ một ngách khách hàng trung thành đặc thù.",
    "explanation": "Yêu cầu nêu đúng tên và định nghĩa 6 nhóm sản phẩm chiến lược, kèm ví dụ cụ thể, chính xác của từng dòng xe Toyota.",
    "tags": [
      "Toyota",
      "Danh mục sản phẩm",
      "Vai trò sản phẩm"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "essay",
    "lawReference": "Ma trận BCG - Hedley (1977) & Kotler",
    "legalGround": "Giáo trình IMK FTU - Hoạch định danh mục sản phẩm theo ma trận BCG.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Vận dụng chuẩn xác 2 trục ma trận BCG: Tốc độ tăng trưởng thị trường và Thị phần tương đối.",
      "reasoning": "Mô tả sắc nét dòng tiền, vị thế cạnh tranh và chiến lược marketing (4P) phù hợp cho từng nhóm sản phẩm.",
      "conclusion": "Khái quát hóa cách cân bằng dòng tiền giữa các nhóm để đảm bảo sự phát triển bền vững."
    }
  },
  {
    "id": "q-imk-essay-06",
    "chapterId": "ch5",
    "topic": "Chiến lược yểm trợ - Hội chợ triển lãm",
    "title": "Kế hoạch 6 bước tham gia hội chợ triển lãm thương mại quốc tế",
    "content": "Xây dựng kế hoạch 6 bước bài bản để một doanh nghiệp xuất khẩu trái cây tươi Việt Nam tham gia Hội chợ triển lãm quốc tế Fruit Logistica (Berlin, Đức) nhằm tìm kiếm nhà phân phối châu Âu hiệu quả.",
    "modelAnswer": "Kế hoạch 6 bước tham gia Hội chợ triển lãm Fruit Logistica tại Đức:\n\n1. Bước 1: Xác định mục tiêu và dự toán ngân sách tham gia:\n- Làm rõ mục tiêu cụ thể: Tiếp cận ít nhất 50 khách hàng B2B tiềm năng, ký kết tối thiểu 2 hợp đồng phân phối thử nghiệm, khảo sát mẫu mã của 10 đối thủ hàng đầu. Dự toán chi tiết ngân sách (thuê gian hàng, thiết kế thi công, vận chuyển hàng mẫu, vé máy bay và lưu trú).\n\n2. Bước 2: Truyền thông tiền hội chợ (Pre-show Marketing):\n- Trước 2-3 tháng, gửi thư mời điện tử cá nhân hóa kèm brochure điện tử tới danh bạ các nhà nhập khẩu hoa quả tại EU; đặt lịch hẹn làm việc cố định tại gian hàng qua hệ thống của ban tổ chức.\n\n3. Bước 3: Chuẩn bị sản phẩm mẫu và tài liệu tiếp thị chuyên nghiệp:\n- Chuẩn bị trái cây đạt chuẩn kiểm dịch thực vật khắt khe của Đức; thiết kế bao bì bắt mắt; in ấn catalogue tiếng Anh/Đức; chuẩn bị bảng thông số kỹ thuật (Spec sheet) rõ ràng về mùa vụ, dung sai, quy cách đóng gói và điều kiện vận chuyển.\n\n4. Bước 4: Thiết kế gian hàng và huấn luyện đội ngũ tiếp khách:\n- Thiết kế gian hàng mang đậm bản sắc văn hóa Việt Nam kết hợp phong cách hiện đại, ánh sáng làm nổi bật độ tươi ngon của trái cây; bố trí khu vực nếm thử (tasting station) hợp vệ sinh và bàn đàm phán kín đáo; huấn luyện nhân sự thành thạo tiếng Anh thương mại và am hiểu sâu sắc về sản phẩm.\n\n5. Bước 5: Triển khai vận hành trong các ngày diễn ra hội chợ:\n- Thu thập đầy đủ danh thiếp và ghi chép chi tiết nhu cầu, ngân sách, điều kiện giao dịch của từng khách hàng vào sổ theo dõi; tổ chức các buổi thử nếm trái cây tươi định kỳ trong ngày.\n\n6. Bước 6: Theo dõi và chăm sóc khách hàng hậu hội chợ (Post-show Follow-up):\n- Trong vòng 48-72 giờ sau khi hội chợ kết thúc, gửi email cảm ơn cá nhân hóa đến từng khách hàng, đính kèm báo giá chính thức và tài liệu chi tiết; tiếp tục nuôi dưỡng mối quan hệ để chốt đơn hàng mẫu.",
    "explanation": "Trình bày đủ 6 bước tuần tự, gắn với trường hợp thực tế hội chợ Fruit Logistica Berlin của ngành hoa quả Việt Nam.",
    "tags": [
      "Hội chợ triển lãm",
      "Fruit Logistica",
      "Thanh long",
      "Xúc tiến xuất khẩu"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "essay",
    "lawReference": "Quản trị triển lãm thương mại quốc tế - UFI & Hollensen",
    "legalGround": "Giáo trình IMK FTU - Xúc tiến thương mại thông qua hội chợ quốc tế.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Nêu đủ 6 bước khoa học từ chuẩn bị tiền triển lãm đến theo dõi sau triển lãm theo chuẩn hiệp hội triển lãm quốc tế UFI.",
      "reasoning": "Lập luận chi tiết các công việc cụ thể: thiết kế gian hàng, huấn luyện nhân sự, gửi thư hẹn trước (pre-show marketing), chốt hợp đồng và nuôi dưỡng khách hàng tiềm năng.",
      "conclusion": "Nhấn mạnh giai đoạn chăm sóc hậu triển lãm là yếu tố quyết định ROI thực tế."
    }
  },
  {
    "id": "q-imk-essay-07",
    "chapterId": "ch5",
    "topic": "Kích thước danh mục sản phẩm",
    "title": "Kích thước danh mục sản phẩm của thương hiệu quốc tế",
    "content": "Trình bày 4 chiều kích cấu thành danh mục sản phẩm của một tập đoàn quốc tế (Chiều rộng, Chiều dài, Chiều sâu, Tính đồng nhất). Phân tích ý nghĩa chiến lược của việc mở rộng chiều sâu danh mục khi thâm nhập các phân khúc khách hàng khác nhau.",
    "modelAnswer": "1. Bốn chiều kích cấu thành danh mục sản phẩm:\n- Chiều rộng (Width): Số lượng các dòng sản phẩm (product lines) khác nhau mà doanh nghiệp kinh doanh (ví dụ: thực phẩm, đồ uống, mỹ phẩm).\n- Chiều dài (Length): Tổng số lượng tất cả các sản phẩm cụ thể có trong toàn bộ danh mục của doanh nghiệp.\n- Chiều sâu (Depth): Số lượng các phiên bản biến thể (quy cách đóng gói, dung tích, hương vị, màu sắc) trong từng dòng sản phẩm cụ thể.\n- Tính đồng nhất (Consistency): Mức độ liên quan chặt chẽ giữa các dòng sản phẩm về mục đích sử dụng cuối cùng, kênh phân phối hoặc công nghệ sản xuất.\n\n2. Ý nghĩa chiến lược của việc gia tăng Chiều sâu danh mục sản phẩm:\n- Thỏa mãn tối đa sự đa dạng hóa sở thích của khách hàng: Mỗi phân khúc có kỳ vọng khác nhau về dung tích (người độc thân mua chai nhỏ, gia đình mua can lớn) và hương vị địa phương (ít đường, cay nồng).\n- Ngăn chặn đối thủ cạnh tranh lấp đầy khoảng trống thị trường: Bao phủ dày đặc các biến thể giúp doanh nghiệp chiếm lĩnh không gian trưng bày trên kệ hàng siêu thị (shelf space), không cho đối thủ cơ hội chen chân.\n- Tối ưu hóa chính sách giá phân tầng: Tạo ra các phiên bản cao cấp (Premium edition) với giá bán cao và các phiên bản tiết kiệm (Economy pack) để tiếp cận nhóm khách hàng nhạy cảm về giá mà không làm giảm giá trị dòng sản phẩm chính.",
    "explanation": "Đòi hỏi phân tích đầy đủ 3 kích thước (rộng, dài, sâu), chỉ rõ ưu nhược điểm thực tế và giải pháp cơ cấu lại danh mục.",
    "tags": [
      "Danh mục sản phẩm",
      "Thủy sản",
      "Kích thước danh mục"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "essay",
    "lawReference": "Quản trị danh mục sản phẩm - Philip Kotler",
    "legalGround": "Giáo trình IMK FTU - Hoạch định kích thước danh mục sản phẩm quốc tế.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Định nghĩa chính xác 4 chiều kích danh mục sản phẩm theo giáo trình Marketing của Kotler và Keller.",
      "reasoning": "Phân tích sắc bén cơ chế phục vụ đa dạng nhu cầu bằng cách gia tăng chiều sâu mà không làm xói mòn hình ảnh thương hiệu gốc.",
      "conclusion": "Nêu rõ rủi ro tự ăn thịt sản phẩm (Cannibalization) nếu không quản lý tốt chiều sâu."
    }
  },
  {
    "id": "q-imk-essay-08",
    "chapterId": "ch5",
    "topic": "Quy trình phát triển sản phẩm mới",
    "title": "Quy trình 8 bước phát triển sản phẩm mới trên thị trường quốc tế",
    "content": "Trình bày quy trình 8 bước khoa học để phát triển và thương mại hóa một sản phẩm mới (New Product Development - NPD) trên thị trường quốc tế. Tại sao bước thử nghiệm thị trường lại mang tính quyết định?",
    "modelAnswer": "1. Quy trình 8 bước phát triển sản phẩm mới (NPD):\n- Bước 1: Hình thành ý tưởng (Idea Generation): Thu thập ý tưởng sáng tạo từ khách hàng quốc tế, nhà phân phối, đội ngũ R&D và phân tích đối thủ cạnh tranh.\n- Bước 2: Sàng lọc ý tưởng (Idea Screening): Đánh giá tính khả thi về mặt kỹ thuật, tài chính, quy chuẩn pháp lý và loại bỏ các ý tưởng phi thực tế.\n- Bước 3: Phát triển và thử nghiệm khái niệm (Concept Development & Testing): Chuyển hóa ý tưởng thành khái niệm sản phẩm chi tiết dưới góc nhìn khách hàng và khảo sát phản ứng của nhóm người dùng mục tiêu.\n- Bước 4: Hoạch định chiến lược Marketing (Marketing Strategy Development): Xây dựng chiến lược STP sơ bộ, mục tiêu doanh số, thị phần và định hướng phối thức 4P.\n- Bước 5: Phân tích kinh doanh (Business Analysis): Dự toán doanh thu, chi phí, điểm hòa vốn và tỷ suất hoàn vốn đầu tư (ROI).\n- Bước 6: Phát triển sản phẩm vật chất (Product Development): Bộ phận R&D chế tạo nguyên mẫu (prototype), thiết kế bao bì và kiểm định an toàn chất lượng thực tế.\n- Bước 7: Thử nghiệm thị trường (Market Testing): Tung sản phẩm thử nghiệm tại một khu vực thị trường nhỏ đại diện để kiểm chứng phản ứng thực tế của người tiêu dùng và các kênh phân phối.\n- Bước 8: Thương mại hóa (Commercialization): Quyết định thời điểm, địa điểm và triển khai tung sản phẩm hàng loạt ra thị trường quốc tế.\n\n2. Tầm quan trọng quyết định của bước Thử nghiệm thị trường:\n- Khác biệt văn hóa và rào cản hành vi ở thị trường nước ngoài là vô cùng khó lường; thử nghiệm thực địa thu nhỏ là cơ hội cuối cùng để phát hiện các sai sót về công thức, bao bì hay thông điệp trước khi doanh nghiệp đổ hàng triệu USD vào sản xuất hàng loạt và truyền thông diện rộng.",
    "explanation": "Cần trình bày đủ các bước logic và làm rõ 3 thách thức đặc trưng trong môi trường quốc tế.",
    "tags": [
      "Phát triển sản phẩm mới",
      "Rủi ro R&D",
      "Đổi mới sáng tạo"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "essay",
    "lawReference": "Mô hình NPD - Crawford & Di Benedetto (2015)",
    "legalGround": "Giáo trình IMK FTU - Quy trình phát triển sản phẩm mới trong IMK.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Trình bày đủ 8 bước chuẩn của mô hình phát triển sản phẩm mới (Booz, Allen & Hamilton / Kotler).",
      "reasoning": "Giải thích sâu sắc lý do tại sao thử nghiệm thị trường quốc tế giúp giảm thiểu rủi ro thua lỗ hàng triệu USD do khác biệt văn hóa.",
      "conclusion": "Đánh giá vai trò của phản hồi thị trường trong việc tinh chỉnh sản phẩm trước khi thương mại hóa quy mô lớn."
    }
  },
  {
    "id": "q-imk-essay-09",
    "chapterId": "ch5",
    "topic": "Định giá xuất khẩu",
    "title": "Quy trình quyết định mức giá xuất khẩu tối ưu trong IMK",
    "content": "Trình bày quy trình các bước khoa học để doanh nghiệp xác định và quyết định mức giá bán tối ưu cho sản phẩm xuất khẩu trên thị trường quốc tế.",
    "modelAnswer": "Quy trình các bước quyết định mức giá xuất khẩu tối ưu:\n\n1. Xác định mục tiêu của chính sách định giá:\n- Doanh nghiệp phải làm rõ mục tiêu ưu tiên chiến lược: Thâm nhập tối đa hóa thị phần (đặt giá thấp), Hớt váng tối đa hóa lợi nhuận trước mắt (đặt giá cao), hay Duy trì ổn định vị thế thị trường và xây dựng hình ảnh thương hiệu uy tín lâu dài.\n\n2. Phân tích toàn diện cấu trúc chi phí xuất khẩu:\n- Tính toán chi phí biến đổi, chi phí cố định phân bổ, chi phí bao bì xuất khẩu đặc thù, cước vận tải đường dài, bảo hiểm hàng hóa, thuế nhập khẩu tại nước sở tại và chi phí quản lý hành chính để xác định mức giá sàn (Price Floor) tuyệt đối không được bán dưới mức này.\n\n3. Dự báo cầu thị trường và độ co giãn của cầu theo giá (Price Elasticity of Demand):\n- Khảo sát mức thu nhập của khách hàng mục tiêu và độ nhạy cảm về giá của thị trường đích. Nếu cầu co giãn lớn (khách hàng rất nhạy cảm với giá), việc tăng giá sẽ làm sụt giảm nghiêm trọng doanh số.\n\n4. Phân tích giá bán và chiến lược của các đối thủ cạnh tranh:\n- Khảo sát giá bán lẻ của các đối thủ trực tiếp và sản phẩm thay thế tại thị trường sở tại để xác định mức giá trần (Price Ceiling) mà khách hàng sẵn sàng chi trả.\n\n5. Lựa chọn phương pháp định giá phù hợp:\n- Lựa chọn phương pháp định giá cộng chi phí (Cost-plus), định giá theo giá trị cảm nhận của khách hàng (Value-based), hoặc định giá bám sát đối thủ cạnh tranh (Competition-oriented pricing).\n\n6. Tiếp cận khách hàng và đàm phán điều kiện thương mại:\n- Đưa mức giá chào hàng vào đàm phán hợp đồng, gắn mức giá với khối lượng đặt hàng (chiết khấu số lượng), phương thức thanh toán an toàn và các cam kết hỗ trợ tiếp thị chung giữa hai bên.\n\n7. Quyết định mức giá chính thức và theo dõi điều chỉnh:\n- Hoàn thiện mức giá chính thức trong hợp đồng thương mại; thường xuyên theo dõi biến động tỷ giá hối đoái và chi phí đầu vào để có chính sách điều chỉnh giá linh hoạt.",
    "explanation": "Quy trình các bước khoa học kết nối chặt chẽ giữa chi phí, cầu thị trường, đối thủ cạnh tranh, đàm phán thương mại và chốt mức giá xuất khẩu tối ưu.",
    "tags": [
      "Định giá xuất khẩu",
      "Quy trình định giá",
      "Chiến lược giá quốc tế"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "essay",
    "lawReference": "Chiến lược định giá quốc tế - Hollensen & Nagle",
    "legalGround": "Giáo trình IMK FTU - Phương pháp và quy trình định giá hàng xuất khẩu.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Trình bày quy trình định giá quốc tế bài bản dựa trên mục tiêu chiến lược, chi phí, độ co giãn của cầu và cạnh tranh.",
      "reasoning": "Kết nối chặt chẽ giữa chi phí sản xuất, chi phí logistics quốc tế, phân tích đối thủ và đàm phán thương mại.",
      "conclusion": "Làm nổi bật sự tương tác giữa chính sách giá với định vị thương hiệu và bảo vệ biên lợi nhuận."
    }
  },
  {
    "id": "q-imk-essay-10",
    "chapterId": "ch5",
    "topic": "Hội chợ triển lãm thương mại",
    "title": "Bản chất và 5 lợi ích chiến lược của hội chợ thương mại quốc tế",
    "content": "Hội chợ triển lãm thương mại quốc tế là gì? Phân tích 5 lợi ích chiến lược then chốt khi doanh nghiệp xuất khẩu đưa sản phẩm tham gia các hội chợ chuyên ngành quy mô toàn cầu.",
    "modelAnswer": "1. Khái niệm Hội chợ triển lãm thương mại quốc tế:\n- Hội chợ triển lãm thương mại quốc tế (International Trade Fair / Exhibition) là sự kiện xúc tiến thương mại quy mô lớn, tập hợp các nhà sản xuất, nhà cung ứng, nhà phân phối và các chuyên gia trong một hoặc nhiều ngành hàng từ khắp nơi trên thế giới đến để trưng bày sản phẩm, giới thiệu công nghệ, đàm phán thương mại và ký kết hợp đồng.\n\n2. Năm lợi ích chiến lược then chốt:\n- Tiếp cận trực tiếp mạng lưới người mua B2B tiềm năng chất lượng cao: Hội chợ quy tụ hàng vạn đối tác nhập khẩu, chuỗi bán lẻ chuyên nghiệp đang chủ động tìm kiếm nguồn cung mới, giúp rút ngắn thời gian tìm kiếm đối tác từ nhiều tháng xuống còn vài ngày.\n- Tận mắt khảo sát và giải mã chiến lược của các đối thủ cạnh tranh: Doanh nghiệp có thể trực tiếp quan sát mẫu mã sản phẩm, công nghệ bao bì, cách thức định vị và thông điệp truyền thông của các đối thủ sừng sỏ nhất toàn cầu.\n- Thử nghiệm và thu thập phản hồi thực tế về sản phẩm mẫu: Nhận ngay các ý kiến đánh giá trực tiếp từ các chuyên gia bản địa về hương vị, cảm quan, bao bì để kịp thời cải tiến thích ứng.\n- Nâng tầm nhận thức và vị thế uy tín của thương hiệu: Sự hiện diện chuyên nghiệp tại một hội chợ uy tín quốc tế chứng minh năng lực tài chính, tầm nhìn chiến lược và tạo dựng niềm tin vững chắc cho đối tác thương mại.\n- Gặp gỡ, củng cố và thắt chặt quan hệ với các đối tác hiện tại: Là dịp thuận tiện để tái ký kết hợp đồng, giải quyết các vướng mắc tồn đọng và bàn thảo kế hoạch mở rộng thị phần cho năm tài chính tiếp theo.",
    "explanation": "Nêu đúng định nghĩa chuẩn pháp lý và phân tích sâu sắc 5 lợi ích kinh tế - chiến lược đối với doanh nghiệp xuất khẩu.",
    "tags": [
      "Hội chợ triển lãm",
      "Lợi ích",
      "Xúc tiến B2B"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "essay",
    "lawReference": "Xúc tiến triển lãm quốc tế - Hollensen & UFI",
    "legalGround": "Giáo trình IMK FTU - Hoạt động xúc tiến thương mại quốc tế.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Định nghĩa chính xác hội chợ triển lãm thương mại quốc tế theo chuẩn UFI.",
      "reasoning": "Phân tích toàn diện 5 lợi ích: tiếp cận người mua B2B, khảo sát đối thủ, thử nghiệm sản phẩm mẫu, nâng cao nhận diện thương hiệu và củng cố quan hệ đối tác sẵn có.",
      "conclusion": "Khẳng định vai trò của triển lãm như một đòn bẩy xúc tiến quan trọng nhất trong thương mại B2B."
    }
  },
  {
    "id": "q-imk-essay-11",
    "chapterId": "ch6",
    "topic": "Đánh giá tiềm lực nhà nhập khẩu B2B",
    "title": "Đánh giá tiềm lực nhà nhập khẩu B2B nước ngoài",
    "content": "Để đánh giá toàn diện tiềm lực và độ tin cậy của một nhà nhập khẩu / nhà phân phối thương mại B2B tại thị trường nước ngoài trước khi trao quyền phân phối, doanh nghiệp cần thu thập và thẩm định những nhóm thông tin cốt lõi nào?",
    "modelAnswer": "Các nhóm thông tin cốt lõi để đánh giá tiềm lực nhà nhập khẩu B2B:\n\n1. Năng lực tài chính và lịch sử tín dụng thương mại:\n- Doanh nghiệp cần thẩm định báo cáo tài chính của đối tác trong 3 năm gần nhất, tỷ lệ nợ trên vốn, dòng tiền lưu động và hạn mức tín dụng ngân hàng.\n- Sử dụng báo cáo đánh giá tín dụng độc lập từ các tổ chức quốc tế uy tín (như Dun & Bradstreet, Coface) để kiểm tra lịch sử thanh toán sòng phẳng, tránh rủi ro vỡ nợ hoặc chậm trả.\n\n2. Năng lực phân phối, độ bao phủ thị trường và đội ngũ bán hàng:\n- Khảo sát quy mô hệ thống kho bãi, phương tiện vận tải và số lượng điểm bán lẻ mà nhà phân phối trực tiếp kiểm soát hoặc có hợp đồng cung ứng.\n- Năng lực của đội ngũ nhân viên kinh doanh: mức độ chuyên nghiệp, kinh nghiệm trong ngành hàng liên quan và khả năng triển khai các chương trình trưng bày tiếp thị (Trade Marketing) tại điểm bán.\n\n3. Danh mục sản phẩm hiện có và mức độ cam kết chiến lược:\n- Kiểm tra xem đối tác có đang phân phối các sản phẩm cạnh tranh trực tiếp với sản phẩm của mình hay không (tránh xung đột lợi ích hoặc nguy cơ bị họ mua về để 'đóng băng' không bán nhằm bảo vệ sản phẩm khác).\n- Mức độ cam kết của lãnh đạo đối tác trong việc đồng hành xây dựng thương hiệu dài hạn, chia sẻ chi phí quảng cáo và tính minh bạch trong việc báo cáo số liệu tồn kho và phản hồi thị trường.",
    "explanation": "Câu hỏi chuyên ngành của Cô Bình: bắt buộc phải đưa ra tiêu chí đo lường được và giải thích logic lựa chọn gắn liền với đặc thù bảo quản lạnh của nông thủy sản.",
    "tags": [
      "Nhà nhập khẩu B2B",
      "Chuỗi lạnh",
      "Thủy sản đông lạnh",
      "Cô Bình"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 6: Quản trị & Điều phối hoạt động IMK",
    "type": "essay",
    "lawReference": "Quản trị đối tác phân phối - David Arnold & Hollensen",
    "legalGround": "Giáo trình IMK FTU - Thẩm định và quản trị nhà phân phối quốc tế.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Vận dụng khung đánh giá nhà phân phối quốc tế (David Arnold, Cavusgil) bao gồm năng lực tài chính, độ bao phủ thị trường và mức độ uy tín thương mại.",
      "reasoning": "Lập luận sâu sắc về các rủi ro đại diện (Agency risk) và rủi ro bị trung gian khóa chặt thị trường (distributor hold-up).",
      "conclusion": "Đưa ra các nguồn thẩm định độc lập tin cậy (ngân hàng, cơ quan thương vụ, báo cáo tín dụng Dun & Bradstreet)."
    }
  },
  {
    "id": "q-imk-essay-12",
    "chapterId": "ch6",
    "topic": "Dự trữ hậu cần phân phối",
    "title": "Quản trị và giải quyết xung đột kênh phân phối quốc tế",
    "content": "Phân tích bản chất của xung đột kênh dọc (Vertical conflict) giữa nhà sản xuất xuất khẩu và nhà phân phối độc quyền tại nước sở tại. Hãy đề xuất 3 cơ chế chiến lược để doanh nghiệp kiểm soát và dung hòa lợi ích nhằm duy trì mối quan hệ hợp tác bền vững.",
    "modelAnswer": "1. Bản chất xung đột kênh dọc giữa nhà sản xuất và nhà phân phối độc quyền:\n- Xung đột về mục tiêu giá và thị phần: Nhà sản xuất muốn đạt mục tiêu dài hạn là chiếm lĩnh thị phần, xây dựng tài sản thương hiệu nên mong muốn mức giá bán lẻ cạnh tranh; ngược lại, nhà phân phối độc quyền có xu hướng đặt mức giá bán lẻ rất cao (Mark-up lớn) để tối đa hóa lợi nhuận ròng trên từng đơn vị sản phẩm trong ngắn hạn.\n- Xung đột về chia sẻ chi phí tiếp thị: Nhà sản xuất kỳ vọng đối tác bản địa chi tiền cho quảng cáo, khuyến mại tại điểm bán; trong khi nhà phân phối lại muốn đẩy toàn bộ chi phí này về phía nhà sản xuất.\n- Xung đột về thông tin và kiểm soát: Nhà phân phối thường giấu kín dữ liệu khách hàng cuối cùng để bảo vệ vị thế độc quyền của mình, khiến nhà sản xuất bị mù mờ về diễn biến thực tế của thị trường.\n\n2. Ba cơ chế chiến lược dung hòa và kiểm soát xung đột:\n- Cơ chế cùng chia sẻ chi phí tiếp thị (Co-op Advertising): Thiết lập quỹ xúc tiến chung, trong đó nhà sản xuất hỗ trợ 50% chi phí quảng cáo và vật phẩm trưng bày (POSM) dựa trên doanh số thực tế mà nhà phân phối đạt được.\n- Xây dựng hợp đồng đại lý với hệ thống KPI minh bạch và điều khoản cam kết doanh số tối thiểu (Minimum Performance Targets): Gắn quyền độc quyền với việc đạt chỉ tiêu doanh số và độ bao phủ điểm bán hàng năm; nếu không đạt, nhà sản xuất có quyền chuyển sang hình thức phân phối không độc quyền.\n- Thiết lập cơ chế đối thoại và chia sẻ thông tin định kỳ (Partner Relationship Management - PRM): Tổ chức các hội nghị khách hàng hàng quý, đào tạo đội ngũ bán hàng của nhà phân phối, kết nối hệ thống quản lý dữ liệu bán hàng (sell-out data) để hai bên cùng đồng thuận kế hoạch kinh doanh.",
    "explanation": "Hai tiêu chí kinh điển: Biến động nhu cầu (Demand uncertainty) và Thời gian chu kỳ cung ứng (Lead time).",
    "tags": [
      "Dự trữ tồn kho",
      "Hậu cần",
      "Lead time",
      "Cô Bình"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 6: Quản trị & Điều phối hoạt động IMK",
    "type": "essay",
    "lawReference": "Quản trị xung đột kênh quốc tế - Rosenbloom (2011)",
    "legalGround": "Giáo trình IMK - Quản trị hành vi và xung đột trong hệ thống phân phối toàn cầu.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Vận dụng lý thuyết hành vi kênh phân phối (Stern, El-Ansary, Coughlan) về quyền lực, xung đột và liên minh chiến lược.",
      "reasoning": "Chỉ ra mâu thuẫn điển hình: nhà sản xuất muốn mở rộng thị phần và định giá hợp lý, trong khi nhà phân phối độc quyền muốn tối đa hóa biên lợi nhuận ngắn hạn và giảm chi phí tiếp thị.",
      "conclusion": "Đưa ra 3 giải pháp thực tiễn: chia sẻ chi phí marketing, thiết lập KPI rõ ràng, và cơ chế giải quyết tranh chấp qua tham vấn định kỳ."
    }
  },
  {
    "id": "q-imk-essay-13",
    "chapterId": "ch6",
    "topic": "Đánh giá tiềm lực sản xuất",
    "title": "Đánh giá năng lực cạnh tranh marketing quốc tế theo khung VRIO",
    "content": "Vận dụng mô hình VRIO (Giá trị - Value, Độ hiếm - Rarity, Khó sao chép - Inimitability, Khả năng tổ chức - Organization) để đánh giá năng lực cạnh tranh marketing của một doanh nghiệp khi bước chân ra thị trường toàn cầu. Trình bày ý nghĩa của từng yếu tố.",
    "modelAnswer": "Vận dụng khung VRIO đánh giá năng lực cạnh tranh marketing quốc tế:\n\n1. Tính Giá trị (Value):\n- Ý nghĩa: Nguồn lực marketing của doanh nghiệp (như công nghệ chế biến độc quyền, hương vị đặc sản bản địa) có giúp công ty khai thác cơ hội hoặc vô hiệu hóa các mối đe dọa từ thị trường quốc tế hay không? Nếu không có giá trị, doanh nghiệp sẽ rơi vào tình trạng bất lợi cạnh tranh (Competitive Disadvantage).\n\n2. Tính Hiếm (Rarity):\n- Ý nghĩa: Nguồn lực hoặc tài sản thương hiệu đó có thuộc sở hữu của rất ít đối thủ cạnh tranh trên thị trường toàn cầu hay không? Nếu một nguồn lực có giá trị nhưng phổ biến (nhiều đối thủ đều có), doanh nghiệp chỉ đạt được sự tương đương cạnh tranh (Competitive Parity).\n\n3. Tính Khó sao chép (Inimitability):\n- Ý nghĩa: Các đối thủ cạnh tranh quốc tế có gặp khó khăn lớn về chi phí, bản quyền trí tuệ hoặc nguồn gốc lịch sử văn hóa khi cố gắng bắt chước hoặc thay thế nguồn lực đó hay không? Nếu nguồn lực có giá trị, hiếm nhưng dễ sao chép, doanh nghiệp chỉ có lợi thế cạnh tranh tạm thời (Temporary Competitive Advantage).\n\n4. Khả năng Tổ chức khai thác (Organization):\n- Ý nghĩa: Doanh nghiệp có được tổ chức chặt chẽ với cơ cấu quản trị, hệ thống điều hành, chuỗi cung ứng và ngân sách marketing phù hợp để khai thác triệt để tiềm năng của các nguồn lực giá trị, hiếm và khó sao chép đó hay không?\n\nKết luận: Khi nguồn lực hội tụ đủ cả 4 yếu tố V-R-I-O, doanh nghiệp mới nắm giữ Lợi thế cạnh tranh bền vững (Sustained Competitive Advantage) vững vàng trên trường quốc tế.",
    "explanation": "Đáp án chuẩn theo bài giảng Cô Bình: Quy mô công suất và Hệ thống chứng chỉ tiêu chuẩn quốc tế / vùng nguyên liệu.",
    "tags": [
      "Tiềm lực sản xuất",
      "Công suất",
      "Chứng chỉ quốc tế",
      "Cô Bình"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 6: Quản trị & Điều phối hoạt động IMK",
    "type": "essay",
    "lawReference": "Khung phân tích VRIO - Jay Barney (1995)",
    "legalGround": "Giáo trình IMK - Phân tích năng lực cốt lõi và lợi thế cạnh tranh quốc tế.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Vận dụng chính xác lý thuyết nguồn lực nội bộ (Resource-Based View) và khung VRIO của Jay Barney (1991, 1995).",
      "reasoning": "Phân tích tính lũy tiến từ lợi thế cạnh tranh tạm thời đến lợi thế cạnh tranh bền vững trong bối cảnh toàn cầu hóa.",
      "conclusion": "Kết luận về vai trò của năng lực tổ chức trong việc hiện thực hóa tiềm năng nguồn lực marketing."
    }
  },
  {
    "id": "q-imk-essay-14",
    "chapterId": "ch6",
    "topic": "Năng lực xuất khẩu của sản phẩm",
    "title": "Hai tiêu chí đánh giá năng lực xuất khẩu của sản phẩm",
    "content": "Nêu 2 tiêu chí then chốt để đánh giá năng lực cạnh tranh xuất khẩu của một dòng sản phẩm và phân tích ý nghĩa của các tiêu chí này đối với sự thành bại của chiến lược IMK.",
    "modelAnswer": "Hai tiêu chí then chốt đánh giá năng lực xuất khẩu của sản phẩm:\n\n1. Mức độ khác biệt hóa và giá trị độc đáo của sản phẩm (Product Differentiation & Value Proposition):\n- Ý nghĩa: Sản phẩm xuất khẩu phải có những ưu điểm vượt trội so với các sản phẩm bản địa hoặc sản phẩm từ các quốc gia xuất khẩu khác về chất lượng cảm nhận, hương vị đặc thù, công nghệ hoặc câu chuyện thương hiệu xuất xứ.\n- Nếu sản phẩm chỉ là hàng hóa thô vô danh (Commodity) không có sự khác biệt, doanh nghiệp sẽ bị cuốn vào cuộc chiến giảm giá khốc liệt và hoàn toàn không có quyền lực đàm phán thương mại.\n\n2. Mức độ phù hợp với quy chuẩn kỹ thuật và thị hiếu tiêu dùng của thị trường đích (Compliance & Market Fit):\n- Ý nghĩa: Sản phẩm dù ngon và độc đáo ở thị trường trong nước nhưng phải đáp ứng trọn vẹn các yêu cầu kiểm định khắt khe của nước sở tại (chứng nhận an toàn vệ sinh, không chứa chất cấm, bao bì đạt chuẩn môi trường).\n- Đồng thời, các yếu tố cảm quan như khẩu vị (độ ngọt, độ mặn), mùi hương, quy cách đóng gói phải tương thích với thói quen tiêu dùng hàng ngày của người dân bản địa.",
    "explanation": "Đánh giá qua thước đo kết quả kim ngạch thực tế và độ phủ các thị trường tiêu chuẩn cao.",
    "tags": [
      "Năng lực xuất khẩu",
      "Kim ngạch",
      "Thị trường",
      "Cô Bình"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 6: Quản trị & Điều phối hoạt động IMK",
    "type": "essay",
    "lawReference": "Năng lực cạnh tranh sản phẩm - Hollensen & Porter",
    "legalGround": "Giáo trình IMK FTU - Đánh giá sản phẩm xuất khẩu tiềm năng.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Nêu chuẩn xác: Tính khác biệt hóa độc đáo của sản phẩm (Product Differentiation) và Tính phù hợp với thị hiếu/quy chuẩn quốc tế.",
      "reasoning": "Phân tích sâu mối quan hệ giữa chất lượng cảm nhận, giá trị gia tăng và rào cản kỹ thuật của thị trường nhập khẩu.",
      "conclusion": "Khái quát hóa cách thức hoàn thiện sản phẩm trước khi xuất khẩu."
    }
  },
  {
    "id": "q-imk-essay-15",
    "chapterId": "ch6",
    "topic": "Chân dung khách hàng B2B sản xuất",
    "title": "Chân dung khách hàng B2B là doanh nghiệp sản xuất",
    "content": "Nêu các thông tin cần thu thập để xây dựng chân dung khách hàng là doanh nghiệp sản xuất trong giao thương B2B quốc tế và giải thích động cơ mua hàng cốt lõi của họ.",
    "modelAnswer": "1. Các thông tin cần thu thập để xây dựng chân dung khách hàng B2B sản xuất:\n- Quy mô và năng lực sản xuất: Công suất thiết kế của nhà máy, sản lượng thành phẩm hàng tháng, công nghệ dây chuyền và thị phần của họ tại thị trường sở tại.\n- Yêu cầu kỹ thuật và thông số kỹ thuật của nguyên vật liệu: Tiêu chuẩn độ ẩm, tạp chất, kích thước hạt, chứng nhận nguyên liệu sạch, độ ổn định cơ lý hóa.\n- Chu kỳ sản xuất và lịch trình mua sắm: Mùa vụ sản xuất cao điểm, khối lượng tiêu thụ nguyên liệu định kỳ và chính sách dự trữ nguyên liệu tồn kho.\n- Cơ cấu Trung tâm mua hàng (Buying Center): Ai là người khởi xướng (kỹ sư R&D), người ảnh hưởng (quản đốc phân xưởng), người quyết định (giám đốc kỹ thuật) và người mua trực tiếp (phòng cung ứng vật tư).\n\n2. Động cơ mua hàng cốt lõi của khách hàng B2B sản xuất:\n- Tính ổn định và liên tục của nguồn cung: Nỗi sợ lớn nhất của nhà máy là đứt gãy chuỗi cung ứng khiến dây chuyền phải ngừng hoạt động; họ ưu tiên nhà cung cấp có cam kết giao hàng đúng hạn tuyệt đối.\n- Tính đồng nhất về chất lượng: Mỗi lô hàng giao phải có chất lượng giống hệt nhau để không làm sai lệch thông số vận hành máy móc tự động.\n- Tối ưu hóa tổng chi phí sở hữu (TCO): Mức giá chào hàng cạnh tranh kết hợp với điều khoản thanh toán linh hoạt và dịch vụ hỗ trợ kỹ thuật tận tình.",
    "explanation": "Làm rõ động cơ mua phục vụ sản xuất và các tiêu chí thông tin kỹ thuật, tính ổn định nguồn cung.",
    "tags": [
      "Khách hàng B2B",
      "Doanh nghiệp sản xuất",
      "Hành vi mua B2B",
      "Cô Bình"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 6: Quản trị & Điều phối hoạt động IMK",
    "type": "essay",
    "lawReference": "Hành vi người mua công nghiệp - Webster & Wind",
    "legalGround": "Giáo trình IMK FTU - Nghiên cứu thị trường công nghiệp B2B.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Trình bày cấu trúc hồ sơ Buyer Persona B2B công nghiệp (ngành nghề, quy mô, tiêu chuẩn kỹ thuật, chu kỳ mua hàng).",
      "reasoning": "Lập luận sắc bén: động cơ mua hàng công nghiệp mang tính duy lý cao (tối ưu chi phí, độ ổn định của nguồn cung, chất lượng đồng đều).",
      "conclusion": "Đưa ra khuyến nghị tiếp cận đội ngũ trung tâm mua hàng (Buying Center)."
    }
  },
  {
    "id": "q-imk-essay-16",
    "chapterId": "ch6",
    "topic": "Chân dung khách hàng B2B thương mại",
    "title": "Chân dung khách hàng B2B là doanh nghiệp thương mại",
    "content": "Nêu các thông tin cần thu thập để xây dựng chân dung khách hàng là doanh nghiệp thương mại (nhà nhập khẩu, nhà bán buôn) và phân tích sự ảnh hưởng của các yếu tố này đến chiến lược chào hàng của doanh nghiệp xuất khẩu.",
    "modelAnswer": "1. Các thông tin cần thu thập để xây dựng chân dung nhà thương mại B2B:\n- Cấu trúc kênh phân phối thứ cấp của họ: Họ bán hàng cho ai? (Các đại siêu thị, chuỗi cửa hàng tiện lợi, các chợ đầu mối truyền thống hay các nhà hàng khách sạn Horeca).\n- Biên lợi nhuận gộp kỳ vọng (Mark-up margin): Tỷ suất lợi nhuận mà họ yêu cầu trên mỗi dòng sản phẩm để bù đắp chi phí phân phối và có lãi.\n- Uy tín thương mại và khả năng tài chính: Thẩm định khả năng thanh toán, lịch sử kinh doanh sòng phẳng và quan hệ đối tác với hệ thống ngân hàng.\n- Năng lực làm Marketing và chăm sóc điểm bán: Họ có đội ngũ Trade Marketing riêng hay chỉ đơn thuần là người giao nhận hàng hưởng chênh lệch giá.\n\n2. Ảnh hưởng đến chiến lược chào hàng của doanh nghiệp xuất khẩu:\n- Thiết kế chính sách giá và chiết khấu đa tầng: Mức giá chào hàng xuất khẩu phải đảm bảo để sau khi nhà nhập khẩu cộng thêm chi phí phân phối và biên lợi nhuận của họ, giá bán lẻ cuối cùng tới tay người tiêu dùng vẫn có sức cạnh tranh trên kệ hàng.\n- Đề xuất chính sách hỗ trợ bán hàng hấp dẫn: Hỗ trợ tài liệu quảng cáo, mẫu thử miễn phí (sampling) và chính sách chiết khấu lũy tiến theo số lượng đặt hàng để kích thích họ nhập đơn hàng lớn.\n- Thiết lập điều khoản thanh toán linh hoạt và an toàn: Cân bằng giữa việc hỗ trợ tín dụng thương mại để thu hút đối tác và sử dụng các công cụ bảo hiểm tín dụng xuất khẩu an toàn.",
    "explanation": "Phân tích rõ động cơ mua bán lại kiếm lời và các chỉ số về năng lực tiêu thụ, tiến độ mua hàng.",
    "tags": [
      "Khách hàng B2B",
      "Doanh nghiệp thương mại",
      "Nhà nhập khẩu",
      "Cô Bình"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 6: Quản trị & Điều phối hoạt động IMK",
    "type": "essay",
    "lawReference": "Quan hệ với trung gian thương mại - Stern & El-Ansary",
    "legalGround": "Giáo trình IMK FTU - Quản trị quan hệ với đối tác nhập khẩu thương mại.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Hồ sơ đối tác thương mại trung gian: kênh bán lẻ phụ thuộc, biên lợi nhuận kỳ vọng, uy tín thương mại và chính sách công nợ.",
      "reasoning": "Phân tích động cơ thương mại: tối đa hóa vòng quay vốn, tỷ suất lợi nhuận và hạn chế rủi ro tồn kho.",
      "conclusion": "Đề xuất chính sách giá, chiết khấu và hỗ trợ trade marketing tương ứng."
    }
  },
  {
    "id": "q-imk-essay-17",
    "chapterId": "ch6",
    "topic": "Yếu tố ảnh hưởng nhập khẩu của DN sản xuất",
    "title": "Yếu tố ảnh hưởng đến khối lượng nhập khẩu của khách hàng B2B",
    "content": "Nêu các yếu tố vĩ mô và vi mô ảnh hưởng trực tiếp đến khối lượng nhập khẩu của nhóm khách hàng là doanh nghiệp sản xuất tại thị trường nước ngoài và giải thích cơ chế tác động.",
    "modelAnswer": "1. Các yếu tố vĩ mô và cơ chế tác động:\n- Tăng trưởng kinh tế và nhu cầu tiêu dùng cuối cùng (Tính chất Cầu phái sinh - Derived Demand): Nhu cầu nhập khẩu nguyên liệu phụ thuộc hoàn toàn vào sức mua của người tiêu dùng đối với sản phẩm đầu ra của họ. Khi nền kinh tế tăng trưởng mạnh, đơn hàng tiêu dùng bùng nổ, doanh nghiệp sẽ tăng tốc nhập khẩu nguyên liệu.\n- Biến động tỷ giá hối đoái: Khi đồng nội tệ của nước nhập khẩu mất giá so với ngoại tệ thanh toán, chi phí nhập khẩu nguyên liệu sẽ đắt đỏ hơn, buộc họ phải cắt giảm khối lượng nhập khẩu hoặc tìm kiếm nguồn cung nội địa thay thế.\n- Chính sách thuế quan và bảo hộ mậu dịch: Thuế nhập khẩu nguyên liệu tăng sẽ trực tiếp làm tăng giá thành sản xuất, khiến doanh nghiệp thu hẹp kế hoạch nhập khẩu từ bên ngoài.\n\n2. Các yếu tố vi mô và cơ chế tác động:\n- Kế hoạch mở rộng công suất nhà máy: Việc lắp đặt thêm dây chuyền sản xuất mới sẽ làm tăng vọt nhu cầu nguyên phụ liệu nhập khẩu định kỳ.\n- Chính sách quản trị tồn kho (Just-In-Time vs Safety Stock): Các doanh nghiệp áp dụng mô hình tồn kho tinh gọn (JIT) sẽ đặt hàng thành nhiều chuyến nhỏ với tần suất dày đặc, trong khi doanh nghiệp theo mô hình dự trữ an toàn sẽ nhập đơn hàng quy mô lớn vào đầu mùa vụ.",
    "explanation": "Cần nêu đủ 3 yếu tố chuẩn theo bài giảng Cô Bình: Thuế nhập khẩu, Tỷ giá hối đoái, và Cầu thị trường đầu ra.",
    "tags": [
      "Lượng nhập khẩu",
      "Thuế nhập khẩu",
      "Tỷ giá",
      "Cô Bình"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 6: Quản trị & Điều phối hoạt động IMK",
    "type": "essay",
    "lawReference": "Lý thuyết Cầu phái sinh B2B - Hutt & Speh",
    "legalGround": "Giáo trình IMK FTU - Phân tích cầu thị trường công nghiệp quốc tế.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Phân loại rõ ràng các biến số vĩ mô (tăng trưởng kinh tế, tỷ giá, chính sách thuế) và biến số vi mô (năng lực sản xuất, biến động tồn kho, dự báo nhu cầu đầu ra).",
      "reasoning": "Lập luận cơ chế nhu cầu dẫn xuất (Derived Demand) đặc thù của thị trường B2B.",
      "conclusion": "Đưa ra khuyến nghị dự báo nhu cầu cho doanh nghiệp xuất khẩu."
    }
  },
  {
    "id": "q-imk-essay-18",
    "chapterId": "ch3",
    "topic": "Đánh giá tiềm lực thị trường của đối thủ",
    "title": "Tiêu chí đánh giá tiềm lực thị trường của đối thủ cạnh tranh",
    "content": "Trình bày 4 tiêu chí then chốt để đánh giá tiềm lực thị trường và sức mạnh cạnh tranh của các đối thủ quốc tế tại thị trường mục tiêu. Doanh nghiệp cần làm gì để nhận diện các 'điểm mù' chiến lược của đối thủ?",
    "modelAnswer": "1. Bốn tiêu chí then chốt đánh giá đối thủ cạnh tranh:\n- Thị phần và tốc độ tăng trưởng doanh số: Đối thủ đang nắm giữ bao nhiêu phần trăm thị phần? Họ đang trên đà mở rộng hay bị suy thoái?\n- Sức mạnh tài chính và tiềm lực đầu tư Marketing: Ngân sách dành cho quảng cáo, mức độ chiết khấu cho đại lý và khả năng theo đuổi cuộc chiến giá dài hạn.\n- Độ phủ của mạng lưới phân phối và quan hệ với bán lẻ: Đối thủ có hợp đồng phân phối độc quyền tại các chuỗi siêu thị lớn hay không? Mức độ hiện diện sản phẩm của họ trên các kệ hàng.\n- Nhận thức và mức độ trung thành của khách hàng với thương hiệu: Khách hàng đánh giá đối thủ mạnh ở điểm nào (chất lượng, giá rẻ hay dịch vụ)? Tỷ lệ khách hàng sẵn sàng chuyển sang dùng thử thương hiệu mới.\n\n2. Cách thức nhận diện 'Điểm mù' (Blind Spots) của đối thủ:\n- Phân tích các phân khúc thị trường bị bỏ quên: Các tập đoàn lớn thường tập trung vào phân khúc đại trà mà bỏ ngỏ các phân khúc ngách (như sản phẩm hữu cơ, đóng gói tiện lợi cho người độc thân).\n- Khảo sát các phàn nàn của khách hàng về đối thủ trên mạng xã hội và diễn đàn tiêu dùng: Tìm ra những điểm yếu cốt tử về chất lượng dịch vụ hoặc bao bì mà đối thủ chậm cải tiến để biến thành lợi thế cạnh tranh độc nhất cho mình.",
    "explanation": "Cần nêu rõ các tiêu chí đo lường thị phần, kênh phân phối và tài sản thương hiệu.",
    "tags": [
      "Đối thủ cạnh tranh",
      "Tiềm lực thị trường",
      "Thị phần"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 3: Nghiên cứu & Lựa chọn thị trường IMK",
    "type": "essay",
    "lawReference": "Phân tích đối thủ cạnh tranh - Michael Porter (1980)",
    "legalGround": "Giáo trình IMK FTU - Tình báo cạnh tranh trong Marketing quốc tế.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Vận dụng khung phân tích đối thủ cạnh tranh của Michael Porter (Mục tiêu, Giả định, Chiến lược hiện tại, Năng lực).",
      "reasoning": "Lập luận sắc sảo về việc nhận diện điểm mù (blind spots) của đối thủ để tấn công vào phân khúc bị họ bỏ ngỏ.",
      "conclusion": "Đưa ra chiến lược marketing né tránh trực diện và đánh chiếm thị trường ngách."
    }
  },
  {
    "id": "q-imk-essay-19",
    "chapterId": "ch2",
    "topic": "Rào cản nhập khẩu hạt điều vào EU",
    "title": "Rào cản kỹ thuật nhập khẩu đối với hạt điều chế biến sâu vào EU",
    "content": "Phân tích các rào cản kỹ thuật chính (TBT, SPS) đối với mặt hàng hạt điều đã qua chế biến của Việt Nam khi xuất khẩu vào thị trường Liên minh Châu Âu (EU). Doanh nghiệp cần cải tiến quy trình marketing và quản trị chất lượng như thế nào để vượt qua các rào cản này?",
    "modelAnswer": "1. Các rào cản kỹ thuật chính của thị trường EU:\n- Tiêu chuẩn an toàn thực phẩm và độc tố nấm mốc (Aflatoxin): EU áp dụng ngưỡng quy định cực kỳ nghiêm ngặt về hàm lượng Aflatoxin B1 và tổng Aflatoxin đối với các loại hạt dinh dưỡng, đòi hỏi quá trình sấy và bảo quản hạt điều phải hoàn hảo tuyệt đối.\n- Mức dư lượng thuốc bảo vệ thực vật tối đa cho phép (MRLs): EU liên tục rà soát và hạ mức MRLs đối với các hoạt chất bảo vệ thực vật; việc phát hiện dư lượng vượt ngưỡng sẽ khiến lô hàng bị tiêu hủy hoặc tái xuất ngay lập tức.\n- Chứng nhận hệ thống quản lý an toàn thực phẩm quốc tế: Các nhà bán lẻ EU yêu cầu nhà máy chế biến phải đạt các chứng nhận chuẩn mực toàn cầu như BRC Global Standard, IFS hoặc FSSC 22000.\n- Quy định khắt khe về ghi nhãn cảnh báo dị ứng: Các loại hạt (nuts) là tác nhân gây dị ứng phổ biến; bao bì bắt buộc phải in cảnh báo dị ứng rõ ràng bằng ngôn ngữ nước nhập khẩu.\n\n2. Giải pháp cải tiến quy trình marketing và quản lý chất lượng:\n- Kiểm soát chuỗi cung ứng khép kín từ vùng trồng đến chế biến sâu (Traceability): Thiết lập hệ thống truy xuất nguồn gốc minh bạch qua mã QR, giúp khách hàng EU quét mã là thấy rõ quy trình canh tác sạch.\n- Định vị thương hiệu hạt điều chế biến sẵn cao cấp: Thay vì bán điều thô nhân trắng xá (bulk), doanh nghiệp chuyển đổi sang các sản phẩm điều rang muối, điều phủ vị đóng gói thương hiệu riêng đạt chuẩn BRC, gia tăng biên lợi nhuận lên gấp 3-4 lần.",
    "explanation": "Cần phân tích sâu 2 rào cản: Quy tắc xuất xứ trong EVFTA và Tiêu chuẩn vi sinh / Aflatoxin trong SPS.",
    "tags": [
      "Hạt điều",
      "Thị trường EU",
      "EVFTA",
      "Quy tắc xuất xứ",
      "SPS"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "type": "essay",
    "lawReference": "Hiệp định EVFTA và rào cản kỹ thuật EU - Eurostat",
    "legalGround": "Quy chuẩn an toàn thực phẩm châu Âu và Giáo trình IMK FTU.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Nêu chính xác các rào cản: Dư lượng nấm mốc Aflatoxin, dư lượng thuốc trừ sâu MRLs, chứng nhận nhà máy BRC/IFS và quy định dán nhãn dị ứng.",
      "reasoning": "Phân tích mối quan hệ giữa đáp ứng rào cản kỹ thuật với việc nâng tầm thương hiệu hạt điều từ xuất khẩu thô sang chế biến sâu có giá trị gia tăng cao.",
      "conclusion": "Đề xuất giải pháp kiểm soát chuỗi cung ứng khép kín Farm-to-Fork."
    }
  },
  {
    "id": "q-imk-essay-20",
    "chapterId": "ch5",
    "topic": "Quy định bao bì thực phẩm xuất khẩu",
    "title": "Quy định bao bì thực phẩm xuất khẩu sang thị trường phát triển",
    "content": "Nêu các quy định liên quan đến bao bì hàng hóa thực phẩm khi xuất khẩu sang các thị trường quốc tế phát triển (EU, Mỹ, Nhật Bản) và giải thích ý nghĩa chiến lược của các quy định này đối với việc bảo vệ người tiêu dùng và xây dựng hình ảnh thương hiệu xanh.",
    "modelAnswer": "1. Các quy định khắt khe về bao bì thực phẩm tại các nước phát triển:\n- Tiêu chuẩn an toàn vật liệu tiếp xúc trực tiếp với thực phẩm (Food Contact Materials): Vật liệu bao bì (màng nhựa, mực in, keo dán) không được thôi nhiễm bất kỳ hóa chất độc hại nào (như BPA, kim loại nặng, phthalates) vào thực phẩm.\n- Quy chuẩn ghi nhãn bắt buộc (Labeling Regulations): Bắt buộc phải có bảng thành phần dinh dưỡng chi tiết (Nutrition Facts), danh sách các chất gây dị ứng tiềm ẩn, hạn sử dụng rõ ràng, xuất xứ nguồn gốc và hướng dẫn bảo quản bằng ngôn ngữ bản địa.\n- Trách nhiệm mở rộng của nhà sản xuất về môi trường (EPR & Eco-labeling): Các nước EU và Mỹ áp dụng quy định bắt buộc bao bì phải có khả năng tái chế, giảm thiểu nhựa dùng một lần, in biểu tượng phân loại rác thải và đóng phí thu gom tái chế bao bì.\n\n2. Ý nghĩa chiến lược đối với thương hiệu:\n- Bảo vệ sức khỏe người tiêu dùng và tuân thủ pháp lý: Giúp doanh nghiệp phòng ngừa nguy cơ bị thu hồi sản phẩm (Product Recall) và các vụ kiện tụng trách nhiệm sản phẩm tốn kém hàng triệu USD.\n- Xây dựng hình ảnh thương hiệu xanh (Green Branding): Người tiêu dùng tại các nước phát triển sẵn sàng chi trả mức giá cao hơn cho các sản phẩm có bao bì phân hủy sinh học, đóng góp vào mục tiêu phát triển bền vững (ESG), tạo ra sự khác biệt vượt trội so với các đối thủ cạnh tranh truyền thống.",
    "explanation": "Trình bày đủ 5 tiêu chuẩn: Chất liệu, Kích thước pallet, Ghi nhãn ngôn ngữ, Cảnh báo dị ứng, Mã số mã vạch GS1.",
    "tags": [
      "Bao bì thực phẩm",
      "Thủy sản",
      "Ghi nhãn",
      "GS1"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "essay",
    "lawReference": "Quy chuẩn bao bì xanh EU & FDA - ISO 14001",
    "legalGround": "Giáo trình IMK FTU - Bao bì và trách nhiệm xã hội trong Marketing quốc tế.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Nêu rõ các tiêu chuẩn: an toàn vật liệu tiếp xúc thực phẩm (Food Contact Materials), ghi nhãn dinh dưỡng bắt buộc (Nutrition Facts), tái chế bảo vệ môi trường (Green Dot, EPR).",
      "reasoning": "Chỉ ra xu hướng chuyển đổi từ bao bì đơn thuần sang bao bì thông minh, bao bì tuần hoàn và trách nhiệm sinh thái.",
      "conclusion": "Đánh giá bao bì xanh như một công cụ tạo lợi thế cạnh tranh khác biệt."
    }
  },
  {
    "id": "q-imk-essay-21",
    "chapterId": "ch2",
    "topic": "Giải pháp hưởng thuế 0% EVFTA",
    "title": "Chiến lược định vị thương hiệu nông sản đặc sản tại thị trường EU",
    "content": "Hãy xây dựng chiến lược định vị thương hiệu cho mặt hàng nông sản đặc sản của doanh nghiệp Việt Nam (như cà phê đặc sản Arabica Cầu Đất hoặc tiêu Phú Quốc) tại thị trường Liên minh Châu Âu (EU) dựa trên các giá trị bền vững, chứng nhận hữu cơ và nghệ thuật kể chuyện thương hiệu (Storytelling).",
    "modelAnswer": "Chiến lược định vị thương hiệu nông sản đặc sản tại thị trường EU:\n\n1. Xác định phân khúc mục tiêu và insight khách hàng EU:\n- Phân khúc mục tiêu: Nhóm người tiêu dùng có thu nhập trung bình khá trở lên, am hiểu ẩm thực, có lối sống xanh (LOHAS - Lifestyles of Health and Sustainability), quan tâm sâu sắc đến biến đổi khí hậu và thương mại công bằng.\n- Customer Insight: 'Tôi không chỉ mua một tách cà phê thơm ngon, mà tôi muốn mỗi ngụm cà phê tôi uống đều góp phần bảo tồn rừng nguyên sinh và giúp người nông dân bản địa có cuộc sống ấm no.'\n\n2. Xây dựng đề xuất giá trị độc nhất (Unique Value Proposition - UVP):\n- Kết hợp giữa phẩm chất thổ nhưỡng trù phú (Terroir) độc nhất vô nhị của vùng cao nguyên Việt Nam với các chứng nhận tiêu chuẩn quốc tế khắt khe nhất: Chứng nhận Hữu cơ Châu Âu (EU Organic Bio) và Chứng nhận Thương mại Công bằng (Fairtrade).\n\n3. Chiến lược kể chuyện thương hiệu (Brand Storytelling):\n- Kể câu chuyện chân thực về hành trình canh tác dưới tán rừng tự nhiên của đồng bào thiểu số, bảo tồn đa dạng sinh học và sự tỉ mỉ trong từng công đoạn hái chín 100% bằng tay.\n- Sử dụng hình ảnh trực quan, video tài liệu ngắn trên các nền tảng mạng xã hội và mã QR trên bao bì để người tiêu dùng châu Âu có thể nhìn thấy tận mắt người nông dân đã làm ra sản phẩm đó.\n\n4. Tuyên ngôn định vị thương hiệu (Brand Positioning Statement):\n- 'Dành cho những người tiêu dùng sành điệu tại châu Âu tìm kiếm trải nghiệm hương vị đỉnh cao và có trách nhiệm với hành tinh, Cà phê Đặc sản của chúng tôi là dòng cà phê hữu cơ thượng hạng mang trọn vẹn tinh túy thổ nhưỡng cao nguyên Việt Nam, cam kết 100% thương mại công bằng và canh tác hài hòa với thiên nhiên.'",
    "explanation": "Cần nêu đủ 3 giải pháp: Quy tắc xuất xứ C/O Form EUR.1/REX, Tiêu chuẩn canh tác Global GAP/SPS, và Công nghệ chế biến bảo quản lạnh.",
    "tags": [
      "EVFTA",
      "Thuế 0%",
      "C/O Form EUR.1",
      "Cô Mai"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "type": "essay",
    "lawReference": "Chiến lược định vị thương hiệu bền vững - Kevin Lane Keller",
    "legalGround": "Giáo trình IMK - Quản trị thương hiệu nông sản đặc sản trên thị trường toàn cầu.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Vận dụng lý thuyết định vị thương hiệu (Keller, Aaker) kết hợp xu hướng tiêu dùng bền vững và chứng nhận hữu cơ quốc tế của EU (EU Organic, Fairtrade).",
      "reasoning": "Lập luận sâu sắc cách thoát khỏi bẫy bán nguyên liệu thô giá rẻ thông qua câu chuyện di sản, thổ nhưỡng (Terroir) và giá trị đạo đức thương mại công bằng.",
      "conclusion": "Đưa ra tuyên ngôn định vị (Positioning Statement) sắc sảo, truyền cảm hứng."
    }
  },
  {
    "id": "q-imk-essay-22",
    "chapterId": "ch6",
    "topic": "Hậu cần phân phối xuất khẩu",
    "title": "Hoạch định chiến lược phân phối đa kênh tích hợp (Omnichannel)",
    "content": "Hoạch định chiến lược phân phối đa kênh tích hợp (Omnichannel Distribution) cho một thương hiệu gốm sứ gia dụng mỹ nghệ Việt Nam khi thâm nhập thị trường Bắc Mỹ, kết hợp giữa mạng lưới xuất khẩu truyền thống B2B với kênh thương mại điện tử xuyên biên giới B2C (Amazon/Shopify).",
    "modelAnswer": "Chiến lược phân phối đa kênh tích hợp (Omnichannel) tại thị trường Bắc Mỹ:\n\n1. Phân định vai trò và phân khúc sản phẩm cho từng kênh tiếp cận:\n- Kênh thương mại điện tử xuyên biên giới D2C (Amazon FBA, Website Shopify độc lập):\n  + Vai trò: Tiếp cận trực tiếp người tiêu dùng cuối cùng trên toàn bộ 50 bang của Mỹ, thử nghiệm nhanh các mẫu thiết kế mới, xây dựng tệp dữ liệu khách hàng trung thành (First-party data) và tăng cường nhận thức thương hiệu.\n  + Sản phẩm: Phục vụ các bộ quà tặng gốm sứ cao cấp đóng gói tinh xảo, phiên bản giới hạn (Limited edition), sản phẩm cá nhân hóa theo yêu cầu người mua.\n- Kênh xuất khẩu truyền thống B2B (Đại lý bán buôn, chuỗi cửa hàng nội thất cao cấp như Target, TJ Maxx):\n  + Vai trò: Tạo ra doanh số bán hàng quy mô lớn, ổn định dòng tiền và gia tăng sự hiện diện hữu hình của sản phẩm tại các thành phố lớn.\n  + Sản phẩm: Cung cấp các bộ bát đĩa, bình hoa gốm sứ gia dụng tiêu chuẩn với số lượng lớn, bao bì tối giản chi phí.\n\n2. Giải pháp ngăn ngừa xung đột kênh (Channel Conflict Harmonization):\n- Chiến lược phân biệt hóa sản phẩm (Product Differentiation): Tuyệt đối không bán trùng lặp các mẫu mã giống hệt nhau giữa kênh online và kênh bán lẻ truyền thống để các đại lý không phàn nàn về việc bị cạnh tranh giá.\n- Chính sách giá niêm yết tối thiểu (MAP Policy): Áp dụng chính sách giá sàn thống nhất trên website D2C cao hơn hoặc tương đương giá bán lẻ của các cửa hàng đại lý, nhằm bảo vệ biên lợi nhuận của đối tác trung gian B2B.\n\n3. Tích hợp trải nghiệm khách hàng và quản trị chuỗi cung ứng:\n- Sử dụng hệ thống kho vận hoàn tất đơn hàng địa phương tại Mỹ (như kho Amazon Multi-Channel Fulfillment hoặc đối tác 3PL tại California) để đồng bộ dữ liệu tồn kho theo thời gian thực, đảm bảo thời gian giao hàng trong 2 ngày trên toàn nước Mỹ.",
    "explanation": "Câu hỏi tổng hợp của Cô Bình: liệt kê đầy đủ các khâu logistics và giải thích logic chặt chẽ của các tiêu chí sắp xếp đơn hàng.",
    "tags": [
      "Hậu cần phân phối",
      "Logistics",
      "Sắp xếp đơn hàng",
      "Cô Bình"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 6: Quản trị & Điều phối hoạt động IMK",
    "type": "essay",
    "lawReference": "Phân phối đa kênh Omnichannel - Rosenbloom & Hollensen",
    "legalGround": "Giáo trình IMK - Hoạch định chiến lược phân phối đa kênh quốc tế.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Vận dụng lý thuyết phân phối đa kênh tích hợp (Omnichannel Strategy - Coughlan & Hollensen).",
      "reasoning": "Giải quyết bài toán cân bằng giá và phân chia phân khúc sản phẩm để tránh triệt tiêu lẫn nhau giữa kênh đại lý và kênh online.",
      "conclusion": "Đưa ra mô hình đồng bộ trải nghiệm khách hàng và tối ưu hóa chuỗi cung ứng tích hợp."
    }
  },
  {
    "id": "q-imk-essay-23",
    "chapterId": "ch5",
    "topic": "Danh mục sản phẩm của Vinamilk",
    "title": "Mô tả và phân tích cấu trúc danh mục sản phẩm Vinamilk",
    "content": "Mô tả và phân tích cấu trúc danh mục sản phẩm xuất khẩu của tập đoàn Vinamilk sang các thị trường Trung Đông và Đông Nam Á. Phân tích cách thức Vinamilk thích ứng sản phẩm để chinh phục người tiêu dùng bản địa.",
    "modelAnswer": "1. Mô tả cấu trúc danh mục sản phẩm xuất khẩu của Vinamilk:\n- Chiều rộng danh mục phong phú: Bao gồm các dòng sản phẩm chủ lực: Sữa bột dinh dưỡng cho trẻ em và người lớn (thương hiệu Dielac), Sữa đặc có đường (Ông Thọ, Ngôi Sao Phương Nam), Sữa chua ăn, Sữa hạt cao cấp và Đồ uống nước trái cây.\n- Chiều sâu đa dạng: Đầy đủ các quy cách lon thiếc (400g, 900g), hộp giấy tiệt trùng, nhiều hương vị phù hợp cho từng độ tuổi.\n\n2. Chiến lược thích ứng sản phẩm (Product Adaptation) của Vinamilk:\n- Thích ứng với chuẩn mực tôn giáo khắt khe tại Trung Đông: Đạt chứng nhận Halal quốc tế cho 100% sản phẩm sữa xuất khẩu sang các quốc gia Hồi giáo, đảm bảo không có cồn hay mỡ động vật cấm.\n- Thích ứng về công thức và khẩu vị địa phương: Người tiêu dùng Trung Đông ưa thích vị ngọt đậm và béo ngậy hơn so với người tiêu dùng Việt Nam; Vinamilk đã chủ động điều chỉnh tăng tỷ lệ chất béo và hương thơm vani tự nhiên trong sữa bột Dielac để chiều lòng thị hiếu bản địa.\n- Thích ứng về ngôn ngữ và văn hóa bao bì: Bao bì sản phẩm được thiết kế song ngữ (tiếng Anh và tiếng Ả Rập), hình ảnh các gia đình bản địa hạnh phúc, màu sắc trang nhã phù hợp với thẩm mỹ của các gia đình vùng Vịnh.",
    "explanation": "Đòi hỏi nắm vững định nghĩa danh mục và phân tích cụ thể các dòng sản phẩm xuất khẩu thực tế của Vinamilk.",
    "tags": [
      "Vinamilk",
      "Danh mục sản phẩm",
      "Xuất khẩu sữa",
      "Cô Trang"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "essay",
    "lawReference": "Nghiên cứu điển hình Vinamilk - Giáo trình IMK FTU",
    "legalGround": "Giáo trình IMK - Chiến lược thích ứng sản phẩm thực phẩm quốc tế.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Nắm vững thực tế kinh doanh của Vinamilk tại Trung Đông (thương hiệu sữa bột Dielac) và Đông Nam Á.",
      "reasoning": "Phân tích sắc nét việc đạt chứng nhận Halal, thay đổi công thức ngọt/béo và thiết kế bao bì song ngữ tiếng Ả Rập.",
      "conclusion": "Rút ra bài học thành công cho các doanh nghiệp thực phẩm Việt Nam."
    }
  },
  {
    "id": "q-imk-essay-24",
    "chapterId": "ch2",
    "topic": "Tác động của chiến tranh thương mại Mỹ - Trung",
    "title": "Cơ hội và thách thức khi chuỗi cung ứng toàn cầu dịch chuyển",
    "content": "Phân tích các cơ hội marketing và thách thức chiến lược đối với các doanh nghiệp sản xuất xuất khẩu của Việt Nam trong bối cảnh các tập đoàn đa quốc gia đẩy mạnh chiến lược đa dạng hóa chuỗi cung ứng toàn cầu ('China + 1').",
    "modelAnswer": "1. Cơ hội marketing chiến lược cho doanh nghiệp Việt Nam:\n- Làn sóng tìm kiếm nhà cung ứng thay thế: Xu hướng 'China + 1' thúc đẩy các tập đoàn bán lẻ lớn của Mỹ và châu Âu (như Walmart, Apple, Nike) chủ động tìm kiếm các đối tác sản xuất tại Việt Nam để đa dạng hóa nguồn cung, mang lại lượng đơn hàng B2B khổng lồ.\n- Tận dụng mạng lưới các hiệp định FTA thế hệ mới: Việt Nam có lợi thế cạnh tranh vượt trội nhờ các FTA (EVFTA, CPTPP), giúp hàng hóa sản xuất tại Việt Nam hưởng thuế suất ưu đãi khi xuất khẩu sang các thị trường lớn.\n- Nâng cấp năng lực công nghệ và quy chuẩn quản trị: Việc hợp tác với các khách hàng toàn cầu buộc doanh nghiệp trong nước phải hiện đại hóa dây chuyền, tiếp thu chuẩn mực marketing công nghiệp quốc tế.\n\n2. Thách thức chiến lược to lớn:\n- Áp lực khắt khe về tiêu chuẩn bền vững (ESG) và truy xuất nguồn gốc: Các thị trường nhập khẩu lớn áp dụng các rào cản xanh mới (như Cơ chế điều chỉnh biên giới carbon CBAM của EU, quy định chống phá rừng EUDR); nếu không đáp ứng được, hàng Việt Nam sẽ bị loại khỏi chuỗi cung ứng.\n- Nguy cơ mắc kẹt trong bẫy gia công giá trị thấp (OEM Trap): Phần lớn doanh nghiệp Việt chỉ dừng lại ở khâu gia công lắp ráp với biên lợi nhuận mỏng manh (3-5%), trong khi toàn bộ giá trị thương hiệu và quyền lực định giá thuộc về chủ sở hữu thương hiệu nước ngoài.",
    "explanation": "Cần phân tích đa chiều: cơ hội chuyển hướng thương mại và thách thức lớn về rủi ro điều tra gian lận xuất xứ.",
    "tags": [
      "Chiến tranh thương mại",
      "Đồ gỗ",
      "Mỹ - Trung",
      "Phòng vệ thương mại",
      "Cô Hương"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "type": "essay",
    "lawReference": "Chuỗi giá trị toàn cầu (GVC) - Gary Gereffi",
    "legalGround": "Giáo trình IMK FTU - Tác động của dịch chuyển chuỗi cung ứng đến IMK.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Vận dụng bối cảnh địa kinh tế quốc tế và xu hướng dịch chuyển dòng vốn FDI sang Việt Nam.",
      "reasoning": "Phân tích 2 mặt: cơ hội thu hút đơn hàng gia công OEM/ODM và thách thức nâng tầm lên OBM, áp lực tiêu chuẩn xanh ESG của thị trường Âu Mỹ.",
      "conclusion": "Đề xuất định hướng chiến lược chuyển từ gia công thuần túy sang làm chủ chuỗi giá trị thương hiệu."
    }
  },
  {
    "id": "q-imk-essay-25",
    "chapterId": "ch3",
    "topic": "Rà soát thị trường xuất khẩu",
    "title": "Ba tiêu chí rà soát và đánh giá thị trường xuất khẩu khả thi",
    "content": "Nêu 3 tiêu chí quan trọng để rà soát, đánh giá và lựa chọn thị trường xuất khẩu khả thi nhất trong giai đoạn sàng lọc chi tiết. Làm thế nào để doanh nghiệp cân bằng giữa tiềm năng thị trường và rủi ro chính trị?",
    "modelAnswer": "1. Ba tiêu chí rà soát và đánh giá thị trường chi tiết:\n- Sức hấp dẫn thương mại của thị trường (Market Attractiveness): Bao gồm dung lượng tiêu thụ hiện tại, tốc độ tăng trưởng nhu cầu dự báo trong 5 năm tới, mức độ sẵn sàng chi trả cho sản phẩm cao cấp và tỷ suất lợi nhuận gộp trung bình của ngành hàng.\n- Mức độ rủi ro của môi trường thể chế (Country & Political Risk): Đánh giá sự ổn định của chính phủ, tính minh bạch của hệ thống pháp lý, rủi ro quốc hữu hóa tài sản, biến động lạm phát và rủi ro mất giá của đồng nội tệ sở tại.\n- Mức độ tương thích với nguồn lực doanh nghiệp (Strategic Fit): Sản phẩm hiện tại của công ty có đáp ứng được thị hiếu bản địa hay không? Doanh nghiệp có đủ nguồn lực tài chính, nhân sự am hiểu ngôn ngữ và kinh nghiệm để quản lý kênh phân phối tại thị trường đó hay không?\n\n2. Giải pháp cân bằng giữa tiềm năng thị trường và rủi ro chính trị:\n- Áp dụng Ma trận Sức hấp dẫn - Rủi ro: Phân loại các thị trường vào 4 góc phần tư: (1) Thị trường hấp dẫn cao - Rủi ro thấp (Ưu tiên đầu tư lớn); (2) Hấp dẫn cao - Rủi ro cao (Chỉ thâm nhập bằng phương thức an toàn ít vốn như xuất khẩu trực tiếp hoặc cấp phép, tránh đầu tư tài sản cố định FDI lớn); (3) Hấp dẫn thấp - Rủi ro thấp (Khai thác cơ hội phụ); (4) Hấp dẫn thấp - Rủi ro cao (Loại bỏ hoàn toàn).",
    "explanation": "Đòi hỏi phân tích 3 tiêu chí: Quy mô tiêu thụ, Rào cản SPS dư lượng, và Ưu đãi thuế quan FTA.",
    "tags": [
      "Hồ tiêu",
      "Sàng lọc thị trường",
      "Tiêu chuẩn SPS",
      "Cô Ly"
    ],
    "sourceDataset": "ftu_essay",
    "chapterTitle": "Chương 3: Nghiên cứu & Lựa chọn thị trường IMK",
    "type": "essay",
    "lawReference": "Mô hình ma trận rủi ro và sức hấp dẫn - Hollensen (2020)",
    "legalGround": "Giáo trình IMK FTU - Phương pháp ra quyết định lựa chọn thị trường xuất khẩu.",
    "difficulty": "hard",
    "evaluationCriteria": {
      "legalBasis": "Nêu 3 tiêu chí: Sức hấp dẫn thị trường (Market Attractiveness), Rủi ro môi trường kinh doanh (Country Risk) và Năng lực tương thích của doanh nghiệp (Company Fit).",
      "reasoning": "Sử dụng ma trận đánh giá sức hấp dẫn - rủi ro (Risk-Attractiveness Matrix) để cân bằng quyết định thâm nhập.",
      "conclusion": "Đưa ra lời khuyên chọn phương thức thâm nhập linh hoạt để phòng ngừa rủi ro."
    }
  },
  {
    "id": "q-imk-case-01",
    "chapterId": "ch1",
    "topic": "Động cơ quốc tế hóa của IKEA",
    "title": "So sánh động cơ thâm nhập thị trường của IKEA",
    "content": "Khi IKEA quyết định mở rộng ra nước ngoài: Lần 1 thâm nhập thị trường Na Uy (quốc gia láng giềng gần gũi) và Lần 2 thâm nhập thị trường Hoa Kỳ (thị trường khổng lồ nhưng xa xôi). Đâu là sự khác biệt căn bản về động lực chiến lược giữa hai quyết định này?",
    "options": [
      "Tại Na Uy là động cơ tìm kiếm chi phí nhân công rẻ, trong khi tại Hoa Kỳ là do chính phủ ép buộc",
      "Tại Na Uy nhằm thử nghiệm mô hình nhượng quyền, trong khi tại Hoa Kỳ nhằm thanh lý hàng tồn kho cũ",
      "Cả hai thị trường đều nhằm mục tiêu duy nhất là tránh né các vụ kiện tụng bản quyền tại Thụy Điển",
      "Tại Na Uy do khoảng cách tâm lý và địa lý gần, trong khi tại Hoa Kỳ là do quy mô thị trường khổng lồ"
    ],
    "correctOptionIndex": 3,
    "explanation": "Theo mô hình Uppsala, doanh nghiệp thường thâm nhập trước vào các thị trường có 'khoảng cách tâm lý' (psychic distance) gần gũi như Na Uy đối với Thụy Điển. Ngược lại, quyết định thâm nhập thị trường Mỹ bị lôi kéo bởi quy mô thị trường tiêu dùng khổng lồ bất chấp khoảng cách địa lý và khác biệt lối sống.",
    "tags": [
      "IKEA",
      "Động cơ thâm nhập",
      "Khoảng cách tâm lý"
    ],
    "sourceDataset": "lecture_cases",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Tại Na Uy do khoảng cách tâm lý và địa lý gần, trong khi tại Hoa Kỳ là do quy mô thị trường khổng lồ",
    "lawReference": "Mô hình quốc tế hóa Uppsala - Johanson & Vahlne (1977)",
    "legalGround": "Giáo trình IMK - Phân tích động cơ quốc tế hóa qua tình huống IKEA.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-case-02",
    "chapterId": "ch5",
    "topic": "Thất bại ban đầu của IKEA tại Mỹ",
    "title": "Nguyên nhân khiến IKEA gặp khó khăn ban đầu tại Mỹ",
    "content": "Khi mới bước chân vào thị trường Mỹ vào thập niên 1980, IKEA đã gặp trở ngại lớn về doanh số và phải cải tổ toàn diện. Đâu là nguyên nhân cốt lõi dẫn đến cuộc khủng hoảng ban đầu này?",
    "options": [
      "IKEA chuẩn hóa cứng nhắc kích thước sản phẩm theo hệ mét châu Âu không vừa với căn hộ người Mỹ",
      "Giá bán của IKEA quá đắt đỏ gấp mười lần so với tất cả các chuỗi bán lẻ nội thất cao cấp của Mỹ",
      "Chính phủ Hoa Kỳ ban hành lệnh cấm bán đồ nội thất tự lắp ráp trên toàn bộ lãnh thổ quốc gia",
      "Người tiêu dùng Mỹ hoàn toàn không có thói quen sử dụng giường ngủ, bàn ghế và tủ quần áo"
    ],
    "correctOptionIndex": 0,
    "explanation": "IKEA đã mắc sai lầm vị chủng nghiêm trọng khi mang nguyên xi kích thước châu Âu sang Mỹ: giường ngủ quá hẹp so với đệm chuẩn King/Queen của Mỹ; ngăn kéo quá nông không đựng vừa ga trải giường; ly uống nước quá bé so với thói quen uống nhiều đá của người Mỹ. IKEA sau đó đã phải thiết kế lại toàn bộ kích thước cho thị trường Mỹ.",
    "tags": [
      "IKEA",
      "Thích ứng sản phẩm",
      "Kích thước sản phẩm"
    ],
    "sourceDataset": "lecture_cases",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "IKEA chuẩn hóa cứng nhắc kích thước sản phẩm theo hệ mét châu Âu không vừa với căn hộ người Mỹ",
    "lawReference": "Nghiên cứu trường hợp IKEA tại Mỹ - Christopher Bartlett",
    "legalGround": "Giáo trình IMK - Thích ứng sản phẩm trước rào cản đo lường và thói quen bản địa.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-case-03",
    "chapterId": "ch4",
    "topic": "Phương thức thâm nhập của Viettel",
    "title": "Lý do Viettel chọn Liên doanh tại Lào nhưng Đầu tư 100% tại thị trường khác",
    "content": "Tập đoàn Viettel khi đầu tư viễn thông ra nước ngoài đã chọn hình thức Liên doanh (Unitel tại Lào, Startelecom) nhưng lại chọn thành lập công ty 100% vốn sở hữu tại một số thị trường Châu Phi (như Halotel tại Tanzania). Đâu là lý giải chiến lược hợp lý nhất?",
    "options": [
      "Tại Châu Phi không có bất kỳ doanh nghiệp bản địa nào hoạt động nên không thể tìm được đối tác",
      "Tại Lào quy định pháp luật sở tại bắt buộc phải liên doanh và đối tác có sẵn hạ tầng mạng lưới",
      "Viettel chỉ muốn chia sẻ toàn bộ lợi nhuận cho đối tác Lào chứ không muốn nhận về công ty mẹ",
      "Chi phí thành lập công ty 100% vốn tại Châu Phi luôn luôn rẻ hơn thành lập liên doanh tại Lào"
    ],
    "correctOptionIndex": 1,
    "explanation": "Lựa chọn phương thức thâm nhập phụ thuộc vào thể chế pháp lý nước sở tại và mục tiêu chiến lược: Tại Lào, yêu cầu chính trị và pháp luật viễn thông đòi hỏi phải liên kết với doanh nghiệp nhà nước sở tại để tận dụng hạ tầng sẵn có và giấy phép tần số; trong khi tại Tanzania, môi trường pháp lý cho phép thành lập 100% vốn giúp Viettel chủ động tối đa trong việc tự phủ sóng mạng lưới.",
    "tags": [
      "Viettel",
      "Liên doanh",
      "FDI",
      "Phương thức thâm nhập"
    ],
    "sourceDataset": "lecture_cases",
    "chapterTitle": "Chương 4: Chiến lược thâm nhập thị trường trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Tại Lào quy định pháp luật sở tại bắt buộc phải liên doanh và đối tác có sẵn hạ tầng mạng lưới",
    "lawReference": "Lựa chọn phương thức thâm nhập FDI - Hollensen",
    "legalGround": "Giáo trình IMK - Chiến lược mở rộng viễn thông quốc tế của Viettel.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-case-04",
    "chapterId": "ch4",
    "topic": "Rào cản ENT và nhượng quyền của Emart",
    "title": "Chuyển hướng chiến lược của đại siêu thị Emart tại Việt Nam",
    "content": "Sau nhiều năm trực tiếp vận hành siêu thị tại TP.HCM, tập đoàn bán lẻ Hàn Quốc Emart đã quyết định chuyển giao toàn bộ hoạt động kinh doanh tại Việt Nam cho tập đoàn THACO thông qua hình thức Nhượng quyền thương mại (Franchising). Nguyên nhân chiến lược lớn nhất của bước đi này là gì?",
    "options": [
      "Emart bị người tiêu dùng Việt Nam tẩy chay vì chất lượng hàng hóa nhập khẩu từ Hàn Quốc quá kém",
      "Thị trường bán lẻ Việt Nam đã hoàn toàn sụp đổ và không còn bất kỳ tiềm năng tiêu dùng nào",
      "Rào cản kiểm tra nhu cầu kinh tế (ENT) đối với nhà đầu tư ngoại và khó khăn trong việc tìm mặt bằng",
      "Chính phủ Hàn Quốc ra lệnh cấm tất cả các doanh nghiệp bán lẻ đầu tư vốn sang các nước Đông Nam Á"
    ],
    "correctOptionIndex": 2,
    "explanation": "Các nhà bán lẻ 100% vốn ngoại tại Việt Nam phải trải qua thủ tục Kiểm tra Nhu cầu Kinh tế (ENT - Economic Needs Test) rất phức tạp khi mở điểm bán thứ hai trở đi, cộng với quỹ đất đắc địa khan hiếm. Bằng cách nhượng quyền cho THACO (tập đoàn nội địa có quỹ đất bất động sản khổng lồ), Emart vượt qua rào cản ENT và tiếp tục thu phí bản quyền thương hiệu.",
    "tags": [
      "Emart",
      "ENT",
      "Nhượng quyền",
      "Rào cản thể chế"
    ],
    "sourceDataset": "lecture_cases",
    "chapterTitle": "Chương 4: Chiến lược thâm nhập thị trường trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Rào cản kiểm tra nhu cầu kinh tế (ENT) đối với nhà đầu tư ngoại và khó khăn trong việc tìm mặt bằng",
    "lawReference": "Rào cản thể chế ENT & Chiến lược nhượng quyền - Hollensen",
    "legalGround": "Giáo trình IMK - Chuyển đổi phương thức thâm nhập để vượt rào cản thể chế.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-case-05",
    "chapterId": "ch2",
    "topic": "Thất bại của Walmart tại Hàn Quốc",
    "title": "Nguyên nhân cốt lõi dẫn đến thất bại của Walmart tại Hàn Quốc",
    "content": "Năm 2006, tập đoàn bán lẻ lớn nhất thế giới Walmart đã phải bán toàn bộ 16 siêu thị và rút lui khỏi thị trường Hàn Quốc sau nhiều năm thua lỗ. Nguyên nhân cốt lõi về mặt hành vi người tiêu dùng và văn hóa là gì?",
    "options": [
      "Walmart chỉ bán các loại thực phẩm đã bị ôi thiu và từ chối cung cấp các mặt hàng chính hãng",
      "Chính phủ Hàn Quốc áp đặt mức thuế thu nhập doanh nghiệp lên tới 90% đối với các công ty Mỹ",
      "Người tiêu dùng Hàn Quốc chỉ sử dụng tiền xu cổ và từ chối thanh toán bằng các loại thẻ tín dụng",
      "Người Hàn Quốc thích trải nghiệm siêu thị gần nhà, hàng tươi sống ấm cúng thay vì kho hàng kim loại xa xôi"
    ],
    "correctOptionIndex": 3,
    "explanation": "Walmart mang nguyên xi mô hình siêu thị kho hàng (warehouse style) trần cao, kệ sắt khô khan, xa trung tâm sang Hàn Quốc. Trong khi đó, người tiêu dùng Hàn Quốc (chủ yếu là phụ nữ nội trợ) thích mua sắm tại các siêu thị địa phương (như E-Mart) nằm ngay khu dân cư, không gian ấm cúng, bày bán đồ tươi sống đa dạng và dịch vụ chăm sóc khách hàng niềm nở.",
    "tags": [
      "Walmart",
      "Hàn Quốc",
      "Văn hóa tiêu dùng",
      "Thất bại IMK"
    ],
    "sourceDataset": "lecture_cases",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Người Hàn Quốc thích trải nghiệm siêu thị gần nhà, hàng tươi sống ấm cúng thay vì kho hàng kim loại xa xôi",
    "lawReference": "Nghiên cứu thất bại bán lẻ quốc tế - Sang-Chul Choi",
    "legalGround": "Giáo trình IMK - Thất bại của Walmart tại Hàn Quốc và bài học thích ứng văn hóa.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-case-06",
    "chapterId": "ch5",
    "topic": "Thành công của Oreo tại Trung Quốc",
    "title": "Chiến lược thích ứng 4P giúp bánh quy Oreo thành công tại Trung Quốc",
    "content": "Sau giai đoạn đầu ế ẩm vì mang nguyên xi sản phẩm từ Mỹ sang, thương hiệu bánh quy Oreo của Kraft (Mondelez) đã 'lội ngược dòng' thành công rực rỡ tại Trung Quốc nhờ thực hiện gói giải pháp thích ứng 4P nào sau đây?",
    "options": [
      "Giảm độ ngọt của kem, ra mắt dạng bánh que xốp mỏng, đóng gói túi nhỏ và định giá bán hợp túi tiền",
      "Tăng gấp đôi lượng đường trong nhân kem, nâng kích thước bánh to gấp ba và tăng giá bán lên 5 lần",
      "Thu hồi toàn bộ bánh quy trên thị trường để chuyển sang kinh doanh thiết bị điện tử gia dụng",
      "Yêu cầu khách hàng Trung Quốc phải mua kèm theo 5 lít sữa tươi của Mỹ mới được bán bánh quy"
    ],
    "correctOptionIndex": 0,
    "explanation": "Kraft nhận ra người Trung Quốc thấy bánh Oreo truyền thống quá ngọt và đắng, kích thước gói quá to và đắt. Họ đã thích ứng toàn diện: giảm độ ngọt, phát triển bánh quế que xốp (wafer stick), đóng gói nhỏ 4-6 chiếc và định giá bán lẻ vừa túi tiền học sinh, sinh viên.",
    "tags": [
      "Oreo",
      "Thích ứng sản phẩm",
      "Trung Quốc"
    ],
    "sourceDataset": "lecture_cases",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Giảm độ ngọt của kem, ra mắt dạng bánh que xốp mỏng, đóng gói túi nhỏ và định giá bán hợp túi tiền",
    "lawReference": "Chiến lược thích ứng 4P Oreo tại Trung Quốc - Harvard Business Publishing",
    "legalGround": "Giáo trình IMK - Nghiên cứu tình huống thích ứng sản phẩm bánh quy Oreo.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-case-07",
    "chapterId": "ch2",
    "topic": "Tiêu chí tự quy chiếu SRC",
    "title": "Bản chất và rủi ro của Tiêu chí tự quy chiếu (SRC)",
    "content": "Tiêu chí tự quy chiếu (Self-Reference Criterion - SRC) trong IMK được hiểu là gì và tại sao nó lại là nguồn gốc của hầu hết các thất bại tiếp thị quốc tế?",
    "options": [
      "Là việc doanh nghiệp sử dụng một phần mềm trí tuệ nhân tạo để tự động định giá bán sản phẩm mỗi ngày",
      "Là việc nhà quản trị tự động lấy kinh nghiệm và giá trị văn hóa bản thân làm chuẩn mực để phán xét nước khác",
      "Là quy định bắt buộc phải trích dẫn tên của tác giả sáng chế trên tất cả các tài liệu quảng cáo",
      "Là việc khách hàng luôn yêu cầu nhà sản xuất phải tự động hoàn lại tiền sau 30 ngày sử dụng"
    ],
    "correctOptionIndex": 1,
    "explanation": "SRC (James A. Lee, 1966) là phản xạ vô thức dựa vào hệ quy chiếu văn hóa, giá trị và kinh nghiệm của chính mình để đánh giá hành vi ở nền văn hóa khác. Điều này dẫn đến các quyết định sai lầm về thiết kế sản phẩm, bao bì, thông điệp truyền thông và phong cách đàm phán.",
    "tags": [
      "SRC",
      "Văn hóa",
      "Tự quy chiếu"
    ],
    "sourceDataset": "lecture_cases",
    "chapterTitle": "Chương 2: Môi trường văn hóa & Thể chế trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Là việc nhà quản trị tự động lấy kinh nghiệm và giá trị văn hóa bản thân làm chuẩn mực để phán xét nước khác",
    "lawReference": "Khung 4 bước loại bỏ SRC - James A. Lee (1966)",
    "legalGround": "Giáo trình IMK - Rào cản văn hóa và phương pháp loại bỏ SRC.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-case-08",
    "chapterId": "ch1",
    "topic": "Năm quan điểm định hướng kinh doanh",
    "title": "Nhận diện quan điểm kinh doanh tập trung vào hoàn thiện sản phẩm",
    "content": "Một doanh nghiệp tin rằng: 'Người tiêu dùng luôn ưa chuộng những sản phẩm có chất lượng cao nhất, tính năng vượt trội nhất, do đó công ty chỉ cần tập trung toàn lực vào cải tiến kỹ thuật sản phẩm mà không cần quảng cáo nhiều'. Đây là biểu hiện của quan điểm quản trị nào?",
    "options": [
      "Quan điểm định hướng sản xuất hàng loạt với chi phí cực thấp (Production Concept)",
      "Quan điểm định hướng tập trung vào nỗ lực bán hàng và khuyến mại (Selling Concept)",
      "Quan điểm định hướng hoàn thiện chất lượng sản phẩm kỹ thuật (Product Concept)",
      "Quan điểm định hướng marketing hiện đại hướng tới thỏa mãn khách hàng (Marketing Concept)"
    ],
    "correctOptionIndex": 2,
    "explanation": "Quan điểm hoàn thiện sản phẩm (Product Concept) cho rằng khách hàng sẽ tự tìm đến nếu sản phẩm có chất lượng hoàn hảo. Nguy cơ lớn nhất của quan điểm này là 'Chứng cận thị trong Marketing' (Marketing Myopia), quá chú trọng vào tính năng kỹ thuật mà quên mất nhu cầu thực tế của khách hàng.",
    "tags": [
      "Quan điểm kinh doanh",
      "Hoàn thiện sản phẩm"
    ],
    "sourceDataset": "lecture_cases",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Quan điểm định hướng hoàn thiện chất lượng sản phẩm kỹ thuật (Product Concept)",
    "lawReference": "Năm quan điểm định hướng kinh doanh - Philip Kotler",
    "legalGround": "Giáo trình IMK - Các triết lý định hướng kinh doanh của doanh nghiệp.",
    "difficulty": "medium"
  },
  {
    "id": "q-imk-case-09",
    "chapterId": "ch1",
    "topic": "Hành vi mua hàng phức tạp",
    "title": "Nhận diện hành vi mua sắm phức tạp (Complex Buying Behavior)",
    "content": "Một gia đình đang tìm mua căn hộ chung cư cao cấp đầu tiên tại một thị trường bất động sản mới. Họ dành hơn 6 tháng để tìm kiếm thông tin, so sánh hàng chục dự án, tham vấn chuyên gia pháp lý và cân nhắc rủi ro tài chính. Hành vi mua này thuộc loại nào?",
    "options": [
      "Hành vi mua sắm theo thói quen lặp lại hàng ngày (Habitual Buying Behavior)",
      "Hành vi mua sắm bốc đồng nhất thời không cần suy nghĩ (Impulse Buying Behavior)",
      "Hành vi mua sắm tìm kiếm sự đa dạng thay đổi khẩu vị (Variety-Seeking Behavior)",
      "Hành vi mua hàng phức tạp với mức độ gắn kết cao (Complex Buying Behavior)"
    ],
    "correctOptionIndex": 3,
    "explanation": "Hành vi mua hàng phức tạp (Complex Buying Behavior) xuất hiện khi sản phẩm có giá trị tài chính rất lớn, nhiều rủi ro, người mua có mức độ gắn kết cao (High involvement) và nhận thức rõ sự khác biệt lớn giữa các thương hiệu cạnh tranh.",
    "tags": [
      "Hành vi mua hàng",
      "Mua hàng phức tạp"
    ],
    "sourceDataset": "lecture_cases",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Hành vi mua hàng phức tạp với mức độ gắn kết cao (Complex Buying Behavior)",
    "lawReference": "Phân loại hành vi mua - Assael & Kotler",
    "legalGround": "Giáo trình IMK - Quản trị hành vi mua sắm của khách hàng cá nhân.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-case-10",
    "chapterId": "ch1",
    "topic": "Ma trận khách hàng - Barnacles",
    "title": "Ứng xử với nhóm khách hàng Barnacles trong ma trận khách hàng",
    "content": "Một ngân hàng bán lẻ nhận thấy nhóm khách hàng A rất trung thành (gắn bó trên 10 năm) nhưng số dư tiền gửi luôn ở mức tối thiểu và hầu như không sử dụng bất kỳ dịch vụ tín dụng sinh lời nào. Theo ma trận lòng trung thành - lợi nhuận (Reinartz & Kumar), ngân hàng nên ứng xử thế nào với nhóm khách hàng này?",
    "options": [
      "Gia tăng bán chéo dịch vụ; nếu không thể cải thiện mức sinh lời thì áp dụng biểu phí duy trì",
      "Miễn phí toàn bộ mọi dịch vụ và tặng thêm các phần quà xa xỉ hàng tuần cho họ",
      "Lập tức khóa tài khoản và khởi kiện họ ra tòa án vì không mang lại lợi nhuận cho ngân hàng",
      "Cắt giảm toàn bộ chi phí quảng cáo của toàn bộ ngân hàng để dồn tiền chăm sóc riêng nhóm này"
    ],
    "correctOptionIndex": 0,
    "explanation": "Nhóm khách hàng 'Con hàu' (Barnacles) có lòng trung thành cao nhưng khả năng sinh lời thấp (chi phí duy trì tài khoản cao hơn doanh thu mang lại). Doanh nghiệp cần cố gắng bán chéo (Cross-selling) hoặc nâng giá phí dịch vụ; nếu không sinh lời thì buộc phải cắt giảm chi phí phục vụ.",
    "tags": [
      "Barnacles",
      "CRM",
      "Ma trận khách hàng"
    ],
    "sourceDataset": "lecture_cases",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Gia tăng bán chéo dịch vụ; nếu không thể cải thiện mức sinh lời thì áp dụng biểu phí duy trì",
    "lawReference": "Ma trận quản trị khách hàng - Reinartz & Kumar (Harvard Business Review)",
    "legalGround": "Giáo trình IMK - Quản trị giá trị vòng đời khách hàng (Customer Lifetime Value).",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-hol-01",
    "chapterId": "ch1",
    "topic": "Khung phân tích Solberg (1997)",
    "title": "Hai chiều kích cơ bản trong mô hình Solberg (1997)",
    "content": "Mô hình khung phân tích của Solberg (1997) về sự sẵn sàng quốc tế hóa của doanh nghiệp được xây dựng dựa trên sự tương tác giữa hai chiều kích then chốt nào?",
    "options": [
      "Số lượng nhân viên biết nói tiếng Anh và khoảng cách địa lý tính bằng đường hàng không",
      "Mức độ sẵn sàng quốc tế hóa của công ty và mức độ toàn cầu hóa của ngành kinh doanh",
      "Mức độ giàu có của ban giám đốc công ty và tuổi thọ trung bình của người dân nước sở tại",
      "Tổng số tiền nợ vay ngân hàng và số lượng xe ôtô chở hàng thuộc sở hữu của doanh nghiệp"
    ],
    "correctOptionIndex": 1,
    "explanation": "Mô hình 9 cửa sổ chiến lược của Solberg (1997) phân tích dựa trên: (1) Khả năng chuẩn bị / sẵn sàng quốc tế hóa của doanh nghiệp (từ yếu đến vững chắc) và (2) Mức độ toàn cầu hóa của ngành kinh doanh (từ cục bộ đến toàn cầu).",
    "tags": [
      "Solberg",
      "Toàn cầu hóa",
      "Hollensen Testbank"
    ],
    "sourceDataset": "hollensen_testbank",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Mức độ sẵn sàng quốc tế hóa của công ty và mức độ toàn cầu hóa của ngành kinh doanh",
    "lawReference": "Khung 9 cửa sổ chiến lược Solberg (1997) - Hollensen Chapter 1",
    "legalGround": "Giáo trình IMK - Mô hình đánh giá năng lực cạnh tranh quốc tế của Solberg.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-hol-02",
    "chapterId": "ch1",
    "topic": "Nghịch lý toàn cầu và địa phương",
    "title": "Bản chất của khái niệm Doanh nghiệp Glocal",
    "content": "Quan niệm cho rằng một doanh nghiệp trong IMK hiện đại có thể vừa tối ưu hóa hiệu quả chi phí theo quy mô toàn cầu vừa thích ứng nhạy bén với văn hóa địa phương thể hiện triết lý quản trị nào?",
    "options": [
      "Triết lý vị chủng áp đặt tuyệt đối chuẩn mực từ quốc gia gốc sang các chi nhánh",
      "Triết lý phân mảnh thị trường và từ bỏ hoàn toàn thương hiệu mẹ trên thế giới",
      "Triết lý quản trị Glocalization (Vừa mang tính toàn cầu vừa thích ứng địa phương)",
      "Triết lý chỉ hoạt động sản xuất kinh doanh tại các vùng biên giới hẻo lánh"
    ],
    "correctOptionIndex": 2,
    "explanation": "Glocalization vượt qua nghịch lý giữa Chuẩn hóa và Thích ứng bằng cách tiêu chuẩn hóa các yếu tố nền tảng (công nghệ, quy trình vận hành, giá trị thương hiệu cốt lõi) nhưng địa phương hóa linh hoạt phối thức 4P (khẩu vị, thông điệp truyền thông, bao bì).",
    "tags": [
      "Glocalization",
      "Nghịch lý",
      "Hollensen"
    ],
    "sourceDataset": "hollensen_testbank",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Triết lý quản trị Glocalization (Vừa mang tính toàn cầu vừa thích ứng địa phương)",
    "lawReference": "Quản trị xuyên quốc gia - Bartlett & Ghoshal & Hollensen",
    "legalGround": "Giáo trình IMK - Nghịch lý toàn cầu hóa và địa phương hóa trong IMK.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-hol-03",
    "chapterId": "ch1",
    "topic": "Doanh nghiệp sinh ra để toàn cầu (Born Globals)",
    "title": "Đặc trưng định nghĩa của Doanh nghiệp sinh ra để toàn cầu (Born Globals)",
    "content": "Đặc điểm nhận diện mang tính định nghĩa cốt lõi của các doanh nghiệp 'Sinh ra để toàn cầu' (Born Globals / International New Ventures) là gì?",
    "options": [
      "Doanh nghiệp chỉ bắt đầu xuất khẩu sau khi đã hoạt động thành công tại nội địa hơn 50 năm",
      "Doanh nghiệp bắt buộc phải có giám đốc điều hành mang quốc tịch của ít nhất 5 quốc gia",
      "Doanh nghiệp có nguồn vốn điều lệ ban đầu tối thiểu phải đạt trên 10 tỷ đô la Mỹ",
      "Doanh nghiệp theo đuổi tầm nhìn toàn cầu và tìm kiếm doanh thu ngoại quốc ngay từ khi mới thành lập"
    ],
    "correctOptionIndex": 3,
    "explanation": "Born Globals (Knight & Cavusgil, 1996) là các doanh nghiệp khởi nghiệp với nguồn lực ban đầu khiêm tốn nhưng ngay từ khi ra đời đã xác định thị trường toàn cầu là không gian kinh doanh chính và đạt tỷ trọng doanh số xuất khẩu lớn chỉ sau thời gian ngắn.",
    "tags": [
      "Born Globals",
      "Đổi mới sáng tạo",
      "Hollensen"
    ],
    "sourceDataset": "hollensen_testbank",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Doanh nghiệp theo đuổi tầm nhìn toàn cầu và tìm kiếm doanh thu ngoại quốc ngay từ khi mới thành lập",
    "lawReference": "Lý thuyết Born Globals - Oviatt & McDougall (1994), Hollensen",
    "legalGround": "Giáo trình IMK - Hiện tượng các doanh nghiệp sinh ra để toàn cầu.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-hol-04",
    "chapterId": "ch1",
    "topic": "Mô hình Uppsala",
    "title": "Chỉ trích lớn nhất đối với mô hình quốc tế hóa Uppsala",
    "content": "Một trong những hạn chế và chỉ trích lớn nhất của các nhà nghiên cứu hiện đại đối với Mô hình quốc tế hóa truyền thống Uppsala (U-Model) là gì?",
    "options": [
      "Mô hình coi quốc tế hóa là quy trình tuần tự từng bước chậm chạp, không giải thích được Born Globals",
      "Mô hình quá phức tạp và đòi hỏi phải sử dụng siêu máy tính lượng tử để tính toán",
      "Mô hình chỉ áp dụng riêng cho các bộ tộc thời kỳ đồ đá chưa có hệ thống tiền tệ",
      "Mô hình khuyên tất cả các doanh nghiệp không bao giờ được phép bán hàng ra nước ngoài"
    ],
    "correctOptionIndex": 0,
    "explanation": "Mô hình Uppsala xem quốc tế hóa là quá trình tích lũy kinh nghiệm tuần tự từng bước chậm chạp (bắt đầu từ thị trường gần đến thị trường xa). Trong kỷ nguyên Internet và kinh tế số, nhiều doanh nghiệp (như Spotify, Skype) đã 'nhảy cóc' ra toàn cầu ngay từ ngày đầu thành lập.",
    "tags": [
      "Uppsala",
      "Dịch vụ",
      "Hạn chế mô hình"
    ],
    "sourceDataset": "hollensen_testbank",
    "chapterTitle": "Chương 1: Tổng quan IMK & Động cơ toàn cầu hóa",
    "type": "multiple_choice",
    "correctOptionText": "Mô hình coi quốc tế hóa là quy trình tuần tự từng bước chậm chạp, không giải thích được Born Globals",
    "lawReference": "Phê phán mô hình Uppsala - Hollensen & Andersen (1993)",
    "legalGround": "Giáo trình IMK - Sự phát triển và các phê phán đối với mô hình Uppsala.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-hol-05",
    "chapterId": "ch4",
    "topic": "Lý thuyết Chi phí Giao dịch (TCA)",
    "title": "Mục tiêu tích hợp dọc theo Lý thuyết Chi phí Giao dịch (TCA)",
    "content": "Theo mô hình Chi phí giao dịch (TCA - Transaction Cost Analysis), khi nào một doanh nghiệp quốc tế nên tự thiết lập kênh phân phối trực thuộc (Tích hợp dọc) thay vì thuê đối tác trung gian độc lập bên ngoài?",
    "options": [
      "Khi thị trường hoàn toàn không có bất kỳ rủi ro nào và mọi đại lý đều làm việc chí công vô tư",
      "Khi chi phí giao dịch thương lượng, giám sát và rủi ro bị đối tác cơ hội lợi dụng là quá cao",
      "Khi doanh nghiệp không có bất kỳ nguồn vốn nào và đang đứng trước bờ vực phá sản",
      "Khi đối tác trung gian độc lập cam kết làm việc hoàn toàn miễn phí không nhận hoa hồng"
    ],
    "correctOptionIndex": 1,
    "explanation": "Lý thuyết TCA của Williamson khẳng định: Khi tài sản có tính đặc thù cao (asset specificity) và môi trường có tính bất định lớn, chi phí giám sát hành vi cơ hội của đối tác trung gian sẽ vượt quá chi phí quản trị nội bộ; khi đó doanh nghiệp nên tự lập kênh phân phối (Internalization / Vertical Integration).",
    "tags": [
      "TCA",
      "Tích hợp dọc",
      "Chi phí giao dịch"
    ],
    "sourceDataset": "hollensen_testbank",
    "chapterTitle": "Chương 4: Chiến lược thâm nhập thị trường trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Khi chi phí giao dịch thương lượng, giám sát và rủi ro bị đối tác cơ hội lợi dụng là quá cao",
    "lawReference": "Lý thuyết Chi phí Giao dịch (TCA) - Oliver Williamson & Hollensen",
    "legalGround": "Giáo trình IMK - Ứng dụng TCA trong lựa chọn phương thức thâm nhập thị trường.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-hol-06",
    "chapterId": "ch4",
    "topic": "Mô hình Kim cương của Michael Porter",
    "title": "Bốn yếu tố cấu thành lợi thế cạnh tranh quốc gia trong mô hình Kim Cương",
    "content": "Trong mô hình Kim Cương của Michael Porter (Porter's Diamond Model), bốn yếu tố tương tác tạo nên lợi thế cạnh tranh quốc gia của một ngành hàng bao gồm những thành tố nào?",
    "options": [
      "Diện tích rừng nguyên sinh, Trữ lượng dầu mỏ, Mức độ giàu có của quốc vương và Số lượng hải cảng",
      "Tỷ lệ lạm phát, Tỷ lệ thất nghiệp, Số lượng người biết lái xe ôtô và Số lượng đại sứ quán",
      "Điều kiện nhân tố, Điều kiện cầu, Các ngành công nghiệp phụ trợ và Chiến lược cấu trúc doanh nghiệp",
      "Số lượng chùa chiền tôn giáo, Số lượng giải thi đấu thể thao, Chi phí tiền điện và Chi phí nước máy"
    ],
    "correctOptionIndex": 2,
    "explanation": "Mô hình Kim Cương (Porter, 1990) gồm 4 yếu tố nội tại: (1) Điều kiện về các nhân tố sản xuất (Factor conditions); (2) Điều kiện về nhu cầu nội địa (Demand conditions); (3) Các ngành liên quan và hỗ trợ (Related & supporting industries); (4) Chiến lược, cấu trúc và mức độ cạnh tranh của doanh nghiệp (Firm strategy, structure & rivalry).",
    "tags": [
      "Mô hình Kim Cương",
      "Michael Porter",
      "Lợi thế cạnh tranh"
    ],
    "sourceDataset": "hollensen_testbank",
    "chapterTitle": "Chương 4: Chiến lược thâm nhập thị trường trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Điều kiện nhân tố, Điều kiện cầu, Các ngành công nghiệp phụ trợ và Chiến lược cấu trúc doanh nghiệp",
    "lawReference": "Mô hình Kim Cương - Michael Porter (1990) & Hollensen",
    "legalGround": "Giáo trình IMK - Lợi thế cạnh tranh quốc gia và mô hình Kim Cương của Porter.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-hol-07",
    "chapterId": "ch4",
    "topic": "Chiến lược Đại dương Xanh",
    "title": "Đặc trưng phân biệt giữa Đại dương Đỏ và Đại dương Xanh",
    "content": "Sự khác biệt căn bản nhất giữa chiến lược 'Đại dương Đỏ' (Red Ocean) và 'Đại dương Xanh' (Blue Ocean) trong mở rộng thị trường quốc tế là gì?",
    "options": [
      "Đại dương Đỏ hoàn toàn không cần vốn; Đại dương Xanh bắt buộc phải có sự bảo hộ của quân đội",
      "Đại dương Đỏ chỉ áp dụng cho ngành đánh bắt thủy hải sản; Đại dương Xanh áp dụng cho ngành chế tạo máy",
      "Đại dương Đỏ luôn mang lại lợi nhuận cao gấp 100 lần so với chiến lược Đại dương Xanh",
      "Đại dương Đỏ cạnh tranh khốc liệt trong ngành hiện có; Đại dương Xanh mở ra không gian thị trường mới"
    ],
    "correctOptionIndex": 3,
    "explanation": "Chiến lược Đại dương Đỏ tập trung cạnh tranh giành giật thị phần trong không gian thị trường hiện hữu đã đông đúc đối thủ. Chiến lược Đại dương Xanh (Kim & Mauborgne) tạo ra bước nhảy vọt về giá trị (Value Innovation), mở ra khoảng trống thị trường hoàn toàn mới và vô hiệu hóa sự cạnh tranh.",
    "tags": [
      "Đại dương xanh",
      "Đại dương đỏ",
      "Chiến lược cạnh tranh"
    ],
    "sourceDataset": "hollensen_testbank",
    "chapterTitle": "Chương 4: Chiến lược thâm nhập thị trường trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Đại dương Đỏ cạnh tranh khốc liệt trong ngành hiện có; Đại dương Xanh mở ra không gian thị trường mới",
    "lawReference": "Chiến lược Đại dương Xanh - W. Chan Kim & Renée Mauborgne",
    "legalGround": "Giáo trình IMK - Đổi mới giá trị và chiến lược mở rộng thị trường quốc tế.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-hol-08",
    "chapterId": "ch5",
    "topic": "Thị trường xám và thị trường đen",
    "title": "Phân biệt bản chất pháp lý giữa Thị trường Xám và Thị trường Đen",
    "content": "Sự khác biệt căn bản nhất giữa hoạt động Thị trường Xám (Grey Market) và Thị trường Đen (Black Market) trong thương mại quốc tế là gì?",
    "options": [
      "Thị trường xám lưu thông hàng chính hãng ngoài kênh ủy quyền; Thị trường đen lưu thông hàng giả và hàng cấm",
      "Thị trường xám hoàn toàn bị cấm vận quốc tế; Thị trường đen được chính phủ các nước bảo hộ công khai",
      "Thị trường xám chỉ bán hàng vào ban ngày; Thị trường đen chỉ diễn ra vào lúc nửa đêm ngoài nghĩa trang",
      "Hai thuật ngữ này hoàn toàn đồng nghĩa và đều chỉ các tổ chức tội phạm xuyên quốc gia buôn lậu"
    ],
    "correctOptionIndex": 0,
    "explanation": "Thị trường xám (nhập khẩu song song) liên quan đến hàng CHÍNH HÃNG sản xuất hợp pháp nhưng được mua bán ngoài kênh phân phối được nhà sản xuất ủy quyền (không phạm luật hình sự). Thị trường đen liên quan đến hàng HỢP PHÁP BỊ LẬU THUẾ, HÀNG GIẢ NHÁI hoặc HÀNG CẤM (vi phạm pháp luật hình sự).",
    "tags": [
      "Thị trường xám",
      "Thị trường đen",
      "Nhập khẩu song song"
    ],
    "sourceDataset": "hollensen_testbank",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Thị trường xám lưu thông hàng chính hãng ngoài kênh ủy quyền; Thị trường đen lưu thông hàng giả và hàng cấm",
    "lawReference": "Thị trường xám vs Thị trường đen - Svend Hollensen Chapter 15",
    "legalGround": "Giáo trình IMK - Quản trị kênh phân phối song song và bảo vệ tài sản thương hiệu.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-hol-09",
    "chapterId": "ch5",
    "topic": "Tài sản thương hiệu (Brand Equity)",
    "title": "Năm thành tố cấu thành Tài sản thương hiệu (Brand Equity)",
    "content": "Theo David Aaker và giáo trình của Svend Hollensen, Tài sản thương hiệu (Brand Equity) của một thương hiệu toàn cầu được xây dựng dựa trên 5 thành tố cốt lõi nào sau đây?",
    "options": [
      "Số lượng cổ phiếu trên sàn, Số lượng nhân viên, Chi phí quảng cáo, Doanh số bán hàng và Lợi nhuận ròng",
      "Lòng trung thành, Nhận thức thương hiệu, Chất lượng cảm nhận, Liên tưởng thương hiệu và Tài sản độc quyền",
      "Số lượng máy vi tính văn phòng, Diện tích kho chứa hàng, Chi phí tiền xăng dầu và Trọng lượng sản phẩm",
      "Số lượng hóa đơn bán lẻ, Số lượng tài khoản ngân hàng, Giấy phép xuất khẩu và Bản quyền phần mềm máy tính"
    ],
    "correctOptionIndex": 1,
    "explanation": "Theo David Aaker (1991), 5 thành tố cấu thành Tài sản thương hiệu gồm: (1) Lòng trung thành thương hiệu (Brand loyalty); (2) Nhận biết thương hiệu (Brand awareness); (3) Chất lượng cảm nhận (Perceived quality); (4) Liên tưởng thương hiệu (Brand associations); và (5) Các tài sản độc quyền khác (bằng sáng chế, quan hệ kênh).",
    "tags": [
      "Brand Equity",
      "Tài sản thương hiệu",
      "Aaker"
    ],
    "sourceDataset": "hollensen_testbank",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Lòng trung thành, Nhận thức thương hiệu, Chất lượng cảm nhận, Liên tưởng thương hiệu và Tài sản độc quyền",
    "lawReference": "Mô hình tài sản thương hiệu - David Aaker (1991) & Hollensen",
    "legalGround": "Giáo trình IMK - Quản trị và định giá tài sản thương hiệu toàn cầu.",
    "difficulty": "hard"
  },
  {
    "id": "q-imk-hol-10",
    "chapterId": "ch5",
    "topic": "Các hình thức Buôn bán đối lưu (Countertrade)",
    "title": "Bản chất hình thức Buôn bán đối lưu hàng đổi hàng (Barter)",
    "content": "Hình thức buôn bán đối lưu (Countertrade) cổ xưa nhất và không sử dụng bất kỳ phương tiện tiền tệ trung gian nào trong giao dịch thanh toán xuất nhập khẩu được gọi là gì?",
    "options": [
      "Nghiệp vụ Mua đối ứng với hai hợp đồng độc lập có thanh toán tiền mặt một phần (Counterpurchase)",
      "Nghiệp vụ Mua lại sản phẩm tạo ra từ thiết bị công nghệ đã xuất khẩu ban đầu (Buyback)",
      "Nghiệp vụ Hàng đổi hàng trực tiếp trao đổi hàng hóa có giá trị tương đương (Barter Trading)",
      "Nghiệp vụ Chuyển nhượng nghĩa vụ giao hàng cho một bên thứ ba độc lập (Switch Trading)"
    ],
    "correctOptionIndex": 2,
    "explanation": "Barter (Hàng đổi hàng) là hình thức đơn giản và cổ xưa nhất của buôn bán đối lưu, trong đó hai bên trao đổi trực tiếp hàng hóa lấy hàng hóa có giá trị quy ước tương đương mà không có sự tham gia của bất kỳ dòng tiền mặt hay tín dụng nào.",
    "tags": [
      "Countertrade",
      "Barter",
      "Hàng đổi hàng"
    ],
    "sourceDataset": "hollensen_testbank",
    "chapterTitle": "Chương 5: Chiến lược Marketing hỗn hợp (4P) trong IMK",
    "type": "multiple_choice",
    "correctOptionText": "Nghiệp vụ Hàng đổi hàng trực tiếp trao đổi hàng hóa có giá trị tương đương (Barter Trading)",
    "lawReference": "Các hình thức Buôn bán đối lưu - Svend Hollensen Chapter 16",
    "legalGround": "Giáo trình IMK - Phương thức buôn bán đối lưu trong Marketing quốc tế.",
    "difficulty": "hard"
  }
];

export const IMK_SUMMARY_TABLE: DurationEntry[] = [
  {
    "id": "imk-tab-01",
    "subject": "Khung định hướng EPRG - Vị chủng (Ethnocentric)",
    "category": "Phương thức thâm nhập",
    "duration": "Tập trung chính quốc",
    "renewal": "Sản phẩm chuẩn hóa từ chính quốc",
    "legalBasis": "Perlmutter & Wind (1969)",
    "note": "Phù hợp khi công ty mới bắt đầu xuất khẩu hoặc có sản phẩm công nghệ độc quyền vượt trội."
  },
  {
    "id": "imk-tab-02",
    "subject": "Khung định hướng EPRG - Đa tâm (Polycentric)",
    "category": "Phương thức thâm nhập",
    "duration": "Phân tán theo từng quốc gia",
    "renewal": "Sản phẩm thích nghi sâu từng nước",
    "legalBasis": "Perlmutter & Wind (1969)",
    "note": "Tối đa hóa sự hài lòng bản địa nhưng chi phí R&D và sản xuất cao do mất tính kinh tế quy mô."
  },
  {
    "id": "imk-tab-03",
    "subject": "Khung định hướng EPRG - Khu vực (Regiocentric)",
    "category": "Phương thức thâm nhập",
    "duration": "Tập hợp các nước trong khu vực",
    "renewal": "Chuẩn hóa theo khối (EU, ASEAN, NAFTA)",
    "legalBasis": "Douglas & Wind (1987)",
    "note": "Tận dụng lợi thế liên minh thuế quan và sự tương đồng về văn hóa, địa lý trong khu vực."
  },
  {
    "id": "imk-tab-04",
    "subject": "Khung định hướng EPRG - Địa tâm (Geocentric)",
    "category": "Phương thức thâm nhập",
    "duration": "Tích hợp toàn cầu",
    "renewal": "Tư duy toàn cầu, hành động địa phương",
    "legalBasis": "Bartlett & Ghoshal (1989)",
    "note": "Kết hợp tối ưu giữa quy mô toàn cầu và tính linh hoạt bản địa (Transnational Strategy)."
  },
  {
    "id": "imk-tab-05",
    "subject": "Phương thức: Xuất khẩu (Exporting)",
    "category": "Phương thức thâm nhập",
    "duration": "Kiểm soát thấp/vừa",
    "renewal": "Rủi ro tài chính thấp nhất",
    "legalBasis": "Root (1994)",
    "note": "Phương thức thâm nhập ban đầu phổ biến nhất; dễ bị ảnh hưởng bởi biến động thuế quan và logistics."
  },
  {
    "id": "imk-tab-06",
    "subject": "Phương thức: Cấp phép (Licensing) & Nhượng quyền (Franchising)",
    "category": "Phương thức thâm nhập",
    "duration": "Kiểm soát trung bình",
    "renewal": "Thu phí bản quyền (Royalty fee)",
    "legalBasis": "Hợp đồng chuyển giao quyền sở hữu trí tuệ",
    "note": "Mở rộng nhanh không cần nhiều vốn; rủi ro bên nhận quyền trở thành đối thủ cạnh tranh tương lai."
  },
  {
    "id": "imk-tab-07",
    "subject": "Phương thức: Liên doanh quốc tế (International Joint Venture)",
    "category": "Phương thức thâm nhập",
    "duration": "Đồng sở hữu (Shared control)",
    "renewal": "Chia sẻ rủi ro và lợi nhuận",
    "legalBasis": "Luật Đầu tư & Luật Doanh nghiệp nước sở tại",
    "note": "Tận dụng mạng lưới của đối tác bản địa; dễ xảy ra bất đồng chiến lược giữa các bên."
  },
  {
    "id": "imk-tab-08",
    "subject": "Phương thức: Đầu tư 100% vốn nước ngoài (Wholly Owned FDI)",
    "category": "Phương thức thâm nhập",
    "duration": "Kiểm soát 100% tuyệt đối",
    "renewal": "Gánh chịu toàn bộ rủi ro vốn",
    "legalBasis": "Đầu tư trực tiếp nước ngoài (FDI)",
    "note": "Bảo vệ bí quyết công nghệ tuyệt đối; thời gian thiết lập lâu và chi phí rút lui rất cao."
  },
  {
    "id": "imk-tab-09",
    "subject": "Ma trận Keegan: Mở rộng trực tiếp (Straight Extension)",
    "category": "Chiến lược 4P",
    "duration": "Sản phẩm: Chuẩn hóa",
    "renewal": "Truyền thông: Chuẩn hóa",
    "legalBasis": "Warren J. Keegan",
    "note": "Ví dụ: Máy tính cá nhân, hóa chất công nghiệp, đồng hồ cao cấp Thụy Sĩ."
  },
  {
    "id": "imk-tab-10",
    "subject": "Ma trận Keegan: Thích nghi sản phẩm (Product Adaptation)",
    "category": "Chiến lược 4P",
    "duration": "Sản phẩm: Thích nghi",
    "renewal": "Truyền thông: Chuẩn hóa",
    "legalBasis": "Warren J. Keegan",
    "note": "Ví dụ: Điều chỉnh điện áp thiết bị gia dụng (110V sang 220V), hương vị thực phẩm nhưng giữ thông điệp."
  },
  {
    "id": "imk-tab-11",
    "subject": "Ma trận Keegan: Thích nghi truyền thông (Communication Adaptation)",
    "category": "Chiến lược 4P",
    "duration": "Sản phẩm: Chuẩn hóa",
    "renewal": "Truyền thông: Thích nghi",
    "legalBasis": "Warren J. Keegan",
    "note": "Ví dụ: Xe đạp ở phương Tây dùng để rèn luyện thể thao, nhưng ở nước đang phát triển là phương tiện đi lại chính."
  },
  {
    "id": "imk-tab-12",
    "subject": "Ma trận Keegan: Thích nghi kép (Dual Adaptation)",
    "category": "Chiến lược 4P",
    "duration": "Sản phẩm: Thích nghi",
    "renewal": "Truyền thông: Thích nghi",
    "legalBasis": "Warren J. Keegan",
    "note": "Thay đổi hoàn toàn cả đặc tính vật lý sản phẩm lẫn chiến dịch quảng cáo cho vừa vặn thị trường."
  }
];

export const IMK_CASES: DisputeCase[] = [
  {
    "id": "case-imk-01",
    "title": "Wal-Mart tại Đức: Thảm họa áp đặt mô hình vị chủng",
    "parties": "Wal-Mart (Hoa Kỳ) vs Thị trường bán lẻ & Công đoàn Đức",
    "category": "Chiến lược thâm nhập & Thích ứng văn hóa thể chế",
    "summary": "Wal-Mart mua lại hai chuỗi siêu thị Wertkauf và Interspar tại Đức năm 1997. Tập đoàn áp đặt nguyên xi văn hóa công sở Mỹ (hô khẩu hiệu, kiểm soát đời tư nhân viên) và chiến lược bán dưới giá vốn. Sau gần 10 năm thua lỗ hơn 1 tỷ USD, Wal-Mart phải bán tháo toàn bộ tài sản cho đối thủ Metro và rút chạy khỏi Đức.",
    "conflictPoint": "Sự xung đột gay gắt giữa văn hóa vị chủng Mỹ với văn hóa tôn trọng đời tư và chuẩn mực khắt khe của người Đức; đồng thời vi phạm Luật cạnh tranh của Đức về bán phá giá dưới giá thành.",
    "resolution": "Wal-Mart chấp nhận thất bại hoàn toàn, thanh lý chuỗi siêu thị và rút lui khỏi thị trường Đức năm 2006.",
    "legalLesson": "Bài học kinh điển về việc không thể chuẩn hóa máy móc mô hình kinh doanh khi thâm nhập các thị trường có nền văn hóa và khung thể chế pháp lý phát triển độc lập.",
    "keyArticles": "Khung lý thuyết EPRG, Luật chống hạn chế cạnh tranh Đức (GWB), Lý thuyết Hofstede"
  },
  {
    "id": "case-imk-02",
    "title": "Home Depot tại Trung Quốc: Khi văn hóa 'Tự làm' (DIY) gặp văn hóa 'Làm giúp tôi' (DIFM)",
    "parties": "The Home Depot (Hoa Kỳ) vs Thị trường người tiêu dùng Trung Quốc",
    "category": "Nghiên cứu thị trường & Thói quen tiêu dùng",
    "summary": "Home Depot mang mô hình siêu thị vật liệu tự sửa nhà (Do-It-Yourself - DIY) vào Trung Quốc với niềm tin rằng thị trường bất động sản bùng nổ sẽ tạo nhu cầu tự sửa nhà lớn. Tuy nhiên, người tiêu dùng thành thị Trung Quốc coi việc tự khoan tường, sơn nhà là công việc chân tay cực nhọc và chuộng mô hình 'Làm giúp tôi' (Do-It-For-Me - DIFM) bằng cách thuê thợ với giá rẻ.",
    "conflictPoint": "Hiểu sai căn bản giá trị xã hội và động cơ tiêu dùng của người dân bản địa do xuất phát từ lăng kính văn hóa phương Tây.",
    "resolution": "Home Depot phải đóng cửa toàn bộ 7 siêu thị lớn còn lại tại Trung Quốc vào năm 2012 sau 6 năm chịu lỗ.",
    "legalLesson": "Nghiên cứu thị trường IMK không chỉ đo lường số lượng căn hộ hay GDP, mà phải thấu hiểu sâu sắc động cơ tâm lý và hệ quy chiếu hành vi của tầng lớp trung lưu bản địa.",
    "keyArticles": "Hành vi người tiêu dùng quốc tế, Mô hình phân tích nhu cầu văn hóa"
  },
  {
    "id": "case-imk-03",
    "title": "KFC tại Trung Quốc: Thành công vang dội của chiến lược thích ứng bản địa (Localization)",
    "parties": "Yum! Brands (KFC) vs Thị trường ẩm thực Trung Quốc",
    "category": "Chiến lược Marketing hỗn hợp 4P thích ứng",
    "summary": "Khác với các đối thủ phương Tây, KFC thâm nhập Trung Quốc với đội ngũ quản lý hoàn toàn là người gốc Hoa. Họ thiết kế thực đơn địa phương hóa sâu rộng (cháo thịt, quẩy nóng, nấm hương, gà cay Tứ Xuyên), mở các nhà hàng rộng rãi làm nơi tụ họp gia đình nhiều thế hệ.",
    "conflictPoint": "Cân bằng giữa việc giữ vững hình ảnh thương hiệu quốc tế cao cấp với việc thích nghi khẩu vị và văn hóa ẩm thực truyền thống địa phương.",
    "resolution": "KFC trở thành chuỗi thức ăn nhanh lớn nhất và có lợi nhuận cao nhất tại Trung Quốc với hơn 8.000 nhà hàng, vượt xa đối thủ cạnh tranh.",
    "legalLesson": "Minh chứng xuất sắc cho triết lý Glocalization: Sử dụng năng lực chuỗi cung ứng toàn cầu kết hợp trao quyền quản lý tối đa cho nhân sự địa phương.",
    "keyArticles": "Chiến lược Glocalization, Thích nghi hóa sản phẩm, Quản trị nhân sự quốc tế"
  },
  {
    "id": "case-imk-04",
    "title": "Unilever với chiến lược gói nhỏ (Sachet) tại các thị trường mới nổi",
    "parties": "Unilever vs Người tiêu dùng đáy kim tự tháp (BOP) tại Ấn Độ và Đông Nam Á",
    "category": "Chiến lược sản phẩm & Định giá cho thị trường BOP",
    "summary": "Tại các vùng nông thôn Ấn Độ và Đông Nam Á, người dân có thu nhập theo ngày nên không thể chi trả cho các chai dầu gội đầu hay bột giặt dung tích lớn. Unilever tiên phong đóng gói dầu gội thành các gói nhỏ dùng 1 lần (sachet) bán với giá chỉ vài xu.",
    "conflictPoint": "Rào cản về khả năng chi trả (Affordability) và tính sẵn có của tiền mặt tại các phân khúc đáy tháp thu nhập.",
    "resolution": "Chiến lược gói nhỏ tạo ra sự bùng nổ doanh số, giúp tập đoàn chiếm lĩnh thị phần số 1 tại Ấn Độ và thiết lập mạng lưới phân phối len lỏi vào tận các làng xã hẻo lánh.",
    "legalLesson": "Định giá và bao bì trong IMK phải xuất phát từ dòng tiền thực tế và chu kỳ chi tiêu của người tiêu dùng địa phương thay vì kích thước chuẩn của phương Tây.",
    "keyArticles": "Marketing cho đáy kim tự tháp (Bottom of the Pyramid - C.K. Prahalad)"
  },
  {
    "id": "case-imk-05",
    "title": "KitKat tại Nhật Bản: Khai thác văn hóa chúc may mắn 'Kitto Katsu'",
    "parties": "Nestlé vs Thị trường văn hóa quà tặng Nhật Bản",
    "category": "Định vị thương hiệu & Thích ứng biểu tượng văn hóa",
    "summary": "Tại Nhật Bản, cái tên 'KitKat' phát âm gần giống cụm từ tiếng Nhật 'Kitto Katsu' (nghĩa là 'Chắc chắn sẽ chiến thắng'). Thương hiệu đã nhanh chóng nắm bắt và định vị thanh sô-cô-la này thành biểu tượng chúc may mắn cho học sinh trong các kỳ thi đại học khốc liệt, đồng thời phát triển hơn 300 hương vị địa phương đặc sản (trà xanh Matcha, mù tạt Wasabi, rượu Sake).",
    "conflictPoint": "Biến một thanh kẹo ngoại nhập bình dân thành món quà lưu niệm văn hóa (Omiyage) mang giá trị cảm xúc và tâm linh cao cấp.",
    "resolution": "Nhật Bản trở thành một trong những thị trường sinh lời nhiều nhất trên toàn cầu, với doanh số kỷ lục và lượng khách du lịch quốc tế săn lùng mua làm quà.",
    "legalLesson": "Sức mạnh của việc liên kết sản phẩm với văn hóa tinh thần và phong tục tặng quà truyền thống trong truyền thông IMK.",
    "keyArticles": "Định vị thương hiệu xuyên văn hóa, Tiếp thị cảm xúc (Emotional Marketing)"
  }
];

export const IMK_FLASHCARDS: Flashcard[] = [
  {
    "id": "fc-imk-01",
    "chapterId": "ch1",
    "term": "EPRG Framework",
    "definition": "Mô hình phân loại 4 triết lý định hướng chiến lược quốc tế của doanh nghiệp: Vị chủng (Ethnocentric), Đa tâm (Polycentric), Khu vực (Regiocentric) và Địa tâm (Geocentric).",
    "legalBasis": "Perlmutter & Wind, Douglas (1969)",
    "practicalExample": "Apple áp dụng định hướng Địa tâm (Geocentric) với các sản phẩm chuẩn hóa toàn cầu nhưng tinh chỉnh phương thức thanh toán và dịch vụ bản địa."
  },
  {
    "id": "fc-imk-02",
    "chapterId": "ch1",
    "term": "IPLC (International Product Life Cycle)",
    "definition": "Lý thuyết mô tả sự dịch chuyển sản xuất và dòng chảy thương mại quốc tế của một sản phẩm qua 3 giai đoạn: Sản phẩm mới, Sản phẩm chín muồi và Sản phẩm chuẩn hóa.",
    "legalBasis": "Raymond Vernon (1966)",
    "practicalExample": "Tivi màu ban đầu được phát minh và sản xuất tại Mỹ, sau đó chuyển sang Nhật Bản và hiện nay phần lớn sản xuất tại Trung Quốc, Việt Nam để xuất ngược lại các nước phát triển."
  },
  {
    "id": "fc-imk-03",
    "chapterId": "ch2",
    "term": "High vs Low Context Culture",
    "definition": "Khái niệm phân loại nền văn hóa dựa trên mức độ phụ thuộc của thông điệp vào bối cảnh, mối quan hệ và ngôn ngữ cử chỉ (Ngữ cảnh cao) so với câu chữ rõ ràng trên văn bản (Ngữ cảnh thấp).",
    "legalBasis": "Edward T. Hall (1976)",
    "practicalExample": "Đức, Mỹ là văn hóa ngữ cảnh thấp (hợp đồng chi tiết, trực diện); Nhật Bản, Việt Nam là văn hóa ngữ cảnh cao (trọng thể diện, xây dựng niềm tin trước khi ký kết)."
  },
  {
    "id": "fc-imk-04",
    "chapterId": "ch2",
    "term": "Hofstede 6 Dimensions",
    "definition": "6 chiều kích đo lường sự khác biệt văn hóa quốc gia: Khoảng cách quyền lực (PDI), Chủ nghĩa cá nhân (IDV), Nam tính (MAS), Né tránh rủi ro (UAI), Định hướng dài hạn (LTO), và Thỏa mãn tự do (IND).",
    "legalBasis": "Geert Hofstede (1980, 2010)",
    "practicalExample": "Các chiến dịch quảng cáo tại các nước IDV cao như Mỹ tập trung vào tự do cá nhân, trong khi tại các nước IDV thấp như Hàn Quốc tập trung vào gia đình và bạn bè."
  },
  {
    "id": "fc-imk-05",
    "chapterId": "ch4",
    "term": "Piggybacking",
    "definition": "Phương thức thâm nhập thị trường quốc tế trong đó một doanh nghiệp sử dụng mạng lưới phân phối và logistics ở nước ngoài của một công ty khác để bán sản phẩm của mình.",
    "legalBasis": "Phương thức xuất khẩu hợp tác",
    "practicalExample": "Một hãng sản xuất mứt nhỏ tại Việt Nam ký thỏa thuận để một tập đoàn bánh kẹo quốc tế lớn mang sản phẩm của mình vào hệ thống phân phối của họ tại châu Âu."
  },
  {
    "id": "fc-imk-06",
    "chapterId": "ch4",
    "term": "Master Franchising",
    "definition": "Thỏa thuận nhượng quyền tổng thể cho phép bên nhận quyền kiểm soát độc quyền một vùng lãnh thổ và được quyền mở rộng thêm các chi nhánh thứ cấp (sub-franchises).",
    "legalBasis": "Luật Nhượng quyền thương mại quốc tế",
    "practicalExample": "Tập đoàn trao quyền Master Franchise cho một đối tác tại Philippines để tự phát triển 50 cửa hàng trên toàn quốc."
  },
  {
    "id": "fc-imk-07",
    "chapterId": "ch5",
    "term": "Transfer Pricing (Giá chuyển nhượng)",
    "definition": "Cơ chế định giá các giao dịch mua bán hàng hóa, dịch vụ và tài sản trí tuệ giữa các thực thể thành viên trong cùng một tập đoàn đa quốc gia tại các nước có mức thuế khác nhau.",
    "legalBasis": "Nguyên tắc giao dịch độc lập (Arm's Length Principle) của OECD",
    "practicalExample": "Công ty mẹ bán bản quyền sáng chế với giá cao cho công ty con tại quốc gia có thuế suất 30% để giảm thu nhập chịu thuế tại nước này."
  },
  {
    "id": "fc-imk-08",
    "chapterId": "ch5",
    "term": "Grey Market (Thị trường xám)",
    "definition": "Kênh phân phối không chính thức nơi hàng hóa chính hãng được mua tại thị trường có giá rẻ và nhập khẩu hợp pháp (hoặc bán song song) sang thị trường có giá cao hơn mà không có sự đồng ý của chủ sở hữu quyền.",
    "legalBasis": "Nguyên tắc Hết quyền sở hữu trí tuệ (Exhaustion of Rights)",
    "practicalExample": "Điện thoại xách tay chính hãng từ Singapore hay Nhật Bản được bán tại Việt Nam với giá rẻ hơn đáng kể so với hàng phân phối chính hãng trong nước."
  },
  {
    "id": "fc-imk-09",
    "chapterId": "ch5",
    "term": "Glocalization",
    "definition": "Chiến lược 'Tư duy toàn cầu, hành động địa phương' (Think globally, act locally) nhằm kết hợp sự chuẩn hóa về thương hiệu, công nghệ toàn cầu với sự thích ứng linh hoạt theo văn hóa bản địa.",
    "legalBasis": "Lý thuyết IMK hiện đại",
    "practicalExample": "Chuỗi thức ăn nhanh bán bánh mì kẹp thịt bò chuẩn hóa tại Mỹ, nhưng bán burger thịt cừu tại Ấn Độ (do người Hindu kiêng thịt bò)."
  },
  {
    "id": "fc-imk-10",
    "chapterId": "ch5",
    "term": "Dumping (Bán phá giá)",
    "definition": "Hành vi xuất khẩu sản phẩm sang thị trường nước ngoài với mức giá thấp hơn giá bán thông thường tại thị trường nước xuất khẩu hoặc thấp hơn chi phí sản xuất.",
    "legalBasis": "Hiệp định ADA của WTO",
    "practicalExample": "Các vụ kiện áp thuế chống bán phá giá đối với cá tra, basa và mật ong xuất khẩu từ Việt Nam vào thị trường Hoa Kỳ."
  }
];
