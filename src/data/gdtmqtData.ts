import { ChapterMeta, Question, DurationEntry, DisputeCase, Flashcard } from '../types/index.ts';

export const GDTMQT_CHAPTERS: ChapterMeta[] = [
  {
    "id": "ch1",
    "title": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "shortName": "Phương thức giao dịch",
    "description": "Giao dịch trực tiếp (Hỏi hàng, Chào hàng cố định/tự do, Hoàn giá, Chấp nhận theo CISG 1980), giao dịch qua trung gian (Đại lý, Môi giới) và các phương thức đặc biệt (Đối lưu, Tái xuất, Gia công quốc tế, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa).",
    "subtopics": [
      "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
      "Giao dịch qua trung gian (Đại lý & Môi giới)",
      "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
      "Câu hỏi ôn tập & Tự luận từ Slide Chương 1"
    ],
    "articleRange": "CISG 1980 (Đ.14–24), Luật Thương mại 2005, GATS WTO"
  },
  {
    "id": "ch2",
    "title": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "shortName": "Incoterms 2020",
    "description": "Hệ thống 11 quy tắc Incoterms® 2020 (7 quy tắc mọi phương thức: EXW, FCA, CPT, CIP, DAP, DPU, DDP; 4 quy tắc đường biển & thủy nội địa: FAS, FOB, CFR, CIF), phân định rủi ro — chi phí — bảo hiểm (ICC A/C), vận tải container và bài tập tính giá xuất nhập khẩu.",
    "subtopics": [
      "Tổng quan Incoterms (Bản chất, Phạm vi điều chỉnh, Cấu trúc, So sánh 2010 vs 2020)",
      "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
      "Bài tập tính giá, bảo hiểm, lựa chọn điều kiện Incoterms & Tình huống thực tế",
      "Bài tập tự luận chọn điều kiện Incoterms & Bảng tóm tắt 11 điều kiện",
      "Câu hỏi ôn tập & Tự luận từ Slide Chương 2"
    ],
    "articleRange": "Incoterms® 2020 (ICC Pub. No. 723), Incoterms 2010, ICC Clauses (A/B/C)"
  },
  {
    "id": "ch3",
    "title": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "shortName": "Hợp đồng & Thanh toán",
    "description": "Khái niệm, điều kiện hiệu lực của hợp đồng ngoại thương theo CISG 1980 & Luật Thương mại 2005; các điều khoản chủ yếu (Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả, Giao hàng, Thanh toán T/T, D/P, D/A, L/C theo UCP 600); Khiếu nại, Bất khả kháng và Trọng tài.",
    "subtopics": [
      "Khái niệm, Đặc điểm, Hình thức & Điều kiện hiệu lực của Hợp đồng MBHHQT",
      "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
      "Điều khoản Giao hàng & Thanh toán quốc tế (T/T, D/P, D/A, L/C, UCP 600)",
      "Khiếu nại, Bảo hành, Phạt vi phạm, Bất khả kháng & Giải quyết tranh chấp (Trọng tài/Tòa án)",
      "Bài tập Tự luận soạn thảo hợp đồng & Giải quyết tình huống (Case Studies)",
      "Câu hỏi ôn tập & Tự luận từ Slide Chương 3"
    ],
    "articleRange": "CISG 1980, UCP 600, URC 522, Luật Thương mại 2005, Luật Trọng tài TM 2010"
  },
  {
    "id": "ch4",
    "title": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "shortName": "Thực hiện HĐ & B/L",
    "description": "Quy trình tổ chức thực hiện hợp đồng xuất khẩu và nhập khẩu (xin giấy phép, thuê tàu, kiểm dịch, bảo hiểm, làm thủ tục hải quan, giao nhận tại cảng, giám định tổn thất COR/ROROC) và hệ thống chứng từ thương mại — vận tải quốc tế (B/L, Hóa đơn, C/O, Hối phiếu).",
    "subtopics": [
      "Tổ chức thực hiện hợp đồng Xuất/Nhập khẩu, Thuê tàu, Bảo hiểm & Thủ tục hải quan",
      "Chứng từ trong TMQT (Vận đơn đường biển B/L, Hóa đơn, C/O, Hối phiếu, Chứng thư giám định)",
      "Câu hỏi ôn tập & Tự luận từ Slide Chương 4 & 5"
    ],
    "articleRange": "UCP 600 (Đ.14–28), Luật Hải quan 2014, Bộ luật Hàng hải 2015, Quy tắc Hague-Visby"
  }
];

export const GDTMQT_QUESTIONS: Question[] = [
  {
    "id": "q-gdtmqt-001",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Hiệp định GATS (WTO) — Điều I:2(c)",
    "title": "Câu 1: Dịch vụ được cung cấp bởi nhà cung cấp dịch vụ của một Thành viên WTO, thông qua hiện diện thương mại, trên lãnh thổ của bất kỳ Thành viên nào khác. Phương thức cung cấp nào được đề cập ở đây?",
    "content": "Dịch vụ được cung cấp bởi nhà cung cấp dịch vụ của một Thành viên WTO, thông qua hiện diện thương mại, trên lãnh thổ của bất kỳ Thành viên nào khác. Phương thức cung cấp nào được đề cập ở đây?",
    "options": [
      "Cung cấp qua biên giới",
      "Tiêu dùng ngoài lãnh thổ",
      "Hiện diện thương mại",
      "Hiện diện của thể nhân"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Hiện diện thương mại",
    "legalGround": "Hiệp định GATS (WTO) — Điều I:2(c)",
    "explanation": "Phương thức 3 (Mode 3 — Commercial presence / Hiện diện thương mại) là việc nhà cung cấp dịch vụ của một Thành viên WTO thành lập chi nhánh, công ty con hoặc văn phòng trên lãnh thổ Thành viên khác để cung cấp dịch vụ.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "Đề 1 (VN) — Câu 23"
    ]
  },
  {
    "id": "q-gdtmqt-003",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Nghiệp vụ Ngoại thương & Logistics — Vận tải Container (FCL/LCL)",
    "title": "Câu 2: FCL — hàng nguyên container — được sử dụng khi lô hàng chiếm:",
    "content": "FCL — hàng nguyên container — được sử dụng khi lô hàng chiếm:",
    "options": [
      "hơn hai phần ba container",
      "từ một nửa container trở lên",
      "toàn bộ container",
      "ít hơn một nửa container"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "hơn hai phần ba container",
    "legalGround": "Nghiệp vụ Ngoại thương & Logistics — Vận tải Container (FCL/LCL)",
    "explanation": "Khi lô hàng chiếm hơn hai phần ba (2/3) dung tích container, doanh nghiệp thường chọn phương thức hàng nguyên container (FCL) để tiết kiệm chi phí so với cước hàng lẻ LCL và hạn chế rủi ro hư hỏng khi gom hàng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "Đề 2 (VN) — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-004",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình Giao dịch Thương mại Quốc tế — Giao dịch trực tiếp",
    "title": "Câu 3: ........ là lời đề nghị bước vào giao dịch của người mua, về mặt pháp lý không ràng buộc trách nhiệm của người mua.",
    "content": "........ là lời đề nghị bước vào giao dịch của người mua, về mặt pháp lý không ràng buộc trách nhiệm của người mua.",
    "options": [
      "Hỏi hàng",
      "Hoàn giá",
      "Chào hàng",
      "Chấp nhận"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Hỏi hàng",
    "legalGround": "Giáo trình Giao dịch Thương mại Quốc tế — Giao dịch trực tiếp",
    "explanation": "Hỏi hàng (Inquiry) là lời đề nghị bước vào giao dịch do người mua phát ra (yêu cầu báo giá, catalogue, điều kiện giao hàng...), hoàn toàn không ràng buộc trách nhiệm pháp lý đối với người mua.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-005",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 19 Khoản 3 Công ước Viên 1980 (CISG)",
    "title": "Câu 4: B gửi cho A chào hàng cố định. Trong chào hàng quy định thiết bị này được chạy thử tại cơ sở của A. A đã chấp nhận chào hàng của B trong thời hạn hiệu lực, nhưng A có thay đổi điều khoản giải quyết tranh chấp bằng trọng tài thành tòa án. Hỏi chấp nhận của A có ràng buộc B không (Công ước Viên 1980)?",
    "content": "B gửi cho A chào hàng cố định. Trong chào hàng quy định thiết bị này được chạy thử tại cơ sở của A. A đã chấp nhận chào hàng của B trong thời hạn hiệu lực, nhưng A có thay đổi điều khoản giải quyết tranh chấp bằng trọng tài thành tòa án. Hỏi chấp nhận của A có ràng buộc B không (Công ước Viên 1980)?",
    "options": [
      "Có",
      "Không"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Không",
    "legalGround": "Điều 19 Khoản 3 Công ước Viên 1980 (CISG)",
    "explanation": "Theo Điều 19(3) CISG 1980, các yếu tố liên quan đến giải quyết tranh chấp (thay đổi từ trọng tài sang tòa án) là sự thay đổi cơ bản nội dung chào hàng. Do đó, trả lời của A cấu thành một hoàn giá (counter-offer), không phải chấp nhận chào hàng và không ràng buộc B.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UFM/UEF — 64 câu GDTMQT — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-006",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "true_false",
    "lawReference": "Phân tích hiệu quả giao dịch xuất nhập khẩu — So sánh chào hàng FOB",
    "title": "Câu 5: Nếu nhà nhập khẩu nhận được 2 chào hàng theo giá FOB, nhà nhập khẩu nên chọn chào hàng có giá thấp hơn (chất lượng hàng hóa là như nhau).",
    "content": "Nếu nhà nhập khẩu nhận được 2 chào hàng theo giá FOB, nhà nhập khẩu nên chọn chào hàng có giá thấp hơn (chất lượng hàng hóa là như nhau).",
    "correctBool": false,
    "legalGround": "Phân tích hiệu quả giao dịch xuất nhập khẩu — So sánh chào hàng FOB",
    "explanation": "Sai. Khi so sánh hai chào hàng theo điều kiện FOB, nhà nhập khẩu phải quy về cùng điều kiện giao hàng tại cảng đến (tính thêm cước vận tải biển, phí bảo hiểm, thời gian giao hàng, điều kiện thanh toán) vì cảng bốc hàng khác nhau sẽ có mức cước vận chuyển khác nhau.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.1",
      "UFM/UEF — 64 câu GDTMQT — Câu 11"
    ]
  },
  {
    "id": "q-gdtmqt-007",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "true_false",
    "lawReference": "Điều 16 CISG 1980 vs Điều 389–390 Bộ luật Dân sự 2015",
    "title": "Câu 6: Quy định về thu hồi chào hàng trong CISG 1980 và Bộ luật Dân sự 2015 là khác nhau.",
    "content": "Quy định về thu hồi chào hàng trong CISG 1980 và Bộ luật Dân sự 2015 là khác nhau.",
    "correctBool": true,
    "legalGround": "Điều 16 CISG 1980 vs Điều 389–390 Bộ luật Dân sự 2015",
    "explanation": "Đúng. Theo Điều 16(1) CISG 1980, chào hàng nhìn chung có thể bị thu hồi/hủy bỏ (revoked) trước khi bên được chào gửi chấp nhận (trừ khi ghi rõ không hủy ngang); trong khi theo Điều 390 BLDS 2015, bên đề nghị chỉ được hủy bỏ đề nghị nếu đã nêu rõ quyền hủy bỏ này trong đề nghị.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.1",
      "UFM/UEF — 64 câu GDTMQT — Câu 22"
    ]
  },
  {
    "id": "q-gdtmqt-008",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 392–393 Bộ luật Dân sự 2015",
    "title": "Câu 7: B gửi cho A chào hàng cố định. Trong chào hàng quy định thiết bị này được chạy thử tại cơ sở của A. A đã chấp nhận chào hàng của B trong thời hạn hiệu lực, nhưng A có thay đổi điều khoản giải quyết tranh chấp bằng trọng tài thành tòa án. Hỏi chấp nhận của A có ràng buộc B không (Bộ luật Dân sự 2015)?",
    "content": "B gửi cho A chào hàng cố định. Trong chào hàng quy định thiết bị này được chạy thử tại cơ sở của A. A đã chấp nhận chào hàng của B trong thời hạn hiệu lực, nhưng A có thay đổi điều khoản giải quyết tranh chấp bằng trọng tài thành tòa án. Hỏi chấp nhận của A có ràng buộc B không (Bộ luật Dân sự 2015)?",
    "options": [
      "Không",
      "Có"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Không",
    "legalGround": "Điều 392–393 Bộ luật Dân sự 2015",
    "explanation": "Không. Theo Điều 393 BLDS 2015, chấp nhận đề nghị giao kết hợp đồng phải là sự chấp nhận toàn bộ nội dung đề nghị. Việc A sửa đổi điều khoản giải quyết tranh chấp làm phát sinh một đề nghị mới (Điều 392), không ràng buộc B.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UFM/UEF — 64 câu GDTMQT — Câu 25"
    ]
  },
  {
    "id": "q-gdtmqt-009",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "true_false",
    "lawReference": "Điều 14–18 CISG 1980 & Giáo trình GDTMQT",
    "title": "Câu 8: Nếu người mua chấp nhận chào hàng của người bán thì hợp đồng được hình thành.",
    "content": "Nếu người mua chấp nhận chào hàng của người bán thì hợp đồng được hình thành.",
    "correctBool": false,
    "legalGround": "Điều 14–18 CISG 1980 & Giáo trình GDTMQT",
    "explanation": "Sai. Hợp đồng chỉ được hình thành khi người mua chấp nhận vô điều kiện một chào hàng cố định (firm offer) còn trong thời hạn hiệu lực. Nếu đó là chào hàng tự do (free offer), sự chấp nhận của người mua chưa tự động làm phát sinh hợp đồng.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.1",
      "UFM/UEF — 64 câu GDTMQT — Câu 35"
    ]
  },
  {
    "id": "q-gdtmqt-010",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 16 Khoản 1 Công ước Viên 1980 (CISG)",
    "title": "Câu 9: Theo CISG 1980, chào hàng có thể thu hồi nếu:",
    "content": "Theo CISG 1980, chào hàng có thể thu hồi nếu:",
    "options": [
      "Thông báo về việc thu hồi chào hàng đó tới nơi người được chào hàng trước khi người này gửi chấp nhận chào hàng",
      "Thông báo về việc thu hồi chào hàng đó tới nơi người được chào hàng trước khi nhận được chào hàng",
      "Thông báo về việc thu hồi chào hàng đó tới nơi trước hoặc cùng lúc với chào hàng",
      "Không thể thu hồi chào hàng"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Thông báo về việc thu hồi chào hàng đó tới nơi người được chào hàng trước khi người này gửi chấp nhận chào hàng",
    "legalGround": "Điều 16 Khoản 1 Công ước Viên 1980 (CISG)",
    "explanation": "Theo Điều 16(1) CISG 1980, cho đến khi hợp đồng được giao kết, chào hàng có thể bị hủy bỏ/thu hồi (revoked) nếu thông báo về việc thu hồi đó tới nơi người được chào hàng trước khi người này gửi đi chấp nhận chào hàng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UFM/UEF — 64 câu GDTMQT — Câu 60"
    ]
  },
  {
    "id": "q-gdtmqt-011",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 14 Khoản 1 Công ước Viên 1980 (CISG)",
    "title": "Câu 10: Theo CISG 1980, một chào hàng được coi là đủ chính xác và ràng buộc người phát ra thì nội dung phải bao gồm:",
    "content": "Theo CISG 1980, một chào hàng được coi là đủ chính xác và ràng buộc người phát ra thì nội dung phải bao gồm:",
    "options": [
      "Tên hàng, số lượng, chất lượng, giá cả, thanh toán",
      "Tên hàng, số lượng, giá cả, giao hàng, thanh toán",
      "Tên hàng, số lượng, giá cả",
      "Tên hàng, chất lượng, giá cả, giao hàng"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Tên hàng, số lượng, giá cả",
    "legalGround": "Điều 14 Khoản 1 Công ước Viên 1980 (CISG)",
    "explanation": "Theo Điều 14(1) CISG 1980, một đề nghị được coi là đủ chính xác nếu nó nêu rõ hàng hóa (tên hàng) và ấn định một cách trực tiếp hay gián tiếp số lượng và giá cả, hoặc quy định thể thức xác định những yếu tố này.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UFM/UEF — 64 câu GDTMQT — Câu 63"
    ]
  },
  {
    "id": "q-gdtmqt-012",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 19(3) CISG 1980 & Điều 392–393 BLDS 2015",
    "title": "Câu 11: A gửi cho B chấp nhận chào hàng có nội dung: “Đồng ý với toàn bộ nội dung chào hàng của bên B ngoại trừ việc thay đổi điều kiện cơ sở giao hàng FOB Tan Son Nhat Airport Incoterms 2020 sang FCA Tan Son Nhat Airport Incoterms 2020”.",
    "content": "A gửi cho B chấp nhận chào hàng có nội dung: “Đồng ý với toàn bộ nội dung chào hàng của bên B ngoại trừ việc thay đổi điều kiện cơ sở giao hàng FOB Tan Son Nhat Airport Incoterms 2020 sang FCA Tan Son Nhat Airport Incoterms 2020”.",
    "options": [
      "Hợp đồng được hình thành giữa A và B theo CISG 1980",
      "Hợp đồng chưa được hình thành giữa A và B theo pháp luật Việt Nam",
      "A & B đúng",
      "A & B sai"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Hợp đồng chưa được hình thành giữa A và B theo pháp luật Việt Nam",
    "legalGround": "Điều 19(3) CISG 1980 & Điều 392–393 BLDS 2015",
    "explanation": "Việc thay đổi điều kiện cơ sở giao hàng (từ FOB sang FCA) là thay đổi cơ bản theo Điều 19(3) CISG nên hợp đồng chưa hình thành theo CISG (A sai). Theo pháp luật Việt Nam (Điều 393 BLDS 2015), chấp nhận phải vô điều kiện nên hợp đồng cũng chưa được hình thành (B đúng).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-013",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 14 CISG 1980 & Luật Thương mại Việt Nam 2005",
    "title": "Câu 12: Chào hàng bắt buộc phải có các điều khoản:",
    "content": "Chào hàng bắt buộc phải có các điều khoản:",
    "options": [
      "Tên hàng, chất lượng, giá cả (CISG 1980)",
      "6 điều khoản chủ yếu (pháp luật Việt Nam)",
      "A & D đúng",
      "Không bắt buộc điều khoản nào (pháp luật Việt Nam)"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Không bắt buộc điều khoản nào (pháp luật Việt Nam)",
    "legalGround": "Điều 14 CISG 1980 & Luật Thương mại Việt Nam 2005",
    "explanation": "Theo CISG 1980, chào hàng bắt buộc nêu tên hàng, số lượng và giá cả (không bắt buộc chất lượng -> A sai). Theo Luật Thương mại 2005 và BLDS 2015, pháp luật Việt Nam hiện hành không bắt buộc 6 điều khoản chủ yếu như LTM 1997 -> D đúng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-014",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 15(2), Điều 16 & Điều 18(1) CISG 1980",
    "title": "Câu 13: Theo CISG 1980:",
    "content": "Theo CISG 1980:",
    "options": [
      "Chào hàng có thể bị rút lại nếu bên được chào hàng nhận được thông báo rút lại trước thời điểm họ gửi đi chấp nhận chào hàng.",
      "Im lặng hay không hành động của một người trong mọi trường hợp không cấu thành một chấp nhận chào hàng.",
      "A & B đúng",
      "A & B sai"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "A & B sai",
    "legalGround": "Điều 15(2), Điều 16 & Điều 18(1) CISG 1980",
    "explanation": "Cả A và B đều sai. (A) Theo Điều 15(2) CISG, rút lại (withdraw) chào hàng phải đến trước hoặc cùng lúc với chào hàng (trước khi gửi chấp nhận là hủy bỏ — revoke, không áp dụng cho chào hàng không hủy ngang). (B) Điều 18(1) nêu im lặng \"tự nó\" không cấu thành chấp nhận, không phải \"trong mọi trường hợp\" (nếu có tập quán/thỏa thuận trước vẫn có thể cấu thành).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-015",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 18(1) CISG 1980 & Điều 393(2) BLDS 2015",
    "title": "Câu 14: Người bán gửi cho người mua một chào hàng có nội dung: “Trường hợp sau 5 ngày mà không nhận thông tin gì từ người mua thì xem như người mua đã chấp nhận chào hàng”. Theo quy định của CISG và Pháp luật Việt Nam, nếu người mua không muốn chấp nhận chào hàng, người mua sẽ:",
    "content": "Người bán gửi cho người mua một chào hàng có nội dung: “Trường hợp sau 5 ngày mà không nhận thông tin gì từ người mua thì xem như người mua đã chấp nhận chào hàng”. Theo quy định của CISG và Pháp luật Việt Nam, nếu người mua không muốn chấp nhận chào hàng, người mua sẽ:",
    "options": [
      "Thông báo việc không chấp nhận trong vòng 5 ngày theo quy định",
      "Tiếp tục im lặng hoặc không hành động cho đến khi hết hiệu lực của chào hàng",
      "A & B đúng",
      "A & B sai"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "A & B đúng",
    "legalGround": "Điều 18(1) CISG 1980 & Điều 393(2) BLDS 2015",
    "explanation": "Theo cả CISG 1980 và BLDS 2015, sự im lặng tự nó không cấu thành chấp nhận chào hàng (bên chào hàng không thể đơn phương áp đặt im lặng là đồng ý). Vì vậy người mua có thể chủ động từ chối hoặc tiếp tục im lặng đến khi hết hiệu lực -> Cả A & B đều đúng.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 13"
    ]
  },
  {
    "id": "q-gdtmqt-016",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "true_false",
    "lawReference": "Điều 17 & Điều 19 CISG 1980",
    "title": "Câu 15: Nếu người nhận chào hàng đã hoàn giá, sau đó lại thay đổi ý định và chấp nhận chào hàng, khi đó người chào hàng vẫn phải bán hàng.",
    "content": "Nếu người nhận chào hàng đã hoàn giá, sau đó lại thay đổi ý định và chấp nhận chào hàng, khi đó người chào hàng vẫn phải bán hàng.",
    "correctBool": false,
    "legalGround": "Điều 17 & Điều 19 CISG 1980",
    "explanation": "Sai. Hoàn giá (counter-offer) cấu thành sự từ chối chào hàng ban đầu và tạo ra một chào hàng mới. Chào hàng ban đầu đã chấm dứt hiệu lực nên người chào hàng ban đầu không còn bị ràng buộc phải bán.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.1",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-017",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 15 Khoản 1 Công ước Viên 1980 (CISG)",
    "title": "Câu 16: Theo Công ước Viên 1980, chào hàng có hiệu lực từ khi:",
    "content": "Theo Công ước Viên 1980, chào hàng có hiệu lực từ khi:",
    "options": [
      "Người chào hàng gửi chào hàng đi",
      "Người được chào hàng nhận được chào hàng",
      "Người được chào hàng chấp nhận chào hàng",
      "Tùy từng trường hợp"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Người được chào hàng nhận được chào hàng",
    "legalGround": "Điều 15 Khoản 1 Công ước Viên 1980 (CISG)",
    "explanation": "Theo Điều 15(1) CISG 1980, chào hàng bắt đầu có hiệu lực kể từ khi nó tới nơi người được chào hàng (thuyết tiếp nhận).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-018",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 14–23 Công ước Viên 1980 (CISG)",
    "title": "Câu 17: Theo Công ước Viên 1980, hợp đồng hình thành khi có:",
    "content": "Theo Công ước Viên 1980, hợp đồng hình thành khi có:",
    "options": [
      "Chấp nhận + Xác nhận",
      "Chào hàng cố định + Hoàn giá",
      "Chào hàng cố định + Chấp nhận vô điều kiện",
      "Chào hàng cố định + Chấp nhận có bảo lưu các điều khoản cơ bản"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Chào hàng cố định + Chấp nhận vô điều kiện",
    "legalGround": "Điều 14–23 Công ước Viên 1980 (CISG)",
    "explanation": "Hợp đồng mua bán hàng hóa quốc tế được hình thành khi có một chào hàng cố định (firm offer) gặp một chấp nhận chào hàng hoàn toàn vô điều kiện trong thời hạn hiệu lực.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-019",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 21 Khoản 1 Công ước Viên 1980 (CISG)",
    "title": "Câu 18: Theo Công ước Viên 1980, chấp nhận chào hàng (CNCH) đến muộn vẫn có hiệu lực nếu:",
    "content": "Theo Công ước Viên 1980, chấp nhận chào hàng (CNCH) đến muộn vẫn có hiệu lực nếu:",
    "options": [
      "Người chào hàng im lặng, không phản đối việc CNCH đến muộn",
      "Người chào hàng ngay lập tức thông báo cho người được chào về hiệu lực của CNCH đến muộn",
      "CNCH đến muộn không có hiệu lực"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Người chào hàng ngay lập tức thông báo cho người được chào về hiệu lực của CNCH đến muộn",
    "legalGround": "Điều 21 Khoản 1 Công ước Viên 1980 (CISG)",
    "explanation": "Theo Điều 21(1) CISG 1980, một chấp nhận chào hàng đến muộn vẫn có hiệu lực nếu người chào hàng không chậm trễ thông báo miệng hoặc gửi thông báo bằng văn bản cho người được chào hàng biết về hiệu lực của chấp nhận đó.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-020",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 18(2) & Điều 23 Công ước Viên 1980 (CISG)",
    "title": "Câu 19: Chào hàng cố định ghi rõ thời hạn hiệu lực là 30/11 được gửi từ Việt Nam vào ngày 5/11, tới Nhật Bản vào ngày 7/11. Ngày 25/11 phía Nhật Bản chấp nhận chào hàng, thư chấp nhận tới Việt Nam vào ngày 26/11. Hợp đồng được hình thành vào ngày:",
    "content": "Chào hàng cố định ghi rõ thời hạn hiệu lực là 30/11 được gửi từ Việt Nam vào ngày 5/11, tới Nhật Bản vào ngày 7/11. Ngày 25/11 phía Nhật Bản chấp nhận chào hàng, thư chấp nhận tới Việt Nam vào ngày 26/11. Hợp đồng được hình thành vào ngày:",
    "options": [
      "5/11",
      "7/11",
      "25/11",
      "26/11"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "26/11",
    "legalGround": "Điều 18(2) & Điều 23 Công ước Viên 1980 (CISG)",
    "explanation": "Theo Điều 23 và Điều 18(2) CISG 1980, hợp đồng được coi là đã ký kết tại thời điểm chấp nhận chào hàng có hiệu lực, tức khi thư chấp nhận tới nơi người chào hàng (Việt Nam) vào ngày 26/11.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-021",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "true_false",
    "lawReference": "Điều 18 Khoản 1 Công ước Viên 1980 (CISG)",
    "title": "Câu 20: Theo Công ước Viên 1980, im lặng và bất tác vi được xem là chấp nhận chào hàng.",
    "content": "Theo Công ước Viên 1980, im lặng và bất tác vi được xem là chấp nhận chào hàng.",
    "correctBool": false,
    "legalGround": "Điều 18 Khoản 1 Công ước Viên 1980 (CISG)",
    "explanation": "Sai. Theo Điều 18(1) CISG 1980, sự im lặng hoặc không hành động (bất tác vi) tự bản thân nó không có giá trị như một sự chấp nhận chào hàng.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.1",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-022",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 15 Khoản 2 Công ước Viên 1980 (CISG)",
    "title": "Câu 21: Theo Công ước Viên 1980, một chào hàng cố định, dù là loại không hủy ngang, vẫn có thể được:",
    "content": "Theo Công ước Viên 1980, một chào hàng cố định, dù là loại không hủy ngang, vẫn có thể được:",
    "options": [
      "Hủy bỏ nếu thông báo hủy bỏ đến trước hoặc cùng lúc với chào hàng",
      "Thu hồi nếu thông báo thu hồi đến trước hoặc cùng lúc với chào hàng",
      "Cả hai trường hợp trên đều đúng"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Thu hồi nếu thông báo thu hồi đến trước hoặc cùng lúc với chào hàng",
    "legalGround": "Điều 15 Khoản 2 Công ước Viên 1980 (CISG)",
    "explanation": "Theo Điều 15(2) CISG 1980, một chào hàng, ngay cả khi là loại không thể hủy ngang (irrevocable), vẫn có thể được rút lại/thu hồi (withdrawn) nếu thông báo thu hồi tới nơi người được chào hàng trước hoặc cùng lúc với chào hàng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-023",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "true_false",
    "lawReference": "Điều 15(2) & Điều 16(2) Công ước Viên 1980 (CISG)",
    "title": "Câu 22: Theo Công ước Viên 1980, chào hàng ghi rõ là không thể hủy ngang sẽ không thể được hủy bỏ nhưng vẫn có thể được thu hồi.",
    "content": "Theo Công ước Viên 1980, chào hàng ghi rõ là không thể hủy ngang sẽ không thể được hủy bỏ nhưng vẫn có thể được thu hồi.",
    "correctBool": true,
    "legalGround": "Điều 15(2) & Điều 16(2) Công ước Viên 1980 (CISG)",
    "explanation": "Đúng. Theo CISG 1980, chào hàng không thể hủy ngang không thể bị hủy bỏ (revoked — Điều 16.2), nhưng vẫn có thể bị rút lại/thu hồi (withdrawn — Điều 15.2) nếu thông báo đến trước hoặc cùng lúc với chào hàng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.1",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-024",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "true_false",
    "lawReference": "Điều 21 Công ước Viên 1980 (CISG)",
    "title": "Câu 23: Theo Công ước Viên 1980, một chấp nhận chào hàng đến muộn vẫn có thể có hiệu lực.",
    "content": "Theo Công ước Viên 1980, một chấp nhận chào hàng đến muộn vẫn có thể có hiệu lực.",
    "correctBool": true,
    "legalGround": "Điều 21 Công ước Viên 1980 (CISG)",
    "explanation": "Đúng. Chấp nhận chào hàng đến muộn vẫn có thể có hiệu lực nếu người chào hàng thông báo ngay lập tức chấp nhận hiệu lực đó (Điều 21.1) hoặc bị chậm trễ do lỗi đường truyền/bưu điện mà người chào hàng không phản đối ngay (Điều 21.2).",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.1",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-025",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 15 Khoản 1 Công ước Viên 1980 (CISG)",
    "title": "Câu 24: Chào hàng cố định, không hủy ngang có thời hạn chấp nhận là ngày 31/10 được gửi đi từ VN vào ngày 1/10; tới Trung Quốc vào ngày 2/10. Ngày 20/10 phía Trung Quốc gửi đi thông điệp từ chối chào hàng. Thông điệp này tới VN ngày 21/10. Chào hàng trên bắt đầu có hiệu lực từ ngày:",
    "content": "Chào hàng cố định, không hủy ngang có thời hạn chấp nhận là ngày 31/10 được gửi đi từ VN vào ngày 1/10; tới Trung Quốc vào ngày 2/10. Ngày 20/10 phía Trung Quốc gửi đi thông điệp từ chối chào hàng. Thông điệp này tới VN ngày 21/10. Chào hàng trên bắt đầu có hiệu lực từ ngày:",
    "options": [
      "1/10",
      "2/10",
      "20/10",
      "21/10"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "2/10",
    "legalGround": "Điều 15 Khoản 1 Công ước Viên 1980 (CISG)",
    "explanation": "Chào hàng bắt đầu có hiệu lực khi tới nơi người được chào hàng (Trung Quốc), tức ngày 2/10.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-026",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 27 Luật Thương mại Việt Nam 2005",
    "title": "Câu 25: Hoạt động mua bán hàng hóa quốc tế theo Luật Thương mại Việt Nam 2005 không bao gồm:",
    "content": "Hoạt động mua bán hàng hóa quốc tế theo Luật Thương mại Việt Nam 2005 không bao gồm:",
    "options": [
      "Gia công",
      "XK, NK tại chỗ",
      "Chuyển cửa khẩu",
      "Tất cả các phương án trên"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Tất cả các phương án trên",
    "legalGround": "Điều 27 Luật Thương mại Việt Nam 2005",
    "explanation": "Theo Điều 27 Luật Thương mại 2005, mua bán hàng hóa quốc tế được thực hiện dưới 5 hình thức: xuất khẩu, nhập khẩu, tạm nhập tái xuất, tạm xuất tái nhập và chuyển khẩu. Do đó không bao gồm gia công, XK/NK tại chỗ, chuyển cửa khẩu -> Tất cả các phương án trên.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 12"
    ]
  },
  {
    "id": "q-gdtmqt-027",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "true_false",
    "lawReference": "Điều 16 Khoản 2 Công ước Viên 1980 (CISG)",
    "title": "Câu 26: Theo Công ước Viên 1980, chào hàng ghi rõ là không thể hủy ngang sẽ không thể được hủy bỏ dù thông báo hủy bỏ chào hàng tới trước khi bên được chào gửi đi chấp nhận chào hàng.",
    "content": "Theo Công ước Viên 1980, chào hàng ghi rõ là không thể hủy ngang sẽ không thể được hủy bỏ dù thông báo hủy bỏ chào hàng tới trước khi bên được chào gửi đi chấp nhận chào hàng.",
    "correctBool": true,
    "legalGround": "Điều 16 Khoản 2 Công ước Viên 1980 (CISG)",
    "explanation": "Đúng. Theo Điều 16(2)(a) CISG 1980, chào hàng không thể bị hủy bỏ (revoked) nếu nó chỉ rõ (bằng việc ấn định thời hạn cố định hoặc cách khác) rằng nó là không thể hủy ngang (dù thông báo hủy bỏ đến trước khi bên được chào gửi chấp nhận; chỉ có thể rút lại trước/cùng lúc chào hàng đến).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.1",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-028",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 19 Khoản 1 Công ước Viên 1980 (CISG)",
    "title": "Câu 27: Một trả lời chào hàng có khuynh hướng bổ sung, hoàn thiện cho chào hàng được đưa ra:",
    "content": "Một trả lời chào hàng có khuynh hướng bổ sung, hoàn thiện cho chào hàng được đưa ra:",
    "options": [
      "Sẽ cấu thành một chấp nhận chào hàng",
      "Sẽ cấu thành một hoàn giá"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Sẽ cấu thành một hoàn giá",
    "legalGround": "Điều 19 Khoản 1 Công ước Viên 1980 (CISG)",
    "explanation": "Theo Điều 19(1) CISG 1980, một sự trả lời có khuynh hướng chấp nhận chào hàng nhưng có chứa đựng những điểm bổ sung, bớt đi hay các sửa đổi khác thì được coi là từ chối chào hàng và cấu thành một hoàn giá (counter-offer).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-029",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 17 Công ước Viên 1980 (CISG)",
    "title": "Câu 28: Chào hàng cố định, không hủy ngang có thời hạn chấp nhận là ngày 31/10 được gửi đi từ VN vào ngày 1/10; tới Trung Quốc vào ngày 2/10. Ngày 20/10 phía Trung Quốc gửi đi thông điệp từ chối chào hàng. Thông điệp này tới VN ngày 21/10. Chào hàng trên hết hiệu lực vào ngày:",
    "content": "Chào hàng cố định, không hủy ngang có thời hạn chấp nhận là ngày 31/10 được gửi đi từ VN vào ngày 1/10; tới Trung Quốc vào ngày 2/10. Ngày 20/10 phía Trung Quốc gửi đi thông điệp từ chối chào hàng. Thông điệp này tới VN ngày 21/10. Chào hàng trên hết hiệu lực vào ngày:",
    "options": [
      "2/10",
      "20/10",
      "21/10",
      "31/10"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "21/10",
    "legalGround": "Điều 17 Công ước Viên 1980 (CISG)",
    "explanation": "Theo Điều 17 CISG 1980, một chào hàng, ngay cả khi không thể hủy ngang, sẽ chấm dứt hiệu lực khi thông báo từ chối chào hàng tới nơi người chào hàng (Việt Nam), tức ngày 21/10.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-030",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 27 Luật Thương mại Việt Nam 2005",
    "title": "Câu 29: Hoạt động mua bán hàng hóa quốc tế theo Luật Thương mại Việt Nam 2005 không bao gồm:",
    "content": "Hoạt động mua bán hàng hóa quốc tế theo Luật Thương mại Việt Nam 2005 không bao gồm:",
    "options": [
      "Gia công",
      "XK, NK tại chỗ",
      "Chuyển cửa khẩu",
      "Tất cả các phương án trên"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Tất cả các phương án trên",
    "legalGround": "Điều 27 Luật Thương mại Việt Nam 2005",
    "explanation": "Theo Điều 27 LTM 2005, 5 hình thức mua bán hàng hóa quốc tế là XK, NK, tạm nhập tái xuất, tạm xuất tái nhập, chuyển khẩu; không bao gồm gia công, XK/NK tại chỗ và chuyển cửa khẩu.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 12"
    ]
  },
  {
    "id": "q-gdtmqt-031",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "URC 522 (ICC) — Nhờ thu trơn (Clean Collection)",
    "title": "Câu 30: Hình thức nhờ thu nào kém an toàn nhất đối với nhà xuất khẩu?",
    "content": "Hình thức nhờ thu nào kém an toàn nhất đối với nhà xuất khẩu?",
    "options": [
      "Nhờ thu trơn (Clean collection)",
      "Nhờ thu trả chậm chấp nhận chứng từ (D/A)",
      "Nhờ thu trả ngay đổi chứng từ (D/P)",
      "Nhờ thu kèm kỳ phiếu"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Nhờ thu trơn (Clean collection)",
    "legalGround": "URC 522 (ICC) — Nhờ thu trơn (Clean Collection)",
    "explanation": "Clean collection (nhờ thu trơn) kém an toàn nhất cho nhà xuất khẩu vì nhà xuất khẩu giao hàng và gửi thẳng bộ chứng từ thương mại (gồm vận đơn) cho người mua mà không khống chế qua ngân hàng; ngân hàng chỉ thu hộ chứng từ tài chính.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "FTU Final K60CLC5 — Part I. Multiple Choice (24 Questions) — Câu 15"
    ]
  },
  {
    "id": "q-gdtmqt-032",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình Giao dịch Thương mại Quốc tế — Giao dịch trực tiếp",
    "title": "Câu 31: Đâu không phải là giao dịch trực tiếp trong TMQT:",
    "content": "Đâu không phải là giao dịch trực tiếp trong TMQT:",
    "options": [
      "Chào hàng, hỏi hàng, đặt hàng, chấp nhận",
      "Cả A & B đều đúng",
      "Đặt hàng, xác nhận, hỏi hàng, chấp nhận (các bước trong giao dịch trực tiếp)",
      "Cả A & B đều sai"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Cả A & B đều sai",
    "legalGround": "Giáo trình Giao dịch Thương mại Quốc tế — Giao dịch trực tiếp",
    "explanation": "Tất cả các bước hỏi hàng, chào hàng, đặt hàng, chấp nhận, xác nhận đều thuộc quy trình giao dịch trực tiếp trong TMQT. Do đó đáp án phù hợp là D (Cả A & B đều sai).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-033",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Phân biệt Chào hàng cố định & Chào hàng tự do",
    "title": "Câu 32: Phân biệt chào hàng tự do và chào hàng cố định căn cứ vào:",
    "content": "Phân biệt chào hàng tự do và chào hàng cố định căn cứ vào:",
    "options": [
      "Tiêu đề chào hàng",
      "Nội dung chào hàng",
      "Thời hạn hiệu lực",
      "Cả 3 đáp án trên"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Cả 3 đáp án trên",
    "legalGround": "Giáo trình GDTMQT — Phân biệt Chào hàng cố định & Chào hàng tự do",
    "explanation": "Để phân biệt chào hàng tự do và chào hàng cố định cần căn cứ đồng thời vào tiêu đề (nếu có ghi \"Firm offer\" / \"Free offer\"), nội dung ràng buộc và việc quy định thời hạn hiệu lực.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-034",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Chào hàng tự do & Chào hàng cố định",
    "title": "Câu 33: Chào hàng tự do và chào hàng cố định khác nhau ở:",
    "content": "Chào hàng tự do và chào hàng cố định khác nhau ở:",
    "options": [
      "Chào hàng tự do được gửi cho 1 người, chào hàng cố định được gửi cho nhiều người",
      "Chào hàng tự do có sự ràng buộc về trách nhiệm và nghĩa vụ, chào hàng cố định thì không",
      "Chào hàng tự do không quy định về thời hạn, chào hàng cố định phải có thời hạn",
      "Cả A & B đều đúng"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Chào hàng tự do không quy định về thời hạn, chào hàng cố định phải có thời hạn",
    "legalGround": "Giáo trình GDTMQT — Chào hàng tự do & Chào hàng cố định",
    "explanation": "Chào hàng tự do không quy định thời hạn hiệu lực ràng buộc trách nhiệm của người chào hàng, trong khi chào hàng cố định có ấn định thời hạn hiệu lực và ràng buộc trách nhiệm người chào hàng trong thời hạn đó.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-035",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Đặt hàng (Order)",
    "title": "Câu 34: Đơn đặt hàng chỉ được gửi đi khi biết chắc:",
    "content": "Đơn đặt hàng chỉ được gửi đi khi biết chắc:",
    "options": [
      "Người bán có hàng",
      "Người bán có ý định bán hàng",
      "Người bán có khả năng cung cấp hàng hóa",
      "Cả 3 đáp án trên"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Cả 3 đáp án trên",
    "legalGround": "Giáo trình GDTMQT — Đặt hàng (Order)",
    "explanation": "Đơn đặt hàng thường chỉ được người mua gửi trực tiếp khi đã có quan hệ quen biết hoặc biết chắc người bán có hàng, có ý định bán và có khả năng cung cấp hàng hóa.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-036",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT & Điều 17–19 CISG 1980",
    "title": "Câu 35: Nếu người nhận chào hàng tự do đã hoàn giá, sau đó lại thay đổi và chấp nhận chào hàng, người bán hàng có buộc phải bán hàng theo giá chào hàng nữa không?",
    "content": "Nếu người nhận chào hàng tự do đã hoàn giá, sau đó lại thay đổi và chấp nhận chào hàng, người bán hàng có buộc phải bán hàng theo giá chào hàng nữa không?",
    "options": [
      "Có",
      "Không"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Không",
    "legalGround": "Giáo trình GDTMQT & Điều 17–19 CISG 1980",
    "explanation": "Không. Chào hàng tự do vốn không ràng buộc người bán, hơn nữa hành vi hoàn giá cũng đã hủy bỏ lời đề nghị ban đầu.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-037",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 17 & Điều 19 CISG 1980",
    "title": "Câu 36: Nếu người nhận chào hàng cố định đã hoàn giá, sau đó lại thay đổi và chấp nhận chào hàng, người bán hàng có buộc phải bán hàng theo giá chào hàng nữa không?",
    "content": "Nếu người nhận chào hàng cố định đã hoàn giá, sau đó lại thay đổi và chấp nhận chào hàng, người bán hàng có buộc phải bán hàng theo giá chào hàng nữa không?",
    "options": [
      "Có",
      "Không"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Không",
    "legalGround": "Điều 17 & Điều 19 CISG 1980",
    "explanation": "Không. Khi người nhận chào hàng cố định đã hoàn giá, chào hàng cố định ban đầu chấm dứt hiệu lực ngay lập tức; người bán không bị ràng buộc nếu người mua quay lại chấp nhận sau đó.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-038",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "true_false",
    "lawReference": "Giáo trình GDTMQT — Free Offer (Chào hàng tự do)",
    "title": "Câu 37: Free offer có ràng buộc trách nhiệm của người chào hàng, giá cả hàng hóa không được phép điều chỉnh sau khi đã gửi chào hàng, đúng hay sai?",
    "content": "Free offer có ràng buộc trách nhiệm của người chào hàng, giá cả hàng hóa không được phép điều chỉnh sau khi đã gửi chào hàng, đúng hay sai?",
    "correctBool": false,
    "legalGround": "Giáo trình GDTMQT — Free Offer (Chào hàng tự do)",
    "explanation": "Sai. Chào hàng tự do (Free offer / Offer without engagement) không ràng buộc trách nhiệm pháp lý của người chào hàng; người bán có quyền thay đổi giá hoặc bán cho người khác trước khi xác nhận.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.1",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-039",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Thuật ngữ Tiếng Anh Thương mại Quốc tế",
    "title": "Câu 38: Quotation là thuật ngữ tiếng Anh chỉ:",
    "content": "Quotation là thuật ngữ tiếng Anh chỉ:",
    "options": [
      "Báo giá",
      "Đặt hàng",
      "Chào hàng",
      "Trích lục"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Báo giá",
    "legalGround": "Thuật ngữ Tiếng Anh Thương mại Quốc tế",
    "explanation": "Quotation là bảng báo giá (thường do người bán gửi sau khi nhận thư hỏi hàng của người mua).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-040",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 15 Khoản 1 Công ước Viên 1980 (CISG)",
    "title": "Câu 39: Theo Công ước Viên 1980, chào hàng cố định có hiệu lực khi:",
    "content": "Theo Công ước Viên 1980, chào hàng cố định có hiệu lực khi:",
    "options": [
      "Người chào hàng gửi chào hàng đi",
      "Người được chào hàng chấp nhận chào hàng",
      "Người được chào hàng nhận được chào hàng",
      "Tùy từng trường hợp cụ thể"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Người được chào hàng nhận được chào hàng",
    "legalGround": "Điều 15 Khoản 1 Công ước Viên 1980 (CISG)",
    "explanation": "Theo Điều 15(1) CISG 1980, chào hàng có hiệu lực khi tới nơi (được nhận bởi) người được chào hàng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 9"
    ]
  },
  {
    "id": "q-gdtmqt-041",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 15(2) & Điều 16(1) Công ước Viên 1980 (CISG)",
    "title": "Câu 40: Theo Công ước Viên 1980, một chào hàng cố định được thu hồi khi:",
    "content": "Theo Công ước Viên 1980, một chào hàng cố định được thu hồi khi:",
    "options": [
      "Hủy bỏ nếu thông báo hủy bỏ đến trước hoặc cùng lúc với chào hàng",
      "Thu hồi nếu thông báo thu hồi đến trước chào hàng",
      "A & B đều đúng",
      "A & B đều sai"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "A & B đều sai",
    "legalGround": "Điều 15(2) & Điều 16(1) Công ước Viên 1980 (CISG)",
    "explanation": "Theo Điều 15(2) CISG, chào hàng được rút lại/thu hồi khi thông báo đến trước HOẶC cùng lúc với chào hàng (B thiếu \"cùng lúc\", còn A nhầm khái niệm \"hủy bỏ\" — vốn áp dụng trước khi bên kia gửi chấp nhận theo Điều 16.1). Vậy Cả A & B đều sai.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-042",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Phân loại chào hàng",
    "title": "Câu 41: Là việc chào bán một lô hàng nhất định, trong đó nêu rõ thời gian mà người chào hàng bị ràng buộc trách nhiệm vào lời đề nghị của mình. Trong thời gian hiệu lực, nếu người mua chấp nhận hoàn toàn lời chào hàng đó thì hợp đồng coi như được ký kết.",
    "content": "Là việc chào bán một lô hàng nhất định, trong đó nêu rõ thời gian mà người chào hàng bị ràng buộc trách nhiệm vào lời đề nghị của mình. Trong thời gian hiệu lực, nếu người mua chấp nhận hoàn toàn lời chào hàng đó thì hợp đồng coi như được ký kết.",
    "options": [
      "Chào hàng tự do",
      "Chào hàng thụ động",
      "Chào hàng chủ động",
      "Chào hàng cố định"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Chào hàng cố định",
    "legalGround": "Giáo trình GDTMQT — Phân loại chào hàng",
    "explanation": "Chào hàng cố định (Firm offer) là việc chào bán một lô hàng nhất định cho một người mua xác định, nêu rõ thời hạn hiệu lực ràng buộc trách nhiệm của người chào hàng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UEL — 50 câu GDTMQT — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-043",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Thư hỏi hàng (Inquiry)",
    "title": "Câu 42: Khi hỏi hàng chỉ (yêu cầu) một trong những nội dung sau:",
    "content": "Khi hỏi hàng chỉ (yêu cầu) một trong những nội dung sau:",
    "options": [
      "Tất cả đều sai",
      "Catalogue",
      "Chất lượng hàng hóa",
      "Giá"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Tất cả đều sai",
    "legalGround": "Giáo trình GDTMQT — Thư hỏi hàng (Inquiry)",
    "explanation": "Tất cả đều sai. Khi hỏi hàng, người mua không bị giới hạn chỉ yêu cầu một nội dung mà có thể yêu cầu đồng thời nhiều thông tin: giá cả, catalogue, mẫu hàng, chất lượng, thời hạn giao hàng và phương thức thanh toán.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UEL — 50 câu GDTMQT — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-044",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Luật Người lao động Việt Nam đi làm việc ở nước ngoài theo hợp đồng",
    "title": "Câu 43: Người lao động trực tiếp ký kết hợp đồng lao động với các công ty đa quốc gia, các tổ chức quốc tế, các tổ chức phi chính phủ trong hoặc ngoài nước với địa điểm làm việc ở nước ngoài. Người lao động hoặc chủ sử dụng lao động:",
    "content": "Người lao động trực tiếp ký kết hợp đồng lao động với các công ty đa quốc gia, các tổ chức quốc tế, các tổ chức phi chính phủ trong hoặc ngoài nước với địa điểm làm việc ở nước ngoài. Người lao động hoặc chủ sử dụng lao động:",
    "options": [
      "Báo cáo Sở Lao động Thương binh và Xã hội tại nơi cư trú",
      "Xin giấy phép XKLĐ theo quy định",
      "Báo cáo Sở Lao động Thương binh và Xã hội",
      "Báo cáo Cục Quản lý lao động ngoài nước"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Báo cáo Sở Lao động Thương binh và Xã hội tại nơi cư trú",
    "legalGround": "Luật Người lao động Việt Nam đi làm việc ở nước ngoài theo hợp đồng",
    "explanation": "Người lao động đi làm việc ở nước ngoài theo hợp đồng cá nhân trực tiếp ký với đối tác nước ngoài phải đăng ký/báo cáo tại Sở Lao động – Thương binh và Xã hội tại nơi cư trú.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UEL — 50 câu GDTMQT — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-045",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Hoàn giá (Counter-offer)",
    "title": "Câu 44: Câu nào không đúng với Hoàn giá:",
    "content": "Câu nào không đúng với Hoàn giá:",
    "options": [
      "Bước Hoàn giá có thể không có",
      "Hoàn giá được mặc cả về các điều kiện khác ngoài giá cả",
      "Bước Hoàn giá bắt buộc là có",
      "Hoàn giá được mặc cả về giá cả hàng hóa"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Bước Hoàn giá bắt buộc là có",
    "legalGround": "Giáo trình GDTMQT — Hoàn giá (Counter-offer)",
    "explanation": "Bước hoàn giá KHÔNG bắt buộc phải có trong mọi giao dịch: nếu người được chào hàng đồng ý toàn bộ chào hàng cố định ngay từ đầu thì hợp đồng được ký kết mà không qua bước hoàn giá.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UEL — 50 câu GDTMQT — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-046",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Xuất khẩu lao động",
    "title": "Câu 45: Trong các hình thức xuất khẩu lao động ra nước ngoài, hình thức nào sau đây phổ biến nhất hiện nay?",
    "content": "Trong các hình thức xuất khẩu lao động ra nước ngoài, hình thức nào sau đây phổ biến nhất hiện nay?",
    "options": [
      "XKLĐ trực tiếp theo các yêu cầu của công ty nước ngoài thông qua hợp đồng cung ứng lao động",
      "XKLĐ theo Hiệp định Chính phủ giữa 2 quốc gia",
      "XKLĐ đi làm theo các công trình bao thầu ở nước ngoài",
      "Lao động tự kiếm việc làm ở nước ngoài"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "XKLĐ trực tiếp theo các yêu cầu của công ty nước ngoài thông qua hợp đồng cung ứng lao động",
    "legalGround": "Giáo trình GDTMQT — Xuất khẩu lao động",
    "explanation": "Hình thức phổ biến nhất hiện nay là xuất khẩu lao động trực tiếp theo yêu cầu của công ty nước ngoài thông qua doanh nghiệp dịch vụ XKLĐ ký hợp đồng cung ứng lao động.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UEL — 50 câu GDTMQT — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-047",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Luật Người lao động VN đi làm việc ở nước ngoài theo hợp đồng",
    "title": "Câu 46: Tổ chức xuất khẩu lao động có nghĩa vụ nào sau đây?",
    "content": "Tổ chức xuất khẩu lao động có nghĩa vụ nào sau đây?",
    "options": [
      "Thu phí, tổ chức bồi dưỡng kiến thức cần thiết, dạy nghề, bổ túc tay nghề, ngoại ngữ cho người lao động trước khi đi làm việc ở nước ngoài.",
      "Thu phí, tổ chức đào tạo kỹ năng và kiến thức cần thiết, tổ chức đưa người lao động tới nước nhập khẩu và tổ chức quản lý, bảo vệ quyền, lợi ích hợp pháp của người lao động do doanh nghiệp đưa đi làm việc ở nước ngoài.",
      "Thu phí, tổ chức quản lý, bảo vệ quyền, lợi ích hợp pháp của người lao động do doanh nghiệp đưa đi làm việc ở nước ngoài.",
      "Thu phí, làm thủ tục xuất cảnh, tổ chức đưa người lao động tới nước nhập khẩu nhưng không quản lý, bảo vệ quyền, lợi ích hợp pháp của người lao động do doanh nghiệp đưa đi làm việc ở nước ngoài."
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Thu phí, tổ chức đào tạo kỹ năng và kiến thức cần thiết, tổ chức đưa người lao động tới nước nhập khẩu và tổ chức quản lý, bảo vệ quyền, lợi ích hợp pháp của người lao động do doanh nghiệp đưa đi làm việc ở nước ngoài.",
    "legalGround": "Luật Người lao động VN đi làm việc ở nước ngoài theo hợp đồng",
    "explanation": "Doanh nghiệp XKLĐ có nghĩa vụ thu phí theo quy định, đào tạo kỹ năng và kiến thức cần thiết, tổ chức đưa người lao động sang nước nhập khẩu và quản lý, bảo vệ quyền và lợi ích hợp pháp của người lao động trong thời gian làm việc ở nước ngoài.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UEL — 50 câu GDTMQT — Câu 18"
    ]
  },
  {
    "id": "q-gdtmqt-048",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Thâm nhập thị trường quốc tế",
    "title": "Câu 47: Khi công ty Vinamilk xét thấy có những lợi thế về kinh tế, xã hội, tự nhiên khi so sánh với các điều kiện đó ở Việt Nam; tự mình không đủ vốn để khai thác lợi thế đó; xét thấy có nhiều rủi ro hơn. Với những đặc điểm đó phù hợp nhất là việc Vinamilk nên:",
    "content": "Khi công ty Vinamilk xét thấy có những lợi thế về kinh tế, xã hội, tự nhiên khi so sánh với các điều kiện đó ở Việt Nam; tự mình không đủ vốn để khai thác lợi thế đó; xét thấy có nhiều rủi ro hơn. Với những đặc điểm đó phù hợp nhất là việc Vinamilk nên:",
    "options": [
      "Thành lập công ty con ở nước ngoài",
      "Đặt văn phòng đại diện ở nước ngoài",
      "Thành lập công ty liên doanh ở nước ngoài",
      "Đặt chi nhánh ở nước ngoài"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Thành lập công ty liên doanh ở nước ngoài",
    "legalGround": "Giáo trình GDTMQT — Thâm nhập thị trường quốc tế",
    "explanation": "Khi có lợi thế ở nước ngoài nhưng tự mình không đủ vốn và rủi ro cao, phương thức phù hợp nhất là thành lập công ty liên doanh (Joint Venture) để chia sẻ vốn đầu tư và phân tán rủi ro với đối tác bản địa.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UEL — 50 câu GDTMQT — Câu 21"
    ]
  },
  {
    "id": "q-gdtmqt-049",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Thuật ngữ GDTMQT — Chào hàng tự do",
    "title": "Câu 48: Trong thư chào hàng có ghi dòng chữ “Offer without engagement”, đó là:",
    "content": "Trong thư chào hàng có ghi dòng chữ “Offer without engagement”, đó là:",
    "options": [
      "Chào hàng cố định",
      "Chào hàng tự do",
      "Tất cả đều sai",
      "Chào hàng thụ động"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Chào hàng tự do",
    "legalGround": "Thuật ngữ GDTMQT — Chào hàng tự do",
    "explanation": "\"Offer without engagement\" (chào hàng không ràng buộc) là dấu hiệu nhận biết điển hình của chào hàng tự do (Free offer).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UEL — 50 câu GDTMQT — Câu 23"
    ]
  },
  {
    "id": "q-gdtmqt-050",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Luật Thương mại Việt Nam 2005 — Chủ thể GDTMQT",
    "title": "Câu 49: Chủ thể nào sau đây không phải là chủ thể của Giao dịch thương mại quốc tế?",
    "content": "Chủ thể nào sau đây không phải là chủ thể của Giao dịch thương mại quốc tế?",
    "options": [
      "Việt Nam và Trường Đại học Kinh tế - Luật",
      "Trường Đại học Kinh tế - Luật",
      "Việt Nam",
      "Công ty Vinamilk"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Trường Đại học Kinh tế - Luật",
    "legalGround": "Luật Thương mại Việt Nam 2005 — Chủ thể GDTMQT",
    "explanation": "Chủ thể của GDTMQT chủ yếu là các thương nhân (như Công ty Vinamilk) và trong một số trường hợp đặc biệt là quốc gia (Việt Nam). Trường Đại học Kinh tế - Luật là cơ sở giáo dục công lập, không phải thương nhân/chủ thể kinh doanh TMQT.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UEL — 50 câu GDTMQT — Câu 29"
    ]
  },
  {
    "id": "q-gdtmqt-051",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Phân loại chào hàng",
    "title": "Câu 50: Công ty A sử dụng các công cụ tìm kiếm người mua hàng hóa tiềm năng là công ty B, sau đó công ty A gửi chào hàng đến Công ty B và trong chào hàng có cố định giá bán và khối lượng bán. Trường hợp này công ty A sử dụng chào hàng gì?",
    "content": "Công ty A sử dụng các công cụ tìm kiếm người mua hàng hóa tiềm năng là công ty B, sau đó công ty A gửi chào hàng đến Công ty B và trong chào hàng có cố định giá bán và khối lượng bán. Trường hợp này công ty A sử dụng chào hàng gì?",
    "options": [
      "Chào hàng tự do",
      "Chào hàng chủ động cố định",
      "Chào hàng chủ động",
      "Chào hàng cố định"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Chào hàng chủ động cố định",
    "legalGround": "Giáo trình GDTMQT — Phân loại chào hàng",
    "explanation": "Công ty A tự chủ động tìm kiếm khách hàng (chào hàng chủ động) đồng thời ấn định giá bán và khối lượng ràng buộc (chào hàng cố định) -> Chào hàng chủ động cố định.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UEL — 50 câu GDTMQT — Câu 30"
    ]
  },
  {
    "id": "q-gdtmqt-052",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Luật Người lao động VN đi làm việc ở nước ngoài theo hợp đồng",
    "title": "Câu 51: ........... là sự thỏa thuận bằng văn bản giữa doanh nghiệp xuất khẩu lao động với bên nước ngoài về điều kiện, nghĩa vụ của các bên trong tiếp nhận người lao động đi làm việc ở nước ngoài.",
    "content": "........... là sự thỏa thuận bằng văn bản giữa doanh nghiệp xuất khẩu lao động với bên nước ngoài về điều kiện, nghĩa vụ của các bên trong tiếp nhận người lao động đi làm việc ở nước ngoài.",
    "options": [
      "Hợp đồng cung ứng lao động",
      "Hợp đồng lao động",
      "Hợp đồng đưa người lao động đi làm việc ở nước ngoài",
      "Hợp đồng cá nhân"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Hợp đồng cung ứng lao động",
    "legalGround": "Luật Người lao động VN đi làm việc ở nước ngoài theo hợp đồng",
    "explanation": "Hợp đồng cung ứng lao động là văn bản thỏa thuận giữa doanh nghiệp dịch vụ XKLĐ Việt Nam với bên nước ngoài tiếp nhận lao động về điều kiện, quyền và nghĩa vụ của các bên.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UEL — 50 câu GDTMQT — Câu 32"
    ]
  },
  {
    "id": "q-gdtmqt-053",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Luật Người lao động VN đi làm việc ở nước ngoài theo hợp đồng",
    "title": "Câu 52: Để thực hiện 1 hợp đồng cung ứng lao động ra nước ngoài, doanh nghiệp XKLĐ cần phải thực hiện thủ tục hành chính nào sau đây?",
    "content": "Để thực hiện 1 hợp đồng cung ứng lao động ra nước ngoài, doanh nghiệp XKLĐ cần phải thực hiện thủ tục hành chính nào sau đây?",
    "options": [
      "Đăng ký từng hợp đồng cung ứng lao động ra nước ngoài tại Cục Quản lý lao động ngoài nước.",
      "Xin giấy phép kinh doanh dịch vụ XKLĐ cho mỗi hợp đồng riêng tại Cục Quản lý lao động ngoài nước.",
      "Có giấy đăng ký kinh doanh, không cần xin giấy phép kinh doanh dịch vụ XKLĐ cho mỗi hợp đồng.",
      "Xin giấy phép kinh doanh dịch vụ XKLĐ cho mỗi hợp đồng riêng và đăng ký từng hợp đồng cung ứng lao động ra nước ngoài tại Cục Quản lý lao động ngoài nước đều đúng."
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Đăng ký từng hợp đồng cung ứng lao động ra nước ngoài tại Cục Quản lý lao động ngoài nước.",
    "legalGround": "Luật Người lao động VN đi làm việc ở nước ngoài theo hợp đồng",
    "explanation": "Doanh nghiệp đã có Giấy phép hoạt động dịch vụ đưa người lao động đi làm việc ở nước ngoài chỉ cần đăng ký từng hợp đồng cung ứng lao động tại Cục Quản lý lao động ngoài nước trước khi tuyển chọn.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UEL — 50 câu GDTMQT — Câu 38"
    ]
  },
  {
    "id": "q-gdtmqt-054",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 15 Khoản 2 CISG 1980 & Điều 389 BLDS 2015",
    "title": "Câu 53: Chào hàng cố định có thể thu hồi nếu:",
    "content": "Chào hàng cố định có thể thu hồi nếu:",
    "options": [
      "Người phát thư chào hàng gửi thông báo thu hồi đến tay người nhận chào hàng cùng lúc với chào hàng",
      "Người phát thư chào hàng gửi thông báo thu hồi đến tay người nhận chào hàng trước thư chào hàng",
      "Người phát thư chào hàng gửi thông báo thu hồi đến tay người nhận chào hàng sau chào hàng",
      "Người phát thư chào hàng gửi thông báo thu hồi đến tay người nhận chào hàng trước thư chào hàng hoặc cùng lúc với chào hàng"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Người phát thư chào hàng gửi thông báo thu hồi đến tay người nhận chào hàng trước thư chào hàng hoặc cùng lúc với chào hàng",
    "legalGround": "Điều 15 Khoản 2 CISG 1980 & Điều 389 BLDS 2015",
    "explanation": "Chào hàng cố định có thể rút lại/thu hồi nếu thông báo thu hồi đến tay người nhận chào hàng trước hoặc cùng lúc với thư chào hàng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UEL — 50 câu GDTMQT — Câu 42"
    ]
  },
  {
    "id": "q-gdtmqt-055",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 18 Luật Thương mại Việt Nam 2005 — Văn phòng đại diện",
    "title": "Câu 54: Vai trò của văn phòng đại diện tại nước ngoài của công ty xuất khẩu là:",
    "content": "Vai trò của văn phòng đại diện tại nước ngoài của công ty xuất khẩu là:",
    "options": [
      "Trực tiếp tiến hành các hoạt động kinh doanh tại thị trường nước ngoài; và tập trung hơn vào việc nghiên cứu thị trường, tìm ra phương pháp hiệu quả nhất để củng cố vị trí của doanh nghiệp tại thị trường nước ngoài đó.",
      "Trực tiếp tiến hành các hoạt động kinh doanh tại thị trường nước ngoài.",
      "Tập trung hơn vào việc nghiên cứu thị trường, tìm ra phương pháp hiệu quả nhất để củng cố vị trí của doanh nghiệp tại thị trường nước ngoài đó.",
      "Không có phương án nào đúng."
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Tập trung hơn vào việc nghiên cứu thị trường, tìm ra phương pháp hiệu quả nhất để củng cố vị trí của doanh nghiệp tại thị trường nước ngoài đó.",
    "legalGround": "Điều 18 Luật Thương mại Việt Nam 2005 — Văn phòng đại diện",
    "explanation": "Văn phòng đại diện tại nước ngoài không được thực hiện hoạt động kinh doanh trực tiếp sinh lời; chức năng chính là nghiên cứu thị trường, xúc tiến thương mại và củng cố vị trí của doanh nghiệp.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UEL — 50 câu GDTMQT — Câu 45"
    ]
  },
  {
    "id": "q-gdtmqt-056",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Điều 14–23 CISG 1980 & Giáo trình GDTMQT",
    "title": "Câu 55: Trường hợp nào sau đây thì hợp đồng xem như đã được người bán và người mua ký kết:",
    "content": "Trường hợp nào sau đây thì hợp đồng xem như đã được người bán và người mua ký kết:",
    "options": [
      "Chào hàng tự do của người bán và chấp nhận hoàn toàn của người mua",
      "Chào hàng cố định của người bán và hoàn giá của người mua",
      "Chào hàng cố định của người bán và chấp nhận hoàn toàn vô điều kiện của người mua",
      "Chào hàng cố định của người bán"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Chào hàng cố định của người bán và chấp nhận hoàn toàn vô điều kiện của người mua",
    "legalGround": "Điều 14–23 CISG 1980 & Giáo trình GDTMQT",
    "explanation": "Hợp đồng được xem như đã ký kết khi có chào hàng cố định của người bán và chấp nhận hoàn toàn vô điều kiện của người mua trong thời hạn hiệu lực.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UEL — 50 câu GDTMQT — Câu 46"
    ]
  },
  {
    "id": "q-gdtmqt-057",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Khái quát GDTMQT",
    "title": "Câu 56: Những trở ngại trong Giao dịch thương mại quốc tế đó là:",
    "content": "Những trở ngại trong Giao dịch thương mại quốc tế đó là:",
    "options": [
      "Mục tiêu tham gia Giao dịch thương mại quốc tế của các bên đồng nhất",
      "Các bên có nền văn hóa, phong tục, ngôn ngữ khác nhau",
      "Tất cả các câu đều đúng",
      "Rào cản thuế quan và hàng rào kỹ thuật thương mại không đáng kể"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Các bên có nền văn hóa, phong tục, ngôn ngữ khác nhau",
    "legalGround": "Giáo trình GDTMQT — Khái quát GDTMQT",
    "explanation": "Một trong những trở ngại đặc trưng của GDTMQT là sự khác biệt giữa các bên về văn hóa, phong tục tập quán, ngôn ngữ, luật pháp, đồng tiền và rào cản thương mại.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UEL — 50 câu GDTMQT — Câu 47"
    ]
  },
  {
    "id": "q-gdtmqt-058",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Khái quát GDTMQT & Giao dịch trực tiếp (Hỏi hàng, Chào hàng, Hoàn giá, Chấp nhận)",
    "type": "multiple_choice",
    "lawReference": "Luật Người lao động VN đi làm việc ở nước ngoài theo hợp đồng",
    "title": "Câu 57: Người lao động trực tiếp ký kết hợp đồng lao động với các công ty đa quốc gia, các tổ chức quốc tế, các tổ chức phi chính phủ trong hoặc ngoài nước với địa điểm làm việc ở nước ngoài. Đó là hợp đồng xuất khẩu lao động nào sau đây?",
    "content": "Người lao động trực tiếp ký kết hợp đồng lao động với các công ty đa quốc gia, các tổ chức quốc tế, các tổ chức phi chính phủ trong hoặc ngoài nước với địa điểm làm việc ở nước ngoài. Đó là hợp đồng xuất khẩu lao động nào sau đây?",
    "options": [
      "Hợp đồng đưa người lao động đi làm việc nước ngoài theo hình thức thực tập nâng cao tay nghề và Hợp đồng cung ứng lao động đều đúng",
      "Hợp đồng cá nhân",
      "Hợp đồng cung ứng lao động",
      "Hợp đồng đưa người lao động đi làm việc nước ngoài theo hình thức thực tập nâng cao tay nghề"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Hợp đồng cá nhân",
    "legalGround": "Luật Người lao động VN đi làm việc ở nước ngoài theo hợp đồng",
    "explanation": "Khi người lao động tự trực tiếp ký kết hợp đồng lao động với tổ chức/công ty ở nước ngoài không qua doanh nghiệp dịch vụ XKLĐ thì đó là Hợp đồng cá nhân.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.1",
      "UEL — 50 câu GDTMQT — Câu 48"
    ]
  },
  {
    "id": "q-gdtmqt-059",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Phân loại đại lý thương mại",
    "title": "Câu 58: Đại lý hoạt động dưới danh nghĩa và chi phí của chính mình, thù lao được trả là chênh lệch giữa giá mua và giá bán. Đây là loại đại lý gì?",
    "content": "Đại lý hoạt động dưới danh nghĩa và chi phí của chính mình, thù lao được trả là chênh lệch giữa giá mua và giá bán. Đây là loại đại lý gì?",
    "options": [
      "Đại lý hoa hồng",
      "Đại lý kinh tiêu",
      "Đại lý thụ ủy"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Đại lý kinh tiêu",
    "legalGround": "Giáo trình GDTMQT — Phân loại đại lý thương mại",
    "explanation": "Đại lý kinh tiêu (Merchant Agent) hoạt động dưới danh nghĩa và chi phí của chính mình; thù lao thu được là phần chênh lệch giữa giá mua và giá bán.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 46"
    ]
  },
  {
    "id": "q-gdtmqt-060",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "multiple_choice",
    "lawReference": "Điều 170 Luật Thương mại Việt Nam 2005",
    "title": "Câu 59: Nhận định nào đúng:",
    "content": "Nhận định nào đúng:",
    "options": [
      "Bên giao đại lý là chủ sở hữu đối với hàng hóa đã giao cho bên đại lý",
      "Quyền hưởng thù lao môi giới luôn phát sinh từ thời điểm các bên được môi giới đã ký hợp đồng với nhau",
      "Hợp đồng đại lý và môi giới bắt buộc phải bằng văn bản",
      "Tất cả sai"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Bên giao đại lý là chủ sở hữu đối với hàng hóa đã giao cho bên đại lý",
    "legalGround": "Điều 170 Luật Thương mại Việt Nam 2005",
    "explanation": "Theo Điều 170 LTM 2005, bên giao đại lý là chủ sở hữu đối với hàng hóa hoặc tiền giao cho bên đại lý. (B sai vì thời điểm hưởng thù lao môi giới có thể thỏa thuận khác; C sai vì hợp đồng môi giới không bắt buộc bằng văn bản).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.2",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 24"
    ]
  },
  {
    "id": "q-gdtmqt-061",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "true_false",
    "lawReference": "Điều 150–151 Luật Thương mại Việt Nam 2005",
    "title": "Câu 60: Trung gian môi giới không tham gia ký kết nhưng có tham gia thực hiện hợp đồng.",
    "content": "Trung gian môi giới không tham gia ký kết nhưng có tham gia thực hiện hợp đồng.",
    "correctBool": false,
    "legalGround": "Điều 150–151 Luật Thương mại Việt Nam 2005",
    "explanation": "Sai. Trung gian môi giới chỉ làm cầu nối cho các bên đàm phán, giao kết hợp đồng; người môi giới không đứng tên ký kết và cũng không tham gia thực hiện hợp đồng.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.2",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-062",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "multiple_choice",
    "lawReference": "Điều 170 Luật Thương mại Việt Nam 2005",
    "title": "Câu 61: Theo Luật Thương mại VN 2005, quyền sở hữu hàng hóa trong đại lý thương mại:",
    "content": "Theo Luật Thương mại VN 2005, quyền sở hữu hàng hóa trong đại lý thương mại:",
    "options": [
      "Thuộc về bên giao đại lý",
      "Thuộc về bên đại lý",
      "Tùy từng trường hợp"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Thuộc về bên giao đại lý",
    "legalGround": "Điều 170 Luật Thương mại Việt Nam 2005",
    "explanation": "Theo Điều 170 LTM 2005, quyền sở hữu đối với hàng hóa và tiền tệ giao cho bên đại lý luôn thuộc về bên giao đại lý.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.2",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-063",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Phân loại đại lý (Mandatary)",
    "title": "Câu 62: Đại lý thụ ủy hoạt động với:",
    "content": "Đại lý thụ ủy hoạt động với:",
    "options": [
      "Danh nghĩa và chi phí của mình",
      "Danh nghĩa và chi phí của người ủy thác",
      "Danh nghĩa của mình và chi phí của người ủy thác"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Danh nghĩa và chi phí của người ủy thác",
    "legalGround": "Giáo trình GDTMQT — Phân loại đại lý (Mandatary)",
    "explanation": "Đại lý thụ ủy (Mandatary) thực hiện công việc nhân danh (danh nghĩa) và bằng chi phí của người ủy thác.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.2",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-064",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "true_false",
    "lawReference": "Điều 170 Luật Thương mại Việt Nam 2005",
    "title": "Câu 63: Theo Luật Thương mại Việt Nam 2005, đại lý thương mại có quyền sở hữu hàng hóa và tiền tệ của bên giao đại lý.",
    "content": "Theo Luật Thương mại Việt Nam 2005, đại lý thương mại có quyền sở hữu hàng hóa và tiền tệ của bên giao đại lý.",
    "correctBool": false,
    "legalGround": "Điều 170 Luật Thương mại Việt Nam 2005",
    "explanation": "Sai. Bên đại lý chỉ có quyền chiếm hữu hàng hóa để bán theo ủy quyền, quyền sở hữu vẫn thuộc về bên giao đại lý.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.2",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-065",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "multiple_choice",
    "lawReference": "Điều 141 Luật Thương mại Việt Nam 2005",
    "title": "Câu 64: Loại hình đại lý thụ ủy có đặc điểm tương tự với hình thức trung gian thương mại nào theo Luật Thương mại Việt Nam 2005?",
    "content": "Loại hình đại lý thụ ủy có đặc điểm tương tự với hình thức trung gian thương mại nào theo Luật Thương mại Việt Nam 2005?",
    "options": [
      "Đại diện cho thương nhân",
      "Ủy thác mua bán hàng hóa",
      "Đại lý thương mại",
      "Môi giới"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Đại diện cho thương nhân",
    "legalGround": "Điều 141 Luật Thương mại Việt Nam 2005",
    "explanation": "Đại lý thụ ủy hoạt động bằng danh nghĩa và chi phí của bên ủy thác, có đặc điểm tương đồng với hình thức Đại diện cho thương nhân trong Luật Thương mại 2005.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.2",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 11"
    ]
  },
  {
    "id": "q-gdtmqt-066",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "multiple_choice",
    "lawReference": "Khoản 11 Điều 3 Luật Thương mại Việt Nam 2005",
    "title": "Câu 65: Trung gian mua bán trên thị trường bao gồm:",
    "content": "Trung gian mua bán trên thị trường bao gồm:",
    "options": [
      "Môi giới, đại lý",
      "Môi giới, đại lý, ủy thác",
      "Đại diện, môi giới, ủy thác",
      "Đại diện, môi giới, ủy thác, đại lý"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Đại diện, môi giới, ủy thác, đại lý",
    "legalGround": "Khoản 11 Điều 3 Luật Thương mại Việt Nam 2005",
    "explanation": "Theo Luật Thương mại Việt Nam 2005, các hoạt động trung gian thương mại gồm 4 hình thức: đại diện cho thương nhân, môi giới thương mại, ủy thác mua bán hàng hóa và đại lý thương mại.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.2",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 11"
    ]
  },
  {
    "id": "q-gdtmqt-067",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Ưu nhược điểm của trung gian thương mại",
    "title": "Câu 66: Đâu là nhược điểm của buôn bán trung gian?",
    "content": "Đâu là nhược điểm của buôn bán trung gian?",
    "options": [
      "Mất sự liên hệ trực tiếp với thị trường",
      "Lợi nhuận bị chia sẻ",
      "Trung gian đòi hỏi yêu sách",
      "Cả 3 đáp án trên"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Cả 3 đáp án trên",
    "legalGround": "Giáo trình GDTMQT — Ưu nhược điểm của trung gian thương mại",
    "explanation": "Nhược điểm của buôn bán qua trung gian bao gồm: mất liên hệ trực tiếp với thị trường/khách hàng cuối, phải chia sẻ lợi nhuận (hoa hồng) và có thể bị trung gian đòi hỏi yêu sách.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.2",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 12"
    ]
  },
  {
    "id": "q-gdtmqt-068",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Nhập khẩu qua trung gian",
    "title": "Câu 67: Đặc điểm chính của loại nhập khẩu thông qua trung gian là:",
    "content": "Đặc điểm chính của loại nhập khẩu thông qua trung gian là:",
    "options": [
      "Lợi nhuận được chia sẻ giữa thương nhân kinh doanh dịch vụ trung gian thương mại và người ủy thác cho họ",
      "Tiết kiệm chi phí vận tải & đầu tư trực tiếp",
      "Nhanh chóng",
      "Tất cả đều đúng"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Tất cả đều đúng",
    "legalGround": "Giáo trình GDTMQT — Nhập khẩu qua trung gian",
    "explanation": "Nhập khẩu qua trung gian giúp thâm nhập thị trường nhanh chóng, tiết kiệm chi phí đầu tư trực tiếp/vận tải nhưng đồng thời phải chia sẻ lợi nhuận với trung gian.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.2",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 13"
    ]
  },
  {
    "id": "q-gdtmqt-069",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "multiple_choice",
    "lawReference": "Điều 150–153 Luật Thương mại Việt Nam 2005",
    "title": "Câu 68: Đâu là đặc điểm của hoạt động môi giới thương mại?",
    "content": "Đâu là đặc điểm của hoạt động môi giới thương mại?",
    "options": [
      "Hợp đồng môi giới phải tồn tại dưới dạng văn bản và có giá trị pháp lý tương đương",
      "Người môi giới có thể nhận thù lao của cả 2 bên bán và mua",
      "Hoạt động môi giới có thể diễn ra trong mọi lĩnh vực đời sống xã hội vì nó chưa chịu điều chỉnh của luật thương mại",
      "Tất cả đều sai"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Người môi giới có thể nhận thù lao của cả 2 bên bán và mua",
    "legalGround": "Điều 150–153 Luật Thương mại Việt Nam 2005",
    "explanation": "Người môi giới có thể nhận thù lao từ cả hai bên bán và mua nếu có thỏa thuận. (A sai vì LTM 2005 không bắt buộc hình thức văn bản cho HĐ môi giới; C sai vì môi giới thương mại chịu điều chỉnh của LTM 2005).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.2",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 14"
    ]
  },
  {
    "id": "q-gdtmqt-070",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "multiple_choice",
    "lawReference": "Điều 170 Luật Thương mại Việt Nam 2005",
    "title": "Câu 69: Theo Luật Thương mại 2005 của Việt Nam, quyền sở hữu hàng hóa trong đại lý thương mại:",
    "content": "Theo Luật Thương mại 2005 của Việt Nam, quyền sở hữu hàng hóa trong đại lý thương mại:",
    "options": [
      "Thuộc về bên giao đại lý",
      "Thuộc về bên đại lý",
      "Tùy trường hợp",
      "Đáp án khác"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Thuộc về bên giao đại lý",
    "legalGround": "Điều 170 Luật Thương mại Việt Nam 2005",
    "explanation": "Quyền sở hữu hàng hóa trong quan hệ đại lý thương mại thuộc về bên giao đại lý.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.2",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 15"
    ]
  },
  {
    "id": "q-gdtmqt-071",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Đại lý thụ ủy",
    "title": "Câu 70: Đại lý thụ ủy hoạt động với:",
    "content": "Đại lý thụ ủy hoạt động với:",
    "options": [
      "Danh nghĩa và chi phí của bên ủy thác",
      "Danh nghĩa và chi phí của chính mình",
      "Danh nghĩa của mình và chi phí của bên ủy thác",
      "Danh nghĩa của bên ủy thác và chi phí của mình"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Danh nghĩa và chi phí của bên ủy thác",
    "legalGround": "Giáo trình GDTMQT — Đại lý thụ ủy",
    "explanation": "Đại lý thụ ủy (Mandatary) hoạt động với danh nghĩa và chi phí của bên ủy thác.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.2",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 16"
    ]
  },
  {
    "id": "q-gdtmqt-072",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Phân loại đại lý theo danh nghĩa & chi phí",
    "title": "Câu 71: Đại lý nào thực hiện các công việc dưới danh nghĩa của người ủy thác còn chi phí của chính mình?",
    "content": "Đại lý nào thực hiện các công việc dưới danh nghĩa của người ủy thác còn chi phí của chính mình?",
    "options": [
      "Đại lý thụ ủy",
      "Đại lý hoa hồng",
      "Đại lý kinh tiêu",
      "Không có đại lý nào"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Không có đại lý nào",
    "legalGround": "Giáo trình GDTMQT — Phân loại đại lý theo danh nghĩa & chi phí",
    "explanation": "Không có loại đại lý nào hoạt động dưới danh nghĩa của người ủy thác nhưng lại tự chịu chi phí của chính mình. (Thụ ủy: danh nghĩa + chi phí của ủy thác; Hoa hồng: danh nghĩa mình + chi phí ủy thác; Kinh tiêu: danh nghĩa + chi phí của mình).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.2",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 17"
    ]
  },
  {
    "id": "q-gdtmqt-073",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Đại lý kinh tiêu",
    "title": "Câu 72: Đại lý nào thực hiện các công việc trên danh nghĩa và chi phí của chính mình?",
    "content": "Đại lý nào thực hiện các công việc trên danh nghĩa và chi phí của chính mình?",
    "options": [
      "Đại lý thụ ủy",
      "Đại lý hoa hồng",
      "Đại lý kinh tiêu",
      "Tổng đại lý"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Đại lý kinh tiêu",
    "legalGround": "Giáo trình GDTMQT — Đại lý kinh tiêu",
    "explanation": "Đại lý kinh tiêu thực hiện việc mua bán dưới danh nghĩa và chi phí của chính mình.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.2",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 18"
    ]
  },
  {
    "id": "q-gdtmqt-074",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "multiple_choice",
    "lawReference": "Điều 166 Luật Thương mại Việt Nam 2005",
    "title": "Câu 73: Bản chất của hoạt động đại lý thương mại là:",
    "content": "Bản chất của hoạt động đại lý thương mại là:",
    "options": [
      "Mua và bán lại hàng hóa",
      "Hoạt động mua bán đứt đoạn",
      "Bên đại lý chỉ nhân danh mình để mua hàng hóa cho bên ủy thác",
      "Tất cả đều sai"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Bên đại lý chỉ nhân danh mình để mua hàng hóa cho bên ủy thác",
    "legalGround": "Điều 166 Luật Thương mại Việt Nam 2005",
    "explanation": "Bản chất đại lý thương mại là bên đại lý nhân danh chính mình thực hiện việc mua hoặc bán hàng hóa cho bên giao đại lý (bên ủy thác) để hưởng thù lao, không phải mua đứt bán đoạn.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.2",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 19"
    ]
  },
  {
    "id": "q-gdtmqt-075",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Mua bán đối lưu (Countertrade)",
    "title": "Câu 74: Đâu không phải đặc điểm của phương thức buôn bán đối lưu?",
    "content": "Đâu không phải đặc điểm của phương thức buôn bán đối lưu?",
    "options": [
      "Hướng vào giá trị sử dụng",
      "Tiền là trung gian, tính giá trị hàng hóa",
      "Lợi nhuận bị chia sẻ",
      "Cân bằng lợi ích giữa các bên"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Lợi nhuận bị chia sẻ",
    "legalGround": "Giáo trình GDTMQT — Mua bán đối lưu (Countertrade)",
    "explanation": "Lợi nhuận bị chia sẻ là đặc điểm của phương thức buôn bán qua trung gian, không phải đặc điểm của mua bán đối lưu.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.2",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 20"
    ]
  },
  {
    "id": "q-gdtmqt-076",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Mua bán đối lưu (Countertrade)",
    "title": "Câu 75: Đâu không phải đặc điểm của mua bán đối lưu?",
    "content": "Đâu không phải đặc điểm của mua bán đối lưu?",
    "options": [
      "Người bán cũng là người mua",
      "Tiền tệ đóng vai trò trung gian thanh toán",
      "Đảm bảo cân bằng về giá trị sử dụng",
      "B & C đều đúng"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Tiền tệ đóng vai trò trung gian thanh toán",
    "legalGround": "Giáo trình GDTMQT — Mua bán đối lưu (Countertrade)",
    "explanation": "Trong mua bán đối lưu, tiền tệ chỉ đóng vai trò tính toán/quy đổi giá trị chứ không đóng vai trò trung gian thanh toán trực tiếp.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.2",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 22"
    ]
  },
  {
    "id": "q-gdtmqt-077",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "multiple_choice",
    "lawReference": "Điều 141 Luật Thương mại Việt Nam 2005",
    "title": "Câu 76: ............. là việc một thương nhân nhận ủy nhiệm của thương nhân khác để thực hiện các hoạt động thương mại với danh nghĩa, theo sự chỉ dẫn của thương nhân đó và được hưởng thù lao về việc đó:",
    "content": "............. là việc một thương nhân nhận ủy nhiệm của thương nhân khác để thực hiện các hoạt động thương mại với danh nghĩa, theo sự chỉ dẫn của thương nhân đó và được hưởng thù lao về việc đó:",
    "options": [
      "Xuất khẩu trung gian",
      "Đại diện thương mại",
      "Ủy thác thương mại",
      "Môi giới thương mại"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Đại diện thương mại",
    "legalGround": "Điều 141 Luật Thương mại Việt Nam 2005",
    "explanation": "Đại diện cho thương nhân là việc một thương nhân nhận ủy nhiệm của thương nhân khác để thực hiện các hoạt động thương mại với danh nghĩa và theo sự chỉ dẫn của thương nhân đó để hưởng thù lao.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.2",
      "UEL — 50 câu GDTMQT — Câu 25"
    ]
  },
  {
    "id": "q-gdtmqt-078",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "multiple_choice",
    "lawReference": "Điều 155 Luật Thương mại Việt Nam 2005",
    "title": "Câu 77: Giao hàng hóa xuất khẩu hoặc nhận hàng hóa nhập khẩu thì nhà xuất khẩu/nhà nhập khẩu:",
    "content": "Giao hàng hóa xuất khẩu hoặc nhận hàng hóa nhập khẩu thì nhà xuất khẩu/nhà nhập khẩu:",
    "options": [
      "Tùy theo mặt hàng xuất khẩu, nhập khẩu mà bắt buộc hoặc không bắt buộc nhà xuất khẩu hoặc nhập khẩu phải làm",
      "Có thể tự mình hoặc thông qua các trung gian thương mại như ủy thác thương mại để thực hiện thay mình",
      "Bắt buộc thông qua các trung gian thương mại như ủy thác thương mại để thực hiện",
      "Bắt buộc tự tổ chức toàn bộ quá trình thực hiện giao hàng hóa xuất khẩu hoặc nhận hàng hóa nhập khẩu"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Có thể tự mình hoặc thông qua các trung gian thương mại như ủy thác thương mại để thực hiện thay mình",
    "legalGround": "Điều 155 Luật Thương mại Việt Nam 2005",
    "explanation": "Nhà xuất khẩu/nhập khẩu có quyền lựa chọn tự mình tổ chức thực hiện giao nhận hàng hóa hoặc thông qua các trung gian thương mại như ủy thác xuất nhập khẩu.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.2",
      "UEL — 50 câu GDTMQT — Câu 39"
    ]
  },
  {
    "id": "q-gdtmqt-079",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Giao dịch qua trung gian thương mại (Môi giới, Đại lý, Ủy thác)",
    "type": "multiple_choice",
    "lawReference": "Điều 156 Luật Thương mại Việt Nam 2005",
    "title": "Câu 78: Tìm câu không đúng với các trung gian thương mại:",
    "content": "Tìm câu không đúng với các trung gian thương mại:",
    "options": [
      "Bên nhận ủy thác thương mại có thể nhận ủy thác của nhiều bên ủy thác khác nhau",
      "Công ty quản lý XK hoạt động với danh nghĩa của công ty ký hợp đồng quản lý XK",
      "Môi giới thương mại không đứng tên trong Hợp đồng mua bán hàng hóa quốc tế",
      "Bên nhận ủy thác thương mại chỉ nhận ủy thác của một bên ủy thác và không được nhận ủy thác của nhiều bên ủy thác khác nhau"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Bên nhận ủy thác thương mại chỉ nhận ủy thác của một bên ủy thác và không được nhận ủy thác của nhiều bên ủy thác khác nhau",
    "legalGround": "Điều 156 Luật Thương mại Việt Nam 2005",
    "explanation": "Nhận định D là không đúng vì theo Điều 156 LTM 2005, bên nhận ủy thác có quyền nhận ủy thác mua bán hàng hóa của nhiều bên ủy thác khác nhau (trừ khi có thỏa thuận độc quyền).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.2",
      "UEL — 50 câu GDTMQT — Câu 49"
    ]
  },
  {
    "id": "q-gdtmqt-080",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Điều 27 Luật Thương mại Việt Nam 2005",
    "title": "Câu 79: Câu nào sau đây là đúng?",
    "content": "Câu nào sau đây là đúng?",
    "options": [
      "Hoạt động mua bán hàng hóa quốc tế được thực hiện dưới các hình thức xuất khẩu, nhập khẩu, tạm nhập tái xuất, tạm xuất tái nhập và đầu tư trực tiếp.",
      "Hoạt động mua bán hàng hóa quốc tế được thực hiện dưới các hình thức xuất khẩu, nhập khẩu, tạm nhập tái xuất, tạm xuất tái nhập và chuyển khẩu qua cửa khẩu.",
      "Hoạt động mua bán hàng hóa quốc tế được thực hiện thông qua việc mua bán hàng hóa, cung cấp dịch vụ, đầu tư, xúc tiến thương mại và các hoạt động sinh lời khác.",
      "Hoạt động mua bán hàng hóa quốc tế được thực hiện dưới các hình thức xuất khẩu, nhập khẩu trực tiếp, không bao gồm xuất khẩu, nhập khẩu gián tiếp."
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Hoạt động mua bán hàng hóa quốc tế được thực hiện dưới các hình thức xuất khẩu, nhập khẩu, tạm nhập tái xuất, tạm xuất tái nhập và chuyển khẩu qua cửa khẩu.",
    "legalGround": "Điều 27 Luật Thương mại Việt Nam 2005",
    "explanation": "Theo Điều 27 LTM 2005, mua bán hàng hóa quốc tế được thực hiện dưới 5 hình thức: xuất khẩu, nhập khẩu, tạm nhập tái xuất, tạm xuất tái nhập và chuyển khẩu.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "Đề 1 (VN) — Câu 22"
    ]
  },
  {
    "id": "q-gdtmqt-085",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Lưu ý áp dụng quy tắc DPU",
    "title": "Câu 80: Một người mua theo điều kiện DPU Incoterms 2020 yêu cầu người bán dỡ hàng tại một địa điểm thiếu các cơ sở vật chất phù hợp. Người bán nên làm gì để tránh các rủi ro bổ sung, và điều kiện Incoterm thay thế nào có thể phù hợp hơn?",
    "content": "Một người mua theo điều kiện DPU Incoterms 2020 yêu cầu người bán dỡ hàng tại một địa điểm thiếu các cơ sở vật chất phù hợp. Người bán nên làm gì để tránh các rủi ro bổ sung, và điều kiện Incoterm thay thế nào có thể phù hợp hơn?",
    "options": [
      "Tiếp tục với điều kiện Incoterm ban đầu nhưng sửa đổi hợp đồng mua bán hàng hóa.",
      "Từ chối yêu cầu và chuyển sang FCA; hoặc yêu cầu người mua cung cấp cơ sở vật chất dỡ hàng.",
      "Chấp nhận yêu cầu nhưng yêu cầu chi phí xếp/dỡ hàng cao hơn hoặc đề xuất chuyển sang DDP.",
      "Chuyển sang CPT để tránh trách nhiệm dỡ hàng; hoặc yêu cầu người mua chịu mọi chi phí dỡ hàng."
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Từ chối yêu cầu và chuyển sang FCA; hoặc yêu cầu người mua cung cấp cơ sở vật chất dỡ hàng.",
    "legalGround": "Incoterms® 2020 — Lưu ý áp dụng quy tắc DPU",
    "explanation": "Nếu địa điểm đến không có phương tiện/cơ sở vật chất phù hợp để dỡ hàng, người bán không nên dùng DPU (vì người bán chịu rủi ro và chi phí dỡ hàng) mà nên từ chối chuyển sang điều kiện khác (như FCA/DAP) hoặc yêu cầu người mua cung cấp thiết bị dỡ hàng.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "Đề Gửi (Song ngữ Anh–Việt) — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-086",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Điều 27–30 Luật Thương mại 2005 — Phân biệt Chuyển tải & Chuyển khẩu/TNTX",
    "title": "Câu 81: Một công ty Việt Nam và một công ty Hoa Kỳ ký hợp đồng mua bán cá basa. Hàng hóa được vận chuyển từ Việt Nam đến Singapore bằng tàu X, sau đó được chuyển sang tàu Y để vận chuyển đến Hoa Kỳ. Hình thức kinh doanh này được gọi là:",
    "content": "Một công ty Việt Nam và một công ty Hoa Kỳ ký hợp đồng mua bán cá basa. Hàng hóa được vận chuyển từ Việt Nam đến Singapore bằng tàu X, sau đó được chuyển sang tàu Y để vận chuyển đến Hoa Kỳ. Hình thức kinh doanh này được gọi là:",
    "options": [
      "Chuyển khẩu",
      "Tạm nhập tái xuất",
      "Tạm xuất tái nhập",
      "Không có câu nào đúng"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Không có câu nào đúng",
    "legalGround": "Điều 27–30 Luật Thương mại 2005 — Phân biệt Chuyển tải & Chuyển khẩu/TNTX",
    "explanation": "Không có câu nào đúng. Đây chỉ là nghiệp vụ chuyển tải (transshipment) trong một hợp đồng mua bán trực tiếp giữa 2 bên (VN và Hoa Kỳ), không phải chuyển khẩu hay tạm nhập tái xuất (vốn đòi hỏi 3 bên và 2 hợp đồng mua-bán độc lập).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "Đề Gửi (Song ngữ Anh–Việt) — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-087",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Điều khoản Số lượng & Dung sai (Tolerance) trong HĐMBHHQT",
    "title": "Câu 82: Hợp đồng mua bán mặt hàng phân bón. Số lượng là 10.000 MT ± 10% at buyer's option. Tại thời điểm giao hàng, giá thị trường của hàng hóa tăng so với giá hợp đồng. Hỏi người bán sẽ giao số lượng bao nhiêu?",
    "content": "Hợp đồng mua bán mặt hàng phân bón. Số lượng là 10.000 MT ± 10% at buyer's option. Tại thời điểm giao hàng, giá thị trường của hàng hóa tăng so với giá hợp đồng. Hỏi người bán sẽ giao số lượng bao nhiêu?",
    "options": [
      "Tùy người mua quy định",
      "9.000 MT",
      "11.000 MT"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Tùy người mua quy định",
    "legalGround": "Điều khoản Số lượng & Dung sai (Tolerance) trong HĐMBHHQT",
    "explanation": "Vì hợp đồng quy định dung sai \"± 10% at buyer's option\", quyền lựa chọn số lượng giao cụ thể thuộc về người mua (khi giá thị trường tăng, người mua sẽ chỉ định giao tối đa 11.000 MT, nhưng người bán vẫn phải chờ chỉ định của người mua).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-088",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Điều 27–30 Luật Thương mại Việt Nam 2005",
    "title": "Câu 83: Doanh nghiệp Việt Nam và Hoa Kỳ ký hợp đồng mua bán mặt hàng cá basa. Hàng hóa được vận chuyển từ Việt Nam sang Singapore bằng con tàu X. Sau đó, hàng được đưa lên con tàu Y để vận chuyển sang Hoa Kỳ. Đây là hình thức kinh doanh:",
    "content": "Doanh nghiệp Việt Nam và Hoa Kỳ ký hợp đồng mua bán mặt hàng cá basa. Hàng hóa được vận chuyển từ Việt Nam sang Singapore bằng con tàu X. Sau đó, hàng được đưa lên con tàu Y để vận chuyển sang Hoa Kỳ. Đây là hình thức kinh doanh:",
    "options": [
      "Chuyển khẩu",
      "Tạm nhập tái xuất",
      "Tạm xuất tái nhập",
      "Không câu nào đúng"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Không câu nào đúng",
    "legalGround": "Điều 27–30 Luật Thương mại Việt Nam 2005",
    "explanation": "Không câu nào đúng. Giao dịch chỉ có 2 bên (DN Việt Nam và DN Hoa Kỳ) và 1 hợp đồng mua bán; việc chuyển từ tàu X sang tàu Y tại Singapore chỉ là nghiệp vụ chuyển tải (transshipment).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 20"
    ]
  },
  {
    "id": "q-gdtmqt-089",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 (FCA) & Điều khoản Dung sai",
    "title": "Câu 84: Hợp đồng mua bán quy định 350 USD/MT FCA Hai Phong Port Incoterms 2020. Số lượng là 20 MT ± 10% at seller's option. Người bán đã giao 19 MT. Trong quá trình vận chuyển, hàng hóa bị thiệt hại do tàu bị mất tích. Nhà nhập khẩu không nhận được hàng. Số tiền mà nhà nhập khẩu phải thanh toán cho người bán là:",
    "content": "Hợp đồng mua bán quy định 350 USD/MT FCA Hai Phong Port Incoterms 2020. Số lượng là 20 MT ± 10% at seller's option. Người bán đã giao 19 MT. Trong quá trình vận chuyển, hàng hóa bị thiệt hại do tàu bị mất tích. Nhà nhập khẩu không nhận được hàng. Số tiền mà nhà nhập khẩu phải thanh toán cho người bán là:",
    "options": [
      "6.650 USD",
      "0 USD",
      "7.000 USD"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "6.650 USD",
    "legalGround": "Incoterms® 2020 (FCA) & Điều khoản Dung sai",
    "explanation": "Người bán được quyền chọn dung sai (±10% -> từ 18 đến 22 MT), nên giao 19 MT là hoàn thành nghĩa vụ. Theo FCA Hai Phong, rủi ro chuyển sang người mua từ lúc giao cho người chuyên chở tại Hải Phòng. Tàu mất tích là rủi ro người mua, nên người mua vẫn phải thanh toán 19 × 350 = 6.650 USD.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 27"
    ]
  },
  {
    "id": "q-gdtmqt-090",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "true_false",
    "lawReference": "Giáo trình GDTMQT — Kinh doanh Tái xuất (Re-export)",
    "title": "Câu 85: Trong kinh doanh tái xuất, người kinh doanh tái xuất có thể chế biến lại hàng hóa để thêm giá trị gia tăng cho hàng hóa.",
    "content": "Trong kinh doanh tái xuất, người kinh doanh tái xuất có thể chế biến lại hàng hóa để thêm giá trị gia tăng cho hàng hóa.",
    "correctBool": false,
    "legalGround": "Giáo trình GDTMQT — Kinh doanh Tái xuất (Re-export)",
    "explanation": "Sai. Đặc điểm cốt lõi của kinh doanh tái xuất là hàng hóa không trải qua quá trình gia công, chế biến làm thay đổi bản chất hay gia tăng giá trị sản phẩm.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 29"
    ]
  },
  {
    "id": "q-gdtmqt-091",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Điều khoản Số lượng & Dung sai — At Seller's Option",
    "title": "Câu 86: Một hợp đồng xuất khẩu cà phê điều khoản số lượng quy định \"Quantity: 3,000 MTS, more or less 10%, at seller's option\". Người bán giao 2.850 mét tấn, như vậy:",
    "content": "Một hợp đồng xuất khẩu cà phê điều khoản số lượng quy định \"Quantity: 3,000 MTS, more or less 10%, at seller's option\". Người bán giao 2.850 mét tấn, như vậy:",
    "options": [
      "Trước khi giao hàng, người bán phải hỏi ý kiến người mua vì người mua được quyền chọn dung sai",
      "Người bán phải giao bổ sung 150 mét tấn hàng nếu người mua yêu cầu vì người mua là người được quyền chọn dung sai",
      "Người bán đã hoàn thành nghĩa vụ giao hàng đúng theo số lượng hợp đồng quy định",
      "Người bán đã vi phạm hợp đồng vì không giao đúng số lượng hợp đồng quy định"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Người bán đã hoàn thành nghĩa vụ giao hàng đúng theo số lượng hợp đồng quy định",
    "legalGround": "Điều khoản Số lượng & Dung sai — At Seller's Option",
    "explanation": "Với dung sai ±10% theo quyền chọn của người bán (2.700–3.300 MT), việc người bán giao 2.850 MT nằm hoàn toàn trong phạm vi cho phép -> Người bán đã hoàn thành nghĩa vụ giao hàng đúng hợp đồng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 30"
    ]
  },
  {
    "id": "q-gdtmqt-092",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Các hình thức Mua bán đối lưu (Buy-back)",
    "title": "Câu 87: Một bên giao dây chuyền sản xuất và cam kết với bên kia mua lại các sản phẩm do dây chuyền đó sản xuất ra, đây là hình thức giao dịch:",
    "content": "Một bên giao dây chuyền sản xuất và cam kết với bên kia mua lại các sản phẩm do dây chuyền đó sản xuất ra, đây là hình thức giao dịch:",
    "options": [
      "Mua đối lưu (Counter purchase)",
      "Hàng đổi hàng (Barter)",
      "Mua lại sản phẩm (Buy-back)",
      "Bù trừ / Bồi hoàn (Compensation)"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Mua lại sản phẩm (Buy-back)",
    "legalGround": "Giáo trình GDTMQT — Các hình thức Mua bán đối lưu (Buy-back)",
    "explanation": "Mua lại sản phẩm (Buy-back) là hình thức một bên cung cấp máy móc, dây chuyền sản xuất/công nghệ và cam kết mua lại sản phẩm do chính dây chuyền đó sản xuất ra để thanh toán.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 38"
    ]
  },
  {
    "id": "q-gdtmqt-093",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Điều 29 Luật Thương mại Việt Nam 2005",
    "title": "Câu 88: Hàng hóa được vận chuyển từ nước A vào nước B, sau đó vận chuyển sang nước C. Hàng hóa có làm thủ tục nhập khẩu vào và xuất khẩu ra khỏi nước B. Đây là hình thức giao dịch:",
    "content": "Hàng hóa được vận chuyển từ nước A vào nước B, sau đó vận chuyển sang nước C. Hàng hóa có làm thủ tục nhập khẩu vào và xuất khẩu ra khỏi nước B. Đây là hình thức giao dịch:",
    "options": [
      "Tạm nhập tái xuất",
      "Tạm xuất tái nhập",
      "Chuyển khẩu",
      "Gia công quốc tế"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Tạm nhập tái xuất",
    "legalGround": "Điều 29 Luật Thương mại Việt Nam 2005",
    "explanation": "Hàng hóa được đưa từ nước A vào nước B có làm thủ tục nhập khẩu vào B, sau đó làm thủ tục xuất khẩu sang nước C chính là hình thức kinh doanh Tạm nhập tái xuất.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 39"
    ]
  },
  {
    "id": "q-gdtmqt-094",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Điều 13 Nghị định 69/2018/NĐ-CP",
    "title": "Câu 89: Công ty A làm thủ tục nhập khẩu lô hàng máy đóng gói vào Việt Nam và chờ xuất cho đối tác ở nước ngoài. Vậy lô hàng này theo quy định được lưu lại tại Việt Nam bao lâu? (tạm nhập tái xuất)",
    "content": "Công ty A làm thủ tục nhập khẩu lô hàng máy đóng gói vào Việt Nam và chờ xuất cho đối tác ở nước ngoài. Vậy lô hàng này theo quy định được lưu lại tại Việt Nam bao lâu? (tạm nhập tái xuất)",
    "options": [
      "Không quá 30 ngày kể từ ngày hoàn thành thủ tục nhập khẩu",
      "Không quá 60 ngày kể từ ngày hoàn thành thủ tục nhập khẩu",
      "Không quá 3 tháng kể từ ngày hoàn thành thủ tục nhập khẩu",
      "Không quá 12 tháng kể từ ngày hoàn thành thủ tục nhập khẩu"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Không quá 60 ngày kể từ ngày hoàn thành thủ tục nhập khẩu",
    "legalGround": "Điều 13 Nghị định 69/2018/NĐ-CP",
    "explanation": "Theo Nghị định 69/2018/NĐ-CP, hàng hóa kinh doanh tạm nhập, tái xuất được lưu lại tại Việt Nam không quá 60 ngày kể từ ngày hoàn thành thủ tục hải quan tạm nhập (nếu cần kéo dài có thể gia hạn tối đa 2 lần, mỗi lần không quá 30 ngày).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 49"
    ]
  },
  {
    "id": "q-gdtmqt-095",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Điều 61 Luật Hải quan 2014",
    "title": "Câu 90: Đối với hình thức chuyển khẩu mà hàng hóa được vận chuyển đi qua lãnh thổ Việt Nam thì thời hạn tối đa lưu ở kho ngoại quan là:",
    "content": "Đối với hình thức chuyển khẩu mà hàng hóa được vận chuyển đi qua lãnh thổ Việt Nam thì thời hạn tối đa lưu ở kho ngoại quan là:",
    "options": [
      "3 tháng kể từ ngày đưa hàng vào kho",
      "6 tháng kể từ ngày đưa hàng vào kho",
      "9 tháng kể từ ngày đưa hàng vào kho",
      "12 tháng kể từ ngày đưa hàng vào kho"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "12 tháng kể từ ngày đưa hàng vào kho",
    "legalGround": "Điều 61 Luật Hải quan 2014",
    "explanation": "Hàng hóa gửi kho ngoại quan được lưu giữ trong thời gian không quá 12 tháng kể từ ngày được gửi vào kho (có thể gia hạn 1 lần không quá 12 tháng nếu có lý do chính đáng).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 50"
    ]
  },
  {
    "id": "q-gdtmqt-096",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Điều khoản Dung sai — At Buyer's Option",
    "title": "Câu 91: Hợp đồng xuất khẩu gạo quy định \"Quantity: 500 MTS +/- 10% at the Buyer's option\". Lúc thực hiện hợp đồng, giá thị trường của hàng hóa đang giảm so với giá hợp đồng. Người bán giao bao nhiêu hàng để được lợi nhất?",
    "content": "Hợp đồng xuất khẩu gạo quy định \"Quantity: 500 MTS +/- 10% at the Buyer's option\". Lúc thực hiện hợp đồng, giá thị trường của hàng hóa đang giảm so với giá hợp đồng. Người bán giao bao nhiêu hàng để được lợi nhất?",
    "options": [
      "500 MTS",
      "450 MTS",
      "550 MTS",
      "Tùy người mua chỉ định"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Tùy người mua chỉ định",
    "legalGround": "Điều khoản Dung sai — At Buyer's Option",
    "explanation": "Quyền chọn dung sai thuộc về người mua (\"at the Buyer's option\"), do đó người bán phải giao theo số lượng do người mua chỉ định (giá thị trường giảm nên người mua có lợi nhất khi chỉ định nhận tối thiểu 450 MTS).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 54"
    ]
  },
  {
    "id": "q-gdtmqt-097",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Nghiệp vụ Sở giao dịch hàng hóa",
    "title": "Câu 92: Tại sở giao dịch hàng hóa, ông A ký hợp đồng bán 100 MTS cà phê với giá 500 USD/MT, giao hàng và thanh toán vào 3 tháng sau. Đây là nghiệp vụ:",
    "content": "Tại sở giao dịch hàng hóa, ông A ký hợp đồng bán 100 MTS cà phê với giá 500 USD/MT, giao hàng và thanh toán vào 3 tháng sau. Đây là nghiệp vụ:",
    "options": [
      "Giao ngay",
      "Kỳ hạn",
      "Quyền chọn",
      "Tự bảo hiểm"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Kỳ hạn",
    "legalGround": "Giáo trình GDTMQT — Nghiệp vụ Sở giao dịch hàng hóa",
    "explanation": "Hợp đồng xác định giá cả tại thời điểm ký kết nhưng việc giao hàng và thanh toán thực hiện sau một kỳ hạn nhất định (3 tháng) là giao dịch kỳ hạn (Forward/Futures).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 55"
    ]
  },
  {
    "id": "q-gdtmqt-098",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Mua bán đối lưu (Offset)",
    "title": "Câu 93: Nghiệp vụ một bên dùng hàng hóa hoặc dịch vụ để đổi lấy những ưu đãi hoặc ân huệ là nghiệp vụ gì?",
    "content": "Nghiệp vụ một bên dùng hàng hóa hoặc dịch vụ để đổi lấy những ưu đãi hoặc ân huệ là nghiệp vụ gì?",
    "options": [
      "Hàng đổi hàng (Barter)",
      "Bù trừ (Compensation)",
      "Mua đối lưu (Counter-purchase)",
      "Bồi hoàn (Offset)"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Bồi hoàn (Offset)",
    "legalGround": "Giáo trình GDTMQT — Mua bán đối lưu (Offset)",
    "explanation": "Giao dịch bồi hoàn (Offset) là nghiệp vụ một bên dùng hàng hóa/dịch vụ (thường là dự án công nghệ cao, quốc phòng) kèm cam kết mua hàng, chuyển giao công nghệ hoặc dành ưu đãi/ân huệ cho nước nhập khẩu.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 56"
    ]
  },
  {
    "id": "q-gdtmqt-099",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Điều 43 Nghị định 69/2018/NĐ-CP — Gia công chuyển tiếp",
    "title": "Câu 94: Trường hợp nào sau đây được xem là gia công chuyển tiếp theo quy định của pháp luật Việt Nam:",
    "content": "Trường hợp nào sau đây được xem là gia công chuyển tiếp theo quy định của pháp luật Việt Nam:",
    "options": [
      "Sản phẩm gia công của hợp đồng gia công này được sử dụng làm nguyên liệu gia công cho hợp đồng gia công khác tại Việt Nam",
      "Sản phẩm gia công của hợp đồng gia công công đoạn trước được giao cho thương nhân theo chỉ định của bên đặt gia công cho hợp đồng gia công công đoạn tiếp theo",
      "A & B đúng",
      "A & B sai"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "A & B đúng",
    "legalGround": "Điều 43 Nghị định 69/2018/NĐ-CP — Gia công chuyển tiếp",
    "explanation": "Cả A và B đều đúng: Gia công chuyển tiếp là trường hợp sản phẩm gia công của hợp đồng công đoạn trước được chuyển làm nguyên liệu cho hợp đồng gia công công đoạn tiếp theo tại Việt Nam theo chỉ định của bên đặt gia công.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 19"
    ]
  },
  {
    "id": "q-gdtmqt-100",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Luật Thuế XNK 2016 & Nghị định 69/2018/NĐ-CP",
    "title": "Câu 95: Đâu là đặc điểm của kinh doanh tái xuất theo quy định của pháp luật Việt Nam:",
    "content": "Đâu là đặc điểm của kinh doanh tái xuất theo quy định của pháp luật Việt Nam:",
    "options": [
      "Không nộp thuế khi tạm nhập và tái xuất",
      "Hàng hóa không được lưu giữ tại VN hơn 60 ngày và không được phép gia hạn",
      "Nộp thuế khi tạm nhập và được hoàn thuế khi tái xuất",
      "Hợp đồng xuất khẩu phải được ký sau hợp đồng nhập khẩu"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Nộp thuế khi tạm nhập và được hoàn thuế khi tái xuất",
    "legalGround": "Luật Thuế XNK 2016 & Nghị định 69/2018/NĐ-CP",
    "explanation": "Trong kinh doanh tạm nhập tái xuất, doanh nghiệp phải nộp thuế nhập khẩu (hoặc có bảo lãnh ngân hàng) khi tạm nhập và được hoàn thuế khi thực hiện tái xuất. (Lưu giữ tối đa 60 ngày nhưng được phép gia hạn; HĐ XK có thể ký trước hoặc sau HĐ NK).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 20"
    ]
  },
  {
    "id": "q-gdtmqt-101",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Giao dịch bồi hoàn (Offset)",
    "title": "Câu 96: Việt Nam mua máy bay của Hoa Kỳ với điều kiện một số linh kiện nhất định của máy bay này phải được cung cấp từ Việt Nam. Đây là hình thức giao dịch:",
    "content": "Việt Nam mua máy bay của Hoa Kỳ với điều kiện một số linh kiện nhất định của máy bay này phải được cung cấp từ Việt Nam. Đây là hình thức giao dịch:",
    "options": [
      "Mua đối lưu (Counter-purchase)",
      "Giao dịch bồi hoàn (Offset)",
      "Bù trừ (Compensation)",
      "Mua lại sản phẩm (Buy-backs)"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Giao dịch bồi hoàn (Offset)",
    "legalGround": "Giáo trình GDTMQT — Giao dịch bồi hoàn (Offset)",
    "explanation": "Mua máy bay kèm điều kiện linh kiện nội địa được cung cấp từ Việt Nam (nội địa hóa/bồi hoàn trực tiếp) là hình thức Giao dịch bồi hoàn (Offset).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 23"
    ]
  },
  {
    "id": "q-gdtmqt-102",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Biện pháp bảo đảm trong Mua bán đối lưu",
    "title": "Câu 97: Loại L/C được sử dụng trong mua bán đối lưu:",
    "content": "Loại L/C được sử dụng trong mua bán đối lưu:",
    "options": [
      "L/C giáp lưng",
      "L/C không hủy ngang",
      "L/C dự phòng",
      "L/C đối ứng"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "L/C đối ứng",
    "legalGround": "Giáo trình GDTMQT — Biện pháp bảo đảm trong Mua bán đối lưu",
    "explanation": "Trong mua bán đối lưu, các bên thường sử dụng L/C đối ứng (Reciprocal L/C) — trong đó L/C thứ nhất chỉ có hiệu lực khi bên kia mở L/C đối ứng lại.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-103",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Đặc điểm Mua bán đối lưu",
    "title": "Câu 98: Đặc điểm nào sau đây không chính xác khi nói về mua bán đối lưu?",
    "content": "Đặc điểm nào sau đây không chính xác khi nói về mua bán đối lưu?",
    "options": [
      "Người bán đồng thời là người mua",
      "Đồng tiền chỉ có chức năng thanh toán",
      "Phải đảm bảo sự cân bằng",
      "Quan tâm tới giá trị sử dụng hơn giá trị"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Đồng tiền chỉ có chức năng thanh toán",
    "legalGround": "Giáo trình GDTMQT — Đặc điểm Mua bán đối lưu",
    "explanation": "Nhận định \"Đồng tiền chỉ có chức năng thanh toán\" là KHÔNG chính xác. Trong mua bán đối lưu, đồng tiền chỉ đóng vai trò tính toán/định giá hàng hóa chứ không dùng để thanh toán trực tiếp.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 9"
    ]
  },
  {
    "id": "q-gdtmqt-104",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Điều 29 Luật Thương mại 2005 — Kinh doanh Tạm nhập tái xuất",
    "title": "Câu 99: Tạm nhập tái xuất đúng thực nghĩa là giao dịch:",
    "content": "Tạm nhập tái xuất đúng thực nghĩa là giao dịch:",
    "options": [
      "3 bên, 2 hợp đồng",
      "3 bên, 1 hợp đồng",
      "3 bên, 3 hợp đồng",
      "Tùy từng trường hợp"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "3 bên, 2 hợp đồng",
    "legalGround": "Điều 29 Luật Thương mại 2005 — Kinh doanh Tạm nhập tái xuất",
    "explanation": "Kinh doanh tạm nhập tái xuất đúng thực nghĩa gồm 3 bên (nước XK, nước tái xuất, nước NK) và được thực hiện thông qua 2 hợp đồng mua bán độc lập (HĐ nhập khẩu và HĐ xuất khẩu).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-105",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "true_false",
    "lawReference": "Điều 43 Nghị định 69/2018/NĐ-CP",
    "title": "Câu 100: Công ty Nhật Bản đặt hai công ty Việt Nam gia công, công ty thứ nhất làm phần thô, công ty thứ hai hoàn thiện sản phẩm. Đây được gọi là gia công chuyển tiếp.",
    "content": "Công ty Nhật Bản đặt hai công ty Việt Nam gia công, công ty thứ nhất làm phần thô, công ty thứ hai hoàn thiện sản phẩm. Đây được gọi là gia công chuyển tiếp.",
    "correctBool": true,
    "legalGround": "Điều 43 Nghị định 69/2018/NĐ-CP",
    "explanation": "Đúng. Thành phẩm công đoạn thô của công ty thứ nhất được chuyển sang làm đầu vào cho công ty thứ hai hoàn thiện sản phẩm chính là gia công chuyển tiếp.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 11"
    ]
  },
  {
    "id": "q-gdtmqt-106",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Luật Đấu thầu Việt Nam — Phương thức 1 giai đoạn 2 túi hồ sơ",
    "title": "Câu 101: Trong đấu thầu 1 giai đoạn, 2 túi hồ sơ, đề xuất nào sẽ được xem xét trước?",
    "content": "Trong đấu thầu 1 giai đoạn, 2 túi hồ sơ, đề xuất nào sẽ được xem xét trước?",
    "options": [
      "Kỹ thuật",
      "Tài chính",
      "Xem xét đồng thời"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Kỹ thuật",
    "legalGround": "Luật Đấu thầu Việt Nam — Phương thức 1 giai đoạn 2 túi hồ sơ",
    "explanation": "Trong đấu thầu 1 giai đoạn 2 túi hồ sơ, hồ sơ đề xuất về Kỹ thuật được mở và đánh giá trước; chỉ các nhà thầu vượt qua vòng kỹ thuật mới được mở túi đề xuất về Tài chính.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 12"
    ]
  },
  {
    "id": "q-gdtmqt-107",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "true_false",
    "lawReference": "Luật Đấu thầu Việt Nam — Nguyên tắc lựa chọn nhà thầu",
    "title": "Câu 102: Trong giao dịch đấu thầu, bên dự thầu nào cung cấp hàng hóa/dịch vụ với mức giá thấp nhất sẽ được lựa chọn.",
    "content": "Trong giao dịch đấu thầu, bên dự thầu nào cung cấp hàng hóa/dịch vụ với mức giá thấp nhất sẽ được lựa chọn.",
    "correctBool": false,
    "legalGround": "Luật Đấu thầu Việt Nam — Nguyên tắc lựa chọn nhà thầu",
    "explanation": "Sai. Bên mời thầu không chỉ xét giá thấp nhất mà phải đánh giá tổng hợp năng lực, yêu cầu kỹ thuật và giá đánh giá theo hồ sơ mời thầu.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 13"
    ]
  },
  {
    "id": "q-gdtmqt-108",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "true_false",
    "lawReference": "Giáo trình GDTMQT — Sở giao dịch hàng hóa (Giao dịch kỳ hạn)",
    "title": "Câu 103: Trong giao dịch kỳ hạn, người bán sẽ thiệt hại nếu trong tương lai giá thị trường giảm xuống so với thời điểm ký kết hợp đồng.",
    "content": "Trong giao dịch kỳ hạn, người bán sẽ thiệt hại nếu trong tương lai giá thị trường giảm xuống so với thời điểm ký kết hợp đồng.",
    "correctBool": false,
    "legalGround": "Giáo trình GDTMQT — Sở giao dịch hàng hóa (Giao dịch kỳ hạn)",
    "explanation": "Sai. Trong giao dịch kỳ hạn, người bán (người đầu cơ giá xuống — Bear) đã chốt trước giá bán cố định; nếu giá thị trường tương lai GIẢM xuống, người bán sẽ thu được LÃI (chênh lệch giá hợp đồng cao hơn giá mua bù trên thị trường).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 14"
    ]
  },
  {
    "id": "q-gdtmqt-109",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Nghiệp vụ Tự bảo hiểm (Hedging)",
    "title": "Câu 104: Nghiệp vụ tự bảo hiểm được tiến hành bằng cách kết hợp:",
    "content": "Nghiệp vụ tự bảo hiểm được tiến hành bằng cách kết hợp:",
    "options": [
      "Mua ngoài thị trường thực tế, Bán tại Sở giao dịch",
      "Bán ngoài thị trường thực tế, Mua tại Sở giao dịch",
      "Bán ngoài thị trường thực tế, Bán tại Sở giao dịch",
      "Không có phương án đúng"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Mua ngoài thị trường thực tế, Bán tại Sở giao dịch",
    "legalGround": "Giáo trình GDTMQT — Nghiệp vụ Tự bảo hiểm (Hedging)",
    "explanation": "Nghiệp vụ tự bảo hiểm (Hedging) được thực hiện bằng cách tiến hành đồng thời hai giao dịch ngược chiều nhau giữa thị trường thực tế và Sở giao dịch: Mua ngoài thực tế & Bán tại Sở giao dịch (A), hoặc Bán ngoài thực tế & Mua tại Sở giao dịch (B). (Cả A và B đều là hai chiều của Hedging; chọn A đại diện cho chiều bán phòng vệ).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 15"
    ]
  },
  {
    "id": "q-gdtmqt-110",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Điều 27 Luật Thương mại Việt Nam 2005",
    "title": "Câu 105: Mua bán hàng hóa quốc tế theo Luật Thương mại Việt Nam 2005 bao gồm:",
    "content": "Mua bán hàng hóa quốc tế theo Luật Thương mại Việt Nam 2005 bao gồm:",
    "options": [
      "Chuyển cửa khẩu",
      "Gia công quốc tế",
      "XK, NK tại chỗ",
      "Không có đáp án đúng"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Không có đáp án đúng",
    "legalGround": "Điều 27 Luật Thương mại Việt Nam 2005",
    "explanation": "Theo Điều 27 LTM 2005, 5 hình thức mua bán hàng hóa quốc tế là XK, NK, tạm nhập tái xuất, tạm xuất tái nhập và chuyển khẩu; không có phương án nào trong A, B, C là đúng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 18"
    ]
  },
  {
    "id": "q-gdtmqt-111",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "true_false",
    "lawReference": "Giáo trình GDTMQT — Kinh doanh Tái xuất",
    "title": "Câu 106: Trong kinh doanh tái xuất, hàng hóa không được trải qua quá trình gia công chế biến thêm nào.",
    "content": "Trong kinh doanh tái xuất, hàng hóa không được trải qua quá trình gia công chế biến thêm nào.",
    "correctBool": true,
    "legalGround": "Giáo trình GDTMQT — Kinh doanh Tái xuất",
    "explanation": "Đúng. Hàng hóa kinh doanh tái xuất không trải qua bất kỳ quá trình gia công, chế biến nào làm thay đổi đặc tính/bản chất hàng hóa.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-112",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "true_false",
    "lawReference": "Giáo trình GDTMQT — Đấu giá quốc tế",
    "title": "Câu 107: Giao dịch đấu giá thường tiến hành với hàng hóa hữu hình.",
    "content": "Giao dịch đấu giá thường tiến hành với hàng hóa hữu hình.",
    "correctBool": true,
    "legalGround": "Giáo trình GDTMQT — Đấu giá quốc tế",
    "explanation": "Đúng. Đấu giá quốc tế thường áp dụng cho các hàng hóa hữu hình có tính cá biệt, khó tiêu chuẩn hóa (nông sản đặc thù, gỗ quý, lông thú, hoa, tác phẩm nghệ thuật...) để người mua xem hàng trước.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-113",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Thanh toán trong Gia công quốc tế",
    "title": "Câu 108: Trong gia công quốc tế, Master L/C và Baby L/C có đặc điểm gì?",
    "content": "Trong gia công quốc tế, Master L/C và Baby L/C có đặc điểm gì?",
    "options": [
      "Giá trị của Master L/C nhỏ hơn Baby L/C",
      "Master L/C luôn là L/C trả ngay",
      "Baby L/C luôn là L/C trả ngay",
      "Master L/C luôn là L/C trả sau"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Master L/C luôn là L/C trả sau",
    "legalGround": "Giáo trình GDTMQT — Thanh toán trong Gia công quốc tế",
    "explanation": "Trong gia công quốc tế sử dụng cặp Master L/C và Baby L/C, Master L/C (giá trị thành phẩm lớn hơn Baby L/C nhập nguyên phụ liệu) thường là L/C trả sau/thanh toán sau khi giao thành phẩm để đối ứng chi phí nguyên liệu.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-114",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Đặc điểm Mua bán đối lưu",
    "title": "Câu 109: Đặc điểm nào sau đây không chính xác khi nói về mua bán đối lưu?",
    "content": "Đặc điểm nào sau đây không chính xác khi nói về mua bán đối lưu?",
    "options": [
      "Người bán đồng thời là người mua",
      "Đồng tiền chỉ có chức năng tính toán",
      "Phải đảm bảo sự cân bằng",
      "Quan tâm tới giá trị hơn giá trị sử dụng"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Quan tâm tới giá trị hơn giá trị sử dụng",
    "legalGround": "Giáo trình GDTMQT — Đặc điểm Mua bán đối lưu",
    "explanation": "Nhận định \"Quan tâm tới giá trị hơn giá trị sử dụng\" là KHÔNG chính xác. Mua bán đối lưu hướng tới giá trị sử dụng của hàng hóa đổi lấy hơn là giá trị trao đổi tiền tệ.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 9"
    ]
  },
  {
    "id": "q-gdtmqt-115",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Điều 30 Luật Thương mại Việt Nam 2005",
    "title": "Câu 110: Chuyển khẩu hàng hóa là giao dịch được tiến hành giữa:",
    "content": "Chuyển khẩu hàng hóa là giao dịch được tiến hành giữa:",
    "options": [
      "3 bên, 2 hợp đồng",
      "3 bên, 1 hợp đồng",
      "3 bên, 3 hợp đồng",
      "Tùy từng trường hợp"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "3 bên, 2 hợp đồng",
    "legalGround": "Điều 30 Luật Thương mại Việt Nam 2005",
    "explanation": "Chuyển khẩu hàng hóa là giao dịch 3 bên (bên XK, bên kinh doanh chuyển khẩu, bên NK) trên cơ sở 2 hợp đồng riêng biệt (HĐ mua hàng và HĐ bán hàng).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-116",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "true_false",
    "lawReference": "Điều 43 Nghị định 69/2018/NĐ-CP — Gia công chuyển tiếp vs Thuê gia công lại",
    "title": "Câu 111: Công ty A ở Nhật Bản đặt công ty B ở Việt Nam gia công, công ty B lại thuê công ty C cũng ở Việt Nam gia công 1/3 số nguyên vật liệu được A giao. Đây là gia công chuyển tiếp.",
    "content": "Công ty A ở Nhật Bản đặt công ty B ở Việt Nam gia công, công ty B lại thuê công ty C cũng ở Việt Nam gia công 1/3 số nguyên vật liệu được A giao. Đây là gia công chuyển tiếp.",
    "correctBool": false,
    "legalGround": "Điều 43 Nghị định 69/2018/NĐ-CP — Gia công chuyển tiếp vs Thuê gia công lại",
    "explanation": "Sai. Việc công ty B thuê công ty C gia công 1/3 số nguyên vật liệu ban đầu là hình thức thuê gia công lại (gia công phụ), không phải gia công chuyển tiếp giữa các công đoạn nối tiếp.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 11"
    ]
  },
  {
    "id": "q-gdtmqt-117",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Luật Đấu thầu Việt Nam — Đấu thầu 1 giai đoạn 2 túi hồ sơ",
    "title": "Câu 112: Trong đấu thầu 1 giai đoạn, 2 túi hồ sơ, đề xuất nào sẽ được xem xét trước?",
    "content": "Trong đấu thầu 1 giai đoạn, 2 túi hồ sơ, đề xuất nào sẽ được xem xét trước?",
    "options": [
      "Kỹ thuật",
      "Tài chính",
      "Tùy yêu cầu của bên mời thầu"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Kỹ thuật",
    "legalGround": "Luật Đấu thầu Việt Nam — Đấu thầu 1 giai đoạn 2 túi hồ sơ",
    "explanation": "Hồ sơ đề xuất về Kỹ thuật luôn được mở và xem xét trước; nhà thầu đạt yêu cầu kỹ thuật mới được xem xét hồ sơ Tài chính.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 12"
    ]
  },
  {
    "id": "q-gdtmqt-118",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "true_false",
    "lawReference": "Giáo trình GDTMQT — Giao dịch Đấu thầu",
    "title": "Câu 113: Trong giao dịch đấu thầu, thị trường thuộc về phía người mua, cho nên người mua sẽ chọn người bán ra giá thấp nhất.",
    "content": "Trong giao dịch đấu thầu, thị trường thuộc về phía người mua, cho nên người mua sẽ chọn người bán ra giá thấp nhất.",
    "correctBool": false,
    "legalGround": "Giáo trình GDTMQT — Giao dịch Đấu thầu",
    "explanation": "Sai. Đấu thầu thuộc về thị trường người mua, nhưng người mua lựa chọn nhà thầu đáp ứng tốt nhất yêu cầu kỹ thuật kết hợp giá đánh giá hợp lý nhất, không mặc nhiên chọn giá thấp nhất.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 13"
    ]
  },
  {
    "id": "q-gdtmqt-119",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Giao dịch kỳ hạn tại Sở giao dịch",
    "title": "Câu 114: Trong giao dịch kỳ hạn, nếu như người bán ký hợp đồng với mức giá 400; tới thời điểm thực hiện hợp đồng, giá thị trường tăng lên 500. Khi đó:",
    "content": "Trong giao dịch kỳ hạn, nếu như người bán ký hợp đồng với mức giá 400; tới thời điểm thực hiện hợp đồng, giá thị trường tăng lên 500. Khi đó:",
    "options": [
      "Người bán sẽ thu được 100",
      "Người bán sẽ mất 100"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Người bán sẽ mất 100",
    "legalGround": "Giáo trình GDTMQT — Giao dịch kỳ hạn tại Sở giao dịch",
    "explanation": "Người bán đã chốt giá bán 400; đến hạn giá thị trường tăng lên 500 nên người bán phải mua bù với giá 500 (hoặc thanh toán chênh lệch) -> Người bán mất (lỗ) 100.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 14"
    ]
  },
  {
    "id": "q-gdtmqt-120",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Nghiệp vụ Tự bảo hiểm (Hedging)",
    "title": "Câu 115: Nghiệp vụ tự bảo hiểm được tiến hành bằng cách kết hợp:",
    "content": "Nghiệp vụ tự bảo hiểm được tiến hành bằng cách kết hợp:",
    "options": [
      "Mua ngoài thị trường thực tế, Bán tại Sở giao dịch",
      "Bán ngoài thị trường thực tế, Mua tại Sở giao dịch",
      "Mua ngoài thị trường thực tế, Mua tại Sở giao dịch",
      "Tất cả các phương án đều đúng"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Mua ngoài thị trường thực tế, Bán tại Sở giao dịch",
    "legalGround": "Giáo trình GDTMQT — Nghiệp vụ Tự bảo hiểm (Hedging)",
    "explanation": "Tự bảo hiểm (Hedging) kết hợp giao dịch ngược chiều giữa thị trường thực tế và Sở giao dịch: Mua thực tế & Bán tại SGD (A), hoặc Bán thực tế & Mua tại SGD (B). (C sai vì cùng chiều nên D sai).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 15"
    ]
  },
  {
    "id": "q-gdtmqt-121",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Luật Đấu thầu — 1 giai đoạn 2 túi hồ sơ",
    "title": "Câu 116: Khi tiến hành đấu thầu 1 giai đoạn, 2 túi hồ sơ, đề xuất nào sẽ được xem xét trước?",
    "content": "Khi tiến hành đấu thầu 1 giai đoạn, 2 túi hồ sơ, đề xuất nào sẽ được xem xét trước?",
    "options": [
      "Kỹ thuật",
      "Tài chính",
      "Xem xét cùng lúc"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Kỹ thuật",
    "legalGround": "Luật Đấu thầu — 1 giai đoạn 2 túi hồ sơ",
    "explanation": "Đề xuất Kỹ thuật được xem xét trước để sàng lọc nhà thầu đạt chuẩn kỹ thuật, sau đó mới mở túi đề xuất Tài chính.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-122",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "true_false",
    "lawReference": "Giáo trình GDTMQT — Đấu giá quốc tế",
    "title": "Câu 117: Đấu giá là phương thức giao dịch đặc biệt, theo đó bên tổ chức đấu giá sẽ lựa chọn người mua nào trả mức giá cao nhất.",
    "content": "Đấu giá là phương thức giao dịch đặc biệt, theo đó bên tổ chức đấu giá sẽ lựa chọn người mua nào trả mức giá cao nhất.",
    "correctBool": true,
    "legalGround": "Giáo trình GDTMQT — Đấu giá quốc tế",
    "explanation": "Đúng. Đấu giá là phương thức giao dịch đặc biệt (một người bán, nhiều người mua cạnh tranh giá) trong đó hàng hóa được bán cho người mua trả mức giá cao nhất.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-123",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "true_false",
    "lawReference": "Giáo trình GDTMQT — Tự bảo hiểm (Hedging)",
    "title": "Câu 118: Để thực hiện nghiệp vụ tự bảo hiểm, thương nhân sẽ tiến hành bán ra tại Sở giao dịch và mua vào ngoài thị trường thực tế hoặc ngược lại.",
    "content": "Để thực hiện nghiệp vụ tự bảo hiểm, thương nhân sẽ tiến hành bán ra tại Sở giao dịch và mua vào ngoài thị trường thực tế hoặc ngược lại.",
    "correctBool": true,
    "legalGround": "Giáo trình GDTMQT — Tự bảo hiểm (Hedging)",
    "explanation": "Đúng. Cơ chế tự bảo hiểm là lập vị thế đối ứng ngược chiều giữa thị trường hàng thực và Sở giao dịch hàng hóa để khoản lãi bên này bù cho khoản lỗ bên kia khi giá biến động.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-124",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Bảo đảm thực hiện HĐ Mua bán đối lưu",
    "title": "Câu 119: Loại L/C được sử dụng trong mua bán đối lưu (countertrade) là:",
    "content": "Loại L/C được sử dụng trong mua bán đối lưu (countertrade) là:",
    "options": [
      "L/C tuần hoàn (Revolving L/C)",
      "L/C đối ứng (Counter / Reciprocal L/C)",
      "L/C dự phòng (Standby L/C)",
      "L/C giáp lưng (Back-to-back L/C)"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "L/C đối ứng (Counter / Reciprocal L/C)",
    "legalGround": "Giáo trình GDTMQT — Bảo đảm thực hiện HĐ Mua bán đối lưu",
    "explanation": "Mua bán đối lưu sử dụng L/C đối ứng (Reciprocal / Counter L/C) để ràng buộc nghĩa vụ giao hàng hai chiều giữa hai bên.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-125",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "true_false",
    "lawReference": "Giáo trình GDTMQT — Sở giao dịch hàng hóa (Bull vs Bear)",
    "title": "Câu 120: Người bán trong giao dịch kỳ hạn tại Sở giao dịch hàng hóa là người đầu cơ giá lên.",
    "content": "Người bán trong giao dịch kỳ hạn tại Sở giao dịch hàng hóa là người đầu cơ giá lên.",
    "correctBool": false,
    "legalGround": "Giáo trình GDTMQT — Sở giao dịch hàng hóa (Bull vs Bear)",
    "explanation": "Sai. Người bán trong giao dịch kỳ hạn kỳ vọng giá giảm để thu chênh lệch nên là người đầu cơ giá xuống (Bear); người mua mới là người đầu cơ giá lên (Bull).",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 9"
    ]
  },
  {
    "id": "q-gdtmqt-126",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Phân loại Mua bán đối lưu",
    "title": "Câu 121: Công ty A ở Nhật bán cho công ty B ở Thái Lan một số xe máy và cam kết mua lại một số nông sản do công ty B cung cấp. Đây là hình thức nào trong mua bán đối lưu?",
    "content": "Công ty A ở Nhật bán cho công ty B ở Thái Lan một số xe máy và cam kết mua lại một số nông sản do công ty B cung cấp. Đây là hình thức nào trong mua bán đối lưu?",
    "options": [
      "Bồi hoàn",
      "Mua lại sản phẩm",
      "Mua đối lưu",
      "B và C đúng"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Mua đối lưu",
    "legalGround": "Giáo trình GDTMQT — Phân loại Mua bán đối lưu",
    "explanation": "Bán xe máy và cam kết mua lại nông sản (sản phẩm không do chính xe máy đó tạo ra) là hình thức Mua đối lưu (Counter-purchase).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-127",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Phân loại Đấu giá",
    "title": "Câu 122: Đấu giá hoa Hà Lan là hình thức đấu giá:",
    "content": "Đấu giá hoa Hà Lan là hình thức đấu giá:",
    "options": [
      "Thương nghiệp",
      "Phi thương nghiệp",
      "Chưa có câu trả lời đúng"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Thương nghiệp",
    "legalGround": "Giáo trình GDTMQT — Phân loại Đấu giá",
    "explanation": "Đấu giá hoa Hà Lan là hình thức đấu giá thương nghiệp (chuyên nghiệp, tổ chức định kỳ theo phương thức đấu giá xuống với đồng hồ đấu giá).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-128",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "true_false",
    "lawReference": "Giáo trình GDTMQT — Đấu thầu quốc tế",
    "title": "Câu 123: Đấu thầu là phương thức giao dịch đặc biệt, trong đó bên mời thầu sẽ lựa chọn bên dự thầu nào cung cấp hàng hóa/dịch vụ với mức giá thấp nhất.",
    "content": "Đấu thầu là phương thức giao dịch đặc biệt, trong đó bên mời thầu sẽ lựa chọn bên dự thầu nào cung cấp hàng hóa/dịch vụ với mức giá thấp nhất.",
    "correctBool": false,
    "legalGround": "Giáo trình GDTMQT — Đấu thầu quốc tế",
    "explanation": "Sai. Bên mời thầu lựa chọn nhà thầu đạt yêu cầu kỹ thuật và có giá đánh giá/điều kiện tổng hợp tối ưu nhất, không đơn thuần chỉ chọn giá thấp nhất.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-129",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "true_false",
    "lawReference": "Giáo trình GDTMQT — Mục đích nghiệp vụ Tự bảo hiểm (Hedging)",
    "title": "Câu 124: Nghiệp vụ tự bảo hiểm giúp cho thương nhân hưởng lợi từ sự biến động giá.",
    "content": "Nghiệp vụ tự bảo hiểm giúp cho thương nhân hưởng lợi từ sự biến động giá.",
    "correctBool": false,
    "legalGround": "Giáo trình GDTMQT — Mục đích nghiệp vụ Tự bảo hiểm (Hedging)",
    "explanation": "Sai. Mục đích của tự bảo hiểm (Hedging) là triệt tiêu/phòng ngừa rủi ro biến động giá (ổn định lợi nhuận kinh doanh), không phải đầu cơ kiếm lời từ biến động giá.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-130",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "true_false",
    "lawReference": "Điều 43 Nghị định 69/2018/NĐ-CP",
    "title": "Câu 125: Công ty A tại Nhật Bản đặt gia công tại công ty B ở VN. Do khối lượng công việc lớn nên công ty B thuê công ty C gia công 1/2 số nguyên vật liệu được giao. Đây là hình thức gia công chuyển tiếp.",
    "content": "Công ty A tại Nhật Bản đặt gia công tại công ty B ở VN. Do khối lượng công việc lớn nên công ty B thuê công ty C gia công 1/2 số nguyên vật liệu được giao. Đây là hình thức gia công chuyển tiếp.",
    "correctBool": false,
    "legalGround": "Điều 43 Nghị định 69/2018/NĐ-CP",
    "explanation": "Sai. B chia 1/2 nguyên vật liệu thuê C làm song song là thuê gia công lại; chỉ khi B gia công xong một công đoạn rồi chuyển thành phẩm sang C làm công đoạn tiếp theo mới là gia công chuyển tiếp.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-131",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Thanh toán trong Kinh doanh tái xuất",
    "title": "Câu 126: Trong kinh doanh tái xuất (re-exportation), loại L/C được sử dụng là:",
    "content": "Trong kinh doanh tái xuất (re-exportation), loại L/C được sử dụng là:",
    "options": [
      "L/C tuần hoàn",
      "L/C đối ứng",
      "L/C dự phòng",
      "L/C giáp lưng (back-to-back L/C)"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "L/C giáp lưng (back-to-back L/C)",
    "legalGround": "Giáo trình GDTMQT — Thanh toán trong Kinh doanh tái xuất",
    "explanation": "Kinh doanh tái xuất thường sử dụng L/C giáp lưng (Back-to-back L/C): người tái xuất dùng Master L/C do người mua cuối mở làm cơ sở mở Baby L/C cho nhà cung cấp ban đầu.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-132",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "true_false",
    "lawReference": "Giáo trình GDTMQT — Sở giao dịch hàng hóa",
    "title": "Câu 127: Người mua trong giao dịch kỳ hạn tại Sở giao dịch hàng hóa là người đầu cơ giá lên.",
    "content": "Người mua trong giao dịch kỳ hạn tại Sở giao dịch hàng hóa là người đầu cơ giá lên.",
    "correctBool": true,
    "legalGround": "Giáo trình GDTMQT — Sở giao dịch hàng hóa",
    "explanation": "Đúng. Người mua trong giao dịch kỳ hạn chốt giá mua cố định hôm nay và kỳ vọng giá thị trường tương lai tăng lên để kiếm lời -> Người đầu cơ giá lên (Bull).",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 9"
    ]
  },
  {
    "id": "q-gdtmqt-133",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Các hình thức Mua bán đối lưu",
    "title": "Câu 128: Công ty A ở Việt Nam bán cho công ty B ở Lào một số máy móc thiết bị chế biến gỗ và cam kết mua lại toàn bộ sản phẩm đồ gỗ do công ty B chế tạo ra từ số máy móc trên. Đây là hình thức nào trong mua bán đối lưu?",
    "content": "Công ty A ở Việt Nam bán cho công ty B ở Lào một số máy móc thiết bị chế biến gỗ và cam kết mua lại toàn bộ sản phẩm đồ gỗ do công ty B chế tạo ra từ số máy móc trên. Đây là hình thức nào trong mua bán đối lưu?",
    "options": [
      "Bồi hoàn (Offset)",
      "Mua lại sản phẩm (Buyback)",
      "Mua đối lưu (Counter-purchase)",
      "B và C đúng"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Mua lại sản phẩm (Buyback)",
    "legalGround": "Giáo trình GDTMQT — Các hình thức Mua bán đối lưu",
    "explanation": "Bán máy móc chế biến gỗ và cam kết mua lại chính sản phẩm đồ gỗ do máy móc đó tạo ra là hình thức Mua lại sản phẩm (Buyback). Phân biệt 6 hình thức: Barter, Compensation, Offset, Counter-purchase, Buyback, Switch trading.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-134",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Mua bán đối lưu",
    "title": "Câu 129: Mua bán đối lưu tập trung vào ... của hàng hóa:",
    "content": "Mua bán đối lưu tập trung vào ... của hàng hóa:",
    "options": [
      "Giá trị trao đổi",
      "Giá trị sử dụng",
      "Xuất xứ",
      "Chất lượng"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Giá trị sử dụng",
    "legalGround": "Giáo trình GDTMQT — Mua bán đối lưu",
    "explanation": "Mua bán đối lưu tập trung vào giá trị sử dụng của hàng hóa trao đổi nhằm thỏa mãn trực tiếp nhu cầu tiêu dùng/sản xuất trong điều kiện thiếu ngoại tệ.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 21"
    ]
  },
  {
    "id": "q-gdtmqt-135",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Các hình thức Mua bán đối lưu",
    "title": "Câu 130: Đâu không phải hình thức của buôn bán đối lưu?",
    "content": "Đâu không phải hình thức của buôn bán đối lưu?",
    "options": [
      "Đổi hàng, bồi hoàn",
      "Bù trừ, chuyển nợ",
      "Đối ứng, mua lại",
      "Đáp án khác"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Đáp án khác",
    "legalGround": "Giáo trình GDTMQT — Các hình thức Mua bán đối lưu",
    "explanation": "Tất cả 6 hình thức nêu ở A, B, C (Đổi hàng, Bồi hoàn, Bù trừ, Chuyển nợ, Đối ứng, Mua lại) đều là các hình thức của buôn bán đối lưu -> Đáp án khác (D).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 23"
    ]
  },
  {
    "id": "q-gdtmqt-136",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Mua bán đối lưu",
    "title": "Câu 131: Mua bán đối lưu sử dụng biện pháp nào dưới đây để đảm bảo thực hiện hợp đồng giữa các bên:",
    "content": "Mua bán đối lưu sử dụng biện pháp nào dưới đây để đảm bảo thực hiện hợp đồng giữa các bên:",
    "options": [
      "L/C giáp lưng (Back-to-back L/C)",
      "L/C đối ứng (Reciprocal L/C)",
      "Thư tín dụng (Letter of credit)",
      "Nhờ thu kèm chứng từ"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "L/C đối ứng (Reciprocal L/C)",
    "legalGround": "Giáo trình GDTMQT — Mua bán đối lưu",
    "explanation": "Biện pháp phổ biến bảo đảm thực hiện hợp đồng mua bán đối lưu là mở L/C đối ứng (Reciprocal L/C).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 24"
    ]
  },
  {
    "id": "q-gdtmqt-137",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Mua đối ứng (Counter-purchase)",
    "title": "Câu 132: Việc mua bán hàng hóa hay dịch vụ từ quốc gia này với cam kết sẽ mua lại hàng hóa cụ thể từ quốc gia đó là loại hình buôn bán đối lưu nào?",
    "content": "Việc mua bán hàng hóa hay dịch vụ từ quốc gia này với cam kết sẽ mua lại hàng hóa cụ thể từ quốc gia đó là loại hình buôn bán đối lưu nào?",
    "options": [
      "Hàng đổi hàng",
      "Giao dịch bồi hoàn",
      "Mua đối ứng",
      "Mua bán bù trừ"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Mua đối ứng",
    "legalGround": "Giáo trình GDTMQT — Mua đối ứng (Counter-purchase)",
    "explanation": "Mua bán hàng hóa/dịch vụ kèm cam kết mua lại một lượng hàng hóa cụ thể (thường không do thiết bị kia trực tiếp sản xuất ra) là hình thức Mua đối ứng (Counter-purchase).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 25"
    ]
  },
  {
    "id": "q-gdtmqt-138",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Giao dịch chuyển nợ (Switch trading)",
    "title": "Câu 133: Bên nhận hàng chuyển khoản nợ tiền hàng về cho bên thứ ba để bên này trả tiền là loại hình buôn bán đối lưu nào?",
    "content": "Bên nhận hàng chuyển khoản nợ tiền hàng về cho bên thứ ba để bên này trả tiền là loại hình buôn bán đối lưu nào?",
    "options": [
      "Bù trừ",
      "Mua lại",
      "Chuyển nợ",
      "Mua đối ứng"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Chuyển nợ",
    "legalGround": "Giáo trình GDTMQT — Giao dịch chuyển nợ (Switch trading)",
    "explanation": "Bên nhận hàng chuyển nghĩa vụ thanh toán hoặc khoản tín dụng đối lưu sang cho bên thứ ba thực hiện là hình thức Chuyển nợ (Switch trading).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 26"
    ]
  },
  {
    "id": "q-gdtmqt-139",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Các phương thức giao dịch đặc biệt",
    "title": "Câu 134: Đâu là phương thức giao dịch đặc biệt?",
    "content": "Đâu là phương thức giao dịch đặc biệt?",
    "options": [
      "Đấu thầu, đấu giá",
      "Triển lãm",
      "Sở giao dịch",
      "Cả 4 phương thức trên"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Cả 4 phương thức trên",
    "legalGround": "Giáo trình GDTMQT — Các phương thức giao dịch đặc biệt",
    "explanation": "Các phương thức giao dịch đặc biệt gồm: Đấu giá, Đấu thầu, Hội chợ & Triển lãm, Sở giao dịch hàng hóa -> Cả 4 phương thức trên.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 27"
    ]
  },
  {
    "id": "q-gdtmqt-140",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Nguyên tắc Đấu giá quốc tế",
    "title": "Câu 135: Người mua trong đấu giá quốc tế không có quyền:",
    "content": "Người mua trong đấu giá quốc tế không có quyền:",
    "options": [
      "Cạnh tranh về giá",
      "Khiếu nại về chất lượng hàng hóa trong mọi trường hợp",
      "Từ chối việc xem hàng trước",
      "Rút lại giá khi đã thắng cuộc đấu giá"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Khiếu nại về chất lượng hàng hóa trong mọi trường hợp",
    "legalGround": "Giáo trình GDTMQT — Nguyên tắc Đấu giá quốc tế",
    "explanation": "Trong đấu giá quốc tế, hàng hóa đã được trưng bày cho người mua xem trước và bán theo nguyên tắc \"nguyên trạng\" (as is), nên người mua không có quyền khiếu nại về chất lượng hàng hóa sau khi đấu giá.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 28"
    ]
  },
  {
    "id": "q-gdtmqt-141",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Quy trình Đấu giá quốc tế",
    "title": "Câu 136: Đây là bước quan trọng nhất trong quy trình đấu giá:",
    "content": "Đây là bước quan trọng nhất trong quy trình đấu giá:",
    "options": [
      "Chuẩn bị đấu giá",
      "Trưng bày hàng hóa",
      "Mở đấu giá",
      "Ký hợp đồng và giao hàng"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Mở đấu giá",
    "legalGround": "Giáo trình GDTMQT — Quy trình Đấu giá quốc tế",
    "explanation": "Mở đấu giá (tổ chức phiên trả giá công khai) là bước quan trọng nhất quyết định người trúng đấu giá và giá bán cuối cùng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 29"
    ]
  },
  {
    "id": "q-gdtmqt-142",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Phân biệt Đấu giá & Đấu thầu",
    "title": "Câu 137: Phương thức đấu giá không nhằm mục đích:",
    "content": "Phương thức đấu giá không nhằm mục đích:",
    "options": [
      "Thanh lý vật vô thừa nhận",
      "Giải quyết hàng tồn kho",
      "Thanh lý công ty phá sản",
      "Thi công các công trình của Nhà nước"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Thi công các công trình của Nhà nước",
    "legalGround": "Giáo trình GDTMQT — Phân biệt Đấu giá & Đấu thầu",
    "explanation": "Thi công các công trình của Nhà nước sử dụng phương thức Đấu thầu (chọn người bán/nhà thầu tốt nhất), không phải Đấu giá.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 30"
    ]
  },
  {
    "id": "q-gdtmqt-143",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Lợi ích của Gia công quốc tế",
    "title": "Câu 138: Trong gia công quốc tế, bên đặt gia công:",
    "content": "Trong gia công quốc tế, bên đặt gia công:",
    "options": [
      "Lợi dụng được giá rẻ về nguyên liệu phụ và nhân công",
      "Giải quyết công ăn việc làm",
      "Tiếp cận với những thiết bị công nghệ mới",
      "Cả A, B & C"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Lợi dụng được giá rẻ về nguyên liệu phụ và nhân công",
    "legalGround": "Giáo trình GDTMQT — Lợi ích của Gia công quốc tế",
    "explanation": "Bên đặt gia công tận dụng được chi phí nhân công và nguyên liệu phụ giá rẻ ở nước nhận gia công. (Giải quyết việc làm và tiếp cận công nghệ mới là lợi ích của bên nhận gia công).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 31"
    ]
  },
  {
    "id": "q-gdtmqt-144",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Điều 178–181 Luật Thương mại 2005 — Gia công thương mại",
    "title": "Câu 139: Trong gia công quốc tế, quyền sở hữu hàng hóa:",
    "content": "Trong gia công quốc tế, quyền sở hữu hàng hóa:",
    "options": [
      "Chuyển từ bên đặt gia công sang bên nhận gia công",
      "Chuyển từ bên nhận gia công sang bên đặt gia công",
      "Không thay đổi từ bên đặt gia công sang bên nhận gia công",
      "Tất cả đều sai"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Không thay đổi từ bên đặt gia công sang bên nhận gia công",
    "legalGround": "Điều 178–181 Luật Thương mại 2005 — Gia công thương mại",
    "explanation": "Trong gia công quốc tế, quyền sở hữu đối với nguyên vật liệu và sản phẩm gia công không chuyển giao mà vẫn thuộc về bên đặt gia công.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 32"
    ]
  },
  {
    "id": "q-gdtmqt-145",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Bảo đảm thực hiện HĐ Gia công quốc tế",
    "title": "Câu 140: Gia công quốc tế sử dụng biện pháp nào dưới đây để đảm bảo thực hiện hợp đồng giữa các bên:",
    "content": "Gia công quốc tế sử dụng biện pháp nào dưới đây để đảm bảo thực hiện hợp đồng giữa các bên:",
    "options": [
      "L/C giáp lưng (Back-to-back L/C)",
      "L/C đối ứng (Reciprocal L/C)",
      "Thư tín dụng (Letter of credit)",
      "L/C dự phòng (Standby L/C)"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "L/C dự phòng (Standby L/C)",
    "legalGround": "Giáo trình GDTMQT — Bảo đảm thực hiện HĐ Gia công quốc tế",
    "explanation": "Trong gia công quốc tế thường sử dụng L/C dự phòng (Standby L/C) để bảo đảm nghĩa vụ giao trả thành phẩm hoặc thanh toán tiền gia công. (Back-to-back L/C dùng trong tái xuất; Reciprocal L/C dùng trong đối lưu).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "Đề cương FTU (Đề 6) — Chương 1 — Câu 33"
    ]
  },
  {
    "id": "q-gdtmqt-146",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Đặc điểm Đấu giá quốc tế",
    "title": "Câu 141: Đấu giá quốc tế có những đặc điểm nào sau đây:",
    "content": "Đấu giá quốc tế có những đặc điểm nào sau đây:",
    "options": [
      "Hàng hóa có dấu hiệu đặc thù; việc mua bán được thực hiện tại một điểm cố định; điều kiện đấu giá do người bán quy định sẵn; hàng hóa đấu giá đã được xem trước; bán cho ai trả giá cao.",
      "Hàng hóa có dấu hiệu đặc thù; việc mua bán được thực hiện cùng lúc tại nhiều địa điểm khác nhau; theo điều kiện đấu giá do người bán quy định sẵn; có một người bán và nhiều người mua; bán cho ai trả giá cao.",
      "Hàng hóa có dấu hiệu đặc thù; việc mua bán được thực hiện tại một điểm cố định; điều kiện đấu giá do người bán quy định sẵn; hàng hóa đấu giá không được xem trước; bán cho ai trả giá cao.",
      "Hàng hóa có dấu hiệu đặc thù; việc mua bán được thực hiện cùng lúc tại nhiều địa điểm khác nhau; điều kiện đấu giá do người mua và người bán thỏa thuận tại buổi đấu giá; có một người bán và nhiều người mua; bán cho ai trả giá cao."
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Hàng hóa có dấu hiệu đặc thù; việc mua bán được thực hiện tại một điểm cố định; điều kiện đấu giá do người bán quy định sẵn; hàng hóa đấu giá đã được xem trước; bán cho ai trả giá cao.",
    "legalGround": "Giáo trình GDTMQT — Đặc điểm Đấu giá quốc tế",
    "explanation": "Đấu giá quốc tế áp dụng cho hàng có đặc thù, tổ chức tại địa điểm cố định, điều kiện do người bán quy định sẵn, hàng đã được xem trước và bán cho người trả giá cao nhất.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "UEL — 50 câu GDTMQT — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-147",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Điều 29–30 Luật Thương mại Việt Nam 2005",
    "title": "Câu 142: Hợp đồng kinh doanh tái xuất là:",
    "content": "Hợp đồng kinh doanh tái xuất là:",
    "options": [
      "Một hợp đồng được ký kết giữa bên cung ứng hàng hóa (xuất khẩu) và bên kinh doanh tái xuất",
      "Một hợp đồng được ký kết giữa ba bên: bên mua hàng hóa (nhập khẩu), bên cung ứng hàng hóa (xuất khẩu) và bên kinh doanh tái xuất",
      "Một hợp đồng được ký kết giữa bên mua hàng hóa (nhập khẩu) và bên kinh doanh tái xuất",
      "Hai hợp đồng được ký kết giữa bên cung ứng hàng hóa (xuất khẩu) và bên kinh doanh tái xuất; và giữa bên kinh doanh tái xuất và bên mua hàng hóa (nhập khẩu)"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Hai hợp đồng được ký kết giữa bên cung ứng hàng hóa (xuất khẩu) và bên kinh doanh tái xuất; và giữa bên kinh doanh tái xuất và bên mua hàng hóa (nhập khẩu)",
    "legalGround": "Điều 29–30 Luật Thương mại Việt Nam 2005",
    "explanation": "Kinh doanh tái xuất bao gồm 2 hợp đồng độc lập: hợp đồng nhập khẩu (giữa bên cung ứng và bên tái xuất) và hợp đồng xuất khẩu (giữa bên tái xuất và bên mua cuối).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "UEL — 50 câu GDTMQT — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-148",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Phân loại Đấu giá quốc tế",
    "title": "Câu 143: Phương thức đấu giá quốc tế có lợi nhất cho người bán và được áp dụng nhiều nhất trên thế giới đó là:",
    "content": "Phương thức đấu giá quốc tế có lợi nhất cho người bán và được áp dụng nhiều nhất trên thế giới đó là:",
    "options": [
      "Đấu giá xuống",
      "Đấu giá hạn chế",
      "Đấu giá lên",
      "Đấu giá kết hợp đấu giá lên và đấu giá xuống"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Đấu giá lên",
    "legalGround": "Giáo trình GDTMQT — Phân loại Đấu giá quốc tế",
    "explanation": "Đấu giá lên (English Auction — người mua cạnh tranh nâng dần giá từ mức khởi điểm) có lợi nhất cho người bán và được áp dụng phổ biến nhất trên thế giới.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "UEL — 50 câu GDTMQT — Câu 12"
    ]
  },
  {
    "id": "q-gdtmqt-149",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Giao dịch kỳ hạn tại Sở GDHH",
    "title": "Câu 144: Giao dịch kỳ hạn tại sở giao dịch hàng hóa là:",
    "content": "Giao dịch kỳ hạn tại sở giao dịch hàng hóa là:",
    "options": [
      "Một giao dịch mà trong đó người mua có quyền mua quyền chọn mua và phải trả một khoản tiền nhất định để mua quyền chọn mua.",
      "Một giao dịch trong đó giá cả được xác định vào thời điểm ký kết hợp đồng nhưng việc giao hàng và thanh toán được thực hiện sau một kỳ hạn nhất định.",
      "Một giao dịch trong đó giá cả, giao hàng và thanh toán được xác định sau một kỳ hạn nhất định.",
      "Một giao dịch trong đó giá cả được xác định và trả tiền ngay vào thời điểm ký kết hợp đồng nhưng việc giao hàng được thực hiện sau một kỳ hạn nhất định."
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Một giao dịch trong đó giá cả được xác định vào thời điểm ký kết hợp đồng nhưng việc giao hàng và thanh toán được thực hiện sau một kỳ hạn nhất định.",
    "legalGround": "Giáo trình GDTMQT — Giao dịch kỳ hạn tại Sở GDHH",
    "explanation": "Giao dịch kỳ hạn là giao dịch trong đó giá cả được ấn định ngay lúc ký hợp đồng, còn việc giao hàng và thanh toán được thực hiện sau một kỳ hạn nhất định.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "UEL — 50 câu GDTMQT — Câu 20"
    ]
  },
  {
    "id": "q-gdtmqt-150",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Hàng hóa tại Sở giao dịch hàng hóa",
    "title": "Câu 145: Hàng hóa là đậu tương, lúa mì, ngô, cao su, cà phê với chất lượng được tiêu chuẩn hóa, tiêu chuẩn hóa về khối lượng, phù hợp với phương thức mua bán:",
    "content": "Hàng hóa là đậu tương, lúa mì, ngô, cao su, cà phê với chất lượng được tiêu chuẩn hóa, tiêu chuẩn hóa về khối lượng, phù hợp với phương thức mua bán:",
    "options": [
      "Mua bán hàng hóa qua sở giao dịch hàng hóa quốc tế",
      "Đấu thầu quốc tế",
      "Đấu giá quốc tế",
      "Giao dịch chuyển khẩu"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Mua bán hàng hóa qua sở giao dịch hàng hóa quốc tế",
    "legalGround": "Giáo trình GDTMQT — Hàng hóa tại Sở giao dịch hàng hóa",
    "explanation": "Những mặt hàng nguyên liệu, nông sản đồng nhất, tiêu chuẩn hóa cao về chất lượng và khối lượng (đậu tương, lúa mì, ngô, cao su, cà phê) phù hợp giao dịch qua Sở giao dịch hàng hóa quốc tế.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "UEL — 50 câu GDTMQT — Câu 33"
    ]
  },
  {
    "id": "q-gdtmqt-151",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Các phương thức giao dịch đặc biệt (Đối lưu, Tái xuất/Chuyển khẩu, Gia công, Đấu giá, Đấu thầu, Sở giao dịch hàng hóa)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Ưu điểm Gia công xuất khẩu",
    "title": "Câu 146: Phương thức giao dịch này có những ưu điểm chính như: (i) thị trường tiêu thụ sẵn có, không phải bỏ chi phí cho hoạt động bán sản phẩm xuất khẩu; (ii) vốn đầu tư ít; (iii) giải quyết công ăn việc làm cho người lao động trong nước; (iv) học kinh nghiệm sản xuất. Đây là ưu điểm của phương thức giao dịch nào sau đây?",
    "content": "Phương thức giao dịch này có những ưu điểm chính như: (i) thị trường tiêu thụ sẵn có, không phải bỏ chi phí cho hoạt động bán sản phẩm xuất khẩu; (ii) vốn đầu tư ít; (iii) giải quyết công ăn việc làm cho người lao động trong nước; (iv) học kinh nghiệm sản xuất. Đây là ưu điểm của phương thức giao dịch nào sau đây?",
    "options": [
      "Mua bán qua trung gian",
      "Xuất khẩu lao động",
      "Gia công xuất khẩu",
      "Mua bán hàng hóa qua sở giao dịch hàng hóa quốc tế"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Gia công xuất khẩu",
    "legalGround": "Giáo trình GDTMQT — Ưu điểm Gia công xuất khẩu",
    "explanation": "Thị trường tiêu thụ sẵn có, không tốn chi phí bán hàng, vốn đầu tư ít, tạo việc làm và tiếp thu kinh nghiệm quản lý/sản xuất là những ưu điểm điển hình của phương thức Gia công xuất khẩu đối với bên nhận gia công.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 1.3",
      "UEL — 50 câu GDTMQT — Câu 41"
    ]
  },
  {
    "id": "q-gdtmqt-152",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 1)",
    "type": "essay",
    "lawReference": "Giáo trình GDTMQT Chương 1 — Giao dịch trực tiếp (Slide tr. 9)",
    "title": "Câu 147: Hỏi hàng (Inquiry): Nội dung chính của thư hỏi hàng gồm những gì? Hỏi hàng có sự ràng buộc về mặt pháp lý đối với người mua và người bán không?",
    "content": "**Hỏi hàng (Inquiry):** Nội dung chính của thư hỏi hàng gồm những gì? Hỏi hàng có sự ràng buộc về mặt pháp lý đối với người mua và người bán không?",
    "legalGround": "Giáo trình GDTMQT Chương 1 — Giao dịch trực tiếp (Slide tr. 9)",
    "explanation": "Khẳng định hỏi hàng không tạo nghĩa vụ ràng buộc pháp lý cho cả hai bên.",
    "modelAnswer": "1. Nội dung chính của thư hỏi hàng (Inquiry): Tên hàng, quy cách phẩm chất, số lượng dự kiến, yêu cầu báo giá (theo điều kiện Incoterms cụ thể), thời hạn giao hàng mong muốn, phương thức thanh toán dự kiến, yêu cầu gửi catalogue/hàng mẫu.\n2. Ràng buộc pháp lý: Hỏi hàng KHÔNG có giá trị ràng buộc pháp lý đối với cả người mua (không bắt buộc phải mua sau khi nhận báo giá) và người bán (không bắt buộc phải bán nếu không gửi chào hàng cố định).",
    "evaluationCriteria": {
      "legalBasis": "Giáo trình GDTMQT Chương 1 — Giao dịch trực tiếp (Slide tr. 9)",
      "reasoning": "Nêu đủ các yếu tố cấu thành thư hỏi hàng và bản chất pháp lý của lời mời thương lượng.",
      "conclusion": "Khẳng định hỏi hàng không tạo nghĩa vụ ràng buộc pháp lý cho cả hai bên."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 1.4",
      "Slide bài giảng CH1 — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-153",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 1)",
    "type": "essay",
    "lawReference": "Điều 18(1) CISG 1980; Điều 393(2) Bộ luật Dân sự 2015",
    "title": "Câu 148: Hình thức chấp nhận chào hàng: Sự im lặng hoặc không hành động có được xem là chấp nhận chào hàng không? So sánh quy định tại Điều 18.1 CISG 1980 và Điều 391.2 Bộ luật Dân sự 2015.",
    "content": "**Hình thức chấp nhận chào hàng:** Sự im lặng hoặc không hành động có được xem là chấp nhận chào hàng không? So sánh quy định tại Điều 18.1 CISG 1980 và Điều 391.2 Bộ luật Dân sự 2015.",
    "legalGround": "Điều 18(1) CISG 1980; Điều 393(2) Bộ luật Dân sự 2015",
    "explanation": "Rút ra lưu ý thực tiễn: bên chào hàng không thể đơn phương ghi điều khoản \"sau X ngày không trả lời coi như đồng ý\".",
    "modelAnswer": "1. Nguyên tắc chung: Sự im lặng hoặc không hành động tự bản thân nó KHÔNG được xem là chấp nhận chào hàng.\n2. So sánh:\n- Điều 18(1) CISG 1980: \"Sự im lặng hoặc bất hợp tác tự bản thân nó không có giá trị như một sự chấp nhận\" (nhưng có thể cấu thành chấp nhận nếu kết hợp với tập quán thương mại hoặc thói quen đã xác lập giữa hai bên theo Điều 9 CISG).\n- Điều 393(2) BLDS 2015 (dẫn chiếu Slide tr. 29): Sự im lặng của bên được đề nghị không được coi là chấp nhận đề nghị giao kết hợp đồng, trừ trường hợp có thỏa thuận trước hoặc theo thói quen đã được xác lập giữa các bên.",
    "evaluationCriteria": {
      "legalBasis": "Điều 18(1) CISG 1980; Điều 393(2) Bộ luật Dân sự 2015",
      "reasoning": "Phân biệt quy tắc chung \"im lặng không phải chấp nhận\" và hai ngoại lệ (thỏa thuận trước hoặc thói quen thương mại).",
      "conclusion": "Rút ra lưu ý thực tiễn: bên chào hàng không thể đơn phương ghi điều khoản \"sau X ngày không trả lời coi như đồng ý\"."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 1.4",
      "Slide bài giảng CH1 — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-154",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 1)",
    "type": "essay",
    "lawReference": "Điều 150–154 Luật Thương mại 2005; pháp luật chuyên ngành",
    "title": "Câu 149: Hợp đồng môi giới thương mại: Vì sao Luật Thương mại 2005 không quy định bắt buộc hình thức cụ thể đối với hợp đồng môi giới thương mại? Khi nào hợp đồng môi giới phải tuân thủ hình thức riêng theo pháp luật chuyên ngành?",
    "content": "**Hợp đồng môi giới thương mại:** Vì sao Luật Thương mại 2005 không quy định bắt buộc hình thức cụ thể đối với hợp đồng môi giới thương mại? Khi nào hợp đồng môi giới phải tuân thủ hình thức riêng theo pháp luật chuyên ngành?",
    "legalGround": "Điều 150–154 Luật Thương mại 2005; pháp luật chuyên ngành",
    "explanation": "Trong thực tiễn TMQT vẫn nên lập hợp đồng môi giới bằng văn bản để làm căn cứ chứng minh quyền hưởng hoa hồng.",
    "modelAnswer": "1. Lý do LTM 2005 không quy định bắt buộc hình thức hợp đồng môi giới thương mại: Hoạt động môi giới mang tính linh hoạt, nhanh chóng, dựa trên tín nhiệm và thông tin thị trường nên pháp luật tôn trọng quyền tự do lựa chọn hình thức giao kết (lời nói, hành vi cụ thể hoặc văn bản).\n2. Trường hợp phải tuân thủ hình thức riêng theo pháp luật chuyên ngành: Khi luật chuyên ngành có quy định bắt buộc (ví dụ: môi giới bất động sản theo Luật Kinh doanh bất động sản, môi giới chứng khoán, môi giới bảo hiểm phải lập thành văn bản/hợp đồng mẫu).",
    "evaluationCriteria": {
      "legalBasis": "Điều 150–154 Luật Thương mại 2005; pháp luật chuyên ngành",
      "reasoning": "Giải thích tính chất linh hoạt của dịch vụ môi giới và nguyên tắc ưu tiên áp dụng luật chuyên ngành.",
      "conclusion": "Trong thực tiễn TMQT vẫn nên lập hợp đồng môi giới bằng văn bản để làm căn cứ chứng minh quyền hưởng hoa hồng."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 1.4",
      "Slide bài giảng CH1 — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-155",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 1)",
    "type": "essay",
    "lawReference": "Điều 150–154 & Điều 166–177 Luật Thương mại Việt Nam 2005",
    "title": "Câu 150: Thảo luận — So sánh Đại lý thương mại và Môi giới thương mại: Phân tích điểm giống và khác nhau theo các tiêu chí: (a) Quyền chiếm hữu hàng hóa/dịch vụ (phân biệt với quyền sở hữu); (b) Thời hạn đại lý/môi giới; (c) Ký kết và thực hiện hợp đồng với khách hàng/bên được môi giới; (d) Hình thức hợp đồng; (e) Thù lao.",
    "content": "**Thảo luận — So sánh Đại lý thương mại và Môi giới thương mại:** Phân tích điểm giống và khác nhau theo các tiêu chí: (a) Quyền chiếm hữu hàng hóa/dịch vụ (phân biệt với quyền sở hữu); (b) Thời hạn đại lý/môi giới; (c) Ký kết và thực hiện hợp đồng với khách hàng/bên được môi giới; (d) Hình thức hợp đồng; (e) Thù lao.",
    "legalGround": "Điều 150–154 & Điều 166–177 Luật Thương mại Việt Nam 2005",
    "explanation": "Chốt bản chất: đại lý tham gia trực tiếp chuỗi phân phối lâu dài, môi giới chỉ làm cầu nối thông tin.",
    "modelAnswer": "So sánh Đại lý thương mại và Môi giới thương mại (LTM 2005):\n- Điểm giống: Đều là trung gian thương mại, thực hiện dịch vụ cho bên thuê/giao đại lý để hưởng thù lao, không có quyền sở hữu đối với hàng hóa.\n- Điểm khác:\n  (a) Quyền chiếm hữu hàng hóa: Đại lý có quyền chiếm hữu hàng hóa/tiền của bên giao đại lý (nhưng không có quyền sở hữu — Điều 170); Môi giới không chiếm hữu hàng hóa.\n  (b) Thời hạn: Quan hệ đại lý mang tính thường xuyên, lâu dài; Môi giới mang tính từng vụ việc (ad-hoc).\n  (c) Ký kết & thực hiện HĐ: Đại lý nhân danh chính mình ký và thực hiện hợp đồng với khách hàng (Điều 166); Môi giới không đứng tên ký kết và không tham gia thực hiện hợp đồng.\n  (d) Hình thức HĐ: Hợp đồng đại lý bắt buộc lập thành văn bản hoặc hình thức tương đương (Điều 168); Hợp đồng môi giới không bắt buộc văn bản.\n  (e) Thù lao: Đại lý hưởng hoa hồng hoặc chênh lệch giá (Điều 171); Môi giới hưởng hoa hồng môi giới phát sinh khi các bên được môi giới ký hợp đồng (Điều 153).",
    "evaluationCriteria": {
      "legalBasis": "Điều 150–154 & Điều 166–177 Luật Thương mại Việt Nam 2005",
      "reasoning": "So sánh đầy đủ cả 5 tiêu chí (chiếm hữu, thời hạn, ký kết, hình thức, thù lao) và phân biệt rõ chiếm hữu với sở hữu.",
      "conclusion": "Chốt bản chất: đại lý tham gia trực tiếp chuỗi phân phối lâu dài, môi giới chỉ làm cầu nối thông tin."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 1.4",
      "Slide bài giảng CH1 — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-156",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 1)",
    "type": "essay",
    "lawReference": "Giáo trình GDTMQT Chương 1 — Mua bán đối lưu (Slide tr. 51)",
    "title": "Câu 151: Mua bán đối lưu (Counter-trade): Phân tích ưu điểm và nhược điểm của phương thức mua bán đối lưu đối với doanh nghiệp xuất nhập khẩu.",
    "content": "**Mua bán đối lưu (Counter-trade):** Phân tích ưu điểm và nhược điểm của phương thức mua bán đối lưu đối với doanh nghiệp xuất nhập khẩu.",
    "legalGround": "Giáo trình GDTMQT Chương 1 — Mua bán đối lưu (Slide tr. 51)",
    "explanation": "Khuyến nghị dùng L/C đối ứng (Reciprocal L/C) hoặc tài khoản bảo chứng để hạn chế rủi ro.",
    "modelAnswer": "1. Ưu điểm của mua bán đối lưu (Counter-trade):\n- Khắc phục tình trạng thiếu hụt ngoại tệ mạnh hoặc biến động tỷ giá.\n- Mở rộng và thâm nhập thị trường mới, tiêu thụ hàng hóa khó bán hoặc dư thừa.\n- Duy trì cán cân thương mại cân bằng giữa hai bên.\n2. Nhược điểm:\n- Phức tạp trong đàm phán, định giá tương đương giữa hai dòng hàng.\n- Khó tìm đối tác có nhu cầu trùng khớp hai chiều.\n- Tốn thời gian, chi phí kiểm soát chất lượng hàng đổi lại và rủi ro không cân bằng khi một bên vi phạm nghĩa vụ giao hàng đối ứng.",
    "evaluationCriteria": {
      "legalBasis": "Giáo trình GDTMQT Chương 1 — Mua bán đối lưu (Slide tr. 51)",
      "reasoning": "Trình bày cân đối cả lợi ích tài chính/thị trường và các hạn chế nghiệp vụ.",
      "conclusion": "Khuyến nghị dùng L/C đối ứng (Reciprocal L/C) hoặc tài khoản bảo chứng để hạn chế rủi ro."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 1.4",
      "Slide bài giảng CH1 — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-157",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 1)",
    "type": "essay",
    "lawReference": "Giáo trình GDTMQT Chương 1 — Hàng đổi hàng (Slide tr. 54)",
    "title": "Câu 152: Hàng đổi hàng (Barter): Phân biệt sự khác nhau giữa hàng đổi hàng cổ điển và hàng đổi hàng hiện đại. Đồng tiền đóng vai trò gì trong hàng đổi hàng hiện đại?",
    "content": "**Hàng đổi hàng (Barter):** Phân biệt sự khác nhau giữa hàng đổi hàng cổ điển và hàng đổi hàng hiện đại. Đồng tiền đóng vai trò gì trong hàng đổi hàng hiện đại?",
    "legalGround": "Giáo trình GDTMQT Chương 1 — Hàng đổi hàng (Slide tr. 54)",
    "explanation": "Tiền tệ trong hàng đổi hàng hiện đại chỉ tính toán, không thanh toán.",
    "modelAnswer": "1. Hàng đổi hàng cổ điển (Classical Barter): Trao đổi trực tiếp hiện vật lấy hiện vật ngang giá, không có sự xuất hiện của tiền tệ, thực hiện trong 1 hợp đồng duy nhất với thời gian ngắn.\n2. Hàng đổi hàng hiện đại (Modern Barter): Giao dịch trao đổi hàng hóa có quy mô lớn, đa mặt hàng, có thể thực hiện trong thời gian dài thông qua các công ty chuyên doanh/sàn đổi hàng.\n3. Vai trò của đồng tiền trong hàng đổi hàng hiện đại: Đồng tiền chỉ đóng vai trò thước đo giá trị và phương tiện tính toán/ghi sổ (unit of account) để xác định sự cân bằng giá trị giữa hai lô hàng, không đóng vai trò phương tiện thanh toán trực tiếp.",
    "evaluationCriteria": {
      "legalBasis": "Giáo trình GDTMQT Chương 1 — Hàng đổi hàng (Slide tr. 54)",
      "reasoning": "Chỉ rõ khác biệt quy mô/cơ chế và vai trò kế toán của tiền tệ.",
      "conclusion": "Tiền tệ trong hàng đổi hàng hiện đại chỉ tính toán, không thanh toán."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 1.4",
      "Slide bài giảng CH1 — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-158",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 1)",
    "type": "essay",
    "lawReference": "Khoản 4 Điều 13 Nghị định 69/2018/NĐ-CP",
    "title": "Câu 153: Tạm nhập, tái xuất (Re-export): Theo quy định hiện hành tại Việt Nam (Nghị định 69/2018/NĐ-CP), hàng hóa tạm nhập tái xuất được lưu giữ tối đa 60 ngày và được gia hạn tối đa bao nhiêu lần, mỗi lần bao nhiêu ngày?",
    "content": "**Tạm nhập, tái xuất (Re-export):** Theo quy định hiện hành tại Việt Nam (Nghị định 69/2018/NĐ-CP), hàng hóa tạm nhập tái xuất được lưu giữ tối đa 60 ngày và được gia hạn tối đa bao nhiêu lần, mỗi lần bao nhiêu ngày?",
    "legalGround": "Khoản 4 Điều 13 Nghị định 69/2018/NĐ-CP",
    "explanation": "Tổng thời gian lưu giữ tối đa sau gia hạn là 120 ngày.",
    "modelAnswer": "Theo Điều 13 Nghị định 69/2018/NĐ-CP của Chính phủ quy định chi tiết một số điều của Luật Quản lý ngoại thương:\n- Hàng hóa kinh doanh tạm nhập, tái xuất được lưu lại tại Việt Nam không quá 60 ngày kể từ ngày hoàn thành thủ tục hải quan tạm nhập.\n- Trường hợp cần kéo dài thời hạn, thương nhân gửi văn bản đề nghị gia hạn tới Chi cục Hải quan nơi làm thủ tục tạm nhập; thời hạn gia hạn mỗi lần không quá 30 ngày và không quá 02 lần gia hạn cho mỗi lô hàng tạm nhập, tái xuất (tổng thời gian lưu giữ tối đa là 120 ngày).",
    "evaluationCriteria": {
      "legalBasis": "Khoản 4 Điều 13 Nghị định 69/2018/NĐ-CP",
      "reasoning": "Nêu chính xác mốc 60 ngày ban đầu, số lần gia hạn tối đa (2 lần) và mỗi lần không quá 30 ngày.",
      "conclusion": "Tổng thời gian lưu giữ tối đa sau gia hạn là 120 ngày."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 1.4",
      "Slide bài giảng CH1 — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-159",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 1)",
    "type": "essay",
    "lawReference": "Điều 29 & Điều 178–184 Luật Thương mại 2005; Nghị định 69/2018/NĐ-CP",
    "title": "Câu 154: Gia công quốc tế: Phân biệt phương thức gia công quốc tế với phương thức tạm nhập, tái xuất.",
    "content": "**Gia công quốc tế:** Phân biệt phương thức gia công quốc tế với phương thức tạm nhập, tái xuất.",
    "legalGround": "Điều 29 & Điều 178–184 Luật Thương mại 2005; Nghị định 69/2018/NĐ-CP",
    "explanation": "Làm nổi bật ranh giới gia tăng giá trị sản xuất vs chênh lệch giá thương mại.",
    "modelAnswer": "Phân biệt Gia công quốc tế và Tạm nhập, tái xuất:\n1. Bản chất hàng hóa: Gia công quốc tế có quá trình sản xuất, chế biến biến nguyên vật liệu thành thành phẩm mới; Tạm nhập tái xuất không được chế biến làm thay đổi bản chất hàng hóa.\n2. Quyền sở hữu: Trong gia công quốc tế, quyền sở hữu nguyên liệu và thành phẩm thuộc bên đặt gia công (bên nhận gia công chỉ hưởng phí gia công); Trong tạm nhập tái xuất, thương nhân tái xuất mua đứt và sở hữu hàng hóa rồi bán lại để hưởng chênh lệch giá.\n3. Số lượng hợp đồng & chủ thể: Gia công quốc tế thường có 2 bên và 1 hợp đồng gia công; Tạm nhập tái xuất có 3 bên và 2 hợp đồng mua bán độc lập (HĐ NK và HĐ XK).\n4. Thanh toán & Thuế: Gia công dùng Standby L/C, miễn thuế NK nguyên liệu; Tạm nhập tái xuất dùng Back-to-back L/C, nộp thuế/bảo lãnh khi tạm nhập và hoàn thuế khi tái xuất.",
    "evaluationCriteria": {
      "legalBasis": "Điều 29 & Điều 178–184 Luật Thương mại 2005; Nghị định 69/2018/NĐ-CP",
      "reasoning": "Đối chiếu theo 4 tiêu chí cốt lõi: bản chất chế biến, quyền sở hữu, cấu trúc hợp đồng và chế độ thuế/thanh toán.",
      "conclusion": "Làm nổi bật ranh giới gia tăng giá trị sản xuất vs chênh lệch giá thương mại."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 1.4",
      "Slide bài giảng CH1 — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-160",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 1)",
    "type": "essay",
    "lawReference": "Điều 199, Điều 204, Điều 205 Luật Thương mại Việt Nam 2005",
    "title": "Câu 155: Đấu giá hàng hóa: Theo Điều 199 Luật Thương mại 2005, mức tối đa và chức năng của tiền đặt trước khi tham gia đấu giá là gì? Phân tích hệ quả pháp lý khi rút lại giá đã trả (Điều 204) và từ chối mua (Điều 205).",
    "content": "**Đấu giá hàng hóa:** Theo Điều 199 Luật Thương mại 2005, mức tối đa và chức năng của tiền đặt trước khi tham gia đấu giá là gì? Phân tích hệ quả pháp lý khi rút lại giá đã trả (Điều 204) và từ chối mua (Điều 205).",
    "legalGround": "Điều 199, Điều 204, Điều 205 Luật Thương mại Việt Nam 2005",
    "explanation": "Khẳng định cơ chế bảo vệ tính nghiêm minh và quyền lợi người bán trong đấu giá.",
    "modelAnswer": "1. Tiền đặt trước (Điều 199 Luật Thương mại 2005):\n- Mức tối đa: Không quá 2% giá khởi điểm của hàng hóa đấu giá.\n- Chức năng: Bảo đảm trách nhiệm tham gia đấu giá nghiêm túc của người mua; được trừ vào giá mua nếu trúng đấu giá, hoàn trả nếu không trúng, và bị tịch thu nếu vi phạm nghĩa vụ.\n2. Rút lại giá đã trả (Điều 204 LTM 2005): Nếu người trả giá cao nhất rút lại giá trước khi người điều hành công bố bán hàng, cuộc đấu giá tiếp tục từ giá của người trả giá liền kề trước đó; người rút lại giá bị truất quyền tham gia tiếp và không được hoàn trả tiền đặt trước.\n3. Từ chối mua (Điều 205 LTM 2005): Khi đã trúng đấu giá mà từ chối mua, người mua phải được sự đồng ý của người bán, đồng thời phải chịu mọi chi phí liên quan đến việc tổ chức đấu giá lại và mất khoản tiền đặt trước.",
    "evaluationCriteria": {
      "legalBasis": "Điều 199, Điều 204, Điều 205 Luật Thương mại Việt Nam 2005",
      "reasoning": "Nêu chính xác trần 2% và hệ quả pháp lý đối với từng hành vi vi phạm.",
      "conclusion": "Khẳng định cơ chế bảo vệ tính nghiêm minh và quyền lợi người bán trong đấu giá."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 1.4",
      "Slide bài giảng CH1 — Câu 9"
    ]
  },
  {
    "id": "q-gdtmqt-161",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 1)",
    "type": "essay",
    "lawReference": "Điều 15 Luật Đấu thầu 2013 & Giáo trình GDTMQT (Slide tr. 90–91)",
    "title": "Câu 156: Đấu thầu quốc tế: Phân biệt đấu thầu với đấu giá. Việt Nam có khuyến khích tổ chức đấu thầu quốc tế không (tham chiếu Điều 15 Luật Đấu thầu 2013)?",
    "content": "**Đấu thầu quốc tế:** Phân biệt đấu thầu với đấu giá. Việt Nam có khuyến khích tổ chức đấu thầu quốc tế không (tham chiếu Điều 15 Luật Đấu thầu 2013)?",
    "legalGround": "Điều 15 Luật Đấu thầu 2013 & Giáo trình GDTMQT (Slide tr. 90–91)",
    "explanation": "Ưu tiên bảo hộ và phát triển năng lực nhà thầu trong nước trước khi mở đấu thầu quốc tế.",
    "modelAnswer": "1. Phân biệt Đấu thầu và Đấu giá:\n- Cấu trúc thị trường: Đấu giá là 1 người bán — nhiều người mua (thị trường người bán, bán cho người trả giá cao nhất); Đấu thầu là 1 người mua (bên mời thầu) — nhiều người bán (nhà thầu, cạnh tranh kỹ thuật & giá thấp/tối ưu nhất).\n- Đối tượng: Đấu giá áp dụng cho hàng hóa hữu hình đặc thù có sẵn; Đấu thầu áp dụng cho gói thầu mua sắm thiết bị lớn, xây lắp công trình, dịch vụ tư vấn.\n2. Chính sách của Việt Nam về đấu thầu quốc tế (Điều 15 Luật Đấu thầu 2013): Việt Nam KHÔNG khuyến khích tổ chức đấu thầu quốc tế tràn lan mà chỉ áp dụng khi: (a) nhà tài trợ yêu cầu; hoặc (b) nhà thầu trong nước không có khả năng đáp ứng yêu cầu thực hiện gói thầu (hàng hóa/công nghệ trong nước chưa sản xuất được hoặc không đáp ứng kỹ thuật, chất lượng, giá cả).",
    "evaluationCriteria": {
      "legalBasis": "Điều 15 Luật Đấu thầu 2013 & Giáo trình GDTMQT (Slide tr. 90–91)",
      "reasoning": "Phân biệt đúng bản chất 1 bán–nhiều mua vs 1 mua–nhiều bán và trích dẫn đúng điều kiện tổ chức đấu thầu quốc tế.",
      "conclusion": "Ưu tiên bảo hộ và phát triển năng lực nhà thầu trong nước trước khi mở đấu thầu quốc tế."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 1.4",
      "Slide bài giảng CH1 — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-162",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 1)",
    "type": "essay",
    "lawReference": "Giáo trình GDTMQT Chương 1 — Sở giao dịch hàng hóa (Slide tr. 102–103)",
    "title": "Câu 157: Bài tập minh họa Sở giao dịch hàng hóa (Giao dịch kỳ hạn & Tự bảo hiểm — Hedging):\nGiao dịch kỳ hạn: Ngày 1/10 ký hợp đồng kỳ hạn 1 tháng bán 10 MT hàng hóa X với giá 500 USD/MT. Đến ngày 30/10, giá hàng hóa X trên thị trường giảm xuống còn 400 USD/MT. Tính lãi/lỗ của người bán (Bear) và người mua (Bull).\nNghiệp vụ tự bảo hiểm (Hedging): Phân tích cơ chế phòng ngừa rủi ro biến động giá khi kết hợp giao dịch thực tế với giao dịch khống đối ứng tại Sở giao dịch hàng hóa.",
    "content": "**Bài tập minh họa Sở giao dịch hàng hóa (Giao dịch kỳ hạn & Tự bảo hiểm — Hedging):**\n* *Giao dịch kỳ hạn:* Ngày 1/10 ký hợp đồng kỳ hạn 1 tháng bán 10 MT hàng hóa X với giá 500 USD/MT. Đến ngày 30/10, giá hàng hóa X trên thị trường giảm xuống còn 400 USD/MT. Tính lãi/lỗ của người bán (Bear) và người mua (Bull).\n* *Nghiệp vụ tự bảo hiểm (Hedging):* Phân tích cơ chế phòng ngừa rủi ro biến động giá khi kết hợp giao dịch thực tế với giao dịch khống đối ứng tại Sở giao dịch hàng hóa.",
    "legalGround": "Giáo trình GDTMQT Chương 1 — Sở giao dịch hàng hóa (Slide tr. 102–103)",
    "explanation": "Hedging giúp phòng ngừa rủi ro biến động giá, không nhằm mục đích đầu cơ.",
    "modelAnswer": "1. Bài tập Giao dịch kỳ hạn:\n- Giá hợp đồng (ngày 1/10): 500 USD/MT × 10 MT = 5.000 USD.\n- Giá thị trường lúc đáo hạn (ngày 30/10): 400 USD/MT × 10 MT = 4.000 USD.\n- Kết quả: Người bán (đầu cơ giá xuống — Bear) thu lãi (500 - 400) × 10 = +1.000 USD; Người mua (đầu cơ giá lên — Bull) chịu lỗ -1.000 USD.\n2. Cơ chế Nghiệp vụ Tự bảo hiểm (Hedging):\n- Nguyên tắc: Thực hiện đồng thời hai giao dịch ngược chiều có cùng khối lượng giữa thị trường thực tế và Sở giao dịch hàng hóa (Mua thực tế + Bán kỳ hạn tại SGD, hoặc Bán thực tế + Mua kỳ hạn tại SGD).\n- Tác dụng: Khi giá thị trường biến động tăng hoặc giảm, khoản lỗ trên thị trường thực tế sẽ được bù đắp tương ứng bởi khoản lãi từ hợp đồng kỳ hạn tại Sở giao dịch (và ngược lại), giúp doanh nghiệp cố định biên lợi nhuận và loại trừ rủi ro giá.",
    "evaluationCriteria": {
      "legalBasis": "Giáo trình GDTMQT Chương 1 — Sở giao dịch hàng hóa (Slide tr. 102–103)",
      "reasoning": "Tính đúng chênh lệch 1.000 USD cho Bear/Bull và giải thích đúng cơ chế bù trừ hai vị thế ngược chiều của Hedging.",
      "conclusion": "Hedging giúp phòng ngừa rủi ro biến động giá, không nhằm mục đích đầu cơ."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 1.4",
      "Slide bài giảng CH1 — Câu 11"
    ]
  },
  {
    "id": "q-gdtmqt-163",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Nhóm quy tắc vận tải biển & thủy nội địa",
    "title": "Câu 158: Những quy tắc này chỉ được sử dụng cho vận tải đường biển hoặc đường thủy nội địa.",
    "content": "Những quy tắc này chỉ được sử dụng cho vận tải đường biển hoặc đường thủy nội địa.",
    "options": [
      "FAS, CFR, CIF",
      "FCA, EXW, CIP",
      "CIP, FOB, CPR",
      "CFR, CIP, CPT"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "FAS, CFR, CIF",
    "legalGround": "Incoterms® 2020 — Nhóm quy tắc vận tải biển & thủy nội địa",
    "explanation": "4 quy tắc chỉ dành riêng cho vận tải đường biển và đường thủy nội địa là FAS, FOB, CFR và CIF -> A (FAS, CFR, CIF).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Đề 1 (VN) — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-164",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Phạm vi điều chỉnh",
    "title": "Câu 159: Các quy tắc Incoterms đề cập đến vấn đề nào sau đây?",
    "content": "Các quy tắc Incoterms đề cập đến vấn đề nào sau đây?",
    "options": [
      "Quyền sở hữu đối với hàng hóa được bán",
      "Bên nào giữa người bán và người mua phải xin giấy phép xuất khẩu hoặc nhập khẩu",
      "Sự kiện bất khả kháng",
      "Thời điểm thanh toán tiền hàng"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Bên nào giữa người bán và người mua phải xin giấy phép xuất khẩu hoặc nhập khẩu",
    "legalGround": "Incoterms® 2020 — Phạm vi điều chỉnh",
    "explanation": "Incoterms quy định rõ bên nào có nghĩa vụ xin giấy phép xuất khẩu/nhập khẩu và làm thủ tục thông quan (B). Incoterms KHÔNG điều chỉnh quyền sở hữu hàng hóa (title), bất khả kháng (force majeure) hay thời điểm thanh toán.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Đề 1 (VN) — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-165",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "true_false",
    "lawReference": "Incoterms® 2020 — Nguyên tắc dẫn chiếu phiên bản",
    "title": "Câu 160: Việc sử dụng các quy tắc Incoterms mà không ghi năm ngụ ý rằng phiên bản Incoterms mới nhất sẽ được ưu tiên áp dụng.",
    "content": "Việc sử dụng các quy tắc Incoterms mà không ghi năm ngụ ý rằng phiên bản Incoterms mới nhất sẽ được ưu tiên áp dụng.",
    "correctBool": false,
    "legalGround": "Incoterms® 2020 — Nguyên tắc dẫn chiếu phiên bản",
    "explanation": "SAI. Các phiên bản Incoterms tồn tại song song; việc bỏ quên năm phiên bản không tự động ngụ ý áp dụng bản mới nhất mà có thể gây tranh chấp hoặc phải xác định theo tập quán/hợp đồng trước đó giữa hai bên.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.1",
      "Đề 1 (VN) — Câu 15"
    ]
  },
  {
    "id": "q-gdtmqt-166",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "true_false",
    "lawReference": "Incoterms® 2020 — Phạm vi điều chỉnh",
    "title": "Câu 161: Các quy tắc Incoterms có thể được gọi là \"điều khoản giao hàng\", \"điều khoản vận chuyển\" và \"điều khoản thanh toán\" một cách hoán đổi cho nhau.",
    "content": "Các quy tắc Incoterms có thể được gọi là \"điều khoản giao hàng\", \"điều khoản vận chuyển\" và \"điều khoản thanh toán\" một cách hoán đổi cho nhau.",
    "correctBool": false,
    "legalGround": "Incoterms® 2020 — Phạm vi điều chỉnh",
    "explanation": "SAI. Incoterms chỉ là các điều kiện cơ sở giao hàng (delivery/trade terms), KHÔNG phải là điều khoản thanh toán (payment terms) và cũng không thay thế hợp đồng vận tải.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.1",
      "Đề 1 (VN) — Câu 17"
    ]
  },
  {
    "id": "q-gdtmqt-170",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "cloze",
    "lawReference": "Incoterms® 2020 — Quy tắc CFR",
    "title": "Câu 162: Quy tắc này chỉ được sử dụng cho vận tải đường biển hoặc đường thủy nội địa. Rủi ro mất mát hoặc hư hỏng hàng hóa được chuyển giao khi hàng hóa đã được xếp lên tàu do người bán chỉ định.",
    "content": "Quy tắc này chỉ được sử dụng cho vận tải đường biển hoặc đường thủy nội địa. Rủi ro mất mát hoặc hư hỏng hàng hóa được chuyển giao khi hàng hóa đã được xếp lên tàu do người bán chỉ định.",
    "clozeTemplate": "Quy tắc này chỉ được sử dụng cho vận tải đường biển hoặc đường thủy nội địa. Rủi ro mất mát hoặc hư hỏng hàng hóa được chuyển giao khi hàng hóa đã được xếp lên tàu do người bán chỉ định: {{1}}.",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "CFR",
        "acceptableAnswers": [
          "CFR",
          "Cost and Freight",
          "Tiền hàng và cước phí",
          "CFR / CIF"
        ]
      }
    ],
    "legalGround": "Incoterms® 2020 — Quy tắc CFR",
    "explanation": "Theo CFR (Cost and Freight), chỉ áp dụng cho vận tải biển/thủy nội địa; người bán thuê tàu (nominated by seller) và chuyển rủi ro khi hàng được xếp lên tàu tại cảng đi.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 2.1",
      "Đề 1 — UEF Giữa kỳ (EN) — Câu 13"
    ]
  },
  {
    "id": "q-gdtmqt-173",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Nguyên tắc chung",
    "title": "Câu 163: Câu nào sau đây là ĐÚNG?",
    "content": "Câu nào sau đây là ĐÚNG?",
    "options": [
      "Việc sử dụng các quy tắc Incoterms không ghi năm ngụ ý rằng phiên bản Incoterms mới nhất sẽ được ưu tiên áp dụng.",
      "Các quy tắc Incoterms có thể được gọi là 'điều khoản giao hàng', 'điều khoản vận chuyển' và 'điều khoản thanh toán' một cách hoán đổi cho nhau.",
      "Incoterms chỉ có thể được áp dụng cho thương mại quốc tế.",
      "Không có đáp án nào ở trên."
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Không có đáp án nào ở trên.",
    "legalGround": "Incoterms® 2020 — Nguyên tắc chung",
    "explanation": "Không có đáp án nào ở trên. Cả A, B và C đều sai (không mặc nhiên áp dụng bản mới nhất; không phải điều khoản thanh toán; áp dụng được cho cả thương mại nội địa và quốc tế).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Đề 2 (VN) — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-174",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Phạm vi điều chỉnh",
    "title": "Câu 164: Các quy tắc Incoterms® đề cập đến vấn đề nào sau đây?",
    "content": "Các quy tắc Incoterms® đề cập đến vấn đề nào sau đây?",
    "options": [
      "Ai là người xin giấy phép xuất khẩu hoặc nhập khẩu giữa người bán và người mua",
      "Quyền sở hữu hàng hóa được bán giữa người bán và người mua",
      "Cấm xuất khẩu và nhập khẩu",
      "Thời gian, địa điểm, phương thức hoặc đồng tiền thanh toán giá."
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Ai là người xin giấy phép xuất khẩu hoặc nhập khẩu giữa người bán và người mua",
    "legalGround": "Incoterms® 2020 — Phạm vi điều chỉnh",
    "explanation": "Incoterms quy định ai là người xin giấy phép xuất khẩu/nhập khẩu và làm thủ tục hải quan giữa người bán và người mua.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Đề 2 (VN) — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-175",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Hiệu lực song song của các phiên bản",
    "title": "Câu 165: Câu nào sau đây là ĐÚNG?",
    "content": "Câu nào sau đây là ĐÚNG?",
    "options": [
      "Các quy tắc Incoterms® thường được sử dụng trong các hợp đồng GAFTA (Hiệp hội Thương mại Ngũ cốc & Thức ăn chăn nuôi).",
      "Điều khoản FOB: Xếp hàng và Cắt tỉa (Stowed and Trimmed) ngụ ý rằng người bán chịu mọi rủi ro và chi phí cho việc xếp hàng và san cào hàng hóa trên tàu.",
      "Các hợp đồng mua bán dựa trên phiên bản cũ (ví dụ: INCOTERMS 2000) vẫn có hiệu lực theo các điều khoản của phiên bản đó.",
      "Cả A và B đều đúng."
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Các hợp đồng mua bán dựa trên phiên bản cũ (ví dụ: INCOTERMS 2000) vẫn có hiệu lực theo các điều khoản của phiên bản đó.",
    "legalGround": "Incoterms® — Hiệu lực song song của các phiên bản",
    "explanation": "Đáp án C đúng: Các hợp đồng dẫn chiếu phiên bản Incoterms cũ (như Incoterms 2000) vẫn hoàn toàn có hiệu lực theo phiên bản đó. (A sai vì GAFTA dùng hợp đồng mẫu riêng; B sai vì FOB Stowed & Trimmed cần quy định rõ bên chịu rủi ro).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Đề 2 (VN) — Câu 18"
    ]
  },
  {
    "id": "q-gdtmqt-176",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Vai trò của Incoterms",
    "title": "Câu 166: Nhận định nào sau đây ĐÚNG:",
    "content": "Nhận định nào sau đây ĐÚNG:",
    "options": [
      "Incoterms quy định thời điểm chuyển quyền sở hữu từ người bán sang người mua",
      "Incoterms áp dụng bắt buộc trong các hợp đồng mua bán hàng hóa quốc tế",
      "Incoterms cung cấp các điều khoản của hợp đồng chuyên chở",
      "Incoterms xác định thời điểm giao hàng"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Incoterms xác định thời điểm giao hàng",
    "legalGround": "Incoterms® 2020 — Vai trò của Incoterms",
    "explanation": "Incoterms xác định thời điểm và địa điểm giao hàng (gắn với chuyển giao rủi ro và chi phí). Incoterms không mang tính bắt buộc, không quy định chuyển quyền sở hữu và không phải hợp đồng chuyên chở.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Đề Cái Note — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-177",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Lịch sử phát triển Incoterms (ICC)",
    "title": "Câu 167: Từ khi ra đời đến nay, Incoterms đã qua bao nhiêu lần sửa đổi:",
    "content": "Từ khi ra đời đến nay, Incoterms đã qua bao nhiêu lần sửa đổi:",
    "options": [
      "5 lần",
      "9 lần",
      "7 lần"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "7 lần",
    "legalGround": "Lịch sử phát triển Incoterms (ICC)",
    "explanation": "Incoterms ra đời năm 1936 và đã trải qua 7 lần sửa đổi tính đến Incoterms 2010 (1953, 1967, 1976, 1980, 1990, 2000, 2010). Lưu ý: Nếu tính đến phiên bản mới nhất Incoterms 2020 là 8 lần sửa đổi (tổng 9 phiên bản).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Lý thuyết & Hỏi đáp Incoterms — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-178",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc CFR",
    "title": "Câu 168: Điều kiện CFR — Tiền hàng và cước phí:",
    "content": "Điều kiện CFR — Tiền hàng và cước phí:",
    "options": [
      "Người bán chịu rủi ro cho đến khi hàng hóa đã về đến cảng dỡ hàng",
      "Người bán chịu rủi ro cho đến khi hàng hóa đã được xếp lên tàu tại cảng đi",
      "Người bán chịu rủi ro cho đến khi hàng hóa đã được giao cho người vận tải"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Người bán chịu rủi ro cho đến khi hàng hóa đã được xếp lên tàu tại cảng đi",
    "legalGround": "Incoterms® 2020 — Quy tắc CFR",
    "explanation": "Theo CFR, rủi ro mất mát hoặc hư hỏng hàng hóa chuyển từ người bán sang người mua khi hàng đã được xếp lên tàu tại cảng đi (dù người bán trả cước đến cảng đến).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Lý thuyết & Hỏi đáp Incoterms — Câu 11"
    ]
  },
  {
    "id": "q-gdtmqt-179",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — So sánh DDP và CIF",
    "title": "Câu 169: So với CIF, điều kiện DDP Incoterms 2020:",
    "content": "So với CIF, điều kiện DDP Incoterms 2020:",
    "options": [
      "Người bán không bắt buộc phải mua bảo hiểm hàng hóa",
      "Phù hợp với mọi phương tiện vận tải",
      "Người bán chuyển rủi ro muộn hơn",
      "Tất cả đều đúng"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Tất cả đều đúng",
    "legalGround": "Incoterms® 2020 — So sánh DDP và CIF",
    "explanation": "Tất cả đều đúng: So với CIF, DDP không bắt buộc người bán mua bảo hiểm (A), áp dụng cho mọi phương tiện vận tải (B), và người bán chuyển rủi ro muộn hơn tại địa điểm đến ở nước người mua (C).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 19"
    ]
  },
  {
    "id": "q-gdtmqt-180",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Bản chất pháp lý",
    "title": "Câu 170: Nhận định nào sau đây là sai:",
    "content": "Nhận định nào sau đây là sai:",
    "options": [
      "Incoterms chỉ áp dụng cho giao dịch hàng hóa hữu hình",
      "Incoterms đề cập đến những nghĩa vụ chủ yếu liên quan đến hàng hóa: vận tải, giao nhận, bảo hiểm... nên có thể thay thế hợp đồng mua bán",
      "Incoterms là văn bản pháp lý mang tính chất tùy ý",
      "Incoterms do ICC ban hành, phiên bản mới nhất là Incoterms 2020"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Incoterms đề cập đến những nghĩa vụ chủ yếu liên quan đến hàng hóa: vận tải, giao nhận, bảo hiểm... nên có thể thay thế hợp đồng mua bán",
    "legalGround": "Incoterms® 2020 — Bản chất pháp lý",
    "explanation": "Nhận định B là SAI: Incoterms chỉ giải thích điều kiện cơ sở giao hàng (giao nhận, vận tải, bảo hiểm, rủi ro, chi phí), KHÔNG thể thay thế hợp đồng mua bán hàng hóa quốc tế.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "UFM/UEF — 64 câu GDTMQT — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-181",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "true_false",
    "lawReference": "So sánh FOB Incoterms 2010 & Incoterms 2020",
    "title": "Câu 171: FOB Incoterms 2010 và 2020 là quy định như nhau về nghĩa vụ, trách nhiệm của người bán và người mua.",
    "content": "FOB Incoterms 2010 và 2020 là quy định như nhau về nghĩa vụ, trách nhiệm của người bán và người mua.",
    "correctBool": true,
    "legalGround": "So sánh FOB Incoterms 2010 & Incoterms 2020",
    "explanation": "Đúng. Quy tắc FOB trong Incoterms 2010 và Incoterms 2020 giữ nguyên bản chất về nghĩa vụ, điểm giao hàng (trên tàu tại cảng xếp), phân chia chi phí và rủi ro giữa hai bên.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.1",
      "UFM/UEF — 64 câu GDTMQT — Câu 33"
    ]
  },
  {
    "id": "q-gdtmqt-182",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "true_false",
    "lawReference": "Incoterms® 2010 & 2020 — Phạm vi áp dụng",
    "title": "Câu 172: Có thể sử dụng Incoterms 2010 và 2020 để quy định trong hợp đồng mua bán hàng hóa trong nước.",
    "content": "Có thể sử dụng Incoterms 2010 và 2020 để quy định trong hợp đồng mua bán hàng hóa trong nước.",
    "correctBool": true,
    "legalGround": "Incoterms® 2010 & 2020 — Phạm vi áp dụng",
    "explanation": "Đúng. Từ Incoterms 2010 và tiếp nối ở Incoterms 2020, ICC chính thức ghi nhận các quy tắc có thể sử dụng cho cả hợp đồng mua bán hàng hóa quốc tế và nội địa.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.1",
      "UFM/UEF — 64 câu GDTMQT — Câu 36"
    ]
  },
  {
    "id": "q-gdtmqt-183",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Hiệu lực của các phiên bản cũ",
    "title": "Câu 173: Nhận định nào sau đây Đúng:",
    "content": "Nhận định nào sau đây Đúng:",
    "options": [
      "Incoterms được sử dụng rộng rãi trong các hợp đồng của GAFTA (Grain & Feed Trade Ass'n)",
      "FOB Stowed and Trimmed nghĩa là người bán chịu rủi ro và chi phí trong việc san cào hàng khi hàng được đặt trên tàu",
      "Hợp đồng mua bán sử dụng phiên bản Incoterms cũ (ví dụ Incoterms 2000) thì vẫn có hiệu lực nếu các bên thỏa thuận phiên bản này trong hợp đồng",
      "B & C đều đúng"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Hợp đồng mua bán sử dụng phiên bản Incoterms cũ (ví dụ Incoterms 2000) thì vẫn có hiệu lực nếu các bên thỏa thuận phiên bản này trong hợp đồng",
    "legalGround": "Incoterms® — Hiệu lực của các phiên bản cũ",
    "explanation": "Đáp án C đúng: Các phiên bản Incoterms tồn tại song song nên hợp đồng thỏa thuận dùng Incoterms 2000 vẫn có hiệu lực. (B sai vì FOB Stowed & Trimmed không tự động chuyển rủi ro san cào nếu hợp đồng không ghi rõ).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-184",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Giới hạn phạm vi điều chỉnh",
    "title": "Câu 174: Điều khoản luật áp dụng trong hợp đồng mua bán có nội dung như sau: \"All other conditions, which not stated in this contract, will refer to Incoterms 2020\". Điều này không được khuyến khích áp dụng vì:",
    "content": "Điều khoản luật áp dụng trong hợp đồng mua bán có nội dung như sau: \"All other conditions, which not stated in this contract, will refer to Incoterms 2020\". Điều này không được khuyến khích áp dụng vì:",
    "options": [
      "Incoterms 2020 chưa được doanh nghiệp áp dụng rộng rãi như các phiên bản cũ",
      "Incoterms có thể không tương thích với luật áp dụng cho hợp đồng",
      "Incoterms không giải quyết tất cả các vấn đề phát sinh từ hợp đồng",
      "Incoterms không được áp dụng ở một số quốc gia"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Incoterms không giải quyết tất cả các vấn đề phát sinh từ hợp đồng",
    "legalGround": "Incoterms® 2020 — Giới hạn phạm vi điều chỉnh",
    "explanation": "Không nên dẫn chiếu Incoterms làm luật điều chỉnh chung cho mọi vấn đề chưa nêu trong hợp đồng vì Incoterms KHÔNG giải quyết tất cả các vấn đề phát sinh từ hợp đồng (như thanh toán, chuyển quyền sở hữu, vi phạm HĐ, bất khả kháng...).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-185",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Đối tượng hàng hóa áp dụng",
    "title": "Câu 175: Nhận định nào chưa đúng về Incoterms:",
    "content": "Nhận định nào chưa đúng về Incoterms:",
    "options": [
      "Phù hợp với các giao dịch quốc tế mua bán khí hóa lỏng, sử dụng đường ống để vận chuyển",
      "Các bên hoàn toàn có thể thỏa thuận với nhau để thay đổi một số nội dung cụ thể trong các điều kiện",
      "Incoterms không có giá trị bắt buộc",
      "Các bản Incoterms cùng song song tồn tại và bản sau không phủ nhận nội dung của các bản trước"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Phù hợp với các giao dịch quốc tế mua bán khí hóa lỏng, sử dụng đường ống để vận chuyển",
    "legalGround": "Incoterms® 2020 — Đối tượng hàng hóa áp dụng",
    "explanation": "Nhận định A chưa đúng: Incoterms phù hợp với hàng hóa hữu hình vận chuyển bằng các phương thức vận tải thông thường, không phù hợp với mua bán khí hóa lỏng vận chuyển qua đường ống cố định.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 22"
    ]
  },
  {
    "id": "q-gdtmqt-186",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Quy tắc FOB & So sánh",
    "title": "Câu 176: Hãy chỉ ra phát biểu chính xác trong các phát biểu sau đây:",
    "content": "Hãy chỉ ra phát biểu chính xác trong các phát biểu sau đây:",
    "options": [
      "Giá CFR luôn cao hơn giá CPT",
      "Nếu bán CFR Cảng Yokohama thì Cảng Yokohama là cảng giao hàng",
      "Incoterms 2010 ra đời chấm dứt hiệu lực của phiên bản Incoterms 2000",
      "Người bán theo điều kiện FOB, Incoterms 2010 có thể thuê tàu hộ người mua"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Người bán theo điều kiện FOB, Incoterms 2010 có thể thuê tàu hộ người mua",
    "legalGround": "Incoterms® 2010 — Quy tắc FOB & So sánh",
    "explanation": "Đáp án D chính xác: Theo FOB, người bán có thể hỗ trợ thuê tàu hộ người mua (với chi phí và rủi ro thuộc về người mua) nếu có thỏa thuận hoặc theo tập quán. (A sai vì CFR/CPT tùy tuyến; B sai vì Yokohama là cảng đến; C sai vì bản sau không phủ nhận bản trước).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 18"
    ]
  },
  {
    "id": "q-gdtmqt-187",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Chứng từ điện tử",
    "title": "Câu 177: Theo Incoterms 2010:",
    "content": "Theo Incoterms 2010:",
    "options": [
      "Chỉ một số loại chứng từ được phép phát hành dưới dạng điện tử",
      "Tất cả các loại chứng từ đều được phép phát hành dưới dạng điện tử",
      "Incoterms không đề cập tới vấn đề này"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Tất cả các loại chứng từ đều được phép phát hành dưới dạng điện tử",
    "legalGround": "Incoterms® 2010 — Chứng từ điện tử",
    "explanation": "Theo Incoterms 2010 (và 2020), tất cả các chứng từ liên quan đều có thể được phát hành dưới dạng điện tử/thông điệp dữ liệu nếu hai bên thỏa thuận hoặc theo tập quán.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 27"
    ]
  },
  {
    "id": "q-gdtmqt-188",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010/2020 — Nghĩa vụ bảo hiểm trong CIF",
    "title": "Câu 178: Nếu hàng hóa được nhập theo điều kiện CIF, khi mua bảo hiểm cho hàng, nhà xuất khẩu bắt buộc phải mua bảo hiểm với số tiền bảo hiểm:",
    "content": "Nếu hàng hóa được nhập theo điều kiện CIF, khi mua bảo hiểm cho hàng, nhà xuất khẩu bắt buộc phải mua bảo hiểm với số tiền bảo hiểm:",
    "options": [
      "A = 100% CIF",
      "A = 110% CIF",
      "A = 110%",
      "Tùy ý người mua"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "A = 110% CIF",
    "legalGround": "Incoterms® 2010/2020 — Nghĩa vụ bảo hiểm trong CIF",
    "explanation": "Theo điều kiện CIF, nếu hợp đồng không quy định khác, người bán phải mua bảo hiểm với số tiền bảo hiểm tối thiểu bằng 110% giá trị hợp đồng (110% CIF).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Midterm Cô Ngà — MCQs — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-189",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Cơ quan ban hành",
    "title": "Câu 179: Incoterms là gì?",
    "content": "Incoterms là gì?",
    "options": [
      "Quy tắc của Tổ chức Thương mại Thế giới",
      "Tập quán TMQT có tính nguyên tắc",
      "Quy tắc của Phòng TMQT (ICC)",
      "Tập quán TMQT chung rộng rãi"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Quy tắc của Phòng TMQT (ICC)",
    "legalGround": "Incoterms® — Cơ quan ban hành",
    "explanation": "Incoterms là bộ quy tắc giải thích các điều kiện thương mại quốc tế do Phòng Thương mại Quốc tế (ICC — International Chamber of Commerce) ban hành.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-190",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Những vấn đề không giải quyết",
    "title": "Câu 180: Incoterms không giải quyết vấn đề liên quan đến:",
    "content": "Incoterms không giải quyết vấn đề liên quan đến:",
    "options": [
      "Thời điểm chuyển rủi ro",
      "Trách nhiệm của người mua, người bán khi vi phạm HĐ",
      "Nghĩa vụ làm thủ tục Hải quan cho hàng hóa",
      "Nghĩa vụ chịu chi phí bảo hiểm, chi phí vận tải"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Trách nhiệm của người mua, người bán khi vi phạm HĐ",
    "legalGround": "Incoterms® — Những vấn đề không giải quyết",
    "explanation": "Incoterms KHÔNG giải quyết trách nhiệm pháp lý và chế tài của các bên khi vi phạm hợp đồng (phạt vi phạm, bồi thường thiệt hại, hủy hợp đồng).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-191",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Tính chất tùy ý áp dụng",
    "title": "Câu 181: Incoterms:",
    "content": "Incoterms:",
    "options": [
      "Được sử dụng trong mua bán tất cả các loại hàng hóa",
      "Là tập quán thương mại bắt buộc",
      "Cần được dẫn chiếu trong hợp đồng",
      "Phải được sử dụng với phiên bản mới nhất"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Cần được dẫn chiếu trong hợp đồng",
    "legalGround": "Incoterms® — Tính chất tùy ý áp dụng",
    "explanation": "Incoterms là tập quán thương mại tùy ý (không bắt buộc); muốn có giá trị ràng buộc, các bên cần dẫn chiếu cụ thể tên quy tắc và phiên bản Incoterms vào hợp đồng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-192",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Nghĩa vụ mua bảo hiểm của người mua",
    "title": "Câu 182: Điều khoản nào trong Incoterms quy định người mua phải mua bảo hiểm?",
    "content": "Điều khoản nào trong Incoterms quy định người mua phải mua bảo hiểm?",
    "options": [
      "CIP",
      "CIF",
      "CFR",
      "Tất cả đều sai"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Tất cả đều sai",
    "legalGround": "Incoterms® — Nghĩa vụ mua bảo hiểm của người mua",
    "explanation": "Tất cả đều sai. Trong Incoterms không có điều kiện nào BẮT BUỘC người mua phải mua bảo hiểm (trong CIF và CIP là nghĩa vụ của người bán; trong các điều kiện khác người mua tự quyết định mua bảo hiểm để tự bảo vệ mình).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 15"
    ]
  },
  {
    "id": "q-gdtmqt-193",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "So sánh CIP Incoterms 2020 vs CIP Incoterms 2010",
    "title": "Câu 183: Điểm khác nhau giữa CIP phiên bản Incoterms 2020 và CIP phiên bản Incoterms 2010 đó là:",
    "content": "Điểm khác nhau giữa CIP phiên bản Incoterms 2020 và CIP phiên bản Incoterms 2010 đó là:",
    "options": [
      "Tất cả các câu đều đúng",
      "Người bán trả phí bảo hiểm cao hơn ở phiên bản 2020",
      "Trách nhiệm của người bán tăng thêm ở phiên bản 2020",
      "Người mua chậm nhận rủi ro hơn ở phiên bản 2020"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Người bán trả phí bảo hiểm cao hơn ở phiên bản 2020",
    "legalGround": "So sánh CIP Incoterms 2020 vs CIP Incoterms 2010",
    "explanation": "Điểm khác biệt cốt lõi là ở CIP Incoterms 2020, người bán bắt buộc phải mua bảo hiểm mức tối đa (Điều kiện A — All Risks thay vì Điều kiện C như bản 2010), do đó người bán phải trả phí bảo hiểm cao hơn ở bản 2020. (Điểm chuyển giao rủi ro không thay đổi).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "UEL — 50 câu GDTMQT — Câu 26"
    ]
  },
  {
    "id": "q-gdtmqt-194",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Bản chất nghĩa vụ bảo hiểm trong CIF & CIP",
    "title": "Câu 184: Điều kiện CIF, CIP theo Incoterms 2020:",
    "content": "Điều kiện CIF, CIP theo Incoterms 2020:",
    "options": [
      "Người mua mua bảo hiểm và nhờ người bán mua hộ",
      "Người bán là người mua bảo hiểm cho người bán được hưởng",
      "Người bán là người mua bảo hiểm theo chỉ định bắt buộc của người mua",
      "Người bán là người mua bảo hiểm cho người mua được hưởng"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Người bán là người mua bảo hiểm cho người mua được hưởng",
    "legalGround": "Incoterms® 2020 — Bản chất nghĩa vụ bảo hiểm trong CIF & CIP",
    "explanation": "Trong CIF và CIP, rủi ro trên chặng vận tải chính thuộc về người mua, nên người bán ký hợp đồng bảo hiểm và trả phí bảo hiểm nhưng vì lợi ích của người mua (để người mua được hưởng quyền đòi bồi thường từ công ty bảo hiểm).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "UEL — 50 câu GDTMQT — Câu 43"
    ]
  },
  {
    "id": "q-gdtmqt-195",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 (DPU/DAT) & Quy trình nhập khẩu",
    "title": "Câu 185: Trong hợp đồng nhập khẩu có điều khoản thanh toán là trả trước 100% bằng điện TTR, giá 25 USD theo DAT Incoterms 2020 (DPU), hàng hóa này thuộc danh mục kiểm dịch động vật. Thứ tự những công việc mà nhà nhập khẩu phải làm:",
    "content": "Trong hợp đồng nhập khẩu có điều khoản thanh toán là trả trước 100% bằng điện TTR, giá 25 USD theo DAT Incoterms 2020 (DPU), hàng hóa này thuộc danh mục kiểm dịch động vật. Thứ tự những công việc mà nhà nhập khẩu phải làm:",
    "options": [
      "Thanh toán tiền trước 100% + thủ tục hải quan nhập khẩu + kiểm dịch động vật + nhận hàng",
      "Thanh toán tiền trước 100% + mua bảo hiểm + thủ tục hải quan nhập khẩu + kiểm dịch động vật + nhận hàng",
      "Thanh toán tiền trước 100% + điện thoại báo nhà XK + đóng gói hàng hóa + mua bảo hiểm + thủ tục hải quan + kiểm dịch động vật + nhận hàng",
      "Thanh toán tiền trước 100% + điện thoại báo nhà XK + đóng gói hàng hóa + mua bảo hiểm + thủ tục hải quan + nhận hàng"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Thanh toán tiền trước 100% + thủ tục hải quan nhập khẩu + kiểm dịch động vật + nhận hàng",
    "legalGround": "Incoterms® 2020 (DPU/DAT) & Quy trình nhập khẩu",
    "explanation": "Theo DPU/DAT, người bán chịu rủi ro và chi phí đưa hàng và dỡ hàng tại nơi đến (nên người mua không phải đóng gói hay mua bảo hiểm chặng chính). Do trả trước 100% TTR, thứ tự việc của nhà NK: Thanh toán 100% -> làm thủ tục HQ nhập khẩu -> kiểm dịch động vật -> nhận hàng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "UEL — 50 câu GDTMQT — Câu 44"
    ]
  },
  {
    "id": "q-gdtmqt-196",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Thuật ngữ",
    "title": "Câu 186: Incoterm là chữ viết tắt của:",
    "content": "Incoterm là chữ viết tắt của:",
    "options": [
      "International Commercial Terms",
      "International Company Terms",
      "International Commerce Terms",
      "Cả 3 câu trên sai"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "International Commercial Terms",
    "legalGround": "Incoterms® — Thuật ngữ",
    "explanation": "Incoterm là viết tắt của International Commercial Terms (Các điều kiện thương mại quốc tế).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Đề 7 — Câu hỏi bổ sung Incoterms — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-197",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Tổ chức ban hành",
    "title": "Câu 187: Incoterms là bộ quy tắc do ai phát hành để giải thích các điều kiện thương mại quốc tế:",
    "content": "Incoterms là bộ quy tắc do ai phát hành để giải thích các điều kiện thương mại quốc tế:",
    "options": [
      "Phòng thương mại",
      "Phòng thương mại quốc tế",
      "Cả 2 câu trên đúng",
      "Cả 2 câu trên sai"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Phòng thương mại quốc tế",
    "legalGround": "Incoterms® — Tổ chức ban hành",
    "explanation": "Incoterms do Phòng Thương mại Quốc tế (ICC — International Chamber of Commerce) ban hành.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Đề 7 — Câu hỏi bổ sung Incoterms — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-198",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Căn cứ lựa chọn điều kiện Incoterms",
    "title": "Câu 188: Những yếu tố cần tham khảo khi quyết định lựa chọn điều kiện Incoterms nào?",
    "content": "Những yếu tố cần tham khảo khi quyết định lựa chọn điều kiện Incoterms nào?",
    "options": [
      "Tình hình thị trường",
      "Giá cả",
      "Khả năng thuê phương tiện vận tải và mua bảo hiểm",
      "Khả năng làm thủ tục thông quan XNK",
      "Các quy định và hướng dẫn của nhà nước",
      "Cả 5 câu trên"
    ],
    "correctOptionIndex": 5,
    "correctOptionText": "Cả 5 câu trên",
    "legalGround": "Giáo trình GDTMQT — Căn cứ lựa chọn điều kiện Incoterms",
    "explanation": "Cả 5 yếu tố trên (tình hình thị trường, giá cả, khả năng thuê tàu & mua bảo hiểm, khả năng thông quan XNK, và các quy định của nhà nước) đều cần cân nhắc khi lựa chọn Incoterms.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Đề 7 — Câu hỏi bổ sung Incoterms — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-199",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Giới hạn phạm vi điều chỉnh",
    "title": "Câu 189: Những vấn đề Incoterms không giải quyết:",
    "content": "Những vấn đề Incoterms không giải quyết:",
    "options": [
      "Chuyển giao quyền sở hữu hàng hóa",
      "Giải thoát trách nhiệm hoặc miễn trừ trách nhiệm trong trường hợp bất khả kháng",
      "Vi phạm hợp đồng",
      "Cả 3 câu trên"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Cả 3 câu trên",
    "legalGround": "Incoterms® — Giới hạn phạm vi điều chỉnh",
    "explanation": "Cả 3 vấn đề trên (chuyển giao quyền sở hữu hàng hóa, miễn trừ trách nhiệm do bất khả kháng, và vi phạm hợp đồng) đều không thuộc phạm vi giải quyết của Incoterms.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Đề 7 — Câu hỏi bổ sung Incoterms — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-200",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Lịch sử Incoterms (1936–2020)",
    "title": "Câu 190: Incoterms đã sửa đổi bao nhiêu lần?",
    "content": "Incoterms đã sửa đổi bao nhiêu lần?",
    "options": [
      "7",
      "6",
      "9",
      "8"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "8",
    "legalGround": "Lịch sử Incoterms (1936–2020)",
    "explanation": "Từ năm 1936 đến phiên bản Incoterms 2020, bộ quy tắc đã qua 8 lần sửa đổi (1953, 1967, 1976, 1980, 1990, 2000, 2010, 2020 — tổng 9 phiên bản).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Đề 7 — Câu hỏi bổ sung Incoterms — Câu 9"
    ]
  },
  {
    "id": "q-gdtmqt-201",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "essay",
    "lawReference": "Phân loại 4 nhóm E-F-C-D trong Incoterms 2000/2010/2020",
    "title": "Câu 191: Các nhóm điều kiện Incoterms đề cập nội dung gì?\nNhóm E: Nghĩa vụ tối thiểu của người bán — chuẩn bị hàng tại cơ sở của mình (EXW).\nNhóm F: Tăng nghĩa vụ của người bán — chuyển giao hàng hóa cho người vận tải do người mua chỉ định (FCA, FAS, FOB).\nNhóm C: Nghĩa vụ người bán tăng thêm — ký hợp đồng vận tải và trả cước phí (CFR, CPT) và mua bảo hiểm (CIF, CIP).\nNhóm D: Nghĩa vụ lớn nhất của người bán — giao hàng đến đích (DAF, DES, DEQ, DDU, DDP theo Incoterms 2000).",
    "content": "Các nhóm điều kiện Incoterms đề cập nội dung gì?\n* Nhóm E: Nghĩa vụ tối thiểu của người bán — chuẩn bị hàng tại cơ sở của mình (EXW).\n* Nhóm F: Tăng nghĩa vụ của người bán — chuyển giao hàng hóa cho người vận tải do người mua chỉ định (FCA, FAS, FOB).\n* Nhóm C: Nghĩa vụ người bán tăng thêm — ký hợp đồng vận tải và trả cước phí (CFR, CPT) và mua bảo hiểm (CIF, CIP).\n* Nhóm D: Nghĩa vụ lớn nhất của người bán — giao hàng đến đích (DAF, DES, DEQ, DDU, DDP theo Incoterms 2000).",
    "legalGround": "Phân loại 4 nhóm E-F-C-D trong Incoterms 2000/2010/2020",
    "explanation": "Làm rõ sự tách biệt giữa điểm chuyển rủi ro và điểm chuyển chi phí ở nhóm C.",
    "modelAnswer": "Các nhóm điều kiện Incoterms (phân loại theo 4 nhóm E-F-C-D):\n- Nhóm E (EXW): Nghĩa vụ tối thiểu của người bán — chuẩn bị hàng tại cơ sở của mình đặt dưới quyền định đoạt của người mua.\n- Nhóm F (FCA, FAS, FOB): Nghĩa vụ người bán tăng lên — làm thủ tục XK và giao hàng cho người chuyên chở do người mua chỉ định.\n- Nhóm C (CFR, CIF, CPT, CIP): Người bán ký hợp đồng vận tải và trả cước phí chặng chính (CFR, CPT) và mua thêm bảo hiểm (CIF, CIP); rủi ro vẫn chuyển ở nước xuất khẩu.\n- Nhóm D (DAP, DPU/DAT, DDP — bản 2000 là DAF, DES, DEQ, DDU, DDP): Nghĩa vụ tối đa của người bán — chịu mọi rủi ro và chi phí đưa hàng đến địa điểm đích quy định.",
    "evaluationCriteria": {
      "legalBasis": "Phân loại 4 nhóm E-F-C-D trong Incoterms 2000/2010/2020",
      "reasoning": "Trình bày chính xác mức độ nghĩa vụ tăng dần của người bán từ nhóm E đến nhóm D.",
      "conclusion": "Làm rõ sự tách biệt giữa điểm chuyển rủi ro và điểm chuyển chi phí ở nhóm C."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_case_essay",
    "tags": [
      "Mục 2.1",
      "Đề 7 — Câu hỏi bổ sung Incoterms — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-202",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms 1990 & Incoterms 2000",
    "title": "Câu 192: Incoterms 1990 và 2000 có bao nhiêu điều kiện và bao nhiêu nhóm?",
    "content": "Incoterms 1990 và 2000 có bao nhiêu điều kiện và bao nhiêu nhóm?",
    "options": [
      "12 điều kiện - 4 nhóm",
      "13 điều kiện - 4 nhóm",
      "14 điều kiện - 3 nhóm",
      "15 điều kiện - 3 nhóm"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "13 điều kiện - 4 nhóm",
    "legalGround": "Incoterms 1990 & Incoterms 2000",
    "explanation": "Incoterms 1990 và Incoterms 2000 đều gồm 13 điều kiện chia thành 4 nhóm (E, F, C, D). Từ Incoterms 2010 rút gọn còn 11 điều kiện chia theo 2 nhóm phương thức vận tải.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Đề 7 — Câu hỏi bổ sung Incoterms — Câu 11"
    ]
  },
  {
    "id": "q-gdtmqt-203",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "cloze",
    "lawReference": "Incoterms 2000 — Nhóm quy tắc vận tải thủy",
    "title": "Câu 193: Điều kiện Incoterms nào chỉ áp dụng cho phương tiện vận tải thủy (Incoterms 2000)?",
    "content": "Điều kiện Incoterms nào chỉ áp dụng cho phương tiện vận tải thủy (Incoterms 2000)?",
    "clozeTemplate": "Trong Incoterms 2000, các điều kiện chỉ áp dụng cho vận tải đường thủy gồm: {{1}}.",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "FAS, FOB, CFR, CIF, DES, DEQ",
        "acceptableAnswers": [
          "FAS, FOB, CFR, CIF, DES, DEQ",
          "FAS, FOB, CFR (C&F/CNF), CIF, DES, DEQ",
          "FAS, FOB, CFR, CIF"
        ]
      }
    ],
    "legalGround": "Incoterms 2000 — Nhóm quy tắc vận tải thủy",
    "explanation": "Incoterms 2000 có 6 điều kiện chỉ áp dụng cho vận tải biển/thủy nội địa: FAS, FOB, CFR (C&F/CNF), CIF, DES và DEQ (đến 2010/2020 còn 4 điều kiện là FAS, FOB, CFR, CIF).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 2.1",
      "Đề 7 — Câu hỏi bổ sung Incoterms — Câu 12"
    ]
  },
  {
    "id": "q-gdtmqt-204",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Nhóm F",
    "title": "Câu 194: Nhóm điều kiện Incoterms nào mà người bán có nhiệm vụ giao hàng cho người chuyên chở do người mua chỉ định?",
    "content": "Nhóm điều kiện Incoterms nào mà người bán có nhiệm vụ giao hàng cho người chuyên chở do người mua chỉ định?",
    "options": [
      "Nhóm C",
      "Nhóm D",
      "Nhóm E",
      "Nhóm F"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Nhóm F",
    "legalGround": "Incoterms® — Nhóm F",
    "explanation": "Nhóm F (FCA, FAS, FOB) là nhóm điều kiện người bán giao hàng cho người chuyên chở do người mua chỉ định tại nước xuất khẩu.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.1",
      "Đề 7 — Câu hỏi bổ sung Incoterms — Câu 13"
    ]
  },
  {
    "id": "q-gdtmqt-205",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "cloze",
    "lawReference": "Incoterms 2000 — Quy tắc DAF",
    "title": "Câu 195: Điều kiện Incoterms nào chỉ áp dụng cho phương tiện đường bộ, đường sắt?",
    "content": "Điều kiện Incoterms nào chỉ áp dụng cho phương tiện đường bộ, đường sắt?",
    "clozeTemplate": "Trong Incoterms 2000, điều kiện thường chỉ áp dụng cho vận tải đường bộ và đường sắt giao tại biên giới là: {{1}}.",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "DAF",
        "acceptableAnswers": [
          "DAF",
          "Delivered At Frontier"
        ]
      }
    ],
    "legalGround": "Incoterms 2000 — Quy tắc DAF",
    "explanation": "DAF (Delivered At Frontier — Giao tại biên giới) trong Incoterms 2000 thường dùng cho vận tải đường bộ và đường sắt qua biên giới đất liền (đã được thay thế bởi DAP từ Incoterms 2010).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 2.1",
      "Đề 7 — Câu hỏi bổ sung Incoterms — Câu 14"
    ]
  },
  {
    "id": "q-gdtmqt-206",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "cloze",
    "lawReference": "Incoterms® — Phân chia nghĩa vụ vận tải",
    "title": "Câu 196: Trách nhiệm thuê phương tiện vận tải thuộc về người mua ở nhóm điều khoản nào?",
    "content": "Trách nhiệm thuê phương tiện vận tải thuộc về người mua ở nhóm điều khoản nào?",
    "clozeTemplate": "Trách nhiệm thuê phương tiện vận tải chặng chính thuộc về người mua ở nhóm điều khoản: {{1}}.",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "Nhóm E, F",
        "acceptableAnswers": [
          "Nhóm E, F",
          "E, F",
          "E và F",
          "Nhóm E và F"
        ]
      }
    ],
    "legalGround": "Incoterms® — Phân chia nghĩa vụ vận tải",
    "explanation": "Trong nhóm E (EXW) và nhóm F (FCA, FAS, FOB), người mua chịu trách nhiệm thuê phương tiện vận tải chặng chính và trả cước phí.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 2.1",
      "Đề 8 — Hỏi đáp nhanh Incoterms"
    ]
  },
  {
    "id": "q-gdtmqt-207",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "cloze",
    "lawReference": "Incoterms® — Phân chia nghĩa vụ vận tải",
    "title": "Câu 197: Trách nhiệm thuê phương tiện vận tải thuộc về người bán ở nhóm điều khoản nào?",
    "content": "Trách nhiệm thuê phương tiện vận tải thuộc về người bán ở nhóm điều khoản nào?",
    "clozeTemplate": "Trách nhiệm thuê phương tiện vận tải chặng chính thuộc về người bán ở nhóm điều khoản: {{1}}.",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "Nhóm C, D",
        "acceptableAnswers": [
          "Nhóm C, D",
          "C, D",
          "C và D",
          "Nhóm C và D"
        ]
      }
    ],
    "legalGround": "Incoterms® — Phân chia nghĩa vụ vận tải",
    "explanation": "Trong nhóm C (CFR, CIF, CPT, CIP) và nhóm D (DAP, DPU, DDP), người bán thuê phương tiện vận tải và trả cước chặng chính.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 2.1",
      "Đề 8 — Hỏi đáp nhanh Incoterms"
    ]
  },
  {
    "id": "q-gdtmqt-208",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "cloze",
    "lawReference": "Incoterms® — Nghĩa vụ bảo hiểm",
    "title": "Câu 198: Trách nhiệm mua bảo hiểm thuộc về người bán ở nhóm điều khoản nào?",
    "content": "Trách nhiệm mua bảo hiểm thuộc về người bán ở nhóm điều khoản nào?",
    "clozeTemplate": "Trách nhiệm/lợi ích mua bảo hiểm thuộc về người bán ở các điều khoản: {{1}}.",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "CIF, CIP (và nhóm D tự bảo vệ rủi ro)",
        "acceptableAnswers": [
          "Nhóm D; CIF, CIP",
          "CIF, CIP",
          "CIF, CIP, nhóm D",
          "Nhóm D, CIF, CIP"
        ]
      }
    ],
    "legalGround": "Incoterms® — Nghĩa vụ bảo hiểm",
    "explanation": "Người bán bắt buộc mua bảo hiểm cho người mua trong CIF và CIP; còn trong nhóm D, Incoterms không bắt buộc nhưng người bán chịu rủi ro trên đường vận chuyển nên thường tự mua bảo hiểm.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 2.1",
      "Đề 8 — Hỏi đáp nhanh Incoterms"
    ]
  },
  {
    "id": "q-gdtmqt-209",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "cloze",
    "lawReference": "Incoterms® — Rủi ro và bảo hiểm của người mua",
    "title": "Câu 199: Trách nhiệm mua bảo hiểm thuộc về người mua ở nhóm điều khoản nào?",
    "content": "Trách nhiệm mua bảo hiểm thuộc về người mua ở nhóm điều khoản nào?",
    "clozeTemplate": "Người mua chịu rủi ro vận tải (nên tự mua bảo hiểm nếu muốn bảo vệ hàng hóa) ở nhóm điều khoản: {{1}}.",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "Nhóm E, F; CFR, CPT",
        "acceptableAnswers": [
          "Nhóm E, F; CFR, CPT",
          "E, F, CFR, CPT",
          "Nhóm E, F và CFR, CPT"
        ]
      }
    ],
    "legalGround": "Incoterms® — Rủi ro và bảo hiểm của người mua",
    "explanation": "Trong nhóm E, F và hai điều kiện CFR, CPT, rủi ro chặng vận tải chính thuộc về người mua và người bán không có nghĩa vụ mua bảo hiểm, nên người mua tự thu xếp bảo hiểm.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 2.1",
      "Đề 8 — Hỏi đáp nhanh Incoterms"
    ]
  },
  {
    "id": "q-gdtmqt-210",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "cloze",
    "lawReference": "Incoterms® 2020 — Quy tắc EXW",
    "title": "Câu 200: Trách nhiệm làm thủ tục hải quan đối với hàng hóa XK thuộc về người mua ở điều khoản nào?",
    "content": "Trách nhiệm làm thủ tục hải quan đối với hàng hóa XK thuộc về người mua ở điều khoản nào?",
    "clozeTemplate": "Trách nhiệm làm thủ tục hải quan đối với hàng hóa xuất khẩu thuộc về người mua ở điều khoản: {{1}}.",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "EXW",
        "acceptableAnswers": [
          "EXW",
          "Ex Works"
        ]
      }
    ],
    "legalGround": "Incoterms® 2020 — Quy tắc EXW",
    "explanation": "EXW là quy tắc duy nhất trong 11 quy tắc Incoterms mà người mua chịu trách nhiệm làm thủ tục thông quan xuất khẩu.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 2.1",
      "Đề 8 — Hỏi đáp nhanh Incoterms"
    ]
  },
  {
    "id": "q-gdtmqt-211",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tổng quan, Phạm vi, Lịch sử & So sánh các phiên bản Incoterms",
    "type": "cloze",
    "lawReference": "Incoterms® 2020 — Quy tắc DDP",
    "title": "Câu 201: Trách nhiệm làm thủ tục hải quan đối với hàng hóa NK thuộc về người bán ở điều khoản nào?",
    "content": "Trách nhiệm làm thủ tục hải quan đối với hàng hóa NK thuộc về người bán ở điều khoản nào?",
    "clozeTemplate": "Trách nhiệm làm thủ tục hải quan đối với hàng hóa nhập khẩu thuộc về người bán ở điều khoản: {{1}}.",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "DDP",
        "acceptableAnswers": [
          "DDP",
          "Delivered Duty Paid"
        ]
      }
    ],
    "legalGround": "Incoterms® 2020 — Quy tắc DDP",
    "explanation": "DDP là quy tắc duy nhất trong 11 quy tắc Incoterms mà người bán chịu trách nhiệm làm thủ tục thông quan nhập khẩu và nộp thuế nhập khẩu.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 2.1",
      "Đề 8 — Hỏi đáp nhanh Incoterms"
    ]
  },
  {
    "id": "q-gdtmqt-212",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "cloze",
    "lawReference": "Incoterms® 2020 — Quy tắc EXW (A2)",
    "title": "Câu 202: Theo (...), người bán phải giao hàng bằng cách đặt hàng hóa dưới sự định đoạt của người mua tại điểm đã thỏa thuận, nếu có, tại địa điểm giao hàng đã nêu, không được chất lên bất kỳ phương tiện nhận hàng nào.",
    "content": "Theo (...), người bán phải giao hàng bằng cách đặt hàng hóa dưới sự định đoạt của người mua tại điểm đã thỏa thuận, nếu có, tại địa điểm giao hàng đã nêu, không được chất lên bất kỳ phương tiện nhận hàng nào.",
    "clozeTemplate": "Theo {{1}}, người bán phải giao hàng bằng cách đặt hàng hóa dưới sự định đoạt của người mua tại điểm đã thỏa thuận, không được chất lên bất kỳ phương tiện nhận hàng nào.",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "EXW",
        "acceptableAnswers": [
          "EXW",
          "Ex Works"
        ]
      }
    ],
    "legalGround": "Incoterms® 2020 — Quy tắc EXW (A2)",
    "explanation": "Theo EXW (Ex Works), người bán giao hàng khi đặt hàng hóa dưới quyền định đoạt của người mua tại cơ sở của mình hoặc địa điểm chỉ định mà không có nghĩa vụ bốc hàng lên phương tiện nhận hàng.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 2.2",
      "Đề 1 (VN) — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-213",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc FCA",
    "title": "Câu 203: (...) có nghĩa là người bán giao hàng cho người vận chuyển hoặc một người khác do người mua chỉ định tại cảng Yokohama, Nhật Bản và người mua chịu mọi rủi ro để đưa hàng đến nơi đến (kho của người mua tại Vũng Tàu, Việt Nam).",
    "content": "(...) có nghĩa là người bán giao hàng cho người vận chuyển hoặc một người khác do người mua chỉ định tại cảng Yokohama, Nhật Bản và người mua chịu mọi rủi ro để đưa hàng đến nơi đến (kho của người mua tại Vũng Tàu, Việt Nam).",
    "options": [
      "DDP CY Yokohama, Japan, Incoterms 2020",
      "FCA Vung Tau, Viet Nam, Incoterms 2020",
      "FOB Vung Tau, Viet Nam, Incoterms 2020",
      "FCA CY Yokohama, Japan, Incoterms 2020"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "FCA CY Yokohama, Japan, Incoterms 2020",
    "legalGround": "Incoterms® 2020 — Quy tắc FCA",
    "explanation": "FCA CY Yokohama, Japan, Incoterms 2020: Người bán giao hàng cho người chuyên chở do người mua chỉ định tại bãi container (CY) Yokohama, Nhật Bản; rủi ro chuyển sang người mua từ đó đến Vũng Tàu.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề 1 (VN) — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-214",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc CIP",
    "title": "Câu 204: \"Cước phí vận chuyển và bảo hiểm trả cho - CIP\" có nghĩa là (...) giao hàng và chuyển rủi ro cho người mua bằng cách giao hàng cho bên vận chuyển do bên bán ký hợp đồng và (...) ký hợp đồng bảo hiểm cho hàng hóa.",
    "content": "\"Cước phí vận chuyển và bảo hiểm trả cho - CIP\" có nghĩa là (...) giao hàng và chuyển rủi ro cho người mua bằng cách giao hàng cho bên vận chuyển do bên bán ký hợp đồng và (...) ký hợp đồng bảo hiểm cho hàng hóa.",
    "options": [
      "người mua - người mua",
      "người mua - người bán",
      "người bán - người mua",
      "người bán - người bán"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "người bán - người bán",
    "legalGround": "Incoterms® 2020 — Quy tắc CIP",
    "explanation": "seller - seller: Theo CIP (Carriage and Insurance Paid To), người bán (seller) giao hàng cho người vận tải do người bán thuê và người bán (seller) cũng là bên ký hợp đồng bảo hiểm cho hàng hóa.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề 1 (VN) — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-215",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc DPU",
    "title": "Câu 205: \".....\" là quy tắc duy nhất của Incoterms® 2020 yêu cầu người bán phải dỡ hàng tại điểm đến.",
    "content": "\".....\" là quy tắc duy nhất của Incoterms® 2020 yêu cầu người bán phải dỡ hàng tại điểm đến.",
    "options": [
      "DAP",
      "DAT",
      "DDP",
      "DPU"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "DPU",
    "legalGround": "Incoterms® 2020 — Quy tắc DPU",
    "explanation": "DPU (Delivered at Place Unloaded) là quy tắc duy nhất của Incoterms® 2020 yêu cầu người bán phải dỡ hàng xuống tại điểm đến quy định.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề 1 (VN) — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-216",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc DDP",
    "title": "Câu 206: Người mua không có nghĩa vụ phải thông quan hàng hóa nhập khẩu theo quy tắc Incoterms® 2020 sau đây:",
    "content": "Người mua không có nghĩa vụ phải thông quan hàng hóa nhập khẩu theo quy tắc Incoterms® 2020 sau đây:",
    "options": [
      "DPU",
      "DDP",
      "DDU",
      "EXW"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "DDP",
    "legalGround": "Incoterms® 2020 — Quy tắc DDP",
    "explanation": "DDP (Delivered Duty Paid) là quy tắc duy nhất mà người bán làm thủ tục thông quan nhập khẩu và nộp thuế NK; người mua không có nghĩa vụ thông quan nhập khẩu.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề 1 (VN) — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-217",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "true_false",
    "lawReference": "Incoterms® 2020 — Hai điểm tới hạn của Nhóm C",
    "title": "Câu 207: Nhóm C của các quy tắc Incoterms 2020 có hai điểm quan trọng vì rủi ro và chi phí được chuyển giao ở nhiều nơi khác nhau, trong đó rủi ro kết thúc tại nơi khởi hành và chi phí kết thúc tại nơi đến.",
    "content": "Nhóm C của các quy tắc Incoterms 2020 có hai điểm quan trọng vì rủi ro và chi phí được chuyển giao ở nhiều nơi khác nhau, trong đó rủi ro kết thúc tại nơi khởi hành và chi phí kết thúc tại nơi đến.",
    "correctBool": true,
    "legalGround": "Incoterms® 2020 — Hai điểm tới hạn của Nhóm C",
    "explanation": "ĐÚNG. Nhóm C (CFR, CIF, CPT, CIP) có 2 điểm tới hạn tách biệt: điểm chuyển rủi ro tại nơi đi/cảng đi và điểm chuyển chi phí tại nơi đến/cảng đến.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.2",
      "Đề 1 (VN) — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-218",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc CFR vs FOB",
    "title": "Câu 208: (...) nghĩa là người bán giao hàng cho người mua trên tàu. Rủi ro mất mát hoặc hư hỏng hàng hóa được chuyển giao khi hàng hóa đã được đưa lên tàu, do đó người bán được coi là đã hoàn thành nghĩa vụ giao hàng cho dù hàng hóa có thực sự đến đích trong tình trạng tốt, đúng số lượng đã nêu hay không. Người bán không có nghĩa vụ mua bảo hiểm cho người mua; do đó, người mua nên tự mua bảo hiểm cho mình.",
    "content": "(...) nghĩa là người bán giao hàng cho người mua trên tàu. Rủi ro mất mát hoặc hư hỏng hàng hóa được chuyển giao khi hàng hóa đã được đưa lên tàu, do đó người bán được coi là đã hoàn thành nghĩa vụ giao hàng cho dù hàng hóa có thực sự đến đích trong tình trạng tốt, đúng số lượng đã nêu hay không. Người bán không có nghĩa vụ mua bảo hiểm cho người mua; do đó, người mua nên tự mua bảo hiểm cho mình.",
    "options": [
      "FOB",
      "CIP",
      "CFR",
      "CIF"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "CFR",
    "legalGround": "Incoterms® 2020 — Quy tắc CFR vs FOB",
    "explanation": "Đáp án A (FOB) và C (CFR) đều chuyển rủi ro trên tàu và không bắt buộc mua bảo hiểm; tuy nhiên cách diễn đạt \"the seller delivers the goods on board the vessel... whether or not the goods actually arrive at their destination in sound condition\" là trích nguyên văn phần Giải thích của quy tắc CFR (và cũng đúng cho FOB — trong Đề 1 VN Câu 9 đáp án chuẩn của UEF là CFR vì nhấn mạnh chặng đến đích!).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề 1 (VN) — Câu 9"
    ]
  },
  {
    "id": "q-gdtmqt-219",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Chuyển giao rủi ro cho người chuyên chở đầu tiên",
    "title": "Câu 209: Việc chuyển giao rủi ro có thể xảy ra khi người bán giao hàng cho người vận chuyển đầu tiên theo quy tắc:",
    "content": "Việc chuyển giao rủi ro có thể xảy ra khi người bán giao hàng cho người vận chuyển đầu tiên theo quy tắc:",
    "options": [
      "FCA, CPT, CIP",
      "EXW, DPU, DDP",
      "FCA, CPT, DAP",
      "FCA, FAS, CPT"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "FCA, CPT, CIP",
    "legalGround": "Incoterms® 2020 — Chuyển giao rủi ro cho người chuyên chở đầu tiên",
    "explanation": "Theo FCA, CPT và CIP, khi có nhiều người chuyên chở kế tiếp, rủi ro được chuyển từ người bán sang người mua khi hàng hóa được giao cho người chuyên chở đầu tiên.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề 1 (VN) — Câu 14"
    ]
  },
  {
    "id": "q-gdtmqt-220",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "true_false",
    "lawReference": "Incoterms® 2020 — Nhóm đường biển (FOB, CFR, CIF)",
    "title": "Câu 210: Rủi ro được chuyển giao khi hàng hóa được xếp lên tàu tại cảng giao hàng theo các điều kiện FOB, CFR và CIP.",
    "content": "Rủi ro được chuyển giao khi hàng hóa được xếp lên tàu tại cảng giao hàng theo các điều kiện FOB, CFR và CIP.",
    "correctBool": false,
    "legalGround": "Incoterms® 2020 — Nhóm đường biển (FOB, CFR, CIF)",
    "explanation": "SAI. FOB và CFR chuyển rủi ro khi hàng xếp lên tàu tại cảng đi, nhưng CIP là điều kiện đa phương thức (chuyển rủi ro khi giao cho người chuyên chở đầu tiên, không phải xếp lên tàu — phải là CIF mới đúng).",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.2",
      "Đề 1 (VN) — Câu 16"
    ]
  },
  {
    "id": "q-gdtmqt-221",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "true_false",
    "lawReference": "Incoterms® 2020 — EXW-loaded vs FCA",
    "title": "Câu 211: Nghĩa vụ của người bán theo hợp đồng 'EXW-loaded ABC Co., Ltd Incoterms 2020' tương đương với nghĩa vụ theo hợp đồng 'FCA ABC Co., Ltd Incoterms 2020'.",
    "content": "Nghĩa vụ của người bán theo hợp đồng 'EXW-loaded ABC Co., Ltd Incoterms 2020' tương đương với nghĩa vụ theo hợp đồng 'FCA ABC Co., Ltd Incoterms 2020'.",
    "correctBool": false,
    "legalGround": "Incoterms® 2020 — EXW-loaded vs FCA",
    "explanation": "SAI. Ngay cả khi thêm \"loaded\" vào EXW, nghĩa vụ thông quan xuất khẩu trong EXW vẫn thuộc về người mua, trong khi ở FCA người bán chịu trách nhiệm thông quan xuất khẩu; ngoài ra rủi ro bốc hàng ở EXW-loaded không rõ ràng như FCA.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.2",
      "Đề 1 (VN) — Câu 18"
    ]
  },
  {
    "id": "q-gdtmqt-222",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "true_false",
    "lawReference": "Incoterms® 2020 — Quy tắc FCA (A2)",
    "title": "Câu 212: Theo quy định của FCA, nếu người mua không thông báo điểm giao hàng cụ thể nào tại địa điểm giao hàng đã nêu, và nếu có nhiều điểm giao hàng khả dụng, người bán có thể chọn điểm giao hàng phù hợp nhất với mục đích của mình.",
    "content": "Theo quy định của FCA, nếu người mua không thông báo điểm giao hàng cụ thể nào tại địa điểm giao hàng đã nêu, và nếu có nhiều điểm giao hàng khả dụng, người bán có thể chọn điểm giao hàng phù hợp nhất với mục đích của mình.",
    "correctBool": true,
    "legalGround": "Incoterms® 2020 — Quy tắc FCA (A2)",
    "explanation": "ĐÚNG. Theo mục A2 quy tắc FCA, nếu người mua không thông báo điểm cụ thể tại địa điểm giao hàng đã nêu và có nhiều điểm khả dụng, người bán có quyền chọn điểm phù hợp nhất với mục đích của mình.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.2",
      "Đề 1 (VN) — Câu 19"
    ]
  },
  {
    "id": "q-gdtmqt-223",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "true_false",
    "lawReference": "Incoterms® 2020 — Vận chuyển bằng phương tiện tự có (Own Transport)",
    "title": "Câu 213: Theo các điều kiện DAP, DPU và DDP, người bán phải ký hợp đồng vận chuyển, việc vận chuyển này có thể được thực hiện bằng phương tiện vận chuyển riêng của người bán thay vì sử dụng một hãng vận tải bên ngoài.",
    "content": "Theo các điều kiện DAP, DPU và DDP, người bán phải ký hợp đồng vận chuyển, việc vận chuyển này có thể được thực hiện bằng phương tiện vận chuyển riêng của người bán thay vì sử dụng một hãng vận tải bên ngoài.",
    "correctBool": true,
    "legalGround": "Incoterms® 2020 — Vận chuyển bằng phương tiện tự có (Own Transport)",
    "explanation": "ĐÚNG. Một điểm mới của Incoterms® 2020 là cho phép người bán trong DAP, DPU, DDP (và người mua trong FCA) tự thu xếp vận tải bằng phương tiện riêng thay vì bắt buộc thuê hãng vận tải bên thứ ba.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.2",
      "Đề 1 (VN) — Câu 21"
    ]
  },
  {
    "id": "q-gdtmqt-224",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc FCA (Giao hàng ngoài cơ sở người bán)",
    "title": "Câu 214: Khi địa điểm được chỉ định là một địa điểm khác, không phải là cơ sở của người bán, hàng hóa được giao: (1) khi đã được chất lên phương tiện vận tải của người bán, (2) hàng hóa đến địa điểm được chỉ định khác, (3) sẵn sàng để dỡ khỏi phương tiện vận tải của người bán đó và (4) đặt dưới quyền định đoạt của người vận tải hoặc một người khác do người mua chỉ định. Điều khoản Incoterms 2020 nào được tham chiếu?",
    "content": "Khi địa điểm được chỉ định là một địa điểm khác, không phải là cơ sở của người bán, hàng hóa được giao: (1) khi đã được chất lên phương tiện vận tải của người bán, (2) hàng hóa đến địa điểm được chỉ định khác, (3) sẵn sàng để dỡ khỏi phương tiện vận tải của người bán đó và (4) đặt dưới quyền định đoạt của người vận tải hoặc một người khác do người mua chỉ định. Điều khoản Incoterms 2020 nào được tham chiếu?",
    "options": [
      "EXW-loaded",
      "FCA",
      "DAP",
      "CPT"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "FCA",
    "legalGround": "Incoterms® 2020 — Quy tắc FCA (Giao hàng ngoài cơ sở người bán)",
    "explanation": "Theo FCA, khi địa điểm giao hàng không phải cơ sở người bán, người bán giao hàng khi hàng đã chất lên phương tiện của người bán, đến địa điểm chỉ định, sẵn sàng để dỡ (chưa dỡ) và đặt dưới quyền định đoạt của người chuyên chở do người mua chỉ định.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề 1 (VN) — Câu 25"
    ]
  },
  {
    "id": "q-gdtmqt-234",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "true_false",
    "lawReference": "Incoterms® 2020 — Chi phí dỡ hàng trong CIP (A9/B9)",
    "title": "Câu 215: Khi sử dụng điều kiện CIP, nếu người bán phát sinh các chi phí theo hợp đồng vận tải liên quan đến việc dỡ hàng tại nơi đến quy định, người bán có quyền thu hồi lại các chi phí này từ người mua.",
    "content": "Khi sử dụng điều kiện CIP, nếu người bán phát sinh các chi phí theo hợp đồng vận tải liên quan đến việc dỡ hàng tại nơi đến quy định, người bán có quyền thu hồi lại các chi phí này từ người mua.",
    "correctBool": false,
    "legalGround": "Incoterms® 2020 — Chi phí dỡ hàng trong CIP (A9/B9)",
    "explanation": "FALSE. Theo CIP, nếu hợp đồng vận tải do người bán ký đã bao gồm chi phí dỡ hàng tại nơi đến thì người bán chịu chi phí đó và KHÔNG có quyền đòi lại từ người mua, trừ khi hai bên có thỏa thuận khác.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.2",
      "Đề 1 — UEF Giữa kỳ (EN) — Câu 18"
    ]
  },
  {
    "id": "q-gdtmqt-235",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "true_false",
    "lawReference": "Incoterms® 2020 (CFR) & Ghi chú Vận đơn",
    "title": "Câu 216: Vận đơn đường biển (B/L) có ghi chú \"đã trả cước\" (\"freight paid\") và \"miễn dỡ\" (\"free out\") sẽ được chấp nhận cho lô hàng giao theo điều kiện CFR.",
    "content": "Vận đơn đường biển (B/L) có ghi chú \"đã trả cước\" (\"freight paid\") và \"miễn dỡ\" (\"free out\") sẽ được chấp nhận cho lô hàng giao theo điều kiện CFR.",
    "correctBool": true,
    "legalGround": "Incoterms® 2020 (CFR) & Ghi chú Vận đơn",
    "explanation": "TRUE. Trong CFR, người bán trả cước vận tải biển (\"freight paid/prepaid\") nhưng không bắt buộc chịu chi phí dỡ hàng tại cảng đến (\"free out\" — hãng tàu miễn dỡ, người mua tự dỡ). Do đó B/L này được chấp nhận.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.2",
      "Đề 1 — UEF Giữa kỳ (EN) — Câu 19"
    ]
  },
  {
    "id": "q-gdtmqt-236",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "cloze",
    "lawReference": "Incoterms® 2020 — Quy tắc FOB",
    "title": "Câu 217: (...) có nghĩa là \"giao hàng lên tàu\" tại cảng bốc hàng, trong đó người bán không có nghĩa vụ cung cấp chứng từ bảo hiểm.",
    "content": "(...) có nghĩa là \"giao hàng lên tàu\" tại cảng bốc hàng, trong đó người bán không có nghĩa vụ cung cấp chứng từ bảo hiểm.",
    "clozeTemplate": "{{1}} có nghĩa là \"giao hàng lên tàu\" tại cảng bốc hàng, trong đó người bán không có nghĩa vụ cung cấp chứng từ bảo hiểm.",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "FOB",
        "acceptableAnswers": [
          "FOB",
          "Free On Board",
          "Giao lên tàu"
        ]
      }
    ],
    "legalGround": "Incoterms® 2020 — Quy tắc FOB",
    "explanation": "FOB (Free On Board) nghĩa là giao hàng lên tàu tại cảng xếp hàng chỉ định; người bán không có nghĩa vụ thuê tàu hay cung cấp chứng từ bảo hiểm.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 2.2",
      "Đề 1 — UEF Giữa kỳ (EN) — Câu 20"
    ]
  },
  {
    "id": "q-gdtmqt-248",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Phạm vi chủ thể",
    "title": "Câu 218: Các quy tắc Incoterms® điều chỉnh một số trách nhiệm giữa:",
    "content": "Các quy tắc Incoterms® điều chỉnh một số trách nhiệm giữa:",
    "options": [
      "người bán và người mua & người vận chuyển",
      "người vận chuyển & người nhận hàng",
      "người bán và người mua",
      "người vận chuyển & người bán/người mua"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "người bán và người mua",
    "legalGround": "Incoterms® 2020 — Phạm vi chủ thể",
    "explanation": "Incoterms® chỉ điều chỉnh một số trách nhiệm giữa người bán và người mua trong hợp đồng mua bán hàng hóa.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề 2 (VN) — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-249",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — FOB, CFR, CIF",
    "title": "Câu 219: Việc chuyển giao rủi ro xảy ra khi hàng hóa được đặt lên tàu tại cảng bốc hàng với:",
    "content": "Việc chuyển giao rủi ro xảy ra khi hàng hóa được đặt lên tàu tại cảng bốc hàng với:",
    "options": [
      "FOB, CIP, CIF",
      "FOB, CFR, CIF",
      "FOB, CPT, CIF",
      "Tất cả đều đúng"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "FOB, CFR, CIF",
    "legalGround": "Incoterms® 2020 — FOB, CFR, CIF",
    "explanation": "FOB, CFR và CIF chuyển giao rủi ro khi hàng hóa được đặt an toàn lên tàu tại cảng bốc hàng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề 2 (VN) — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-250",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Quy tắc CIF (Tình huống Vinamilk)",
    "title": "Câu 220: Dưới đây là điều khoản giao hàng được quy định trong hợp đồng mua bán sữa bột được ký kết giữa Vinamilk Việt Nam và một người mua Iran. Hãy quyết định câu nào sau đây là ĐÚNG?\n\nĐIỀU 3 - GIAO HÀNG: CIF Umm Qasr, Iraq / Showaikh, Kuwait / Mersin, Thổ Nhĩ Kỳ / Aqaba, Jordan / Jebel Ali, UAE hoặc cảng biển khác ở Trung Đông, áp dụng Incoterms 2010, quá cảnh đến Iraq do Người mua chịu rủi ro và chi phí.",
    "content": "Dưới đây là điều khoản giao hàng được quy định trong hợp đồng mua bán sữa bột được ký kết giữa Vinamilk Việt Nam và một người mua Iran. Hãy quyết định câu nào sau đây là ĐÚNG?\n\nĐIỀU 3 - GIAO HÀNG: CIF Umm Qasr, Iraq / Showaikh, Kuwait / Mersin, Thổ Nhĩ Kỳ / Aqaba, Jordan / Jebel Ali, UAE hoặc cảng biển khác ở Trung Đông, áp dụng Incoterms 2010, quá cảnh đến Iraq do Người mua chịu rủi ro và chi phí.",
    "options": [
      "Vinamilk chịu mọi rủi ro và chi phí cho đến khi hàng hóa được giao tại cảng biển ở Trung Đông",
      "Cảng bốc hàng là bất kỳ cảng nào ở Trung Đông",
      "Người mua chịu mọi rủi ro và chi phí cho đến khi hàng hóa được giao tại cảng biển ở Iraq",
      "Không có đáp án nào ở trên"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Không có đáp án nào ở trên",
    "legalGround": "Incoterms® 2010 — Quy tắc CIF (Tình huống Vinamilk)",
    "explanation": "Không có đáp án nào ở trên. Trong CIF, rủi ro chuyển tại cảng xếp ở Việt Nam (không phải Trung Đông hay Iraq), còn các cảng Trung Đông liệt kê sau CIF là cảng đến (không phải cảng bốc hàng).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề 2 (VN) — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-251",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — FCA, CPT, CIP",
    "title": "Câu 221: Việc chuyển giao rủi ro có thể xảy ra khi người bán giao hàng cho người vận chuyển đầu tiên theo:",
    "content": "Việc chuyển giao rủi ro có thể xảy ra khi người bán giao hàng cho người vận chuyển đầu tiên theo:",
    "options": [
      "EXW",
      "FCA",
      "EXW, FCA, CPT, CIP",
      "FCA, CPT, CIP"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "FCA, CPT, CIP",
    "legalGround": "Incoterms® 2020 — FCA, CPT, CIP",
    "explanation": "Việc chuyển giao rủi ro xảy ra khi người bán giao hàng cho người vận chuyển đầu tiên theo 3 quy tắc: FCA, CPT, CIP.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề 2 (VN) — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-252",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "cloze",
    "lawReference": "Incoterms® 2020 — DAT đổi thành DPU",
    "title": "Câu 222: Theo Incoterms® 2020, quy tắc ba chữ cái nào thay thế cho DAT (Incoterms® 2010)?",
    "content": "Theo Incoterms® 2020, quy tắc ba chữ cái nào thay thế cho DAT (Incoterms® 2010)?",
    "clozeTemplate": "Trong Incoterms® 2020, quy tắc ba chữ cái thay thế cho DAT (Incoterms® 2010) là {{1}}.",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "DPU",
        "acceptableAnswers": [
          "DPU",
          "Delivered at Place Unloaded"
        ]
      }
    ],
    "legalGround": "Incoterms® 2020 — DAT đổi thành DPU",
    "explanation": "DAT (Incoterms 2010) được đổi thành DPU (Delivered at Place Unloaded) trong Incoterms 2020.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 2.2",
      "Đề 2 (VN) — Câu 11"
    ]
  },
  {
    "id": "q-gdtmqt-253",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc DAP",
    "title": "Câu 223: Người bán trả cước phí vận chuyển và chịu mọi rủi ro cho đến khi hàng hóa được giao đến tay người mua để người mua có thể dỡ hàng và làm thủ tục nhập khẩu. Điều khoản nào trong Incoterms 2020 đáp ứng được các trách nhiệm này?",
    "content": "Người bán trả cước phí vận chuyển và chịu mọi rủi ro cho đến khi hàng hóa được giao đến tay người mua để người mua có thể dỡ hàng và làm thủ tục nhập khẩu. Điều khoản nào trong Incoterms 2020 đáp ứng được các trách nhiệm này?",
    "options": [
      "DAT",
      "DPU",
      "DDP",
      "DAP"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "DAP",
    "legalGround": "Incoterms® 2020 — Quy tắc DAP",
    "explanation": "DAP: Người bán chịu rủi ro và chi phí vận tải đến khi hàng sẵn sàng trên PTVT tại nơi đến để người mua tự dỡ hàng và làm thủ tục thông quan nhập khẩu.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề 2 (VN) — Câu 12"
    ]
  },
  {
    "id": "q-gdtmqt-254",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Nghĩa vụ bảo hiểm trong CIP",
    "title": "Câu 224: Câu nào sau đây là đúng về nghĩa vụ bảo hiểm của người bán theo CIP ICT 2020?",
    "content": "Câu nào sau đây là đúng về nghĩa vụ bảo hiểm của người bán theo CIP ICT 2020?",
    "options": [
      "Bảo hiểm sẽ bao gồm tối thiểu là giá quy định trong hợp đồng cộng thêm 10%",
      "Người bán phải cung cấp cho người mua, với rủi ro và chi phí của riêng họ, thông tin mà người mua cần để mua bất kỳ bảo hiểm bổ sung nào",
      "Người bán phải mua bảo hiểm tuân thủ Điều khoản Hàng hóa của Viện (C)",
      "Tất cả các câu trên"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Bảo hiểm sẽ bao gồm tối thiểu là giá quy định trong hợp đồng cộng thêm 10%",
    "legalGround": "Incoterms® 2020 — Nghĩa vụ bảo hiểm trong CIP",
    "explanation": "Đáp án A đúng: Bảo hiểm tối thiểu bằng 110% giá hợp đồng. (B sai vì rủi ro và chi phí cung cấp thông tin BH bổ sung thuộc về người mua; C sai vì CIP 2020 đòi hỏi Điều kiện A thay vì Điều kiện C).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề 2 (VN) — Câu 14"
    ]
  },
  {
    "id": "q-gdtmqt-255",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc FCA",
    "title": "Câu 225: Khi nào người bán hoàn thành nghĩa vụ giao hàng của mình theo FCA ICT 2020?",
    "content": "Khi nào người bán hoàn thành nghĩa vụ giao hàng của mình theo FCA ICT 2020?",
    "options": [
      "Hàng hóa đã sẵn sàng để bốc lên phương tiện vận tải do người mua sắp xếp",
      "Hàng hóa được dỡ khỏi phương tiện vận tải của người bán và được người vận tải hoặc người khác do người mua chỉ định định đoạt",
      "A và B đúng",
      "A và B sai"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "A và B sai",
    "legalGround": "Incoterms® 2020 — Quy tắc FCA",
    "explanation": "A và B sai. Tại cơ sở người bán, người bán phải bốc hàng lên PTVT người mua (không phải mới sẵn sàng bốc); tại địa điểm khác, người bán không phải dỡ hàng khỏi PTVT của mình.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề 2 (VN) — Câu 15"
    ]
  },
  {
    "id": "q-gdtmqt-256",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc DPU",
    "title": "Câu 226: Câu nào sau đây là ĐÚNG?",
    "content": "Câu nào sau đây là ĐÚNG?",
    "options": [
      "Theo hợp đồng CIP, nếu người bán chịu chi phí dỡ hàng theo hợp đồng vận tải tại địa điểm đến được chỉ định, người bán có quyền đòi lại chi phí đó từ người mua.",
      "DPU là quy tắc ICT duy nhất yêu cầu người bán phải dỡ hàng tại điểm đến.",
      "Nếu các bên ký kết, theo điều kiện DDP, muốn người mua chịu mọi rủi ro và chi phí thông quan nhập khẩu, thì nên sử dụng DPU.",
      "Không có câu nào đúng."
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "DPU là quy tắc ICT duy nhất yêu cầu người bán phải dỡ hàng tại điểm đến.",
    "legalGround": "Incoterms® 2020 — Quy tắc DPU",
    "explanation": "Đáp án B đúng: DPU là quy tắc Incoterms duy nhất yêu cầu người bán phải dỡ hàng tại điểm đến. (A sai vì người bán CIP không được đòi lại phí dỡ đã nằm trong HĐ vận tải; C sai vì nếu bỏ thông quan NK ở DDP thì dùng DAP, không phải DPU).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề 2 (VN) — Câu 16"
    ]
  },
  {
    "id": "q-gdtmqt-257",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "true_false",
    "lawReference": "Incoterms® 2020 — CIP Insurance Obligation",
    "title": "Câu 227: Theo điều kiện CIP, người bán có nghĩa vụ mua bảo hiểm cho hàng hóa trong quá trình vận chuyển.",
    "content": "Theo điều kiện CIP, người bán có nghĩa vụ mua bảo hiểm cho hàng hóa trong quá trình vận chuyển.",
    "correctBool": true,
    "legalGround": "Incoterms® 2020 — CIP Insurance Obligation",
    "explanation": "Đúng. Theo điều kiện CIP (Cước phí và bảo hiểm trả tới), người bán có nghĩa vụ mua bảo hiểm cho hàng hóa vì lợi ích của người mua trong suốt quá trình vận chuyển (từ Incoterms® 2020 là mức bảo hiểm tối đa — Điều kiện A / ICC A).",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.2",
      "Đề Cái Note — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-258",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — CFR Ocean Carrier",
    "title": "Câu 228: Trong điều kiện ….., người bán phải thuê người chuyên chở đường biển:",
    "content": "Trong điều kiện ….., người bán phải thuê người chuyên chở đường biển:",
    "options": [
      "FOB",
      "CPT",
      "CFR",
      "DDP"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "CFR",
    "legalGround": "Incoterms® 2020 — CFR Ocean Carrier",
    "explanation": "Theo CFR (Tiền hàng và cước phí), là quy tắc chuyên dùng cho vận tải đường biển và đường thủy nội địa, người bán phải ký hợp đồng vận tải với người chuyên chở đường biển để đưa hàng tới cảng đến quy định.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề Cái Note — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-259",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "true_false",
    "lawReference": "Incoterms® 2020 — Quy tắc CIF (Chuyển giao rủi ro)",
    "title": "Câu 229: CIF Southampton Incoterms 2020 — Hàng hóa được xếp lên tàu hỏa để chở đến cảng sông, sau đó đi sà lan tới một cảng biển ở Hà Lan. Điểm chuyển giao rủi ro diễn ra tại cảng sông.",
    "content": "CIF Southampton Incoterms 2020 — Hàng hóa được xếp lên tàu hỏa để chở đến cảng sông, sau đó đi sà lan tới một cảng biển ở Hà Lan. Điểm chuyển giao rủi ro diễn ra tại cảng sông.",
    "correctBool": false,
    "legalGround": "Incoterms® 2020 — Quy tắc CIF (Chuyển giao rủi ro)",
    "explanation": "Sai. Trong điều kiện CIF (khác với CIP/CPT), rủi ro chỉ chuyển giao cho người mua khi hàng hóa được xếp lên con tàu biển tại cảng bốc hàng ở Hà Lan, KHÔNG phải tại cảng sông. (Lưu ý: ngay cả với CIP/CPT thì người chuyên chở đầu tiên cũng là tàu hỏa chứ không phải cảng sông).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.2",
      "Đề Cái Note — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-260",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Giao hàng cho người chuyên chở",
    "title": "Câu 230: Trong quy tắc Incoterms nào sau đây, người bán giao hàng cho người mua bằng cách bàn giao hàng hóa cho người chuyên chở?",
    "content": "Trong quy tắc Incoterms nào sau đây, người bán giao hàng cho người mua bằng cách bàn giao hàng hóa cho người chuyên chở?",
    "options": [
      "CIP",
      "DDP",
      "FOB",
      "EXW"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "CIP",
    "legalGround": "Incoterms® 2020 — Giao hàng cho người chuyên chở",
    "explanation": "CIP: Người bán hoàn thành nghĩa vụ giao hàng bằng cách bàn giao hàng hóa cho người chuyên chở do mình thuê tại nơi đi.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề Cái Note — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-261",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "true_false",
    "lawReference": "Incoterms® 2020 — Đổi tên DAT thành DPU",
    "title": "Câu 231: DAT nay được đổi tên thành DPU, nhằm nhấn mạnh rằng nơi đến có thể là bất kỳ địa điểm nào chứ không chỉ giới hạn ở \"bến bãi/nhà ga\" (terminal).",
    "content": "DAT nay được đổi tên thành DPU, nhằm nhấn mạnh rằng nơi đến có thể là bất kỳ địa điểm nào chứ không chỉ giới hạn ở \"bến bãi/nhà ga\" (terminal).",
    "correctBool": true,
    "legalGround": "Incoterms® 2020 — Đổi tên DAT thành DPU",
    "explanation": "Đúng. DPU (Giao tại địa điểm đã dỡ xuống) nhấn mạnh rằng nơi đến dỡ hàng có thể là bất kỳ địa điểm nào (kho, nhà máy, công trường...), không chỉ bó hẹp ở bến bãi hay nhà ga.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.2",
      "Đề Cái Note — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-262",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc EXW (Thủ tục & Giấy phép xuất khẩu)",
    "title": "Câu 232: NB Canada & NM VN: EXW Seller’s Factory, Toronto Incoterms 2020. Hàng hóa chịu sự kiểm soát xuất khẩu. Theo Incoterms, ai chịu trách nhiệm nộp tờ khai xuất khẩu B13 cho Chính phủ Canada và ai chịu trách nhiệm xin giấy phép xuất khẩu?",
    "content": "NB Canada & NM VN: EXW Seller’s Factory, Toronto Incoterms 2020. Hàng hóa chịu sự kiểm soát xuất khẩu. Theo Incoterms, ai chịu trách nhiệm nộp tờ khai xuất khẩu B13 cho Chính phủ Canada và ai chịu trách nhiệm xin giấy phép xuất khẩu?",
    "options": [
      "Người bán chịu trách nhiệm cho cả hai",
      "Người bán chịu trách nhiệm cho B13; người mua chịu trách nhiệm về giấy phép xuất khẩu",
      "Người mua chịu trách nhiệm cho B13; người bán chịu trách nhiệm về giấy phép xuất khẩu",
      "Người mua chịu trách nhiệm về cả hai"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Người mua chịu trách nhiệm về cả hai",
    "legalGround": "Incoterms® 2020 — Quy tắc EXW (Thủ tục & Giấy phép xuất khẩu)",
    "explanation": "Theo EXW, người mua chịu toàn bộ rủi ro và chi phí làm thủ tục thông quan xuất khẩu, bao gồm cả nộp tờ khai xuất khẩu B13 và xin giấy phép xuất khẩu tại nước xuất khẩu (người bán chỉ hỗ trợ khi người mua yêu cầu với chi phí và rủi ro của người mua).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề Cái Note — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-263",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc DPU",
    "title": "Câu 233: Chọn nhận định ĐÚNG:",
    "content": "Chọn nhận định ĐÚNG:",
    "options": [
      "Trong các quy tắc nhóm F, Incoterms 2020, người bán phải trả cước vận tải chặng chính",
      "Bán hàng theo điều kiện DPU Incoterms 2020, người bán chịu chi phí và rủi ro trong việc dỡ hàng tại nơi đến",
      "Điều kiện DPU Incoterms 2020 thay thế cho điều kiện DDU Incoterms 2010",
      "B và C đều đúng"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Bán hàng theo điều kiện DPU Incoterms 2020, người bán chịu chi phí và rủi ro trong việc dỡ hàng tại nơi đến",
    "legalGround": "Incoterms® 2020 — Quy tắc DPU",
    "explanation": "Đáp án B đúng: Bán hàng theo DPU Incoterms 2020, người bán chịu chi phí và rủi ro dỡ hàng tại nơi đến. (A sai vì nhóm F người mua trả cước chính; C sai vì DPU thay cho DAT chứ không phải DDU).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề Cái Note — Câu 9"
    ]
  },
  {
    "id": "q-gdtmqt-264",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Lịch sử Incoterms (ICC)",
    "title": "Câu 234: Phòng Thương mại quốc tế (ICC) đã xây dựng các điều kiện thương mại quốc tế Incoterms lần đầu tiên vào năm:",
    "content": "Phòng Thương mại quốc tế (ICC) đã xây dựng các điều kiện thương mại quốc tế Incoterms lần đầu tiên vào năm:",
    "options": [
      "1930",
      "1936",
      "1940"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "1936",
    "legalGround": "Lịch sử Incoterms (ICC)",
    "explanation": "Phòng Thương mại Quốc tế (ICC) ban hành phiên bản Incoterms đầu tiên vào năm 1936.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Lý thuyết & Hỏi đáp Incoterms — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-265",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Lý do áp dụng rộng rãi",
    "title": "Câu 235: Incoterms được thương nhân của nhiều nước thừa nhận và áp dụng vì:",
    "content": "Incoterms được thương nhân của nhiều nước thừa nhận và áp dụng vì:",
    "options": [
      "Incoterms mang tính ràng buộc pháp lý",
      "Incoterms phản ánh các tập quán thương mại phổ biến trong buôn bán quốc tế",
      "Incoterms mang tính đặc thù của thương mại"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Incoterms phản ánh các tập quán thương mại phổ biến trong buôn bán quốc tế",
    "legalGround": "Incoterms® — Lý do áp dụng rộng rãi",
    "explanation": "Incoterms không mang tính bắt buộc pháp lý mặc nhiên, nhưng được thừa nhận rộng rãi vì nó hệ thống hóa và phản ánh chính xác các tập quán thương mại phổ biến trong buôn bán quốc tế.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Lý thuyết & Hỏi đáp Incoterms — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-266",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Cơ sở xác định giá cả ngoại thương",
    "title": "Câu 236: Tại sao Incoterms lại là cơ sở quan trọng để xác định giá cả hàng hóa ngoại thương?",
    "content": "Tại sao Incoterms lại là cơ sở quan trọng để xác định giá cả hàng hóa ngoại thương?",
    "options": [
      "Vì Incoterms đưa ra mức giá của hàng hóa",
      "Vì Incoterms ràng buộc trách nhiệm của các bên về giá hàng hóa",
      "Vì Incoterms quy định trách nhiệm của các bên về giao nhận, vận tải, bảo hiểm, thủ tục hải quan và thuế"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Vì Incoterms quy định trách nhiệm của các bên về giao nhận, vận tải, bảo hiểm, thủ tục hải quan và thuế",
    "legalGround": "Incoterms® — Cơ sở xác định giá cả ngoại thương",
    "explanation": "Incoterms phân định rõ trách nhiệm chịu các khoản chi phí giao nhận, vận tải, bảo hiểm, thủ tục hải quan và thuế giữa người bán và người mua, từ đó hình thành nên cơ cấu giá bán.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Lý thuyết & Hỏi đáp Incoterms — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-267",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Số lượng quy tắc",
    "title": "Câu 237: Incoterms 2010 có bao nhiêu điều khoản:",
    "content": "Incoterms 2010 có bao nhiêu điều khoản:",
    "options": [
      "9 điều",
      "11 điều",
      "13 điều"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "11 điều",
    "legalGround": "Incoterms® 2010 — Số lượng quy tắc",
    "explanation": "Incoterms 2010 (và Incoterms 2020) có 11 điều kiện/quy tắc thương mại.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Lý thuyết & Hỏi đáp Incoterms — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-268",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Quy tắc EXW",
    "title": "Câu 238: Với điều kiện EXW — Giao hàng tại xưởng:",
    "content": "Với điều kiện EXW — Giao hàng tại xưởng:",
    "options": [
      "Người bán giao hàng tại cơ sở của người bán",
      "Người bán giao hàng lên phương tiện vận tải",
      "Người bán giao hàng lên tàu"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Người bán giao hàng tại cơ sở của người bán",
    "legalGround": "Incoterms® — Quy tắc EXW",
    "explanation": "Với EXW, người bán giao hàng tại cơ sở của người bán (hoặc địa điểm chỉ định), chưa bốc lên phương tiện vận tải của người mua.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Lý thuyết & Hỏi đáp Incoterms — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-269",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Quy tắc FCA",
    "title": "Câu 239: Với điều kiện FCA — Giao hàng cho người vận tải:",
    "content": "Với điều kiện FCA — Giao hàng cho người vận tải:",
    "options": [
      "Người bán hết trách nhiệm khi giao hàng lên tàu",
      "Người bán hết trách nhiệm khi giao hàng cho người vận tải",
      "Người bán hết trách nhiệm khi giao hàng cho người mua"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Người bán hết trách nhiệm khi giao hàng cho người vận tải",
    "legalGround": "Incoterms® — Quy tắc FCA",
    "explanation": "Với FCA (Free Carrier), người bán hết trách nhiệm và chuyển rủi ro khi giao hàng cho người chuyên chở do người mua chỉ định.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Lý thuyết & Hỏi đáp Incoterms — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-270",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Quy tắc FAS",
    "title": "Câu 240: Với điều kiện FAS — Giao hàng dọc mạn tàu:",
    "content": "Với điều kiện FAS — Giao hàng dọc mạn tàu:",
    "options": [
      "Người bán hết trách nhiệm khi giao hàng cho người vận tải",
      "Người bán hết trách nhiệm khi hàng đã được giao dọc mạn tàu tại cảng đi",
      "Người bán hết trách nhiệm khi hàng đã được giao tại cảng xếp hàng"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Người bán hết trách nhiệm khi hàng đã được giao dọc mạn tàu tại cảng đi",
    "legalGround": "Incoterms® — Quy tắc FAS",
    "explanation": "Với FAS (Free Alongside Ship), người bán hết trách nhiệm khi đặt hàng dọc mạn tàu do người mua chỉ định tại cảng đi.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Lý thuyết & Hỏi đáp Incoterms — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-271",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Quy tắc FOB",
    "title": "Câu 241: Với điều kiện FOB — Giao hàng lên tàu:",
    "content": "Với điều kiện FOB — Giao hàng lên tàu:",
    "options": [
      "Người bán hết trách nhiệm khi giao hàng cho người vận tải",
      "Người bán hết trách nhiệm khi hàng đã được giao lên tàu",
      "Người bán hết trách nhiệm khi hàng đã được dỡ tại cảng đến"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Người bán hết trách nhiệm khi hàng đã được giao lên tàu",
    "legalGround": "Incoterms® — Quy tắc FOB",
    "explanation": "Với FOB (Free On Board), người bán hết trách nhiệm khi hàng đã được xếp an toàn lên tàu tại cảng bốc hàng quy định.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Lý thuyết & Hỏi đáp Incoterms — Câu 9"
    ]
  },
  {
    "id": "q-gdtmqt-272",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Phương thức vận tải của FOB",
    "title": "Câu 242: Điều kiện FOB áp dụng cho loại hình vận tải:",
    "content": "Điều kiện FOB áp dụng cho loại hình vận tải:",
    "options": [
      "Vận tải đường bộ",
      "Vận tải đường thủy",
      "Vận tải đường hàng không"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Vận tải đường thủy",
    "legalGround": "Incoterms® — Phương thức vận tải của FOB",
    "explanation": "FOB chỉ áp dụng cho vận tải đường biển và đường thủy nội địa (vận tải đường thủy).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Lý thuyết & Hỏi đáp Incoterms — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-273",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Thứ tự tăng dần nghĩa vụ người bán",
    "title": "Câu 243: Sắp xếp theo thứ tự tăng dần nghĩa vụ của người bán theo các điều kiện cơ sở giao hàng trong Incoterms 2020:",
    "content": "Sắp xếp theo thứ tự tăng dần nghĩa vụ của người bán theo các điều kiện cơ sở giao hàng trong Incoterms 2020:",
    "options": [
      "FAS, FCA, FOB, CIF",
      "FOB, CFR, CIF, FAS",
      "FAS, FOB, CFR, CIF",
      "FOB, CFR, DPU, DAP"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "FAS, FOB, CFR, CIF",
    "legalGround": "Incoterms® 2020 — Thứ tự tăng dần nghĩa vụ người bán",
    "explanation": "Thứ tự tăng dần nghĩa vụ người bán: FAS (dọc mạn tàu) < FOB (lên tàu) < CFR (lên tàu + trả cước) < CIF (lên tàu + trả cước + mua bảo hiểm).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-274",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Quản trị rủi ro lựa chọn Incoterms®",
    "title": "Câu 244: Trong trường hợp bán hàng cho nhà nhập khẩu ở quốc gia nhiều rủi ro chính trị như chiến tranh, bạo động, người bán không nên lựa chọn điều kiện nào sau đây:",
    "content": "Trong trường hợp bán hàng cho nhà nhập khẩu ở quốc gia nhiều rủi ro chính trị như chiến tranh, bạo động, người bán không nên lựa chọn điều kiện nào sau đây:",
    "options": [
      "Nhóm E và nhóm F",
      "Nhóm D",
      "Nhóm C",
      "Nhóm F, C và D"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Nhóm D",
    "legalGround": "Quản trị rủi ro lựa chọn Incoterms®",
    "explanation": "Khi bán hàng sang quốc gia nhiều rủi ro chính trị (chiến tranh, bạo động), người bán KHÔNG nên chọn Nhóm D vì người bán phải chịu rủi ro trên suốt chặng đường vận chuyển cho đến tận nơi đến ở nước nhập khẩu.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-275",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Cơ cấu giá FOB trong Ngoại thương",
    "title": "Câu 245: Cách tính giá FOB nào dưới đây là chính xác?",
    "content": "Cách tính giá FOB nào dưới đây là chính xác?",
    "options": [
      "EXW + vận chuyển nội địa đến cảng giao hàng + bốc hàng",
      "FAS + vận chuyển quốc tế",
      "EXW + thủ tục hải quan + vận chuyển nội địa đến cảng giao hàng + bốc hàng",
      "EXW + vận chuyển nội địa đến cảng giao hàng"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "EXW + thủ tục hải quan + vận chuyển nội địa đến cảng giao hàng + bốc hàng",
    "legalGround": "Cơ cấu giá FOB trong Ngoại thương",
    "explanation": "Giá FOB = Giá EXW + Chi phí vận chuyển nội địa ra cảng + Chi phí làm thủ tục hải quan xuất khẩu (và thuế XK nếu có) + Chi phí bốc hàng lên tàu tại cảng đi.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-276",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Điểm chuyển giao rủi ro",
    "title": "Câu 246: Những điều kiện nào sau đây khác nhau về điểm chuyển giao rủi ro:",
    "content": "Những điều kiện nào sau đây khác nhau về điểm chuyển giao rủi ro:",
    "options": [
      "FCA, CIP, CPT",
      "FOB, CFR, CIF",
      "DAP, DDP, DPU",
      "CFR, CIF, DAP"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "CFR, CIF, DAP",
    "legalGround": "Incoterms® 2020 — Điểm chuyển giao rủi ro",
    "explanation": "CFR và CIF chuyển rủi ro khi hàng lên tàu tại cảng đi, còn DAP chuyển rủi ro khi hàng đến điểm đích ở nước nhập khẩu -> khác nhau về điểm chuyển giao rủi ro. (A cùng giao người chuyên chở; B cùng trên tàu cảng đi; C cùng tại nơi đến).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 9"
    ]
  },
  {
    "id": "q-gdtmqt-277",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Thứ tự giảm dần chi phí người mua",
    "title": "Câu 247: Sắp xếp theo thứ tự giảm dần chi phí của người mua trong các điều kiện giao hàng theo Incoterms 2020:",
    "content": "Sắp xếp theo thứ tự giảm dần chi phí của người mua trong các điều kiện giao hàng theo Incoterms 2020:",
    "options": [
      "CIF, CFR, FOB",
      "DDP, DPU, CIP",
      "FOB, CFR, CPT",
      "CFR, DAP, DDP"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "CFR, DAP, DDP",
    "legalGround": "Incoterms® 2020 — Thứ tự giảm dần chi phí người mua",
    "explanation": "Chi phí người mua chịu GIẢM DẦN tương ứng với chi phí người bán chịu TĂNG DẦN: CFR (người mua tự lo BH, dỡ hàng, thuế NK) > DAP (người mua chỉ lo dỡ hàng, thuế NK) > DDP (người mua gần như chỉ lo dỡ hàng).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 11"
    ]
  },
  {
    "id": "q-gdtmqt-278",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quyền vận tải",
    "title": "Câu 248: Người mua giành quyền vận tải trong các điều kiện:",
    "content": "Người mua giành quyền vận tải trong các điều kiện:",
    "options": [
      "Nhóm E và nhóm F",
      "Nhóm F và nhóm C",
      "Nhóm C và nhóm D",
      "Nhóm F"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Nhóm E và nhóm F",
    "legalGround": "Incoterms® 2020 — Quyền vận tải",
    "explanation": "Người mua giành quyền thuê phương tiện vận tải chặng chính trong Nhóm E (EXW) và Nhóm F (FCA, FAS, FOB).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 15"
    ]
  },
  {
    "id": "q-gdtmqt-279",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Phân bổ chi phí trong CIP",
    "title": "Câu 249: Trong điều kiện CIP, người bán không trả chi phí nào sau đây:",
    "content": "Trong điều kiện CIP, người bán không trả chi phí nào sau đây:",
    "options": [
      "Dỡ hàng nếu chi phí dỡ hàng không thuộc hợp đồng vận tải",
      "Dỡ hàng nếu chi phí dỡ hàng thuộc hợp đồng vận tải",
      "Làm thủ tục hải quan xuất khẩu",
      "Mua bảo hiểm"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Dỡ hàng nếu chi phí dỡ hàng không thuộc hợp đồng vận tải",
    "legalGround": "Incoterms® 2020 — Phân bổ chi phí trong CIP",
    "explanation": "Trong CIP, người bán trả chi phí thông quan XK, cước chính, bảo hiểm và cả phí dỡ hàng NẾU phí dỡ hàng nằm trong hợp đồng vận tải; người bán KHÔNG phải trả phí dỡ hàng nếu nó không thuộc hợp đồng vận tải.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 20"
    ]
  },
  {
    "id": "q-gdtmqt-280",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Địa điểm ghi sau CIP",
    "title": "Câu 250: Trong điều kiện CIP Taichung Port, Taiwan, Incoterms 2020, cảng Taichung là nơi:",
    "content": "Trong điều kiện CIP Taichung Port, Taiwan, Incoterms 2020, cảng Taichung là nơi:",
    "options": [
      "Người bán chuyển giao rủi ro cho người mua",
      "Người bán trả cước phí vận chuyển và bảo hiểm đến đó",
      "Người bán giao hàng",
      "Tất cả đều đúng"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Người bán trả cước phí vận chuyển và bảo hiểm đến đó",
    "legalGround": "Incoterms® 2020 — Địa điểm ghi sau CIP",
    "explanation": "Địa điểm ghi sau CIP (Taichung Port, Taiwan) là nơi đến quy định mà người bán trả cước phí vận chuyển và bảo hiểm tới đó (còn nơi giao hàng và chuyển rủi ro là nơi đi khi giao cho người chuyên chở đầu tiên).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 21"
    ]
  },
  {
    "id": "q-gdtmqt-281",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "true_false",
    "lawReference": "Incoterms® & Thẩm quyền trọng tài ICC",
    "title": "Câu 251: Incoterms do Phòng Thương mại Quốc tế (ICC) phát hành. Việc dẫn chiếu áp dụng Incoterms trong hợp đồng mua bán quốc tế nghĩa là khi có tranh chấp xảy ra sẽ giải quyết theo Quy tắc Trọng tài quốc tế của ICC.",
    "content": "Incoterms do Phòng Thương mại Quốc tế (ICC) phát hành. Việc dẫn chiếu áp dụng Incoterms trong hợp đồng mua bán quốc tế nghĩa là khi có tranh chấp xảy ra sẽ giải quyết theo Quy tắc Trọng tài quốc tế của ICC.",
    "correctBool": false,
    "legalGround": "Incoterms® & Thẩm quyền trọng tài ICC",
    "explanation": "Sai. Việc dẫn chiếu Incoterms của ICC trong hợp đồng không đồng nghĩa với việc chọn Trọng tài ICC; muốn giải quyết bằng trọng tài nào thì các bên phải có điều khoản trọng tài thỏa thuận riêng trong hợp đồng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-282",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "true_false",
    "lawReference": "Incoterms® 2020 — Rủi ro trên đường vận chuyển theo CIP",
    "title": "Câu 252: Hợp đồng mua bán quy định điều kiện cơ sở giao hàng là CIP. Trên đường vận chuyển do tránh bão, tàu phải đi đường vòng mất nhiều ngày nên hàng bị giảm chất lượng. Người mua có quyền từ chối nhận hàng.",
    "content": "Hợp đồng mua bán quy định điều kiện cơ sở giao hàng là CIP. Trên đường vận chuyển do tránh bão, tàu phải đi đường vòng mất nhiều ngày nên hàng bị giảm chất lượng. Người mua có quyền từ chối nhận hàng.",
    "correctBool": false,
    "legalGround": "Incoterms® 2020 — Rủi ro trên đường vận chuyển theo CIP",
    "explanation": "Sai. Theo CIP, rủi ro đã chuyển sang người mua kể từ khi người bán giao hàng cho người chuyên chở đầu tiên tại nước xuất khẩu. Hàng giảm chất lượng trên đường vận chuyển do bão là rủi ro người mua chịu (người mua khiếu nại công ty bảo hiểm, không được từ chối nhận hàng hay đòi người bán).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-283",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Nghĩa vụ thông báo tàu/người chuyên chở",
    "title": "Câu 253: Điều kiện giao hàng nào sau đây sẽ có thông báo của người mua cho người bán về thông tin người chuyên chở?",
    "content": "Điều kiện giao hàng nào sau đây sẽ có thông báo của người mua cho người bán về thông tin người chuyên chở?",
    "options": [
      "EXW, FCA, FAS, FOB",
      "CPT, FOB, CFR, DAT",
      "FCA, FAS, FOB, CPT",
      "CIP, CPT, DAT, DAP"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "EXW, FCA, FAS, FOB",
    "legalGround": "Incoterms® 2020 — Nghĩa vụ thông báo tàu/người chuyên chở",
    "explanation": "Trong các điều kiện Nhóm E và Nhóm F (EXW, FCA, FAS, FOB), người mua là bên thuê phương tiện vận tải nên có nghĩa vụ thông báo cho người bán về tên người chuyên chở/tàu, địa điểm và thời gian giao hàng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-284",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Nghĩa vụ dỡ hàng trong DPU",
    "title": "Câu 254: Điều kiện DPU Incoterms 2020, ai sẽ dỡ hàng tại nơi đến?",
    "content": "Điều kiện DPU Incoterms 2020, ai sẽ dỡ hàng tại nơi đến?",
    "options": [
      "Người bán",
      "Không quy định",
      "Người mua"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Người bán",
    "legalGround": "Incoterms® 2020 — Nghĩa vụ dỡ hàng trong DPU",
    "explanation": "Theo DPU (Delivered at Place Unloaded), người bán có nghĩa vụ dỡ hàng xuống khỏi phương tiện vận tải tại nơi đến quy định.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-285",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc dùng cho vận tải hàng không",
    "title": "Câu 255: Khi giao hàng bằng đường hàng không, các bên trong hợp đồng mua bán hàng hóa có thể chọn điều kiện nào trong Incoterms 2020?",
    "content": "Khi giao hàng bằng đường hàng không, các bên trong hợp đồng mua bán hàng hóa có thể chọn điều kiện nào trong Incoterms 2020?",
    "options": [
      "CPT, DAP, DDP",
      "Bất kỳ điều kiện nào trong Incoterms 2020 mà 2 bên thỏa thuận",
      "FCA, FOB, CFR, CIF",
      "FOB, CPT, CIP"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "CPT, DAP, DDP",
    "legalGround": "Incoterms® 2020 — Quy tắc dùng cho vận tải hàng không",
    "explanation": "Vận tải hàng không chỉ sử dụng 7 quy tắc đa phương thức (EXW, FCA, CPT, CIP, DAP, DPU, DDP), KHÔNG dùng FAS, FOB, CFR, CIF -> A (CPT, DAP, DDP).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 12"
    ]
  },
  {
    "id": "q-gdtmqt-286",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Sự tách biệt điểm rủi ro & chi phí Nhóm C",
    "title": "Câu 256: Trong các điều kiện của Incoterms 2020, điều kiện nào thể hiện đường mô tả chi phí người bán chịu dài hơn đường mô tả rủi ro?",
    "content": "Trong các điều kiện của Incoterms 2020, điều kiện nào thể hiện đường mô tả chi phí người bán chịu dài hơn đường mô tả rủi ro?",
    "options": [
      "DAP, DPU, DDP",
      "CFR, CPT, CIP",
      "CFR, DDP, CPT",
      "CFR, CPT, FOB"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "CFR, CPT, CIP",
    "legalGround": "Incoterms® 2020 — Sự tách biệt điểm rủi ro & chi phí Nhóm C",
    "explanation": "Ở Nhóm C (CFR, CIF, CPT, CIP), rủi ro kết thúc sớm tại nước xuất khẩu nhưng chi phí người bán chịu kéo dài tới tận nơi đến -> B (CFR, CPT, CIP).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 13"
    ]
  },
  {
    "id": "q-gdtmqt-287",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Chi phí kiểm tra bắt buộc xuất khẩu trong EXW (B7/B9)",
    "title": "Câu 257: Khi hàng được mua bán theo điều kiện EXW, Incoterms 2020. Theo quy định của nước xuất khẩu, hàng hóa phải được kiểm tra trước khi gửi đi. Hỏi chi phí này ai chịu?",
    "content": "Khi hàng được mua bán theo điều kiện EXW, Incoterms 2020. Theo quy định của nước xuất khẩu, hàng hóa phải được kiểm tra trước khi gửi đi. Hỏi chi phí này ai chịu?",
    "options": [
      "Người mua",
      "Người bán"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Người mua",
    "legalGround": "Incoterms® 2020 — Chi phí kiểm tra bắt buộc xuất khẩu trong EXW (B7/B9)",
    "explanation": "Theo EXW, mọi thủ tục và chi phí kiểm tra bắt buộc trước khi gửi hàng theo yêu cầu của cơ quan nước xuất khẩu thuộc trách nhiệm của người mua.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 14"
    ]
  },
  {
    "id": "q-gdtmqt-288",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Phân biệt EXW và FCA tại kho người bán",
    "title": "Câu 258: Người mua nhận hàng tại kho của người bán, thuê phương tiện vận tải để chở hàng đến kho của mình. Thủ tục hải quan ở nước nhập khẩu do người mua tự lo.",
    "content": "Người mua nhận hàng tại kho của người bán, thuê phương tiện vận tải để chở hàng đến kho của mình. Thủ tục hải quan ở nước nhập khẩu do người mua tự lo.",
    "options": [
      "FCA kho người mua, Incoterms 2020",
      "EXW kho người bán, Incoterms 2020",
      "FCA kho người bán, Incoterms 2020",
      "CPT kho người mua, Incoterms 2020"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "EXW kho người bán, Incoterms 2020",
    "legalGround": "Incoterms® 2020 — Phân biệt EXW và FCA tại kho người bán",
    "explanation": "Người mua nhận hàng tại kho người bán, tự thuê phương tiện vận tải chở về kho mình và tự lo thủ tục hải quan (không nêu người bán làm thủ tục XK hay bốc hàng) -> EXW kho người bán, Incoterms 2020.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 16"
    ]
  },
  {
    "id": "q-gdtmqt-289",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Vận tải đường biển",
    "title": "Câu 259: Nếu vận tải bằng đường biển thì chọn điều kiện:",
    "content": "Nếu vận tải bằng đường biển thì chọn điều kiện:",
    "options": [
      "FOB",
      "DAP",
      "FCA",
      "Cả 3 câu trên"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Cả 3 câu trên",
    "legalGround": "Incoterms® 2020 — Vận tải đường biển",
    "explanation": "Cả 3 câu trên đều dùng được cho vận tải đường biển: FOB là quy tắc chuyên đường biển, còn DAP và FCA là quy tắc đa phương thức dùng được cho mọi phương thức vận tải kể cả đường biển.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 17"
    ]
  },
  {
    "id": "q-gdtmqt-290",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Nghĩa vụ người bán theo FOB",
    "title": "Câu 260: Theo điều kiện FOB Incoterms 2020 thì:",
    "content": "Theo điều kiện FOB Incoterms 2020 thì:",
    "options": [
      "Người bán làm thủ tục thông quan xuất khẩu, bốc hàng lên tàu tại cảng đi",
      "Người bán làm thủ tục thông quan xuất khẩu, thuê tàu, mua bảo hiểm",
      "Người bán làm thủ tục thông quan xuất khẩu, dỡ hàng tại cảng đến",
      "Người bán thuê PTVT, bốc hàng lên tàu tại cảng đi"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Người bán làm thủ tục thông quan xuất khẩu, bốc hàng lên tàu tại cảng đi",
    "legalGround": "Incoterms® 2020 — Nghĩa vụ người bán theo FOB",
    "explanation": "Theo FOB Incoterms 2020, người bán làm thủ tục thông quan xuất khẩu và bốc hàng an toàn lên tàu tại cảng đi do người mua chỉ định.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 18"
    ]
  },
  {
    "id": "q-gdtmqt-291",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Các quy tắc chuyển rủi ro tại nơi đến",
    "title": "Câu 261: Có bao nhiêu điều kiện giao hàng Incoterms 2010 có rủi ro chuyển giao tại nơi đến?",
    "content": "Có bao nhiêu điều kiện giao hàng Incoterms 2010 có rủi ro chuyển giao tại nơi đến?",
    "options": [
      "3 (DDP, DAP, DAT)",
      "4",
      "5",
      "6"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "3 (DDP, DAP, DAT)",
    "legalGround": "Incoterms® 2010 — Các quy tắc chuyển rủi ro tại nơi đến",
    "explanation": "Incoterms 2010 có 3 điều kiện thuộc Nhóm D chuyển rủi ro tại nơi đến là DAT, DAP và DDP.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 21"
    ]
  },
  {
    "id": "q-gdtmqt-292",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "true_false",
    "lawReference": "Incoterms® 2020 — Đánh giá rủi ro Nhóm C",
    "title": "Câu 262: Điều kiện CFR và CIF Incoterms 2020 sẽ đảm bảo an toàn cho người mua.",
    "content": "Điều kiện CFR và CIF Incoterms 2020 sẽ đảm bảo an toàn cho người mua.",
    "correctBool": false,
    "legalGround": "Incoterms® 2020 — Đánh giá rủi ro Nhóm C",
    "explanation": "Sai. Theo CFR và CIF, rủi ro vận tải chặng chính vẫn thuộc về người mua (chuyển ngay khi hàng lên tàu tại cảng đi); người mua phải đối mặt rủi ro hàng hư hỏng/tàu già do người bán thuê tàu.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 23"
    ]
  },
  {
    "id": "q-gdtmqt-293",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Mức bảo hiểm tối thiểu trong CIF",
    "title": "Câu 263: Nếu hợp đồng mua bán không quy định gì thêm thì theo điều kiện CIF, Incoterms 2010, người bán sẽ mua bảo hiểm:",
    "content": "Nếu hợp đồng mua bán không quy định gì thêm thì theo điều kiện CIF, Incoterms 2010, người bán sẽ mua bảo hiểm:",
    "options": [
      "Tối đa 110% CIF, điều kiện A",
      "Tối đa 110% CIF, điều kiện C",
      "Tối thiểu 110% CIF, điều kiện C",
      "Tối thiểu 110% CIF, điều kiện A"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Tối thiểu 110% CIF, điều kiện C",
    "legalGround": "Incoterms® 2010 — Mức bảo hiểm tối thiểu trong CIF",
    "explanation": "Theo CIF Incoterms 2010 (và 2020), nếu hợp đồng không quy định khác, người bán phải mua bảo hiểm với số tiền tối thiểu bằng 110% giá CIF theo mức bảo hiểm tối thiểu Điều kiện C (Institute Cargo Clauses C).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 31"
    ]
  },
  {
    "id": "q-gdtmqt-294",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "true_false",
    "lawReference": "Incoterms® 2020 — Vi phạm thời hạn giao hàng",
    "title": "Câu 264: Theo quy định của Incoterms 2020, nếu người bán giao hàng muộn hơn thời hạn quy định để giao hàng thì người mua có quyền từ chối nhận hàng.",
    "content": "Theo quy định của Incoterms 2020, nếu người bán giao hàng muộn hơn thời hạn quy định để giao hàng thì người mua có quyền từ chối nhận hàng.",
    "correctBool": false,
    "legalGround": "Incoterms® 2020 — Vi phạm thời hạn giao hàng",
    "explanation": "Sai. Incoterms 2020 không điều chỉnh hậu quả pháp lý của việc vi phạm hợp đồng hay quyền từ chối nhận hàng/hủy hợp đồng; vấn đề này do luật áp dụng (như CISG 1980 hoặc LTM 2005) và hợp đồng điều chỉnh.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 34"
    ]
  },
  {
    "id": "q-gdtmqt-295",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Nhận diện quy tắc CFR",
    "title": "Câu 265: Người bán thuê phương tiện vận tải, trả cước, làm thủ tục hải quan cho hàng hóa. Người mua chịu rủi ro từ khi hàng xếp lên tàu tại cảng đi. Điều kiện Incoterms 2020 phù hợp là:",
    "content": "Người bán thuê phương tiện vận tải, trả cước, làm thủ tục hải quan cho hàng hóa. Người mua chịu rủi ro từ khi hàng xếp lên tàu tại cảng đi. Điều kiện Incoterms 2020 phù hợp là:",
    "options": [
      "CFR",
      "CIF",
      "DAP",
      "FCA"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "CFR",
    "legalGround": "Incoterms® 2020 — Nhận diện quy tắc CFR",
    "explanation": "Người bán thuê tàu, trả cước, thông quan xuất khẩu (không nêu mua bảo hiểm), rủi ro chuyển khi hàng xếp lên tàu tại cảng đi -> CFR.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 41"
    ]
  },
  {
    "id": "q-gdtmqt-296",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — FCA tại kho người bán cho hàng không",
    "title": "Câu 266: Hàng hóa vận chuyển từ sân bay Narita đến sân bay Tân Sơn Nhất. Người bán làm thủ tục hải quan xuất khẩu, giao hàng tại kho của người bán là hết nghĩa vụ. Điều kiện phù hợp là:",
    "content": "Hàng hóa vận chuyển từ sân bay Narita đến sân bay Tân Sơn Nhất. Người bán làm thủ tục hải quan xuất khẩu, giao hàng tại kho của người bán là hết nghĩa vụ. Điều kiện phù hợp là:",
    "options": [
      "FCA kho người bán, Incoterms 2020",
      "EXW kho người bán, Incoterms 2020",
      "FCA sân bay Narita, Incoterms 2020",
      "FOB sân bay Narita, Incoterms 2020"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "FCA kho người bán, Incoterms 2020",
    "legalGround": "Incoterms® 2020 — FCA tại kho người bán cho hàng không",
    "explanation": "Người bán làm thủ tục hải quan xuất khẩu và giao hàng ngay tại kho của người bán là hết nghĩa vụ (vận chuyển đường hàng không nên không dùng FOB) -> FCA seller's warehouse Incoterms 2020.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 42"
    ]
  },
  {
    "id": "q-gdtmqt-297",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Nhận diện quy tắc DPU",
    "title": "Câu 267: Người bán chịu chi phí và rủi ro đưa hàng đến nơi đến. Người mua chịu trách nhiệm với hàng hóa từ khi hàng được đưa vào CFS cảng đến. Điều kiện Incoterms 2020 phù hợp là:",
    "content": "Người bán chịu chi phí và rủi ro đưa hàng đến nơi đến. Người mua chịu trách nhiệm với hàng hóa từ khi hàng được đưa vào CFS cảng đến. Điều kiện Incoterms 2020 phù hợp là:",
    "options": [
      "DDP",
      "CPT",
      "DPU",
      "DAP"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "DPU",
    "legalGround": "Incoterms® 2020 — Nhận diện quy tắc DPU",
    "explanation": "Người bán chịu chi phí và rủi ro đưa hàng đến nơi đến và hàng đã được dỡ khỏi tàu đưa vào kho CFS cảng đến -> DPU (Delivered at Place Unloaded).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 43"
    ]
  },
  {
    "id": "q-gdtmqt-298",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Quy tắc DAT (2020 là DPU)",
    "title": "Câu 268: Theo điều kiện DAT Incoterms 2010 thì nghĩa vụ dỡ hàng khỏi phương tiện vận tải tại nơi đến thuộc về: (2020: DPU)",
    "content": "Theo điều kiện DAT Incoterms 2010 thì nghĩa vụ dỡ hàng khỏi phương tiện vận tải tại nơi đến thuộc về: (2020: DPU)",
    "options": [
      "Người bán",
      "Người mua",
      "Người chuyên chở",
      "Không quy định"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Người bán",
    "legalGround": "Incoterms® 2010 — Quy tắc DAT (2020 là DPU)",
    "explanation": "Theo DAT Incoterms 2010 (đổi thành DPU trong 2020), nghĩa vụ dỡ hàng khỏi phương tiện vận tải tại bến/nơi đến thuộc về người bán.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 51"
    ]
  },
  {
    "id": "q-gdtmqt-299",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Rủi ro chặng chính trong CIF",
    "title": "Câu 269: Hợp đồng dẫn chiếu điều kiện CIF Incoterms 2020, trên đường vận chuyển hàng bị hư hỏng do nước tràn vào hầm tàu, rủi ro này ai chịu?",
    "content": "Hợp đồng dẫn chiếu điều kiện CIF Incoterms 2020, trên đường vận chuyển hàng bị hư hỏng do nước tràn vào hầm tàu, rủi ro này ai chịu?",
    "options": [
      "Người bán",
      "Người mua",
      "Người bảo hiểm",
      "Người chuyên chở"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Người mua",
    "legalGround": "Incoterms® 2020 — Rủi ro chặng chính trong CIF",
    "explanation": "Theo CIF, rủi ro đã chuyển từ người bán sang người mua ngay khi hàng xếp lên tàu tại cảng đi. Do đó rủi ro hư hỏng do nước tràn hầm tàu trên đường vận chuyển do người mua chịu (người mua sẽ sử dụng đơn bảo hiểm để đòi công ty bảo hiểm bồi thường).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 52"
    ]
  },
  {
    "id": "q-gdtmqt-300",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Kiểm tra, đóng gói trong EXW (A8)",
    "title": "Câu 270: Theo điều kiện EXW Incoterms 2020, chi phí kiểm tra hàng hóa, đóng gói bao bì thuộc về bên nào?",
    "content": "Theo điều kiện EXW Incoterms 2020, chi phí kiểm tra hàng hóa, đóng gói bao bì thuộc về bên nào?",
    "options": [
      "Bên bán",
      "Bên mua",
      "Không quy định"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Bên bán",
    "legalGround": "Incoterms® 2020 — Kiểm tra, đóng gói trong EXW (A8)",
    "explanation": "Ngay cả trong điều kiện EXW (nghĩa vụ tối thiểu), người bán vẫn phải chịu chi phí kiểm tra chất lượng/số lượng/cân đo cần thiết để giao hàng và đóng gói bao bì phù hợp (trừ trường hợp thông lệ không cần bao bì).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 53"
    ]
  },
  {
    "id": "q-gdtmqt-301",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Nhận diện quy tắc FOB",
    "title": "Câu 271: Hàng hóa là gạo đóng trong bao đay xếp vào hầm tàu. Người mua thuê tàu trả cước, mua bảo hiểm cho hàng hóa. Rủi ro được chuyển từ người bán sang người mua khi hàng xếp lên tàu. Điều kiện Incoterms 2020 phù hợp là:",
    "content": "Hàng hóa là gạo đóng trong bao đay xếp vào hầm tàu. Người mua thuê tàu trả cước, mua bảo hiểm cho hàng hóa. Rủi ro được chuyển từ người bán sang người mua khi hàng xếp lên tàu. Điều kiện Incoterms 2020 phù hợp là:",
    "options": [
      "CFR",
      "CIF",
      "FOB",
      "FCA"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "FOB",
    "legalGround": "Incoterms® 2020 — Nhận diện quy tắc FOB",
    "explanation": "Hàng bao đay xếp hầm tàu (hàng rời/bao kiện đi tàu biển truyền thống), người mua thuê tàu trả cước & mua bảo hiểm, rủi ro chuyển khi hàng xếp lên tàu -> FOB.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 59"
    ]
  },
  {
    "id": "q-gdtmqt-302",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Thông quan XNK trong EXW",
    "title": "Câu 272: Theo điều kiện EXW Incoterms 2020 thì bên nào sẽ phải làm thủ tục thông quan xuất khẩu và nhập khẩu (nếu có)?",
    "content": "Theo điều kiện EXW Incoterms 2020 thì bên nào sẽ phải làm thủ tục thông quan xuất khẩu và nhập khẩu (nếu có)?",
    "options": [
      "Bên bán làm thủ tục xuất khẩu, bên mua làm thủ tục nhập khẩu.",
      "Bên mua làm thủ tục xuất khẩu, bên bán làm thủ tục nhập khẩu.",
      "Người mua.",
      "Người bán."
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Người mua.",
    "legalGround": "Incoterms® 2020 — Thông quan XNK trong EXW",
    "explanation": "Theo EXW Incoterms 2020, người mua chịu trách nhiệm làm cả thủ tục thông quan xuất khẩu lẫn thông quan nhập khẩu (nếu có).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 64"
    ]
  },
  {
    "id": "q-gdtmqt-303",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Mục đích dẫn chiếu vào hợp đồng",
    "title": "Câu 273: Việc dẫn chiếu Incoterms trong hợp đồng mua bán hàng hóa quốc tế nhằm mục đích gì?",
    "content": "Việc dẫn chiếu Incoterms trong hợp đồng mua bán hàng hóa quốc tế nhằm mục đích gì?",
    "options": [
      "Để áp dụng khi pháp luật quốc gia của hai bên không có bất kỳ quy định nào về vấn đề đó.",
      "Để điều chỉnh toàn bộ nội dung của hợp đồng mua bán hàng hóa quốc tế.",
      "Để đảm bảo hợp đồng mua bán hàng hóa quốc tế có hiệu lực.",
      "Phân định rõ ràng nghĩa vụ tương ứng của các bên trong việc giao nhận hàng hóa và làm giảm nguy cơ rắc rối về mặt pháp lý."
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Phân định rõ ràng nghĩa vụ tương ứng của các bên trong việc giao nhận hàng hóa và làm giảm nguy cơ rắc rối về mặt pháp lý.",
    "legalGround": "Incoterms® — Mục đích dẫn chiếu vào hợp đồng",
    "explanation": "Dẫn chiếu Incoterms nhằm phân định rõ ràng nghĩa vụ giao nhận, vận tải, bảo hiểm, chuyển giao rủi ro và chi phí giữa hai bên, giúp hạn chế tối đa hiểu lầm và tranh chấp pháp lý.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-304",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Thủ tục thông quan xuất khẩu",
    "title": "Câu 274: Bên bán không phải làm thủ tục thông quan xuất khẩu trong điều kiện nào của Incoterms?",
    "content": "Bên bán không phải làm thủ tục thông quan xuất khẩu trong điều kiện nào của Incoterms?",
    "options": [
      "EXW",
      "EXW, FCA, FAS",
      "EXW, FCA",
      "DDP"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "EXW",
    "legalGround": "Incoterms® 2020 — Thủ tục thông quan xuất khẩu",
    "explanation": "Chỉ duy nhất trong điều kiện EXW người bán không phải làm thủ tục thông quan xuất khẩu (10 điều kiện còn lại đều do người bán thực hiện).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-305",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc FAS",
    "title": "Câu 275: Nội dung nào đúng theo điều kiện FAS Incoterms 2020?",
    "content": "Nội dung nào đúng theo điều kiện FAS Incoterms 2020?",
    "options": [
      "Bên bán sẽ chịu chi phí và rủi ro về hàng hóa tới cảng đến quy định.",
      "Bên bán sẽ chịu chi phí và rủi ro về hàng hóa tới cảng giao hàng hóa chỉ định.",
      "Bên bán sẽ chịu chi phí và rủi ro về hàng hóa tới địa điểm xếp hàng tại cảng giao hàng hóa chỉ định.",
      "Bên bán sẽ chịu chi phí và rủi ro về hàng hóa tới nơi đến theo chỉ định."
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Bên bán sẽ chịu chi phí và rủi ro về hàng hóa tới địa điểm xếp hàng tại cảng giao hàng hóa chỉ định.",
    "legalGround": "Incoterms® 2020 — Quy tắc FAS",
    "explanation": "Theo FAS, bên bán chịu chi phí và rủi ro đưa hàng tới địa điểm xếp hàng dọc mạn tàu (cầu cảng hoặc sà lan cạnh tàu) tại cảng giao hàng chỉ định.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-306",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Tính chất không bắt buộc",
    "title": "Câu 276: Nhận định nào sau đây là sai?",
    "content": "Nhận định nào sau đây là sai?",
    "options": [
      "Incoterms có thể được áp dụng trong mọi hợp đồng mua bán hàng hóa quốc tế.",
      "Incoterms có thể được áp dụng trong các hợp đồng mua bán hàng hóa nội địa.",
      "Incoterms luôn luôn được áp dụng trong mọi hợp đồng mua bán hàng hóa quốc tế.",
      "Incoterms không điều chỉnh mọi nội dung của hợp đồng mua bán hàng hóa quốc tế."
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Incoterms luôn luôn được áp dụng trong mọi hợp đồng mua bán hàng hóa quốc tế.",
    "legalGround": "Incoterms® — Tính chất không bắt buộc",
    "explanation": "Nhận định C là SAI: Incoterms mang tính tùy ý, KHÔNG phải \"luôn luôn được áp dụng\" trong mọi hợp đồng mua bán hàng hóa quốc tế mà chỉ áp dụng khi các bên thỏa thuận dẫn chiếu.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-307",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Phạm vi không điều chỉnh",
    "title": "Câu 277: Vấn đề nào sau đây KHÔNG thuộc phạm vi điều chỉnh của Incoterms?",
    "content": "Vấn đề nào sau đây KHÔNG thuộc phạm vi điều chỉnh của Incoterms?",
    "options": [
      "Trách nhiệm chịu chi phí của mỗi bên",
      "Việc chuyển quyền sở hữu hàng hóa hoặc hậu quả của việc vi phạm hợp đồng",
      "Nghĩa vụ thu xếp vận chuyển hoặc bảo hiểm",
      "Việc chuyển giao rủi ro và chi phí"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Việc chuyển quyền sở hữu hàng hóa hoặc hậu quả của việc vi phạm hợp đồng",
    "legalGround": "Incoterms® 2020 — Phạm vi không điều chỉnh",
    "explanation": "Incoterms KHÔNG đề cập đến việc chuyển giao quyền sở hữu hàng hóa (transfer of ownership/title) hay hậu quả của việc vi phạm hợp đồng (consequences of breach of contract).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-308",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Cú pháp dẫn chiếu EXW & FCA",
    "title": "Câu 278: Điền nội dung phù hợp vào chỗ trống: EXW/FCA (_____) Incoterms 2020.",
    "content": "Điền nội dung phù hợp vào chỗ trống: EXW/FCA (_____) Incoterms 2020.",
    "options": [
      "Cảng đến quy định",
      "Tên địa điểm giao hàng",
      "Cảng bốc quy định",
      "Nơi đến quy định"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Tên địa điểm giao hàng",
    "legalGround": "Incoterms® 2020 — Cú pháp dẫn chiếu EXW & FCA",
    "explanation": "Sau EXW và FCA phải ghi Tên địa điểm giao hàng quy định (Named place of delivery) + Incoterms 2020.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-309",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Đối tượng áp dụng",
    "title": "Câu 279: Incoterms được sử dụng/áp dụng cho hợp đồng có đối tượng nào sau đây?",
    "content": "Incoterms được sử dụng/áp dụng cho hợp đồng có đối tượng nào sau đây?",
    "options": [
      "Mọi loại hàng hóa",
      "Dịch vụ logistics",
      "Hàng hóa hữu hình",
      "Hàng hóa vô hình"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Hàng hóa hữu hình",
    "legalGround": "Incoterms® — Đối tượng áp dụng",
    "explanation": "Incoterms chỉ áp dụng cho hợp đồng mua bán hàng hóa hữu hình (Tangible goods), không áp dụng cho dịch vụ hay hàng hóa vô hình (phần mềm, bản quyền).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 9"
    ]
  },
  {
    "id": "q-gdtmqt-310",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Cơ quan soạn thảo & ban hành",
    "title": "Câu 280: Các quy tắc Incoterms do tổ chức nào ban hành?",
    "content": "Các quy tắc Incoterms do tổ chức nào ban hành?",
    "options": [
      "Tổ chức Thương mại Thế giới (WTO)",
      "Ủy ban Luật và Thực tiễn Thương mại của ICC",
      "Viện Thương mại và Phát triển Quốc tế",
      "Liên đoàn Thương mại và Công nghiệp Việt Nam (VCCI)"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Ủy ban Luật và Thực tiễn Thương mại của ICC",
    "legalGround": "Incoterms® — Cơ quan soạn thảo & ban hành",
    "explanation": "Bộ quy tắc Incoterms do Ủy ban Luật và Thực tiễn Thương mại thuộc Phòng Thương mại Quốc tế (ICC's Commission on Commercial Law and Practice) ban hành.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-311",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Cú pháp dẫn chiếu CFR & CIF",
    "title": "Câu 281: Điền nội dung phù hợp vào chỗ trống: CFR/CIF (...) Incoterms 2020.",
    "content": "Điền nội dung phù hợp vào chỗ trống: CFR/CIF (...) Incoterms 2020.",
    "options": [
      "Tên địa điểm giao hàng ở cảng đi",
      "Cảng đến quy định",
      "Cảng bốc/xếp hàng quy định",
      "Kho của bên mua"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Cảng đến quy định",
    "legalGround": "Incoterms® 2020 — Cú pháp dẫn chiếu CFR & CIF",
    "explanation": "Sau CFR và CIF phải ghi tên Cảng đến quy định (Named port of destination) + Incoterms 2020.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 12"
    ]
  },
  {
    "id": "q-gdtmqt-312",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010/2020 — Quy tắc FCA tại xưởng người bán",
    "title": "Câu 282: Điều kiện FCA của Incoterms 2010 quy định nếu người mua yêu cầu giao hàng tại xưởng của người bán thì ai có trách nhiệm xếp hàng lên phương tiện vận tải?",
    "content": "Điều kiện FCA của Incoterms 2010 quy định nếu người mua yêu cầu giao hàng tại xưởng của người bán thì ai có trách nhiệm xếp hàng lên phương tiện vận tải?",
    "options": [
      "Người mua",
      "Người bán và người mua",
      "Người chuyên chở",
      "Người bán"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Người bán",
    "legalGround": "Incoterms® 2010/2020 — Quy tắc FCA tại xưởng người bán",
    "explanation": "Theo FCA, nếu địa điểm giao hàng là cơ sở/xưởng của người bán, thì NGƯỜI BÁN có trách nhiệm xếp hàng lên phương tiện vận tải do người mua cử tới (khác với EXW).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 17"
    ]
  },
  {
    "id": "q-gdtmqt-313",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Vận đơn \"On Board\" trong FCA (A6/B6)",
    "title": "Câu 283: Người bán và người mua thỏa thuận điều kiện FCA Incoterms 2020. Người vận chuyển sau khi nhận hàng tại cơ sở sản xuất đã vận chuyển hàng đến cảng đi để xếp hàng lên tàu. Chọn đáp án “không đúng” trong trường hợp này:",
    "content": "Người bán và người mua thỏa thuận điều kiện FCA Incoterms 2020. Người vận chuyển sau khi nhận hàng tại cơ sở sản xuất đã vận chuyển hàng đến cảng đi để xếp hàng lên tàu. Chọn đáp án “không đúng” trong trường hợp này:",
    "options": [
      "Người mua phải chỉ định người vận chuyển phát hành B/L ghi chú “on board” nếu người bán và người mua có thỏa thuận trong hợp đồng mua bán hàng hóa.",
      "Người bán được nhận B/L ghi chú “on board” từ người vận chuyển nếu người bán và người mua có thỏa thuận trong hợp đồng mua bán hàng hóa.",
      "Người vận chuyển chỉ được phát hành B/L ghi chú “on board” khi nhận hàng tại cơ sở sản xuất nếu người bán và người mua có thỏa thuận trước.",
      "Người bán được nhận B/L ghi chú “on board” từ người vận chuyển khi nhận hàng tại cơ sở sản xuất."
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Người bán được nhận B/L ghi chú “on board” từ người vận chuyển khi nhận hàng tại cơ sở sản xuất.",
    "legalGround": "Incoterms® 2020 — Vận đơn \"On Board\" trong FCA (A6/B6)",
    "explanation": "Nhận định D là KHÔNG ĐÚNG: Hãng tàu chỉ cấp vận đơn có ghi chú \"on board\" sau khi hàng thực sự đã được xếp lên tàu tại cảng đi, KHÔNG thể cấp vận đơn \"on board\" ngay khi vừa nhận hàng tại cơ sở sản xuất.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 19"
    ]
  },
  {
    "id": "q-gdtmqt-314",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010/2020 — So sánh CIP và CPT",
    "title": "Câu 284: Sự khác biệt giữa CIP và CPT trong Incoterms 2010 là gì?",
    "content": "Sự khác biệt giữa CIP và CPT trong Incoterms 2010 là gì?",
    "options": [
      "Người mua ký hợp đồng bảo hiểm cho rủi ro mất mát hoặc hư hỏng hàng hóa của mình.",
      "Người bán ký hợp đồng bảo hiểm cho rủi ro mất mát hoặc hư hỏng hàng hóa của chính mình.",
      "Người bán ký hợp đồng bảo hiểm cho rủi ro mất mát hoặc hư hỏng hàng hóa của người mua.",
      "Người mua ký hợp đồng bảo hiểm cho rủi ro mất mát hoặc hư hỏng hàng hóa của người bán."
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Người bán ký hợp đồng bảo hiểm cho rủi ro mất mát hoặc hư hỏng hàng hóa của người mua.",
    "legalGround": "Incoterms® 2010/2020 — So sánh CIP và CPT",
    "explanation": "Điểm khác biệt giữa CIP và CPT là trong CIP, người bán phải ký hợp đồng bảo hiểm cho rủi ro mất mát/hư hỏng hàng hóa của NGƯỜI MUA trên đường vận chuyển (against the buyer's risk).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 21"
    ]
  },
  {
    "id": "q-gdtmqt-315",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Bảo hiểm trong CIP",
    "title": "Câu 285: Người bán và người mua thỏa thuận điều kiện CIP Incoterms 2020. Chọn đáp án đúng:",
    "content": "Người bán và người mua thỏa thuận điều kiện CIP Incoterms 2020. Chọn đáp án đúng:",
    "options": [
      "Người bán phải mua bảo hiểm tối thiểu loại C.",
      "Người bán phải mua bảo hiểm loại A.",
      "Người mua chịu chi phí phát sinh nếu yêu cầu bên bán mua bảo hiểm loại A.",
      "Người mua có thể yêu cầu người bán mua thêm bảo hiểm loại A, B."
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Người bán phải mua bảo hiểm loại A.",
    "legalGround": "Incoterms® 2020 — Bảo hiểm trong CIP",
    "explanation": "Một thay đổi lớn của Incoterms® 2020 là nâng mức bảo hiểm bắt buộc của người bán trong CIP từ loại C lên loại A (Institute Cargo Clauses A — All Risks).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 22"
    ]
  },
  {
    "id": "q-gdtmqt-316",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc FCA (A2)",
    "title": "Câu 286: Người bán hoàn thành nghĩa vụ giao hàng theo điều kiện FCA Incoterms 2020 khi:",
    "content": "Người bán hoàn thành nghĩa vụ giao hàng theo điều kiện FCA Incoterms 2020 khi:",
    "options": [
      "Hàng sẵn sàng để bốc lên xe tải do người mua chỉ định tại xưởng của người bán",
      "Hàng đã dỡ xuống từ xe tải của người bán để giao cho người chuyên chở tại địa điểm do người mua chỉ định",
      "A & B đúng",
      "A & B sai"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "A & B sai",
    "legalGround": "Incoterms® 2020 — Quy tắc FCA (A2)",
    "explanation": "A & B sai. Giao tại xưởng người bán thì hàng phải ĐÃ BỐC LÊN xe tải người mua (A sai); giao tại địa điểm khác thì hàng chỉ cần SẴN SÀNG ĐỂ DỠ trên xe của người bán, không phải đã dỡ xuống (B sai).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-317",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Nghĩa vụ bảo hiểm trong CIP",
    "title": "Câu 287: Nghĩa vụ mua bảo hiểm của người bán theo CIP 2020:",
    "content": "Nghĩa vụ mua bảo hiểm của người bán theo CIP 2020:",
    "options": [
      "Giá trị bảo hiểm tối thiểu = 110% tổng giá HĐ",
      "Mua bảo hiểm bổ sung với chi phí của người bán theo yêu cầu của người mua",
      "Bảo hiểm tối thiểu theo Điều kiện C ICC",
      "Tất cả đúng"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Giá trị bảo hiểm tối thiểu = 110% tổng giá HĐ",
    "legalGround": "Incoterms® 2020 — Nghĩa vụ bảo hiểm trong CIP",
    "explanation": "Đáp án A đúng: Giá trị bảo hiểm tối thiểu = 110% tổng giá hợp đồng. (B sai vì chi phí BH bổ sung do người mua chịu; C sai vì CIP 2020 đòi hỏi điều kiện A chứ không phải C).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-318",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc DDP (không bao gồm dỡ hàng)",
    "title": "Câu 288: Nhận định nào sau đây là chưa chính xác theo DDP 2020:",
    "content": "Nhận định nào sau đây là chưa chính xác theo DDP 2020:",
    "options": [
      "Người bán làm thủ tục thông quan xuất khẩu",
      "Chịu chi phí và rủi ro cho đến khi hàng hóa được dỡ xuống khỏi phương tiện vận tải tại nơi đến quy định",
      "Người bán làm thủ tục thông quan nhập khẩu",
      "Người bán không có nghĩa vụ ký hợp đồng bảo hiểm"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Chịu chi phí và rủi ro cho đến khi hàng hóa được dỡ xuống khỏi phương tiện vận tải tại nơi đến quy định",
    "legalGround": "Incoterms® 2020 — Quy tắc DDP (không bao gồm dỡ hàng)",
    "explanation": "Nhận định B là CHƯA CHÍNH XÁC: Theo DDP, người bán giao hàng trên phương tiện vận tải đến, SẴN SÀNG ĐỂ DỠ tại nơi đến quy định (người bán KHÔNG có nghĩa vụ dỡ hàng xuống khỏi PTVT).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 11"
    ]
  },
  {
    "id": "q-gdtmqt-319",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Nghĩa vụ thuê PTVT (Nhóm F vs Nhóm E)",
    "title": "Câu 289: Theo nhóm điều kiện thương mại quốc tế nào sau đây trong Incoterms 2010, người mua có nghĩa vụ thuê phương tiện vận tải?",
    "content": "Theo nhóm điều kiện thương mại quốc tế nào sau đây trong Incoterms 2010, người mua có nghĩa vụ thuê phương tiện vận tải?",
    "options": [
      "Nhóm E",
      "Nhóm F",
      "Nhóm C",
      "Nhóm D"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Nhóm F",
    "legalGround": "Incoterms® 2010 — Nghĩa vụ thuê PTVT (Nhóm F vs Nhóm E)",
    "explanation": "Trong Nhóm F (FCA, FAS, FOB), người mua có nghĩa vụ ký hợp đồng vận tải (thuê PTVT) chặng chính. (Lưu ý: theo văn bản Incoterms 2010 mục B3(a), trong EXW mục B3(a) ghi \"No obligation\" với người bán về hợp đồng vận tải, còn Nhóm F ghi rõ nghĩa vụ của người mua ký HĐ vận tải!).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 19"
    ]
  },
  {
    "id": "q-gdtmqt-320",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Địa điểm ghi sau CFR",
    "title": "Câu 290: Hãy chỉ ra một phát biểu không chính xác trong các phát biểu dưới đây:",
    "content": "Hãy chỉ ra một phát biểu không chính xác trong các phát biểu dưới đây:",
    "options": [
      "Trong Incoterms 2010, có 10 điều kiện trong đó người bán làm thủ tục hải quan xuất khẩu",
      "Incoterms 2010 cho phép sử dụng tất cả các chứng từ dưới dạng thông điệp dữ liệu",
      "Bán hàng theo điều kiện CFR Cảng Sài Gòn thì Cảng Sài Gòn là cảng giao hàng",
      "Khi sử dụng Incoterms cần chú ý tới tập quán của cảng"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Bán hàng theo điều kiện CFR Cảng Sài Gòn thì Cảng Sài Gòn là cảng giao hàng",
    "legalGround": "Incoterms® 2010 — Địa điểm ghi sau CFR",
    "explanation": "Phát biểu C KHÔNG chính xác: Trong `CFR Cảng Sài Gòn`, Cảng Sài Gòn là cảng ĐẾN (port of destination), không phải cảng giao hàng/cảng bốc hàng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 21"
    ]
  },
  {
    "id": "q-gdtmqt-321",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Chứng từ giao hàng trong FCA",
    "title": "Câu 291: Nếu không có thỏa thuận nào khác, việc người bán trong điều kiện FCA, Incoterms 2010 lấy được một biên lai nhận hàng để xếp chứng tỏ:",
    "content": "Nếu không có thỏa thuận nào khác, việc người bán trong điều kiện FCA, Incoterms 2010 lấy được một biên lai nhận hàng để xếp chứng tỏ:",
    "options": [
      "Người bán đã hoàn thành nghĩa vụ giao hàng",
      "Người bán chưa hoàn thành nghĩa vụ giao hàng"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Người bán đã hoàn thành nghĩa vụ giao hàng",
    "legalGround": "Incoterms® 2010 — Chứng từ giao hàng trong FCA",
    "explanation": "Theo FCA, người bán hoàn thành nghĩa vụ giao hàng khi bàn giao hàng cho người chuyên chở tại nước xuất khẩu -> việc lấy được biên lai nhận hàng để xếp (Received for shipment B/L hoặc FCR) chứng tỏ người bán đã hoàn thành nghĩa vụ giao hàng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 22"
    ]
  },
  {
    "id": "q-gdtmqt-322",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Phân chia chi phí dỡ hàng trong CIF",
    "title": "Câu 292: Chi phí xếp và dỡ hàng trong điều kiện CIF, Incoterms 2010 được phân chia như thế nào?",
    "content": "Chi phí xếp và dỡ hàng trong điều kiện CIF, Incoterms 2010 được phân chia như thế nào?",
    "options": [
      "Người bán trả chi phí xếp hàng và dỡ hàng",
      "Người bán trả chi phí xếp hàng, người mua trả chi phí dỡ hàng",
      "Chưa đủ căn cứ để kết luận"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Chưa đủ căn cứ để kết luận",
    "legalGround": "Incoterms® 2010 — Phân chia chi phí dỡ hàng trong CIF",
    "explanation": "Chưa đủ căn cứ kết luận: Trong CIF, người bán trả chi phí xếp hàng lên tàu tại cảng đi, còn chi phí dỡ hàng tại cảng đến phụ thuộc vào hợp đồng chuyên chở mà người bán đã ký (nếu thuê tàu chợ Liner Terms thì cước đã bao gồm dỡ hàng và người bán chịu; nếu thuê tàu chuyến FIO/FO thì người mua chịu).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 23"
    ]
  },
  {
    "id": "q-gdtmqt-323",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Quy tắc CPT",
    "title": "Câu 293: Bán hàng theo điều kiện CPT, Incoterms 2010 đồng nghĩa với việc:",
    "content": "Bán hàng theo điều kiện CPT, Incoterms 2010 đồng nghĩa với việc:",
    "options": [
      "Địa điểm giao hàng nằm ở nước nhập khẩu",
      "Người mua chịu rủi ro trong quá trình dỡ hàng",
      "Có thể sử dụng phương thức vận tải đường biển",
      "Giá hàng hóa sẽ cao hơn so với bán theo điều kiện CFR"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Có thể sử dụng phương thức vận tải đường biển",
    "legalGround": "Incoterms® 2010 — Quy tắc CPT",
    "explanation": "CPT thuộc nhóm đa phương thức nên hoàn toàn có thể sử dụng cho phương thức vận tải đường biển (cũng như đường bộ, hàng không, đa phương thức).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 24"
    ]
  },
  {
    "id": "q-gdtmqt-324",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "So sánh Incoterms 2010 và Incoterms 2000 — DAT thay thế DEQ",
    "title": "Câu 294: Điều kiện DAT, Incoterms 2010 có thể thay thế cho điều kiện nào của Incoterms 2000?",
    "content": "Điều kiện DAT, Incoterms 2010 có thể thay thế cho điều kiện nào của Incoterms 2000?",
    "options": [
      "DES",
      "DEQ",
      "DAF",
      "DDU"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "DEQ",
    "legalGround": "So sánh Incoterms 2010 và Incoterms 2000 — DAT thay thế DEQ",
    "explanation": "Điều kiện DAT (Delivered at Terminal — giao đã dỡ hàng tại bến) trong Incoterms 2010 thay thế trực tiếp cho DEQ (Delivered Ex Quay — giao trên cầu cảng đã dỡ) trong Incoterms 2000.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 25"
    ]
  },
  {
    "id": "q-gdtmqt-325",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "true_false",
    "lawReference": "Incoterms® 2010/2020 — Thuế VAT nhập khẩu trong DDP",
    "title": "Câu 295: Nếu không có thỏa thuận khác, người bán DDP phải nộp thuế VAT nhập khẩu.",
    "content": "Nếu không có thỏa thuận khác, người bán DDP phải nộp thuế VAT nhập khẩu.",
    "correctBool": true,
    "legalGround": "Incoterms® 2010/2020 — Thuế VAT nhập khẩu trong DDP",
    "explanation": "Đúng. Theo DDP (Delivered Duty Paid), nếu các bên không có thỏa thuận loại trừ khác (như \"DDP VAT unpaid\"), người bán phải nộp mọi loại thuế và phí đánh vào việc nhập khẩu, bao gồm cả thuế VAT nhập khẩu.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 26"
    ]
  },
  {
    "id": "q-gdtmqt-326",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Bản chất pháp lý của Incoterms®",
    "title": "Câu 296: Incoterms là:",
    "content": "Incoterms là:",
    "options": [
      "Tập quán thương mại quốc tế",
      "Điều ước quốc tế về thương mại",
      "Luật bất thành văn",
      "A và C đúng"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Tập quán thương mại quốc tế",
    "legalGround": "Bản chất pháp lý của Incoterms®",
    "explanation": "Incoterms là bộ tập quán thương mại quốc tế (đã được ICC hệ thống hóa bằng văn bản, không phải điều ước quốc tế hay luật bất thành văn).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 18"
    ]
  },
  {
    "id": "q-gdtmqt-327",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Nghĩa vụ thuê phương tiện vận tải (B3a)",
    "title": "Câu 297: Theo điều kiện thương mại quốc tế nào sau đây trong Incoterms 2010, người mua có nghĩa vụ thuê phương tiện vận tải?",
    "content": "Theo điều kiện thương mại quốc tế nào sau đây trong Incoterms 2010, người mua có nghĩa vụ thuê phương tiện vận tải?",
    "options": [
      "EXW",
      "FCA",
      "CPT",
      "DAT"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "FCA",
    "legalGround": "Incoterms® 2010 — Nghĩa vụ thuê phương tiện vận tải (B3a)",
    "explanation": "Trong 4 điều kiện đã nêu, theo mục B3(a) Incoterms 2010, FCA quy định rõ nghĩa vụ ký hợp đồng vận tải thuộc về người mua (EXW ghi \"No obligation\" với người bán; CPT và DAT do người bán thuê).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 19"
    ]
  },
  {
    "id": "q-gdtmqt-328",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Rủi ro quá cảnh trong DAT",
    "title": "Câu 298: Nếu hàng hóa bị bắt giữ trong quá trình quá cảnh qua các quốc gia trước khi về tới nước nhập khẩu, người bán DAT, Incoterms 2010 sẽ:",
    "content": "Nếu hàng hóa bị bắt giữ trong quá trình quá cảnh qua các quốc gia trước khi về tới nước nhập khẩu, người bán DAT, Incoterms 2010 sẽ:",
    "options": [
      "Phải chịu mọi rủi ro và chi phí phát sinh",
      "Chuyển giao rủi ro sớm do người mua không hoàn thành nghĩa vụ làm thủ tục hải quan"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Phải chịu mọi rủi ro và chi phí phát sinh",
    "legalGround": "Incoterms® 2010 — Rủi ro quá cảnh trong DAT",
    "explanation": "Theo DAT (nay là DPU), người bán chịu mọi rủi ro và chi phí đưa hàng đến tận nơi đến (kể cả thủ tục quá cảnh qua nước thứ ba). Do đó nếu hàng bị bắt giữ khi quá cảnh, người bán phải chịu mọi rủi ro và chi phí phát sinh.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 22"
    ]
  },
  {
    "id": "q-gdtmqt-329",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Nghĩa vụ bảo hiểm bổ sung trong CIP",
    "title": "Câu 299: Phát biểu nào sau đây về nghĩa vụ bảo hiểm của người bán CIP, Incoterms 2010 không đúng?",
    "content": "Phát biểu nào sau đây về nghĩa vụ bảo hiểm của người bán CIP, Incoterms 2010 không đúng?",
    "options": [
      "Người bán chỉ phải mua bảo hiểm tối thiểu",
      "Mua bảo hiểm cho 110% giá CIP",
      "Người bán chịu chi phí mua bảo hiểm bổ sung nếu người mua có yêu cầu",
      "Tất cả những phát biểu trên đều chính xác"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Người bán chịu chi phí mua bảo hiểm bổ sung nếu người mua có yêu cầu",
    "legalGround": "Incoterms® 2010 — Nghĩa vụ bảo hiểm bổ sung trong CIP",
    "explanation": "Phát biểu C KHÔNG đúng: Theo CIP Incoterms 2010, người bán mua bảo hiểm tối thiểu (110% giá CIP); nếu người mua yêu cầu mua bảo hiểm bổ sung (chiến tranh, đình công, loại A/B) thì chi phí mua bảo hiểm bổ sung do NGƯỜI MUA chịu.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 23"
    ]
  },
  {
    "id": "q-gdtmqt-330",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Địa điểm giao hàng trong DAP",
    "title": "Câu 300: Bán hàng theo điều kiện DAP, Incoterms 2010 không đồng nghĩa với việc:",
    "content": "Bán hàng theo điều kiện DAP, Incoterms 2010 không đồng nghĩa với việc:",
    "options": [
      "Địa điểm giao hàng nằm ở nước xuất khẩu",
      "Người mua chịu chi phí trong quá trình dỡ hàng",
      "Người mua phải làm thủ tục hải quan nhập khẩu",
      "Giá hàng hóa sẽ cao hơn so với khi bán theo điều kiện CPT"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Địa điểm giao hàng nằm ở nước xuất khẩu",
    "legalGround": "Incoterms® 2010 — Địa điểm giao hàng trong DAP",
    "explanation": "Phát biểu A không đúng với DAP: Địa điểm giao hàng theo DAP nằm ở nước NHẬP KHẨU (nơi đến quy định), không phải ở nước xuất khẩu.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 24"
    ]
  },
  {
    "id": "q-gdtmqt-331",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "So sánh Incoterms 2010 và Incoterms 2000 — DAP thay thế DAF, DES, DDU",
    "title": "Câu 301: Điều kiện DAP, Incoterms 2010 không thể thay thế cho điều kiện nào của Incoterms 2000?",
    "content": "Điều kiện DAP, Incoterms 2010 không thể thay thế cho điều kiện nào của Incoterms 2000?",
    "options": [
      "DES",
      "DEQ",
      "DAF",
      "DDU"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "DEQ",
    "legalGround": "So sánh Incoterms 2010 và Incoterms 2000 — DAP thay thế DAF, DES, DDU",
    "explanation": "DAP (giao chưa dỡ hàng) thay thế cho DAF, DES và DDU của Incoterms 2000; DAP KHÔNG thay thế cho DEQ (vì DEQ yêu cầu dỡ hàng -> được thay bằng DAT/DPU).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 25"
    ]
  },
  {
    "id": "q-gdtmqt-332",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "true_false",
    "lawReference": "Incoterms® 2010/2020 — Thuế VAT trong DDP",
    "title": "Câu 302: Nếu không có thỏa thuận khác, người bán DDP phải nộp thuế VAT nhập khẩu.",
    "content": "Nếu không có thỏa thuận khác, người bán DDP phải nộp thuế VAT nhập khẩu.",
    "correctBool": true,
    "legalGround": "Incoterms® 2010/2020 — Thuế VAT trong DDP",
    "explanation": "Đúng. Nếu không có thỏa thuận loại trừ riêng trong hợp đồng, nghĩa vụ nộp thuế nhập khẩu trong DDP bao gồm cả thuế giá trị gia tăng (VAT) hàng nhập khẩu.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 26"
    ]
  },
  {
    "id": "q-gdtmqt-333",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Giới hạn phạm vi điều chỉnh",
    "title": "Câu 303: Khi soạn thảo hợp đồng, không nên quy định: “Các vấn đề chưa được làm rõ trong hợp đồng này sẽ giải thích theo Incoterms 2010” vì:",
    "content": "Khi soạn thảo hợp đồng, không nên quy định: “Các vấn đề chưa được làm rõ trong hợp đồng này sẽ giải thích theo Incoterms 2010” vì:",
    "options": [
      "Incoterms 2010 chưa được sử dụng phổ biến",
      "Incoterms có thể trái với luật điều chỉnh HĐ",
      "Incoterms không điều chỉnh tất cả mọi vấn đề của hợp đồng",
      "Incoterms chưa được một số quốc gia chấp nhận và sử dụng"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Incoterms không điều chỉnh tất cả mọi vấn đề của hợp đồng",
    "legalGround": "Incoterms® — Giới hạn phạm vi điều chỉnh",
    "explanation": "Không nên quy định dẫn chiếu chung như vậy vì Incoterms không điều chỉnh tất cả mọi vấn đề của hợp đồng (không giải quyết thanh toán, quyền sở hữu, bồi thường thiệt hại, bất khả kháng, luật giải quyết tranh chấp...).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 15"
    ]
  },
  {
    "id": "q-gdtmqt-334",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms 2010 vs 2000 — DAP vs DEQ",
    "title": "Câu 304: Điều kiện DAP, Incoterms 2010 không thay thế cho điều kiện nào trong Incoterms 2000?",
    "content": "Điều kiện DAP, Incoterms 2010 không thay thế cho điều kiện nào trong Incoterms 2000?",
    "options": [
      "DEQ",
      "DAF",
      "DDU",
      "DES"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "DEQ",
    "legalGround": "Incoterms 2010 vs 2000 — DAP vs DEQ",
    "explanation": "DAP thay thế cho DAF, DES, DDU; không thay thế cho DEQ (vì DEQ có nghĩa vụ dỡ hàng -> do DAT thay thế).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 16"
    ]
  },
  {
    "id": "q-gdtmqt-335",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Thuật ngữ viết tắt CFR (Cost and Freight)",
    "title": "Câu 305: “C” trong điều kiện CFR, Incoterms 2010 được hiểu là:",
    "content": "“C” trong điều kiện CFR, Incoterms 2010 được hiểu là:",
    "options": [
      "Giá hàng",
      "Cước phí vận tải",
      "Tùy từng trường hợp"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Giá hàng",
    "legalGround": "Thuật ngữ viết tắt CFR (Cost and Freight)",
    "explanation": "Trong CFR (Cost and Freight), chữ \"C\" là Cost (Giá hàng/Tiền hàng), còn chữ \"F\" là Freight (Cước phí vận tải biển).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 17"
    ]
  },
  {
    "id": "q-gdtmqt-336",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010/2020 — Nghĩa vụ dỡ hàng trong DDP",
    "title": "Câu 306: Trong điều kiện DDP, Incoterms 2010, người bán không có nghĩa vụ:",
    "content": "Trong điều kiện DDP, Incoterms 2010, người bán không có nghĩa vụ:",
    "options": [
      "Chuyên chở hàng hóa tới địa điểm giao hàng quy định",
      "Thông quan nhập khẩu cho hàng hóa",
      "Dỡ hàng tại địa điểm giao hàng quy định",
      "Người bán phải thực hiện tất cả các nghĩa vụ trên"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Dỡ hàng tại địa điểm giao hàng quy định",
    "legalGround": "Incoterms® 2010/2020 — Nghĩa vụ dỡ hàng trong DDP",
    "explanation": "Theo DDP, người bán phải vận chuyển hàng đến đích và làm thủ tục thông quan nhập khẩu, nhưng KHÔNG có nghĩa vụ dỡ hàng xuống khỏi phương tiện vận tải tại địa điểm giao hàng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 19"
    ]
  },
  {
    "id": "q-gdtmqt-337",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "true_false",
    "lawReference": "Incoterms® 2010 — Chi phí dỡ hàng trong CIF",
    "title": "Câu 307: Người bán chịu chi phí dỡ hàng nếu bán hàng theo điều kiện CIF, Incoterms 2010.",
    "content": "Người bán chịu chi phí dỡ hàng nếu bán hàng theo điều kiện CIF, Incoterms 2010.",
    "correctBool": false,
    "legalGround": "Incoterms® 2010 — Chi phí dỡ hàng trong CIF",
    "explanation": "Sai. Theo CIF, người bán chỉ bắt buộc chịu chi phí đưa hàng tới cảng đến; người bán không mặc nhiên chịu chi phí dỡ hàng trừ khi chi phí đó đã nằm trong hợp đồng vận tải (như tàu chợ).",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 20"
    ]
  },
  {
    "id": "q-gdtmqt-338",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Nghĩa vụ bảo hiểm trong CIP",
    "title": "Câu 308: Theo điều kiện CIP, Incoterms 2010, người bán có nghĩa vụ:",
    "content": "Theo điều kiện CIP, Incoterms 2010, người bán có nghĩa vụ:",
    "options": [
      "Người bán sẽ mua bảo hiểm theo điều kiện bảo hiểm tối thiểu",
      "Người bán sẽ chịu rủi ro và chi phí trong quá trình chuyên chở",
      "Người bán sẽ chịu chi phí mua bảo hiểm bổ sung nếu người mua yêu cầu",
      "A và B đúng"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Người bán sẽ mua bảo hiểm theo điều kiện bảo hiểm tối thiểu",
    "legalGround": "Incoterms® 2010 — Nghĩa vụ bảo hiểm trong CIP",
    "explanation": "Theo CIP Incoterms 2010, người bán chỉ có nghĩa vụ mua bảo hiểm ở mức tối thiểu (Điều kiện C, 110%). (B sai vì rủi ro chuyển ở nước đi; C sai vì người mua trả phí BH bổ sung). Lưu ý: Sang Incoterms 2020, CIP nâng lên mức tối đa Điều kiện A.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 21"
    ]
  },
  {
    "id": "q-gdtmqt-339",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Sắp xếp nghĩa vụ người bán giảm dần",
    "title": "Câu 309: Hãy sắp xếp các điều kiện Incoterms 2010 sao cho nghĩa vụ của người bán giảm dần:",
    "content": "Hãy sắp xếp các điều kiện Incoterms 2010 sao cho nghĩa vụ của người bán giảm dần:",
    "options": [
      "CIF, CFR, CIP, CPT",
      "CIP, CPT, FCA, EXW",
      "FCA, CPT, CIP, CIF",
      "FAS, FOB, CFR, CIF"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "CIP, CPT, FCA, EXW",
    "legalGround": "Incoterms® 2010 — Sắp xếp nghĩa vụ người bán giảm dần",
    "explanation": "Nghĩa vụ người bán giảm dần: CIP (giao carrier + cước + bảo hiểm) > CPT (giao carrier + cước) > FCA (giao carrier + HQ XK) > EXW (giao tại xưởng).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 22"
    ]
  },
  {
    "id": "q-gdtmqt-340",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Nhóm điều kiện người mua thuê vận tải",
    "title": "Câu 310: Trong nhóm điều kiện nào sau đây của Incoterms 2010, người mua có nghĩa vụ vận tải?",
    "content": "Trong nhóm điều kiện nào sau đây của Incoterms 2010, người mua có nghĩa vụ vận tải?",
    "options": [
      "Nhóm E",
      "Nhóm F",
      "Nhóm C",
      "Nhóm D"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Nhóm F",
    "legalGround": "Incoterms® 2010 — Nhóm điều kiện người mua thuê vận tải",
    "explanation": "Trong Nhóm F (FCA, FAS, FOB), người mua có nghĩa vụ ký hợp đồng vận tải chặng chính (B3a).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 24"
    ]
  },
  {
    "id": "q-gdtmqt-341",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "true_false",
    "lawReference": "Incoterms® 2010 — Chứng từ điện tử",
    "title": "Câu 311: Theo Incoterms 2010, tất cả các loại chứng từ đều được phép phát hành dưới dạng điện tử.",
    "content": "Theo Incoterms 2010, tất cả các loại chứng từ đều được phép phát hành dưới dạng điện tử.",
    "correctBool": true,
    "legalGround": "Incoterms® 2010 — Chứng từ điện tử",
    "explanation": "Đúng. Incoterms 2010 cho phép mọi chứng từ đều có thể thay thế bằng thông điệp dữ liệu điện tử tương đương nếu các bên thỏa thuận hoặc theo tập quán.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 27"
    ]
  },
  {
    "id": "q-gdtmqt-342",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Bản chất pháp lý",
    "title": "Câu 312: Incoterms 2010 là:",
    "content": "Incoterms 2010 là:",
    "options": [
      "Điều ước quốc tế",
      "Tập quán thương mại quốc tế",
      "Án lệ",
      "Hợp đồng tiêu chuẩn"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Tập quán thương mại quốc tế",
    "legalGround": "Incoterms® — Bản chất pháp lý",
    "explanation": "Incoterms 2010 là bộ tập quán thương mại quốc tế do ICC soạn thảo và ban hành.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 14"
    ]
  },
  {
    "id": "q-gdtmqt-343",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Kỹ thuật soạn thảo điều khoản luật áp dụng",
    "title": "Câu 313: Khi soạn thảo hợp đồng, các bên quy định: “Các vấn đề chưa được làm rõ trong hợp đồng này sẽ giải thích theo Incoterms 2010”.",
    "content": "Khi soạn thảo hợp đồng, các bên quy định: “Các vấn đề chưa được làm rõ trong hợp đồng này sẽ giải thích theo Incoterms 2010”.",
    "options": [
      "Quy định như vậy là hợp lý",
      "Quy định như vậy là chưa hợp lý"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Quy định như vậy là chưa hợp lý",
    "legalGround": "Incoterms® — Kỹ thuật soạn thảo điều khoản luật áp dụng",
    "explanation": "Quy định như vậy là CHƯA HỢP LÝ vì Incoterms không phải là luật điều chỉnh hợp đồng và không giải quyết nhiều vấn đề trọng yếu (vi phạm hợp đồng, chuyển quyền sở hữu, thanh toán, bất khả kháng...).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 15"
    ]
  },
  {
    "id": "q-gdtmqt-344",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms 2010 vs 2000 — DAT thay thế DEQ",
    "title": "Câu 314: Điều kiện DAT, Incoterms 2010 có thể thay thế cho điều kiện nào trong Incoterms 2000?",
    "content": "Điều kiện DAT, Incoterms 2010 có thể thay thế cho điều kiện nào trong Incoterms 2000?",
    "options": [
      "DEQ",
      "DAF",
      "DDU",
      "DES"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "DEQ",
    "legalGround": "Incoterms 2010 vs 2000 — DAT thay thế DEQ",
    "explanation": "DAT (Delivered at Terminal) thay thế cho DEQ (Delivered Ex Quay) của Incoterms 2000 vì cùng yêu cầu người bán dỡ hàng tại bến/cảng đến.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 16"
    ]
  },
  {
    "id": "q-gdtmqt-345",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Thuật ngữ viết tắt CPT (Carriage Paid To)",
    "title": "Câu 315: “C” trong điều kiện CPT, Incoterms 2010 được hiểu là:",
    "content": "“C” trong điều kiện CPT, Incoterms 2010 được hiểu là:",
    "options": [
      "Giá hàng",
      "Cước phí vận tải",
      "Tùy từng trường hợp"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Cước phí vận tải",
    "legalGround": "Thuật ngữ viết tắt CPT (Carriage Paid To)",
    "explanation": "Trong CPT (Carriage Paid To), chữ \"C\" là Carriage (Cước phí vận tải), khác với \"C\" trong CFR/CIF là Cost (Tiền hàng).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 17"
    ]
  },
  {
    "id": "q-gdtmqt-346",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010/2020 — Phương thức giao hàng trong CIP",
    "title": "Câu 316: Trong điều kiện CIP, Incoterms 2010, người bán giao hàng như thế nào?",
    "content": "Trong điều kiện CIP, Incoterms 2010, người bán giao hàng như thế nào?",
    "options": [
      "Giao lên PTVT do người mua chỉ định",
      "Giao lên PTVT do người bán chỉ định",
      "Giao cho người chuyên chở do người bán chỉ định",
      "Giao cho người chuyên chở do người mua chỉ định"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Giao cho người chuyên chở do người bán chỉ định",
    "legalGround": "Incoterms® 2010/2020 — Phương thức giao hàng trong CIP",
    "explanation": "Trong CIP (và CPT), người bán hoàn thành nghĩa vụ giao hàng khi giao hàng cho người chuyên chở do CHÍNH NGƯỜI BÁN chỉ định (thuê) tại nơi đi.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 19"
    ]
  },
  {
    "id": "q-gdtmqt-347",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "true_false",
    "lawReference": "Incoterms® 2010/2020 — Chi phí xếp hàng trong FOB",
    "title": "Câu 317: Người bán chịu chi phí xếp hàng lên tàu nếu bán hàng theo điều kiện FOB, Incoterms 2010.",
    "content": "Người bán chịu chi phí xếp hàng lên tàu nếu bán hàng theo điều kiện FOB, Incoterms 2010.",
    "correctBool": true,
    "legalGround": "Incoterms® 2010/2020 — Chi phí xếp hàng trong FOB",
    "explanation": "Đúng. Theo FOB, người bán chịu mọi chi phí và rủi ro cho đến khi hàng đã được xếp an toàn lên tàu tại cảng bốc hàng quy định.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 20"
    ]
  },
  {
    "id": "q-gdtmqt-348",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010/2020 — Địa điểm xếp hàng cụ thể trong FOB (A4/A2)",
    "title": "Câu 318: Theo điều kiện FOB, Incoterms 2010, nếu người mua không chỉ rõ địa điểm xếp hàng cụ thể:",
    "content": "Theo điều kiện FOB, Incoterms 2010, nếu người mua không chỉ rõ địa điểm xếp hàng cụ thể:",
    "options": [
      "Người bán sẽ lựa chọn địa điểm phù hợp nhất tại cảng xếp hàng",
      "Người bán có thể chuyển giao rủi ro sớm",
      "A và B đúng",
      "A và B sai"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Người bán sẽ lựa chọn địa điểm phù hợp nhất tại cảng xếp hàng",
    "legalGround": "Incoterms® 2010/2020 — Địa điểm xếp hàng cụ thể trong FOB (A4/A2)",
    "explanation": "Theo FOB, nếu người mua không chỉ rõ điểm xếp hàng cụ thể tại cảng xếp hàng quy định, người bán có quyền lựa chọn điểm phù hợp nhất với mục đích của mình (A). Không làm chuyển rủi ro sớm nếu người mua vẫn chỉ định tàu kịp thời.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 21"
    ]
  },
  {
    "id": "q-gdtmqt-349",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Nghĩa vụ giảm dần của người mua",
    "title": "Câu 319: Hãy sắp xếp các điều kiện Incoterms 2010 theo nghĩa vụ giảm dần của người mua:",
    "content": "Hãy sắp xếp các điều kiện Incoterms 2010 theo nghĩa vụ giảm dần của người mua:",
    "options": [
      "CIF, CFR, CIP, CPT",
      "DAP, CPT, FCA, EXW",
      "FCA, CPT, CIP, CIF",
      "FAS, FOB, CFR, CIF"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "FAS, FOB, CFR, CIF",
    "legalGround": "Incoterms® 2010 — Nghĩa vụ giảm dần của người mua",
    "explanation": "Nghĩa vụ của người mua giảm dần tương ứng với nghĩa vụ của người bán tăng dần: FAS -> FOB -> CFR -> CIF.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 22"
    ]
  },
  {
    "id": "q-gdtmqt-350",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Mức bảo hiểm mặc định của CIF",
    "title": "Câu 320: Hàng hóa được mua bán theo điều kiện CIF Incoterms 2010, nếu trong hợp đồng mua bán không quy định gì về mua bảo hiểm, người xuất khẩu sẽ mua bảo hiểm theo điều kiện:",
    "content": "Hàng hóa được mua bán theo điều kiện CIF Incoterms 2010, nếu trong hợp đồng mua bán không quy định gì về mua bảo hiểm, người xuất khẩu sẽ mua bảo hiểm theo điều kiện:",
    "options": [
      "A ICC 1982",
      "C ICC 1982",
      "B ICC 1982",
      "Không câu nào đúng"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "C ICC 1982",
    "legalGround": "Incoterms® 2010 — Mức bảo hiểm mặc định của CIF",
    "explanation": "Nếu hợp đồng không quy định khác, người bán CIF Incoterms 2010 chỉ phải mua bảo hiểm tối thiểu theo điều kiện C (ICC 1982 hoặc ICC 2009).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Midterm Cô Ngà — MCQs — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-351",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010/2020 — Trách nhiệm tối đa của người bán",
    "title": "Câu 321: Trong TMQT, người bán chịu trách nhiệm tối đa theo điều kiện nào của Incoterms 2010?",
    "content": "Trong TMQT, người bán chịu trách nhiệm tối đa theo điều kiện nào của Incoterms 2010?",
    "options": [
      "EXW",
      "DDP",
      "FCA",
      "Không câu nào đúng"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "DDP",
    "legalGround": "Incoterms® 2010/2020 — Trách nhiệm tối đa của người bán",
    "explanation": "DDP (Delivered Duty Paid) là điều kiện người bán chịu trách nhiệm tối đa (vận chuyển đến đích, chịu rủi ro suốt hành trình, thông quan nhập khẩu và nộp thuế NK).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Midterm Cô Ngà — MCQs — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-352",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010/2020 — Phân nhóm theo phương thức vận tải",
    "title": "Câu 322: Incoterms (ICC) chia làm:",
    "content": "Incoterms (ICC) chia làm:",
    "options": [
      "02 nhóm",
      "04 nhóm",
      "03 nhóm",
      "Không câu nào đúng"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "02 nhóm",
    "legalGround": "Incoterms® 2010/2020 — Phân nhóm theo phương thức vận tải",
    "explanation": "Từ Incoterms 2010 và 2020, ICC chia 11 quy tắc thành 02 nhóm dựa trên phương thức vận tải: (1) Áp dụng cho mọi phương thức vận tải (7 quy tắc) và (2) Chỉ áp dụng cho vận tải biển & thủy nội địa (4 quy tắc). (Lưu ý: Incoterms 2000 chia thành 4 nhóm E-F-C-D).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Midterm Cô Ngà — MCQs — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-353",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Khái niệm \"On Board\" & Tập quán cảng",
    "title": "Câu 323: Thế nào là \"đặt\" hàng \"lên tàu\" (on board) trong FOB, CFR và CIF?",
    "content": "Thế nào là \"đặt\" hàng \"lên tàu\" (on board) trong FOB, CFR và CIF?",
    "options": [
      "Hàng hóa được coi là \"lên tàu\" khi nằm dưới móc cẩu của tàu.",
      "Hàng hóa được giao lên tàu ngay khi vừa chạm mặt boong tàu lần đầu.",
      "Tập quán cảng, tính chất hàng hóa và loại tàu có thể quyết định cách thức hàng hóa được giao lên tàu.",
      "Tất cả các đáp án trên đều sai."
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Tập quán cảng, tính chất hàng hóa và loại tàu có thể quyết định cách thức hàng hóa được giao lên tàu.",
    "legalGround": "Incoterms® 2020 — Khái niệm \"On Board\" & Tập quán cảng",
    "explanation": "Tập quán cảng (port customs), tính chất hàng hóa và loại tàu có thể quyết định cách thức thực hiện việc giao hàng \"on board\" tại cảng xếp hàng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Final K60CLC5 — Part I. Multiple Choice (24 Questions) — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-354",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Bảo hiểm trong CIF (A5)",
    "title": "Câu 324: Mức bảo hiểm và số tiền bảo hiểm tối thiểu phải mua trong giao dịch CIF Incoterms® 2020 là gì?",
    "content": "Mức bảo hiểm và số tiền bảo hiểm tối thiểu phải mua trong giao dịch CIF Incoterms® 2020 là gì?",
    "options": [
      "Bảo hiểm điều kiện tối thiểu cho 90% giá trị hợp đồng",
      "Bảo hiểm mọi rủi ro (All Risks) cho 90% giá trị hợp đồng",
      "Bảo hiểm điều kiện tối thiểu cho 110% giá trị hợp đồng",
      "Bảo hiểm mọi rủi ro (All Risks) cho 110% giá trị hợp đồng"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Bảo hiểm điều kiện tối thiểu cho 110% giá trị hợp đồng",
    "legalGround": "Incoterms® 2020 — Bảo hiểm trong CIF (A5)",
    "explanation": "CIF Incoterms® 2020 giữ nguyên yêu cầu bảo hiểm mức tối thiểu (Institute Cargo Clauses C — Minimum cover) với số tiền bảo hiểm tối thiểu bằng 110% giá hợp đồng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Final K60CLC5 — Part I. Multiple Choice (24 Questions) — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-361",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Rủi ro do người mua không thông quan NK trong DAP (B3/B7/B9)",
    "title": "Câu 325: Một người mua ở Hà Nội, Việt Nam mua hàng từ Quảng Tây, Trung Quốc theo hợp đồng dẫn chiếu điều kiện DAP Hà Nội, Việt Nam Incoterms 2020. Trong quá trình vận chuyển, hàng bị giữ lại tại cửa khẩu Lào Cai, Việt Nam do thiếu giấy phép nhập khẩu. Các chi phí lưu kho ngoại quan phát sinh trong thời gian xin giấy phép khiến hàng đến Hà Nội trễ và bị hư hỏng.\n(1) Ai chịu trách nhiệm đối với các chi phí lưu kho phát sinh?\n(2) Ai chịu trách nhiệm đối với tổn thất hàng hóa bị hư hỏng do lưu tại kho ngoại quan?",
    "content": "Một người mua ở Hà Nội, Việt Nam mua hàng từ Quảng Tây, Trung Quốc theo hợp đồng dẫn chiếu điều kiện DAP Hà Nội, Việt Nam Incoterms 2020. Trong quá trình vận chuyển, hàng bị giữ lại tại cửa khẩu Lào Cai, Việt Nam do thiếu giấy phép nhập khẩu. Các chi phí lưu kho ngoại quan phát sinh trong thời gian xin giấy phép khiến hàng đến Hà Nội trễ và bị hư hỏng.\n(1) Ai chịu trách nhiệm đối với các chi phí lưu kho phát sinh?\n(2) Ai chịu trách nhiệm đối với tổn thất hàng hóa bị hư hỏng do lưu tại kho ngoại quan?",
    "options": [
      "Người bán chịu trách nhiệm đối với mọi chi phí phát sinh và mọi tổn thất liên quan đến hàng hóa bị hư hỏng",
      "Người bán chịu trách nhiệm đối với mọi chi phí phát sinh; người mua chịu trách nhiệm đối với mọi tổn thất liên quan đến hàng hóa bị hư hỏng",
      "Người mua chịu trách nhiệm đối với mọi chi phí phát sinh; người bán chịu trách nhiệm đối với mọi tổn thất liên quan đến hàng hóa bị hư hỏng",
      "Người mua chịu trách nhiệm đối với mọi chi phí phát sinh và mọi tổn thất liên quan đến hàng hóa bị hư hỏng"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Người mua chịu trách nhiệm đối với mọi chi phí phát sinh và mọi tổn thất liên quan đến hàng hóa bị hư hỏng",
    "legalGround": "Incoterms® 2020 — Rủi ro do người mua không thông quan NK trong DAP (B3/B7/B9)",
    "explanation": "Theo DAP, người mua có nghĩa vụ thông quan nhập khẩu và xin giấy phép NK. Nếu người mua không xin được giấy phép khiến hàng bị giữ lại tại cửa khẩu Lào Cai, mọi rủi ro mất mát/hư hỏng và chi phí lưu kho ngoại quan phát sinh thêm đều do người mua chịu.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "FTU Final K60CLC5 — Part I. Multiple Choice (24 Questions) — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-362",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Thuật ngữ viết tắt",
    "title": "Câu 326: Incoterm là viết tắt của:",
    "content": "Incoterm là viết tắt của:",
    "options": [
      "International Commercial Terms",
      "International Company Terms",
      "International Commerce Terms",
      "A, B & C đều sai"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "International Commercial Terms",
    "legalGround": "Incoterms® — Thuật ngữ viết tắt",
    "explanation": "Incoterm là viết tắt của International Commercial Terms.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-363",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010/2020 — Cấu trúc 10 nhóm nghĩa vụ A1–A10 / B1–B10",
    "title": "Câu 327: Mỗi bên có bao nhiêu nhóm trách nhiệm trong quy tắc Incoterms 2010?",
    "content": "Mỗi bên có bao nhiêu nhóm trách nhiệm trong quy tắc Incoterms 2010?",
    "options": [
      "2",
      "3",
      "10",
      "8"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "10",
    "legalGround": "Incoterms® 2010/2020 — Cấu trúc 10 nhóm nghĩa vụ A1–A10 / B1–B10",
    "explanation": "Mỗi quy tắc Incoterms quy định 10 nhóm nghĩa vụ đối xứng cho người bán (A1–A10) và người mua (B1–B10).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-364",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Hàng hóa hữu hình động sản",
    "title": "Câu 328: Loại hàng hóa nào dưới đây có thể sử dụng Incoterms?",
    "content": "Loại hàng hóa nào dưới đây có thể sử dụng Incoterms?",
    "options": [
      "Mua bán phần mềm",
      "Mua bán máy tính",
      "Mua bán nhà",
      "Tất cả đều được"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Mua bán máy tính",
    "legalGround": "Incoterms® — Hàng hóa hữu hình động sản",
    "explanation": "Incoterms chỉ áp dụng cho hàng hóa hữu hình (máy tính); không áp dụng cho phần mềm (vô hình) hay nhà đất (bất động sản).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-365",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010/2020 — Tiêu chí phân loại",
    "title": "Câu 329: Việc phân loại Incoterms dựa trên:",
    "content": "Việc phân loại Incoterms dựa trên:",
    "options": [
      "Tên của quy tắc",
      "Phương thức vận tải",
      "Nơi giao hàng",
      "Tất cả đều đúng"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Phương thức vận tải",
    "legalGround": "Incoterms® 2010/2020 — Tiêu chí phân loại",
    "explanation": "Từ Incoterms 2010 trở đi, ICC phân loại 11 quy tắc thành 2 nhóm dựa trên phương thức vận tải (mọi phương thức vs chỉ đường biển/thủy nội địa).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-366",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Nội dung trọng tâm",
    "title": "Câu 330: Các điều khoản của quy tắc thương mại Incoterms quy định về:",
    "content": "Các điều khoản của quy tắc thương mại Incoterms quy định về:",
    "options": [
      "Việc thanh toán",
      "Bảo hiểm",
      "Việc giao hàng",
      "Chất lượng"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Việc giao hàng",
    "legalGround": "Incoterms® — Nội dung trọng tâm",
    "explanation": "Các điều khoản Incoterms quy định cốt lõi về điều kiện cơ sở giao hàng (địa điểm giao hàng, phân chia chi phí & rủi ro liên quan đến giao hàng).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-367",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Quy tắc DDP",
    "title": "Câu 331: Đây không phải trách nhiệm của người bán theo điều kiện DDP?",
    "content": "Đây không phải trách nhiệm của người bán theo điều kiện DDP?",
    "options": [
      "Dỡ hàng xuống từ phương tiện vận tải đến",
      "Thông quan xuất khẩu",
      "Thông quan nhập khẩu hàng hóa",
      "Đáp án khác"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Dỡ hàng xuống từ phương tiện vận tải đến",
    "legalGround": "Incoterms® — Quy tắc DDP",
    "explanation": "Người bán theo DDP KHÔNG có nghĩa vụ dỡ hàng xuống từ phương tiện vận tải đến tại nơi đến quy định.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 9"
    ]
  },
  {
    "id": "q-gdtmqt-368",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Điểm chuyển rủi ro & chi phí khác nhau (Nhóm C)",
    "title": "Câu 332: Điều kiện TM nào sau đây có điểm chuyển giao rủi ro và chi phí khác nhau?",
    "content": "Điều kiện TM nào sau đây có điểm chuyển giao rủi ro và chi phí khác nhau?",
    "options": [
      "CIF",
      "DAT",
      "EXW",
      "FCA"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "CIF",
    "legalGround": "Incoterms® — Điểm chuyển rủi ro & chi phí khác nhau (Nhóm C)",
    "explanation": "CIF (thuộc Nhóm C) có điểm chuyển giao rủi ro tại cảng đi (trên tàu) nhưng điểm chuyển giao chi phí tại cảng đến. (DAT, EXW, FCA có điểm rủi ro và chi phí trùng nhau).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-369",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Quy chuẩn dẫn chiếu địa điểm sau CFR",
    "title": "Câu 333: Cách viết điều khoản nào sau đây không đúng?",
    "content": "Cách viết điều khoản nào sau đây không đúng?",
    "options": [
      "CIP \"nơi đến quy định\" + Incoterms 2010",
      "FAS \"cảng giao hàng quy định\" + Incoterms 2010",
      "CFR \"nơi giao hàng quy định\" + Incoterms 2010",
      "FOB \"cảng giao hàng quy định\" + Incoterms 2010"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "CFR \"nơi giao hàng quy định\" + Incoterms 2010",
    "legalGround": "Incoterms® — Quy chuẩn dẫn chiếu địa điểm sau CFR",
    "explanation": "Cách viết C KHÔNG đúng: Sau CFR phải ghi tên CẢNG ĐẾN (named port of destination), không phải nơi giao hàng (named place of delivery).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 11"
    ]
  },
  {
    "id": "q-gdtmqt-370",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Quy chuẩn dẫn chiếu địa điểm",
    "title": "Câu 334: Cách viết điều khoản nào dưới đây đúng?",
    "content": "Cách viết điều khoản nào dưới đây đúng?",
    "options": [
      "CIP \"nơi đến quy định\" + Incoterms 2010",
      "FAS \"cảng giao hàng quy định\" + Incoterms 2010",
      "FOB \"cảng giao hàng quy định\" + Incoterms 2010",
      "Tất cả các phương án trên đều đúng"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Tất cả các phương án trên đều đúng",
    "legalGround": "Incoterms® — Quy chuẩn dẫn chiếu địa điểm",
    "explanation": "Tất cả các phương án trên đều đúng: Cả CIP + nơi đến quy định, FAS + cảng giao hàng quy định, và FOB + cảng giao hàng quy định đều đúng chuẩn ICC.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 12"
    ]
  },
  {
    "id": "q-gdtmqt-371",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Ngoại lệ đối tượng áp dụng",
    "title": "Câu 335: Loại hàng hóa nào có thể sử dụng Incoterms trong mua bán?",
    "content": "Loại hàng hóa nào có thể sử dụng Incoterms trong mua bán?",
    "options": [
      "Bản quyền bằng sáng chế",
      "Nhà đất",
      "Điện",
      "Không loại nào"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Không loại nào",
    "legalGround": "Incoterms® — Ngoại lệ đối tượng áp dụng",
    "explanation": "Không loại nào dùng được Incoterms: Bản quyền bằng sáng chế (tài sản vô hình), nhà đất (bất động sản), điện năng đều không thuộc phạm vi áp dụng của Incoterms.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 13"
    ]
  },
  {
    "id": "q-gdtmqt-372",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Quy tắc FOB",
    "title": "Câu 336: Điều khoản nào dưới đây là phù hợp nhất khi quy định người bán giao hàng bằng cách đặt hàng an toàn trên tàu chỉ định bởi người mua tại cảng xếp dỡ?",
    "content": "Điều khoản nào dưới đây là phù hợp nhất khi quy định người bán giao hàng bằng cách đặt hàng an toàn trên tàu chỉ định bởi người mua tại cảng xếp dỡ?",
    "options": [
      "FOB",
      "CFR",
      "CPT",
      "DAP"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "FOB",
    "legalGround": "Incoterms® — Quy tắc FOB",
    "explanation": "FOB (Free On Board) quy định người bán giao hàng bằng cách đặt hàng an toàn trên tàu do người mua chỉ định tại cảng xếp hàng quy định.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 14"
    ]
  },
  {
    "id": "q-gdtmqt-373",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Nghĩa vụ mua bảo hiểm của người bán",
    "title": "Câu 337: Điều khoản nào trong Incoterms quy định người bán phải mua bảo hiểm?",
    "content": "Điều khoản nào trong Incoterms quy định người bán phải mua bảo hiểm?",
    "options": [
      "CIP",
      "CIF",
      "CFR",
      "A & B"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "A & B",
    "legalGround": "Incoterms® — Nghĩa vụ mua bảo hiểm của người bán",
    "explanation": "Cả CIP và CIF đều bắt buộc người bán phải mua bảo hiểm cho hàng hóa vì lợi ích của người mua -> A & B.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 16"
    ]
  },
  {
    "id": "q-gdtmqt-374",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Địa điểm giao hàng & chuyển rủi ro FOB",
    "title": "Câu 338: Điều khoản giao hàng quy định thời hạn giao hàng là ngày 13/10/2018. Địa điểm giao hàng: cảng đi Cát Lái, TP.HCM; cảng đến Rotterdam, Hà Lan.\n\nYêu cầu (17.1): Ngày 13/10/2018, hàng hóa sẽ ở đâu theo điều kiện FOB Cảng Cát Lái, Incoterms 2010?",
    "content": "Điều khoản giao hàng quy định thời hạn giao hàng là ngày 13/10/2018. Địa điểm giao hàng: cảng đi Cát Lái, TP.HCM; cảng đến Rotterdam, Hà Lan.\n\nYêu cầu (17.1): Ngày 13/10/2018, hàng hóa sẽ ở đâu theo điều kiện FOB Cảng Cát Lái, Incoterms 2010?",
    "options": [
      "Cảng Cát Lái",
      "Rotterdam, Hà Lan",
      "Cả A & B",
      "TP. Hồ Chí Minh"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Cảng Cát Lái",
    "legalGround": "Incoterms® 2010 — Địa điểm giao hàng & chuyển rủi ro FOB",
    "explanation": "Theo FOB Cat Lai Port, điểm giao hàng và chuyển rủi ro là tại Cảng Cát Lái (Cat Lai port), nên ngày giao hàng 13/10/2018 hàng ở Cảng Cát Lái.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 17 (Ý 17.1)"
    ]
  },
  {
    "id": "q-gdtmqt-375",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Địa điểm chuyển rủi ro CFR",
    "title": "Câu 339: Điều khoản giao hàng quy định thời hạn giao hàng là ngày 13/10/2018. Địa điểm giao hàng: cảng đi Cát Lái, TP.HCM; cảng đến Rotterdam, Hà Lan.\n\nYêu cầu (17.2): Theo điều kiện CFR Cảng Rotterdam, Incoterms 2010, ngày 13/10/2018 hàng hóa sẽ ở đâu?",
    "content": "Điều khoản giao hàng quy định thời hạn giao hàng là ngày 13/10/2018. Địa điểm giao hàng: cảng đi Cát Lái, TP.HCM; cảng đến Rotterdam, Hà Lan.\n\nYêu cầu (17.2): Theo điều kiện CFR Cảng Rotterdam, Incoterms 2010, ngày 13/10/2018 hàng hóa sẽ ở đâu?",
    "options": [
      "Cảng Cát Lái",
      "Rotterdam, Hà Lan",
      "Cảng Rotterdam, Hà Lan",
      "TP. Hồ Chí Minh"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Cảng Cát Lái",
    "legalGround": "Incoterms® 2010 — Địa điểm chuyển rủi ro CFR",
    "explanation": "Theo CFR Rotterdam Port, cảng giao hàng và chuyển rủi ro vẫn nằm ở cảng bốc hàng (Cat Lai port), nên vào ngày giao hàng 13/10/2018 hàng được xếp lên tàu tại Cảng Cát Lái.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 17 (Ý 17.2)"
    ]
  },
  {
    "id": "q-gdtmqt-376",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Địa điểm chuyển rủi ro DAT",
    "title": "Câu 340: Điều khoản giao hàng quy định thời hạn giao hàng là ngày 13/10/2018. Địa điểm giao hàng: cảng đi Cát Lái, TP.HCM; cảng đến Rotterdam, Hà Lan.\n\nYêu cầu (17.3): Theo điều kiện DAT Cảng Rotterdam, Incoterms 2010, ngày 13/10/2018 hàng hóa sẽ ở đâu?",
    "content": "Điều khoản giao hàng quy định thời hạn giao hàng là ngày 13/10/2018. Địa điểm giao hàng: cảng đi Cát Lái, TP.HCM; cảng đến Rotterdam, Hà Lan.\n\nYêu cầu (17.3): Theo điều kiện DAT Cảng Rotterdam, Incoterms 2010, ngày 13/10/2018 hàng hóa sẽ ở đâu?",
    "options": [
      "Cảng Cát Lái",
      "Rotterdam, Hà Lan",
      "Cảng Rotterdam, Hà Lan",
      "TP. Hồ Chí Minh"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Cảng Rotterdam, Hà Lan",
    "legalGround": "Incoterms® 2010 — Địa điểm chuyển rủi ro DAT",
    "explanation": "Theo DAT Rotterdam Port, người bán giao hàng và chuyển rủi ro tại cảng đến (Rotterdam port, Netherlands) sau khi dỡ hàng xuống bến.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 17 (Ý 17.3)"
    ]
  },
  {
    "id": "q-gdtmqt-377",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Địa điểm chuyển rủi ro CIF",
    "title": "Câu 341: Điều khoản giao hàng quy định thời hạn giao hàng là ngày 13/10/2018. Địa điểm giao hàng: cảng đi Cát Lái, TP.HCM; cảng đến Rotterdam, Hà Lan.\n\nYêu cầu (17.4): Theo điều kiện CIF Cảng Rotterdam, Incoterms 2010, ngày 13/10/2018 hàng hóa sẽ ở đâu?",
    "content": "Điều khoản giao hàng quy định thời hạn giao hàng là ngày 13/10/2018. Địa điểm giao hàng: cảng đi Cát Lái, TP.HCM; cảng đến Rotterdam, Hà Lan.\n\nYêu cầu (17.4): Theo điều kiện CIF Cảng Rotterdam, Incoterms 2010, ngày 13/10/2018 hàng hóa sẽ ở đâu?",
    "options": [
      "Cảng Cát Lái",
      "Rotterdam, Hà Lan",
      "Cảng Rotterdam, Hà Lan",
      "TP. Hồ Chí Minh"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Cảng Cát Lái",
    "legalGround": "Incoterms® 2010 — Địa điểm chuyển rủi ro CIF",
    "explanation": "Giống CFR, trong CIF Rotterdam Port, điểm giao hàng và chuyển rủi ro nằm tại cảng đi (Cat Lai port).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 17 (Ý 17.4)"
    ]
  },
  {
    "id": "q-gdtmqt-378",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Địa điểm chuyển rủi ro DDP",
    "title": "Câu 342: Điều khoản giao hàng quy định thời hạn giao hàng là ngày 13/10/2018. Địa điểm giao hàng: cảng đi Cát Lái, TP.HCM; cảng đến Rotterdam, Hà Lan.\n\nYêu cầu (17.5): Theo điều kiện DDP Kho của người mua, Incoterms 2010, ngày 13/10/2018 hàng hóa sẽ ở đâu?",
    "content": "Điều khoản giao hàng quy định thời hạn giao hàng là ngày 13/10/2018. Địa điểm giao hàng: cảng đi Cát Lái, TP.HCM; cảng đến Rotterdam, Hà Lan.\n\nYêu cầu (17.5): Theo điều kiện DDP Kho của người mua, Incoterms 2010, ngày 13/10/2018 hàng hóa sẽ ở đâu?",
    "options": [
      "Cảng Cát Lái",
      "Kho của người mua",
      "Cảng Rotterdam, Hà Lan",
      "TP. Hồ Chí Minh"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Kho của người mua",
    "legalGround": "Incoterms® 2010 — Địa điểm chuyển rủi ro DDP",
    "explanation": "Theo DDP Kho của người mua, người bán giao hàng và chuyển rủi ro tại kho của người mua.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 17 (Ý 17.5)"
    ]
  },
  {
    "id": "q-gdtmqt-379",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Chọn điều kiện FCA cho vận tải hàng không",
    "title": "Câu 343: Nhà XK là công ty thủy sản Newwind ở Hải Phòng, Việt Nam và nhà NK là công ty Meshesi ở Michigan, Mỹ. Hàng hóa là 5 container tôm hùm. Lựa chọn điều kiện thương mại cho các trường hợp sau:\n\nYêu cầu (18.1): Người XK hoàn thành nghĩa vụ sau khi thông quan XK và giao cho người chuyên chở do nhà NK chỉ định tại Cảng hàng không quốc tế Cát Bi, Hải Phòng, Việt Nam:",
    "content": "Nhà XK là công ty thủy sản Newwind ở Hải Phòng, Việt Nam và nhà NK là công ty Meshesi ở Michigan, Mỹ. Hàng hóa là 5 container tôm hùm. Lựa chọn điều kiện thương mại cho các trường hợp sau:\n\nYêu cầu (18.1): Người XK hoàn thành nghĩa vụ sau khi thông quan XK và giao cho người chuyên chở do nhà NK chỉ định tại Cảng hàng không quốc tế Cát Bi, Hải Phòng, Việt Nam:",
    "options": [
      "FCA Công ty Newwind, TP. Hải Phòng, Việt Nam, Incoterms 2010",
      "FCA Sân bay Cát Bi, TP. Hải Phòng, Việt Nam, Incoterms 2010",
      "CPT Công ty Newwind, TP. Hải Phòng, Việt Nam, Incoterms 2010",
      "CPT Michigan, Mỹ, Incoterms 2010"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "FCA Sân bay Cát Bi, TP. Hải Phòng, Việt Nam, Incoterms 2010",
    "legalGround": "Incoterms® 2010 — Chọn điều kiện FCA cho vận tải hàng không",
    "explanation": "Giao cho người chuyên chở do người mua chỉ định tại sân bay Cát Bi sau khi thông quan XK -> FCA Cat Bi airport, Hai Phong city, Vietnam, Incoterms 2010.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 18 (Ý 18.1)"
    ]
  },
  {
    "id": "q-gdtmqt-380",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Chọn điều kiện DDP",
    "title": "Câu 344: Nhà XK là công ty thủy sản Newwind ở Hải Phòng, Việt Nam và nhà NK là công ty Meshesi ở Michigan, Mỹ. Hàng hóa là 5 container tôm hùm. Lựa chọn điều kiện thương mại cho các trường hợp sau:\n\nYêu cầu (18.2): Newwind hoàn thành trách nhiệm khi giao hàng đã thông quan NK tới nhà máy của Meshesi ở Michigan, Mỹ:",
    "content": "Nhà XK là công ty thủy sản Newwind ở Hải Phòng, Việt Nam và nhà NK là công ty Meshesi ở Michigan, Mỹ. Hàng hóa là 5 container tôm hùm. Lựa chọn điều kiện thương mại cho các trường hợp sau:\n\nYêu cầu (18.2): Newwind hoàn thành trách nhiệm khi giao hàng đã thông quan NK tới nhà máy của Meshesi ở Michigan, Mỹ:",
    "options": [
      "DAP Nhà máy của Meshesi tại Michigan, Mỹ, Incoterms 2010",
      "DAT Nhà máy của Meshesi tại Michigan, Mỹ, Incoterms 2010",
      "DDP Nhà máy của Meshesi tại Michigan, Mỹ, Incoterms 2010",
      "EXW Nhà máy của Meshesi tại Michigan, Mỹ, Incoterms 2010"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "DDP Nhà máy của Meshesi tại Michigan, Mỹ, Incoterms 2010",
    "legalGround": "Incoterms® 2010 — Chọn điều kiện DDP",
    "explanation": "Giao hàng đã thông quan nhập khẩu tới nhà máy của người mua tại Michigan -> DDP, Factory of Meshesi in Michigan, America, Incoterms 2010.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 18 (Ý 18.2)"
    ]
  },
  {
    "id": "q-gdtmqt-381",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Chọn điều kiện CPT cho hàng container",
    "title": "Câu 345: Nhà XK là công ty thủy sản Newwind ở Hải Phòng, Việt Nam và nhà NK là công ty Meshesi ở Michigan, Mỹ. Hàng hóa là 5 container tôm hùm. Lựa chọn điều kiện thương mại cho các trường hợp sau:\n\nYêu cầu (18.3): Newwind ký kết hợp đồng chuyên chở hàng hóa và giao hàng cho người vận tải do Newwind chỉ định từ Hải Phòng tới cảng Michigan, Mỹ:",
    "content": "Nhà XK là công ty thủy sản Newwind ở Hải Phòng, Việt Nam và nhà NK là công ty Meshesi ở Michigan, Mỹ. Hàng hóa là 5 container tôm hùm. Lựa chọn điều kiện thương mại cho các trường hợp sau:\n\nYêu cầu (18.3): Newwind ký kết hợp đồng chuyên chở hàng hóa và giao hàng cho người vận tải do Newwind chỉ định từ Hải Phòng tới cảng Michigan, Mỹ:",
    "options": [
      "CPT Cảng Michigan, Mỹ, Incoterms 2010",
      "CIP Cảng Michigan, Mỹ, Incoterms 2010",
      "FCA Cảng Michigan, Mỹ, Incoterms 2010",
      "CIF Cảng Michigan, Mỹ, Incoterms 2010"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "CPT Cảng Michigan, Mỹ, Incoterms 2010",
    "legalGround": "Incoterms® 2010 — Chọn điều kiện CPT cho hàng container",
    "explanation": "Hàng đóng container (5 container tôm hùm), người bán ký hợp đồng vận tải và giao cho người vận tải do mình chỉ định (không nêu mua bảo hiểm) -> CPT Michigan Port, America, Incoterms 2010.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 18 (Ý 18.3)"
    ]
  },
  {
    "id": "q-gdtmqt-382",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Chọn điều kiện DAT (dỡ hàng tại CY cảng đến)",
    "title": "Câu 346: Nhà XK là công ty thủy sản Newwind ở Hải Phòng, Việt Nam và nhà NK là công ty Meshesi ở Michigan, Mỹ. Hàng hóa là 5 container tôm hùm. Lựa chọn điều kiện thương mại cho các trường hợp sau:\n\nYêu cầu (18.4): Newwind chịu mọi rủi ro và chi phí đến khi hàng hóa được dỡ xuống tại CY, cảng Michigan, Mỹ:",
    "content": "Nhà XK là công ty thủy sản Newwind ở Hải Phòng, Việt Nam và nhà NK là công ty Meshesi ở Michigan, Mỹ. Hàng hóa là 5 container tôm hùm. Lựa chọn điều kiện thương mại cho các trường hợp sau:\n\nYêu cầu (18.4): Newwind chịu mọi rủi ro và chi phí đến khi hàng hóa được dỡ xuống tại CY, cảng Michigan, Mỹ:",
    "options": [
      "DAP Bãi CY Cảng Michigan, Mỹ, Incoterms 2010",
      "DDP Bãi CY Cảng Michigan, Mỹ, Incoterms 2010",
      "DAT Bãi CY Cảng Michigan, Mỹ, Incoterms 2010",
      "DES Bãi CY Cảng Michigan, Mỹ, Incoterms 2010"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "DAT Bãi CY Cảng Michigan, Mỹ, Incoterms 2010",
    "legalGround": "Incoterms® 2010 — Chọn điều kiện DAT (dỡ hàng tại CY cảng đến)",
    "explanation": "Người bán chịu mọi rủi ro và chi phí đến khi hàng được dỡ xuống tại bãi CY cảng đích -> DAT, CY Michigan port, America, Incoterms 2010 (bản 2020 đổi thành DPU).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 18 (Ý 18.4)"
    ]
  },
  {
    "id": "q-gdtmqt-383",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Chọn điều kiện FCA tại nước XK",
    "title": "Câu 347: Nhà NK là công ty sợi Makalot ở Hải Phòng, VN và nhà XK là Liyang, Qingdao, Trung Quốc. Hàng hóa là 1 container máy móc y tế. Chọn điều khoản thương mại:\n\nYêu cầu (19.1): Nhà XK hết nghĩa vụ sau khi hoàn thành thủ tục XK và giao hàng cho người vận chuyển do nhà NK chỉ định:",
    "content": "Nhà NK là công ty sợi Makalot ở Hải Phòng, VN và nhà XK là Liyang, Qingdao, Trung Quốc. Hàng hóa là 1 container máy móc y tế. Chọn điều khoản thương mại:\n\nYêu cầu (19.1): Nhà XK hết nghĩa vụ sau khi hoàn thành thủ tục XK và giao hàng cho người vận chuyển do nhà NK chỉ định:",
    "options": [
      "FCA Cảng Cấm, TP. Hải Phòng, Việt Nam, Incoterms 2010",
      "FCA Thanh Đảo (Qingdao), Trung Quốc, Incoterms 2010",
      "CPT Cảng Cấm, TP. Hải Phòng, Việt Nam, Incoterms 2010",
      "CPT Thanh Đảo (Qingdao), Trung Quốc, Incoterms 2010"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "FCA Thanh Đảo (Qingdao), Trung Quốc, Incoterms 2010",
    "legalGround": "Incoterms® 2010 — Chọn điều kiện FCA tại nước XK",
    "explanation": "Nhà XK ở Qingdao (Trung Quốc) thông quan XK và giao hàng cho người vận chuyển do nhà NK chỉ định tại Qingdao -> FCA Qingdao, China, Incoterms 2010.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 19 (Ý 19.1)"
    ]
  },
  {
    "id": "q-gdtmqt-384",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Chọn điều kiện CIP cho hàng container có bảo hiểm",
    "title": "Câu 348: Nhà NK là công ty sợi Makalot ở Hải Phòng, VN và nhà XK là Liyang, Qingdao, Trung Quốc. Hàng hóa là 1 container máy móc y tế. Chọn điều khoản thương mại:\n\nYêu cầu (19.2): Liyang ký hợp đồng vận chuyển hàng container đã được bảo hiểm cho người vận chuyển do Liyang chỉ định từ Qingdao tới cảng Đình Vũ, Hải Phòng:",
    "content": "Nhà NK là công ty sợi Makalot ở Hải Phòng, VN và nhà XK là Liyang, Qingdao, Trung Quốc. Hàng hóa là 1 container máy móc y tế. Chọn điều khoản thương mại:\n\nYêu cầu (19.2): Liyang ký hợp đồng vận chuyển hàng container đã được bảo hiểm cho người vận chuyển do Liyang chỉ định từ Qingdao tới cảng Đình Vũ, Hải Phòng:",
    "options": [
      "CPT Cảng Đình Vũ, Hải Phòng, Incoterms 2010",
      "CIP Cảng Đình Vũ, Hải Phòng, Incoterms 2010",
      "FCA Cảng Đình Vũ, Hải Phòng, Incoterms 2010",
      "CIF Cảng Đình Vũ, Hải Phòng, Incoterms 2010"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "CIP Cảng Đình Vũ, Hải Phòng, Incoterms 2010",
    "legalGround": "Incoterms® 2010 — Chọn điều kiện CIP cho hàng container có bảo hiểm",
    "explanation": "Hàng container, người bán thuê vận chuyển và mua bảo hiểm đến cảng Đình Vũ, Hải Phòng -> CIP Dinh Vu Port, Hai Phong, Incoterms 2010.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 19 (Ý 19.2)"
    ]
  },
  {
    "id": "q-gdtmqt-385",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Chọn điều kiện DAP (người mua bốc dỡ)",
    "title": "Câu 349: Nhà NK là công ty sợi Makalot ở Hải Phòng, VN và nhà XK là Liyang, Qingdao, Trung Quốc. Hàng hóa là 1 container máy móc y tế. Chọn điều khoản thương mại:\n\nYêu cầu (19.3): Liyang chịu mọi rủi ro và chi phí đưa hàng tới bãi CY, cảng Đình Vũ, HP nhưng Makalot chịu trách nhiệm bốc dỡ:",
    "content": "Nhà NK là công ty sợi Makalot ở Hải Phòng, VN và nhà XK là Liyang, Qingdao, Trung Quốc. Hàng hóa là 1 container máy móc y tế. Chọn điều khoản thương mại:\n\nYêu cầu (19.3): Liyang chịu mọi rủi ro và chi phí đưa hàng tới bãi CY, cảng Đình Vũ, HP nhưng Makalot chịu trách nhiệm bốc dỡ:",
    "options": [
      "DAP Bãi CY Cảng Đình Vũ, Hải Phòng, Incoterms 2010",
      "DDP Bãi CY Cảng Đình Vũ, Hải Phòng, Incoterms 2010",
      "DAT Bãi CY Cảng Đình Vũ, Hải Phòng, Incoterms 2010",
      "DES Bãi CY Cảng Đình Vũ, Hải Phòng, Incoterms 2010"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "DAP Bãi CY Cảng Đình Vũ, Hải Phòng, Incoterms 2010",
    "legalGround": "Incoterms® 2010 — Chọn điều kiện DAP (người mua bốc dỡ)",
    "explanation": "Người bán chịu rủi ro và chi phí đưa hàng đến bãi CY cảng Đình Vũ nhưng người mua chịu trách nhiệm dỡ hàng -> DAP, CY Dinh Vu Port, Hai Phong, Incoterms 2010.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 19 (Ý 19.3)"
    ]
  },
  {
    "id": "q-gdtmqt-386",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Chọn điều kiện DAT (người bán dỡ hàng)",
    "title": "Câu 350: Nhà NK là công ty sợi Makalot ở Hải Phòng, VN và nhà XK là Liyang, Qingdao, Trung Quốc. Hàng hóa là 1 container máy móc y tế. Chọn điều khoản thương mại:\n\nYêu cầu (19.4): Liyang chịu hết rủi ro và chi phí cho đến khi hàng hóa được dỡ tại bãi CY, cảng Đình Vũ, HP:",
    "content": "Nhà NK là công ty sợi Makalot ở Hải Phòng, VN và nhà XK là Liyang, Qingdao, Trung Quốc. Hàng hóa là 1 container máy móc y tế. Chọn điều khoản thương mại:\n\nYêu cầu (19.4): Liyang chịu hết rủi ro và chi phí cho đến khi hàng hóa được dỡ tại bãi CY, cảng Đình Vũ, HP:",
    "options": [
      "DAP Bãi CY Cảng Đình Vũ, Hải Phòng, Incoterms 2010",
      "DDP Bãi CY Cảng Đình Vũ, Hải Phòng, Incoterms 2010",
      "DAT Bãi CY Cảng Đình Vũ, Hải Phòng, Incoterms 2010",
      "DES Bãi CY Cảng Đình Vũ, Hải Phòng, Incoterms 2010"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "DAT Bãi CY Cảng Đình Vũ, Hải Phòng, Incoterms 2010",
    "legalGround": "Incoterms® 2010 — Chọn điều kiện DAT (người bán dỡ hàng)",
    "explanation": "Người bán chịu mọi rủi ro và chi phí cho đến khi hàng được dỡ xuống tại bãi CY cảng Đình Vũ -> DAT, CY Dinh Vu Port, Hai Phong, Incoterms 2010.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 19 (Ý 19.4)"
    ]
  },
  {
    "id": "q-gdtmqt-387",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Chọn điều kiện DDP",
    "title": "Câu 351: Nhà NK là công ty sợi Makalot ở Hải Phòng, VN và nhà XK là Liyang, Qingdao, Trung Quốc. Hàng hóa là 1 container máy móc y tế. Chọn điều khoản thương mại:\n\nYêu cầu (19.5): Liyang hoàn thành hết nghĩa vụ khi giao hàng đã thông quan NK tới công ty Makalot, HP:",
    "content": "Nhà NK là công ty sợi Makalot ở Hải Phòng, VN và nhà XK là Liyang, Qingdao, Trung Quốc. Hàng hóa là 1 container máy móc y tế. Chọn điều khoản thương mại:\n\nYêu cầu (19.5): Liyang hoàn thành hết nghĩa vụ khi giao hàng đã thông quan NK tới công ty Makalot, HP:",
    "options": [
      "DAP Nhà máy của Makalot, TP. Hải Phòng, Incoterms 2010",
      "DAT Nhà máy của Makalot, TP. Hải Phòng, Incoterms 2010",
      "DDP Nhà máy của Makalot, TP. Hải Phòng, Incoterms 2010",
      "EXW Nhà máy của Makalot, TP. Hải Phòng, Incoterms 2010"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "DDP Nhà máy của Makalot, TP. Hải Phòng, Incoterms 2010",
    "legalGround": "Incoterms® 2010 — Chọn điều kiện DDP",
    "explanation": "Giao hàng đã thông quan nhập khẩu tới nhà máy công ty Makalot ở Hải Phòng -> DDP, Factory of Makalot, Hai Phong city, Incoterms 2010.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "Đề cương FTU (Đề 6) — Chương 3 — Câu 19 (Ý 19.5)"
    ]
  },
  {
    "id": "q-gdtmqt-388",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Chuyển giao rủi ro theo CFR",
    "title": "Câu 352: Seller: Global Computer Products (Address: 961 Trade Park Way, Los Angeles, US); Sold to: Star Trading Company (Address: Traflikaten, 723 Malmö, Sweden). Trong Hợp đồng có trích dẫn CFR (Gothenburg port, Sweden), Incoterms 2010:",
    "content": "Seller: Global Computer Products (Address: 961 Trade Park Way, Los Angeles, US); Sold to: Star Trading Company (Address: Traflikaten, 723 Malmö, Sweden). Trong Hợp đồng có trích dẫn CFR (Gothenburg port, Sweden), Incoterms 2010:",
    "options": [
      "Rủi ro về mất mát hoặc hư hỏng của hàng hóa được chuyển từ khi Seller giao hàng an toàn lên tàu tại cảng Gothenburg, Sweden",
      "Rủi ro về mất mát hoặc hư hỏng của hàng hóa được chuyển từ khi Seller giao hàng tại cảng San Pedro, USA",
      "Rủi ro về mất mát hoặc hư hỏng của hàng hóa được chuyển từ khi Seller giao hàng an toàn lên tàu tại cảng San Pedro, USA",
      "Rủi ro về mất mát hoặc hư hỏng của hàng hóa được chuyển từ khi Seller giao hàng tại cảng Gothenburg, Sweden"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Rủi ro về mất mát hoặc hư hỏng của hàng hóa được chuyển từ khi Seller giao hàng an toàn lên tàu tại cảng San Pedro, USA",
    "legalGround": "Incoterms® 2010 — Chuyển giao rủi ro theo CFR",
    "explanation": "Người bán ở Los Angeles (Mỹ), cảng đến là Gothenburg (Thụy Điển). Theo CFR, rủi ro chuyển giao khi người bán giao hàng an toàn lên tàu tại cảng bốc hàng ở Mỹ (San Pedro, USA).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UEL — 50 câu GDTMQT — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-389",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Quy tắc dẫn chiếu địa điểm DAP & EXW",
    "title": "Câu 353: Người bán: Global Computer Products (Địa chỉ: 961 Trade Park Way, Los Angeles, Mỹ); Người mua: Star Trading Company (Địa chỉ: Traflikaten, 723 Malmö, Thụy Điển). Hãy chọn cách trích dẫn Incoterms 2010 đúng:",
    "content": "Người bán: Global Computer Products (Địa chỉ: 961 Trade Park Way, Los Angeles, Mỹ); Người mua: Star Trading Company (Địa chỉ: Traflikaten, 723 Malmö, Thụy Điển). Hãy chọn cách trích dẫn Incoterms 2010 đúng:",
    "options": [
      "DAP (961 Trade Park Way, Los Angeles, Mỹ), Incoterms 2010",
      "EXW (Cơ sở người mua, 961 Trade Park Way, Los Angeles, Mỹ), Incoterms 2010",
      "DAP (Traflikaten, 723 Malmö, Thụy Điển), Incoterms 2010",
      "EXW (Cơ sở người bán, Traflikaten, 723 Malmö, Thụy Điển), Incoterms 2010"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "DAP (Traflikaten, 723 Malmö, Thụy Điển), Incoterms 2010",
    "legalGround": "Incoterms® 2010 — Quy tắc dẫn chiếu địa điểm DAP & EXW",
    "explanation": "DAP đi kèm địa điểm đến tại nước người mua (Traflikaten, 723 Malmö, Sweden -> C đúng). (A sai vì ghi địa chỉ người bán sau DAP; B và D sai vì ghi nhầm cơ sở người mua/địa chỉ người mua sau EXW).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UEL — 50 câu GDTMQT — Câu 13"
    ]
  },
  {
    "id": "q-gdtmqt-390",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Thời điểm chuyển rủi ro CFR & CIF",
    "title": "Câu 354: Theo điều kiện CFR và CIF của Incoterms 2010 thì thời điểm chuyển giao rủi ro từ người bán sang người mua là:",
    "content": "Theo điều kiện CFR và CIF của Incoterms 2010 thì thời điểm chuyển giao rủi ro từ người bán sang người mua là:",
    "options": [
      "Khi hàng đặt an toàn trên bất kỳ phương tiện vận tải nào",
      "Khi hàng đặt an toàn trên tàu ở cảng đi quy định",
      "Khi hàng đặt an toàn trên tàu ở cảng đến quy định",
      "Khi hàng sẵn sàng dỡ khỏi phương tiện vận tải ở nơi đến quy định"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Khi hàng đặt an toàn trên tàu ở cảng đi quy định",
    "legalGround": "Incoterms® 2010 — Thời điểm chuyển rủi ro CFR & CIF",
    "explanation": "Theo CFR và CIF Incoterms 2010, rủi ro chuyển giao từ người bán sang người mua khi hàng hóa được đặt an toàn trên tàu tại cảng đi (cảng bốc hàng) quy định.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UEL — 50 câu GDTMQT — Câu 14"
    ]
  },
  {
    "id": "q-gdtmqt-391",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010/2020 — Nhóm E, F, C đều chuyển rủi ro ở nước người bán",
    "title": "Câu 355: Địa điểm chuyển giao rủi ro từ người bán sang người mua tại địa điểm giao hàng ở nước người bán là:",
    "content": "Địa điểm chuyển giao rủi ro từ người bán sang người mua tại địa điểm giao hàng ở nước người bán là:",
    "options": [
      "EXW",
      "FCA",
      "CIP",
      "Tất cả các câu trên"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Tất cả các câu trên",
    "legalGround": "Incoterms® 2010/2020 — Nhóm E, F, C đều chuyển rủi ro ở nước người bán",
    "explanation": "Tất cả các câu trên: Cả EXW, FCA và CIP đều có điểm chuyển giao rủi ro nằm tại địa điểm giao hàng ở nước người bán.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UEL — 50 câu GDTMQT — Câu 16"
    ]
  },
  {
    "id": "q-gdtmqt-392",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "11 Quy tắc Incoterms (EXW, FCA, FAS, FOB, CFR, CIF, CPT, CIP, DAP, DPU/DAT, DDP) & Biến thể",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Quy tắc dẫn chiếu CPT",
    "title": "Câu 356: Người bán: Global Computer Products (Địa chỉ: 961 Trade Park Way, Los Angeles, Mỹ); Người mua: Star Trading Company (Địa chỉ: Traflikaten, 723 Malmö, Thụy Điển). Hãy chọn cách trích dẫn Incoterms 2010 đúng:",
    "content": "Người bán: Global Computer Products (Địa chỉ: 961 Trade Park Way, Los Angeles, Mỹ); Người mua: Star Trading Company (Địa chỉ: Traflikaten, 723 Malmö, Thụy Điển). Hãy chọn cách trích dẫn Incoterms 2010 đúng:",
    "options": [
      "FCA (Cơ sở người mua 961 Trade Park Way, Los Angeles, Mỹ), Incoterms 2010",
      "FOB (Cảng Gothenburg, Thụy Điển), Incoterms 2010",
      "CPT (Traflikaten, 723 Malmö, Thụy Điển), Incoterms 2010",
      "CIF (Cảng Gothenburg, Thụy Điển), Incoterms 2000"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "CPT (Traflikaten, 723 Malmö, Thụy Điển), Incoterms 2010",
    "legalGround": "Incoterms® 2010 — Quy tắc dẫn chiếu CPT",
    "explanation": "CPT đi kèm nơi đến tại nước người mua (Traflikaten, 723 Malmö, Sweden) + Incoterms 2010 -> C đúng. (A sai vì ghi cơ sở người mua sau FCA tại địa chỉ người bán; B sai vì FOB phải ghi cảng đi ở Mỹ; D trích dẫn Incoterms 2000 thay vì 2010).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.2",
      "UEL — 50 câu GDTMQT — Câu 19"
    ]
  },
  {
    "id": "q-gdtmqt-393",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "true_false",
    "lawReference": "Incoterms® 2020 (FOB) & Vận đơn Freight Collect / Free In",
    "title": "Câu 357: Một L/C yêu cầu giao hàng theo điều kiện FOB và vận đơn, ghi rõ “cước phí thu sau” và “giao hàng tận nơi” (freight collect & free in), sẽ được chấp nhận.",
    "content": "Một L/C yêu cầu giao hàng theo điều kiện FOB và vận đơn, ghi rõ “cước phí thu sau” và “giao hàng tận nơi” (freight collect & free in), sẽ được chấp nhận.",
    "correctBool": true,
    "legalGround": "Incoterms® 2020 (FOB) & Vận đơn Freight Collect / Free In",
    "explanation": "ĐÚNG. Giao hàng FOB thì người mua trả cước biển (\"freight collect\") và người bán chịu phí xếp hàng lên tàu (\"free in\" — hãng tàu không chịu phí xếp), nên vận đơn này hoàn toàn hợp lệ.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.3",
      "Đề 1 (VN) — Câu 11"
    ]
  },
  {
    "id": "q-gdtmqt-394",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Thời điểm giao hàng trong CPT",
    "title": "Câu 358: Trong hợp đồng CPT Antwerp theo Incoterms 2020, ngày giao hàng muộn nhất được ấn định là ngày 23 tháng 9 năm 2022; hàng hóa rời nhà máy của người bán Trung Quốc vào ngày 15 tháng 9 năm 2022 và đến cảng của người giao nhận tại Thượng Hải vào ngày 22 tháng 9 năm 2022 (ngày ghi trên biên lai vận chuyển hàng hóa), sau đó được tàu tiếp nhận vào ngày 24 tháng 9 năm 2022 (ngày ghi trên vận đơn). Người bán CPT đã giao hàng khi nào?",
    "content": "Trong hợp đồng CPT Antwerp theo Incoterms 2020, ngày giao hàng muộn nhất được ấn định là ngày 23 tháng 9 năm 2022; hàng hóa rời nhà máy của người bán Trung Quốc vào ngày 15 tháng 9 năm 2022 và đến cảng của người giao nhận tại Thượng Hải vào ngày 22 tháng 9 năm 2022 (ngày ghi trên biên lai vận chuyển hàng hóa), sau đó được tàu tiếp nhận vào ngày 24 tháng 9 năm 2022 (ngày ghi trên vận đơn). Người bán CPT đã giao hàng khi nào?",
    "options": [
      "23/09/2022",
      "15/09/2022",
      "22/09/2022",
      "24/09/2022"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "22/09/2022",
    "legalGround": "Incoterms® 2020 — Thời điểm giao hàng trong CPT",
    "explanation": "Theo CPT, người bán giao hàng khi bàn giao cho người chuyên chở đầu tiên. Hàng rời nhà máy ngày 15/9 và giao cho người giao nhận (nhận FCR) tại Thượng Hải ngày 22/9 -> ngày giao hàng CPT là 22/9/2022 (đúng hạn trước 23/9).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Đề 1 (VN) — Câu 13"
    ]
  },
  {
    "id": "q-gdtmqt-398",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc CFR",
    "title": "Câu 359: Đề cho hợp đồng dùng CFR, câu nào sau đây là ĐÚNG?",
    "content": "Đề cho hợp đồng dùng CFR, câu nào sau đây là ĐÚNG?",
    "options": [
      "Người bán có nghĩa vụ mua bảo hiểm",
      "Người bán hoàn thành nhiệm vụ giao hàng khi hàng hóa đến Bangkok",
      "Người bán hoàn thành nhiệm vụ giao hàng khi đặt hàng tại bãi container (CY)",
      "Không có câu nào đúng"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Không có câu nào đúng",
    "legalGround": "Incoterms® 2020 — Quy tắc CFR",
    "explanation": "Không có câu nào đúng. CFR không bắt buộc mua bảo hiểm, không giao hàng tại cảng đích Bangkok và cũng không giao hàng tại bãi container CY.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Đề 2 (VN) — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-399",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "So sánh Incoterms® 2020 vs 2010",
    "title": "Câu 360: Những điểm khác biệt giữa Incoterms® 2020 và Incoterms® 2010 KHÔNG bao gồm:",
    "content": "Những điểm khác biệt giữa Incoterms® 2020 và Incoterms® 2010 KHÔNG bao gồm:",
    "options": [
      "Mức độ bảo hiểm trong CIP",
      "Vận đơn có ghi chú on-board theo điều kiện FCA Incoterms",
      "Thay đổi 4 nhóm chính của Incoterms (E-F-C-D) thành 2 nhóm chính",
      "Thay đổi ba chữ cái đầu của điều kiện DAT thành DPU"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Thay đổi 4 nhóm chính của Incoterms (E-F-C-D) thành 2 nhóm chính",
    "legalGround": "So sánh Incoterms® 2020 vs 2010",
    "explanation": "Việc thay đổi từ 4 nhóm E-F-C-D sang 2 nhóm phương thức vận tải là cải tiến của Incoterms 2010 (so với 2000), không phải điểm mới của Incoterms 2020 so với 2010.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Đề 2 (VN) — Câu 9"
    ]
  },
  {
    "id": "q-gdtmqt-400",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Biến thể EXW-loaded",
    "title": "Câu 361: Điều khoản giao hàng trong hợp đồng mua bán được ký giữa người bán Việt Nam và người mua Campuchia là EXW-loaded HCMC, ICT 2020. Câu nào sau đây là ĐÚNG?",
    "content": "Điều khoản giao hàng trong hợp đồng mua bán được ký giữa người bán Việt Nam và người mua Campuchia là EXW-loaded HCMC, ICT 2020. Câu nào sau đây là ĐÚNG?",
    "options": [
      "Điều khoản thương mại không được phép vì ICT 2020 ngăn cản các bên ký kết sửa đổi các quy tắc ban đầu của mình",
      "Điều khoản thương mại trùng với FCA ICT 2020",
      "Điều khoản thương mại được phép nhưng rủi ro của hoạt động bốc hàng cần được phân bổ trong hợp đồng",
      "B & C là đúng"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Điều khoản thương mại được phép nhưng rủi ro của hoạt động bốc hàng cần được phân bổ trong hợp đồng",
    "legalGround": "Incoterms® 2020 — Biến thể EXW-loaded",
    "explanation": "Đáp án C đúng: Các bên được phép dùng biến thể EXW-loaded nhưng bắt buộc quy định rõ ai chịu rủi ro trong khâu bốc hàng lên xe (không đồng nhất với FCA vì EXW người mua vẫn làm thủ tục XK).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Đề 2 (VN) — Câu 13"
    ]
  },
  {
    "id": "q-gdtmqt-401",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Điểm giao hàng trong CPT",
    "title": "Câu 362: NB TP.HCM và NM Melbourne: CPT Buyer’s Factory, Melbourne Incoterms 2020. NB thuê công ty địa phương vận chuyển. Hàng hóa được lấy tại nhà máy của NB (Bình Tân), được xe tải đưa đến TSN, bay đến Melbourne và sau đó được xe tải vận chuyển đến nhà máy của NM. Việc giao hàng diễn ra ở đâu?",
    "content": "NB TP.HCM và NM Melbourne: CPT Buyer’s Factory, Melbourne Incoterms 2020. NB thuê công ty địa phương vận chuyển. Hàng hóa được lấy tại nhà máy của NB (Bình Tân), được xe tải đưa đến TSN, bay đến Melbourne và sau đó được xe tải vận chuyển đến nhà máy của NM. Việc giao hàng diễn ra ở đâu?",
    "options": [
      "Bình Tân",
      "Sân bay Tân Sơn Nhất",
      "Sân bay Melbourne",
      "Nhà máy của bên mua tại Melbourne"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Bình Tân",
    "legalGround": "Incoterms® 2020 — Điểm giao hàng trong CPT",
    "explanation": "Người bán thuê công ty vận chuyển địa phương đến lấy hàng ngay tại nhà máy ở Bình Tân -> người chuyên chở đầu tiên nhận hàng tại Bình Tân -> Việc giao hàng và chuyển rủi ro diễn ra tại Bình Tân.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Đề Cái Note — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-402",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Điểm giao hàng FOB",
    "title": "Câu 363: Trong một giao dịch FOB cảng Cát Lái, HCM, Việt Nam Incoterms 2020, người bán ở bên ngoài TP.HCM và người mua Brazil yêu cầu vận chuyển hàng hóa đến cảng Santos, Brazil, hàng hóa được coi là đã được giao bởi người bán khi nào?",
    "content": "Trong một giao dịch FOB cảng Cát Lái, HCM, Việt Nam Incoterms 2020, người bán ở bên ngoài TP.HCM và người mua Brazil yêu cầu vận chuyển hàng hóa đến cảng Santos, Brazil, hàng hóa được coi là đã được giao bởi người bán khi nào?",
    "options": [
      "Khi hàng đã được chất lên xe tải của người bán tại cơ sở của người bán",
      "Khi hàng đã qua lan can tàu khi đang xếp tại cảng Cát Lái",
      "Khi hàng đã được xếp lên tàu tại cảng Cát Lái",
      "Khi hàng đến cảng đã thỏa thuận ở Brazil"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Khi hàng đã được xếp lên tàu tại cảng Cát Lái",
    "legalGround": "Incoterms® 2020 — Điểm giao hàng FOB",
    "explanation": "Theo FOB cảng Cát Lái Incoterms 2020, hàng được coi là đã giao khi được xếp an toàn lên tàu tại cảng Cát Lái (bỏ ranh giới lan can tàu từ bản 2010).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Đề Cái Note — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-403",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy đổi giá CIF sang DDP",
    "title": "Câu 364: 1 container hàng đông lạnh trị giá 10.000 USD CIF cảng Chân Mây, thủ tục hải quan và thuế nhập khẩu 100 USD, phí xếp dỡ container tại cảng Chân Mây là 50 USD. Nếu người mua đề nghị nhà xuất khẩu bán hàng theo điều kiện nhóm D, nhà xuất khẩu vẫn mua bảo hiểm tương tự như khi bán hàng theo điều kiện CIF. Mức giá DDP cảng Chân Mây tối thiểu nên là:",
    "content": "1 container hàng đông lạnh trị giá 10.000 USD CIF cảng Chân Mây, thủ tục hải quan và thuế nhập khẩu 100 USD, phí xếp dỡ container tại cảng Chân Mây là 50 USD. Nếu người mua đề nghị nhà xuất khẩu bán hàng theo điều kiện nhóm D, nhà xuất khẩu vẫn mua bảo hiểm tương tự như khi bán hàng theo điều kiện CIF. Mức giá DDP cảng Chân Mây tối thiểu nên là:",
    "options": [
      "10.100 USD",
      "10.050 USD",
      "10.150 USD",
      "Tất cả đều sai"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "10.100 USD",
    "legalGround": "Incoterms® 2020 — Quy đổi giá CIF sang DDP",
    "explanation": "Theo DDP cảng Chân Mây, người bán không có nghĩa vụ dỡ hàng (bỏ qua phí xếp dỡ 50 USD), nhưng phải cộng thêm thủ tục HQ và thuế nhập khẩu (100 USD). Vậy giá DDP tối thiểu = 10.000 + 100 = 10.100 USD.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-404",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Cơ chế Vận đơn On-Board trong FCA (A6/B6)",
    "title": "Câu 365: Để được cấp vận đơn “on board” cho người bán trong điều kiện FCA:",
    "content": "Để được cấp vận đơn “on board” cho người bán trong điều kiện FCA:",
    "options": [
      "Người bán phải trả thêm phí cho hãng vận chuyển để được cấp vận đơn “on board”",
      "Người mua phải hướng dẫn cho bên vận chuyển cấp vận đơn “on board” cho người bán, còn chi phí do người bán chịu",
      "Người mua phải trả chi phí và rủi ro để chỉ định người chuyên chở phát hành vận đơn “on board” cho người bán nếu hai bên thỏa thuận về loại vận đơn này",
      "Người bán không được cấp vận đơn on board nếu chọn điều kiện FCA"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Người mua phải trả chi phí và rủi ro để chỉ định người chuyên chở phát hành vận đơn “on board” cho người bán nếu hai bên thỏa thuận về loại vận đơn này",
    "legalGround": "Incoterms® 2020 — Cơ chế Vận đơn On-Board trong FCA (A6/B6)",
    "explanation": "Điểm mới của Incoterms 2020: Hai bên có thể thỏa thuận người mua sẽ chỉ thị người chuyên chở (với chi phí và rủi ro của người mua) phát hành vận đơn có ghi chú \"on board\" cho người bán sau khi hàng được xếp lên tàu.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-405",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Công thức quy đổi giá CIF ↔ FOB",
    "title": "Câu 366: Giá cà phê xuất khẩu là 500 USD/MT CIF cảng Busan, trong đó chi phí vận chuyển từ cảng Cát Lái đến cảng Busan là 50 USD/MT, chi phí bảo hiểm 0,4%. Giá FOB tối ưu cho nhà nhập khẩu là:",
    "content": "Giá cà phê xuất khẩu là 500 USD/MT CIF cảng Busan, trong đó chi phí vận chuyển từ cảng Cát Lái đến cảng Busan là 50 USD/MT, chi phí bảo hiểm 0,4%. Giá FOB tối ưu cho nhà nhập khẩu là:",
    "options": [
      "≤ 447,8",
      "447,8",
      "≤ 448",
      "448"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "≤ 447,8",
    "legalGround": "Công thức quy đổi giá CIF ↔ FOB",
    "explanation": "Ta có CIF = (FOB + F) / (1 - 1,1 × r) => FOB + 50 = 500 × (1 - 1,1 × 0,004) = 500 × 0,9956 = 497,8 => FOB = 447,8 USD/MT. Nhà nhập khẩu (người mua) muốn mua rẻ hơn hoặc bằng mức tương đương nên giá FOB tối ưu là ≤ 447,8 USD/MT.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 16"
    ]
  },
  {
    "id": "q-gdtmqt-406",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 (FCA) & UCP 600",
    "title": "Câu 367: Trong bối cảnh của Incoterms 2020, tại sao người mua có thể yêu cầu một Vận đơn (Bill of Lading) có ghi chú \"trên tàu\" khi sử dụng điều kiện FCA thay vì một chứng từ khác?",
    "content": "Trong bối cảnh của Incoterms 2020, tại sao người mua có thể yêu cầu một Vận đơn (Bill of Lading) có ghi chú \"trên tàu\" khi sử dụng điều kiện FCA thay vì một chứng từ khác?",
    "options": [
      "Để đáp ứng các yêu cầu của tín dụng chứng từ (L/C).",
      "Để tránh việc chậm trễ thanh toán.",
      "Để giảm chi phí vận chuyển.",
      "Để chuyển giao quyền sở hữu hàng hóa sớm hơn."
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Để đáp ứng các yêu cầu của tín dụng chứng từ (L/C).",
    "legalGround": "Incoterms® 2020 (FCA) & UCP 600",
    "explanation": "Trong thanh toán bằng tín dụng chứng từ (L/C), ngân hàng thường yêu cầu xuất trình vận đơn có ghi chú \"shipped on board\". Incoterms 2020 bổ sung cơ chế thỏa thuận cấp on-board B/L trong FCA chính để đáp ứng yêu cầu của L/C.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Đề Gửi (Song ngữ Anh–Việt) — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-407",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 (CIF) & Chứng từ vận tải",
    "title": "Câu 368: Khi sử dụng điều kiện CIF Incoterms 2020, thông tin quan trọng nào phải được bao gồm trong Vận đơn để bảo vệ lợi ích của người mua?",
    "content": "Khi sử dụng điều kiện CIF Incoterms 2020, thông tin quan trọng nào phải được bao gồm trong Vận đơn để bảo vệ lợi ích của người mua?",
    "options": [
      "Chi phí cước phí đã được trả trước tại cảng bốc hàng.",
      "Ghi chú \"trên tàu\" và tên cảng đích.",
      "Ngày giao hàng và điều kiện bán hàng.",
      "Chi tiết về phạm vi bảo hiểm."
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Ghi chú \"trên tàu\" và tên cảng đích.",
    "legalGround": "Incoterms® 2020 (CIF) & Chứng từ vận tải",
    "explanation": "Khi dùng CIF, vận đơn phải có ghi chú hàng đã xếp lên tàu (\"on-board notation\") và ghi rõ cảng đích (destination port) đã thỏa thuận để chứng minh người bán hoàn thành giao hàng và quyền nhận hàng của người mua.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Đề Gửi (Song ngữ Anh–Việt) — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-408",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "UCP 600 Điều 27 — Vận đơn hoàn hảo (Clean B/L)",
    "title": "Câu 369: Tại sao người mua theo điều kiện CIF Incoterms 2020 có thể yêu cầu một Vận đơn \"sạch\" (tức là không có bất kỳ điều khoản nào chỉ ra hư hỏng hoặc sai lệch)?",
    "content": "Tại sao người mua theo điều kiện CIF Incoterms 2020 có thể yêu cầu một Vận đơn \"sạch\" (tức là không có bất kỳ điều khoản nào chỉ ra hư hỏng hoặc sai lệch)?",
    "options": [
      "Để đảm bảo thông quan suôn sẻ.",
      "Để trì hoãn thanh toán theo thư tín dụng.",
      "Để xác thực phạm vi bảo hiểm.",
      "Để xác nhận rằng hàng hóa được xếp lên tàu trong tình trạng tốt và đúng quy cách."
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Để xác nhận rằng hàng hóa được xếp lên tàu trong tình trạng tốt và đúng quy cách.",
    "legalGround": "UCP 600 Điều 27 — Vận đơn hoàn hảo (Clean B/L)",
    "explanation": "Người mua yêu cầu vận đơn sạch (\"clean B/L\") nhằm xác nhận hàng hóa và bao bì đã được xếp lên tàu trong tình trạng bên ngoài tốt và đúng quy cách (không có phê chú khuyết tật/hư hỏng).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Đề Gửi (Song ngữ Anh–Việt) — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-409",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 (FOB) & UCP 600 Điều 20",
    "title": "Câu 370: Một người bán theo điều kiện FOB Incoterms 2020 cung cấp Vận đơn nhưng không bao gồm ghi chú \"trên tàu\". Người bán phải đối mặt với rủi ro nào?",
    "content": "Một người bán theo điều kiện FOB Incoterms 2020 cung cấp Vận đơn nhưng không bao gồm ghi chú \"trên tàu\". Người bán phải đối mặt với rủi ro nào?",
    "options": [
      "Hàng hóa có thể không được bảo hiểm.",
      "Hàng hóa có thể không được người mua khiếu nại đối với người chuyên chở.",
      "Người mua có thể gặp vấn đề với việc thông quan.",
      "Người bán có thể không nhận được thanh toán theo L/C."
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Người bán có thể không nhận được thanh toán theo L/C.",
    "legalGround": "Incoterms® 2020 (FOB) & UCP 600 Điều 20",
    "explanation": "Nếu vận đơn thiếu ghi chú \"on board\", bộ chứng từ bị coi là bất hợp lệ theo UCP 600 và ngân hàng có quyền từ chối thanh toán theo L/C -> Người bán đối mặt rủi ro không nhận được thanh toán.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Đề Gửi (Song ngữ Anh–Việt) — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-410",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Rủi ro yêu cầu On-Board B/L trong FCA",
    "title": "Câu 371: Một người bán theo điều kiện FCA Incoterms 2020 đã được người mua yêu cầu cung cấp một Vận đơn có ghi chú \"trên tàu\". Người bán phải đối mặt với rủi ro tiềm tàng nào nếu họ đồng ý với yêu cầu này, và làm thế nào họ có thể giảm thiểu rủi ro đó?",
    "content": "Một người bán theo điều kiện FCA Incoterms 2020 đã được người mua yêu cầu cung cấp một Vận đơn có ghi chú \"trên tàu\". Người bán phải đối mặt với rủi ro tiềm tàng nào nếu họ đồng ý với yêu cầu này, và làm thế nào họ có thể giảm thiểu rủi ro đó?",
    "options": [
      "Rủi ro không tuân thủ Incoterms; giảm thiểu bằng cách phát hành một vận đơn sạch thay thế.",
      "Rủi ro hàng hóa được xếp lên tàu mà không được kiểm tra; giảm thiểu bằng cách bao gồm một điều khoản kiểm tra.",
      "Rủi ro chậm trễ thanh toán do thiếu bằng chứng giao hàng; giảm thiểu bằng cách làm rõ các điều khoản trong hợp đồng.",
      "Rủi ro phải chịu thêm trách nhiệm vượt quá FCA; giảm thiểu bằng cách bao gồm một điều khoản kiểm tra."
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Rủi ro chậm trễ thanh toán do thiếu bằng chứng giao hàng; giảm thiểu bằng cách làm rõ các điều khoản trong hợp đồng.",
    "legalGround": "Incoterms® 2020 — Rủi ro yêu cầu On-Board B/L trong FCA",
    "explanation": "Trong FCA, người bán giao hàng trước khi xếp lên tàu nên không kiểm soát việc xếp hàng lên tàu; nếu đồng ý cung cấp on-board B/L, người bán đối mặt rủi ro chậm thanh toán nếu hãng tàu chậm/từ chối cấp B/L -> cần quy định rõ cơ chế và thời hạn trong hợp đồng (và thỏa thuận theo B6 FCA 2020).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Đề Gửi (Song ngữ Anh–Việt) — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-411",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Chứng từ giao hàng thay thế trong FCA",
    "title": "Câu 372: Trong một giao dịch FCA, nếu người chuyên chở từ chối phát hành một Vận đơn \"trên tàu\", người bán có thể cung cấp chứng từ thay thế nào để đáp ứng yêu cầu của người mua theo Incoterms 2020?",
    "content": "Trong một giao dịch FCA, nếu người chuyên chở từ chối phát hành một Vận đơn \"trên tàu\", người bán có thể cung cấp chứng từ thay thế nào để đáp ứng yêu cầu của người mua theo Incoterms 2020?",
    "options": [
      "Một Giấy gửi hàng đường biển (Sea Waybill).",
      "Một Giấy chứng nhận nhận hàng của người giao nhận (FCR).",
      "Một Vận đơn nội bộ (House Bill of Lading).",
      "Một Lệnh giao hàng (Delivery Order)."
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Một Giấy chứng nhận nhận hàng của người giao nhận (FCR).",
    "legalGround": "Incoterms® 2020 — Chứng từ giao hàng thay thế trong FCA",
    "explanation": "Nếu người chuyên chở không cấp vận đơn on-board, người bán FCA có thể cung cấp chứng từ giao hàng thông thường chứng minh đã bàn giao hàng cho người chuyên chở/giao nhận như Giấy chứng nhận nhận hàng của người giao nhận (FCR — Forwarder's Certificate of Receipt).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Đề Gửi (Song ngữ Anh–Việt) — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-412",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Nhận diện quy tắc CFR",
    "title": "Câu 373: Người bán thuê tàu để chuyên chở hàng hóa đến cảng Keelung. Rủi ro chuyển giao khi hàng hóa được xếp lên tàu tại cảng bốc hàng (Cảng Cát Lái).",
    "content": "Người bán thuê tàu để chuyên chở hàng hóa đến cảng Keelung. Rủi ro chuyển giao khi hàng hóa được xếp lên tàu tại cảng bốc hàng (Cảng Cát Lái).",
    "options": [
      "CPT Cảng Keelung, Incoterms 2020",
      "CFR Cảng Keelung, Incoterms 2020",
      "CFR Cảng Cát Lái, Incoterms 2020",
      "FOB Cảng Cát Lái, Incoterms 2020"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "CFR Cảng Keelung, Incoterms 2020",
    "legalGround": "Incoterms® 2020 — Nhận diện quy tắc CFR",
    "explanation": "Người bán thuê tàu đến cảng Keelung (không mua bảo hiểm), rủi ro chuyển khi xếp hàng lên tàu tại cảng Cát Lái -> CFR Keelung Port, Incoterms 2020.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-413",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Rủi ro chặng chính trong CIP",
    "title": "Câu 374: Hợp đồng mua bán quy định 30 USD/set, CIP Cat Lai Incoterms 2020. Trên đường vận chuyển từ cảng bốc hàng đến cảng dỡ hàng, tàu bị mắc cạn làm hàng hóa thiệt hại 30%. Theo quy định của Incoterms, ai chịu rủi ro này?",
    "content": "Hợp đồng mua bán quy định 30 USD/set, CIP Cat Lai Incoterms 2020. Trên đường vận chuyển từ cảng bốc hàng đến cảng dỡ hàng, tàu bị mắc cạn làm hàng hóa thiệt hại 30%. Theo quy định của Incoterms, ai chịu rủi ro này?",
    "options": [
      "Người chuyên chở",
      "Người mua",
      "Người bán",
      "Công ty bảo hiểm"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Người mua",
    "legalGround": "Incoterms® 2020 — Rủi ro chặng chính trong CIP",
    "explanation": "Theo CIP, rủi ro chuyển giao sang người mua ngay khi người bán giao hàng cho người chuyên chở đầu tiên tại nước xuất khẩu. Do đó thiệt hại 30% do tàu mắc cạn trên biển là rủi ro của NGƯỜI MUA (người mua dùng đơn bảo hiểm để đòi bồi thường).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 9"
    ]
  },
  {
    "id": "q-gdtmqt-414",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Nhận diện quy tắc FOB",
    "title": "Câu 375: Người bán làm thủ tục hải quan xuất khẩu. Địa điểm chuyển giao rủi ro là khi hàng được xếp lên tàu tại cảng Kobe. Cảng đến là cảng Cát Lái.",
    "content": "Người bán làm thủ tục hải quan xuất khẩu. Địa điểm chuyển giao rủi ro là khi hàng được xếp lên tàu tại cảng Kobe. Cảng đến là cảng Cát Lái.",
    "options": [
      "CFR Cảng Cát Lái, Incoterms 2020",
      "FOB Cảng Cát Lái, Incoterms 2020",
      "CIF Cảng Cát Lái, Incoterms 2020",
      "FOB Cảng Kobe, Incoterms 2020"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "FOB Cảng Kobe, Incoterms 2020",
    "legalGround": "Incoterms® 2020 — Nhận diện quy tắc FOB",
    "explanation": "Người bán thông quan XK và chuyển rủi ro khi hàng xếp lên tàu tại cảng Kobe (không nêu thuê tàu/trả cước đến Cát Lái) -> FOB Kobe Port, Incoterms 2020.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 15"
    ]
  },
  {
    "id": "q-gdtmqt-415",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "true_false",
    "lawReference": "Incoterms® 2010 — Biến thể FOB Stowed",
    "title": "Câu 376: Trong hợp đồng quy định: USD 780/MT FOB Stowed Cat Lai Port, Incoterms 2010. Quy định như vậy:",
    "content": "Trong hợp đồng quy định: USD 780/MT FOB Stowed Cat Lai Port, Incoterms 2010. Quy định như vậy:",
    "correctBool": false,
    "legalGround": "Incoterms® 2010 — Biến thể FOB Stowed",
    "explanation": "Sai (chưa đầy đủ/chưa chuẩn). Khi dùng biến thể \"FOB Stowed\", Incoterms không giải thích rõ rủi ro trong quá trình san xếp (stowing) thuộc bên nào; hợp đồng cần quy định rõ chi phí và rủi ro san xếp (\"at seller's/buyer's risk and expense\") thay vì chỉ ghi chung chung.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 19"
    ]
  },
  {
    "id": "q-gdtmqt-416",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc phù hợp với vận tải container",
    "title": "Câu 377: Các điều kiện giao hàng của Incoterms 2020 phù hợp với vận chuyển hàng hóa bằng container:",
    "content": "Các điều kiện giao hàng của Incoterms 2020 phù hợp với vận chuyển hàng hóa bằng container:",
    "options": [
      "CPT, FCA, CIF",
      "CPT, FCA, CIP",
      "CFR, CPT, FOB",
      "FOB, CIF, CFR"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "CPT, FCA, CIP",
    "legalGround": "Incoterms® 2020 — Quy tắc phù hợp với vận tải container",
    "explanation": "Đối với hàng đóng container, ICC khuyến nghị dùng các quy tắc đa phương thức thay cho FOB/CFR/CIF -> CPT, FCA, CIP.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 28"
    ]
  },
  {
    "id": "q-gdtmqt-417",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Hàng container (FCA, CPT, CIP)",
    "title": "Câu 378: Các điều kiện Incoterms 2020 phù hợp với gửi hàng bằng container là:",
    "content": "Các điều kiện Incoterms 2020 phù hợp với gửi hàng bằng container là:",
    "options": [
      "CPT, CIP, CFR",
      "FCA, FOB, CPT, CIP",
      "FCA, FAS, CPT",
      "FCA, CPT, CIP"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "FCA, CPT, CIP",
    "legalGround": "Incoterms® 2020 — Hàng container (FCA, CPT, CIP)",
    "explanation": "FCA, CPT, CIP là 3 quy tắc tương ứng thay thế cho FOB, CFR, CIF khi gửi hàng bằng container (giao hàng tại bãi CY/CFS trước khi xếp lên tàu).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 40"
    ]
  },
  {
    "id": "q-gdtmqt-418",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Nhận diện quy tắc CIF theo mô tả đề bài",
    "title": "Câu 379: Người bán thuê tàu trả cước đưa hàng hóa từ cảng Cái Mép đến cảng Long Beach và mua bảo hiểm cho hàng hóa. Rủi ro được chuyển sang người mua sau khi hàng xếp lên tàu. Hàng hóa là 02 container cà phê loại 1. Điều kiện Incoterms 2020 phù hợp là:",
    "content": "Người bán thuê tàu trả cước đưa hàng hóa từ cảng Cái Mép đến cảng Long Beach và mua bảo hiểm cho hàng hóa. Rủi ro được chuyển sang người mua sau khi hàng xếp lên tàu. Hàng hóa là 02 container cà phê loại 1. Điều kiện Incoterms 2020 phù hợp là:",
    "options": [
      "CIF Cai Mep",
      "CIF Long Beach",
      "CIP Cai Mep",
      "CIP Long Beach"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "CIF Long Beach",
    "legalGround": "Incoterms® 2020 — Nhận diện quy tắc CIF theo mô tả đề bài",
    "explanation": "Đề bài nêu rõ: người bán thuê tàu trả cước đến cảng Long Beach, mua bảo hiểm và rủi ro chuyển sau khi hàng xếp lên tàu -> CIF Long Beach (cảng ghi sau CIF là cảng đến).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 45"
    ]
  },
  {
    "id": "q-gdtmqt-419",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Hàng container giao cho tàu người mua thuê",
    "title": "Câu 380: Người bán đóng hàng vào container, làm thủ tục hải quan xuất khẩu, giao hàng cho tàu do người mua thuê là hết nghĩa vụ. Hàng đi từ cảng Mumbai đến cảng Naples. Điều kiện Incoterms 2020 thích hợp là:",
    "content": "Người bán đóng hàng vào container, làm thủ tục hải quan xuất khẩu, giao hàng cho tàu do người mua thuê là hết nghĩa vụ. Hàng đi từ cảng Mumbai đến cảng Naples. Điều kiện Incoterms 2020 thích hợp là:",
    "options": [
      "FOB Mumbai",
      "CFR Naples",
      "FAS Mumbai",
      "FCA Mumbai"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "FCA Mumbai",
    "legalGround": "Incoterms® 2020 — Hàng container giao cho tàu người mua thuê",
    "explanation": "Hàng đóng container, người bán thông quan XK và giao cho người chuyên chở/tàu do người mua thuê tại cảng đi Mumbai -> điều kiện phù hợp nhất theo khuyến nghị Incoterms 2020 là FCA Mumbai.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 48"
    ]
  },
  {
    "id": "q-gdtmqt-420",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Số tiền bảo hiểm CIF (110%)",
    "title": "Câu 381: Công ty A mua 1.000 mô tơ quạt điện với đơn giá 215 USD/bộ theo điều kiện CIF Cat Lai Port Incoterms 2020. Hàng hóa bị thiệt hại hoàn toàn trên đường vận chuyển. Hỏi số tiền bồi thường của công ty bảo hiểm cho công ty A là bao nhiêu?",
    "content": "Công ty A mua 1.000 mô tơ quạt điện với đơn giá 215 USD/bộ theo điều kiện CIF Cat Lai Port Incoterms 2020. Hàng hóa bị thiệt hại hoàn toàn trên đường vận chuyển. Hỏi số tiền bồi thường của công ty bảo hiểm cho công ty A là bao nhiêu?",
    "options": [
      "215.000 USD",
      "236.500 USD",
      "193.500 USD",
      "Công ty A không được bồi thường mà công ty bán mới là bên được bồi thường"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "236.500 USD",
    "legalGround": "Incoterms® 2020 — Số tiền bảo hiểm CIF (110%)",
    "explanation": "Giá trị lô hàng CIF = 1.000 × 215 = 215.000 USD. Theo CIF, người bán mua bảo hiểm tối thiểu 110% giá CIF = 215.000 × 110% = 236.500 USD. Tổn thất toàn bộ thì công ty A (người mua — người thụ hưởng bảo hiểm) được bồi thường 236.500 USD.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 57"
    ]
  },
  {
    "id": "q-gdtmqt-421",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Chi phí phát sinh bất ngờ sau giao hàng trong CFR",
    "title": "Câu 382: Lô hàng được bán theo điều kiện CFR Incoterms 2020. Trên đường vận chuyển tàu bị mắc cạn phải dỡ hàng khỏi tàu, chủ tàu thu thêm phí xếp dỡ do mắc cạn là 1.300 USD. Hỏi chi phí này ai chịu? Vì sao?",
    "content": "Lô hàng được bán theo điều kiện CFR Incoterms 2020. Trên đường vận chuyển tàu bị mắc cạn phải dỡ hàng khỏi tàu, chủ tàu thu thêm phí xếp dỡ do mắc cạn là 1.300 USD. Hỏi chi phí này ai chịu? Vì sao?",
    "options": [
      "Người bán chịu vì theo CFR trên chặng vận tải chính người bán trả chi phí còn người mua chịu rủi ro",
      "Người mua chịu vì đây là chi phí phát sinh sau khi giao hàng",
      "Người bán và người mua chia nhau mỗi bên chịu một nửa vì chặng vận tải chính người bán chịu chi phí người mua chịu rủi ro"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Người mua chịu vì đây là chi phí phát sinh sau khi giao hàng",
    "legalGround": "Incoterms® 2020 — Chi phí phát sinh bất ngờ sau giao hàng trong CFR",
    "explanation": "Theo CFR, rủi ro đã chuyển sang người mua ngay khi hàng xếp lên tàu tại cảng đi. Chi phí 1.300 USD phát sinh bất thường do tai nạn mắc cạn xảy ra sau thời điểm giao hàng (không nằm trong cước vận tải thông thường) nên NGƯỜI MUA phải chịu.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 61"
    ]
  },
  {
    "id": "q-gdtmqt-422",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc FOB",
    "title": "Câu 383: Công ty Việt Nam xuất khẩu cà phê cho công ty Pháp. Điều kiện giao hàng nào theo Incoterms 2020 thì người bán giao hàng khi hàng hóa đã được xếp lên tàu tại cảng giao hàng quy định (cảng Cát Lái), người mua chịu tất cả chi phí và rủi ro về mất mát hoặc hư hại đối với hàng hóa kể từ sau khi giao hàng, và người bán có thể thuê tàu nhưng chi phí vận tải/thuê tàu do người mua chịu?",
    "content": "Công ty Việt Nam xuất khẩu cà phê cho công ty Pháp. Điều kiện giao hàng nào theo Incoterms 2020 thì người bán giao hàng khi hàng hóa đã được xếp lên tàu tại cảng giao hàng quy định (cảng Cát Lái), người mua chịu tất cả chi phí và rủi ro về mất mát hoặc hư hại đối với hàng hóa kể từ sau khi giao hàng, và người bán có thể thuê tàu nhưng chi phí vận tải/thuê tàu do người mua chịu?",
    "options": [
      "FAS",
      "FAS/FOB",
      "FOB",
      "CFR"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "FOB",
    "legalGround": "Incoterms® 2020 — Quy tắc FOB",
    "explanation": "Hàng giao lên tàu tại cảng đi Cát Lái, người mua chịu rủi ro và cước phí từ sau khi giao (người bán có thể thuê tàu hộ với chi phí người mua) -> FOB.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 11"
    ]
  },
  {
    "id": "q-gdtmqt-423",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Điểm chuyển rủi ro trong FAS",
    "title": "Câu 384: Nội dung nào sau đây không đúng với điều kiện FAS của Incoterms 2020?",
    "content": "Nội dung nào sau đây không đúng với điều kiện FAS của Incoterms 2020?",
    "options": [
      "Người bán phải làm thủ tục thông quan xuất khẩu, người mua làm thủ tục thông quan nhập khẩu (nếu có).",
      "Thời điểm chuyển rủi ro khi hàng hóa được đặt lên tàu do người mua chỉ định tại cảng giao hàng chỉ định.",
      "Bên mua phải chịu mọi chi phí liên quan đến lô hàng từ khi hàng hóa được đặt dưới quyền định đoạt của bên mua tại cầu cảng.",
      "Người mua phải chịu mọi chi phí cho việc dỡ hàng (unload) tại cảng đến, người mua tự thu xếp bảo hiểm (nếu có nhu cầu)."
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Thời điểm chuyển rủi ro khi hàng hóa được đặt lên tàu do người mua chỉ định tại cảng giao hàng chỉ định.",
    "legalGround": "Incoterms® 2020 — Điểm chuyển rủi ro trong FAS",
    "explanation": "Nhận định B là KHÔNG ĐÚNG với FAS: Trong FAS, rủi ro chuyển giao khi hàng được đặt DỌC MẠN TÀU tại cảng giao hàng chỉ định, KHÔNG phải khi đã đặt lên tàu (đó là FOB).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 13"
    ]
  },
  {
    "id": "q-gdtmqt-424",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Chọn FCA khi giao hàng container nội địa",
    "title": "Câu 385: Công ty A (Thái Lan) xuất khẩu 10.000 tấn gạo hương lài cho công ty B (Việt Nam) từ cảng Sattahip, Thái Lan đến cảng Sài Gòn, Việt Nam. Công ty A giao hàng lên Container X tại Bang Pa-in, Bangkok để chở gạo đến cảng Sattahip. Hai bên không thỏa thuận nghĩa vụ mua bảo hiểm. Công ty A nên thỏa thuận điều kiện nào của Incoterms 2010 để có lợi nhất?",
    "content": "Công ty A (Thái Lan) xuất khẩu 10.000 tấn gạo hương lài cho công ty B (Việt Nam) từ cảng Sattahip, Thái Lan đến cảng Sài Gòn, Việt Nam. Công ty A giao hàng lên Container X tại Bang Pa-in, Bangkok để chở gạo đến cảng Sattahip. Hai bên không thỏa thuận nghĩa vụ mua bảo hiểm. Công ty A nên thỏa thuận điều kiện nào của Incoterms 2010 để có lợi nhất?",
    "options": [
      "FOB (Cảng Sattahip)",
      "FCA (Bang Pa-in, Bangkok)",
      "FOB (Cảng Sài Gòn)",
      "FAS (Cảng Sattahip)"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "FCA (Bang Pa-in, Bangkok)",
    "legalGround": "Incoterms® 2010 — Chọn FCA khi giao hàng container nội địa",
    "explanation": "Công ty A giao hàng lên container ngay tại Bang Pa-in, Bangkok trước khi chở ra cảng Sattahip -> chọn FCA (Bang Pa-in, Bangkok) giúp người bán chuyển rủi ro sớm nhất ngay tại điểm đóng container và không phải chịu rủi ro chặng nội địa ra cảng.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 14"
    ]
  },
  {
    "id": "q-gdtmqt-425",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — CIF với B/L \"shipped on board\"",
    "title": "Câu 386: Công ty A (Việt Nam) và Công ty B (Mỹ) ký hợp đồng xuất khẩu cà phê. Hàng hóa được đóng trong container; Công ty A thuê tàu khởi hành từ Cảng Sài Gòn, xếp hàng lên phương tiện vận tải, nhận vận đơn ghi chú \"đã xếp hàng lên tàu\" (shipped on board) tới cảng WDC, Mỹ và ký hợp đồng bảo hiểm. Quy tắc nào của Incoterms 2010 được áp dụng?",
    "content": "Công ty A (Việt Nam) và Công ty B (Mỹ) ký hợp đồng xuất khẩu cà phê. Hàng hóa được đóng trong container; Công ty A thuê tàu khởi hành từ Cảng Sài Gòn, xếp hàng lên phương tiện vận tải, nhận vận đơn ghi chú \"đã xếp hàng lên tàu\" (shipped on board) tới cảng WDC, Mỹ và ký hợp đồng bảo hiểm. Quy tắc nào của Incoterms 2010 được áp dụng?",
    "options": [
      "CIP (Cảng Sài Gòn)",
      "CIF (Cảng WDC)",
      "CIF (Cảng Sài Gòn)",
      "CIP (Cảng WDC)"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "CIF (Cảng WDC)",
    "legalGround": "Incoterms® 2010 — CIF với B/L \"shipped on board\"",
    "explanation": "Người bán thuê tàu từ cảng Sài Gòn đến cảng WDC (Mỹ), lấy vận đơn \"shipped on board\" và mua bảo hiểm -> CIF (WDC port). (Lưu ý: dù hàng container thường khuyến nghị CIP, nhưng đề bài yêu cầu nhận B/L \"shipped on board\" nên đáp án của đề là CIF WDC port).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 15"
    ]
  },
  {
    "id": "q-gdtmqt-426",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Hàng xếp container giao trước khi lên tàu",
    "title": "Câu 387: Người bán (Tokyo) và người mua (TP.HCM) thỏa thuận hàng hóa (thép hộp) sẽ được giao cho người chuyên chở (xếp lên container) trước khi hàng được giao lên tàu tại cảng Tokyo. Bên bán nên chọn điều kiện Incoterms 2020 nào sẽ ít rủi ro cho mình?",
    "content": "Người bán (Tokyo) và người mua (TP.HCM) thỏa thuận hàng hóa (thép hộp) sẽ được giao cho người chuyên chở (xếp lên container) trước khi hàng được giao lên tàu tại cảng Tokyo. Bên bán nên chọn điều kiện Incoterms 2020 nào sẽ ít rủi ro cho mình?",
    "options": [
      "FAS",
      "FOB",
      "CPT",
      "CIF"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "CPT",
    "legalGround": "Incoterms® 2020 — Hàng xếp container giao trước khi lên tàu",
    "explanation": "Khi hàng được giao cho người chuyên chở (đóng container) trước khi xếp lên tàu tại cảng Tokyo, bên bán chọn CPT sẽ chuyển rủi ro sớm hơn ngay lúc giao hàng cho người chuyên chở (tránh rủi ro nằm chờ bãi CY như FOB/CIF).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 16"
    ]
  },
  {
    "id": "q-gdtmqt-427",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Quy tắc DAT (dỡ hàng tại cảng đến)",
    "title": "Câu 388: Công ty A (Việt Nam) xuất khẩu thép cho Công ty B (Hàn Quốc). Nơi đưa hàng tới là cảng tại Jeju, Hàn Quốc. Hai bên thỏa thuận Công ty A sẽ chịu chi phí để đưa hàng đến và dỡ hàng tại cảng đến quy định. Công ty A muốn mọi rủi ro sẽ chuyển cho Công ty B từ khi hàng hóa được dỡ khỏi phương tiện vận tải và đặt dưới sự định đoạt của người mua. Hai bên nên chọn điều kiện nào của Incoterms 2010?",
    "content": "Công ty A (Việt Nam) xuất khẩu thép cho Công ty B (Hàn Quốc). Nơi đưa hàng tới là cảng tại Jeju, Hàn Quốc. Hai bên thỏa thuận Công ty A sẽ chịu chi phí để đưa hàng đến và dỡ hàng tại cảng đến quy định. Công ty A muốn mọi rủi ro sẽ chuyển cho Công ty B từ khi hàng hóa được dỡ khỏi phương tiện vận tải và đặt dưới sự định đoạt của người mua. Hai bên nên chọn điều kiện nào của Incoterms 2010?",
    "options": [
      "DAP",
      "FCA",
      "DAT",
      "CPT"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "DAT",
    "legalGround": "Incoterms® 2010 — Quy tắc DAT (dỡ hàng tại cảng đến)",
    "explanation": "Người bán chịu chi phí và rủi ro đưa hàng đến và dỡ hàng xuống khỏi PTVT tại cảng Jeju (Hàn Quốc) -> DAT (Incoterms 2010; trong Incoterms 2020 là DPU).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 18"
    ]
  },
  {
    "id": "q-gdtmqt-428",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Rủi ro chìm tàu theo CFR",
    "title": "Câu 389: Công ty A (Việt Nam) xuất khẩu 10.000 tấn tôm đông lạnh cho Công ty B (Thái Lan) thỏa thuận điều kiện CFR (Bangkok port) Incoterms 2020. Trong quá trình vận chuyển bất ngờ tàu gặp cơn giông dẫn đến chìm tàu và toàn bộ 10.000 tấn tôm đông lạnh bị thiệt hại. Ai là người chịu rủi ro?",
    "content": "Công ty A (Việt Nam) xuất khẩu 10.000 tấn tôm đông lạnh cho Công ty B (Thái Lan) thỏa thuận điều kiện CFR (Bangkok port) Incoterms 2020. Trong quá trình vận chuyển bất ngờ tàu gặp cơn giông dẫn đến chìm tàu và toàn bộ 10.000 tấn tôm đông lạnh bị thiệt hại. Ai là người chịu rủi ro?",
    "options": [
      "Đơn vị vận chuyển",
      "Cả Công ty A và Công ty B",
      "Công ty B",
      "Công ty A"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Công ty B",
    "legalGround": "Incoterms® 2020 — Rủi ro chìm tàu theo CFR",
    "explanation": "Theo CFR, rủi ro đã chuyển từ Công ty A (người bán) sang Công ty B (người mua) ngay khi hàng được xếp lên tàu tại cảng đi Việt Nam. Do đó Công ty B chịu rủi ro khi tàu chìm.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 20"
    ]
  },
  {
    "id": "q-gdtmqt-429",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Nghĩa vụ của người bán trong DAP",
    "title": "Câu 390: Công ty A (Việt Nam) xuất khẩu tôm cho Công ty B (Thái Lan). Nơi đưa hàng tới là cảng tại Bangkok, Thái Lan. Hai bên thỏa thuận chọn điều kiện DAP của Incoterms 2010 thì Công ty A không phải thực hiện nghĩa vụ nào sau đây?",
    "content": "Công ty A (Việt Nam) xuất khẩu tôm cho Công ty B (Thái Lan). Nơi đưa hàng tới là cảng tại Bangkok, Thái Lan. Hai bên thỏa thuận chọn điều kiện DAP của Incoterms 2010 thì Công ty A không phải thực hiện nghĩa vụ nào sau đây?",
    "options": [
      "Công ty A làm thủ tục thông quan xuất khẩu.",
      "Chịu chi phí vận chuyển từ cảng xếp hàng đến cảng đến quy định.",
      "Công ty A chịu rủi ro liên quan đến mất mát, hư hỏng hàng hóa đến khi hàng hóa được đặt dưới quyền định đoạt của người mua trên phương tiện vận tải.",
      "Chịu chi phí dỡ hàng tại cảng đến quy định."
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Chịu chi phí dỡ hàng tại cảng đến quy định.",
    "legalGround": "Incoterms® 2010 — Nghĩa vụ của người bán trong DAP",
    "explanation": "Theo DAP, người bán giao hàng trên phương tiện vận tải đến, sẵn sàng để dỡ -> Công ty A KHÔNG phải chịu chi phí dỡ hàng tại cảng đến quy định.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 23"
    ]
  },
  {
    "id": "q-gdtmqt-430",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Thời điểm giao hàng CIP khi có nhiều người chuyên chở",
    "title": "Câu 391: Người bán Trung Quốc ký hợp đồng với người mua Bỉ theo điều kiện CIP Antwerp Incoterms 2020, ngày giao hàng 23/3/2021; hàng hóa giao cho công ty vận tải A tại cơ sở người bán vào ngày 15/3/2021 và đến tại điểm tập kết hàng của công ty giao nhận B ở Shanghai vào ngày 22/3/2021 (date of the freight cargo receipt), hàng hóa sau đó được bốc lên tàu vào ngày 24/3/2021 (date of bill of lading). Người bán đã giao hàng khi nào?",
    "content": "Người bán Trung Quốc ký hợp đồng với người mua Bỉ theo điều kiện CIP Antwerp Incoterms 2020, ngày giao hàng 23/3/2021; hàng hóa giao cho công ty vận tải A tại cơ sở người bán vào ngày 15/3/2021 và đến tại điểm tập kết hàng của công ty giao nhận B ở Shanghai vào ngày 22/3/2021 (date of the freight cargo receipt), hàng hóa sau đó được bốc lên tàu vào ngày 24/3/2021 (date of bill of lading). Người bán đã giao hàng khi nào?",
    "options": [
      "23/3",
      "15/3",
      "22/3",
      "24/3"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "15/3",
    "legalGround": "Incoterms® 2020 — Thời điểm giao hàng CIP khi có nhiều người chuyên chở",
    "explanation": "Theo CIP, nếu có nhiều người chuyên chở kế tiếp nhau, người bán hoàn thành nghĩa vụ giao hàng khi bàn giao hàng cho người chuyên chở ĐẦU TIÊN (công ty vận tải A tại cơ sở người bán) vào ngày 15/3/2021.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-431",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Chi phí dỡ hàng đã tính trong cước CFR",
    "title": "Câu 392: Trong một giao dịch giữa người bán ở Ottawa, Ontario, Canada và người mua ở Úc, hợp đồng dẫn chiếu CFR Port Botany, Australia Incoterms 2020. Hàng hóa rời nhà máy của người bán ở Ottawa bằng xe tải và được đưa đến cảng Vancouver, Canada, nơi chúng được vận chuyển đến điểm đến cuối cùng. Khi đến nơi, hàng hóa được dỡ khỏi tàu và chi phí dỡ hàng đã được tính trong cước phí trả trước của người bán. Nhận định nào sau đây là đúng?",
    "content": "Trong một giao dịch giữa người bán ở Ottawa, Ontario, Canada và người mua ở Úc, hợp đồng dẫn chiếu CFR Port Botany, Australia Incoterms 2020. Hàng hóa rời nhà máy của người bán ở Ottawa bằng xe tải và được đưa đến cảng Vancouver, Canada, nơi chúng được vận chuyển đến điểm đến cuối cùng. Khi đến nơi, hàng hóa được dỡ khỏi tàu và chi phí dỡ hàng đã được tính trong cước phí trả trước của người bán. Nhận định nào sau đây là đúng?",
    "options": [
      "CFR yêu cầu người bán thanh toán cho việc dỡ hàng tại cảng đích, do đó người bán tự động chịu các chi phí này",
      "CFR không yêu cầu người bán thanh toán cho việc dỡ hàng tại cảng đích, vì vậy các chi phí này do người mua trả",
      "CFR yêu cầu người bán thanh toán chi phí dỡ hàng tại cảng đích nếu người bán chịu chi phí này theo hợp đồng chuyên chở",
      "Các chi phí liên quan đến việc dỡ hàng không được đề cập trong Incoterms 2020"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "CFR yêu cầu người bán thanh toán chi phí dỡ hàng tại cảng đích nếu người bán chịu chi phí này theo hợp đồng chuyên chở",
    "legalGround": "Incoterms® 2020 — Chi phí dỡ hàng đã tính trong cước CFR",
    "explanation": "Theo CFR, người bán chịu chi phí dỡ hàng tại cảng đích nếu chi phí đó thuộc tài khoản của người bán theo hợp đồng chuyên chở đã ký (như cước tàu chợ Liner Terms) và không được đòi lại người mua.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 9"
    ]
  },
  {
    "id": "q-gdtmqt-432",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — FCA giao hàng tại kho 3PL ngoài xưởng người bán",
    "title": "Câu 393: Người bán ở Bình Dương có thỏa thuận với người mua ở Nhật Bản sử dụng FCA Ho Chi Minh 2020. Hàng hóa được giao lên xe tải chở đến kho Logistics của công ty 3PL tại TP.HCM (nơi người mua gom hàng cùng với các hàng hóa khác để chuyển đến Nhật Bản). Khi đến TP.HCM, nhân viên kho của 3PL dỡ hàng xuống và một số bị hư hỏng. (1) Ai chịu trách nhiệm về những tổn thất do hàng hư hỏng? (2) Ai trả phí dỡ hàng?",
    "content": "Người bán ở Bình Dương có thỏa thuận với người mua ở Nhật Bản sử dụng FCA Ho Chi Minh 2020. Hàng hóa được giao lên xe tải chở đến kho Logistics của công ty 3PL tại TP.HCM (nơi người mua gom hàng cùng với các hàng hóa khác để chuyển đến Nhật Bản). Khi đến TP.HCM, nhân viên kho của 3PL dỡ hàng xuống và một số bị hư hỏng. (1) Ai chịu trách nhiệm về những tổn thất do hàng hư hỏng? (2) Ai trả phí dỡ hàng?",
    "options": [
      "Người bán chịu cả 2",
      "Người mua chịu cả 2",
      "Bán chịu (1), Mua chịu (2)",
      "Mua chịu (1), Bán chịu (2)"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Người mua chịu cả 2",
    "legalGround": "Incoterms® 2020 — FCA giao hàng tại kho 3PL ngoài xưởng người bán",
    "explanation": "Khi giao hàng FCA tại địa điểm khác (kho 3PL ở TP.HCM), người bán giao hàng trên xe tải của mình ở trạng thái sẵn sàng để dỡ. Vì vậy người mua chịu cả (1) tổn thất hàng hư hỏng khi nhân viên 3PL dỡ hàng và (2) chi phí dỡ hàng.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 12"
    ]
  },
  {
    "id": "q-gdtmqt-433",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Phạm vi áp dụng CIP",
    "title": "Câu 394: Điều kiện CIP 2020 phù hợp:",
    "content": "Điều kiện CIP 2020 phù hợp:",
    "options": [
      "Khi hàng hóa không được vận chuyển bằng đường biển",
      "Khi hàng hóa được vận chuyển trong container bằng đường biển",
      "Khi người bán chịu chi phí và rủi ro cho việc hư hỏng và mất mát hàng hóa cho đến khi hàng đến nơi đến quy định",
      "Cả A & B"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Cả A & B",
    "legalGround": "Incoterms® 2020 — Phạm vi áp dụng CIP",
    "explanation": "CIP là quy tắc đa phương thức nên phù hợp cả khi vận chuyển không phải đường biển (A) và khi vận chuyển hàng container bằng đường biển (B) -> Cả A & B. (C sai vì rủi ro CIP chuyển ở nơi đi).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 14"
    ]
  },
  {
    "id": "q-gdtmqt-434",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 vs 2020 — Quy tắc DPU chưa có trong bản 2010",
    "title": "Câu 395: Dựa vào nội dung trên vận đơn dưới đây, hãy cho biết hàng hóa có thể sẽ KHÔNG được mua bán theo điều kiện nào của Incoterms 2010?\n\nTrích vận đơn: 01 × 20' GP Container STC: 72 Bales (21,600 pcs VOT Jute Bags), Gross Wt: 19,951.000 KGS, FCL/FCL, FREIGHT PREPAID, INSURANCE COVERED BY SHIPPER, SHIPPER'S OWN LOAD, STOW, COUNT & SEALED CY/CY, SHIPPED ON BOARD 08-MAY-2015.",
    "content": "Dựa vào nội dung trên vận đơn dưới đây, hãy cho biết hàng hóa có thể sẽ **KHÔNG** được mua bán theo điều kiện nào của Incoterms 2010?\n\n**Trích vận đơn:** 01 × 20' GP Container STC: 72 Bales (21,600 pcs VOT Jute Bags), Gross Wt: 19,951.000 KGS, FCL/FCL, FREIGHT PREPAID, INSURANCE COVERED BY SHIPPER, SHIPPER'S OWN LOAD, STOW, COUNT & SEALED CY/CY, SHIPPED ON BOARD 08-MAY-2015.",
    "options": [
      "CFR",
      "CIF",
      "DPU",
      "DAP"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "DPU",
    "legalGround": "Incoterms® 2010 vs 2020 — Quy tắc DPU chưa có trong bản 2010",
    "explanation": "DPU là quy tắc mới của Incoterms® 2020 (thay cho DAT 2010), KHÔNG tồn tại trong Incoterms 2010. Ngoài ra, vận đơn ghi FREIGHT PREPAID và INSURANCE COVERED BY SHIPPER phù hợp với các điều kiện người bán trả cước (nhóm C/D của 2010), không thể là DPU 2010.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 15"
    ]
  },
  {
    "id": "q-gdtmqt-435",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® — Phân tích Sale Contract CNF (CFR) Bangkok Port",
    "title": "Câu 396: Dựa vào nội dung trên hợp đồng dưới đây, hãy cho biết nhận định nào sau đây là ĐÚNG:\n\nTrích Sale Contract (bổ sung đầy đủ từ ảnh đề gốc): Seller/Exporter: HOANGHAU - ASIA COMPANY LIMITED (41 Su Van Hanh St, Ward 15, District 10, HCMC, Vietnam; Rep: Mrs. Dinh Thi Bich Chau - Managing Director); Buyer: TASSPOL SEAFOODS (13 Narornluang 11, Bangpai, Bangkhae, Bangkok 10160); Consignee: THAI GOLD TOP LOGISTICS CO., LTD; Commodity: FROZEN INDIAN MACKEREL, AAA GRADE, Net weight: 90%, glazing 10%, Packing: Block, 10KG/ bulk bag/ ctn; Size: 8/12 pcs/kg; Quantity: 2,380 ctns (+/-10%); Weight: 23,800 kgs (+/-10%); Unit price: 1.23 USD/kg CNF Bangkok Port, Thailand; Total amount: 29,274.00 USD (+/-10%) (TOTAL (1 CONT 40')); Saying: US Dollars Thirty Three Thousand Two Hundred and Ten only; Delivery term: CNF Bangkok Port, Thailand; Date of shipment: May, 2019.",
    "content": "Dựa vào nội dung trên hợp đồng dưới đây, hãy cho biết nhận định nào sau đây là **ĐÚNG**:\n\n**Trích Sale Contract (bổ sung đầy đủ từ ảnh đề gốc):** Seller/Exporter: HOANGHAU - ASIA COMPANY LIMITED (41 Su Van Hanh St, Ward 15, District 10, HCMC, Vietnam; Rep: Mrs. Dinh Thi Bich Chau - Managing Director); Buyer: TASSPOL SEAFOODS (13 Narornluang 11, Bangpai, Bangkhae, Bangkok 10160); Consignee: THAI GOLD TOP LOGISTICS CO., LTD; Commodity: FROZEN INDIAN MACKEREL, AAA GRADE, Net weight: 90%, glazing 10%, Packing: Block, 10KG/ bulk bag/ ctn; Size: 8/12 pcs/kg; Quantity: 2,380 ctns (+/-10%); Weight: 23,800 kgs (+/-10%); Unit price: 1.23 USD/kg CNF Bangkok Port, Thailand; Total amount: 29,274.00 USD (+/-10%) (TOTAL (1 CONT 40')); Saying: US Dollars Thirty Three Thousand Two Hundred and Ten only; Delivery term: CNF Bangkok Port, Thailand; Date of shipment: May, 2019.",
    "options": [
      "Người bán có nghĩa vụ mua bảo hiểm",
      "Người bán hoàn thành nghĩa vụ giao hàng khi giao hàng tại cảng Bangkok",
      "Người bán hoàn thành nghĩa vụ giao hàng khi giao hàng tại bãi tập kết Container",
      "Tất cả sai"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Tất cả sai",
    "legalGround": "Incoterms® — Phân tích Sale Contract CNF (CFR) Bangkok Port",
    "explanation": "Tất cả đều sai: Hợp đồng quy định CNF (tức CFR) Bangkok Port. Theo CFR, người bán không có nghĩa vụ mua bảo hiểm (A sai), hoàn thành giao hàng tại cảng đi Việt Nam chứ không phải Bangkok (B sai), và giao hàng lên tàu chứ không phải tại bãi CY (C sai).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 16"
    ]
  },
  {
    "id": "q-gdtmqt-436",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Điểm chuyển rủi ro của FOB",
    "title": "Câu 397: Người bán Việt Nam ký hợp đồng giao 50 containers hải sản cho người mua Hoa Kỳ theo FOB Cảng Cát Lái 2020:",
    "content": "Người bán Việt Nam ký hợp đồng giao 50 containers hải sản cho người mua Hoa Kỳ theo FOB Cảng Cát Lái 2020:",
    "options": [
      "Người bán chịu rủi ro về mất mát, hư hỏng hàng hóa cho đến khi hàng được giao tại CY cảng Cát Lái",
      "Người bán chịu rủi ro về mất mát, hư hỏng hàng hóa cho đến khi hàng hóa giao cho người mua tại cảng đến Hoa Kỳ",
      "Người bán chịu rủi ro về mất mát, hư hỏng cho đến khi hàng hóa đã được giao qua lan can tàu tại cảng Cát Lái",
      "Người bán chịu rủi ro về mất mát, hư hỏng cho đến khi hàng hóa đã được giao an toàn trên tàu tại cảng Cát Lái"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Người bán chịu rủi ro về mất mát, hư hỏng cho đến khi hàng hóa đã được giao an toàn trên tàu tại cảng Cát Lái",
    "legalGround": "Incoterms® 2020 — Điểm chuyển rủi ro của FOB",
    "explanation": "Theo FOB Cảng Cát Lái Incoterms 2020, người bán chịu rủi ro về mất mát/hư hỏng cho đến khi hàng hóa đã được giao an toàn trên tàu (on board) tại cảng Cát Lái (bỏ khái niệm lan can tàu từ bản 2010).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 17"
    ]
  },
  {
    "id": "q-gdtmqt-437",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Biến thể EXW-loaded",
    "title": "Câu 398: Hợp đồng giữa DN Việt Nam và DN Campuchia có quy định giao hàng theo EXW-loaded công ty ABC quận Bình Thạnh 2020:",
    "content": "Hợp đồng giữa DN Việt Nam và DN Campuchia có quy định giao hàng theo EXW-loaded công ty ABC quận Bình Thạnh 2020:",
    "options": [
      "Không được quy định như vậy vì Incoterms không cho phép thay đổi các điều kiện",
      "Quy định này hoàn toàn giống với điều kiện FCA 2020",
      "Có thể quy định như vậy nhưng cần chỉ rõ rủi ro bốc hàng thuộc về bên nào",
      "B & C đúng"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Có thể quy định như vậy nhưng cần chỉ rõ rủi ro bốc hàng thuộc về bên nào",
    "legalGround": "Incoterms® 2020 — Biến thể EXW-loaded",
    "explanation": "Các bên có thể thỏa thuận biến thể EXW-loaded nhưng cần quy định rõ trong hợp đồng bên nào chịu rủi ro trong quá trình bốc hàng. (Không giống FCA vì EXW người mua vẫn chịu trách nhiệm thông quan xuất khẩu).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 18"
    ]
  },
  {
    "id": "q-gdtmqt-438",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Rủi ro tại cảng dỡ trong CIF",
    "title": "Câu 399: Người bán Việt Nam bán cho người mua Thái Lan lô hàng sữa bột theo điều kiện CIF Cảng Thái Lan Incoterms 2020. Hàng không thể dỡ tại cảng Thái Lan do cầu cảng bị gãy nên bên mua bị tổn thất.",
    "content": "Người bán Việt Nam bán cho người mua Thái Lan lô hàng sữa bột theo điều kiện CIF Cảng Thái Lan Incoterms 2020. Hàng không thể dỡ tại cảng Thái Lan do cầu cảng bị gãy nên bên mua bị tổn thất.",
    "options": [
      "Bên bán phải bồi thường thiệt hại do rủi ro phải chịu tại cảng dỡ.",
      "Người chuyên chở phải chịu vì giao hàng muộn cho người mua.",
      "Bên bảo hiểm phải chịu vì đây là rủi ro đã được bảo hiểm theo ĐK C ICC 2009.",
      "Bên bán không phải bồi thường thiệt hại do rủi ro đã chuyển giao tại cảng đi."
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Bên bán không phải bồi thường thiệt hại do rủi ro đã chuyển giao tại cảng đi.",
    "legalGround": "Incoterms® 2020 — Rủi ro tại cảng dỡ trong CIF",
    "explanation": "Theo CIF, rủi ro đã chuyển giao sang người mua ngay khi hàng xếp lên tàu tại cảng đi Việt Nam. Việc cầu cảng đến bị gãy khiến không dỡ được hàng không phải lỗi người bán -> Bên bán không phải bồi thường thiệt hại.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 21"
    ]
  },
  {
    "id": "q-gdtmqt-439",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Thủ tục & Giấy phép nhập khẩu trong DDP",
    "title": "Câu 400: Người bán ở Hà Nội, Việt Nam có hợp đồng với người mua ở Viêng Chăn, Lào sử dụng DDP Buyer's Facility Viêng Chăn, Lào. Người bán thuê một công ty vận tải địa phương để vận chuyển hàng hóa cho người mua, nhưng lô hàng bị kẹt ở biên giới Lào nhiều ngày do không xin được giấy phép nhập khẩu. Do đó, công ty vận tải yêu cầu người bán trả thêm chi phí cho thời gian vận chuyển tăng thêm. Nhận định nào đúng?",
    "content": "Người bán ở Hà Nội, Việt Nam có hợp đồng với người mua ở Viêng Chăn, Lào sử dụng DDP Buyer's Facility Viêng Chăn, Lào. Người bán thuê một công ty vận tải địa phương để vận chuyển hàng hóa cho người mua, nhưng lô hàng bị kẹt ở biên giới Lào nhiều ngày do không xin được giấy phép nhập khẩu. Do đó, công ty vận tải yêu cầu người bán trả thêm chi phí cho thời gian vận chuyển tăng thêm. Nhận định nào đúng?",
    "options": [
      "Trong DDP, người bán có nghĩa vụ nộp thuế, nhưng người mua chịu trách nhiệm về giấy phép và bất kỳ thủ tục giấy tờ nào khác cần thiết cho việc nhập khẩu. Vì vậy, người mua sẽ cần phải trả thêm chi phí vận chuyển.",
      "Trong DDP, người bán có nghĩa vụ nộp thuế và người bán cũng chịu trách nhiệm về giấy phép và bất kỳ thủ tục giấy tờ nào khác cần thiết cho việc nhập khẩu. Vì vậy, người bán sẽ cần phải trả thêm chi phí vận chuyển.",
      "Trong DDP, người mua chịu trách nhiệm về giấy phép và bất kỳ thủ tục giấy tờ nào khác cần thiết cho việc nhập khẩu, nhưng chi phí vận chuyển hoàn toàn thuộc trách nhiệm của người bán.",
      "Trong DDP, người mua có nghĩa vụ nộp thuế và người mua cũng chịu trách nhiệm về giấy phép và bất kỳ thủ tục giấy tờ nào khác cần thiết cho việc nhập khẩu. Vì vậy, người mua sẽ cần phải trả thêm chi phí vận chuyển."
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Trong DDP, người bán có nghĩa vụ nộp thuế và người bán cũng chịu trách nhiệm về giấy phép và bất kỳ thủ tục giấy tờ nào khác cần thiết cho việc nhập khẩu. Vì vậy, người bán sẽ cần phải trả thêm chi phí vận chuyển.",
    "legalGround": "Incoterms® 2020 — Thủ tục & Giấy phép nhập khẩu trong DDP",
    "explanation": "Trong DDP, người bán chịu trách nhiệm nộp thuế NK đồng thời xin toàn bộ giấy phép và thủ tục nhập khẩu. Vì lô hàng bị kẹt do thiếu giấy phép NK nên người bán phải trả thêm chi phí vận chuyển phát sinh.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 25"
    ]
  },
  {
    "id": "q-gdtmqt-440",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Nghĩa vụ cung cấp chứng từ vận tải",
    "title": "Câu 401: Theo nhóm điều kiện thương mại quốc tế nào sau đây trong Incoterms 2010, người bán có nghĩa vụ lấy chứng từ vận tải khi giao hàng?",
    "content": "Theo nhóm điều kiện thương mại quốc tế nào sau đây trong Incoterms 2010, người bán có nghĩa vụ lấy chứng từ vận tải khi giao hàng?",
    "options": [
      "Nhóm E",
      "Nhóm F",
      "Nhóm C",
      "Nhóm D"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Nhóm C",
    "legalGround": "Incoterms® 2010 — Nghĩa vụ cung cấp chứng từ vận tải",
    "explanation": "Trong Nhóm C (CFR, CIF, CPT, CIP), người bán có nghĩa vụ ký hợp đồng vận tải và lấy chứng từ vận tải thông thường (B/L, AWB...) cung cấp cho người mua khi giao hàng (mục A8).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 20"
    ]
  },
  {
    "id": "q-gdtmqt-441",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "true_false",
    "lawReference": "Incoterms® 2010 — Chứng từ giao hàng trong FOB (A8)",
    "title": "Câu 402: Theo Incoterms 2010, người bán FOB có nghĩa vụ lấy vận đơn đường biển khi giao hàng.",
    "content": "Theo Incoterms 2010, người bán FOB có nghĩa vụ lấy vận đơn đường biển khi giao hàng.",
    "correctBool": false,
    "legalGround": "Incoterms® 2010 — Chứng từ giao hàng trong FOB (A8)",
    "explanation": "Sai. Theo FOB, người bán chỉ có nghĩa vụ cung cấp bằng chứng giao hàng thông thường (ví dụ: Biên lai thuyền phó — Mate's Receipt); việc lấy vận đơn đường biển do người mua (người thuê tàu) thực hiện (người bán chỉ hỗ trợ nếu người mua yêu cầu với chi phí & rủi ro của người mua).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 2.3",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 20"
    ]
  },
  {
    "id": "q-gdtmqt-442",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Địa điểm sau CFR",
    "title": "Câu 403: Hãy chỉ ra một phát biểu chính xác trong các phát biểu dưới đây:",
    "content": "Hãy chỉ ra một phát biểu chính xác trong các phát biểu dưới đây:",
    "options": [
      "Trong Incoterms 2010, có 9 điều kiện trong đó người bán làm thủ tục hải quan xuất khẩu",
      "Incoterms 2010 cho phép sử dụng tất cả các chứng từ dưới dạng thông điệp dữ liệu",
      "Bán hàng theo điều kiện CFR Cảng Sài Gòn thì Cảng Sài Gòn là cảng đích",
      "Nên chuyển từ CFR sang FCA nếu giao hàng bằng container"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Bán hàng theo điều kiện CFR Cảng Sài Gòn thì Cảng Sài Gòn là cảng đích",
    "legalGround": "Incoterms® 2010 — Địa điểm sau CFR",
    "explanation": "Trong `CFR Cảng Sài Gòn`, Cảng Sài Gòn là cảng đích (cảng đến). (A sai vì có 10 điều kiện người bán thông quan XK; D sai vì thay CFR cho container là CPT chứ không phải FCA).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 21"
    ]
  },
  {
    "id": "q-gdtmqt-443",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Chứng từ giao hàng trong FOB",
    "title": "Câu 404: Hãy chỉ ra phát biểu chưa chính xác trong các phát biểu sau đây:",
    "content": "Hãy chỉ ra phát biểu chưa chính xác trong các phát biểu sau đây:",
    "options": [
      "Giá CFR luôn thấp hơn giá CIF nếu các yếu tố khác không đổi",
      "Nếu bán CIF Cảng Hải Phòng thì Cảng Hải Phòng là đích",
      "Incoterms 2010 ra đời không chấm dứt hiệu lực của phiên bản Incoterms 2000",
      "Người bán theo điều kiện FOB, Incoterms 2010 có nghĩa vụ lấy vận đơn đường biển"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Người bán theo điều kiện FOB, Incoterms 2010 có nghĩa vụ lấy vận đơn đường biển",
    "legalGround": "Incoterms® 2010 — Chứng từ giao hàng trong FOB",
    "explanation": "Phát biểu D chưa chính xác: Trong FOB Incoterms 2010, người mua là bên thuê tàu nên người bán KHÔNG bắt buộc phải lấy vận đơn đường biển mà chỉ cung cấp bằng chứng giao hàng thông thường (trừ khi thỏa thuận khác).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 18"
    ]
  },
  {
    "id": "q-gdtmqt-444",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Chứng từ vận tải Nhóm C",
    "title": "Câu 405: Trong nhóm điều kiện nào sau đây của Incoterms 2010, người bán phải bằng chi phí của mình lấy được chứng từ vận tải khi giao hàng?",
    "content": "Trong nhóm điều kiện nào sau đây của Incoterms 2010, người bán phải bằng chi phí của mình lấy được chứng từ vận tải khi giao hàng?",
    "options": [
      "Nhóm E",
      "Nhóm F",
      "Nhóm C",
      "Nhóm D"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Nhóm C",
    "legalGround": "Incoterms® 2010 — Chứng từ vận tải Nhóm C",
    "explanation": "Trong Nhóm C, người bán tự chịu chi phí thuê phương tiện vận tải và lấy chứng từ vận tải cung cấp cho người mua khi giao hàng.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 24"
    ]
  },
  {
    "id": "q-gdtmqt-445",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Địa điểm giao hàng trong CFR",
    "title": "Câu 406: Một người mua ở Tân An, Long An, Việt Nam mua một container hàng từ người bán ở Thượng Hải, Trung Quốc theo điều kiện CFR Cảng Cát Lái, TP.HCM, Incoterms 2020. Người bán thuê xe tải chở hàng ra Cảng Thượng Hải và thu xếp vận chuyển hàng tới Cảng Cát Lái. Trong giao dịch này, địa điểm giao hàng là ở đâu?",
    "content": "Một người mua ở Tân An, Long An, Việt Nam mua một container hàng từ người bán ở Thượng Hải, Trung Quốc theo điều kiện CFR Cảng Cát Lái, TP.HCM, Incoterms 2020. Người bán thuê xe tải chở hàng ra Cảng Thượng Hải và thu xếp vận chuyển hàng tới Cảng Cát Lái. Trong giao dịch này, địa điểm giao hàng là ở đâu?",
    "options": [
      "Cơ sở của người bán tại Thượng Hải, Trung Quốc",
      "Cảng Thượng Hải, Trung Quốc",
      "Cảng Cát Lái, TP. Hồ Chí Minh",
      "Tân An, Long An"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Cảng Thượng Hải, Trung Quốc",
    "legalGround": "Incoterms® 2020 — Địa điểm giao hàng trong CFR",
    "explanation": "Trong giao dịch CFR Cat Lai Port (người bán ở Thượng Hải, Trung Quốc), cảng đích là Cát Lái còn địa điểm giao hàng (place of delivery) và chuyển rủi ro là trên tàu tại cảng bốc hàng: Port of Shanghai, China.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "FTU Final K60CLC5 — Part I. Multiple Choice (24 Questions) — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-446",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "CISG 1980 (Điều 11 & Bảo lưu Điều 96 của Việt Nam) & Incoterms",
    "title": "Câu 407: Nhận định nào sau đây là ĐÚNG?",
    "content": "Nhận định nào sau đây là ĐÚNG?",
    "options": [
      "Hợp đồng mua bán ký giữa người bán Việt Nam và người mua Mỹ không bắt buộc phải lập thành văn bản khi CISG là luật áp dụng.",
      "Luật áp dụng cho hợp đồng mua bán giữa người bán Việt Nam và người mua Mỹ bắt buộc phải là luật Việt Nam.",
      "Luật áp dụng cho hợp đồng mua bán ký giữa người bán Việt Nam và người mua Mỹ bắt buộc phải là Incoterms 2020.",
      "Không có nhận định nào đúng."
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Không có nhận định nào đúng.",
    "legalGround": "CISG 1980 (Điều 11 & Bảo lưu Điều 96 của Việt Nam) & Incoterms",
    "explanation": "Không có nhận định nào đúng. (A) Sai vì Việt Nam đã tuyên bố bảo lưu Điều 11 và Điều 96 CISG, nên hợp đồng có bên Việt Nam vẫn phải lập bằng văn bản (hoặc hình thức tương đương); (B) Sai vì các bên được tự do thỏa thuận chọn luật áp dụng; (C) Sai vì Incoterms không phải luật áp dụng của hợp đồng.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "FTU Final K60CLC5 — Part I. Multiple Choice (24 Questions) — Câu 20"
    ]
  },
  {
    "id": "q-gdtmqt-447",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Quy trình tổ chức thực hiện hợp đồng XK gạo theo FOB & L/C",
    "title": "Câu 408: Trong hợp đồng xuất khẩu gạo được ký kết giữa thương nhân Việt Nam và thương nhân Hàn Quốc, trong đó quy định đơn giá là 500 USD/MT, FOB cảng Hồ Chí Minh, Incoterms 2010; cảng đến là cảng Busan, Hàn Quốc; phương thức thanh toán là L/C không hủy ngang. Đến thời hạn giao hàng xuất khẩu, thương nhân Việt Nam tiến hành thực hiện những công việc nào sau đây để hoàn tất nghĩa vụ giao hàng?",
    "content": "Trong hợp đồng xuất khẩu gạo được ký kết giữa thương nhân Việt Nam và thương nhân Hàn Quốc, trong đó quy định đơn giá là 500 USD/MT, FOB cảng Hồ Chí Minh, Incoterms 2010; cảng đến là cảng Busan, Hàn Quốc; phương thức thanh toán là L/C không hủy ngang. Đến thời hạn giao hàng xuất khẩu, thương nhân Việt Nam tiến hành thực hiện những công việc nào sau đây để hoàn tất nghĩa vụ giao hàng?",
    "options": [
      "Chuẩn bị hàng hóa xuất khẩu; kiểm tra L/C; xin giấy phép xuất khẩu gạo; xin giấy chứng nhận xuất xứ hàng hóa; thuê tàu vận chuyển từ Hồ Chí Minh đến Busan và giao hàng cho tàu tại cảng Hồ Chí Minh.",
      "Chuẩn bị hàng hóa xuất khẩu; thông báo giao hàng; kiểm tra L/C; xin giấy phép xuất khẩu gạo; xin giấy chứng nhận xuất xứ hàng hóa; đóng gói; dỡ hàng khỏi phương tiện vận tải nội địa; làm thủ tục hải quan.",
      "Chuẩn bị hàng hóa xuất khẩu; thông báo giao hàng; kiểm tra L/C; xin giấy phép xuất khẩu gạo; xin giấy chứng nhận xuất xứ hàng hóa; đóng gói; làm thủ tục hải quan.",
      "Chuẩn bị hàng hóa xuất khẩu; thông báo giao hàng; kiểm tra L/C; xin giấy phép xuất khẩu gạo; đăng ký hợp đồng xuất khẩu gạo; xin giấy chứng nhận xuất xứ hàng hóa; làm thủ tục hải quan; giao hàng lên tàu tại cảng Hồ Chí Minh."
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Chuẩn bị hàng hóa xuất khẩu; thông báo giao hàng; kiểm tra L/C; xin giấy phép xuất khẩu gạo; đăng ký hợp đồng xuất khẩu gạo; xin giấy chứng nhận xuất xứ hàng hóa; làm thủ tục hải quan; giao hàng lên tàu tại cảng Hồ Chí Minh.",
    "legalGround": "Quy trình tổ chức thực hiện hợp đồng XK gạo theo FOB & L/C",
    "explanation": "Theo FOB cảng TP.HCM, người bán không thuê tàu đến Busan (A sai) và phải giao hàng lên tàu tại cảng TP.HCM (B, C thiếu bước giao hàng lên tàu). Đáp án D liệt kê đầy đủ và chính xác các bước tổ chức xuất khẩu gạo FOB.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UEL — 50 câu GDTMQT — Câu 15"
    ]
  },
  {
    "id": "q-gdtmqt-448",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc FCA tại địa điểm ngoài nhà máy",
    "title": "Câu 409: Công ty A có nhà máy sản xuất ở Lâm Đồng, nhưng muốn bán hàng quốc tế với điều kiện FCA tại Sóng Thần và được bên mua đồng ý. Theo FCA của Incoterms 2020:",
    "content": "Công ty A có nhà máy sản xuất ở Lâm Đồng, nhưng muốn bán hàng quốc tế với điều kiện FCA tại Sóng Thần và được bên mua đồng ý. Theo FCA của Incoterms 2020:",
    "options": [
      "Công ty A có trách nhiệm chịu mọi chi phí, rủi ro đến khi đặt hàng an toàn trên phương tiện vận tải tại địa điểm ở Sóng Thần và thông quan XK",
      "Công ty A có trách nhiệm chịu mọi chi phí, rủi ro đến khi dỡ hàng và đặt hàng an toàn tại địa điểm ở Sóng Thần và thông quan XK",
      "Công ty A có quyền lựa chọn giao hàng tại Lâm Đồng hoặc Sóng Thần và thông quan XK",
      "Công ty A có trách nhiệm giao hàng tại Sóng Thần và chuyển giao rủi ro tại Lâm Đồng và thông quan XK"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Công ty A có trách nhiệm chịu mọi chi phí, rủi ro đến khi đặt hàng an toàn trên phương tiện vận tải tại địa điểm ở Sóng Thần và thông quan XK",
    "legalGround": "Incoterms® 2020 — Quy tắc FCA tại địa điểm ngoài nhà máy",
    "explanation": "Công ty A có nhà máy ở Lâm Đồng nhưng giao hàng theo FCA tại Sóng Thần (ngoài cơ sở người bán). Theo FCA Incoterms 2020, Công ty A chịu chi phí và rủi ro đưa hàng đến địa điểm Sóng Thần trên phương tiện vận tải của mình (sẵn sàng để dỡ — KHÔNG phải dỡ hàng) và thông quan xuất khẩu.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UEL — 50 câu GDTMQT — Câu 17"
    ]
  },
  {
    "id": "q-gdtmqt-449",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2010 — Khiếu nại tổn thất hàng hóa nhập khẩu theo CIF",
    "title": "Câu 410: Trong Hợp đồng nhập khẩu hàng hóa của thương nhân Việt Nam đã ký với thương nhân Mỹ, có điều khoản Unit Price: USD 1200/MT CIF Cai Mep Port, Vung Tau City, Vietnam (Incoterms 2010). Khi hàng nhập khẩu về tới Cảng Cái Mép, nhà nhập khẩu kiểm tra thiếu hụt 1 tấn hàng so với Hợp đồng và các chứng từ nhà XK đã gửi. Trong trường hợp này nhà nhập khẩu sẽ khiếu nại với ai?",
    "content": "Trong Hợp đồng nhập khẩu hàng hóa của thương nhân Việt Nam đã ký với thương nhân Mỹ, có điều khoản Unit Price: USD 1200/MT CIF Cai Mep Port, Vung Tau City, Vietnam (Incoterms 2010). Khi hàng nhập khẩu về tới Cảng Cái Mép, nhà nhập khẩu kiểm tra thiếu hụt 1 tấn hàng so với Hợp đồng và các chứng từ nhà XK đã gửi. Trong trường hợp này nhà nhập khẩu sẽ khiếu nại với ai?",
    "options": [
      "Nhà xuất khẩu",
      "Công ty đóng container xuất khẩu",
      "Hãng vận tải và Công ty bảo hiểm",
      "Nhà xuất khẩu và Công ty bảo hiểm"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Hãng vận tải và Công ty bảo hiểm",
    "legalGround": "Incoterms® 2010 — Khiếu nại tổn thất hàng hóa nhập khẩu theo CIF",
    "explanation": "Theo CIF Cảng Cái Mép, rủi ro đã chuyển cho người mua tại cảng đi ở Mỹ. Nếu hàng về đến Cái Mép bị thiếu hụt 1 tấn so với chứng từ người bán đã giao (như B/L, C/W), nhà nhập khẩu cần lập biên bản và khiếu nại Hãng vận tải và Công ty bảo hiểm (chỉ khiếu nại nhà XK nếu chứng minh được người bán giao thiếu ngay từ cảng đi).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UEL — 50 câu GDTMQT — Câu 27"
    ]
  },
  {
    "id": "q-gdtmqt-450",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Tình huống trắc nghiệm Incoterms & Điều khoản giao hàng",
    "type": "multiple_choice",
    "lawReference": "Điều khoản Giao hàng (Shipment) phù hợp với FOB Cat Lai Port",
    "title": "Câu 411: Hợp đồng xuất khẩu của một thương nhân Việt Nam với thương nhân Nhật Bản, trong điều khoản “Price” có nội dung Unit Price: USD 405/MT FOB Cat Lai Port, HCMC, Vietnam (Incoterms 2010), thì điều khoản “Shipment” phù hợp là:",
    "content": "Hợp đồng xuất khẩu của một thương nhân Việt Nam với thương nhân Nhật Bản, trong điều khoản “Price” có nội dung Unit Price: USD 405/MT FOB Cat Lai Port, HCMC, Vietnam (Incoterms 2010), thì điều khoản “Shipment” phù hợp là:",
    "options": [
      "Cảng giao hàng là Cảng Kobe, Nhật Bản và Cảng đến Cảng Cát Lái, HCM",
      "Cảng giao hàng là Cảng Cát Lái, HCM, Việt Nam và Cảng đến là Cảng Kobe, Nhật Bản; hoặc Cảng giao hàng là Cảng Cát Lái, HCM, VN và Cảng đến Cảng Busan, Hàn Quốc đều được",
      "Cảng giao hàng là Cảng Cát Lái, HCM, Việt Nam và Cảng đến là Cảng Kobe, Nhật Bản",
      "Cảng giao hàng là Cảng Cát Lái, HCM, Việt Nam và Cảng đến Cảng Busan, Hàn Quốc"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Cảng giao hàng là Cảng Cát Lái, HCM, Việt Nam và Cảng đến là Cảng Kobe, Nhật Bản; hoặc Cảng giao hàng là Cảng Cát Lái, HCM, VN và Cảng đến Cảng Busan, Hàn Quốc đều được",
    "legalGround": "Điều khoản Giao hàng (Shipment) phù hợp với FOB Cat Lai Port",
    "explanation": "Vì điều kiện giao hàng là FOB Cat Lai Port, HCMC, Vietnam nên cảng bốc hàng (Port of loading) chắc chắn là Cảng Cát Lái; còn cảng đến (Port of discharge) có thể là cảng ở Nhật Bản (Kobe) hoặc cảng ở nước thứ ba (Busan, Hàn Quốc) theo chỉ định của người mua Nhật Bản -> B.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 2.3",
      "UEL — 50 câu GDTMQT — Câu 31"
    ]
  },
  {
    "id": "q-gdtmqt-451",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Bài tập tự luận chọn điều kiện Incoterms & Bảng tóm tắt 11 điều kiện",
    "type": "cloze",
    "lawReference": "Incoterms® 2020 — Thực hành chọn điều kiện giao hàng (Đề Cái Note)",
    "title": "Câu 412: Hãy điền điều kiện Incoterms thích hợp cho các tình huống sau:\nCâu 1 (Nhà nhập khẩu ở TP.HCM, người bán ở Tokyo, Nhật Bản, nơi xuất hàng là cảng Osaka, Nhật Bản):\n(1) 20 xe hơi Toyota 4 chỗ: người bán thông quan xuất khẩu, thuê phương tiện vận tải trả cước tới Việt Nam, nhưng rủi ro chuyển sang người mua sau khi giao cho người vận tải.\n(2) Người mua đề nghị người bán thông quan xuất khẩu, giao hàng cho người vận tải là hết nghĩa vụ.\n(3) 10.000 MTS thép xây dựng: người bán thông quan xuất khẩu, giao xếp xong hàng lên tàu là hết nghĩa vụ.\n(4) Như mục (3) nhưng người bán thuê phương tiện vận tải, trả cước và mua bảo hiểm.\n(5) 05 thùng cá hồi chở bằng đường hàng không: người bán thông quan xuất khẩu, giao hàng cho người vận tải là hết nghĩa vụ.\n\nCâu 2 (Nhà xuất khẩu ở TP.HCM, người mua ở Hồng Kông, nơi đến là TP Rotterdam, Hà Lan):\n(1) 5.000 tấn hồ tiêu: người bán thông quan xuất khẩu, thuê phương tiện vận tải trả cước đến cảng đích; rủi ro chuyển khi xếp xong hàng lên tàu ở nước xuất khẩu.\n(2) Như mục (1) nhưng rủi ro chuyển sau khi người bán giao hàng an toàn trên phương tiện vận tải ở nước nhập khẩu.\n(3) 20 MT cá basa đông lạnh: người bán thông quan xuất khẩu, giao hàng cho người vận tải là hết nghĩa vụ.\n(4) Như mục (3) nhưng người bán thu xếp vận tải và mua bảo hiểm; rủi ro chuyển khi giao cho người vận tải tại nước xuất khẩu.",
    "content": "Hãy điền điều kiện Incoterms thích hợp cho các tình huống sau:\nCâu 1 (Nhà nhập khẩu ở TP.HCM, người bán ở Tokyo, Nhật Bản, nơi xuất hàng là cảng Osaka, Nhật Bản):\n(1) 20 xe hơi Toyota 4 chỗ: người bán thông quan xuất khẩu, thuê phương tiện vận tải trả cước tới Việt Nam, nhưng rủi ro chuyển sang người mua sau khi giao cho người vận tải.\n(2) Người mua đề nghị người bán thông quan xuất khẩu, giao hàng cho người vận tải là hết nghĩa vụ.\n(3) 10.000 MTS thép xây dựng: người bán thông quan xuất khẩu, giao xếp xong hàng lên tàu là hết nghĩa vụ.\n(4) Như mục (3) nhưng người bán thuê phương tiện vận tải, trả cước và mua bảo hiểm.\n(5) 05 thùng cá hồi chở bằng đường hàng không: người bán thông quan xuất khẩu, giao hàng cho người vận tải là hết nghĩa vụ.\n\nCâu 2 (Nhà xuất khẩu ở TP.HCM, người mua ở Hồng Kông, nơi đến là TP Rotterdam, Hà Lan):\n(1) 5.000 tấn hồ tiêu: người bán thông quan xuất khẩu, thuê phương tiện vận tải trả cước đến cảng đích; rủi ro chuyển khi xếp xong hàng lên tàu ở nước xuất khẩu.\n(2) Như mục (1) nhưng rủi ro chuyển sau khi người bán giao hàng an toàn trên phương tiện vận tải ở nước nhập khẩu.\n(3) 20 MT cá basa đông lạnh: người bán thông quan xuất khẩu, giao hàng cho người vận tải là hết nghĩa vụ.\n(4) Như mục (3) nhưng người bán thu xếp vận tải và mua bảo hiểm; rủi ro chuyển khi giao cho người vận tải tại nước xuất khẩu.",
    "clozeTemplate": "Điền quy tắc Incoterms phù hợp cho từng tình huống:\n\nCâu 1 (NK TP.HCM, NB Tokyo, xuất cảng Osaka):\n(1) 20 xe hơi Toyota: NB thông quan XK, thuê PTVT trả cước tới VN; rủi ro chuyển khi giao cho người vận tải -> {{1}}\n(2) NM đề nghị NB thông quan XK, giao hàng cho người vận tải là hết nghĩa vụ -> {{2}}\n(3) 10.000 MTS thép xây dựng: NB thông quan XK, xếp xong hàng lên tàu là hết nghĩa vụ -> {{3}}\n(4) Như (3) nhưng NB thuê PTVT, trả cước và mua bảo hiểm -> {{4}}\n(5) 05 thùng cá hồi đi đường hàng không: NB thông quan XK, giao cho người vận tải -> {{5}}\n\nCâu 2 (XK TP.HCM, NM Hồng Kông, đến Rotterdam):\n(1) 5.000 tấn hồ tiêu: NB thông quan XK, thuê PTVT trả cước đến cảng đích; rủi ro chuyển khi xếp xong lên tàu ở nước XK -> {{6}}\n(2) Như (1) nhưng rủi ro chuyển khi NB giao hàng an toàn trên PTVT ở nước NK -> {{7}}\n(3) 20 MT cá basa đông lạnh: NB thông quan XK, giao cho người vận tải là hết nghĩa vụ -> {{8}}\n(4) Như (3) nhưng NB thuê vận tải và mua bảo hiểm; rủi ro chuyển khi giao cho người vận tải ở nước XK -> {{9}}",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "CPT",
        "acceptableAnswers": [
          "CPT",
          "CPT Ho Chi Minh City",
          "CPT HCMC"
        ]
      },
      {
        "id": 2,
        "answer": "FCA",
        "acceptableAnswers": [
          "FCA",
          "FCA Osaka",
          "FCA Tokyo"
        ]
      },
      {
        "id": 3,
        "answer": "FOB",
        "acceptableAnswers": [
          "FOB",
          "FOB Osaka",
          "FOB Osaka Port"
        ]
      },
      {
        "id": 4,
        "answer": "CIF",
        "acceptableAnswers": [
          "CIF",
          "CIF Ho Chi Minh City",
          "CIF Cat Lai",
          "CIF Sai Gon"
        ]
      },
      {
        "id": 5,
        "answer": "FCA",
        "acceptableAnswers": [
          "FCA",
          "FCA Tokyo",
          "FCA Osaka"
        ]
      },
      {
        "id": 6,
        "answer": "CFR",
        "acceptableAnswers": [
          "CFR",
          "CFR Rotterdam",
          "CFR Rotterdam Port"
        ]
      },
      {
        "id": 7,
        "answer": "DAP",
        "acceptableAnswers": [
          "DAP",
          "DAP Rotterdam",
          "DAP Rotterdam Port"
        ]
      },
      {
        "id": 8,
        "answer": "FCA",
        "acceptableAnswers": [
          "FCA",
          "FCA HCMC",
          "FCA Ho Chi Minh City"
        ]
      },
      {
        "id": 9,
        "answer": "CIP",
        "acceptableAnswers": [
          "CIP",
          "CIP Rotterdam",
          "CIP Rotterdam Port"
        ]
      }
    ],
    "legalGround": "Incoterms® 2020 — Thực hành chọn điều kiện giao hàng (Đề Cái Note)",
    "explanation": "Câu 1: (1) CPT — đa phương thức, NB trả cước, không mua BH, rủi ro chuyển tại nơi đi; (2) FCA — giao người vận tải; (3) FOB — thép rời xếp lên tàu; (4) CIF — FOB + cước + bảo hiểm; (5) FCA — hàng không giao cho người vận tải.\nCâu 2: (1) CFR — hồ tiêu đi tàu, NB trả cước, rủi ro chuyển khi xếp lên tàu; (2) DAP — rủi ro chuyển trên PTVT tại nước NK; (3) FCA — hàng lạnh giao cho người vận tải; (4) CIP — FCA + cước + bảo hiểm.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 2.4",
      "1. [Đề Cái Note — Bài tập Incoterms]"
    ]
  },
  {
    "id": "q-gdtmqt-452",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Bài tập tự luận chọn điều kiện Incoterms & Bảng tóm tắt 11 điều kiện",
    "type": "cloze",
    "lawReference": "Incoterms® 2020 — Thực hành chọn điều kiện giao hàng (UFM/UEF)",
    "title": "Câu 413: Hãy lựa chọn Incoterms thích hợp khi biết nhà nhập khẩu ở TP.HCM, người bán ở TP Osaka, Nhật Bản, nơi xuất hàng đi là cảng Yokohama, Nhật Bản:\n(a) Hàng hóa là xe máy: người bán thông quan xuất khẩu, thuê phương tiện vận tải, trả cước và mua bảo hiểm; rủi ro chuyển sang người mua sau khi giao cho người vận tải.\n(b) Người mua đề nghị người bán thông quan xuất khẩu, giao hàng cho người vận tải là hết nghĩa vụ.\n(c) Hàng hóa là 500 MTS thép xây dựng: người bán thông quan xuất khẩu, giao xếp hàng lên tàu là hết nghĩa vụ.\n(d) Như mục (c) nhưng người bán thuê phương tiện vận tải, trả cước và mua bảo hiểm.\n(e) Hàng hóa là thuốc tây chở bằng đường hàng không: người bán thông quan xuất khẩu, giao hàng cho người vận tải là hết nghĩa vụ.",
    "content": "Hãy lựa chọn Incoterms thích hợp khi biết nhà nhập khẩu ở TP.HCM, người bán ở TP Osaka, Nhật Bản, nơi xuất hàng đi là cảng Yokohama, Nhật Bản:\n(a) Hàng hóa là xe máy: người bán thông quan xuất khẩu, thuê phương tiện vận tải, trả cước và mua bảo hiểm; rủi ro chuyển sang người mua sau khi giao cho người vận tải.\n(b) Người mua đề nghị người bán thông quan xuất khẩu, giao hàng cho người vận tải là hết nghĩa vụ.\n(c) Hàng hóa là 500 MTS thép xây dựng: người bán thông quan xuất khẩu, giao xếp hàng lên tàu là hết nghĩa vụ.\n(d) Như mục (c) nhưng người bán thuê phương tiện vận tải, trả cước và mua bảo hiểm.\n(e) Hàng hóa là thuốc tây chở bằng đường hàng không: người bán thông quan xuất khẩu, giao hàng cho người vận tải là hết nghĩa vụ.",
    "clozeTemplate": "Nhà nhập khẩu ở TP.HCM, người bán ở TP Osaka (Nhật Bản), nơi xuất hàng là cảng Yokohama. Chọn Incoterms thích hợp:\n- (a) Xe máy: NB thông quan XK, thuê PTVT, trả cước và mua bảo hiểm; rủi ro chuyển sau khi giao cho người vận tải -> {{1}}\n- (b) NM đề nghị NB thông quan XK, giao cho người vận tải là hết nghĩa vụ -> {{2}}\n- (c) 500 MTS thép xây dựng: NB thông quan XK, giao hàng lên tàu là hết nghĩa vụ -> {{3}}\n- (d) Như (c) nhưng NB thuê PTVT, trả cước và mua bảo hiểm -> {{4}}\n- (e) Thuốc tây đi đường hàng không: NB thông quan XK, giao cho người vận tải là hết nghĩa vụ -> {{5}}",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "CIP",
        "acceptableAnswers": [
          "CIP",
          "CIP HCMC",
          "CIP Ho Chi Minh City"
        ]
      },
      {
        "id": 2,
        "answer": "FCA",
        "acceptableAnswers": [
          "FCA",
          "FCA Yokohama",
          "FCA Osaka"
        ]
      },
      {
        "id": 3,
        "answer": "FOB",
        "acceptableAnswers": [
          "FOB",
          "FOB Yokohama",
          "FOB Yokohama Port",
          "FCA"
        ]
      },
      {
        "id": 4,
        "answer": "CIF",
        "acceptableAnswers": [
          "CIF",
          "CIF HCMC",
          "CIF Sai Gon",
          "CIF Cat Lai"
        ]
      },
      {
        "id": 5,
        "answer": "FCA",
        "acceptableAnswers": [
          "FCA",
          "FCA Osaka",
          "FCA Yokohama"
        ]
      }
    ],
    "legalGround": "Incoterms® 2020 — Thực hành chọn điều kiện giao hàng (UFM/UEF)",
    "explanation": "(a) CIP: đa phương thức, trả cước + mua BH, rủi ro chuyển khi giao người vận tải. (b) FCA: giao người vận tải. (c) FOB: 500 MTS thép đi tàu biển, xếp lên tàu. (d) CIF: FOB + cước biển + bảo hiểm. (e) FCA: vận tải hàng không giao cho người vận tải.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 2.4",
      "2. [UFM/UEF — Bài tập Incoterms]"
    ]
  },
  {
    "id": "q-gdtmqt-453",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Bài tập tự luận chọn điều kiện Incoterms & Bảng tóm tắt 11 điều kiện",
    "type": "cloze",
    "lawReference": "Incoterms® 2010 — Đề cương FTU Bài tập 1",
    "title": "Câu 414: Nhà nhập khẩu ở Bình Dương (Việt Nam), người bán là công ty Maika (Nga). Hãy lựa chọn điều kiện Incoterms 2010 thích hợp:\n(a) 20.000 tấn phôi thép: người bán làm thủ tục xuất khẩu, giao hàng lên tàu tại cảng Vladivostok, Nga và lấy vận đơn \"shipped on board\".\n(b) Như mục (a) nhưng người bán thuê phương tiện vận tải, trả cước chặng chính và mua bảo hiểm về cảng Sài Gòn; rủi ro chuyển tại nước xuất khẩu.\n(c) Rủi ro chuyển tại nước nhập khẩu sau khi hàng được dỡ xong trên cầu cảng số 2, cảng Sài Gòn, TP.HCM.\n(d) 2 container bột nhựa PE: sau khi làm thủ tục xuất khẩu, giao cho người vận tải tại bãi CY cảng Vladivostok, Nga là hết nghĩa vụ.\n(e) Như mục (d) nhưng người bán thuê phương tiện vận tải, trả cước chặng chính đến CY Bình Dương và mua bảo hiểm; rủi ro chuyển khi giao cho người vận tải ở nước xuất khẩu.",
    "content": "Nhà nhập khẩu ở Bình Dương (Việt Nam), người bán là công ty Maika (Nga). Hãy lựa chọn điều kiện Incoterms 2010 thích hợp:\n(a) 20.000 tấn phôi thép: người bán làm thủ tục xuất khẩu, giao hàng lên tàu tại cảng Vladivostok, Nga và lấy vận đơn \"shipped on board\".\n(b) Như mục (a) nhưng người bán thuê phương tiện vận tải, trả cước chặng chính và mua bảo hiểm về cảng Sài Gòn; rủi ro chuyển tại nước xuất khẩu.\n(c) Rủi ro chuyển tại nước nhập khẩu sau khi hàng được dỡ xong trên cầu cảng số 2, cảng Sài Gòn, TP.HCM.\n(d) 2 container bột nhựa PE: sau khi làm thủ tục xuất khẩu, giao cho người vận tải tại bãi CY cảng Vladivostok, Nga là hết nghĩa vụ.\n(e) Như mục (d) nhưng người bán thuê phương tiện vận tải, trả cước chặng chính đến CY Bình Dương và mua bảo hiểm; rủi ro chuyển khi giao cho người vận tải ở nước xuất khẩu.",
    "clozeTemplate": "Nhà NK ở Bình Dương (VN), người bán là công ty Maika (Nga). Điền đầy đủ điều kiện Incoterms 2010 (quy tắc + địa điểm):\n- (a) 20.000 T phôi thép, NB thông quan XK, giao lên tàu tại cảng Vladivostok lấy B/L \"shipped on board\" -> {{1}}\n- (b) Như (a) nhưng NB thuê tàu, trả cước chặng chính và mua bảo hiểm về cảng Sài Gòn; rủi ro chuyển ở nước XK -> {{2}}\n- (c) Rủi ro chuyển tại nước NK sau khi hàng được dỡ xong trên cầu cảng số 2, cảng Sài Gòn -> {{3}}\n- (d) 2 container bột nhựa PE, thông quan XK rồi giao cho người vận tải tại CY cảng Vladivostok -> {{4}}\n- (e) Như (d) nhưng NB thuê PTVT, trả cước và mua bảo hiểm đến CY Bình Dương; rủi ro chuyển khi giao cho người vận tải ở nước XK -> {{5}}",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "FOB Vladivostok Port, Russia, Incoterms 2010",
        "acceptableAnswers": [
          "FOB Vladivostok Port, Russia, Incoterms 2010",
          "FOB Vladivostok Port",
          "FOB Vladivostok",
          "FOB"
        ]
      },
      {
        "id": 2,
        "answer": "CIF Sai Gon Port, Vietnam, Incoterms 2010",
        "acceptableAnswers": [
          "CIF Sai Gon Port, Vietnam, Incoterms 2010",
          "CIF Sai Gon Port",
          "CIF Sai Gon",
          "CIF"
        ]
      },
      {
        "id": 3,
        "answer": "DAT Berth No. 2, Sai Gon Port, Vietnam, Incoterms 2010",
        "acceptableAnswers": [
          "DAT Berth No. 2, Sai Gon Port, Vietnam, Incoterms 2010",
          "DAT Sai Gon Port",
          "DAT",
          "DPU"
        ]
      },
      {
        "id": 4,
        "answer": "FCA CY Vladivostok, Russia, Incoterms 2010",
        "acceptableAnswers": [
          "FCA CY Vladivostok, Russia, Incoterms 2010",
          "FCA CY Vladimir/Vladivostok, Russia, Incoterms 2010",
          "FCA CY Vladivostok",
          "FCA"
        ]
      },
      {
        "id": 5,
        "answer": "CIP CY Binh Duong, Vietnam, Incoterms 2010",
        "acceptableAnswers": [
          "CIP CY Binh Duong, Vietnam, Incoterms 2010",
          "CIP CY Binh Duong",
          "CIP Binh Duong",
          "CIP"
        ]
      }
    ],
    "legalGround": "Incoterms® 2010 — Đề cương FTU Bài tập 1",
    "explanation": "(a) FOB Vladivostok Port (hàng rời phôi thép lên tàu). (b) CIF Sai Gon Port (thêm cước biển + bảo hiểm, ghi cảng đến). (c) DAT Berth No. 2, Sai Gon Port (đã dỡ hàng xuống cầu cảng — bản 2020 là DPU). (d) FCA CY Vladivostok (hàng container giao tại CY cảng đi). (e) CIP CY Binh Duong (container + cước + bảo hiểm đến đích).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 2.4",
      "4. [Đề cương FTU (Đề 6) — Bài tập 1 (Nhà NK ở Bình Dương, người bán là công ty Maika của Nga)]"
    ]
  },
  {
    "id": "q-gdtmqt-454",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Bài tập tự luận chọn điều kiện Incoterms & Bảng tóm tắt 11 điều kiện",
    "type": "cloze",
    "lawReference": "Incoterms® 2010 — Đề cương FTU Bài tập 2",
    "title": "Câu 415: Nhà xuất khẩu là công ty ABC (Hải Phòng, cảng đi Hải Phòng); người mua là công ty BHK (Đài Loan, cảng Kaohsiung). Hãy lựa chọn điều kiện Incoterms 2010 thích hợp:\n(a) Gạo: sau khi làm thủ tục hải quan xuất khẩu, xếp xong hàng lên tàu và lấy vận đơn thể hiện hàng đã lên tàu là hết nghĩa vụ.\n(b) Như mục (a) nhưng người bán thuê phương tiện vận tải và trả cước tới cảng Kaohsiung, điểm chuyển rủi ro giữ nguyên như mục (a).\n(c) Như mục (b) nhưng người bán mua bảo hiểm cho hàng hóa.\n(d) Rủi ro chuyển khi giao an toàn trên phương tiện vận tải sẵn sàng dỡ xuống tại cảng Kaohsiung; người mua thông quan nhập khẩu.\n(e) Người bán chịu chi phí và rủi ro đưa hàng đã thông quan nhập khẩu đến kho của công ty BHK tại Cao Hùng, Đài Loan, sẵn sàng dỡ xuống.",
    "content": "Nhà xuất khẩu là công ty ABC (Hải Phòng, cảng đi Hải Phòng); người mua là công ty BHK (Đài Loan, cảng Kaohsiung). Hãy lựa chọn điều kiện Incoterms 2010 thích hợp:\n(a) Gạo: sau khi làm thủ tục hải quan xuất khẩu, xếp xong hàng lên tàu và lấy vận đơn thể hiện hàng đã lên tàu là hết nghĩa vụ.\n(b) Như mục (a) nhưng người bán thuê phương tiện vận tải và trả cước tới cảng Kaohsiung, điểm chuyển rủi ro giữ nguyên như mục (a).\n(c) Như mục (b) nhưng người bán mua bảo hiểm cho hàng hóa.\n(d) Rủi ro chuyển khi giao an toàn trên phương tiện vận tải sẵn sàng dỡ xuống tại cảng Kaohsiung; người mua thông quan nhập khẩu.\n(e) Người bán chịu chi phí và rủi ro đưa hàng đã thông quan nhập khẩu đến kho của công ty BHK tại Cao Hùng, Đài Loan, sẵn sàng dỡ xuống.",
    "clozeTemplate": "Nhà XK là công ty ABC (Hải Phòng, cảng đi Hải Phòng); người mua là công ty BHK (Đài Loan, cảng Kaohsiung). Điền điều kiện Incoterms 2010:\n- (a) Gạo: NB thông quan XK, xếp xong hàng lên tàu và lấy vận đơn hàng đã lên tàu -> {{1}}\n- (b) Như (a) nhưng NB thuê PTVT và trả cước tới cảng Kaohsiung, điểm chuyển rủi ro như (a) -> {{2}}\n- (c) Như (b) nhưng NB mua bảo hiểm cho hàng hóa -> {{3}}\n- (d) Chuyển rủi ro khi giao an toàn trên PTVT sẵn sàng dỡ xuống tại cảng Kaohsiung; NM thông quan NK -> {{4}}\n- (e) NB chịu chi phí & rủi ro đưa hàng đã thông quan NK đến kho của BHK tại Cao Hùng, sẵn sàng dỡ xuống -> {{5}}",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "FOB Hai Phong Port, Vietnam, Incoterms 2010",
        "acceptableAnswers": [
          "FOB Hai Phong Port, Vietnam, Incoterms 2010",
          "FOB Hai Phong Port",
          "FOB Hai Phong",
          "FOB"
        ]
      },
      {
        "id": 2,
        "answer": "CFR Kaohsiung Port, Taiwan, Incoterms 2010",
        "acceptableAnswers": [
          "CFR Kaohsiung Port, Taiwan, Incoterms 2010",
          "CFR Kaohsiung Port",
          "CFR Kaohsiung",
          "CFR"
        ]
      },
      {
        "id": 3,
        "answer": "CIF Kaohsiung Port, Taiwan, Incoterms 2010",
        "acceptableAnswers": [
          "CIF Kaohsiung Port, Taiwan, Incoterms 2010",
          "CIF Kaohsiung Port",
          "CIF Kaohsiung",
          "CIF"
        ]
      },
      {
        "id": 4,
        "answer": "DAP Kaohsiung Port, Taiwan, Incoterms 2010",
        "acceptableAnswers": [
          "DAP Kaohsiung Port, Taiwan, Incoterms 2010",
          "DAP Kaohsiung Port",
          "DAP Kaohsiung",
          "DAP"
        ]
      },
      {
        "id": 5,
        "answer": "DDP BHK Co., Kaohsiung, Taiwan, Incoterms 2010",
        "acceptableAnswers": [
          "DDP BHK Co., Kaohsiung, Taiwan, Incoterms 2010",
          "DDP Kaohsiung, Taiwan",
          "DDP BHK Co., Kaohsiung",
          "DDP"
        ]
      }
    ],
    "legalGround": "Incoterms® 2010 — Đề cương FTU Bài tập 2",
    "explanation": "(a) FOB Hai Phong Port. (b) CFR Kaohsiung Port. (c) CIF Kaohsiung Port. (d) DAP Kaohsiung Port (chưa dỡ, chưa thông quan NK). (e) DDP BHK Co., Kaohsiung, Taiwan (đã thông quan NK, chưa dỡ tại kho người mua).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 2.4",
      "5. [Đề cương FTU (Đề 6) — Bài tập 2 (Nhà XK công ty ABC ở Hải Phòng, nơi giao là cảng Hải Phòng; người mua công ty BHK ở Đài Loan)]"
    ]
  },
  {
    "id": "q-gdtmqt-455",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 2)",
    "type": "essay",
    "lawReference": "Incoterms® 2020 (ICC Publication No. 723) — Slide tr. 6, 8, 11",
    "title": "Câu 416: Tổng quan Incoterms: Trả lời các câu hỏi nền tảng về Incoterms: What? Who (ICC)? When (1936)? Why? Nêu rõ những vấn đề Incoterms giải quyết và những vấn đề Incoterms không giải quyết (chuyển quyền sở hữu, vi phạm hợp đồng, phương thức thanh toán...).",
    "content": "**Tổng quan Incoterms:** Trả lời các câu hỏi nền tảng về Incoterms: What? Who (ICC)? When (1936)? Why? Nêu rõ những vấn đề Incoterms giải quyết và những vấn đề Incoterms **không** giải quyết (chuyển quyền sở hữu, vi phạm hợp đồng, phương thức thanh toán...).",
    "legalGround": "Incoterms® 2020 (ICC Publication No. 723) — Slide tr. 6, 8, 11",
    "explanation": "Incoterms chỉ là một phần của điều khoản giao hàng, không thay thế hợp đồng mua bán.",
    "modelAnswer": "1. Tổng quan Incoterms®:\n- What: International Commercial Terms — Bộ quy tắc giải thích các điều kiện thương mại quốc tế.\n- Who: Phòng Thương mại Quốc tế (ICC — International Chamber of Commerce).\n- When: Ban hành lần đầu năm 1936, sửa đổi 8 lần (1953, 1967, 1976, 1980, 1990, 2000, 2010, 2020).\n- Why: Chuẩn hóa ngôn ngữ giao nhận quốc tế, tránh hiểu nhầm do khác biệt tập quán và luật pháp giữa các quốc gia.\n2. Những vấn đề Incoterms GIẢI QUYẾT: Phân chia nghĩa vụ giao nhận, vận tải, bảo hiểm, thông quan XNK; xác định điểm chuyển giao rủi ro và phân bổ chi phí liên quan đến hàng hóa.\n3. Những vấn đề Incoterms KHÔNG GIẢI QUYẾT: Sự tồn tại/hiệu lực của hợp đồng; quy cách hàng hóa; thời điểm, địa điểm, đồng tiền & phương thức thanh toán; chuyển giao quyền sở hữu hàng hóa (title); hậu quả vi phạm hợp đồng, bất khả kháng và cơ chế giải quyết tranh chấp.",
    "evaluationCriteria": {
      "legalBasis": "Incoterms® 2020 (ICC Publication No. 723) — Slide tr. 6, 8, 11",
      "reasoning": "Trả lời đủ 4 câu hỏi What/Who/When/Why và liệt kê rõ hai cột \"Giải quyết\" vs \"Không giải quyết\".",
      "conclusion": "Incoterms chỉ là một phần của điều khoản giao hàng, không thay thế hợp đồng mua bán."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 2.5",
      "Slide bài giảng CH2 — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-456",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 2)",
    "type": "essay",
    "lawReference": "Incoterms® 2020 — Hướng dẫn áp dụng FCA thay FOB cho hàng container (Slide tr. 32)",
    "title": "Câu 417: FCA thay thế FOB/FAS: Dù sử dụng FCA giúp người bán chuyển rủi ro sớm hơn, chịu ít chi phí và rủi ro hơn, thu hồi tiền hàng nhanh hơn, tại sao hiện nay tại Việt Nam việc xuất khẩu hàng đóng container theo điều kiện FOB vẫn phổ biến hơn FCA?",
    "content": "**FCA thay thế FOB/FAS:** Dù sử dụng FCA giúp người bán chuyển rủi ro sớm hơn, chịu ít chi phí và rủi ro hơn, thu hồi tiền hàng nhanh hơn, tại sao hiện nay tại Việt Nam việc xuất khẩu hàng đóng container theo điều kiện FOB vẫn phổ biến hơn FCA?",
    "legalGround": "Incoterms® 2020 — Hướng dẫn áp dụng FCA thay FOB cho hàng container (Slide tr. 32)",
    "explanation": "Từ Incoterms 2020, cơ chế B6 cho phép thỏa thuận cấp on-board B/L trong FCA giúp tháo gỡ rào cản L/C.",
    "modelAnswer": "Lý do thực tiễn tại Việt Nam xuất khẩu hàng container theo FOB vẫn phổ biến hơn FCA:\n1. Thói quen thương mại lâu năm: Doanh nghiệp XNK và nhân viên giao nhận quen sử dụng FOB, ngại thay đổi quy trình.\n2. Yêu cầu thanh toán L/C từ ngân hàng: Nhiều L/C vẫn yêu cầu \"Shipped on board B/L\" làm chứng từ thanh toán (trước Incoterms 2020, FCA chưa có điều khoản thỏa thuận cấp on-board B/L rõ ràng).\n3. Sức ép đàm phán từ người mua nước ngoài: Người mua muốn kéo dài trách nhiệm và chi phí nội địa/xếp hàng tại cảng đi (THC, phí lưu bãi CY) về phía người bán Việt Nam.\n4. Nhận thức rủi ro chưa đầy đủ: Nhiều doanh nghiệp chưa đánh giá hết rủi ro khoảng trống khi hàng container đã giao vào bãi CY nhưng chưa lên tàu.",
    "evaluationCriteria": {
      "legalBasis": "Incoterms® 2020 — Hướng dẫn áp dụng FCA thay FOB cho hàng container (Slide tr. 32)",
      "reasoning": "Phân tích cả nguyên nhân chủ quan (thói quen, thiếu hiểu biết rủi ro) và khách quan (L/C, áp lực từ người mua).",
      "conclusion": "Từ Incoterms 2020, cơ chế B6 cho phép thỏa thuận cấp on-board B/L trong FCA giúp tháo gỡ rào cản L/C."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 2.5",
      "Slide bài giảng CH2 — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-457",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 2)",
    "type": "essay",
    "lawReference": "Incoterms® 2020 — Quy tắc FAS (A2) — Slide tr. 35–38",
    "title": "Câu 418: FAS (Free Alongside Ship): Trong thực tế giao nhận cảng biển, việc \"đặt hàng dọc mạn tàu\" (alongside ship) được thực hiện cụ thể như thế nào (khi tàu cập cầu cảng và khi tàu neo ngoài khơi dùng sà lan)?",
    "content": "**FAS (Free Alongside Ship):** Trong thực tế giao nhận cảng biển, việc \"đặt hàng dọc mạn tàu\" (alongside ship) được thực hiện cụ thể như thế nào (khi tàu cập cầu cảng và khi tàu neo ngoài khơi dùng sà lan)?",
    "legalGround": "Incoterms® 2020 — Quy tắc FAS (A2) — Slide tr. 35–38",
    "explanation": "Rủi ro và chi phí chuyển sang người mua ngay khi hàng đặt dọc mạn tàu; việc cẩu hàng lên tàu do người mua chịu.",
    "modelAnswer": "Thực hiện nghĩa vụ \"đặt hàng dọc mạn tàu\" (Free Alongside Ship — FAS) trong thực tiễn cảng biển:\n1. Khi tàu cập cầu cảng (at quay/berth): Người bán vận chuyển hàng đến đặt trực tiếp trên cầu cảng ngay dọc mạn con tàu do người mua chỉ định (trong tầm với cần cẩu tàu hoặc cẩu bờ) đúng thời hạn quy định.\n2. Khi tàu neo đậu ngoài khơi (anchorage) không cập cầu cảng được: Người bán phải thuê sà lan/tàu chuyển tải (lighter/barge) chở hàng ra áp sát dọc mạn tàu biển đang neo ngoài khơi để sẵn sàng bốc lên tàu.",
    "evaluationCriteria": {
      "legalBasis": "Incoterms® 2020 — Quy tắc FAS (A2) — Slide tr. 35–38",
      "reasoning": "Phân biệt chính xác 2 tình huống thực tế: cầu cảng (quay) và sà lan ngoài khơi (barge).",
      "conclusion": "Rủi ro và chi phí chuyển sang người mua ngay khi hàng đặt dọc mạn tàu; việc cẩu hàng lên tàu do người mua chịu."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 2.5",
      "Slide bài giảng CH2 — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-458",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 2)",
    "type": "essay",
    "lawReference": "Incoterms® 2020 — Quy tắc FOB (A2/A3) — Slide tr. 44",
    "title": "Câu 419: FOB — Chuyển giao rủi ro \"On Board\":\nHiểu thế nào về khái niệm \"on board\" và thời điểm chuyển rủi ro theo FOB Incoterms 2020?\nNếu hàng hóa bị rơi trong quá trình bốc hàng và rớt xuống sàn tàu gây thiệt hại, ai chịu rủi ro?\nNếu hàng bị hư hỏng trong quá trình bốc hàng khi chỉ mới có một phần lô hàng được đặt lên tàu thì rủi ro được phân chia thế nào?",
    "content": "**FOB — Chuyển giao rủi ro \"On Board\":**\n* Hiểu thế nào về khái niệm *\"on board\"* và thời điểm chuyển rủi ro theo FOB Incoterms 2020?\n* Nếu hàng hóa bị rơi trong quá trình bốc hàng và rớt xuống sàn tàu gây thiệt hại, ai chịu rủi ro?\n* Nếu hàng bị hư hỏng trong quá trình bốc hàng khi chỉ mới có một phần lô hàng được đặt lên tàu thì rủi ro được phân chia thế nào?",
    "legalGround": "Incoterms® 2020 — Quy tắc FOB (A2/A3) — Slide tr. 44",
    "explanation": "Khuyến nghị ghi rõ định nghĩa \"on board\" theo tập quán cảng hoặc chuyển sang FCA nếu hàng đóng container.",
    "modelAnswer": "1. Khái niệm \"On Board\" theo FOB Incoterms® 2020: Bỏ ranh giới \"lan can tàu\" (ship's rail) của Incoterms 2000; hàng hóa được coi là đã giao và chuyển rủi ro khi hàng đã được đặt an toàn trên boong/trong hầm tàu tại cảng bốc hàng theo tập quán cảng.\n2. Nếu hàng bị rơi trong quá trình bốc và rớt xuống sàn tàu gây thiệt hại: Hàng chưa được đặt an toàn/ổn định trên tàu trong quá trình bốc hàng -> Người bán chịu rủi ro.\n3. Nếu hàng hư hỏng trong lúc bốc khi mới có một phần lô hàng lên tàu: Phần hàng đã được đặt an toàn trên tàu thuộc rủi ro của người mua; phần hàng đang bốc hoặc chưa lên tàu vẫn thuộc rủi ro của người bán.",
    "evaluationCriteria": {
      "legalBasis": "Incoterms® 2020 — Quy tắc FOB (A2/A3) — Slide tr. 44",
      "reasoning": "Phân biệt điểm chuyển rủi ro \"on board\" so với \"ship's rail\" cũ và giải quyết chuẩn xác cả 2 tình huống rơi hàng/giao từng phần.",
      "conclusion": "Khuyến nghị ghi rõ định nghĩa \"on board\" theo tập quán cảng hoặc chuyển sang FCA nếu hàng đóng container."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 2.5",
      "Slide bài giảng CH2 — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-459",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 2)",
    "type": "essay",
    "lawReference": "Incoterms® 2020 — So sánh FOB và CFR (Slide tr. 52)",
    "title": "Câu 420: So sánh CFR và FOB: Phân tích sự khác biệt về chi phí bốc hàng và rủi ro dỡ hàng giữa CFR và FOB.",
    "content": "**So sánh CFR và FOB:** Phân tích sự khác biệt về chi phí bốc hàng và rủi ro dỡ hàng giữa CFR và FOB.",
    "legalGround": "Incoterms® 2020 — So sánh FOB và CFR (Slide tr. 52)",
    "explanation": "Lưu ý đặc thù cước tàu chợ (Liner Terms) vs tàu chuyến (Charter Party) ảnh hưởng trực tiếp tới chi phí dỡ hàng CFR.",
    "modelAnswer": "So sánh CFR và FOB về chi phí bốc hàng và rủi ro/chi phí dỡ hàng:\n1. Điểm giống: Cả hai đều chỉ dùng cho vận tải biển/thủy nội địa; người bán làm thủ tục XK; rủi ro chuyển giao tại cùng một điểm (khi hàng xếp an toàn lên tàu tại cảng bốc).\n2. Chi phí bốc hàng (Loading cost): Trong FOB, người bán trực tiếp trả chi phí bốc hàng lên tàu (tàu do người mua thuê theo điều kiện FI/FIO); Trong CFR, người bán là người thuê tàu nên chi phí bốc hàng do người bán trả (nằm trong cước Liner Terms hoặc người bán tự trả thêm).\n3. Chi phí & rủi ro dỡ hàng (Unloading): Rủi ro dỡ hàng ở cảng đến đều thuộc về NGƯỜI MUA. Về chi phí dỡ hàng: trong FOB người mua luôn chịu; trong CFR nếu hợp đồng vận tải của người bán đã bao gồm phí dỡ (Liner Terms) thì người bán chịu và không được đòi lại người mua, còn nếu không bao gồm (FO/FIO) thì người mua chịu.",
    "evaluationCriteria": {
      "legalBasis": "Incoterms® 2020 — So sánh FOB và CFR (Slide tr. 52)",
      "reasoning": "Phân tách rạch ròi rủi ro vs chi phí ở cả hai đầu cảng đi và cảng đến.",
      "conclusion": "Lưu ý đặc thù cước tàu chợ (Liner Terms) vs tàu chuyến (Charter Party) ảnh hưởng trực tiếp tới chi phí dỡ hàng CFR."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 2.5",
      "Slide bài giảng CH2 — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-460",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 2)",
    "type": "essay",
    "lawReference": "Incoterms® 2020 (A5 CIF/CIP) & Institute Cargo Clauses A/C (Slide tr. 56, 69)",
    "title": "Câu 421: Bảo hiểm trong CIF & CIP: Mua bảo hiểm trong điều kiện CIF (mức tối thiểu ICC C) hoặc CIP (mức tối đa ICC A theo Incoterms 2020) có đảm bảo người mua chắc chắn được bồi thường mọi tổn thất không? Vì sao giá trị bảo hiểm tối thiểu được quy định bằng 110% giá trị hợp đồng?",
    "content": "**Bảo hiểm trong CIF & CIP:** Mua bảo hiểm trong điều kiện CIF (mức tối thiểu ICC C) hoặc CIP (mức tối đa ICC A theo Incoterms 2020) có đảm bảo người mua chắc chắn được bồi thường mọi tổn thất không? Vì sao giá trị bảo hiểm tối thiểu được quy định bằng **110%** giá trị hợp đồng?",
    "legalGround": "Incoterms® 2020 (A5 CIF/CIP) & Institute Cargo Clauses A/C (Slide tr. 56, 69)",
    "explanation": "Nếu cần bảo hiểm rủi ro chiến tranh/đình công hoặc bảo vệ cao hơn cho hàng đi CIF, người mua cần yêu cầu nâng điều kiện bảo hiểm trong hợp đồng.",
    "modelAnswer": "1. Mua bảo hiểm trong CIF (ICC C) hay CIP (ICC A) có đảm bảo bồi thường MỌI tổn thất không? KHÔNG. Ngay cả mức cao nhất ICC A (All Risks) vẫn có các điều khoản loại trừ bảo hiểm (Exclusions): nội tỳ/bản chất hàng hóa, hao hụt tự nhiên, đóng gói không đủ tiêu chuẩn, lỗi cố ý của người được bảo hiểm, chậm trễ, chiến tranh và đình công (phải mua bảo hiểm bổ sung riêng).\n2. Vì sao giá trị bảo hiểm tối thiểu là 110% giá hợp đồng?\n- 100% giá trị hợp đồng (giá CIF/CIP) để bù đắp vốn gốc hàng hóa, cước vận tải và phí bảo hiểm.\n- Cộng thêm 10% đại diện cho khoản lãi dự kiến tối thiểu (anticipated profit) hoặc chi phí phát sinh mà nhà nhập khẩu kỳ vọng thu được từ thương vụ khi hàng về an toàn.",
    "evaluationCriteria": {
      "legalBasis": "Incoterms® 2020 (A5 CIF/CIP) & Institute Cargo Clauses A/C (Slide tr. 56, 69)",
      "reasoning": "Chỉ rõ các rủi ro bị loại trừ ngay cả ở ICC A và giải thích cơ cấu 100% giá trị + 10% lãi dự kiến.",
      "conclusion": "Nếu cần bảo hiểm rủi ro chiến tranh/đình công hoặc bảo vệ cao hơn cho hàng đi CIF, người mua cần yêu cầu nâng điều kiện bảo hiểm trong hợp đồng."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 2.5",
      "Slide bài giảng CH2 — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-461",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 2)",
    "type": "essay",
    "lawReference": "Incoterms® 2020 — Lưu ý Nhóm C (Slide tr. 70)",
    "title": "Câu 422: Lưu ý chung Nhóm C (CFR, CIF, CPT, CIP): Vì sao cần phân biệt điểm chuyển giao rủi ro và điểm chuyển giao chi phí? Tại sao trong hợp đồng Nhóm C không nên quy định thời gian hàng đến (ví dụ \"Shipment to be arrived at discharging port not later than...\") mà chỉ nên quy định thời hạn giao hàng/gửi hàng?",
    "content": "**Lưu ý chung Nhóm C (CFR, CIF, CPT, CIP):** Vì sao cần phân biệt điểm chuyển giao rủi ro và điểm chuyển giao chi phí? Tại sao trong hợp đồng Nhóm C **không nên** quy định thời gian hàng đến (ví dụ *\"Shipment to be arrived at discharging port not later than...\"*) mà chỉ nên quy định thời hạn giao hàng/gửi hàng?",
    "legalGround": "Incoterms® 2020 — Lưu ý Nhóm C (Slide tr. 70)",
    "explanation": "Trong hợp đồng Nhóm C chỉ quy định ngày/thời hạn giao hàng (Latest date of shipment) tại cảng/nơi đi.",
    "modelAnswer": "1. Tầm quan trọng của việc phân biệt điểm chuyển rủi ro và điểm chuyển chi phí ở Nhóm C: Nhóm C là các hợp đồng \"gửi hàng đi\" (shipment contracts), KHÔNG phải hợp đồng \"hàng đến\" (arrival contracts). Người bán trả cước (và BH) đến đích, nhưng đã hoàn thành nghĩa vụ giao hàng và chuyển rủi ro ngay tại nước xuất khẩu.\n2. Vì sao KHÔNG nên quy định thời gian hàng đến trong hợp đồng Nhóm C (như \"Shipment to be arrived at discharging port not later than...\"): Quy định thời hạn hàng đến biến hợp đồng Nhóm C thành cam kết bảo đảm hàng đến đúng hạn (như Nhóm D), tạo mâu thuẫn pháp lý nghiêm trọng với bản chất chuyển rủi ro tại nơi đi của Nhóm C và đẩy rủi ro chậm trễ trên đường vận tải về phía người bán.",
    "evaluationCriteria": {
      "legalBasis": "Incoterms® 2020 — Lưu ý Nhóm C (Slide tr. 70)",
      "reasoning": "Làm nổi bật bản chất Shipment Contract vs Arrival Contract và xung đột pháp lý nếu ghi ngày hàng đến.",
      "conclusion": "Trong hợp đồng Nhóm C chỉ quy định ngày/thời hạn giao hàng (Latest date of shipment) tại cảng/nơi đi."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 2.5",
      "Slide bài giảng CH2 — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-462",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 2)",
    "type": "essay",
    "lawReference": "Incoterms® 2020 — Quy tắc DAP & DPU (Slide tr. 76, 79–80)",
    "title": "Câu 423: DAP & DPU (so sánh với DAT 2010):\nPhân biệt khái niệm \"Terminal\" trong DAT 2010 và địa điểm đến bất kỳ trong DPU 2020.\nTrong DAP và DPU, nếu người mua không hoàn thành thủ tục thông quan nhập khẩu khiến hàng bị lưu giữ tại cảng/cửa khẩu đến thì ai chịu rủi ro và chi phí phát sinh? Nếu hàng hóa được vận chuyển tiếp từ điểm giao hàng DPU thì ai chịu chi phí?",
    "content": "**DAP & DPU (so sánh với DAT 2010):**\n* Phân biệt khái niệm *\"Terminal\"* trong DAT 2010 và địa điểm đến bất kỳ trong DPU 2020.\n* Trong DAP và DPU, nếu người mua không hoàn thành thủ tục thông quan nhập khẩu khiến hàng bị lưu giữ tại cảng/cửa khẩu đến thì ai chịu rủi ro và chi phí phát sinh? Nếu hàng hóa được vận chuyển tiếp từ điểm giao hàng DPU thì ai chịu chi phí?",
    "legalGround": "Incoterms® 2020 — Quy tắc DAP & DPU (Slide tr. 76, 79–80)",
    "explanation": "Cần nêu thật cụ thể địa điểm dỡ hàng và đảm bảo nơi đó có đủ thiết bị dỡ hàng khi chọn DPU.",
    "modelAnswer": "1. Phân biệt \"Terminal\" (DAT 2010) và \"Place\" (DPU 2020): DAT 2010 dễ gây hiểu nhầm điểm dỡ hàng chỉ giới hạn ở nhà ga, cầu cảng, bãi container (terminal); DPU 2020 mở rộng sang BẤT KỲ địa điểm đến nào (kho, nhà máy, công trường...) miễn là người bán dỡ hàng xong tại đó.\n2. Nếu người mua không hoàn thành thủ tục thông quan nhập khẩu trong DAP/DPU khiến hàng bị lưu giữ tại cảng/cửa khẩu: Theo mục B7/B3/B9, thông quan nhập khẩu là nghĩa vụ của người mua -> mọi rủi ro mất mát/hư hỏng và chi phí lưu kho bãi/phạt phát sinh do chậm thông quan NK thuộc về NGƯỜI MUA.\n3. Nếu hàng hóa được vận chuyển tiếp từ điểm giao hàng DPU: Rủi ro và nghĩa vụ của người bán đã kết thúc sau khi dỡ hàng tại điểm DPU quy định -> mọi chi phí và rủi ro vận chuyển tiếp theo thuộc về NGƯỜI MUA.",
    "evaluationCriteria": {
      "legalBasis": "Incoterms® 2020 — Quy tắc DAP & DPU (Slide tr. 76, 79–80)",
      "reasoning": "Giải quyết đủ cả 3 ý: mở rộng khái niệm địa điểm, hậu quả không thông quan NK và chi phí vận tải sau điểm DPU.",
      "conclusion": "Cần nêu thật cụ thể địa điểm dỡ hàng và đảm bảo nơi đó có đủ thiết bị dỡ hàng khi chọn DPU."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 2.5",
      "Slide bài giảng CH2 — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-463",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 2)",
    "type": "essay",
    "lawReference": "Incoterms® 2020 — Quy tắc DDP (A2/A7/B9) — Slide tr. 82",
    "title": "Câu 424: DDP (Delivered Duty Paid): Phân tích nghĩa vụ thông quan nhập khẩu và rủi ro dỡ hàng tại điểm đến trong điều kiện DDP.",
    "content": "**DDP (Delivered Duty Paid):** Phân tích nghĩa vụ thông quan nhập khẩu và rủi ro dỡ hàng tại điểm đến trong điều kiện DDP.",
    "legalGround": "Incoterms® 2020 — Quy tắc DDP (A2/A7/B9) — Slide tr. 82",
    "explanation": "Cảnh báo rủi ro pháp lý khi doanh nghiệp nước ngoài đứng tên thông quan nhập khẩu ở quốc gia có rào cản hành chính cao.",
    "modelAnswer": "1. Nghĩa vụ thông quan nhập khẩu trong DDP: Người bán phải tự chịu mọi chi phí và rủi ro để làm thủ tục thông quan nhập khẩu, xin giấy phép nhập khẩu (nếu có), nộp toàn bộ thuế nhập khẩu, thuế VAT nhập khẩu và các lệ phí liên quan. (Lưu ý: Nếu người bán không có tư cách pháp nhân/đại diện tại nước NK để đứng tên tờ khai NK thì không nên chọn DDP mà nên dùng DAP).\n2. Rủi ro dỡ hàng tại điểm đến trong DDP: Tương tự DAP (và khác DPU), trong DDP người bán giao hàng trên phương tiện vận tải đến, SẴN SÀNG ĐỂ DỠ tại địa điểm quy định. Do đó chi phí và rủi ro dỡ hàng thuộc về NGƯỜI MUA (trừ khi hợp đồng vận tải của người bán đã bao gồm phí dỡ).",
    "evaluationCriteria": {
      "legalBasis": "Incoterms® 2020 — Quy tắc DDP (A2/A7/B9) — Slide tr. 82",
      "reasoning": "Nhấn mạnh DDP là mức nghĩa vụ cao nhất về thuế & thủ tục NK nhưng KHÔNG bao gồm nghĩa vụ dỡ hàng.",
      "conclusion": "Cảnh báo rủi ro pháp lý khi doanh nghiệp nước ngoài đứng tên thông quan nhập khẩu ở quốc gia có rào cản hành chính cao."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 2.5",
      "Slide bài giảng CH2 — Câu 9"
    ]
  },
  {
    "id": "q-gdtmqt-464",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 2)",
    "type": "essay",
    "lawReference": "Thực tiễn ngoại thương Việt Nam — Phân tích \"Xuất FOB, Nhập CIF\" (Slide tr. 89)",
    "title": "Câu 425: Tranh chấp thực tế khi \"Xuất FOB, Nhập CIF\": Phân tích các rủi ro và tranh chấp thường gặp khi doanh nghiệp Việt Nam xuất khẩu theo FOB (tàu không vào được cảng, chậm cấp B/L do người NK chưa trả cước, phạt xếp chậm, tàu già) và nhập khẩu theo CIF (tàu không vào được cảng, chi phí dỡ hàng bất hợp lý, bảo hiểm tối thiểu).",
    "content": "**Tranh chấp thực tế khi \"Xuất FOB, Nhập CIF\":** Phân tích các rủi ro và tranh chấp thường gặp khi doanh nghiệp Việt Nam xuất khẩu theo FOB (tàu không vào được cảng, chậm cấp B/L do người NK chưa trả cước, phạt xếp chậm, tàu già) và nhập khẩu theo CIF (tàu không vào được cảng, chi phí dỡ hàng bất hợp lý, bảo hiểm tối thiểu).",
    "legalGround": "Thực tiễn ngoại thương Việt Nam — Phân tích \"Xuất FOB, Nhập CIF\" (Slide tr. 89)",
    "explanation": "Khuyến nghị doanh nghiệp nâng cao năng lực logistics để chuyển dần sang Xuất CIF/CIP và Nhập FOB/FCA khi có lợi thế đàm phán.",
    "modelAnswer": "Phân tích rủi ro thực tế từ tập quán \"Xuất FOB, Nhập CIF\" của doanh nghiệp Việt Nam:\n1. Rủi ro khi Xuất khẩu FOB:\n- Người mua chỉ định tàu không vào được cảng bốc đúng hạn -> người bán tốn phí lưu kho bãi, giảm chất lượng nông/thủy sản.\n- Người mua chỉ định forwarder/hãng tàu kém uy tín hoặc người mua chưa trả cước nên hãng tàu giữ/chậm cấp B/L -> người bán không kịp xuất trình chứng từ đòi tiền L/C.\n- Người mua thuê tàu già, tàu không đủ điều kiện kỹ thuật hoặc phạt xếp chậm (demurrage) bất lợi cho người bán.\n2. Rủi ro khi Nhập khẩu CIF:\n- Người bán thuê tàu già, đi vòng, không vào được cảng đích -> hàng đến trễ, hư hỏng (trong khi rủi ro chặng biển thuộc về người mua VN).\n- Chi phí dỡ hàng và phụ phí cảng đến (local charges: D/O, CIC, THC...) bị đại lý hãng tàu của người bán thu giá cao bất hợp lý.\n- Người bán chỉ mua bảo hiểm mức tối thiểu (ICC C) nên nhiều rủi ro thực tế (mất cắp, nước mưa, hư hỏng bộ phận) không được bồi thường.",
    "evaluationCriteria": {
      "legalBasis": "Thực tiễn ngoại thương Việt Nam — Phân tích \"Xuất FOB, Nhập CIF\" (Slide tr. 89)",
      "reasoning": "Nêu đủ các nhóm rủi ro thực tiễn ở cả hai chiều xuất FOB và nhập CIF.",
      "conclusion": "Khuyến nghị doanh nghiệp nâng cao năng lực logistics để chuyển dần sang Xuất CIF/CIP và Nhập FOB/FCA khi có lợi thế đàm phán."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 2.5",
      "Slide bài giảng CH2 — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-465",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 2)",
    "type": "essay",
    "lawReference": "Điều 3 UCP 600 (ICC) & Điều 33 CISG 1980 (Slide tr. 104, 108)",
    "title": "Câu 426: Điều khoản giao hàng (Delivery) theo UCP 600 Điều 3: Điều khoản giao hàng có tính bắt buộc không? Cụm từ \"vào ngày hoặc vào khoảng ngày\" (on or about) được giải thích như thế nào theo Điều 3 UCP 600 (khoảng thời gian ±5 ngày lịch tính cả ngày đầu và ngày cuối)?",
    "content": "**Điều khoản giao hàng (Delivery) theo UCP 600 Điều 3:** Điều khoản giao hàng có tính bắt buộc không? Cụm từ *\"vào ngày hoặc vào khoảng ngày\"* (*on or about*) được giải thích như thế nào theo Điều 3 UCP 600 (khoảng thời gian ±5 ngày lịch tính cả ngày đầu và ngày cuối)?",
    "legalGround": "Điều 3 UCP 600 (ICC) & Điều 33 CISG 1980 (Slide tr. 104, 108)",
    "explanation": "Tránh dùng các cụm từ mơ hồ như \"immediately\", \"as soon as possible\" vì UCP 600 Điều 3 quy định ngân hàng sẽ bỏ qua chúng.",
    "modelAnswer": "1. Tính bắt buộc của điều khoản giao hàng (Delivery): Trong hợp đồng mua bán hàng hóa quốc tế, điều khoản giao hàng là điều khoản cực kỳ quan trọng về mặt thực tiễn (xác định thời gian, địa điểm, phương thức giao và điều kiện Incoterms), tuy nhiên theo Luật Thương mại 2005 và CISG 1980 (Điều 33), nếu hợp đồng không quy định thời hạn cụ thể thì hợp đồng vẫn không vô hiệu mà áp dụng thời hạn hợp lý.\n2. Giải thích cụm từ \"vào ngày hoặc vào khoảng ngày\" (\"on or about\") theo Điều 3 UCP 600: Cụm từ \"on or about\" hoặc tương tự được hiểu là sự kiện (giao hàng) phải xảy ra trong khoảng thời gian từ 05 ngày lịch trước đến 05 ngày lịch sau ngày đã chỉ định, tính cả ngày đầu và ngày cuối (tổng cộng 11 ngày lịch).",
    "evaluationCriteria": {
      "legalBasis": "Điều 3 UCP 600 (ICC) & Điều 33 CISG 1980 (Slide tr. 104, 108)",
      "reasoning": "Nêu chính xác quy tắc ±5 ngày lịch tính cả ngày đầu và ngày cuối (inclusive of both start and end dates).",
      "conclusion": "Tránh dùng các cụm từ mơ hồ như \"immediately\", \"as soon as possible\" vì UCP 600 Điều 3 quy định ngân hàng sẽ bỏ qua chúng."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 2.5",
      "Slide bài giảng CH2 — Câu 11"
    ]
  },
  {
    "id": "q-gdtmqt-466",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Khái quát, Nguồn luật điều chỉnh (CISG 1980, LTM 2005, BLDS 2015) & Hiệu lực hợp đồng",
    "type": "multiple_choice",
    "lawReference": "Luật Thương mại Việt Nam 2005 & Bộ luật Dân sự 2015",
    "title": "Câu 427: Theo luật pháp Việt Nam, hợp đồng mua bán hàng hóa quốc tế bị vô hiệu nếu:",
    "content": "Theo luật pháp Việt Nam, hợp đồng mua bán hàng hóa quốc tế bị vô hiệu nếu:",
    "options": [
      "Được ký kết mà không có điều khoản về giá.",
      "Được ký kết mà không có ngày ký hợp đồng.",
      "Được ký kết mà không có điều khoản hợp pháp.",
      "Không có đáp án nào đúng."
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Không có đáp án nào đúng.",
    "legalGround": "Luật Thương mại Việt Nam 2005 & Bộ luật Dân sự 2015",
    "explanation": "Không có đáp án nào đúng. Luật Thương mại 2005 đã bãi bỏ yêu cầu bắt buộc 6 điều khoản chủ yếu của LTM 1997; thiếu điều khoản giá hay ngày ký không mặc nhiên làm hợp đồng vô hiệu (Điều 52 LTM 2005 cho phép xác định giá theo giá thị trường).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.1",
      "Đề 2 (VN) — Câu 17"
    ]
  },
  {
    "id": "q-gdtmqt-467",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Khái quát, Nguồn luật điều chỉnh (CISG 1980, LTM 2005, BLDS 2015) & Hiệu lực hợp đồng",
    "type": "multiple_choice",
    "lawReference": "Điều 117 Bộ luật Dân sự 2015 & Giáo trình GDTMQT",
    "title": "Câu 428: Điều kiện hiệu lực của hợp đồng mua bán hàng hóa quốc tế:",
    "content": "Điều kiện hiệu lực của hợp đồng mua bán hàng hóa quốc tế:",
    "options": [
      "Chủ thể hợp đồng có đủ tư cách pháp lý để ký kết hợp đồng",
      "Đại diện ký hợp đồng phải hợp pháp",
      "Hợp đồng phải là thỏa thuận thực sự giữa các bên",
      "Tất cả đều đúng"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Tất cả đều đúng",
    "legalGround": "Điều 117 Bộ luật Dân sự 2015 & Giáo trình GDTMQT",
    "explanation": "Tất cả đều đúng: Hợp đồng mua bán hàng hóa quốc tế có hiệu lực khi chủ thể đủ tư cách pháp lý, người đại diện ký kết hợp pháp, và hợp đồng là sự thỏa thuận tự nguyện thực sự giữa các bên (cùng đối tượng, nội dung, hình thức hợp pháp).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.1",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 12"
    ]
  },
  {
    "id": "q-gdtmqt-468",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Khái quát, Nguồn luật điều chỉnh (CISG 1980, LTM 2005, BLDS 2015) & Hiệu lực hợp đồng",
    "type": "multiple_choice",
    "lawReference": "Luật Thương mại Việt Nam 2005",
    "title": "Câu 429: Theo Luật Thương mại Việt Nam 2005, HĐMBHHQT phải có bao nhiêu điều khoản cơ bản?",
    "content": "Theo Luật Thương mại Việt Nam 2005, HĐMBHHQT phải có bao nhiêu điều khoản cơ bản?",
    "options": [
      "6",
      "7",
      "8",
      "Luật không quy định"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Luật không quy định",
    "legalGround": "Luật Thương mại Việt Nam 2005",
    "explanation": "Luật Thương mại 2005 không quy định bắt buộc một số lượng điều khoản cơ bản cố định như 6 điều khoản của Luật Thương mại 1997.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.1",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 17"
    ]
  },
  {
    "id": "q-gdtmqt-469",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Khái quát, Nguồn luật điều chỉnh (CISG 1980, LTM 2005, BLDS 2015) & Hiệu lực hợp đồng",
    "type": "true_false",
    "lawReference": "Điều 168 Luật Thương mại Việt Nam 2005",
    "title": "Câu 430: Luật Thương mại Việt Nam 2005 quy định hợp đồng đại lý phải bằng văn bản hoặc có hình thức tương đương văn bản.",
    "content": "Luật Thương mại Việt Nam 2005 quy định hợp đồng đại lý phải bằng văn bản hoặc có hình thức tương đương văn bản.",
    "correctBool": true,
    "legalGround": "Điều 168 Luật Thương mại Việt Nam 2005",
    "explanation": "Đúng. Theo Điều 168 LTM 2005, hợp đồng đại lý phải được lập thành văn bản hoặc bằng hình thức khác có giá trị pháp lý tương đương.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 3.1",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-470",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Khái quát, Nguồn luật điều chỉnh (CISG 1980, LTM 2005, BLDS 2015) & Hiệu lực hợp đồng",
    "type": "multiple_choice",
    "lawReference": "Điều 50 Luật Thương mại Việt Nam 1997",
    "title": "Câu 431: Theo Luật Thương mại Việt Nam 1997, HĐMBHHQT phải có bao nhiêu điều khoản cơ bản?",
    "content": "Theo Luật Thương mại Việt Nam 1997, HĐMBHHQT phải có bao nhiêu điều khoản cơ bản?",
    "options": [
      "6",
      "7",
      "8",
      "Luật không quy định"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "6",
    "legalGround": "Điều 50 Luật Thương mại Việt Nam 1997",
    "explanation": "Theo Điều 50 LTM 1997, hợp đồng mua bán hàng hóa với thương nhân nước ngoài bắt buộc có 6 điều khoản chủ yếu: Tên hàng, Số lượng, Quy cách chất lượng, Giá cả, Phương thức thanh toán, Địa điểm và thời hạn giao nhận hàng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.1",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 17"
    ]
  },
  {
    "id": "q-gdtmqt-471",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Khái quát, Nguồn luật điều chỉnh (CISG 1980, LTM 2005, BLDS 2015) & Hiệu lực hợp đồng",
    "type": "multiple_choice",
    "lawReference": "Điều 168 Luật Thương mại Việt Nam 2005",
    "title": "Câu 432: Hình thức của hợp đồng đại lý theo Luật Thương mại Việt Nam 2005?",
    "content": "Hình thức của hợp đồng đại lý theo Luật Thương mại Việt Nam 2005?",
    "options": [
      "Văn bản và tương đương văn bản",
      "Luật không quy định"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Văn bản và tương đương văn bản",
    "legalGround": "Điều 168 Luật Thương mại Việt Nam 2005",
    "explanation": "Theo Điều 168 LTM 2005, hợp đồng đại lý phải lập thành văn bản hoặc hình thức khác có giá trị tương đương văn bản.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.1",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 11"
    ]
  },
  {
    "id": "q-gdtmqt-472",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Khái quát, Nguồn luật điều chỉnh (CISG 1980, LTM 2005, BLDS 2015) & Hiệu lực hợp đồng",
    "type": "multiple_choice",
    "lawReference": "Điều 50 Luật Thương mại Việt Nam 1997",
    "title": "Câu 433: Theo Luật Thương mại Việt Nam 1997, HĐMBHH với thương nhân nước ngoài phải có:",
    "content": "Theo Luật Thương mại Việt Nam 1997, HĐMBHH với thương nhân nước ngoài phải có:",
    "options": [
      "6 điều khoản cơ bản",
      "8 điều khoản cơ bản",
      "Không bắt buộc có các điều khoản cơ bản"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "6 điều khoản cơ bản",
    "legalGround": "Điều 50 Luật Thương mại Việt Nam 1997",
    "explanation": "Luật Thương mại 1997 quy định hợp đồng mua bán hàng hóa với thương nhân nước ngoài phải có 6 điều khoản cơ bản.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.1",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 14"
    ]
  },
  {
    "id": "q-gdtmqt-473",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Khái quát, Nguồn luật điều chỉnh (CISG 1980, LTM 2005, BLDS 2015) & Hiệu lực hợp đồng",
    "type": "true_false",
    "lawReference": "Công ước Viên 1980 (CISG) — Hiệu lực tại Việt Nam từ 01/01/2017",
    "title": "Câu 434: Việt Nam chưa tham gia Công ước Viên, cho nên Công ước này không điều chỉnh các HĐMBQT mà Việt Nam ký kết trừ khi được dẫn chiếu cụ thể trong Hợp đồng.",
    "content": "Việt Nam chưa tham gia Công ước Viên, cho nên Công ước này không điều chỉnh các HĐMBQT mà Việt Nam ký kết trừ khi được dẫn chiếu cụ thể trong Hợp đồng.",
    "correctBool": false,
    "legalGround": "Công ước Viên 1980 (CISG) — Hiệu lực tại Việt Nam từ 01/01/2017",
    "explanation": "Sai. Việt Nam đã chính thức gia nhập Công ước Viên 1980 (CISG) và có hiệu lực từ ngày 01/01/2017, nên CISG đương nhiên áp dụng cho HĐMBHHQT giữa thương nhân VN và đối tác thuộc quốc gia thành viên CISG (trừ khi các bên thỏa thuận loại trừ — opt-out).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 3.1",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 28"
    ]
  },
  {
    "id": "q-gdtmqt-474",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Khái quát, Nguồn luật điều chỉnh (CISG 1980, LTM 2005, BLDS 2015) & Hiệu lực hợp đồng",
    "type": "true_false",
    "lawReference": "Công ước Viên 1980 (CISG) — Hiệu lực tại Việt Nam từ 01/01/2017",
    "title": "Câu 435: Việt Nam chưa tham gia Công ước Viên, cho nên Công ước này không đương nhiên điều chỉnh các HĐMBHHQT mà Việt Nam ký kết.",
    "content": "Việt Nam chưa tham gia Công ước Viên, cho nên Công ước này không đương nhiên điều chỉnh các HĐMBHHQT mà Việt Nam ký kết.",
    "correctBool": false,
    "legalGround": "Công ước Viên 1980 (CISG) — Hiệu lực tại Việt Nam từ 01/01/2017",
    "explanation": "Sai. Việt Nam là quốc gia thành viên CISG 1980 (hiệu lực từ 01/01/2017), do đó CISG đương nhiên điều chỉnh các HĐMBHHQT giữa các bên có trụ sở thương mại tại Việt Nam và quốc gia thành viên khác nếu các bên không loại trừ.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 3.1",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 28"
    ]
  },
  {
    "id": "q-gdtmqt-475",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Khái quát, Nguồn luật điều chỉnh (CISG 1980, LTM 2005, BLDS 2015) & Hiệu lực hợp đồng",
    "type": "multiple_choice",
    "lawReference": "Điều 1 Khoản 1 Công ước Viên 1980 (CISG)",
    "title": "Câu 436: Theo CISG, “tính quốc tế” của HĐTMQT được xác định khi:",
    "content": "Theo CISG, “tính quốc tế” của HĐTMQT được xác định khi:",
    "options": [
      "Người đại diện của các bên trong hợp đồng có quốc tịch ở các quốc gia khác nhau",
      "Các bên trong hợp đồng có trụ sở KD nằm trên lãnh thổ các quốc gia khác nhau",
      "Hàng hóa được chuyển dịch qua biên giới hải quan của các quốc gia",
      "Cả 3 đáp án trên"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Các bên trong hợp đồng có trụ sở KD nằm trên lãnh thổ các quốc gia khác nhau",
    "legalGround": "Điều 1 Khoản 1 Công ước Viên 1980 (CISG)",
    "explanation": "Theo Điều 1(1) CISG 1980, \"tính quốc tế\" của hợp đồng mua bán hàng hóa được xác định duy nhất dựa trên tiêu chí các bên có trụ sở thương mại (places of business) nằm trên lãnh thổ các quốc gia khác nhau.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.1",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-476",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Khái quát, Nguồn luật điều chỉnh (CISG 1980, LTM 2005, BLDS 2015) & Hiệu lực hợp đồng",
    "type": "multiple_choice",
    "lawReference": "Điều 1 & Điều 6 Công ước Viên 1980 (CISG)",
    "title": "Câu 437: CISG có hiệu lực bắt buộc khi nào (trong quan hệ mua bán hàng hóa có một bên là thương nhân Việt Nam tham gia)?",
    "content": "CISG có hiệu lực bắt buộc khi nào (trong quan hệ mua bán hàng hóa có một bên là thương nhân Việt Nam tham gia)?",
    "options": [
      "Trong mọi trường hợp",
      "Khi thương nhân Việt Nam yêu cầu áp dụng",
      "Khi thương nhân nước ngoài yêu cầu áp dụng",
      "Khi các bên trong hợp đồng thỏa thuận áp dụng"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Khi các bên trong hợp đồng thỏa thuận áp dụng",
    "legalGround": "Điều 1 & Điều 6 Công ước Viên 1980 (CISG)",
    "explanation": "Trong bộ đề cương cũ (trước khi VN gia nhập CISG 2017), CISG áp dụng cho thương nhân VN khi các bên thỏa thuận dẫn chiếu áp dụng (hoặc theo quy tắc tư pháp quốc tế Điều 1.1b). Hiện nay sau 01/01/2017, CISG còn tự động áp dụng khi đối tác cũng ở quốc gia thành viên CISG trừ khi hai bên loại trừ.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.1",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-477",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Khái quát, Nguồn luật điều chỉnh (CISG 1980, LTM 2005, BLDS 2015) & Hiệu lực hợp đồng",
    "type": "multiple_choice",
    "lawReference": "Điều 2 Công ước Viên 1980 (CISG)",
    "title": "Câu 438: Trong Công ước Viên về mua bán hàng hóa 1980 (CISG 1980), khái niệm về hàng hóa không được áp dụng cho những loại hàng nào dưới đây?",
    "content": "Trong Công ước Viên về mua bán hàng hóa 1980 (CISG 1980), khái niệm về hàng hóa không được áp dụng cho những loại hàng nào dưới đây?",
    "options": [
      "Hàng bán đấu giá",
      "Các cổ phiếu, cổ phần, chứng khoán đầu tư, các chứng từ lưu thông hoặc tiền tệ",
      "Điện năng",
      "Tất cả các câu trên"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Tất cả các câu trên",
    "legalGround": "Điều 2 Công ước Viên 1980 (CISG)",
    "explanation": "Tất cả các câu trên: Theo Điều 2 CISG 1980, công ước KHÔNG áp dụng cho hàng bán đấu giá (2b), cổ phiếu/chứng khoán/chứng từ lưu thông/tiền tệ (2d) và điện năng (2f).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.1",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-478",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Khái quát, Nguồn luật điều chỉnh (CISG 1980, LTM 2005, BLDS 2015) & Hiệu lực hợp đồng",
    "type": "multiple_choice",
    "lawReference": "Điều 1 Khoản 1 & 3 Công ước Viên 1980 (CISG)",
    "title": "Câu 439: Công ước Viên 1980 áp dụng cho các bên trong hoạt động thương mại:",
    "content": "Công ước Viên 1980 áp dụng cho các bên trong hoạt động thương mại:",
    "options": [
      "Có trụ sở thương mại ở các quốc gia khác nhau",
      "Có quốc tịch khác nhau",
      "Là các công ty",
      "Người mua và người bán"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Có trụ sở thương mại ở các quốc gia khác nhau",
    "legalGround": "Điều 1 Khoản 1 & 3 Công ước Viên 1980 (CISG)",
    "explanation": "CISG 1980 áp dụng cho hợp đồng mua bán hàng hóa giữa các bên có trụ sở thương mại ở các quốc gia khác nhau (không phụ thuộc vào quốc tịch của các bên).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.1",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-479",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Khái quát, Nguồn luật điều chỉnh (CISG 1980, LTM 2005, BLDS 2015) & Hiệu lực hợp đồng",
    "type": "multiple_choice",
    "lawReference": "Khoản 2 Điều 27 Luật Thương mại Việt Nam 2005",
    "title": "Câu 440: Theo Luật Thương mại Việt Nam 2005, hợp đồng được thể hiện trên cơ sở:",
    "content": "Theo Luật Thương mại Việt Nam 2005, hợp đồng được thể hiện trên cơ sở:",
    "options": [
      "Văn bản",
      "Hành động ngụ ý",
      "Lời nói",
      "Các hình thức tương đương văn bản"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Văn bản",
    "legalGround": "Khoản 2 Điều 27 Luật Thương mại Việt Nam 2005",
    "explanation": "Theo Điều 27(2) LTM 2005, mua bán hàng hóa quốc tế phải được thực hiện trên cơ sở hợp đồng bằng văn bản (hoặc hình thức khác có giá trị pháp lý tương đương như điện báo, telex, fax, thông điệp dữ liệu).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.1",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-480",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Khái quát, Nguồn luật điều chỉnh (CISG 1980, LTM 2005, BLDS 2015) & Hiệu lực hợp đồng",
    "type": "multiple_choice",
    "lawReference": "Điều 13 Công ước Viên 1980 (CISG)",
    "title": "Câu 441: Theo Công ước Viên 1980, hình thức có giá trị tương đương văn bản bao gồm:",
    "content": "Theo Công ước Viên 1980, hình thức có giá trị tương đương văn bản bao gồm:",
    "options": [
      "Điện báo",
      "Telex",
      "Fax",
      "A, B & C"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "A, B & C",
    "legalGround": "Điều 13 Công ước Viên 1980 (CISG)",
    "explanation": "Theo Điều 13 CISG 1980 (và Khoản 15 Điều 3 LTM 2005), thuật ngữ \"văn bản\" bao gồm cả điện báo, telex (và mở rộng thực tiễn gồm fax, thông điệp dữ liệu) -> A, B & C.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.1",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-481",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Khái quát, Nguồn luật điều chỉnh (CISG 1980, LTM 2005, BLDS 2015) & Hiệu lực hợp đồng",
    "type": "multiple_choice",
    "lawReference": "Điều 27 Khoản 1 Luật Thương mại Việt Nam 2005",
    "title": "Câu 442: Theo Luật Thương mại Việt Nam 2005, mua bán hàng hóa quốc tế được thực hiện dưới các hình thức:",
    "content": "Theo Luật Thương mại Việt Nam 2005, mua bán hàng hóa quốc tế được thực hiện dưới các hình thức:",
    "options": [
      "XK và NK",
      "Tạm xuất tái nhập và tạm nhập tái xuất",
      "XK, NK và chuyển khẩu",
      "XK, NK, tạm xuất tái nhập, tạm nhập tái xuất và chuyển khẩu"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "XK, NK, tạm xuất tái nhập, tạm nhập tái xuất và chuyển khẩu",
    "legalGround": "Điều 27 Khoản 1 Luật Thương mại Việt Nam 2005",
    "explanation": "Theo Điều 27(1) LTM 2005, mua bán hàng hóa quốc tế được thực hiện dưới 5 hình thức: xuất khẩu, nhập khẩu, tạm xuất tái nhập, tạm nhập tái xuất và chuyển khẩu.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.1",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-482",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Khái quát, Nguồn luật điều chỉnh (CISG 1980, LTM 2005, BLDS 2015) & Hiệu lực hợp đồng",
    "type": "multiple_choice",
    "lawReference": "Điều 117 BLDS 2015 & Giáo trình GDTMQT",
    "title": "Câu 443: Điều kiện hiệu lực của hợp đồng mua bán quốc tế gồm:",
    "content": "Điều kiện hiệu lực của hợp đồng mua bán quốc tế gồm:",
    "options": [
      "Chủ thể hợp pháp",
      "Đối tượng hợp pháp",
      "Nội dung và hình thức hợp pháp",
      "Cả A, B & C"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Cả A, B & C",
    "legalGround": "Điều 117 BLDS 2015 & Giáo trình GDTMQT",
    "explanation": "Hợp đồng mua bán hàng hóa quốc tế có hiệu lực khi đáp ứng đủ: chủ thể hợp pháp, đối tượng hợp pháp, nội dung và hình thức hợp pháp (cùng nguyên tắc tự nguyện) -> Cả A, B & C.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.1",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 11"
    ]
  },
  {
    "id": "q-gdtmqt-483",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Khái quát, Nguồn luật điều chỉnh (CISG 1980, LTM 2005, BLDS 2015) & Hiệu lực hợp đồng",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Đặc điểm Tập quán Thương mại Quốc tế",
    "title": "Câu 444: Đâu không phải là đặc điểm của Tập quán thương mại quốc tế?",
    "content": "Đâu không phải là đặc điểm của Tập quán thương mại quốc tế?",
    "options": [
      "Là những thói quen thương mại được công nhận rộng rãi",
      "Là những quy tắc xử sự được các nước áp dụng thường xuyên",
      "Có nội dung dễ dàng để dựa vào đó các bên xác định quyền và nghĩa vụ đối với nhau",
      "Có hiệu lực pháp lý"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Có hiệu lực pháp lý",
    "legalGround": "Giáo trình GDTMQT — Đặc điểm Tập quán Thương mại Quốc tế",
    "explanation": "Tập quán thương mại quốc tế vốn không tự động có hiệu lực pháp lý bắt buộc như luật quốc gia hay điều ước quốc tế; nó chỉ có giá trị ràng buộc khi được các bên dẫn chiếu trong hợp đồng hoặc khi pháp luật/tòa án thừa nhận áp dụng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.1",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 13"
    ]
  },
  {
    "id": "q-gdtmqt-484",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Khái quát, Nguồn luật điều chỉnh (CISG 1980, LTM 2005, BLDS 2015) & Hiệu lực hợp đồng",
    "type": "multiple_choice",
    "lawReference": "Điều 117 Bộ luật Dân sự 2015 & Luật Thương mại 2005",
    "title": "Câu 445: Một hợp đồng mua bán hàng hóa quốc tế có hiệu lực thực hiện thì phải thỏa mãn các điều kiện sau:",
    "content": "Một hợp đồng mua bán hàng hóa quốc tế có hiệu lực thực hiện thì phải thỏa mãn các điều kiện sau:",
    "options": [
      "Chủ thể, nội dung, hình thức, đối tượng hợp pháp và hợp đồng được giao kết trên cơ sở ý chí tự nguyện.",
      "Chủ thể, nội dung, đối tượng hợp pháp và HĐ được giao kết trên cơ sở ý chí tự nguyện.",
      "Hình thức, đối tượng, nội dung hợp pháp và HĐ được giao kết trên cơ sở ý chí tự nguyện.",
      "Chủ thể, nội dung, hình thức hợp pháp và HĐ được giao kết trên cơ sở ý chí tự nguyện."
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Chủ thể, nội dung, hình thức, đối tượng hợp pháp và hợp đồng được giao kết trên cơ sở ý chí tự nguyện.",
    "legalGround": "Điều 117 Bộ luật Dân sự 2015 & Luật Thương mại 2005",
    "explanation": "Hợp đồng mua bán hàng hóa quốc tế có hiệu lực khi thỏa mãn đầy đủ 5 điều kiện: chủ thể, nội dung, hình thức, đối tượng hợp pháp và giao kết trên cơ sở ý chí tự nguyện.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.1",
      "UEL — 50 câu GDTMQT — Câu 22"
    ]
  },
  {
    "id": "q-gdtmqt-485",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Khái quát, Nguồn luật điều chỉnh (CISG 1980, LTM 2005, BLDS 2015) & Hiệu lực hợp đồng",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Đặc điểm Kinh doanh tái xuất",
    "title": "Câu 446: Đặc điểm nào sau đây không phải là đặc điểm của giao dịch tái xuất:",
    "content": "Đặc điểm nào sau đây không phải là đặc điểm của giao dịch tái xuất:",
    "options": [
      "Thường có ba bên tham gia vào quá trình giao dịch",
      "Mục đích chênh lệch giá do hàng hóa nhập khẩu về để chế biến và xuất khẩu lại hàng hóa chế biến đó",
      "Hàng hóa có cung cầu lớn hoặc thường xuyên biến động",
      "Thực hiện hai hoạt động nhập khẩu và xuất khẩu trên cơ sở hai hợp đồng mua bán hàng hóa quốc tế (hợp đồng nhập khẩu, hợp đồng xuất khẩu)"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Mục đích chênh lệch giá do hàng hóa nhập khẩu về để chế biến và xuất khẩu lại hàng hóa chế biến đó",
    "legalGround": "Giáo trình GDTMQT — Đặc điểm Kinh doanh tái xuất",
    "explanation": "Nhận định B KHÔNG phải đặc điểm của giao dịch tái xuất: trong tái xuất, hàng hóa không được đưa về chế biến thành sản phẩm khác mà giữ nguyên trạng thái ban đầu để bán sang nước thứ ba.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.1",
      "UEL — 50 câu GDTMQT — Câu 34"
    ]
  },
  {
    "id": "q-gdtmqt-487",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Điều khoản Số lượng/Trọng lượng",
    "title": "Câu 447: Cách quy định về trọng lượng đối với hàng hóa hút ẩm:",
    "content": "Cách quy định về trọng lượng đối với hàng hóa hút ẩm:",
    "options": [
      "Trọng lượng thương mại",
      "Trọng lượng lý thuyết",
      "Trọng lượng ước tính",
      "Không có phương án nào đúng"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Trọng lượng thương mại",
    "legalGround": "Giáo trình GDTMQT — Điều khoản Số lượng/Trọng lượng",
    "explanation": "Đối với hàng hóa có tính hút ẩm cao (bông, len, lông cừu, cà phê, hạt tiêu...), thương nhân sử dụng phương pháp quy định Trọng lượng thương mại (Commercial Weight) gắn với độ ẩm tiêu chuẩn.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-488",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Phẩm chất tốt bình quân (GMQ — Good Merchantable Quality)",
    "title": "Câu 448: Điều nào sau đây SAI về chỉ tiêu GMQ:",
    "content": "Điều nào sau đây SAI về chỉ tiêu GMQ:",
    "options": [
      "Seller phải giao hàng có chất lượng mà bất kỳ buyer nào xem hàng đều chấp nhận",
      "Nghĩa là người mua không có quyền từ chối, nếu như lô hàng đó đã được những người mua khác đồng ý",
      "Người bán phải giao hàng với chất lượng bằng hoặc tốt hơn chất lượng trung bình của loại hàng đó tại thị trường nhất định",
      "Tất cả đều sai"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Tất cả đều sai",
    "legalGround": "Giáo trình GDTMQT — Phẩm chất tốt bình quân (GMQ — Good Merchantable Quality)",
    "explanation": "Tất cả đều sai (đều là cách hiểu chưa chuẩn xác về GMQ): GMQ (Good Merchantable Quality — phẩm chất tiêu thụ tốt bình quân) yêu cầu hàng hóa có chất lượng trung bình khá, đủ tiêu chuẩn lưu thông thương mại bình thường trên thị trường chứ không bắt buộc \"mọi người mua đều chấp nhận\" hay \"tốt hơn trung bình\".",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 17"
    ]
  },
  {
    "id": "q-gdtmqt-489",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Cấu trúc Hợp đồng Mua bán Hàng hóa Quốc tế",
    "title": "Câu 449: Những nội dung nào sau đây có thể được trình bày trong phần cuối của hợp đồng:",
    "content": "Những nội dung nào sau đây có thể được trình bày trong phần cuối của hợp đồng:",
    "options": [
      "Địa điểm và ngày tháng ký hợp đồng",
      "Số bản hợp đồng",
      "Trường hợp sửa đổi, bổ sung hợp đồng",
      "Tất cả đều đúng"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Tất cả đều đúng",
    "legalGround": "Cấu trúc Hợp đồng Mua bán Hàng hóa Quốc tế",
    "explanation": "Tất cả đều đúng: Phần cuối hợp đồng (Closing/Final clauses) thường ghi địa điểm và ngày ký, số bản hợp đồng & ngôn ngữ hiệu lực, quy định về sửa đổi/bổ sung hợp đồng và chữ ký đại diện các bên.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 18"
    ]
  },
  {
    "id": "q-gdtmqt-490",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Công thức Khối lượng Thương mại (Commercial Weight)",
    "title": "Câu 450: Hợp đồng mua bán 120 MT bông, độ ẩm quy định trong hợp đồng là 10%. Tại thời điểm giao hàng, độ ẩm hàng hóa thực tế là 15%. Hỏi người bán giao bao nhiêu tấn hàng để hoàn thành nghĩa vụ theo hợp đồng?",
    "content": "Hợp đồng mua bán 120 MT bông, độ ẩm quy định trong hợp đồng là 10%. Tại thời điểm giao hàng, độ ẩm hàng hóa thực tế là 15%. Hỏi người bán giao bao nhiêu tấn hàng để hoàn thành nghĩa vụ theo hợp đồng?",
    "options": [
      "120 MT",
      "114,78 MT",
      "125,45 MT"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "125,45 MT",
    "legalGround": "Công thức Khối lượng Thương mại (Commercial Weight)",
    "explanation": "Áp dụng công thức: G_tt = G_tm × (100 + W_tt) / (100 + W_tc) = 120 × (100 + 15) / (100 + 10) = 120 × 115 / 110 = 125,45 MT.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-491",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Quy định số lượng cho nông sản hút ẩm",
    "title": "Câu 451: Đối với hàng hóa là cà phê thì thường sử dụng phương pháp quy định số lượng gì?",
    "content": "Đối với hàng hóa là cà phê thì thường sử dụng phương pháp quy định số lượng gì?",
    "options": [
      "Phỏng chừng",
      "Dứt khoát",
      "Trọng lượng thương mại",
      "Trọng lượng lý thuyết"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Trọng lượng thương mại",
    "legalGround": "Giáo trình GDTMQT — Quy định số lượng cho nông sản hút ẩm",
    "explanation": "Cà phê là mặt hàng nông sản dễ hút ẩm và biến đổi khối lượng theo độ ẩm không khí nên thường dùng phương pháp Trọng lượng thương mại (kèm dung sai).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 44"
    ]
  },
  {
    "id": "q-gdtmqt-492",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Đơn vị tính trong Điều khoản Số lượng",
    "title": "Câu 452: Hàng hóa là máy tính xách tay, điều khoản số lượng quy định \"Quantity: 500 pcs\". Quy định như vậy có hợp lý không? (PCS = pieces / cái)",
    "content": "Hàng hóa là máy tính xách tay, điều khoản số lượng quy định \"Quantity: 500 pcs\". Quy định như vậy có hợp lý không? (PCS = pieces / cái)",
    "options": [
      "Có",
      "Không"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Không",
    "legalGround": "Giáo trình GDTMQT — Đơn vị tính trong Điều khoản Số lượng",
    "explanation": "Không hợp lý. Máy tính xách tay thường đi kèm bộ phụ kiện đồng bộ (máy, sạc, pin, cáp, hộp) nên cần quy định theo đơn vị \"unit\" hoặc \"set\" kèm quy cách cụ thể thay vì \"pcs\" chung chung.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 47"
    ]
  },
  {
    "id": "q-gdtmqt-493",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Điều 30(a) UCP 600 — Dung sai từ ngữ \"About / Approximately\"",
    "title": "Câu 453: Hợp đồng mua bán gỗ quy định số lượng \"Quantity: approximately 2000 MTS\". Vậy khối lượng gỗ giao nhận là:",
    "content": "Hợp đồng mua bán gỗ quy định số lượng \"Quantity: approximately 2000 MTS\". Vậy khối lượng gỗ giao nhận là:",
    "options": [
      "2.000 MTS",
      "2.000 MTS ± 3%",
      "2.000 MTS ± 5%",
      "2.000 MTS ± 10%"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "2.000 MTS ± 10%",
    "legalGround": "Điều 30(a) UCP 600 — Dung sai từ ngữ \"About / Approximately\"",
    "explanation": "Theo Điều 30(a) UCP 600, các từ \"about\", \"approximately\" (phỏng chừng) dùng trước số lượng hàng hóa hoặc số tiền L/C được hiểu là cho phép dung sai ± 10% -> 2.000 MTS ± 10%.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 58"
    ]
  },
  {
    "id": "q-gdtmqt-494",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Công thức Khối lượng Thương mại (Commercial Weight)",
    "title": "Câu 454: Hợp đồng mua bán lông cừu quy định 100 MTS độ ẩm 5%. Tại thời điểm giao hàng độ ẩm hàng hóa thực tế là 15%. Hỏi người bán giao bao nhiêu tấn hàng để hoàn thành nghĩa vụ theo hợp đồng?",
    "content": "Hợp đồng mua bán lông cừu quy định 100 MTS độ ẩm 5%. Tại thời điểm giao hàng độ ẩm hàng hóa thực tế là 15%. Hỏi người bán giao bao nhiêu tấn hàng để hoàn thành nghĩa vụ theo hợp đồng?",
    "options": [
      "91,3 MTS",
      "109,5 MTS",
      "100 MTS",
      "110 MTS"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "109,5 MTS",
    "legalGround": "Công thức Khối lượng Thương mại (Commercial Weight)",
    "explanation": "G_tt = G_tm × (100 + W_tt) / (100 + W_tc) = 100 × (100 + 15) / (100 + 5) = 100 × 115 / 105 = 109,52 MTS ≈ 109,5 MTS.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "UFM/UEF — 64 câu GDTMQT — Câu 62"
    ]
  },
  {
    "id": "q-gdtmqt-495",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "cloze",
    "lawReference": "Công thức Khối lượng Thương mại kết hợp Dung sai",
    "title": "Câu 455: Hợp đồng quy định khối lượng 21.000 MT, dung sai 3%, xác định tại độ ẩm 10%; ở cảng đến, độ ẩm của hàng hóa được xác định là 15%, người bán giao tối thiểu bao nhiêu thì coi là đủ?",
    "content": "Hợp đồng quy định khối lượng 21.000 MT, dung sai 3%, xác định tại độ ẩm 10%; ở cảng đến, độ ẩm của hàng hóa được xác định là 15%, người bán giao tối thiểu bao nhiêu thì coi là đủ?",
    "clozeTemplate": "Hợp đồng quy định 21.000 MT (± 3%) tại độ ẩm tiêu chuẩn 10%. Ở cảng đến độ ẩm thực tế là 15%. Người bán giao tối thiểu {{1}} MT thì coi là đủ.",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "21.295,909",
        "acceptableAnswers": [
          "21.295,909",
          "21295.909",
          "21.295,91",
          "21295.91",
          "21295,9",
          "21.295,909 MT"
        ]
      }
    ],
    "legalGround": "Công thức Khối lượng Thương mại kết hợp Dung sai",
    "explanation": "Khối lượng thương mại tối thiểu = 21.000 × (1 - 3%) = 20.370 MT.\nKhối lượng thực tế tối thiểu cần giao ở độ ẩm 15%: G_tt = 20.370 × (100 + 15) / (100 + 10) = 21.295,909 MT.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 3.2",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 29"
    ]
  },
  {
    "id": "q-gdtmqt-496",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "cloze",
    "lawReference": "Công thức Giá trượt (Sliding Scale Price — UN/ECE)",
    "title": "Câu 456: Xác định mức giá trượt một con tàu; biết giá cơ sở là 1,5 triệu USD. Chi phí cố định chiếm 1/3 tổng giá thành; chi phí nhân công chiếm 20%, còn lại là chi phí nguyên vật liệu. Tại thời điểm chốt giá, giá nhân công tăng 5%, giá nguyên vật liệu giảm 3%.",
    "content": "Xác định mức giá trượt một con tàu; biết giá cơ sở là 1,5 triệu USD. Chi phí cố định chiếm 1/3 tổng giá thành; chi phí nhân công chiếm 20%, còn lại là chi phí nguyên vật liệu. Tại thời điểm chốt giá, giá nhân công tăng 5%, giá nguyên vật liệu giảm 3%.",
    "clozeTemplate": "Mức giá trượt của con tàu tại thời điểm chốt giá là {{1}} triệu USD.",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "1,494",
        "acceptableAnswers": [
          "1,494",
          "1.494",
          "1,494 triệu USD",
          "1.494 triệu USD",
          "1.494.000 USD"
        ]
      }
    ],
    "legalGround": "Công thức Giá trượt (Sliding Scale Price — UN/ECE)",
    "explanation": "Áp dụng P1 = P0 × (a + b·S1/S0 + c·M1/M0) với P0 = 1,5 triệu USD; a = 1/3; b = 20% = 0,2; c = 1 - 1/3 - 0,2 = 7/15.\nP1 = 1,5 × (1/3 + 0,2 × 1,05 + 7/15 × 0,97) = 1,5 × (0,33333 + 0,21 + 0,45267) = 1,5 × 0,996 = 1,494 triệu USD.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 3.2",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 30"
    ]
  },
  {
    "id": "q-gdtmqt-497",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "cloze",
    "lawReference": "Công thức Khối lượng Thương mại kết hợp Dung sai",
    "title": "Câu 457: Hợp đồng quy định khối lượng 1.000 MT, dung sai 5%, độ ẩm tiêu chuẩn 10%; ở cảng đến, độ ẩm thực tế của hàng là 15%, hãy xác định trọng lượng hàng ở nơi đến nếu người bán giao tối đa?",
    "content": "Hợp đồng quy định khối lượng 1.000 MT, dung sai 5%, độ ẩm tiêu chuẩn 10%; ở cảng đến, độ ẩm thực tế của hàng là 15%, hãy xác định trọng lượng hàng ở nơi đến nếu người bán giao tối đa?",
    "clozeTemplate": "Trọng lượng hàng thực tế ở nơi đến (độ ẩm 15%) nếu người bán giao tối đa là {{1}} MT.",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "1.097,727",
        "acceptableAnswers": [
          "1.097,7272",
          "1.097,727",
          "1097.727",
          "1097.73",
          "1.097,73",
          "1.097,7272 MT"
        ]
      }
    ],
    "legalGround": "Công thức Khối lượng Thương mại kết hợp Dung sai",
    "explanation": "Khối lượng thương mại tối đa = 1.000 × (1 + 5%) = 1.050 MT.\nKhối lượng thực tế tối đa ở độ ẩm 15%: G_tt = 1.050 × (100 + 15) / (100 + 10) = 1.097,7272 MT.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 3.2",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 29"
    ]
  },
  {
    "id": "q-gdtmqt-498",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "cloze",
    "lawReference": "Công thức Giá trượt (Sliding Scale Price)",
    "title": "Câu 458: Xác định mức giá trượt một dây chuyền thiết bị biết giá cơ sở là 1,7 triệu USD. Chi phí cố định chiếm 1/2 tổng giá thành; chi phí nhân công chiếm 20%, còn lại là chi phí nguyên vật liệu. Tại thời điểm chốt giá, chi phí nhân công tăng 10%, nguyên vật liệu giảm 15%.",
    "content": "Xác định mức giá trượt một dây chuyền thiết bị biết giá cơ sở là 1,7 triệu USD. Chi phí cố định chiếm 1/2 tổng giá thành; chi phí nhân công chiếm 20%, còn lại là chi phí nguyên vật liệu. Tại thời điểm chốt giá, chi phí nhân công tăng 10%, nguyên vật liệu giảm 15%.",
    "clozeTemplate": "Mức giá trượt của dây chuyền thiết bị tại thời điểm chốt giá là {{1}} triệu USD.",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "1,6575",
        "acceptableAnswers": [
          "1,6575",
          "1.6575",
          "1,6575 triệu USD",
          "1.6575 triệu USD",
          "1.657.500 USD"
        ]
      }
    ],
    "legalGround": "Công thức Giá trượt (Sliding Scale Price)",
    "explanation": "P0 = 1,7 triệu USD; a = 0,5; b = 0,2; c = 0,3.\nP1 = 1,7 × (0,5 + 0,2 × 1,10 + 0,3 × 0,85) = 1,7 × (0,5 + 0,22 + 0,255) = 1,7 × 0,975 = 1,6575 triệu USD.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 3.2",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 30"
    ]
  },
  {
    "id": "q-gdtmqt-499",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "cloze",
    "lawReference": "Công thức Khối lượng Thương mại kết hợp Dung sai",
    "title": "Câu 459: Tại cảng đến hàng hóa có độ ẩm 10%. Người bán giao tối thiểu bao nhiêu là đủ nếu hợp đồng quy định khối lượng là 15.000 MT ± 5%, xác định tại độ ẩm tiêu chuẩn 7,5%?",
    "content": "Tại cảng đến hàng hóa có độ ẩm 10%. Người bán giao tối thiểu bao nhiêu là đủ nếu hợp đồng quy định khối lượng là 15.000 MT ± 5%, xác định tại độ ẩm tiêu chuẩn 7,5%?",
    "clozeTemplate": "Người bán cần giao tối thiểu {{1}} MT tại độ ẩm thực tế 10% để đạt hợp đồng 15.000 MT ± 5% (độ ẩm chuẩn 7,5%).",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "14.581,395",
        "acceptableAnswers": [
          "14.581,395",
          "14581.395",
          "14.581,4",
          "14581.4",
          "14.581,395 MT"
        ]
      }
    ],
    "legalGround": "Công thức Khối lượng Thương mại kết hợp Dung sai",
    "explanation": "Khối lượng thương mại tối thiểu = 15.000 × 0,95 = 14.250 MT.\nG_tt = 14.250 × (100 + 10) / (100 + 7,5) = 14.250 × 110 / 107,5 = 14.581,395 MT.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 3.2",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 29"
    ]
  },
  {
    "id": "q-gdtmqt-500",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "cloze",
    "lawReference": "Công thức Giá trượt (Sliding Scale Price)",
    "title": "Câu 460: Xác định mức giá tại thời điểm chốt giá, biết giá cơ sở là 75.000 USD, chi phí cố định chiếm 40%, chi phí nhân công có tỷ trọng bằng 1/2 chi phí nguyên vật liệu. Tại thời điểm chốt giá, chi phí nhân công tăng 15%, chi phí nguyên vật liệu giảm 5%.",
    "content": "Xác định mức giá tại thời điểm chốt giá, biết giá cơ sở là 75.000 USD, chi phí cố định chiếm 40%, chi phí nhân công có tỷ trọng bằng 1/2 chi phí nguyên vật liệu. Tại thời điểm chốt giá, chi phí nhân công tăng 15%, chi phí nguyên vật liệu giảm 5%.",
    "clozeTemplate": "Mức giá tại thời điểm chốt giá là {{1}} USD.",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "75.750",
        "acceptableAnswers": [
          "75.750",
          "75750",
          "75.750 USD",
          "75750 USD"
        ]
      }
    ],
    "legalGround": "Công thức Giá trượt (Sliding Scale Price)",
    "explanation": "a = 40% = 0,4; b + c = 0,6 và b = 1/2 c => b = 0,2; c = 0,4.\nP1 = 75.000 × (0,4 + 0,2 × 1,15 + 0,4 × 0,95) = 75.000 × (0,4 + 0,23 + 0,38) = 75.000 × 1,01 = 75.750 USD.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 3.2",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 30"
    ]
  },
  {
    "id": "q-gdtmqt-501",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Công thức Khối lượng Thương mại (Commercial Weight)",
    "title": "Câu 461: Hàng hóa tại cảng đến có độ ẩm 10%, khối lượng 9.500 MT. Người bán giao hàng như vậy đã đủ chưa nếu hợp đồng quy định khối lượng là 10.000 MT ± 5% xác định tại độ ẩm tiêu chuẩn 5%?",
    "content": "Hàng hóa tại cảng đến có độ ẩm 10%, khối lượng 9.500 MT. Người bán giao hàng như vậy đã đủ chưa nếu hợp đồng quy định khối lượng là 10.000 MT ± 5% xác định tại độ ẩm tiêu chuẩn 5%?",
    "options": [
      "Đủ",
      "Chưa đủ",
      "Chưa đủ căn cứ kết luận"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Chưa đủ",
    "legalGround": "Công thức Khối lượng Thương mại (Commercial Weight)",
    "explanation": "Chưa đủ. Quy đổi 9.500 MT ở độ ẩm 10% về độ ẩm tiêu chuẩn 5%: G_tm = 9.500 × (100 + 5) / (100 + 10) = 9.068,18 MT, thấp hơn mức tối thiểu hợp đồng cho phép là 10.000 × 95% = 9.500 MT.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 29"
    ]
  },
  {
    "id": "q-gdtmqt-502",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "cloze",
    "lawReference": "Công thức Giá trượt (Sliding Scale Price)",
    "title": "Câu 462: Xác định mức giá tại thời điểm chốt giá, biết giá cơ sở là 75.000 USD, chi phí cố định chiếm 50%, chi phí nhân công và chi phí nguyên vật liệu có tỷ trọng bằng nhau. Tại thời điểm chốt giá, chi phí nhân công tăng 5%, chi phí nguyên vật liệu giảm 25%.",
    "content": "Xác định mức giá tại thời điểm chốt giá, biết giá cơ sở là 75.000 USD, chi phí cố định chiếm 50%, chi phí nhân công và chi phí nguyên vật liệu có tỷ trọng bằng nhau. Tại thời điểm chốt giá, chi phí nhân công tăng 5%, chi phí nguyên vật liệu giảm 25%.",
    "clozeTemplate": "Mức giá tại thời điểm chốt giá là {{1}} USD.",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "71.250",
        "acceptableAnswers": [
          "71.250",
          "71250",
          "71.250 USD",
          "71250 USD"
        ]
      }
    ],
    "legalGround": "Công thức Giá trượt (Sliding Scale Price)",
    "explanation": "a = 0,5; b = c = 0,25.\nP1 = 75.000 × (0,5 + 0,25 × 1,05 + 0,25 × 0,75) = 75.000 × (0,5 + 0,2625 + 0,1875) = 75.000 × 0,95 = 71.250 USD.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 3.2",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 30"
    ]
  },
  {
    "id": "q-gdtmqt-503",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Chứng thư Giám định Chất lượng (Quality Inspection Certificate)",
    "title": "Câu 463: Nhận định nào sau đây là ĐÚNG về giấy chứng nhận kiểm định chất lượng (quality inspection certificate)?",
    "content": "Nhận định nào sau đây là ĐÚNG về giấy chứng nhận kiểm định chất lượng (quality inspection certificate)?",
    "options": [
      "Giấy chứng nhận kiểm định được dùng để bảo đảm chất lượng hàng hóa đạt các tiêu chuẩn được chấp nhận trên toàn cầu",
      "Giấy chứng nhận kiểm định luôn bắt buộc phải có để làm thủ tục thông quan xuất khẩu",
      "Giấy chứng nhận kiểm định bắt buộc phải do một tổ chức giám định độc lập quốc tế cấp",
      "Không có nhận định nào đúng"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Không có nhận định nào đúng",
    "legalGround": "Chứng thư Giám định Chất lượng (Quality Inspection Certificate)",
    "explanation": "Không có nhận định nào đúng. (A) Sai vì giám định chất lượng đối chiếu theo tiêu chuẩn thỏa thuận trong hợp đồng, không bắt buộc tiêu chuẩn toàn cầu; (B) Sai vì không phải mặt hàng nào cũng bắt buộc có chứng thư giám định khi thông quan xuất khẩu; (C) Sai vì có thể do nhà sản xuất/người bán hoặc đơn vị giám định độc lập cấp tùy thỏa thuận.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "FTU Final K60CLC5 — Part I. Multiple Choice (24 Questions) — Câu 12"
    ]
  },
  {
    "id": "q-gdtmqt-504",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Phân loại Giá trong HĐMBHHQT — Giá linh hoạt (Flexible Price)",
    "title": "Câu 464: Điều khoản giá trong hợp đồng mua bán quy định:\n\"Đơn giá: 600 USD/tấn. Tổng giá trị: 600 USD/tấn × 500 tấn = 300.000 USD. Tại thời điểm giao hàng, nếu giá cà phê trên thị trường London chênh lệch 5% so với mức giá này thì giá thị trường sẽ được áp dụng.\"\nNhận định nào sau đây là ĐÚNG?",
    "content": "Điều khoản giá trong hợp đồng mua bán quy định:\n\"Đơn giá: 600 USD/tấn. Tổng giá trị: 600 USD/tấn × 500 tấn = 300.000 USD. Tại thời điểm giao hàng, nếu giá cà phê trên thị trường London chênh lệch 5% so với mức giá này thì giá thị trường sẽ được áp dụng.\"\nNhận định nào sau đây là ĐÚNG?",
    "options": [
      "Giá nêu trên là giá cố định",
      "Giá nêu trên là giá linh hoạt",
      "Giá nêu trên là giá di động (giá trượt)",
      "Giá nêu trên là giá định sau"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Giá nêu trên là giá linh hoạt",
    "legalGround": "Phân loại Giá trong HĐMBHHQT — Giá linh hoạt (Flexible Price)",
    "explanation": "Đây là Giá linh hoạt (Flexible price / Revisable price): ấn định giá cơ sở khi ký hợp đồng nhưng thỏa thuận sẽ điều chỉnh lại theo giá thị trường nếu giá thị trường lúc giao hàng biến động vượt quá ngưỡng ±5%. (Giá trượt — sliding scale price — tính bằng công thức cơ cấu chi phí a, b, c).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "FTU Final K60CLC5 — Part I. Multiple Choice (24 Questions) — Câu 19"
    ]
  },
  {
    "id": "q-gdtmqt-505",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Nguồn luật điều chỉnh Hợp đồng Mua bán Hàng hóa Quốc tế",
    "title": "Câu 465: HĐ mua bán hàng hóa quốc tế có thể chịu sự điều chỉnh của các nguồn luật:",
    "content": "HĐ mua bán hàng hóa quốc tế có thể chịu sự điều chỉnh của các nguồn luật:",
    "options": [
      "Điều ước quốc tế về thương mại",
      "Luật quốc gia",
      "Tập quán TMQT",
      "Cả 3 nguồn luật nói trên"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Cả 3 nguồn luật nói trên",
    "legalGround": "Nguồn luật điều chỉnh Hợp đồng Mua bán Hàng hóa Quốc tế",
    "explanation": "Cả 3 nguồn luật nói trên đều có thể điều chỉnh HĐMBHHQT: Điều ước quốc tế về thương mại (như CISG 1980), Luật quốc gia và Tập quán thương mại quốc tế (Incoterms, UCP 600...).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-506",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Điều kiện hiệu lực về nội dung của HĐMBHHQT",
    "title": "Câu 466: Nội dung của HĐMBHHQT phải hợp pháp có nghĩa là HĐ phải có đủ:",
    "content": "Nội dung của HĐMBHHQT phải hợp pháp có nghĩa là HĐ phải có đủ:",
    "options": [
      "Điều khoản thông thường",
      "Điều khoản chủ yếu",
      "Điều khoản tùy nghi",
      "Cả A, B & C"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Điều khoản chủ yếu",
    "legalGround": "Điều kiện hiệu lực về nội dung của HĐMBHHQT",
    "explanation": "Để hợp đồng có nội dung hợp pháp và đầy đủ (theo phân loại cổ điển của giáo trình GDTMQT), hợp đồng phải có đủ các Điều khoản chủ yếu (cùng đối tượng không bị cấm kinh doanh).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 9"
    ]
  },
  {
    "id": "q-gdtmqt-507",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Cơ sở pháp lý của Hợp đồng Thương mại Quốc tế",
    "title": "Câu 467: Cơ sở pháp lý của Hợp đồng TMQT bao gồm:",
    "content": "Cơ sở pháp lý của Hợp đồng TMQT bao gồm:",
    "options": [
      "Điều ước quốc tế",
      "Pháp luật quốc gia",
      "Tập quán TMQT và hợp đồng mẫu",
      "Cả 3 đáp án trên"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Cả 3 đáp án trên",
    "legalGround": "Cơ sở pháp lý của Hợp đồng Thương mại Quốc tế",
    "explanation": "Cả 3 đáp án trên: Điều ước quốc tế, pháp luật quốc gia, tập quán TMQT và hợp đồng mẫu.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 12"
    ]
  },
  {
    "id": "q-gdtmqt-508",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Phạm vi Thương mại Quốc tế (Hàng hóa, Dịch vụ, Sở hữu trí tuệ)",
    "title": "Câu 468: Hoạt động nào không phải là TMQT:",
    "content": "Hoạt động nào không phải là TMQT:",
    "options": [
      "Việt Nam XK giày dép sang Myanmar",
      "Việt Nam XK lao động sang Nhật Bản",
      "DN A của Việt Nam NK phụ tùng ô tô của Trung Quốc",
      "DN A của Việt Nam nhận quyền chuyển giao công nghệ của DN B Trung Quốc"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Việt Nam XK lao động sang Nhật Bản",
    "legalGround": "Phạm vi Thương mại Quốc tế (Hàng hóa, Dịch vụ, Sở hữu trí tuệ)",
    "explanation": "Việt Nam xuất khẩu lao động sang Nhật Bản về bản chất là di chuyển lao động/hợp đồng lao động (trừ dịch vụ cung ứng lao động GATS Mode 4), theo đề cương FTU không xếp vào giao dịch mua bán hàng hóa/công nghệ TMQT thông thường -> B.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 15"
    ]
  },
  {
    "id": "q-gdtmqt-509",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Thuật ngữ Chứng từ Vận tải Quốc tế",
    "title": "Câu 469: B/L là viết tắt của từ nào sau đây?",
    "content": "B/L là viết tắt của từ nào sau đây?",
    "options": [
      "Bill of loading",
      "Bill of lading",
      "Bill of landing",
      "Bill of liner"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Bill of lading",
    "legalGround": "Thuật ngữ Chứng từ Vận tải Quốc tế",
    "explanation": "B/L là viết tắt của Bill of Lading (Vận đơn đường biển).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 16"
    ]
  },
  {
    "id": "q-gdtmqt-510",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Giáo trình GDTMQT — Xác định phẩm chất dựa vào hàng mẫu (By Sample)",
    "title": "Câu 470: Phương pháp quy định phẩm chất dựa vào mẫu thích hợp cho các loại hàng hóa:",
    "content": "Phương pháp quy định phẩm chất dựa vào mẫu thích hợp cho các loại hàng hóa:",
    "options": [
      "Khó tiêu chuẩn hóa",
      "Đắt tiền",
      "Dễ thay đổi do tác động của môi trường",
      "Cả A, B & C"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Khó tiêu chuẩn hóa",
    "legalGround": "Giáo trình GDTMQT — Xác định phẩm chất dựa vào hàng mẫu (By Sample)",
    "explanation": "Phương pháp xác định phẩm chất dựa vào mẫu hàng thích hợp nhất cho các hàng hóa khó tiêu chuẩn hóa, khó mô tả chính xác bằng lời hoặc chỉ tiêu kỹ thuật (hàng thủ công mỹ nghệ, vải vóc, nông sản đặc thù...).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 18"
    ]
  },
  {
    "id": "q-gdtmqt-511",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Kỹ thuật soạn thảo Điều khoản Tên hàng & Phẩm chất",
    "title": "Câu 471: Trên cương vị nhà xuất khẩu tại Việt Nam, hãy nhận xét các điều khoản sau trích từ hợp đồng xuất khẩu gạo (nhà xuất khẩu tại TP.HCM, nhà nhập khẩu tại Mỹ; xuất khẩu bằng đường biển qua cảng Sài Gòn, cảng đến là cảng Boston, Mỹ):\nTên hàng: Rice | Số lượng: 1.500 MT more or less 10% at the seller's option | Đơn giá: USD 1250/T, CFR Saigon port | Giao hàng: Immediately\n\nYêu cầu (19.1): Cách ghi điều khoản Tên hàng nào sau đây đúng và đầy đủ nhất?",
    "content": "Trên cương vị nhà xuất khẩu tại Việt Nam, hãy nhận xét các điều khoản sau trích từ hợp đồng xuất khẩu gạo (nhà xuất khẩu tại TP.HCM, nhà nhập khẩu tại Mỹ; xuất khẩu bằng đường biển qua cảng Sài Gòn, cảng đến là cảng Boston, Mỹ):\nTên hàng: Rice | Số lượng: 1.500 MT more or less 10% at the seller's option | Đơn giá: USD 1250/T, CFR Saigon port | Giao hàng: Immediately\n\nYêu cầu (19.1): Cách ghi điều khoản Tên hàng nào sau đây đúng và đầy đủ nhất?",
    "options": [
      "Tên hàng: Gạo từ Thái Bình",
      "Tên hàng: Gạo, tỷ lệ nấm mốc tối đa 0,1%",
      "Tên hàng: Gạo, tỷ lệ nấm mốc tối đa 0,1%, xuất xứ Thái Bình",
      "Tất cả đều đúng"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Tên hàng: Gạo, tỷ lệ nấm mốc tối đa 0,1%, xuất xứ Thái Bình",
    "legalGround": "Kỹ thuật soạn thảo Điều khoản Tên hàng & Phẩm chất",
    "explanation": "Ghi kết hợp Tên hàng + Phẩm chất chính + Địa phương sản xuất (Tên hàng: Gạo, tỷ lệ nấm mốc tối đa 0,1%, xuất xứ Thái Bình) giúp mô tả chính xác và hạn chế tối đa tranh chấp về chất lượng/xuất xứ.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 19 (Ý 19.1)"
    ]
  },
  {
    "id": "q-gdtmqt-512",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Kỹ thuật soạn thảo Điều khoản Số lượng trên cương vị Nhà XK",
    "title": "Câu 472: Trên cương vị nhà xuất khẩu tại Việt Nam, hãy nhận xét các điều khoản sau trích từ hợp đồng xuất khẩu gạo (nhà xuất khẩu tại TP.HCM, nhà nhập khẩu tại Mỹ; xuất khẩu bằng đường biển qua cảng Sài Gòn, cảng đến là cảng Boston, Mỹ):\nTên hàng: Rice | Số lượng: 1.500 MT more or less 10% at the seller's option | Đơn giá: USD 1250/T, CFR Saigon port | Giao hàng: Immediately\n\nYêu cầu (19.2): Cách quy định điều khoản Số lượng nào đúng và có lợi cho nhà xuất khẩu?",
    "content": "Trên cương vị nhà xuất khẩu tại Việt Nam, hãy nhận xét các điều khoản sau trích từ hợp đồng xuất khẩu gạo (nhà xuất khẩu tại TP.HCM, nhà nhập khẩu tại Mỹ; xuất khẩu bằng đường biển qua cảng Sài Gòn, cảng đến là cảng Boston, Mỹ):\nTên hàng: Rice | Số lượng: 1.500 MT more or less 10% at the seller's option | Đơn giá: USD 1250/T, CFR Saigon port | Giao hàng: Immediately\n\nYêu cầu (19.2): Cách quy định điều khoản Số lượng nào đúng và có lợi cho nhà xuất khẩu?",
    "options": [
      "Số lượng: 1.500 MT, hơn kém 10% theo quyền lựa chọn của người bán",
      "Số lượng: 1.500 MT, hơn kém 10% theo quyền lựa chọn của người mua",
      "Số lượng: 1.500 MT +/- 10% theo quyền lựa chọn của người mua",
      "Không có đáp án nào đúng"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Số lượng: 1.500 MT, hơn kém 10% theo quyền lựa chọn của người bán",
    "legalGround": "Kỹ thuật soạn thảo Điều khoản Số lượng trên cương vị Nhà XK",
    "explanation": "Trên cương vị nhà xuất khẩu (người bán), quy định dung sai theo quyền lựa chọn của người bán có lợi nhất khi chuẩn bị hàng và ứng phó biến động giá.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 19 (Ý 19.2)"
    ]
  },
  {
    "id": "q-gdtmqt-513",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Kỹ thuật soạn thảo Điều khoản Giá cả (CFR + Cảng đến)",
    "title": "Câu 473: Trên cương vị nhà xuất khẩu tại Việt Nam, hãy nhận xét các điều khoản sau trích từ hợp đồng xuất khẩu gạo (nhà xuất khẩu tại TP.HCM, nhà nhập khẩu tại Mỹ; xuất khẩu bằng đường biển qua cảng Sài Gòn, cảng đến là cảng Boston, Mỹ):\nTên hàng: Rice | Số lượng: 1.500 MT more or less 10% at the seller's option | Đơn giá: USD 1250/T, CFR Saigon port | Giao hàng: Immediately\n\nYêu cầu (19.3): Cách ghi điều khoản Đơn giá nào đúng?",
    "content": "Trên cương vị nhà xuất khẩu tại Việt Nam, hãy nhận xét các điều khoản sau trích từ hợp đồng xuất khẩu gạo (nhà xuất khẩu tại TP.HCM, nhà nhập khẩu tại Mỹ; xuất khẩu bằng đường biển qua cảng Sài Gòn, cảng đến là cảng Boston, Mỹ):\nTên hàng: Rice | Số lượng: 1.500 MT more or less 10% at the seller's option | Đơn giá: USD 1250/T, CFR Saigon port | Giao hàng: Immediately\n\nYêu cầu (19.3): Cách ghi điều khoản Đơn giá nào đúng?",
    "options": [
      "Đơn giá: 1.250 USD/MT, CFR Cảng Sài Gòn",
      "Đơn giá: 1.250 USD/MT, CFR Cảng Boston, Mỹ",
      "Đơn giá: 1.250 USD/T, CFR Cảng Boston, Mỹ",
      "Đơn giá: 1.250 USD/T, CFR Cảng Sài Gòn"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Đơn giá: 1.250 USD/MT, CFR Cảng Boston, Mỹ",
    "legalGround": "Kỹ thuật soạn thảo Điều khoản Giá cả (CFR + Cảng đến)",
    "explanation": "Sau CFR phải ghi tên CẢNG ĐẾN (Cảng Boston, Mỹ) chứ không phải cảng đi (Cảng Sài Gòn), và dùng đơn vị tấn chuẩn mét tấn (MT) thay vì chữ \"T\" mơ hồ (dễ nhầm short ton / long ton). Cần bổ sung thêm phiên bản Incoterms.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 19 (Ý 19.3)"
    ]
  },
  {
    "id": "q-gdtmqt-514",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Kỹ thuật soạn thảo Điều khoản Thời hạn giao hàng (UCP 600 Điều 3)",
    "title": "Câu 474: Trên cương vị nhà xuất khẩu tại Việt Nam, hãy nhận xét các điều khoản sau trích từ hợp đồng xuất khẩu gạo (nhà xuất khẩu tại TP.HCM, nhà nhập khẩu tại Mỹ; xuất khẩu bằng đường biển qua cảng Sài Gòn, cảng đến là cảng Boston, Mỹ):\nTên hàng: Rice | Số lượng: 1.500 MT more or less 10% at the seller's option | Đơn giá: USD 1250/T, CFR Saigon port | Giao hàng: Immediately\n\nYêu cầu (19.4): Cách ghi điều khoản Giao hàng nào đúng?",
    "content": "Trên cương vị nhà xuất khẩu tại Việt Nam, hãy nhận xét các điều khoản sau trích từ hợp đồng xuất khẩu gạo (nhà xuất khẩu tại TP.HCM, nhà nhập khẩu tại Mỹ; xuất khẩu bằng đường biển qua cảng Sài Gòn, cảng đến là cảng Boston, Mỹ):\nTên hàng: Rice | Số lượng: 1.500 MT more or less 10% at the seller's option | Đơn giá: USD 1250/T, CFR Saigon port | Giao hàng: Immediately\n\nYêu cầu (19.4): Cách ghi điều khoản Giao hàng nào đúng?",
    "options": [
      "Giao hàng: Ngay lập tức",
      "Giao hàng: Sớm nhất có thể",
      "Giao hàng: Chậm nhất trong tháng 7/2018",
      "Tất cả đều đúng"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Giao hàng: Chậm nhất trong tháng 7/2018",
    "legalGround": "Kỹ thuật soạn thảo Điều khoản Thời hạn giao hàng (UCP 600 Điều 3)",
    "explanation": "Không dùng các từ mơ hồ như \"Ngay lập tức\", \"Sớm nhất có thể\" (ngân hàng sẽ bỏ qua theo Điều 3 UCP 600) mà phải ghi rõ thời hạn giao hàng chậm nhất cụ thể (Chậm nhất trong tháng 7/2018).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 19 (Ý 19.4)"
    ]
  },
  {
    "id": "q-gdtmqt-515",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Chứng từ hàng hóa — C/Q và C/W",
    "title": "Câu 475: Giấy chứng nhận chất lượng, trọng lượng, khối lượng hàng hóa xuất khẩu được cấp bởi:",
    "content": "Giấy chứng nhận chất lượng, trọng lượng, khối lượng hàng hóa xuất khẩu được cấp bởi:",
    "options": [
      "Cơ quan hải quan nước xuất khẩu",
      "Nhà xuất khẩu và Công ty giám định độc lập được thuê và trả tiền",
      "Phòng Thương mại và Công nghiệp tỉnh, thành phố mà công ty xuất khẩu có trụ sở thương mại ở đó",
      "Nhà xuất khẩu hoặc Công ty giám định độc lập được thuê và trả tiền"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Nhà xuất khẩu hoặc Công ty giám định độc lập được thuê và trả tiền",
    "legalGround": "Chứng từ hàng hóa — C/Q và C/W",
    "explanation": "Giấy chứng nhận chất lượng (C/Q) và trọng lượng/khối lượng (C/W) hàng hóa xuất khẩu có thể do chính Nhà xuất khẩu (nhà sản xuất) HOẶC Công ty giám định độc lập được thuê (như SGS, Vinacontrol) cấp tùy thỏa thuận hợp đồng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "UEL — 50 câu GDTMQT — Câu 11"
    ]
  },
  {
    "id": "q-gdtmqt-516",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Điều khoản Phẩm chất — Xác định theo Tiêu chuẩn",
    "title": "Câu 476: Doanh nghiệp xuất khẩu cà phê nhân có ghi chất lượng như sau: TCVN 4193:2018, được hiểu là chất lượng cà phê nhân xuất khẩu được xác định dựa vào:",
    "content": "Doanh nghiệp xuất khẩu cà phê nhân có ghi chất lượng như sau: TCVN 4193:2018, được hiểu là chất lượng cà phê nhân xuất khẩu được xác định dựa vào:",
    "options": [
      "Tiêu chuẩn quốc tế",
      "Hàng mẫu",
      "Tiêu chuẩn Việt Nam",
      "Nhãn hiệu hàng hóa"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Tiêu chuẩn Việt Nam",
    "legalGround": "Điều khoản Phẩm chất — Xác định theo Tiêu chuẩn",
    "explanation": "Ký hiệu `TCVN 4193:2018` là Tiêu chuẩn Quốc gia Việt Nam (Tiêu chuẩn Việt Nam) về cà phê nhân.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "UEL — 50 câu GDTMQT — Câu 28"
    ]
  },
  {
    "id": "q-gdtmqt-517",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Điều khoản Phẩm chất — Xác định theo hàm lượng chất chủ yếu",
    "title": "Câu 477: Xác định phẩm chất dựa vào hàm lượng của một chất nào đó trong sản phẩm (thông dụng nhất ở các sản phẩm nông sản, phân bón,...), quy định hàm lượng (%) min là:",
    "content": "Xác định phẩm chất dựa vào hàm lượng của một chất nào đó trong sản phẩm (thông dụng nhất ở các sản phẩm nông sản, phân bón,...), quy định hàm lượng (%) min là:",
    "options": [
      "Hàm lượng tối đa cho phép",
      "Hàm lượng chất có ích",
      "Hàm lượng chất không có ích",
      "Hàm lượng tối thiểu cho phép"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Hàm lượng chất có ích",
    "legalGround": "Điều khoản Phẩm chất — Xác định theo hàm lượng chất chủ yếu",
    "explanation": "Quy định hàm lượng tối thiểu (`% min`) dùng cho chất CÓ ÍCH trong sản phẩm (ví dụ: đạm ≥ 46% min); còn quy định tối đa (`% max`) dùng cho chất có hại/tạp chất/độ ẩm.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "UEL — 50 câu GDTMQT — Câu 36"
    ]
  },
  {
    "id": "q-gdtmqt-518",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Các điều khoản chủ yếu (Chủ thể, Tên hàng, Số lượng/Dung sai, Phẩm chất, Bao bì, Giá cả)",
    "type": "multiple_choice",
    "lawReference": "Điều khoản Bao bì & Ký mã hiệu (Marking)",
    "title": "Câu 478: Mục đích của việc ký mã hiệu hàng xuất khẩu là:",
    "content": "Mục đích của việc ký mã hiệu hàng xuất khẩu là:",
    "options": [
      "Căn cứ tính cước phí khi vận chuyển",
      "Hướng dẫn cách thức vận chuyển, bảo quản, xếp dỡ hàng hóa",
      "Gia tăng chất lượng hàng hóa xuất khẩu",
      "Tất cả đều đúng"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Hướng dẫn cách thức vận chuyển, bảo quản, xếp dỡ hàng hóa",
    "legalGround": "Điều khoản Bao bì & Ký mã hiệu (Marking)",
    "explanation": "Mục đích chính của ký mã hiệu (shipping marks) là nhận diện lô hàng và hướng dẫn cách thức vận chuyển, bảo quản, xếp dỡ an toàn (tránh rơi vỡ, tránh ẩm ướt, hướng đặt hàng...).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.2",
      "UEL — 50 câu GDTMQT — Câu 37"
    ]
  },
  {
    "id": "q-gdtmqt-519",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Điều khoản Thanh toán quốc tế (T/T, Nhờ thu URC 522, Tín dụng chứng từ L/C — UCP 600)",
    "type": "multiple_choice",
    "lawReference": "Phương thức thanh toán Ghi sổ (Open Account)",
    "title": "Câu 479: Đối với người bán, đâu là lợi ích của việc sử dụng phương thức Ghi sổ (Open Account):",
    "content": "Đối với người bán, đâu là lợi ích của việc sử dụng phương thức Ghi sổ (Open Account):",
    "options": [
      "Thiết lập và phát triển mối quan hệ lâu dài với người mua",
      "Có thể chuyển quyền sở hữu hàng hóa cho người mua sau khi nhận được tiền",
      "Nhận thanh toán sớm hơn",
      "Tất cả đều sai"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Thiết lập và phát triển mối quan hệ lâu dài với người mua",
    "legalGround": "Phương thức thanh toán Ghi sổ (Open Account)",
    "explanation": "Phương thức Ghi sổ (Open Account) tuy rủi ro cao cho người bán nhưng tạo thuận lợi tối đa cho người mua, giúp người bán nâng cao năng lực cạnh tranh, thiết lập và duy trì mối quan hệ lâu dài với khách hàng tin cậy.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.3",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-520",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Điều khoản Thanh toán quốc tế (T/T, Nhờ thu URC 522, Tín dụng chứng từ L/C — UCP 600)",
    "type": "multiple_choice",
    "lawReference": "URC 522 — Quy trình Nhờ thu kèm chứng từ (D/A)",
    "title": "Câu 480: Đối với “D/A 30 ngày sau ngày B/L” trong hợp đồng mua bán, sau khi vận chuyển hàng hóa, người xuất khẩu sẽ gửi chứng từ đến bên nào?",
    "content": "Đối với “D/A 30 ngày sau ngày B/L” trong hợp đồng mua bán, sau khi vận chuyển hàng hóa, người xuất khẩu sẽ gửi chứng từ đến bên nào?",
    "options": [
      "Ngân hàng chuyển tiền (Ngân hàng nhờ thu)",
      "Nhà nhập khẩu",
      "Ngân hàng thu hộ",
      "Tất cả đều đúng"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Ngân hàng chuyển tiền (Ngân hàng nhờ thu)",
    "legalGround": "URC 522 — Quy trình Nhờ thu kèm chứng từ (D/A)",
    "explanation": "Trong nhờ thu D/A (Documents against Acceptance), sau khi giao hàng, người xuất khẩu lập bộ chứng từ kèm chỉ thị nhờ thu gửi tới Ngân hàng chuyển chứng từ / Ngân hàng nhờ thu (Remitting Bank — ngân hàng phục vụ người xuất khẩu).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.3",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 14"
    ]
  },
  {
    "id": "q-gdtmqt-521",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Điều khoản Thanh toán quốc tế (T/T, Nhờ thu URC 522, Tín dụng chứng từ L/C — UCP 600)",
    "type": "multiple_choice",
    "lawReference": "URC 522 — Trách nhiệm của Ngân hàng trong Nhờ thu",
    "title": "Câu 481: Trong phương thức nhờ thu, điều nào sau đây không chính xác về trách nhiệm của ngân hàng:",
    "content": "Trong phương thức nhờ thu, điều nào sau đây không chính xác về trách nhiệm của ngân hàng:",
    "options": [
      "Thu hộ tiền cho người bán và phải chịu trách nhiệm nếu người mua từ chối thanh toán",
      "Thu hộ tiền cho người bán nhưng không có trách nhiệm nếu người mua từ chối thanh toán",
      "Thu hộ tiền từ người mua và thanh toán cho người bán",
      "Tất cả đều đúng"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Thu hộ tiền cho người bán và phải chịu trách nhiệm nếu người mua từ chối thanh toán",
    "legalGround": "URC 522 — Trách nhiệm của Ngân hàng trong Nhờ thu",
    "explanation": "Nhận định A là KHÔNG chính xác: Trong phương thức nhờ thu, ngân hàng chỉ đóng vai trò trung gian thu hộ chứng từ theo chỉ thị, KHÔNG cam kết thanh toán và KHÔNG chịu trách nhiệm nếu người mua từ chối thanh toán.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.3",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 22"
    ]
  },
  {
    "id": "q-gdtmqt-522",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Điều khoản Thanh toán quốc tế (T/T, Nhờ thu URC 522, Tín dụng chứng từ L/C — UCP 600)",
    "type": "multiple_choice",
    "lawReference": "Điều khoản Bao bì — Giá bao bì tính vào giá hàng (Gross Weight for Net)",
    "title": "Câu 482: Hợp đồng mua bán quy định: Giá bao bì tính vào giá hàng. Tổng tiền thanh toán là:",
    "content": "Hợp đồng mua bán quy định: Giá bao bì tính vào giá hàng. Tổng tiền thanh toán là:",
    "options": [
      "Trọng lượng tịnh × đơn giá",
      "Trọng lượng cả bì × đơn giá"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Trọng lượng cả bì × đơn giá",
    "legalGround": "Điều khoản Bao bì — Giá bao bì tính vào giá hàng (Gross Weight for Net)",
    "explanation": "Khi quy định giá bao bì tính vào giá hàng (cả bì coi như tịnh — Gross weight for net), tổng tiền thanh toán = Trọng lượng cả bì × đơn giá.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 26"
    ]
  },
  {
    "id": "q-gdtmqt-523",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Điều khoản Thanh toán quốc tế (T/T, Nhờ thu URC 522, Tín dụng chứng từ L/C — UCP 600)",
    "type": "multiple_choice",
    "lawReference": "Điều 1 CISG 1980 & Luật Thương mại 2005",
    "title": "Câu 483: Đặc trưng quan trọng nhất của hợp đồng mua bán hàng hóa quốc tế là:",
    "content": "Đặc trưng quan trọng nhất của hợp đồng mua bán hàng hóa quốc tế là:",
    "options": [
      "Đồng tiền thanh toán là ngoại tệ",
      "Chủ thể có trụ sở kinh doanh tại các nước khác nhau hoặc các khu vực hải quan riêng theo quy định",
      "Hàng hóa di chuyển qua biên giới quốc gia"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Chủ thể có trụ sở kinh doanh tại các nước khác nhau hoặc các khu vực hải quan riêng theo quy định",
    "legalGround": "Điều 1 CISG 1980 & Luật Thương mại 2005",
    "explanation": "Đặc trưng pháp lý quan trọng nhất xác định tính quốc tế của HĐMBHHQT (theo CISG 1980 và thực tiễn hiện đại) là các chủ thể có trụ sở kinh doanh tại các quốc gia khác nhau (hoặc khu vực hải quan riêng theo quy định).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.3",
      "UFM/UEF — 64 câu GDTMQT — Câu 37"
    ]
  },
  {
    "id": "q-gdtmqt-524",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Điều khoản Thanh toán quốc tế (T/T, Nhờ thu URC 522, Tín dụng chứng từ L/C — UCP 600)",
    "type": "multiple_choice",
    "lawReference": "Điều 1 Khoản 1 Công ước Viên 1980 (CISG)",
    "title": "Câu 484: Yếu tố xác định tính quốc tế của HĐMBHH theo Công ước Viên 1980 là:",
    "content": "Yếu tố xác định tính quốc tế của HĐMBHH theo Công ước Viên 1980 là:",
    "options": [
      "Trụ sở thương mại",
      "Quốc tịch",
      "Đồng tiền thanh toán là ngoại tệ",
      "Tất cả đều đúng"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Trụ sở thương mại",
    "legalGround": "Điều 1 Khoản 1 Công ước Viên 1980 (CISG)",
    "explanation": "Theo CISG 1980, yếu tố xác định tính quốc tế của hợp đồng là Trụ sở thương mại (Place of business) của các bên nằm ở các quốc gia khác nhau.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.3",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 16"
    ]
  },
  {
    "id": "q-gdtmqt-525",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Điều khoản Thanh toán quốc tế (T/T, Nhờ thu URC 522, Tín dụng chứng từ L/C — UCP 600)",
    "type": "multiple_choice",
    "lawReference": "Điều 27 Luật Thương mại Việt Nam 2005",
    "title": "Câu 485: Yếu tố xác định tính quốc tế của HĐMBHH theo Luật Thương mại Việt Nam 2005 là:",
    "content": "Yếu tố xác định tính quốc tế của HĐMBHH theo Luật Thương mại Việt Nam 2005 là:",
    "options": [
      "Trụ sở thương mại",
      "Quốc tịch",
      "Đồng tiền thanh toán là ngoại tệ",
      "Tất cả đều sai"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Tất cả đều sai",
    "legalGround": "Điều 27 Luật Thương mại Việt Nam 2005",
    "explanation": "Tất cả đều sai: Theo Điều 27 LTM 2005, tính quốc tế của mua bán hàng hóa quốc tế được xác định thông qua 5 hình thức di chuyển hàng hóa qua biên giới quốc gia hoặc khu vực hải quan riêng (XK, NK, TNTX, TXTN, chuyển khẩu), không căn cứ đơn thuần vào trụ sở, quốc tịch hay đồng tiền.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.3",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 16"
    ]
  },
  {
    "id": "q-gdtmqt-526",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Điều khoản Thanh toán quốc tế (T/T, Nhờ thu URC 522, Tín dụng chứng từ L/C — UCP 600)",
    "type": "multiple_choice",
    "lawReference": "Công ước La Haye 1964 (ULIS)",
    "title": "Câu 486: Yếu tố xác định tính quốc tế của HĐMBHH theo Công ước La Hague 1964 là:",
    "content": "Yếu tố xác định tính quốc tế của HĐMBHH theo Công ước La Hague 1964 là:",
    "options": [
      "Trụ sở thương mại",
      "Quốc tịch",
      "Đồng tiền thanh toán",
      "Chưa có đáp án chính xác"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Chưa có đáp án chính xác",
    "legalGround": "Công ước La Haye 1964 (ULIS)",
    "explanation": "Chưa có đáp án chính xác: Theo Điều 1 Công ước La Haye 1964, tính quốc tế đòi hỏi ĐỒNG THỜI yếu tố chủ thể (trụ sở thương mại ở hai nước khác nhau) VÀ một trong các yếu tố khách quan (hàng hóa dịch chuyển qua biên giới, hoặc chào hàng và chấp nhận diễn ra ở hai nước khác nhau, hoặc giao hàng ở nước khác).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.3",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 13"
    ]
  },
  {
    "id": "q-gdtmqt-527",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Điều khoản Thanh toán quốc tế (T/T, Nhờ thu URC 522, Tín dụng chứng từ L/C — UCP 600)",
    "type": "multiple_choice",
    "lawReference": "Điều 2 & Điều 7 UCP 600 — Bản chất pháp lý của L/C",
    "title": "Câu 487: L/C được coi là một hợp đồng giữa:",
    "content": "L/C được coi là một hợp đồng giữa:",
    "options": [
      "Người yêu cầu mở L/C — Ngân hàng phát hành",
      "Người thụ hưởng — Ngân hàng thông báo",
      "Người thụ hưởng — Ngân hàng phát hành (beneficiary — issuing/opening bank)",
      "Không có đáp án nào đúng"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Người thụ hưởng — Ngân hàng phát hành (beneficiary — issuing/opening bank)",
    "legalGround": "Điều 2 & Điều 7 UCP 600 — Bản chất pháp lý của L/C",
    "explanation": "Thư tín dụng (L/C) là cam kết thanh toán độc lập, không hủy ngang của Ngân hàng phát hành đối với Người thụ hưởng -> được xem là hợp đồng giữa Người thụ hưởng (Beneficiary) và Ngân hàng phát hành (Issuing Bank).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.3",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 26"
    ]
  },
  {
    "id": "q-gdtmqt-528",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Điều khoản Thanh toán quốc tế (T/T, Nhờ thu URC 522, Tín dụng chứng từ L/C — UCP 600)",
    "type": "multiple_choice",
    "lawReference": "Điều 27 Luật Thương mại Việt Nam 2005",
    "title": "Câu 488: Yếu tố xác định tính quốc tế của HĐMBHH theo Luật Thương mại VN 2005 là:",
    "content": "Yếu tố xác định tính quốc tế của HĐMBHH theo Luật Thương mại VN 2005 là:",
    "options": [
      "Trụ sở thương mại",
      "Quốc tịch",
      "Đồng tiền thanh toán",
      "Chưa có đáp án chính xác"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Chưa có đáp án chính xác",
    "legalGround": "Điều 27 Luật Thương mại Việt Nam 2005",
    "explanation": "Chưa có đáp án chính xác: LTM 2005 xác định tính quốc tế dựa trên sự dịch chuyển hàng hóa qua biên giới quốc gia/khu vực hải quan riêng theo 5 hình thức tại Điều 27.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.3",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 13"
    ]
  },
  {
    "id": "q-gdtmqt-529",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Điều khoản Thanh toán quốc tế (T/T, Nhờ thu URC 522, Tín dụng chứng từ L/C — UCP 600)",
    "type": "true_false",
    "lawReference": "Điều 30 UCP 600 — Dung sai trong Thư tín dụng (L/C)",
    "title": "Câu 489: Số tiền thanh toán trong L/C không được phép có dung sai.",
    "content": "Số tiền thanh toán trong L/C không được phép có dung sai.",
    "correctBool": false,
    "legalGround": "Điều 30 UCP 600 — Dung sai trong Thư tín dụng (L/C)",
    "explanation": "Sai. Theo Điều 30 UCP 600, số tiền thanh toán trong L/C hoàn toàn có thể có dung sai (ví dụ ±10% khi dùng \"about/approximately\", hoặc dung sai ±5% về số lượng miễn không vượt quá số tiền L/C).",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 3.3",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 26"
    ]
  },
  {
    "id": "q-gdtmqt-530",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Điều khoản Thanh toán quốc tế (T/T, Nhờ thu URC 522, Tín dụng chứng từ L/C — UCP 600)",
    "type": "multiple_choice",
    "lawReference": "Điều 2(d) URC 522 (ICC) — Clean Collection",
    "title": "Câu 490: Mô tả nào sau đây chính xác nhất về \"nhờ thu trơn\" (clean collection)?",
    "content": "Mô tả nào sau đây chính xác nhất về \"nhờ thu trơn\" (clean collection)?",
    "options": [
      "Nhờ thu các chứng từ tài chính không kèm theo chứng từ thương mại",
      "Nhờ thu các chứng từ tài chính có kèm theo chứng từ thương mại",
      "Nhờ thu các chứng từ thương mại không kèm theo chứng từ tài chính",
      "Không có đáp án nào đúng"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Nhờ thu các chứng từ tài chính không kèm theo chứng từ thương mại",
    "legalGround": "Điều 2(d) URC 522 (ICC) — Clean Collection",
    "explanation": "Clean collection (Nhờ thu trơn) là việc nhờ thu các chứng từ tài chính (hối phiếu, kỳ phiếu, séc) KHÔNG kèm theo chứng từ thương mại (commercial documents).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.3",
      "FTU Final K60CLC5 — Part I. Multiple Choice (24 Questions) — Câu 14"
    ]
  },
  {
    "id": "q-gdtmqt-532",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Điều khoản Thanh toán quốc tế (T/T, Nhờ thu URC 522, Tín dụng chứng từ L/C — UCP 600)",
    "type": "multiple_choice",
    "lawReference": "Công ước Viên 1980 của Liên Hợp Quốc (CISG)",
    "title": "Câu 491: Công ước Viên 1980 của LHQ (CISG) là công ước quốc tế về:",
    "content": "Công ước Viên 1980 của LHQ (CISG) là công ước quốc tế về:",
    "options": [
      "Thanh toán quốc tế",
      "HĐMB hàng hóa quốc tế",
      "Thư tín dụng",
      "Giao nhận hàng hóa quốc tế"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "HĐMB hàng hóa quốc tế",
    "legalGround": "Công ước Viên 1980 của Liên Hợp Quốc (CISG)",
    "explanation": "CISG (United Nations Convention on Contracts for the International Sale of Goods) là Công ước quốc tế về Hợp đồng mua bán hàng hóa quốc tế.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.3",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-533",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Điều khoản Thanh toán quốc tế (T/T, Nhờ thu URC 522, Tín dụng chứng từ L/C — UCP 600)",
    "type": "multiple_choice",
    "lawReference": "Thuật ngữ Thanh toán Quốc tế — UCP 600",
    "title": "Câu 492: L/C là viết tắt của:",
    "content": "L/C là viết tắt của:",
    "options": [
      "Letter of credit",
      "Letter on credit",
      "Leter of credit",
      "Letter of credi"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Letter of credit",
    "legalGround": "Thuật ngữ Thanh toán Quốc tế — UCP 600",
    "explanation": "L/C là viết tắt của Letter of Credit (Thư tín dụng).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.3",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 17"
    ]
  },
  {
    "id": "q-gdtmqt-534",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Điều khoản Thanh toán quốc tế (T/T, Nhờ thu URC 522, Tín dụng chứng từ L/C — UCP 600)",
    "type": "multiple_choice",
    "lawReference": "Soạn thảo Hợp đồng Xuất khẩu Thủy sản — Số lượng",
    "title": "Câu 493: Một công ty cung cấp đồ hải sản tại Việt Nam dự định ký kết 1 HĐMBHHQT với 1 khách hàng mới quen biết tại Nhật Bản, lô hàng 20 tấn tôm vào tháng 6/2019. Hàng hóa được đóng gói và chất lên container. Hai bên đồng ý đơn giá đã bao gồm cước phí và chi phí dỡ hàng tại nơi đến; người bán hoàn thành nghĩa vụ sau khi giao hàng cho người vận chuyển và chất lượng hàng giống như mẫu đã thỏa thuận.\n\nYêu cầu (20.1): Điều khoản khối lượng là:",
    "content": "Một công ty cung cấp đồ hải sản tại Việt Nam dự định ký kết 1 HĐMBHHQT với 1 khách hàng mới quen biết tại Nhật Bản, lô hàng 20 tấn tôm vào tháng 6/2019. Hàng hóa được đóng gói và chất lên container. Hai bên đồng ý đơn giá đã bao gồm cước phí và chi phí dỡ hàng tại nơi đến; người bán hoàn thành nghĩa vụ sau khi giao hàng cho người vận chuyển và chất lượng hàng giống như mẫu đã thỏa thuận.\n\nYêu cầu (20.1): Điều khoản khối lượng là:",
    "options": [
      "20 MT +/- 10% theo quyền lựa chọn của người bán",
      "20 MT +/- 10% theo quyền lựa chọn của người mua",
      "Khoảng 20 MT theo quyền lựa chọn của người bán",
      "Xấp xỉ 20 MT"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "20 MT +/- 10% theo quyền lựa chọn của người bán",
    "legalGround": "Soạn thảo Hợp đồng Xuất khẩu Thủy sản — Số lượng",
    "explanation": "Là nhà xuất khẩu hải sản (hàng đóng gói tự nhiên khó cân chính xác tuyệt đối), chọn dung sai cụ thể 20 MT +/- 10% theo quyền lựa chọn của người bán giúp người bán chủ động và có lợi nhất.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.3",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 20 (Ý 20.1)"
    ]
  },
  {
    "id": "q-gdtmqt-535",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Điều khoản Thanh toán quốc tế (T/T, Nhờ thu URC 522, Tín dụng chứng từ L/C — UCP 600)",
    "type": "multiple_choice",
    "lawReference": "Soạn thảo Hợp đồng — Điều khoản Phẩm chất",
    "title": "Câu 494: Một công ty cung cấp đồ hải sản tại Việt Nam dự định ký kết 1 HĐMBHHQT với 1 khách hàng mới quen biết tại Nhật Bản, lô hàng 20 tấn tôm vào tháng 6/2019. Hàng hóa được đóng gói và chất lên container. Hai bên đồng ý đơn giá đã bao gồm cước phí và chi phí dỡ hàng tại nơi đến; người bán hoàn thành nghĩa vụ sau khi giao hàng cho người vận chuyển và chất lượng hàng giống như mẫu đã thỏa thuận.\n\nYêu cầu (20.2): Chất lượng hàng hóa được quy định:",
    "content": "Một công ty cung cấp đồ hải sản tại Việt Nam dự định ký kết 1 HĐMBHHQT với 1 khách hàng mới quen biết tại Nhật Bản, lô hàng 20 tấn tôm vào tháng 6/2019. Hàng hóa được đóng gói và chất lên container. Hai bên đồng ý đơn giá đã bao gồm cước phí và chi phí dỡ hàng tại nơi đến; người bán hoàn thành nghĩa vụ sau khi giao hàng cho người vận chuyển và chất lượng hàng giống như mẫu đã thỏa thuận.\n\nYêu cầu (20.2): Chất lượng hàng hóa được quy định:",
    "options": [
      "Xem hàng đồng ý (As it is)",
      "Phẩm chất trung bình khá (GMQ)",
      "Loại tốt (Good)",
      "Theo mẫu (As sample)"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Theo mẫu (As sample)",
    "legalGround": "Soạn thảo Hợp đồng — Điều khoản Phẩm chất",
    "explanation": "Đề bài nêu rõ \"chất lượng hàng giống như mẫu đã thỏa thuận\" -> quy định phẩm chất theo mẫu: Theo mẫu (As sample).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.3",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 20 (Ý 20.2)"
    ]
  },
  {
    "id": "q-gdtmqt-536",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Điều khoản Thanh toán quốc tế (T/T, Nhờ thu URC 522, Tín dụng chứng từ L/C — UCP 600)",
    "type": "multiple_choice",
    "lawReference": "Soạn thảo Hợp đồng — Điều khoản Giá cả (CPT cho hàng container)",
    "title": "Câu 495: Một công ty cung cấp đồ hải sản tại Việt Nam dự định ký kết 1 HĐMBHHQT với 1 khách hàng mới quen biết tại Nhật Bản, lô hàng 20 tấn tôm vào tháng 6/2019. Hàng hóa được đóng gói và chất lên container. Hai bên đồng ý đơn giá đã bao gồm cước phí và chi phí dỡ hàng tại nơi đến; người bán hoàn thành nghĩa vụ sau khi giao hàng cho người vận chuyển và chất lượng hàng giống như mẫu đã thỏa thuận.\n\nYêu cầu (20.3): Giá là:",
    "content": "Một công ty cung cấp đồ hải sản tại Việt Nam dự định ký kết 1 HĐMBHHQT với 1 khách hàng mới quen biết tại Nhật Bản, lô hàng 20 tấn tôm vào tháng 6/2019. Hàng hóa được đóng gói và chất lên container. Hai bên đồng ý đơn giá đã bao gồm cước phí và chi phí dỡ hàng tại nơi đến; người bán hoàn thành nghĩa vụ sau khi giao hàng cho người vận chuyển và chất lượng hàng giống như mẫu đã thỏa thuận.\n\nYêu cầu (20.3): Giá là:",
    "options": [
      "2.100 USD/MT FCA Hải Phòng, Việt Nam, Incoterms 2010",
      "2.100 USD/MT FOB Cảng Hải Phòng, Việt Nam, Incoterms 2010",
      "2.550 USD/MT CPT Cảng Osaka, Nhật Bản, Incoterms 2010",
      "2.550 USD/MT CFR Cảng Osaka, Nhật Bản, Incoterms 2010"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "2.550 USD/MT CPT Cảng Osaka, Nhật Bản, Incoterms 2010",
    "legalGround": "Soạn thảo Hợp đồng — Điều khoản Giá cả (CPT cho hàng container)",
    "explanation": "Hàng đóng container, đơn giá bao gồm cước phí và chi phí dỡ hàng tại nơi đến, người bán hết trách nhiệm rủi ro sau khi giao cho người vận chuyển -> 2.550 USD/MT CPT Cảng Osaka, Nhật Bản, Incoterms 2010.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.3",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 20 (Ý 20.3)"
    ]
  },
  {
    "id": "q-gdtmqt-537",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Điều khoản Thanh toán quốc tế (T/T, Nhờ thu URC 522, Tín dụng chứng từ L/C — UCP 600)",
    "type": "multiple_choice",
    "lawReference": "Soạn thảo Hợp đồng — Thời hạn giao hàng",
    "title": "Câu 496: Một công ty cung cấp đồ hải sản tại Việt Nam dự định ký kết 1 HĐMBHHQT với 1 khách hàng mới quen biết tại Nhật Bản, lô hàng 20 tấn tôm vào tháng 6/2019. Hàng hóa được đóng gói và chất lên container. Hai bên đồng ý đơn giá đã bao gồm cước phí và chi phí dỡ hàng tại nơi đến; người bán hoàn thành nghĩa vụ sau khi giao hàng cho người vận chuyển và chất lượng hàng giống như mẫu đã thỏa thuận.\n\nYêu cầu (20.4): Thời gian giao hàng sẽ là:",
    "content": "Một công ty cung cấp đồ hải sản tại Việt Nam dự định ký kết 1 HĐMBHHQT với 1 khách hàng mới quen biết tại Nhật Bản, lô hàng 20 tấn tôm vào tháng 6/2019. Hàng hóa được đóng gói và chất lên container. Hai bên đồng ý đơn giá đã bao gồm cước phí và chi phí dỡ hàng tại nơi đến; người bán hoàn thành nghĩa vụ sau khi giao hàng cho người vận chuyển và chất lượng hàng giống như mẫu đã thỏa thuận.\n\nYêu cầu (20.4): Thời gian giao hàng sẽ là:",
    "options": [
      "Sớm nhất có thể",
      "Ngày giao hàng chậm nhất: 01/07/2019",
      "Sau ngày 01/07/2019",
      "2 ngày sau khi mở L/C"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Ngày giao hàng chậm nhất: 01/07/2019",
    "legalGround": "Soạn thảo Hợp đồng — Thời hạn giao hàng",
    "explanation": "Giao hàng vào tháng 6/2019 -> quy định thời hạn giao hàng chậm nhất cụ thể, rõ ràng: Ngày giao hàng chậm nhất 01/07/2019 (tránh các từ mơ hồ hoặc sau tháng 6).",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.3",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 20 (Ý 20.4)"
    ]
  },
  {
    "id": "q-gdtmqt-538",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Điều khoản Thanh toán quốc tế (T/T, Nhờ thu URC 522, Tín dụng chứng từ L/C — UCP 600)",
    "type": "multiple_choice",
    "lawReference": "Soạn thảo Hợp đồng — Cảng bốc & Cảng dỡ",
    "title": "Câu 497: Một công ty cung cấp đồ hải sản tại Việt Nam dự định ký kết 1 HĐMBHHQT với 1 khách hàng mới quen biết tại Nhật Bản, lô hàng 20 tấn tôm vào tháng 6/2019. Hàng hóa được đóng gói và chất lên container. Hai bên đồng ý đơn giá đã bao gồm cước phí và chi phí dỡ hàng tại nơi đến; người bán hoàn thành nghĩa vụ sau khi giao hàng cho người vận chuyển và chất lượng hàng giống như mẫu đã thỏa thuận.\n\nYêu cầu (20.5): Yêu cầu về vận chuyển:",
    "content": "Một công ty cung cấp đồ hải sản tại Việt Nam dự định ký kết 1 HĐMBHHQT với 1 khách hàng mới quen biết tại Nhật Bản, lô hàng 20 tấn tôm vào tháng 6/2019. Hàng hóa được đóng gói và chất lên container. Hai bên đồng ý đơn giá đã bao gồm cước phí và chi phí dỡ hàng tại nơi đến; người bán hoàn thành nghĩa vụ sau khi giao hàng cho người vận chuyển và chất lượng hàng giống như mẫu đã thỏa thuận.\n\nYêu cầu (20.5): Yêu cầu về vận chuyển:",
    "options": [
      "Cảng bốc hàng: Cảng Hải Phòng; Cảng dỡ hàng: Bất kỳ cảng nào tại Nhật Bản",
      "Cảng bốc hàng: Cảng Hải Phòng; Cảng dỡ hàng: Cảng Osaka",
      "Cảng bốc hàng: Cảng Osaka; Cảng dỡ hàng: Cảng Hải Phòng",
      "Cảng bốc hàng: Bất kỳ cảng nào tại Nhật Bản; Cảng dỡ hàng: Cảng Hải Phòng"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Cảng bốc hàng: Cảng Hải Phòng; Cảng dỡ hàng: Cảng Osaka",
    "legalGround": "Soạn thảo Hợp đồng — Cảng bốc & Cảng dỡ",
    "explanation": "Người bán tại Việt Nam xuất sang khách hàng ở Osaka, Nhật Bản -> Cảng bốc hàng: Cảng Hải Phòng; Cảng dỡ hàng: Cảng Osaka.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.3",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 20 (Ý 20.5)"
    ]
  },
  {
    "id": "q-gdtmqt-540",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Bất khả kháng (Force Majeure), Phạt vi phạm, Khiếu nại, Trọng tài & Luật áp dụng",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Điều khoản Luật áp dụng",
    "title": "Câu 498: Điều khoản luật áp dụng trong hợp đồng mua bán như sau: “Tất cả các điều kiện khác, không được nêu trong hợp đồng, sẽ tham chiếu đến ICT 2020”. Điều khoản này không được khuyến khích vì:",
    "content": "Điều khoản luật áp dụng trong hợp đồng mua bán như sau: “Tất cả các điều kiện khác, không được nêu trong hợp đồng, sẽ tham chiếu đến ICT 2020”. Điều khoản này không được khuyến khích vì:",
    "options": [
      "ICT 2020 không được sử dụng rộng rãi",
      "ICT có thể không phù hợp với luật hiện hành",
      "Các quy tắc ICT không đề cập đến tất cả các vấn đề phát sinh từ hợp đồng",
      "Các quy tắc ICT không được một số quốc gia chấp nhận."
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Các quy tắc ICT không đề cập đến tất cả các vấn đề phát sinh từ hợp đồng",
    "legalGround": "Incoterms® 2020 — Điều khoản Luật áp dụng",
    "explanation": "Các quy tắc Incoterms không đề cập đến tất cả các vấn đề phát sinh từ hợp đồng mua bán hàng hóa quốc tế nên không thể dùng làm nguồn luật bổ sung chung cho mọi vấn đề chưa nêu trong hợp đồng.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.4",
      "Đề 2 (VN) — Câu 19"
    ]
  },
  {
    "id": "q-gdtmqt-541",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Bất khả kháng (Force Majeure), Phạt vi phạm, Khiếu nại, Trọng tài & Luật áp dụng",
    "type": "true_false",
    "lawReference": "Điều 1(1)(b) CISG 1980 — Áp dụng Luật của quốc gia thành viên CISG",
    "title": "Câu 499: Nếu hợp đồng mua bán quốc tế quy định: áp dụng Luật Việt Nam. Vậy người bán và người mua sẽ không được áp dụng Công ước Viên 1980 để giải quyết tranh chấp.",
    "content": "Nếu hợp đồng mua bán quốc tế quy định: áp dụng Luật Việt Nam. Vậy người bán và người mua sẽ không được áp dụng Công ước Viên 1980 để giải quyết tranh chấp.",
    "correctBool": false,
    "legalGround": "Điều 1(1)(b) CISG 1980 — Áp dụng Luật của quốc gia thành viên CISG",
    "explanation": "Sai. Vì Việt Nam đã là quốc gia thành viên của CISG 1980 (từ 01/01/2017), CISG đã trở thành một bộ phận của hệ thống pháp luật Việt Nam về mua bán hàng hóa quốc tế. Do đó chọn \"Luật Việt Nam\" mà không tuyên bố loại trừ CISG thì CISG vẫn được áp dụng bình thường.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 3.4",
      "UFM/UEF — 64 câu GDTMQT — Câu 32"
    ]
  },
  {
    "id": "q-gdtmqt-542",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Bất khả kháng (Force Majeure), Phạt vi phạm, Khiếu nại, Trọng tài & Luật áp dụng",
    "type": "multiple_choice",
    "lawReference": "Điều 294 Luật Thương mại Việt Nam 2005 — Miễn trách nhiệm do Bất khả kháng",
    "title": "Câu 500: Nhận định nào sau đây ĐÚNG về sự kiện bất khả kháng theo Luật Thương mại Việt Nam?",
    "content": "Nhận định nào sau đây ĐÚNG về sự kiện bất khả kháng theo Luật Thương mại Việt Nam?",
    "options": [
      "Một bên trong hợp đồng có quyền đàm phán lại hợp đồng",
      "Một bên trong hợp đồng có quyền chấm dứt hợp đồng vô điều kiện",
      "Một bên trong hợp đồng được miễn trách nhiệm bồi thường thiệt hại do không thực hiện nghĩa vụ",
      "Không có nhận định nào đúng"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Một bên trong hợp đồng được miễn trách nhiệm bồi thường thiệt hại do không thực hiện nghĩa vụ",
    "legalGround": "Điều 294 Luật Thương mại Việt Nam 2005 — Miễn trách nhiệm do Bất khả kháng",
    "explanation": "Theo Điều 294 LTM 2005, khi xảy ra sự kiện bất khả kháng (force majeure), bên vi phạm được miễn trách nhiệm bồi thường thiệt hại và phạt vi phạm do không thực hiện nghĩa vụ hợp đồng (C).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.4",
      "FTU Final K60CLC5 — Part I. Multiple Choice (24 Questions) — Câu 21"
    ]
  },
  {
    "id": "q-gdtmqt-543",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Bất khả kháng (Force Majeure), Phạt vi phạm, Khiếu nại, Trọng tài & Luật áp dụng",
    "type": "multiple_choice",
    "lawReference": "ICC Force Majeure Clause 2020 — Paragraph 3 (Presumed Force Majeure Events)",
    "title": "Câu 501: Theo Điều khoản Bất khả kháng ICC 2020, bệnh dịch (epidemic) và thiên tai chỉ được xem là sự kiện bất khả kháng nếu:",
    "content": "Theo Điều khoản Bất khả kháng ICC 2020, bệnh dịch (epidemic) và thiên tai chỉ được xem là sự kiện bất khả kháng nếu:",
    "options": [
      "Bên bị ảnh hưởng phải chứng minh rằng (a) sự kiện nằm ngoài tầm kiểm soát của mình, (b) không thể lường trước được và (c) hậu quả của trở ngại không thể tránh khỏi hoặc khắc phục được một cách hợp lý",
      "Bên bị ảnh hưởng phải chứng minh (a) sự kiện nằm ngoài tầm kiểm soát và (b) không thể lường trước được, còn điều kiện (c) được suy đoán là thỏa mãn nếu không có chứng cứ ngược lại",
      "Bên bị ảnh hưởng chứng minh được rằng hậu quả của trở ngại không thể tránh khỏi hoặc khắc phục được một cách hợp lý, còn các điều kiện (a) và (b) được suy đoán là thỏa mãn nếu không có chứng cứ ngược lại",
      "Không có đáp án nào đúng"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Bên bị ảnh hưởng chứng minh được rằng hậu quả của trở ngại không thể tránh khỏi hoặc khắc phục được một cách hợp lý, còn các điều kiện (a) và (b) được suy đoán là thỏa mãn nếu không có chứng cứ ngược lại",
    "legalGround": "ICC Force Majeure Clause 2020 — Paragraph 3 (Presumed Force Majeure Events)",
    "explanation": "Theo Khoản 3 Điều khoản Bất khả kháng ICC 2020, dịch bệnh (plague, epidemic) và thiên tai (natural disaster) thuộc danh sách sự kiện bất khả kháng suy đoán — điều kiện (a) ngoài tầm kiểm soát và (b) không thể lường trước được mặc nhiên suy đoán đã thỏa mãn; bên bị ảnh hưởng chỉ cần chứng minh (c) không thể khắc phục/tránh hậu quả một cách hợp lý.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.4",
      "FTU Final K60CLC5 — Part I. Multiple Choice (24 Questions) — Câu 22"
    ]
  },
  {
    "id": "q-gdtmqt-544",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Bất khả kháng (Force Majeure), Phạt vi phạm, Khiếu nại, Trọng tài & Luật áp dụng",
    "type": "multiple_choice",
    "lawReference": "Điều 420 Bộ luật Dân sự 2015 — Thực hiện hợp đồng khi hoàn cảnh thay đổi cơ bản (Hardship)",
    "title": "Câu 502: Nhận định nào sau đây ĐÚNG về hoàn cảnh thay đổi cơ bản (hardship) theo pháp luật Việt Nam?",
    "content": "Nhận định nào sau đây ĐÚNG về hoàn cảnh thay đổi cơ bản (hardship) theo pháp luật Việt Nam?",
    "options": [
      "Một bên trong hợp đồng có quyền yêu cầu đàm phán lại hợp đồng",
      "Một bên trong hợp đồng có quyền chấm dứt hợp đồng vô điều kiện",
      "Một bên trong hợp đồng đương nhiên không phải chịu trách nhiệm bồi thường thiệt hại do không thực hiện hợp đồng",
      "Không có nhận định nào đúng"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Một bên trong hợp đồng có quyền yêu cầu đàm phán lại hợp đồng",
    "legalGround": "Điều 420 Bộ luật Dân sự 2015 — Thực hiện hợp đồng khi hoàn cảnh thay đổi cơ bản (Hardship)",
    "explanation": "Theo Điều 420 BLDS 2015, khi xảy ra hoàn cảnh thay đổi cơ bản (hardship), bên có lợi ích bị ảnh hưởng có quyền yêu cầu bên kia đàm phán lại hợp đồng (renegotiate the contract) trong một thời hạn hợp lý.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.4",
      "FTU Final K60CLC5 — Part I. Multiple Choice (24 Questions) — Câu 23"
    ]
  },
  {
    "id": "q-gdtmqt-545",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Bất khả kháng (Force Majeure), Phạt vi phạm, Khiếu nại, Trọng tài & Luật áp dụng",
    "type": "multiple_choice",
    "lawReference": "Luật Trọng tài Thương mại 2010 — Đặc điểm của Trọng tài",
    "title": "Câu 503: Đặc điểm nào sau đây KHÔNG phải là đặc trưng của phương thức giải quyết tranh chấp bằng trọng tài?",
    "content": "Đặc điểm nào sau đây KHÔNG phải là đặc trưng của phương thức giải quyết tranh chấp bằng trọng tài?",
    "options": [
      "Tính bảo mật",
      "Quyền tự định đoạt của các bên",
      "Thủ tục đơn giản và ra quyết định nhanh chóng",
      "Có thể bị kháng cáo về mặt nội dung"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Có thể bị kháng cáo về mặt nội dung",
    "legalGround": "Luật Trọng tài Thương mại 2010 — Đặc điểm của Trọng tài",
    "explanation": "Phán quyết trọng tài có giá trị CHUNG THẨM (final and binding) và KHÔNG bị kháng cáo xét xử lại về mặt nội dung (NOT subject to appeal on the merits). Do đó D không phải đặc điểm của trọng tài.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.4",
      "FTU Final K60CLC5 — Part I. Multiple Choice (24 Questions) — Câu 24"
    ]
  },
  {
    "id": "q-gdtmqt-546",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Bất khả kháng (Force Majeure), Phạt vi phạm, Khiếu nại, Trọng tài & Luật áp dụng",
    "type": "multiple_choice",
    "lawReference": "Bộ luật Tố tụng Dân sự 2015 — Thẩm quyền của Tòa án Việt Nam",
    "title": "Câu 504: Tòa án Việt Nam có thẩm quyền giải quyết tranh chấp KD TMQT nào?",
    "content": "Tòa án Việt Nam có thẩm quyền giải quyết tranh chấp KD TMQT nào?",
    "options": [
      "Mọi tranh chấp trong TMQT",
      "Tranh chấp có 1 bên (thường là bên bán) có trụ sở KD tại Việt Nam",
      "Tranh chấp về cho nhận con nuôi quốc tế",
      "Tranh chấp về lãnh thổ giữa các quốc gia"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Tranh chấp có 1 bên (thường là bên bán) có trụ sở KD tại Việt Nam",
    "legalGround": "Bộ luật Tố tụng Dân sự 2015 — Thẩm quyền của Tòa án Việt Nam",
    "explanation": "Tòa án Việt Nam có thẩm quyền giải quyết các tranh chấp kinh doanh thương mại quốc tế có yếu tố nước ngoài khi có ít nhất một bên có trụ sở kinh doanh tại Việt Nam (hoặc các bên thỏa thuận chọn Tòa án Việt Nam phù hợp luật định).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 3.4",
      "Đề cương FTU (Đề 6) — Chương 2 — Câu 14"
    ]
  },
  {
    "id": "q-gdtmqt-547",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Bài tập soạn thảo hợp đồng, Câu hỏi ngắn & Case Study tổng hợp",
    "type": "essay",
    "lawReference": "Incoterms® 2020 (DAP), UCP 600, Kỹ thuật soạn thảo HĐMBHHQT",
    "title": "Câu 505: Soạn thảo điều khoản tên hàng, số lượng, chất lượng, giá cả, thanh toán của một hợp đồng nhập khẩu 5.000 chiếc tủ lạnh Toshiba từ Nhật Bản về Việt Nam theo điều kiện DAP, thanh toán bằng L/C.",
    "content": "Soạn thảo điều khoản tên hàng, số lượng, chất lượng, giá cả, thanh toán của một hợp đồng nhập khẩu 5.000 chiếc tủ lạnh Toshiba từ Nhật Bản về Việt Nam theo điều kiện DAP, thanh toán bằng L/C.",
    "legalGround": "Incoterms® 2020 (DAP), UCP 600, Kỹ thuật soạn thảo HĐMBHHQT",
    "explanation": "Lưu ý đặc thù DAP: bộ chứng từ thanh toán L/C cần có chứng từ xác nhận giao hàng tại đích thay vì chỉ dựa vào B/L.",
    "modelAnswer": "MẪU SOẠN THẢO 5 ĐIỀU KHOẢN HỢP ĐỒNG NHẬP KHẨU 5.000 TỦ LẠNH TOSHIBA (DAP, L/C):\n1. Commodity (Tên hàng): Toshiba Inverter Refrigerator, Model GR-RT559WE-PMV, brand new 100%, manufactured in Japan, year of manufacture 2024.\n2. Quantity (Số lượng): 5,000 units (Five thousand units), exact quantity, no tolerance allowed.\n3. Quality (Chất lượng): As per manufacturer's technical specifications and catalogue attached as Appendix 01; accompanied by Certificate of Quality (C/Q) issued by Toshiba Japan and Certificate of Origin (C/O Form VJ/AJ).\n4. Price (Giá cả): Unit Price: USD 500/unit DAP Hai Phong Port (or Buyer's Warehouse, Hanoi), Vietnam, Incoterms® 2020. Total Amount: USD 2,500,000 (In words: US Dollars Two million five hundred thousand only), packing included.\n5. Payment (Thanh toán): By Irrevocable Letter of Credit (L/C) at sight, subject to UCP 600, covering 100% of invoice value, opened by Vietcombank in favor of Seller within 10 days after contract signing. Required documents: Signed Commercial Invoice (3 originals), Detailed Packing List (3 originals), Full set (3/3) Clean On-board Marine Bill of Lading (or Multimodal Transport Document), Certificate of Quality, Certificate of Origin Form VJ, Delivery Receipt at destination.",
    "evaluationCriteria": {
      "legalBasis": "Incoterms® 2020 (DAP), UCP 600, Kỹ thuật soạn thảo HĐMBHHQT",
      "reasoning": "Đầy đủ cả 5 điều khoản: Tên hàng (model, năm SX), Số lượng (đơn vị units, dứt khoát), Chất lượng (thông số + C/Q), Giá cả (đơn giá + tổng giá bằng số & chữ + DAP + địa điểm VN + năm Incoterms), Thanh toán L/C (loại L/C, UCP 600, bộ chứng từ phù hợp DAP).",
      "conclusion": "Lưu ý đặc thù DAP: bộ chứng từ thanh toán L/C cần có chứng từ xác nhận giao hàng tại đích thay vì chỉ dựa vào B/L."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_case_essay",
    "tags": [
      "Mục 3.5",
      "1. [FTU Giữa kỳ Mã 11.1 — Phần II. Soạn thảo hợp đồng (4 điểm)]"
    ]
  },
  {
    "id": "q-gdtmqt-548",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Bài tập soạn thảo hợp đồng, Câu hỏi ngắn & Case Study tổng hợp",
    "type": "essay",
    "lawReference": "Incoterms® 2020 (CFR), UCP 600 Điều 3 & 30",
    "title": "Câu 506: Soạn thảo các điều khoản số lượng, giá cả, giao hàng của một hợp đồng nhập khẩu 10.000 tấn bột mì từ Thái Lan về Việt Nam theo điều kiện CFR.",
    "content": "Soạn thảo các điều khoản số lượng, giá cả, giao hàng của một hợp đồng nhập khẩu 10.000 tấn bột mì từ Thái Lan về Việt Nam theo điều kiện CFR.",
    "legalGround": "Incoterms® 2020 (CFR), UCP 600 Điều 3 & 30",
    "explanation": "Trong CFR không được quy định ngày hàng đến cảng đích (chỉ quy định thời hạn xếp hàng lên tàu tại cảng đi).",
    "modelAnswer": "MẪU SOẠN THẢO 3 ĐIỀU KHOẢN HỢP ĐỒNG NHẬP KHẨU 10.000 TẤN BỘT MÌ TỪ THÁI LAN (CFR):\n1. Quantity (Số lượng): 10,000 MT (Ten thousand metric tons), tolerance ±5% at Seller's option (hoặc Buyer's option tùy đàm phán; trên cương vị nhà NK nên đề xuất at Buyer's option); net weight determined at port of loading/discharge based on Weight Certificate.\n2. Price (Giá cả): Unit Price: USD 420/MT CFR Cat Lai Port, Ho Chi Minh City, Vietnam, Incoterms® 2020. Total Amount: USD 4,200,000 ± 5% (In words: US Dollars Four million two hundred thousand only). Price includes PP woven bags packing (50 kg/bag) and ocean freight to Cat Lai Port.\n3. Shipment / Delivery (Giao hàng):\n- Time of shipment: Not later than [DD/MM/YYYY].\n- Port of loading: Laem Chabang Port (or Bangkok Port), Thailand.\n- Port of discharge: Cat Lai Port, Ho Chi Minh City, Vietnam.\n- Partial shipment: Allowed / Not allowed; Transshipment: Not allowed.\n- Notice of shipment: Within 48 hours after vessel departure, Seller must notify Buyer by email of vessel name, B/L number, quantity shipped, ETD and ETA so Buyer can arrange marine insurance.",
    "evaluationCriteria": {
      "legalBasis": "Incoterms® 2020 (CFR), UCP 600 Điều 3 & 30",
      "reasoning": "Ghi đúng đơn vị MT, dung sai, địa điểm sau CFR phải là Cảng đến tại Việt Nam (Cat Lai/Hai Phong), tách rõ cảng đi Thái Lan và cảng đến VN, có quy định thông báo giao hàng để người mua kịp mua bảo hiểm.",
      "conclusion": "Trong CFR không được quy định ngày hàng đến cảng đích (chỉ quy định thời hạn xếp hàng lên tàu tại cảng đi)."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_case_essay",
    "tags": [
      "Mục 3.5",
      "2. [FTU Giữa kỳ Mã 11.2 — Phần II. Soạn thảo hợp đồng (4 điểm)]"
    ]
  },
  {
    "id": "q-gdtmqt-549",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Bài tập soạn thảo hợp đồng, Câu hỏi ngắn & Case Study tổng hợp",
    "type": "essay",
    "lawReference": "Incoterms® 2020 (FOB), UCP 600",
    "title": "Câu 507: Soạn thảo điều khoản tên hàng, số lượng, thanh toán của một hợp đồng xuất khẩu 10.000 tấn gạo theo giá FOB, thanh toán bằng L/C, người bán là thương nhân Việt Nam, người mua là thương nhân Mỹ.",
    "content": "Soạn thảo điều khoản tên hàng, số lượng, thanh toán của một hợp đồng xuất khẩu 10.000 tấn gạo theo giá FOB, thanh toán bằng L/C, người bán là thương nhân Việt Nam, người mua là thương nhân Mỹ.",
    "legalGround": "Incoterms® 2020 (FOB), UCP 600",
    "explanation": "Cần đảm bảo các mốc thời gian mở L/C và xuất trình chứng từ (21 ngày sau ngày B/L theo UCP 600) khớp với lịch tàu người mua chỉ định.",
    "modelAnswer": "MẪU SOẠN THẢO 3 ĐIỀU KHOẢN HỢP ĐỒNG XUẤT KHẨU 10.000 TẤN GẠO SANG MỸ (FOB, L/C):\n1. Commodity (Tên hàng): Vietnamese White Long Grain Rice, 5% broken max, crop 2024, moisture 14% max, foreign matter 0.1% max, well-milled, double polished.\n2. Quantity (Số lượng): 10,000 MT (Ten thousand metric tons) ± 5% at Seller's option (có lợi cho nhà xuất khẩu Việt Nam), net weight, packed in new PP bags of 50 kg net each.\n3. Payment (Thanh toán): By Irrevocable Letter of Credit (L/C) at sight, subject to UCP 600, covering 100% contract value ± 5%, opened by a first-class US bank in favor of Seller at least 15 days prior to shipment. Payment made upon presentation of: Signed Commercial Invoice (3 originals), Full set (3/3) Clean \"Shipped on board\" Marine Bill of Lading made out to order of Issuing Bank marked \"Freight Collect\", Certificate of Weight & Quality issued by Vinacontrol, Phytosanitary Certificate, Fumigation Certificate, Certificate of Origin (C/O Form B), Packing List.",
    "evaluationCriteria": {
      "legalBasis": "Incoterms® 2020 (FOB), UCP 600",
      "reasoning": "Tên hàng gạo ghi đủ loại, tỷ lệ tấm, độ ẩm, vụ mùa; Số lượng ghi MT + dung sai at Seller's option; Thanh toán L/C không hủy ngang trả ngay, vận đơn ghi \"Freight Collect\" phù hợp FOB và có chứng thư kiểm dịch/hun trùng cho nông sản xuất Mỹ.",
      "conclusion": "Cần đảm bảo các mốc thời gian mở L/C và xuất trình chứng từ (21 ngày sau ngày B/L theo UCP 600) khớp với lịch tàu người mua chỉ định."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_case_essay",
    "tags": [
      "Mục 3.5",
      "3. [FTU Giữa kỳ Mã 2.1 — Phần II. Soạn thảo hợp đồng (4 điểm)]"
    ]
  },
  {
    "id": "q-gdtmqt-550",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Bài tập soạn thảo hợp đồng, Câu hỏi ngắn & Case Study tổng hợp",
    "type": "essay",
    "lawReference": "Incoterms® 2020 (FCA — đặc biệt mục A2/B2/B6)",
    "title": "Câu 508: Soạn thảo điều khoản số lượng, giá cả và giao hàng của một hợp đồng xuất khẩu 10.000 tấn cà phê Arabica theo giá FCA, người bán là thương nhân Việt Nam, người mua là thương nhân Trung Quốc.",
    "content": "Soạn thảo điều khoản số lượng, giá cả và giao hàng của một hợp đồng xuất khẩu 10.000 tấn cà phê Arabica theo giá FCA, người bán là thương nhân Việt Nam, người mua là thương nhân Trung Quốc.",
    "legalGround": "Incoterms® 2020 (FCA — đặc biệt mục A2/B2/B6)",
    "explanation": "Nếu thanh toán L/C theo FCA Incoterms 2020, hai bên có thể thỏa thuận thêm cơ chế người mua chỉ thị hãng tàu cấp On-board B/L cho người bán (mục B6).",
    "modelAnswer": "MẪU SOẠN THẢO 3 ĐIỀU KHOẢN HỢP ĐỒNG XUẤT KHẨU 10.000 TẤN CÀ PHÊ ARABICA SANG TRUNG QUỐC (FCA):\n1. Quantity (Số lượng): 10,000 MT (Ten thousand metric tons) ± 5% at Seller's option; commercial weight based on standard moisture content of 12.5% max, packed in 60 kg jute bags stuffed into 20' GP containers.\n2. Price (Giá cả): Unit Price: USD 3,200/MT FCA CY Cat Lai Port, Ho Chi Minh City, Vietnam (or FCA Seller's Warehouse, Lam Dong, Vietnam), Incoterms® 2020. Total Value: USD 32,000,000 ± 5% (In words: US Dollars Thirty-two million only). Packing and export customs clearance included.\n3. Delivery / Shipment (Giao hàng):\n- Time of delivery: In 5 monthly shipments of 2,000 MT each, latest date of delivery for each lot on the 25th of each month.\n- Place of delivery: CY Cat Lai Port, Ho Chi Minh City, Vietnam (giao cho người chuyên chở do người mua Trung Quốc chỉ định).\n- Partial shipment: Allowed; Transshipment: Allowed.\n- Notice of delivery: Buyer shall notify Seller of nominated carrier's name, delivery point and timing at least 7 days prior to delivery.",
    "evaluationCriteria": {
      "legalBasis": "Incoterms® 2020 (FCA — đặc biệt mục A2/B2/B6)",
      "reasoning": "Số lượng gắn với độ ẩm chuẩn cho cà phê hút ẩm; Giá FCA kèm địa điểm giao hàng cụ thể TẠI VIỆT NAM + năm Incoterms; Giao hàng nêu rõ nghĩa vụ thông báo người chuyên chở của người mua Trung Quốc.",
      "conclusion": "Nếu thanh toán L/C theo FCA Incoterms 2020, hai bên có thể thỏa thuận thêm cơ chế người mua chỉ thị hãng tàu cấp On-board B/L cho người bán (mục B6)."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_case_essay",
    "tags": [
      "Mục 3.5",
      "4. [FTU Giữa kỳ Mã 2.2 — Phần II. Soạn thảo hợp đồng (4 điểm)]"
    ]
  },
  {
    "id": "q-gdtmqt-551",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Bài tập soạn thảo hợp đồng, Câu hỏi ngắn & Case Study tổng hợp",
    "type": "essay",
    "lawReference": "Incoterms® 2010 & 2020 — Guidance Notes for FOB/CFR/CIF",
    "title": "Câu 509: Các điều kiện thương mại quốc tế FOB, CFR, CIF Incoterms 2010 có phù hợp với chuyên chở hàng hóa bằng container hay không? Các điều kiện thay thế?",
    "content": "Các điều kiện thương mại quốc tế FOB, CFR, CIF Incoterms 2010 có phù hợp với chuyên chở hàng hóa bằng container hay không? Các điều kiện thay thế?",
    "legalGround": "Incoterms® 2010 & 2020 — Guidance Notes for FOB/CFR/CIF",
    "explanation": "Chuyển sang FCA/CPT/CIP giúp chuyển rủi ro ngay khi bàn giao container cho người chuyên chở.",
    "modelAnswer": "1. FOB, CFR, CIF Incoterms 2010 (và 2020) KHÔNG phù hợp với hàng hóa chuyên chở bằng container.\n- Lý do: Hàng container thường được giao cho người chuyên chở tại bãi container (CY) hoặc kho gom hàng lẻ (CFS) nhiều ngày trước khi xếp lên tàu. Trong khoảng thời gian nằm chờ tại CY/CFS, người bán đã mất quyền kiểm soát hàng hóa nhưng theo FOB/CFR/CIF rủi ro vẫn chưa chuyển cho người mua cho đến khi hàng được đặt lên tàu -> người bán chịu rủi ro bất công và khó đòi bồi thường.\n2. Các điều kiện thay thế tương ứng (áp dụng cho mọi phương thức vận tải):\n- FOB → thay bằng FCA (Free Carrier).\n- CFR → thay bằng CPT (Carriage Paid To).\n- CIF → thay bằng CIP (Carriage and Insurance Paid To).",
    "evaluationCriteria": {
      "legalBasis": "Incoterms® 2010 & 2020 — Guidance Notes for FOB/CFR/CIF",
      "reasoning": "Giải thích chính xác khoảng trống rủi ro tại bãi CY/CFS và đối chiếu đúng 3 cặp thay thế FOB->FCA, CFR->CPT, CIF->CIP.",
      "conclusion": "Chuyển sang FCA/CPT/CIP giúp chuyển rủi ro ngay khi bàn giao container cho người chuyên chở."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_case_essay",
    "tags": [
      "Mục 3.5",
      "5. [Midterm Cô Ngà — Short Answer] — Question 1"
    ]
  },
  {
    "id": "q-gdtmqt-552",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Bài tập soạn thảo hợp đồng, Câu hỏi ngắn & Case Study tổng hợp",
    "type": "essay",
    "lawReference": "Giáo trình GDTMQT Chương 1 — Mua bán đối lưu",
    "title": "Câu 510: Mua bán đối lưu là gì? Cho ví dụ?",
    "content": "Mua bán đối lưu là gì? Cho ví dụ?",
    "legalGround": "Giáo trình GDTMQT Chương 1 — Mua bán đối lưu",
    "explanation": "Thường dùng L/C đối ứng (Reciprocal L/C) để ràng buộc thực hiện.",
    "modelAnswer": "1. Khái niệm Mua bán đối lưu (Countertrade): Là phương thức giao dịch thương mại quốc tế trong đó xuất khẩu gắn chặt với nhập khẩu — người bán đồng thời là người mua, lượng hàng hóa/dịch vụ trao đổi có giá trị tương đương nhau nhằm cân bằng thanh toán và hạn chế sử dụng ngoại tệ mạnh.\n2. Các hình thức chính & Ví dụ:\n- Hàng đổi hàng (Barter): Việt Nam xuất khẩu gạo sang một quốc gia châu Phi và đổi lấy phân bón có giá trị tương đương.\n- Mua lại sản phẩm (Buy-back): Công ty Nhật Bản bán dây chuyền chế biến gỗ cho doanh nghiệp Việt Nam và cam kết mua lại sản phẩm đồ gỗ sản xuất từ chính dây chuyền đó.\n- Bồi hoàn (Offset): Việt Nam mua máy bay thương mại của Boeing/Airbus kèm điều kiện hãng sản xuất mua lại linh kiện hàng không sản xuất tại Việt Nam.",
    "evaluationCriteria": {
      "legalBasis": "Giáo trình GDTMQT Chương 1 — Mua bán đối lưu",
      "reasoning": "Nêu đủ bản chất (XK gắn liền NK, cân bằng giá trị, hạn chế dùng ngoại tệ) và lấy ví dụ thực tế rõ ràng.",
      "conclusion": "Thường dùng L/C đối ứng (Reciprocal L/C) để ràng buộc thực hiện."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_case_essay",
    "tags": [
      "Mục 3.5",
      "5. [Midterm Cô Ngà — Short Answer] — Question 2"
    ]
  },
  {
    "id": "q-gdtmqt-553",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Bài tập soạn thảo hợp đồng, Câu hỏi ngắn & Case Study tổng hợp",
    "type": "essay",
    "lawReference": "Điều khoản Số lượng & Dung sai; Điều 52(2) CISG 1980",
    "title": "Câu 511: Trong hợp đồng mua bán quy định số lượng 1.000 MT ± 10%: Giả sử đến thời điểm giao hàng, giá thị trường của hàng hóa giảm xuống còn 180 USD/MT và người bán quyết định giao 1.150 MT. Người bán có quyền giao 1.150 MT không? Giải thích.",
    "content": "Trong hợp đồng mua bán quy định số lượng 1.000 MT ± 10%: Giả sử đến thời điểm giao hàng, giá thị trường của hàng hóa giảm xuống còn 180 USD/MT và người bán quyết định giao 1.150 MT. Người bán có quyền giao 1.150 MT không? Giải thích.",
    "legalGround": "Điều khoản Số lượng & Dung sai; Điều 52(2) CISG 1980",
    "explanation": "Người bán không được giao 1.150 MT; người mua có quyền từ chối nhận phần vượt 50 MT.",
    "modelAnswer": "KHÔNG. Người bán KHÔNG có quyền giao 1.150 MT.\n- Giải thích: Hợp đồng quy định số lượng 1.000 MT ± 10% (biên độ dung sai cho phép từ 900 MT đến tối đa 1.100 MT). Việc giao 1.150 MT vượt quá giới hạn tối đa cho phép là 50 MT, cấu thành hành vi vi phạm hợp đồng (dù giá thị trường giảm xuống 180 USD/MT khiến người bán muốn giao thêm theo giá hợp đồng cao hơn). Theo Điều 52(2) CISG 1980, người mua có quyền từ chối nhận phần hàng giao thừa 50 MT này.",
    "evaluationCriteria": {
      "legalBasis": "Điều khoản Số lượng & Dung sai; Điều 52(2) CISG 1980",
      "reasoning": "Tính đúng biên độ 900–1.100 MT và kết luận 1.150 MT vượt giới hạn cho phép.",
      "conclusion": "Người bán không được giao 1.150 MT; người mua có quyền từ chối nhận phần vượt 50 MT."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_case_essay",
    "tags": [
      "Mục 3.5",
      "FTU Final K60CLC5 — Case Study Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-554",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Bài tập soạn thảo hợp đồng, Câu hỏi ngắn & Case Study tổng hợp",
    "type": "essay",
    "lawReference": "Điều 14 & Điều 20 UCP 600; Điều khoản Shipment của Hợp đồng",
    "title": "Câu 512: Nếu hợp đồng và L/C dẫn chiếu Điều 7 (Giao hàng) quy định không cho phép chuyển tải (\"Transshipment: Not allowed\"), nhưng người bán xuất trình cho ngân hàng một Vận đơn đường biển (Bill of Lading) thể hiện có cảng chuyển tải, người bán có nhận được tiền thanh toán từ ngân hàng không? Giải thích.",
    "content": "Nếu hợp đồng và L/C dẫn chiếu Điều 7 (Giao hàng) quy định không cho phép chuyển tải (\"Transshipment: Not allowed\"), nhưng người bán xuất trình cho ngân hàng một Vận đơn đường biển (Bill of Lading) thể hiện có cảng chuyển tải, người bán có nhận được tiền thanh toán từ ngân hàng không? Giải thích.",
    "legalGround": "Điều 14 & Điều 20 UCP 600; Điều khoản Shipment của Hợp đồng",
    "explanation": "Ngân hàng từ chối thanh toán do xuất trình bất hợp lệ.",
    "modelAnswer": "KHÔNG. Người bán KHÔNG thể nhận được tiền thanh toán từ ngân hàng.\n- Giải thích: Hợp đồng và L/C đã quy định rõ nghiêm cấm chuyển tải (\"Transshipment: Not allowed\"). Việc xuất trình Vận đơn thể hiện có cảng chuyển tải tạo ra sai biệt chứng từ (bất hợp lệ) theo Điều 14 và Điều 20 UCP 600, cho phép ngân hàng phát hành quyền từ chối thanh toán bộ chứng từ.",
    "evaluationCriteria": {
      "legalBasis": "Điều 14 & Điều 20 UCP 600; Điều khoản Shipment của Hợp đồng",
      "reasoning": "Chỉ rõ sự không phù hợp chứng từ (discrepancy) do vi phạm quy định cấm chuyển tải.",
      "conclusion": "Ngân hàng từ chối thanh toán do xuất trình bất hợp lệ."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_case_essay",
    "tags": [
      "Mục 3.5",
      "FTU Final K60CLC5 — Case Study Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-555",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Bài tập soạn thảo hợp đồng, Câu hỏi ngắn & Case Study tổng hợp",
    "type": "essay",
    "lawReference": "Điều 20(a)(ii) UCP 600 — On-board Bill of Lading",
    "title": "Câu 513: Nếu người bán xuất trình một Vận đơn \"đã nhận hàng để xếp\" (\"Received for shipment\" Bill of Lading), người bán có thể nhận được thanh toán theo L/C từ ngân hàng không? Giải thích.",
    "content": "Nếu người bán xuất trình một Vận đơn \"đã nhận hàng để xếp\" (\"Received for shipment\" Bill of Lading), người bán có thể nhận được thanh toán theo L/C từ ngân hàng không? Giải thích.",
    "legalGround": "Điều 20(a)(ii) UCP 600 — On-board Bill of Lading",
    "explanation": "Không được ngân hàng thanh toán nếu chưa bổ sung ghi chú \"Shipped on board\" kèm ngày xếp hàng.",
    "modelAnswer": "KHÔNG. Người bán KHÔNG thể nhận được thanh toán từ ngân hàng.\n- Giải thích: Vận đơn \"đã nhận hàng để xếp\" (Received for shipment B/L) chỉ xác nhận người chuyên chở đã tiếp nhận hàng hóa tại kho bãi cảng để chờ xếp lên tàu; nó KHÔNG chứng minh hàng hóa đã thực sự được xếp lên tàu (shipped on board). Theo Điều 20(a)(ii) UCP 600 và yêu cầu chuẩn của L/C đối với các điều kiện FOB/CFR/CIF, ngân hàng yêu cầu Vận đơn đã xếp hàng lên tàu (\"Shipped on board\" B/L hoặc có ghi chú on-board kèm ngày giao hàng). Do đó, ngân hàng sẽ từ chối chứng từ do bất hợp lệ.",
    "evaluationCriteria": {
      "legalBasis": "Điều 20(a)(ii) UCP 600 — On-board Bill of Lading",
      "reasoning": "Phân biệt chính xác \"Received for shipment B/L\" và \"Shipped on board B/L\".",
      "conclusion": "Không được ngân hàng thanh toán nếu chưa bổ sung ghi chú \"Shipped on board\" kèm ngày xếp hàng."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_case_essay",
    "tags": [
      "Mục 3.5",
      "FTU Final K60CLC5 — Case Study Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-556",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Bài tập soạn thảo hợp đồng, Câu hỏi ngắn & Case Study tổng hợp",
    "type": "essay",
    "lawReference": "Điều 27 UCP 600 — Clean Transport Document",
    "title": "Câu 514: Nếu người bán xuất trình một Vận đơn đường biển có ghi chú \"bao bì đã qua sử dụng\" (\"secondhand packing\"), vận đơn này có còn được coi là vận đơn sạch (Clean B/L) không? Giải thích.",
    "content": "Nếu người bán xuất trình một Vận đơn đường biển có ghi chú \"bao bì đã qua sử dụng\" (\"secondhand packing\"), vận đơn này có còn được coi là vận đơn sạch (Clean B/L) không? Giải thích.",
    "legalGround": "Điều 27 UCP 600 — Clean Transport Document",
    "explanation": "Vận đơn vẫn là vận đơn sạch (Clean B/L).",
    "modelAnswer": "CÓ. Vận đơn này VẪN được coi là Vận đơn sạch (Clean B/L).\n- Giải thích: Theo Điều 27 UCP 600, vận đơn sạch là chứng từ vận tải không chứa điều khoản hoặc ghi chú tuyên bố một cách rõ ràng (expressly declares) tình trạng khuyết tật của hàng hóa hoặc bao bì. Ghi chú \"bao bì đã qua sử dụng\" (\"secondhand packing\") chỉ mô tả đặc điểm/loại bao bì được dùng, hoàn toàn không khẳng định bao bì bị rách, rò rỉ hay hư hỏng. Do đó, B/L vẫn hoàn hảo (sạch) và được ngân hàng chấp nhận.",
    "evaluationCriteria": {
      "legalBasis": "Điều 27 UCP 600 — Clean Transport Document",
      "reasoning": "Giải thích tiêu chí cốt lõi của vận đơn sạch và lý do \"secondhand packing\" không mô tả khuyết tật.",
      "conclusion": "Vận đơn vẫn là vận đơn sạch (Clean B/L)."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_case_essay",
    "tags": [
      "Mục 3.5",
      "FTU Final K60CLC5 — Case Study Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-557",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Bài tập soạn thảo hợp đồng, Câu hỏi ngắn & Case Study tổng hợp",
    "type": "essay",
    "lawReference": "Nguyên tắc kiểm soát chứng từ thanh toán L/C (UCP 600) & Quản trị rủi ro xuất khẩu",
    "title": "Câu 515: Khi điều khoản thanh toán trong hợp đồng ngoại thương yêu cầu người bán phải xuất trình biên lai nhận hàng tại cảng đến (Sài Gòn) để được thanh toán, hãy xác định và giải thích những rủi ro mà người bán có thể gặp phải từ điều khoản thanh toán này.",
    "content": "Khi điều khoản thanh toán trong hợp đồng ngoại thương yêu cầu người bán phải xuất trình biên lai nhận hàng tại cảng đến (Sài Gòn) để được thanh toán, hãy xác định và giải thích những rủi ro mà người bán có thể gặp phải từ điều khoản thanh toán này.",
    "legalGround": "Nguyên tắc kiểm soát chứng từ thanh toán L/C (UCP 600) & Quản trị rủi ro xuất khẩu",
    "explanation": "Người bán không bao giờ nên chấp nhận chứng từ thanh toán do chính người mua kiểm soát/ký phát tại nước nhập khẩu.",
    "modelAnswer": "Các rủi ro người bán phải gánh chịu khi điều khoản thanh toán yêu cầu biên lai nhận hàng tại cảng đến (Sài Gòn):\n1. Chậm trễ dòng tiền nghiêm trọng: Người bán phải chờ suốt hành trình vận tải biển đến khi tàu cập cảng Sài Gòn mới có thể xin biên lai nhận hàng để xuất trình đòi tiền, làm ứ đọng vốn lưu động nhiều tuần liền.\n2. Phụ thuộc vào người mua / Rủi ro không được thanh toán: Việc có được biên lai nhận hàng tại cảng đến phụ thuộc vào sự hợp tác của người mua. Nếu người mua từ chối nhận hàng hoặc cố tình không cấp/ký biên lai (ví dụ khi giá thị trường giảm), người bán sẽ không thể hoàn thiện bộ chứng từ và có nguy cơ KHÔNG BAO GIỜ nhận được tiền theo L/C.\n3. Rủi ro tổn thất trên đường vận chuyển: Nếu hàng hóa bị mất mát trên biển trước khi tới cảng đến, biên lai nhận hàng tại nơi đến sẽ không bao giờ được phát hành, khiến người bán bị chặn thanh toán L/C ngay cả khi hợp đồng giao hàng tại cảng đi.",
    "evaluationCriteria": {
      "legalBasis": "Nguyên tắc kiểm soát chứng từ thanh toán L/C (UCP 600) & Quản trị rủi ro xuất khẩu",
      "reasoning": "Chỉ rõ cả hai rủi ro lớn: chậm dòng tiền và rủi ro phụ thuộc vào thiện chí người mua tại cảng đến.",
      "conclusion": "Người bán không bao giờ nên chấp nhận chứng từ thanh toán do chính người mua kiểm soát/ký phát tại nước nhập khẩu."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_case_essay",
    "tags": [
      "Mục 3.5",
      "FTU Final K60CLC5 — Case Study Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-558",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Bài tập soạn thảo hợp đồng, Câu hỏi ngắn & Case Study tổng hợp",
    "type": "essay",
    "lawReference": "Phạm vi điều chỉnh của Incoterms® 2020 & Luật áp dụng cho HĐMBHHQT",
    "title": "Câu 516: Nếu hợp đồng mua bán hàng hóa quốc tế chỉ dẫn chiếu quy tắc Incoterms làm luật áp dụng của hợp đồng, hãy xác định và giải thích các rủi ro pháp lý phát sinh từ lựa chọn này.",
    "content": "Nếu hợp đồng mua bán hàng hóa quốc tế chỉ dẫn chiếu quy tắc Incoterms làm luật áp dụng của hợp đồng, hãy xác định và giải thích các rủi ro pháp lý phát sinh từ lựa chọn này.",
    "legalGround": "Phạm vi điều chỉnh của Incoterms® 2020 & Luật áp dụng cho HĐMBHHQT",
    "explanation": "Hợp đồng bắt buộc phải có điều khoản Luật áp dụng riêng (ví dụ: CISG 1980 hoặc Luật Việt Nam) bên cạnh điều kiện Incoterms.",
    "modelAnswer": "Các rủi ro phát sinh khi chọn Incoterms làm luật áp dụng cho hợp đồng:\n1. Incoterms KHÔNG phải là một hệ thống pháp luật toàn diện: Incoterms chỉ điều chỉnh nghĩa vụ giao nhận, chuyển giao rủi ro, phân chia chi phí, thông quan và thuê vận tải/bảo hiểm giữa người bán và người mua.\n2. Khoảng trống pháp lý nghiêm trọng: Incoterms KHÔNG điều chỉnh hiệu lực hợp đồng, việc chuyển giao quyền sở hữu hàng hóa, chế tài do vi phạm hợp đồng (phạt vi phạm, bồi thường thiệt hại, hủy hợp đồng), sự kiện bất khả kháng/hoàn cảnh thay đổi cơ bản, thời hiệu khởi kiện hay cơ chế giải quyết tranh chấp.\n3. Tính bất định cao khi xảy ra tranh chấp: Khi phát sinh tranh chấp ngoài phạm vi giao hàng, trọng tài hoặc tòa án buộc phải áp dụng quy phạm xung đột pháp luật để tìm một luật quốc gia hoặc Công ước CISG điều chỉnh, dẫn đến kết quả pháp lý khó lường và chi phí tố tụng cao.",
    "evaluationCriteria": {
      "legalBasis": "Phạm vi điều chỉnh của Incoterms® 2020 & Luật áp dụng cho HĐMBHHQT",
      "reasoning": "Phân tích rõ sự khác biệt giữa Tập quán giao hàng (Incoterms) và Luật điều chỉnh hợp đồng (CISG / Luật quốc gia).",
      "conclusion": "Hợp đồng bắt buộc phải có điều khoản Luật áp dụng riêng (ví dụ: CISG 1980 hoặc Luật Việt Nam) bên cạnh điều kiện Incoterms."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_case_essay",
    "tags": [
      "Mục 3.5",
      "FTU Final K60CLC5 — Case Study Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-559",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 3)",
    "type": "essay",
    "lawReference": "Điều 27–30 Luật Thương mại Việt Nam 2005 (Slide tr. 12)",
    "title": "Câu 517: Yếu tố quốc tế của HĐMBHHQT: Căn cứ Điều 27 Luật Thương mại 2005 (xuất khẩu, nhập khẩu, tạm nhập tái xuất, tạm xuất tái nhập, chuyển khẩu), tính quốc tế của hợp đồng mua bán hàng hóa quốc tế được thể hiện như thế nào?",
    "content": "**Yếu tố quốc tế của HĐMBHHQT:** Căn cứ Điều 27 Luật Thương mại 2005 (*xuất khẩu, nhập khẩu, tạm nhập tái xuất, tạm xuất tái nhập, chuyển khẩu*), tính quốc tế của hợp đồng mua bán hàng hóa quốc tế được thể hiện như thế nào?",
    "legalGround": "Điều 27–30 Luật Thương mại Việt Nam 2005 (Slide tr. 12)",
    "explanation": "Khác với CISG 1980 (căn cứ trụ sở thương mại ở quốc gia khác nhau), LTM 2005 căn cứ vào hình thức dịch chuyển hàng hóa.",
    "modelAnswer": "Theo Khoản 1 Điều 27 Luật Thương mại Việt Nam 2005, tính quốc tế của hợp đồng mua bán hàng hóa quốc tế được xác định dựa trên sự dịch chuyển của hàng hóa qua biên giới quốc gia Việt Nam hoặc qua ranh giới khu vực hải quan riêng trên lãnh thổ Việt Nam (như khu chế xuất, kho ngoại quan), thể hiện qua 5 hình thức:\n1. Xuất khẩu (đưa hàng ra khỏi lãnh thổ VN hoặc vào khu vực đặc biệt là khu vực hải quan riêng);\n2. Nhập khẩu (đưa hàng vào lãnh thổ VN từ nước ngoài hoặc từ khu vực hải quan riêng);\n3. Tạm nhập, tái xuất;\n4. Tạm xuất, tái nhập;\n5. Chuyển khẩu.",
    "evaluationCriteria": {
      "legalBasis": "Điều 27–30 Luật Thương mại Việt Nam 2005 (Slide tr. 12)",
      "reasoning": "Nêu chính xác tiêu chí dịch chuyển hàng hóa qua biên giới/khu vực hải quan riêng và đủ 5 hình thức.",
      "conclusion": "Khác với CISG 1980 (căn cứ trụ sở thương mại ở quốc gia khác nhau), LTM 2005 căn cứ vào hình thức dịch chuyển hàng hóa."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 3.6",
      "Slide bài giảng CH3 — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-560",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 3)",
    "type": "essay",
    "lawReference": "Điều 1, Điều 2, Điều 6 & Điều 93 Công ước Viên 1980 (CISG) (Slide tr. 18, 22–24)",
    "title": "Câu 518: Phạm vi áp dụng CISG 1980:\nHồng Kông và Ma Cao có được xem là \"quốc gia thành viên\" CISG 1980 đối với Trung Quốc không?\nCISG có phải là \"vòng kim cô pháp lý\" bắt buộc đối với doanh nghiệp thuộc quốc gia thành viên không? Giải thích cơ chế opt-out theo Điều 6 CISG.\nCISG có áp dụng cho việc mua bán mọi loại hàng hóa không? Nêu các ngoại lệ tại Điều 2 CISG (hàng tiêu dùng cá nhân/gia đình, bán đấu giá, thi hành án, cổ phiếu/chứng khoán, tàu thủy/máy bay, điện năng).",
    "content": "**Phạm vi áp dụng CISG 1980:**\n* Hồng Kông và Ma Cao có được xem là \"quốc gia thành viên\" CISG 1980 đối với Trung Quốc không?\n* CISG có phải là *\"vòng kim cô pháp lý\"* bắt buộc đối với doanh nghiệp thuộc quốc gia thành viên không? Giải thích cơ chế *opt-out* theo Điều 6 CISG.\n* CISG có áp dụng cho việc mua bán mọi loại hàng hóa không? Nêu các ngoại lệ tại Điều 2 CISG (hàng tiêu dùng cá nhân/gia đình, bán đấu giá, thi hành án, cổ phiếu/chứng khoán, tàu thủy/máy bay, điện năng).",
    "legalGround": "Điều 1, Điều 2, Điều 6 & Điều 93 Công ước Viên 1980 (CISG) (Slide tr. 18, 22–24)",
    "explanation": "Thương nhân cần chủ động cân nhắc áp dụng hoặc loại trừ rõ ràng CISG trong điều khoản luật áp dụng.",
    "modelAnswer": "1. Hồng Kông và Ma Cao: Trung Quốc là thành viên CISG, nhưng Hồng Kông và Ma Cao là Đặc khu hành chính theo cơ chế \"Một quốc gia, hai chế độ\" — trong thời gian dài Trung Quốc không mở rộng tuyên bố áp dụng CISG cho Hồng Kông/Ma Cao (lưu ý: Hồng Kông mới chính thức áp dụng CISG từ ngày 01/12/2022 theo tuyên bố mới của Trung Quốc, còn trước đó và theo giáo trình cũ thường lưu ý không mặc nhiên xem là vùng lãnh thổ áp dụng CISG như Trung Quốc đại lục).\n2. Cơ chế Opt-out (Điều 6 CISG): CISG KHÔNG phải \"vòng kim cô pháp lý\" cứng nhắc. Theo Điều 6 CISG, các bên hoàn toàn có quyền thỏa thuận loại trừ việc áp dụng toàn bộ Công ước (opt-out) hoặc sửa đổi/loại trừ từng điều khoản cụ thể trong hợp đồng.\n3. Các ngoại lệ KHÔNG thuộc phạm vi CISG (Điều 2 CISG): (a) Hàng mua để tiêu dùng cá nhân/gia đình; (b) Hàng bán đấu giá; (c) Hàng bán để thi hành án/theo luật định; (d) Cổ phiếu, cổ phần, chứng khoán đầu tư, chứng từ lưu thông hoặc tiền tệ; (e) Tàu thủy, máy bay, tàu chạy trên đệm khí; (f) Điện năng.",
    "evaluationCriteria": {
      "legalBasis": "Điều 1, Điều 2, Điều 6 & Điều 93 Công ước Viên 1980 (CISG) (Slide tr. 18, 22–24)",
      "reasoning": "Trả lời đầy đủ cả 3 ý: quy chế lãnh thổ đặc biệt HK/Macau, quyền opt-out tại Điều 6 và đủ 6 ngoại lệ Điều 2.",
      "conclusion": "Thương nhân cần chủ động cân nhắc áp dụng hoặc loại trừ rõ ràng CISG trong điều khoản luật áp dụng."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 3.6",
      "Slide bài giảng CH3 — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-561",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 3)",
    "type": "essay",
    "lawReference": "Điều 143 BLDS 2015; Khoản 15 Điều 3 LTM 2005 (Slide tr. 31, 35, 45)",
    "title": "Câu 519: Chủ thể & Hình thức hợp đồng:\nXử lý thế nào khi người đại diện ký kết hợp đồng vượt quá phạm vi ủy quyền nhưng người có thẩm quyền biết mà không phản đối?\nKý hợp đồng qua fax hoặc trao đổi qua phương tiện điện tử (email, website) có được công nhận là hình thức văn bản theo Khoản 15 Điều 3 Luật Thương mại Việt Nam 2005 không?\nTại sao phải kiểm tra tư cách chủ thể của đối tác nước ngoài, cần kiểm tra những nội dung gì và kiểm tra bằng cách nào?",
    "content": "**Chủ thể & Hình thức hợp đồng:**\n* Xử lý thế nào khi người đại diện ký kết hợp đồng vượt quá phạm vi ủy quyền nhưng người có thẩm quyền biết mà không phản đối?\n* Ký hợp đồng qua fax hoặc trao đổi qua phương tiện điện tử (email, website) có được công nhận là hình thức văn bản theo Khoản 15 Điều 3 Luật Thương mại Việt Nam 2005 không?\n* Tại sao phải kiểm tra tư cách chủ thể của đối tác nước ngoài, cần kiểm tra những nội dung gì và kiểm tra bằng cách nào?",
    "legalGround": "Điều 143 BLDS 2015; Khoản 15 Điều 3 LTM 2005 (Slide tr. 31, 35, 45)",
    "explanation": "Thẩm định chủ thể và thẩm quyền ký kết là hàng rào phòng ngừa rủi ro pháp lý đầu tiên trong ngoại thương.",
    "modelAnswer": "1. Người đại diện ký vượt quá phạm vi ủy quyền nhưng người có thẩm quyền biết mà không phản đối: Theo Điều 143 Bộ luật Dân sự 2015, giao dịch dân sự do người đại diện xác lập vượt quá phạm vi đại diện vẫn làm phát sinh quyền, nghĩa vụ đối với người được đại diện nếu người được đại diện biết mà không phản đối trong một thời hạn hợp lý (hoặc đã công nhận giao dịch đó).\n2. Ký qua fax / email / website theo Khoản 15 Điều 3 LTM 2005: CÓ được công nhận là hình thức có giá trị tương đương văn bản (\"Các hình thức có giá trị tương đương văn bản bao gồm điện báo, telex, fax, thông điệp dữ liệu và các hình thức khác theo quy định của pháp luật\").\n3. Kiểm tra tư cách chủ thể đối tác nước ngoài:\n- Tại sao: Tránh lừa đảo thương mại, công ty ma, công ty đang phá sản hoặc người ký không đủ thẩm quyền khiến hợp đồng vô hiệu.\n- Cần kiểm tra: Giấy phép ĐKKD/tư cách pháp nhân, tình trạng hoạt động & tín nhiệm tài chính, người đại diện theo pháp luật và giấy ủy quyền (Power of Attorney).\n- Cách kiểm tra: Tra cứu cổng đăng ký doanh nghiệp quốc gia đối tác, nhờ ngân hàng/tham tán thương mại/cơ quan đại diện ngoại giao hoặc tổ chức xếp hạng tín nhiệm (D&B, Coface) xác minh.",
    "evaluationCriteria": {
      "legalBasis": "Điều 143 BLDS 2015; Khoản 15 Điều 3 LTM 2005 (Slide tr. 31, 35, 45)",
      "reasoning": "Giải quyết trọn vẹn cả 3 nội dung: hậu quả vượt quá ủy quyền, công nhận chứng từ điện tử và quy trình thẩm định đối tác.",
      "conclusion": "Thẩm định chủ thể và thẩm quyền ký kết là hàng rào phòng ngừa rủi ro pháp lý đầu tiên trong ngoại thương."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 3.6",
      "Slide bài giảng CH3 — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-562",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 3)",
    "type": "essay",
    "lawReference": "Giáo trình GDTMQT Chương 3 — Điều khoản Tên hàng (Slide tr. 47, 49, 53)",
    "title": "Câu 520: Điều khoản Tên hàng (Commodity): Khi nào nên sử dụng cách ghi \"Tên thương mại + Tên khoa học\" (hóa chất, dược phẩm, cây con giống), \"Tên hàng + Tên địa phương sản xuất\" (kẹo dừa Bến Tre, rượu vang Bordeaux), và \"Tên hàng + Công dụng\"?",
    "content": "**Điều khoản Tên hàng (Commodity):** Khi nào nên sử dụng cách ghi *\"Tên thương mại + Tên khoa học\"* (hóa chất, dược phẩm, cây con giống), *\"Tên hàng + Tên địa phương sản xuất\"* (kẹo dừa Bến Tre, rượu vang Bordeaux), và *\"Tên hàng + Công dụng\"*?",
    "legalGround": "Giáo trình GDTMQT Chương 3 — Điều khoản Tên hàng (Slide tr. 47, 49, 53)",
    "explanation": "Tên hàng càng cụ thể và kết hợp nhiều phương pháp thì càng tránh tranh chấp phẩm chất và áp mã hải quan.",
    "modelAnswer": "Các cách quy định Điều khoản Tên hàng (Commodity) phù hợp từng nhóm sản phẩm:\n1. Tên thương mại + Tên khoa học: Dùng cho hóa chất, dược phẩm, giống cây trồng, thủy sản, gỗ quý (ví dụ: cá tra *Pangasius hypophthalmus*) nhằm tránh nhầm lẫn do khác biệt ngôn ngữ và tên gọi địa phương, đồng thời phục vụ kiểm dịch và phân loại mã HS.\n2. Tên hàng + Tên địa phương sản xuất: Dùng cho đặc sản địa phương hoặc hàng hóa có chất lượng/uy tín gắn liền với xuất xứ địa lý (ví dụ: Kẹo dừa Bến Tre, Cà phê Buôn Ma Thuột, Rượu vang Bordeaux, Nước mắm Phú Quốc).\n3. Tên hàng + Công dụng: Dùng cho hàng công nghiệp, máy móc, vật liệu có nhiều mục đích sử dụng khác nhau để làm rõ tiêu chuẩn kỹ thuật (ví dụ: Đường tinh luyện dùng trong công nghiệp dược phẩm, Dầu ăn dùng cho thực phẩm).",
    "evaluationCriteria": {
      "legalBasis": "Giáo trình GDTMQT Chương 3 — Điều khoản Tên hàng (Slide tr. 47, 49, 53)",
      "reasoning": "Nêu rõ mục đích sử dụng và lấy ví dụ minh họa chuẩn xác cho cả 3 phương pháp.",
      "conclusion": "Tên hàng càng cụ thể và kết hợp nhiều phương pháp thì càng tránh tranh chấp phẩm chất và áp mã hải quan."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 3.6",
      "Slide bài giảng CH3 — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-563",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 3)",
    "type": "essay",
    "lawReference": "Công thức Khối lượng thương mại — Slide Chương 3 tr. 65",
    "title": "Câu 521: Bài tập tính Khối lượng thương mại (Commercial Weight): Tính khối lượng thương mại ($G_{tm} = G_{tt} \\times \\frac{100 + W_{tc}}{100 + W_{tt}}$) cho lô hàng 120 MT bông có độ ẩm tiêu chuẩn quy định trong hợp đồng $W_{tc} = 10\\%$ và độ ẩm thực tế khi giao hàng $W_{tt} = 15\\%$.",
    "content": "**Bài tập tính Khối lượng thương mại (Commercial Weight):** Tính khối lượng thương mại ($G_{tm} = G_{tt} \\times \\frac{100 + W_{tc}}{100 + W_{tt}}$) cho lô hàng 120 MT bông có độ ẩm tiêu chuẩn quy định trong hợp đồng $W_{tc} = 10\\%$ và độ ẩm thực tế khi giao hàng $W_{tt} = 15\\%$.",
    "legalGround": "Công thức Khối lượng thương mại — Slide Chương 3 tr. 65",
    "explanation": "Độ ẩm thực tế cao hơn độ ẩm chuẩn -> 1 tấn hàng thực chứa nhiều nước hơn -> khối lượng thương mại thấp hơn khối lượng thực.",
    "modelAnswer": "Tính Khối lượng thương mại (Commercial Weight) cho lô hàng 120 MT bông (W_tc = 10%, W_tt = 15%):\n- Trường hợp 1: Nếu 120 MT là khối lượng thực tế (G_tt = 120 MT) tại độ ẩm 15%, cần quy về khối lượng thương mại để tính tiền:\n  G_tm = G_tt × (100 + W_tc) / (100 + W_tt) = 120 × (100 + 10) / (100 + 15) = 120 × 110 / 115 ≈ 114,78 MT.\n- Trường hợp 2: Nếu hợp đồng quy định giao 120 MT bông theo trọng lượng thương mại (G_tm = 120 MT) ở độ ẩm chuẩn 10%, thì tại thời điểm giao hàng độ ẩm thực tế 15%, người bán phải giao khối lượng thực tế:\n  G_tt = G_tm × (100 + W_tt) / (100 + W_tc) = 120 × 115 / 110 ≈ 125,45 MT.",
    "evaluationCriteria": {
      "legalBasis": "Công thức Khối lượng thương mại — Slide Chương 3 tr. 65",
      "reasoning": "Viết đúng công thức G_tm = G_tt × (100 + W_tc)/(100 + W_tt) và tính chuẩn cả hai chiều xuôi (114,78 MT) và ngược (125,45 MT).",
      "conclusion": "Độ ẩm thực tế cao hơn độ ẩm chuẩn -> 1 tấn hàng thực chứa nhiều nước hơn -> khối lượng thương mại thấp hơn khối lượng thực."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 3.6",
      "Slide bài giảng CH3 — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-564",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 3)",
    "type": "essay",
    "lawReference": "Giáo trình GDTMQT Chương 3 — Điều khoản Phẩm chất (Slide tr. 69–70, 82)",
    "title": "Câu 522: Điều khoản Phẩm chất (Quality):\nKhi nào áp dụng phương pháp xác định phẩm chất dựa vào mẫu hàng? Nêu các yêu cầu đối với mẫu hàng và nên dùng mẫu của bên nào.\nPhương pháp xác định phẩm chất dựa vào mô tả hàng hóa (by description) được áp dụng khi nào?",
    "content": "**Điều khoản Phẩm chất (Quality):**\n* Khi nào áp dụng phương pháp xác định phẩm chất dựa vào mẫu hàng? Nêu các yêu cầu đối với mẫu hàng và nên dùng mẫu của bên nào.\n* Phương pháp xác định phẩm chất dựa vào mô tả hàng hóa (*by description*) được áp dụng khi nào?",
    "legalGround": "Giáo trình GDTMQT Chương 3 — Điều khoản Phẩm chất (Slide tr. 69–70, 82)",
    "explanation": "Ghi rõ mức độ tương thích (\"tương tự mẫu\" vs \"giống hệt mẫu\") để hạn chế tranh chấp khắt khe.",
    "modelAnswer": "1. Xác định phẩm chất dựa vào mẫu hàng (By Sample):\n- Khi nào áp dụng: Hàng hóa khó tiêu chuẩn hóa hoặc khó mô tả chi tiết bằng thông số (hàng thủ công mỹ nghệ, vải dệt, nông sản đặc thù, gốm sứ).\n- Yêu cầu đối với mẫu hàng: Phải đại diện cho lô hàng, được niêm phong và có chữ ký xác nhận của cả hai bên, thường lập thành 3 mẫu (người bán giữ 1, người mua giữ 1, bên thứ ba/tổ chức giám định giữ 1) và ghi rõ trong hợp đồng \"mẫu là bộ phận không tách rời của hợp đồng\".\n- Nên dùng mẫu của bên nào: Thường ưu tiên dùng mẫu do người bán đưa ra (hoặc nếu dùng mẫu người mua thì người bán phải làm mẫu đối chứng gửi lại người mua duyệt trước khi sản xuất hàng loạt).\n2. Xác định phẩm chất dựa vào mô tả hàng hóa (By Description): Áp dụng khi hàng hóa có các chỉ tiêu lý, hóa, hình dạng, kích thước có thể diễn đạt cụ thể bằng lời văn/chỉ số (nông sản, nguyên liệu, hàng tiêu dùng phổ thông) mà không cần hoặc kết hợp cùng mẫu/tiêu chuẩn.",
    "evaluationCriteria": {
      "legalBasis": "Giáo trình GDTMQT Chương 3 — Điều khoản Phẩm chất (Slide tr. 69–70, 82)",
      "reasoning": "Nêu đủ quy trình lập 3 mẫu niêm phong, nguyên tắc chọn mẫu đối chứng và phạm vi áp dụng phương pháp mô tả.",
      "conclusion": "Ghi rõ mức độ tương thích (\"tương tự mẫu\" vs \"giống hệt mẫu\") để hạn chế tranh chấp khắt khe."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 3.6",
      "Slide bài giảng CH3 — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-565",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 3)",
    "type": "essay",
    "lawReference": "Điều 35(2)(d) CISG 1980 & Giáo trình GDTMQT (Slide tr. 98)",
    "title": "Câu 523: Điều khoản Bao bì (Packing): Nếu hợp đồng chỉ quy định chung chung \"chất lượng bao bì phải phù hợp với phương thức vận tải\" thì cơ sở áp dụng và nhược điểm của cách quy định này là gì?",
    "content": "**Điều khoản Bao bì (Packing):** Nếu hợp đồng chỉ quy định chung chung *\"chất lượng bao bì phải phù hợp với phương thức vận tải\"* thì cơ sở áp dụng và nhược điểm của cách quy định này là gì?",
    "legalGround": "Điều 35(2)(d) CISG 1980 & Giáo trình GDTMQT (Slide tr. 98)",
    "explanation": "Khuyến nghị quy định cụ thể vật liệu, kích thước, số lớp, trọng lượng tịnh/cả bì và ký mã hiệu.",
    "modelAnswer": "Phân tích cách quy định bao bì chung chung \"chất lượng bao bì phải phù hợp với phương thức vận tải\" (Export standard packing suitable for sea/air transport):\n1. Cơ sở áp dụng: Dựa vào tập quán thương mại và điều kiện vận chuyển thông thường (ví dụ Điều 35(2)(d) CISG quy định hàng hóa phải được đóng gói theo cách thông thường hoặc đủ để bảo vệ hàng hóa). Phù hợp với các giao dịch quen thuộc, hàng hóa không đòi hỏi quy cách đóng gói đặc biệt.\n2. Nhược điểm: Quá mơ hồ, không định lượng được vật liệu, độ dày, lớp chống ẩm, kích thước thùng hay khả năng xếp chồng. Khi xảy ra hư hỏng hàng hóa trên đường vận chuyển, hai bên rất dễ tranh chấp liệu bao bì đã \"phù hợp\" hay chưa, và công ty bảo hiểm có thể từ chối bồi thường với lý do \"đóng gói không đủ tiêu chuẩn\" (insufficient packing).",
    "evaluationCriteria": {
      "legalBasis": "Điều 35(2)(d) CISG 1980 & Giáo trình GDTMQT (Slide tr. 98)",
      "reasoning": "Phân tích cả cơ sở áp dụng tập quán và rủi ro tranh chấp/từ chối bảo hiểm khi quy định quá chung chung.",
      "conclusion": "Khuyến nghị quy định cụ thể vật liệu, kích thước, số lớp, trọng lượng tịnh/cả bì và ký mã hiệu."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 3.6",
      "Slide bài giảng CH3 — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-566",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 3)",
    "type": "essay",
    "lawReference": "Điều 2, Điều 4, Điều 5 & Điều 7 Quy tắc UCP 600 (ICC) (Slide tr. 151)",
    "title": "Câu 524: Tín dụng chứng từ (Documentary Credit — UCP 600): Thế nào là tín dụng chứng từ theo Điều 2 UCP 600? Phân tích tính chất không hủy ngang và cam kết độc lập của ngân hàng phát hành.",
    "content": "**Tín dụng chứng từ (Documentary Credit — UCP 600):** Thế nào là tín dụng chứng từ theo Điều 2 UCP 600? Phân tích tính chất không hủy ngang và cam kết độc lập của ngân hàng phát hành.",
    "legalGround": "Điều 2, Điều 4, Điều 5 & Điều 7 Quy tắc UCP 600 (ICC) (Slide tr. 151)",
    "explanation": "Chứng minh vai trò cân bằng lợi ích và bảo đảm an toàn cao nhất cho cả nhà XK và nhà NK của phương thức L/C.",
    "modelAnswer": "1. Khái niệm Tín dụng chứng từ (Documentary Credit — L/C) theo Điều 2 UCP 600: Là bất kỳ thỏa thuận nào, dù được mô tả hoặc đặt tên thế nào, mang tính KHÔNG HỦY NGANG (irrevocable), theo đó Ngân hàng phát hành (Issuing Bank) đưa ra một cam kết chắc chắn sẽ thanh toán (honour) khi xuất trình phù hợp (complying presentation).\n2. Hai nguyên tắc cốt lõi của L/C:\n- Tính không hủy ngang (Irrevocable): Theo UCP 600, mọi L/C mặc nhiên là không thể hủy ngang — ngân hàng phát hành không được đơn phương sửa đổi hay hủy bỏ L/C nếu không có sự đồng ý của tất cả các bên liên quan (đặc biệt là người thụ hưởng).\n- Tính độc lập (Autonomy Principle — Điều 4 & 5 UCP 600): L/C hoàn toàn độc lập với hợp đồng mua bán cơ sở. Các ngân hàng chỉ giao dịch trên cơ sở chứng từ (documents), không giao dịch trên hàng hóa/dịch vụ thực tế; miễn bộ chứng từ xuất trình phù hợp trên bề mặt với L/C thì ngân hàng bắt buộc phải thanh toán.",
    "evaluationCriteria": {
      "legalBasis": "Điều 2, Điều 4, Điều 5 & Điều 7 Quy tắc UCP 600 (ICC) (Slide tr. 151)",
      "reasoning": "Trích dẫn đúng định nghĩa Điều 2 UCP 600 và phân tích sâu hai trụ cột \"Không hủy ngang\" và \"Độc lập với hợp đồng\".",
      "conclusion": "Chứng minh vai trò cân bằng lợi ích và bảo đảm an toàn cao nhất cho cả nhà XK và nhà NK của phương thức L/C."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 3.6",
      "Slide bài giảng CH3 — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-567",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 3)",
    "type": "essay",
    "lawReference": "Điều 294–296 Luật Thương mại 2005; Điều 79 CISG 1980; ICC Force Majeure 2020 (Slide tr. 172)",
    "title": "Câu 525: Điều khoản Bất khả kháng (Force Majeure): Nêu quyền và nghĩa vụ của các bên khi xảy ra sự kiện bất khả kháng. Cơ quan nào có thẩm quyền cấp giấy xác nhận sự kiện bất khả kháng tại Việt Nam?",
    "content": "**Điều khoản Bất khả kháng (Force Majeure):** Nêu quyền và nghĩa vụ của các bên khi xảy ra sự kiện bất khả kháng. Cơ quan nào có thẩm quyền cấp giấy xác nhận sự kiện bất khả kháng tại Việt Nam?",
    "legalGround": "Điều 294–296 Luật Thương mại 2005; Điều 79 CISG 1980; ICC Force Majeure 2020 (Slide tr. 172)",
    "explanation": "Nếu không thông báo kịp thời theo Điều 295 LTM 2005, bên gặp BKK vẫn phải bồi thường thiệt hại phát sinh do chậm thông báo.",
    "modelAnswer": "1. Quyền và nghĩa vụ của các bên khi xảy ra sự kiện Bất khả kháng (Force Majeure):\n- Nghĩa vụ thông báo: Bên gặp sự kiện BKK phải thông báo ngay bằng văn bản cho bên kia trong thời hạn quy định và cung cấp giấy chứng nhận xác nhận sự kiện BKK của cơ quan có thẩm quyền; đồng thời áp dụng mọi biện pháp hợp lý để hạn chế thiệt hại.\n- Quyền của bên gặp BKK: Được miễn trách nhiệm phạt vi phạm và bồi thường thiệt hại (Điều 294 LTM 2005, Điều 79 CISG); được kéo dài thời hạn thực hiện nghĩa vụ tương ứng thời gian xảy ra BKK.\n- Quyền hủy hợp đồng: Nếu sự kiện BKK kéo dài vượt quá thời hạn thỏa thuận trong hợp đồng (hoặc thời hạn luật định tại Điều 296 LTM 2005: 5 tháng/8 tháng), mỗi bên có quyền từ chối/hủy bỏ hợp đồng mà không phải bồi thường thiệt hại.\n2. Cơ quan có thẩm quyền cấp Giấy xác nhận sự kiện bất khả kháng tại Việt Nam: Liên đoàn Thương mại và Công nghiệp Việt Nam (VCCI — trước đây là Phòng Thương mại và Công nghiệp Việt Nam) hoặc cơ quan quản lý nhà nước có thẩm quyền tùy tính chất sự kiện (ví dụ UBND, cơ quan khí tượng/hải quan xác nhận thực tế làm cơ sở để VCCI cấp).",
    "evaluationCriteria": {
      "legalBasis": "Điều 294–296 Luật Thương mại 2005; Điều 79 CISG 1980; ICC Force Majeure 2020 (Slide tr. 172)",
      "reasoning": "Nêu đầy đủ nghĩa vụ thông báo + chứng minh, quyền miễn trách nhiệm/gia hạn/hủy HĐ và đúng tên cơ quan xác nhận (VCCI).",
      "conclusion": "Nếu không thông báo kịp thời theo Điều 295 LTM 2005, bên gặp BKK vẫn phải bồi thường thiệt hại phát sinh do chậm thông báo."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 3.6",
      "Slide bài giảng CH3 — Câu 9"
    ]
  },
  {
    "id": "q-gdtmqt-568",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Hợp Đồng Mua Bán Hàng Hóa Quốc Tế",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 3)",
    "type": "essay",
    "lawReference": "Luật Trọng tài Thương mại 2010; Công ước New York 1958 (Slide tr. 179)",
    "title": "Câu 526: Giải quyết tranh chấp — Tòa án hay Trọng tài? So sánh ưu, nhược điểm giữa giải quyết tranh chấp bằng Tòa án và Trọng tài thương mại theo các tiêu chí: tính chung thẩm, năng lực chuyên môn về TMQT, tính bảo mật, thời gian, chi phí và khả năng công nhận/thi hành phán quyết tại nước ngoài.",
    "content": "**Giải quyết tranh chấp — Tòa án hay Trọng tài?** So sánh ưu, nhược điểm giữa giải quyết tranh chấp bằng Tòa án và Trọng tài thương mại theo các tiêu chí: tính chung thẩm, năng lực chuyên môn về TMQT, tính bảo mật, thời gian, chi phí và khả năng công nhận/thi hành phán quyết tại nước ngoài.",
    "legalGround": "Luật Trọng tài Thương mại 2010; Công ước New York 1958 (Slide tr. 179)",
    "explanation": "Trong giao dịch TMQT, Trọng tài thương mại (như VIAC, SIAC, ICC) là lựa chọn ưu tiên vượt trội nhờ Công ước New York 1958.",
    "modelAnswer": "So sánh giải quyết tranh chấp TMQT bằng Tòa án và Trọng tài thương mại:\n1. Tính chung thẩm: Trọng tài có phán quyết CHUNG THẨM (1 cấp xét xử, không kháng cáo về nội dung); Tòa án xét xử nhiều cấp (sơ thẩm, phúc thẩm, giám đốc thẩm) dễ kéo dài.\n2. Năng lực chuyên môn TMQT: Trọng tài cho phép các bên chọn trọng tài viên là chuyên gia đầu ngành về TMQT, hàng hải, L/C; Tòa án do thẩm phán được phân công ngẫu nhiên giải quyết.\n3. Tính bảo mật: Trọng tài xét xử KÍN, bảo vệ uy tín và bí mật kinh doanh; Tòa án nguyên tắc xét xử CÔNG KHAI.\n4. Thời gian & Chi phí: Trọng tài linh hoạt, thủ tục nhanh gọn hơn nhưng phí trọng tài thường cao hơn án phí tòa án ở giá trị tranh chấp nhỏ.\n5. Công nhận & Thi hành phán quyết ở nước ngoài: Phán quyết trọng tài nước ngoài được công nhận và thi hành rất rộng rãi tại hơn 170 quốc gia theo Công ước New York 1958; trong khi bản án Tòa án nước ngoài rất khó được thi hành nếu giữa hai nước không có Hiệp định tương trợ tư pháp.",
    "evaluationCriteria": {
      "legalBasis": "Luật Trọng tài Thương mại 2010; Công ước New York 1958 (Slide tr. 179)",
      "reasoning": "So sánh đối chiếu đủ 6 tiêu chí (chung thẩm, chuyên môn, bảo mật, thời gian, chi phí, thi hành xuyên biên giới).",
      "conclusion": "Trong giao dịch TMQT, Trọng tài thương mại (như VIAC, SIAC, ICC) là lựa chọn ưu tiên vượt trội nhờ Công ước New York 1958."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 3.6",
      "Slide bài giảng CH3 — Câu 10"
    ]
  },
  {
    "id": "q-gdtmqt-569",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Tổ chức thực hiện hợp đồng Xuất/Nhập khẩu, Thuê tàu, Bảo hiểm & Thủ tục hải quan",
    "type": "multiple_choice",
    "lawReference": "Bảo hiểm Hàng hóa Vận chuyển bằng Đường biển",
    "title": "Câu 527: Những điều nào sau đây có thể làm tăng chi phí bảo hiểm cho hàng hóa đường biển:",
    "content": "Những điều nào sau đây có thể làm tăng chi phí bảo hiểm cho hàng hóa đường biển:",
    "options": [
      "Tàu trên 15 tuổi",
      "Tàu cập cảng các quốc gia châu Phi",
      "Hàng hóa đóng trong bao để vận chuyển trực tiếp, không đưa vào container",
      "Tất cả đều đúng"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Tất cả đều đúng",
    "legalGround": "Bảo hiểm Hàng hóa Vận chuyển bằng Đường biển",
    "explanation": "Tất cả đều đúng: Tàu già trên 15 tuổi (phụ phí tàu già — OAP), hành trình qua khu vực rủi ro cao/cướp biển châu Phi, và hàng đóng bao rời không đóng container đều làm tăng mức độ rủi ro và tăng phí bảo hiểm đường biển.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.1",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-570",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Tổ chức thực hiện hợp đồng Xuất/Nhập khẩu, Thuê tàu, Bảo hiểm & Thủ tục hải quan",
    "type": "multiple_choice",
    "lawReference": "Điều 13 Nghị định 69/2018/NĐ-CP",
    "title": "Câu 528: Công ty X làm thủ tục nhập khẩu mặt hàng A vào Việt Nam và chờ xuất cho đối tác ở Trung Quốc. Theo quy định (Nghị định 69/2018/NĐ-CP), lô hàng này được lưu tại Việt Nam tối đa bao nhiêu ngày?",
    "content": "Công ty X làm thủ tục nhập khẩu mặt hàng A vào Việt Nam và chờ xuất cho đối tác ở Trung Quốc. Theo quy định (Nghị định 69/2018/NĐ-CP), lô hàng này được lưu tại Việt Nam tối đa bao nhiêu ngày?",
    "options": [
      "120 ngày, kể từ ngày hoàn thành thủ tục hải quan tạm nhập",
      "150 ngày, kể từ ngày hoàn thành thủ tục hải quan tạm nhập",
      "60 ngày, kể từ ngày hoàn thành thủ tục hải quan tạm nhập",
      "90 ngày, kể từ ngày hoàn thành thủ tục hải quan tạm nhập"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "120 ngày, kể từ ngày hoàn thành thủ tục hải quan tạm nhập",
    "legalGround": "Điều 13 Nghị định 69/2018/NĐ-CP",
    "explanation": "Theo Nghị định 69/2018/NĐ-CP, thời hạn lưu giữ ban đầu là 60 ngày, được gia hạn tối đa 02 lần × 30 ngày -> tổng thời gian lưu giữ TỐI ĐA tại Việt Nam là 120 ngày kể từ ngày hoàn thành thủ tục hải quan tạm nhập.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.1",
      "UFM/UEF — 64 câu GDTMQT — Câu 24"
    ]
  },
  {
    "id": "q-gdtmqt-571",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Tổ chức thực hiện hợp đồng Xuất/Nhập khẩu, Thuê tàu, Bảo hiểm & Thủ tục hải quan",
    "type": "multiple_choice",
    "lawReference": "Tổ chức Thương mại Quốc tế — ICC",
    "title": "Câu 529: Tổ chức quốc tế nào sau đây là ICC?",
    "content": "Tổ chức quốc tế nào sau đây là ICC?",
    "options": [
      "Ủy ban Thương mại Quốc tế",
      "Tòa án Hình sự Quốc tế",
      "Phòng Thương mại Quốc tế",
      "Hội đồng Quy chuẩn Quốc tế"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Phòng Thương mại Quốc tế",
    "legalGround": "Tổ chức Thương mại Quốc tế — ICC",
    "explanation": "ICC là viết tắt của International Chamber of Commerce (Phòng Thương mại Quốc tế, trụ sở tại Paris, Pháp) — tổ chức ban hành Incoterms, UCP 600, URC 522.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.1",
      "UFM/UEF — Incoterms 2010 & 2020 — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-572",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Tổ chức thực hiện hợp đồng Xuất/Nhập khẩu, Thuê tàu, Bảo hiểm & Thủ tục hải quan",
    "type": "multiple_choice",
    "lawReference": "Luật Hải quan 2014 & Thông tư 38/2015/TT-BTC — Phân luồng Hải quan",
    "title": "Câu 530: Khi kết quả phân luồng kiểm tra hải quan là Luồng Vàng (Yellow Lane), điều này có nghĩa là gì?",
    "content": "Khi kết quả phân luồng kiểm tra hải quan là Luồng Vàng (Yellow Lane), điều này có nghĩa là gì?",
    "options": [
      "Hồ sơ chứng từ phải được cơ quan Hải quan kiểm tra chi tiết",
      "Hàng hóa được thông quan ngay, miễn kiểm tra cả hồ sơ lẫn thực tế hàng hóa",
      "Phải kiểm tra cả hồ sơ chứng từ lẫn kiểm tra thực tế hàng hóa tại chỗ",
      "Không có đáp án nào đúng"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Hồ sơ chứng từ phải được cơ quan Hải quan kiểm tra chi tiết",
    "legalGround": "Luật Hải quan 2014 & Thông tư 38/2015/TT-BTC — Phân luồng Hải quan",
    "explanation": "Luồng Vàng (Yellow Lane) nghĩa là cơ quan Hải quan kiểm tra chi tiết hồ sơ giấy/điện tử (document reviews) và miễn kiểm tra thực tế hàng hóa. (Luồng Xanh: miễn cả hai; Luồng Đỏ: kiểm tra cả hồ sơ và thực tế hàng hóa).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.1",
      "FTU Final K60CLC5 — Part I. Multiple Choice (24 Questions) — Câu 13"
    ]
  },
  {
    "id": "q-gdtmqt-573",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Tổ chức thực hiện hợp đồng Xuất/Nhập khẩu, Thuê tàu, Bảo hiểm & Thủ tục hải quan",
    "type": "multiple_choice",
    "lawReference": "Luật Hải quan 2014 — Hệ thống phân luồng VNACCS/VCIS",
    "title": "Câu 531: Khi làm thủ tục thông quan xuất nhập khẩu, sau khi tiếp nhận và xử lý hồ sơ của doanh nghiệp, cơ quan hải quan phân luồng vàng, điều này có nghĩa là:",
    "content": "Khi làm thủ tục thông quan xuất nhập khẩu, sau khi tiếp nhận và xử lý hồ sơ của doanh nghiệp, cơ quan hải quan phân luồng vàng, điều này có nghĩa là:",
    "options": [
      "Kiểm tra chi tiết hồ sơ, kiểm tra thực tế hàng hóa",
      "Kiểm tra chi tiết hồ sơ, kiểm tra xác suất hàng hóa thực tế",
      "Miễn kiểm tra chi tiết hồ sơ, nhưng kiểm tra thực tế hàng hóa",
      "Kiểm tra chi tiết hồ sơ, miễn kiểm tra thực tế hàng hóa"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Kiểm tra chi tiết hồ sơ, miễn kiểm tra thực tế hàng hóa",
    "legalGround": "Luật Hải quan 2014 — Hệ thống phân luồng VNACCS/VCIS",
    "explanation": "Phân luồng Vàng nghĩa là kiểm tra chi tiết hồ sơ hải quan và miễn kiểm tra thực tế hàng hóa.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.1",
      "UEL — 50 câu GDTMQT — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-574",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Tổ chức thực hiện hợp đồng Xuất/Nhập khẩu, Thuê tàu, Bảo hiểm & Thủ tục hải quan",
    "type": "multiple_choice",
    "lawReference": "Luật Người lao động Việt Nam đi làm việc ở nước ngoài theo hợp đồng",
    "title": "Câu 532: Người lao động Việt Nam đi làm việc ở nước ngoài phải nộp các khoản tiền và các khoản phí nào?",
    "content": "Người lao động Việt Nam đi làm việc ở nước ngoài phải nộp các khoản tiền và các khoản phí nào?",
    "options": [
      "Ký quỹ, phí dịch vụ, quỹ hỗ trợ việc làm ngoài nước, toàn bộ các khoản chi phí trực tiếp liên quan đến người lao động.",
      "Ký quỹ, phí dịch vụ, quỹ hỗ trợ việc làm ngoài nước.",
      "Ký quỹ, phí dịch vụ tối đa không quá 1 tháng lương cho hợp đồng làm việc 1 năm.",
      "Ký quỹ, bảo hiểm xã hội ở nước nhập khẩu lao động, phí dịch vụ tối đa không quá 1 tháng lương cho hợp đồng làm việc 1 năm."
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Ký quỹ, phí dịch vụ, quỹ hỗ trợ việc làm ngoài nước, toàn bộ các khoản chi phí trực tiếp liên quan đến người lao động.",
    "legalGround": "Luật Người lao động Việt Nam đi làm việc ở nước ngoài theo hợp đồng",
    "explanation": "Người lao động đi làm việc ở nước ngoài phải thực hiện các nghĩa vụ tài chính gồm tiền ký quỹ (nếu có), tiền dịch vụ theo quy định, đóng góp Quỹ hỗ trợ việc làm ngoài nước và các chi phí trực tiếp liên quan đến người lao động (hộ chiếu, visa, khám sức khỏe...).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.1",
      "UEL — 50 câu GDTMQT — Câu 9"
    ]
  },
  {
    "id": "q-gdtmqt-575",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Tổ chức thực hiện hợp đồng Xuất/Nhập khẩu, Thuê tàu, Bảo hiểm & Thủ tục hải quan",
    "type": "multiple_choice",
    "lawReference": "Luật Quản lý Ngoại thương 2017 & Nghị định 69/2018/NĐ-CP",
    "title": "Câu 533: Xin giấy phép xuất khẩu hàng hóa:",
    "content": "Xin giấy phép xuất khẩu hàng hóa:",
    "options": [
      "Tùy theo sự thỏa thuận trong hợp đồng mua bán hàng hóa quốc tế",
      "Không bắt buộc, tùy theo mặt hàng xuất khẩu cụ thể, nếu mặt hàng xuất khẩu bắt buộc xin giấy phép mới xin",
      "Là việc bắt buộc khi thực hiện thủ tục hải quan xuất khẩu",
      "Là việc bắt buộc đối với bất kỳ hàng hóa xuất khẩu nào"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Không bắt buộc, tùy theo mặt hàng xuất khẩu cụ thể, nếu mặt hàng xuất khẩu bắt buộc xin giấy phép mới xin",
    "legalGround": "Luật Quản lý Ngoại thương 2017 & Nghị định 69/2018/NĐ-CP",
    "explanation": "Việc xin giấy phép xuất khẩu không bắt buộc cho mọi mặt hàng mà tùy thuộc vào danh mục hàng hóa cụ thể (chỉ xin giấy phép nếu mặt hàng thuộc diện quản lý theo giấy phép/điều kiện).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.1",
      "UEL — 50 câu GDTMQT — Câu 24"
    ]
  },
  {
    "id": "q-gdtmqt-576",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Tổ chức thực hiện hợp đồng Xuất/Nhập khẩu, Thuê tàu, Bảo hiểm & Thủ tục hải quan",
    "type": "multiple_choice",
    "lawReference": "Luật Bảo vệ và Kiểm dịch Thực vật 2013",
    "title": "Câu 534: Kiểm dịch thực vật đối với hàng hóa xuất khẩu, nhập khẩu:",
    "content": "Kiểm dịch thực vật đối với hàng hóa xuất khẩu, nhập khẩu:",
    "options": [
      "Là việc làm bắt buộc đối với hàng hóa xuất khẩu, nhập khẩu có nguồn gốc từ thực vật và sản phẩm thực vật",
      "Là việc làm bắt buộc",
      "Tùy theo thỏa thuận trong hợp đồng mua bán hàng hóa quốc tế",
      "Là việc làm bắt buộc đối với hàng hóa xuất khẩu, nhập khẩu có tham gia quá trình sản xuất hàng hóa"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Là việc làm bắt buộc đối với hàng hóa xuất khẩu, nhập khẩu có nguồn gốc từ thực vật và sản phẩm thực vật",
    "legalGround": "Luật Bảo vệ và Kiểm dịch Thực vật 2013",
    "explanation": "Kiểm dịch thực vật là thủ tục bắt buộc đối với hàng hóa xuất khẩu, nhập khẩu có nguồn gốc từ thực vật và sản phẩm thực vật thuộc danh mục vật thể thuộc diện kiểm dịch thực vật.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.1",
      "UEL — 50 câu GDTMQT — Câu 35"
    ]
  },
  {
    "id": "q-gdtmqt-577",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Tổ chức thực hiện hợp đồng Xuất/Nhập khẩu, Thuê tàu, Bảo hiểm & Thủ tục hải quan",
    "type": "multiple_choice",
    "lawReference": "Luật Hải quan Việt Nam 2014",
    "title": "Câu 535: Thủ tục hải quan xuất khẩu hoặc nhập khẩu hàng hóa:",
    "content": "Thủ tục hải quan xuất khẩu hoặc nhập khẩu hàng hóa:",
    "options": [
      "Là việc làm bắt buộc đối với bất kỳ lô hàng xuất khẩu hoặc nhập khẩu hàng hóa nào",
      "Tùy theo sự thỏa thuận trong hợp đồng mua bán hàng hóa quốc tế",
      "Không bắt buộc, tùy theo mặt hàng xuất khẩu, nhập khẩu cụ thể",
      "Tùy theo chủ thể của hợp đồng mua bán hàng hóa quốc tế ở quốc gia nào"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Là việc làm bắt buộc đối với bất kỳ lô hàng xuất khẩu hoặc nhập khẩu hàng hóa nào",
    "legalGround": "Luật Hải quan Việt Nam 2014",
    "explanation": "Làm thủ tục hải quan là nghĩa vụ bắt buộc đối với mọi lô hàng xuất khẩu hoặc nhập khẩu khi dịch chuyển qua biên giới hải quan.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.1",
      "UEL — 50 câu GDTMQT — Câu 40"
    ]
  },
  {
    "id": "q-gdtmqt-578",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Quy tắc CPT",
    "title": "Câu 536: (...) có nghĩa là người bán có nghĩa vụ ký hợp đồng vận chuyển để đưa hàng hóa đến đích đã nêu và người bán không cung cấp chứng từ bảo hiểm. Mọi rủi ro được chuyển từ người bán sang người mua sau khi người bán giao hàng cho người vận chuyển đầu tiên tại địa điểm giao hàng.",
    "content": "(...) có nghĩa là người bán có nghĩa vụ ký hợp đồng vận chuyển để đưa hàng hóa đến đích đã nêu và người bán không cung cấp chứng từ bảo hiểm. Mọi rủi ro được chuyển từ người bán sang người mua sau khi người bán giao hàng cho người vận chuyển đầu tiên tại địa điểm giao hàng.",
    "options": [
      "CIP",
      "CPT",
      "DAP",
      "FOB"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "CPT",
    "legalGround": "Incoterms® 2020 — Quy tắc CPT",
    "explanation": "CPT (Carriage Paid To): Người bán ký hợp đồng vận chuyển đưa hàng đến đích, không cung cấp chứng từ bảo hiểm, và chuyển mọi rủi ro khi giao hàng cho người vận chuyển đầu tiên tại địa điểm giao hàng.",
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.2",
      "Đề 1 (VN) — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-579",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "multiple_choice",
    "lawReference": "Bộ luật Hàng hải 2015 — 3 Chức năng của Vận đơn đường biển (Marine B/L)",
    "title": "Câu 537: Vận đơn hàng hải có vai trò: (i) Xác nhận việc người vận chuyển đã nhận hàng; (ii) Bằng chứng của hợp đồng vận chuyển; (iii) Chứng từ sở hữu hàng hóa; (iv) Bằng chứng của hợp đồng giữa người bán và đại lý giao nhận?",
    "content": "Vận đơn hàng hải có vai trò: (i) Xác nhận việc người vận chuyển đã nhận hàng; (ii) Bằng chứng của hợp đồng vận chuyển; (iii) Chứng từ sở hữu hàng hóa; (iv) Bằng chứng của hợp đồng giữa người bán và đại lý giao nhận?",
    "options": [
      "Chỉ ý (i)",
      "Chỉ ý (i) và (ii)",
      "Chỉ các ý (i), (ii), (iii)",
      "Tất cả các ý trên"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Chỉ các ý (i), (ii), (iii)",
    "legalGround": "Bộ luật Hàng hải 2015 — 3 Chức năng của Vận đơn đường biển (Marine B/L)",
    "explanation": "Vận đơn đường biển có 3 chức năng kinh điển: (i) Biên lai xác nhận người vận chuyển đã nhận hàng; (ii) Bằng chứng của hợp đồng vận chuyển; (iii) Chứng từ sở hữu hàng hóa (document of title). Không phải bằng chứng hợp đồng giữa người bán và đại lý giao nhận.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.2",
      "Đề 1 (VN) — Câu 12"
    ]
  },
  {
    "id": "q-gdtmqt-580",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "multiple_choice",
    "lawReference": "UCP 600 Điều 19–25 — Phân biệt Chứng từ vận tải & FCR",
    "title": "Câu 538: Cái nào sau đây không phải là chứng từ vận tải?",
    "content": "Cái nào sau đây không phải là chứng từ vận tải?",
    "options": [
      "Vận đơn đã nhận hàng để xếp (Received for shipment B/L)",
      "Vận đơn theo hợp đồng thuê tàu chuyến (Charter party B/L)",
      "Vận đơn hàng không (Air waybill)",
      "Biên lai nhận hàng của người giao nhận (FCR)"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Biên lai nhận hàng của người giao nhận (FCR)",
    "legalGround": "UCP 600 Điều 19–25 — Phân biệt Chứng từ vận tải & FCR",
    "explanation": "Forwarder's Cargo Receipt (FCR — Biên lai nhận hàng của người giao nhận) chỉ là biên lai xác nhận người giao nhận đã tiếp nhận hàng hóa, KHÔNG phải chứng từ vận tải (transport document) theo UCP 600.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.2",
      "Đề 1 (VN) — Câu 20"
    ]
  },
  {
    "id": "q-gdtmqt-581",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "multiple_choice",
    "lawReference": "UCP 600 Điều 27 — Vận đơn không hoàn hảo (Unclean/Foul B/L)",
    "title": "Câu 539: Điều khoản hoặc ghi chú nào sau đây xuất hiện trên mặt trước của chứng từ vận tải sẽ ngăn cản ngân hàng phát hành chấp nhận chứng từ theo thư tín dụng?",
    "content": "Điều khoản hoặc ghi chú nào sau đây xuất hiện trên mặt trước của chứng từ vận tải sẽ ngăn cản ngân hàng phát hành chấp nhận chứng từ theo thư tín dụng?",
    "options": [
      "Vật liệu dễ cháy hoặc có khả năng gây nổ",
      "Hải sản đông lạnh có thể bị hư hỏng trong hành trình",
      "Các thùng phuy dầu bị rò rỉ",
      "Tất cả các phương án trên"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Các thùng phuy dầu bị rò rỉ",
    "legalGround": "UCP 600 Điều 27 — Vận đơn không hoàn hảo (Unclean/Foul B/L)",
    "explanation": "\"Oil drums are leaking\" (các thùng phuy dầu bị rò rỉ) là ghi chú mô tả tình trạng khuyết tật/hư hỏng thực tế của hàng hóa/bao bì -> làm vận đơn trở thành Unclean B/L và ngân hàng phát hành sẽ từ chối chấp nhận theo L/C. (A và B chỉ mô tả đặc tính tự nhiên của hàng hóa).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.2",
      "Đề 1 (VN) — Câu 24"
    ]
  },
  {
    "id": "q-gdtmqt-584",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "cloze",
    "lawReference": "Công ước Montreal 1999 & UCP 600 Điều 23 — Vận đơn Hàng không (AWB)",
    "title": "Câu 540: Trong các chứng từ vận tải sau đây, chứng từ nào KHÔNG phải là chứng từ sở hữu hàng hóa?",
    "content": "Trong các chứng từ vận tải sau đây, chứng từ nào KHÔNG phải là chứng từ sở hữu hàng hóa?",
    "clozeTemplate": "Trong các chứng từ vận tải chính (giữa Vận đơn đường biển và Vận đơn hàng không), chứng từ KHÔNG phải là chứng từ sở hữu hàng hóa là {{1}}.",
    "clozeBlanks": [
      {
        "id": 1,
        "answer": "Vận đơn hàng không",
        "acceptableAnswers": [
          "Vận đơn hàng không",
          "Vận đơn hàng không (AWB)",
          "AWB",
          "Air waybill",
          "Air Waybill (AWB)",
          "Sea waybill"
        ]
      }
    ],
    "legalGround": "Công ước Montreal 1999 & UCP 600 Điều 23 — Vận đơn Hàng không (AWB)",
    "explanation": "Air Waybill (AWB) KHÔNG phải chứng từ sở hữu hàng hóa và không thể chuyển nhượng (non-negotiable), vì hàng đi đường hàng không đến rất nhanh nên hãng bay giao thẳng cho người nhận hàng (consignee) ghi trên AWB.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_cloze",
    "tags": [
      "Mục 4.2",
      "Đề 1 — UEF Giữa kỳ (EN) — Câu 22"
    ]
  },
  {
    "id": "q-gdtmqt-587",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Trường hợp KHÔNG nên dùng EXW",
    "title": "Câu 541: EXW có thể KHÔNG hữu ích cho loại hình hoạt động quốc tế nào?",
    "content": "EXW có thể KHÔNG hữu ích cho loại hình hoạt động quốc tế nào?",
    "options": [
      "Nhập khẩu/xuất khẩu lần đầu của các công ty có rất ít kinh nghiệm và kiến thức về thương mại quốc tế.",
      "Bán hàng quốc tế giữa các công ty con thuộc cùng một tập đoàn đa quốc gia trong đó có sự minh bạch và tin cậy hoàn toàn về cách thức hoạt động.",
      "Hàng hóa được người bán chất đầy container lên xe tải do người mua gửi, và có một chứng từ vận tải duy nhất cho toàn bộ hành trình.",
      "Bán hàng trong một khu vực kinh tế hội nhập (ví dụ: EU), nơi hàng hóa được tự do lưu thông mà không cần thông quan."
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Hàng hóa được người bán chất đầy container lên xe tải do người mua gửi, và có một chứng từ vận tải duy nhất cho toàn bộ hành trình.",
    "legalGround": "Incoterms® 2020 — Trường hợp KHÔNG nên dùng EXW",
    "explanation": "C. Khi người bán bốc container lên xe tải do người mua gửi đi và có một chứng từ vận tải suốt hành trình thì nên dùng FCA thay vì EXW. (A, B, D đều là các tình huống EXW thường hữu ích).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.2",
      "Đề 2 (VN) — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-588",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "multiple_choice",
    "lawReference": "URC 522 — Nhờ thu Trả tiền trao chứng từ (D/P)",
    "title": "Câu 542: Nhờ thu D/P có nghĩa là:",
    "content": "Nhờ thu D/P có nghĩa là:",
    "options": [
      "Để được nhận bộ chứng từ nhận hàng, buyer phải ký chấp nhận hối phiếu do seller ký phát",
      "Để được nhận bộ chứng từ nhận hàng, người mua phải chấp nhận các điều kiện do ngân hàng phát hành đưa ra",
      "Để được nhận bộ chứng từ nhận hàng, người mua phải trả tiền ngay",
      "Người mua có thể nhận hàng trước, sau đó đến ngân hàng trả tiền"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Để được nhận bộ chứng từ nhận hàng, người mua phải trả tiền ngay",
    "legalGround": "URC 522 — Nhờ thu Trả tiền trao chứng từ (D/P)",
    "explanation": "D/P (Documents against Payment): Để được ngân hàng thu hộ giao bộ chứng từ đi nhận hàng, người mua phải thanh toán tiền ngay (hoặc thanh toán đúng hạn theo D/P kỳ hạn).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.2",
      "Bộ 22 câu tổng hợp GDTMQT — Câu 13"
    ]
  },
  {
    "id": "q-gdtmqt-589",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "multiple_choice",
    "lawReference": "Incoterms® 2020 — Giới hạn của EXW",
    "title": "Câu 543: Điều kiện EXW không nên sử dụng trong trường hợp:",
    "content": "Điều kiện EXW không nên sử dụng trong trường hợp:",
    "options": [
      "Người bán thiếu kinh nghiệm và kỹ năng trong giao thương quốc tế",
      "Mua bán hàng hóa quốc tế giữa các chi nhánh thuộc cùng một tập đoàn đa quốc gia mà các bên đều có kinh nghiệm trong hoạt động XNK",
      "Hàng hóa được người bán bốc lên trên phương tiện vận tải của người mua và chỉ có một chứng từ vận tải trong suốt hành trình đến nơi đến",
      "Mua bán hàng hóa giữa các thành viên EU mà luồng hàng được vận chuyển tự do và không phải làm thủ tục thông quan"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Hàng hóa được người bán bốc lên trên phương tiện vận tải của người mua và chỉ có một chứng từ vận tải trong suốt hành trình đến nơi đến",
    "legalGround": "Incoterms® 2020 — Giới hạn của EXW",
    "explanation": "C. Khi hàng hóa được người bán bốc lên phương tiện vận tải của người mua và dùng chứng từ vận tải suốt hành trình thì không nên dùng EXW mà phải dùng FCA.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.2",
      "Giữa kỳ Thầy Tâm (Đề 4 + 4 ảnh JPG) — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-590",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "multiple_choice",
    "lawReference": "UCP 600 & Luật Các công cụ chuyển nhượng — Hối phiếu trong L/C",
    "title": "Câu 544: Trong phương thức thanh toán bằng L/C:",
    "content": "Trong phương thức thanh toán bằng L/C:",
    "options": [
      "Hối phiếu được ký phát đòi tiền người xuất khẩu",
      "Hối phiếu được ký phát đòi tiền người nhập khẩu",
      "Hối phiếu được ký phát đòi tiền ngân hàng phát hành (NHPH)",
      "Hối phiếu ký phát đòi tiền người nhập khẩu nhưng được NHPH ký chấp nhận trả tiền"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Hối phiếu được ký phát đòi tiền ngân hàng phát hành (NHPH)",
    "legalGround": "UCP 600 & Luật Các công cụ chuyển nhượng — Hối phiếu trong L/C",
    "explanation": "Trong thanh toán bằng L/C, ngân hàng phát hành là bên cam kết thanh toán chính -> Hối phiếu (Bill of Exchange) được người xuất khẩu ký phát đòi tiền Ngân hàng phát hành (Issuing Bank).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.2",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 27"
    ]
  },
  {
    "id": "q-gdtmqt-591",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "multiple_choice",
    "lawReference": "UCP 600 Điều 27 — Phê chú làm mất tính hoàn hảo của Vận đơn",
    "title": "Câu 545: Phê chú nào của thuyền trưởng làm mất đi tính hoàn hảo của vận đơn?",
    "content": "Phê chú nào của thuyền trưởng làm mất đi tính hoàn hảo của vận đơn?",
    "options": [
      "Không biết số lượng hàng trong bao bì",
      "Hàng có dấu hiệu đổ vỡ",
      "Bao bì ẩm ướt",
      "Cả ba cách phê chú trên"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Hàng có dấu hiệu đổ vỡ",
    "legalGround": "UCP 600 Điều 27 — Phê chú làm mất tính hoàn hảo của Vận đơn",
    "explanation": "Các phê chú khẳng định tình trạng hư hỏng/khuyết tật như \"Hàng có dấu hiệu đổ vỡ\" (B) hoặc \"Bao bì ẩm ướt\" (C) đều làm mất tính hoàn hảo của vận đơn (riêng A \"Không biết số lượng trong bao bì\" KHÔNG làm mất tính hoàn hảo theo Điều 26b UCP 600 -> đó là lý do đề gốc có ghi chú lưu ý).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.2",
      "FTU Giữa kỳ Mã 11.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 28"
    ]
  },
  {
    "id": "q-gdtmqt-592",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "multiple_choice",
    "lawReference": "URC 522 — Hối phiếu trong Nhờ thu kèm chứng từ",
    "title": "Câu 546: Trong phương thức thanh toán nhờ thu kèm chứng từ:",
    "content": "Trong phương thức thanh toán nhờ thu kèm chứng từ:",
    "options": [
      "Hối phiếu được ký phát đòi tiền người XK",
      "Hối phiếu được ký phát đòi tiền người NK",
      "Hối phiếu được ký phát đòi tiền ngân hàng thu hộ",
      "Hối phiếu ký phát đòi tiền người NK nhưng được ngân hàng thu hộ ký chấp nhận trả tiền"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Hối phiếu được ký phát đòi tiền người NK",
    "legalGround": "URC 522 — Hối phiếu trong Nhờ thu kèm chứng từ",
    "explanation": "Trong phương thức nhờ thu (Clean hoặc Documentary Collection), ngân hàng chỉ thu hộ chứ không cam kết trả tiền -> Hối phiếu luôn ký phát đòi tiền Người nhập khẩu (Drawee).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.2",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 27"
    ]
  },
  {
    "id": "q-gdtmqt-593",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "multiple_choice",
    "lawReference": "UCP 600 Điều 26(b) & Điều 27 — Phê chú không làm mất tính hoàn hảo B/L",
    "title": "Câu 547: Phê chú nào của thuyền trưởng không làm mất đi tính hoàn hảo của vận đơn?",
    "content": "Phê chú nào của thuyền trưởng không làm mất đi tính hoàn hảo của vận đơn?",
    "options": [
      "Không biết số lượng hàng trong bao bì",
      "Bao bì dùng lại",
      "Hàng dễ vỡ",
      "Cả ba cách phê chú trên"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Cả ba cách phê chú trên",
    "legalGround": "UCP 600 Điều 26(b) & Điều 27 — Phê chú không làm mất tính hoàn hảo B/L",
    "explanation": "Cả ba cách phê chú trên (\"Không biết số lượng trong bao bì\" / Said to contain, \"Bao bì dùng lại\" / Secondhand packing, \"Hàng dễ vỡ\" / Fragile) đều không khẳng định hàng hóa/bao bì bị hư hỏng hay khuyết tật nên KHÔNG làm mất tính hoàn hảo của vận đơn.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.2",
      "FTU Giữa kỳ Mã 11.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 28"
    ]
  },
  {
    "id": "q-gdtmqt-594",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "multiple_choice",
    "lawReference": "Nghiệp vụ Kinh doanh Tái xuất / Chuyển khẩu",
    "title": "Câu 548: Khi tiến hành kinh doanh chuyển khẩu công khai, người tái xuất bắt buộc phải thay thế:",
    "content": "Khi tiến hành kinh doanh chuyển khẩu công khai, người tái xuất bắt buộc phải thay thế:",
    "options": [
      "Hóa đơn thương mại (commercial invoice)",
      "Vận tải đơn",
      "Giấy chứng nhận xuất xứ"
    ],
    "correctOptionIndex": 0,
    "correctOptionText": "Hóa đơn thương mại (commercial invoice)",
    "legalGround": "Nghiệp vụ Kinh doanh Tái xuất / Chuyển khẩu",
    "explanation": "Khi tiến hành chuyển khẩu/tái xuất, thương nhân trung gian bắt buộc phải thay thế Hóa đơn thương mại (Commercial Invoice) của người xuất khẩu ban đầu bằng Hóa đơn thương mại do mình phát hành (thể hiện giá bán mới để thu chênh lệch và bảo mật giá mua gốc).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.2",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-595",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "multiple_choice",
    "lawReference": "Bộ luật Hàng hải 2015 — Chức năng đặc thù của Vận đơn đường biển",
    "title": "Câu 549: Chức năng quan trọng nhất của vận đơn đường biển (B/L):",
    "content": "Chức năng quan trọng nhất của vận đơn đường biển (B/L):",
    "options": [
      "Là biên lai nhận hàng của người chuyên chở",
      "Là bằng chứng của hợp đồng chuyên chở",
      "Là chứng từ sở hữu hàng hóa",
      "Là chứng từ thanh toán"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Là chứng từ sở hữu hàng hóa",
    "legalGround": "Bộ luật Hàng hải 2015 — Chức năng đặc thù của Vận đơn đường biển",
    "explanation": "Chức năng quan trọng nhất và đặc thù nhất của Vận đơn đường biển (B/L) là Chứng từ sở hữu hàng hóa (Document of Title), cho phép mua bán, chuyển nhượng hàng hóa ngay khi hàng đang trên biển bằng cách ký hậu vận đơn.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.2",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 23"
    ]
  },
  {
    "id": "q-gdtmqt-596",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "true_false",
    "lawReference": "UCP 600 — Người bị ký phát (Drawee) trên Hối phiếu L/C",
    "title": "Câu 550: Hối phiếu trong phương thức tín dụng chứng từ ký phát đòi tiền người nhập khẩu.",
    "content": "Hối phiếu trong phương thức tín dụng chứng từ ký phát đòi tiền người nhập khẩu.",
    "correctBool": false,
    "legalGround": "UCP 600 — Người bị ký phát (Drawee) trên Hối phiếu L/C",
    "explanation": "Sai. Trong phương thức tín dụng chứng từ (L/C), hối phiếu được ký phát đòi tiền Ngân hàng phát hành (Issuing Bank) (hoặc ngân hàng được chỉ định/xác nhận), KHÔNG phải đòi tiền người nhập khẩu.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 4.2",
      "FTU Giữa kỳ Mã 2.1 — Phần I. Trắc nghiệm (6 điểm) — Câu 25"
    ]
  },
  {
    "id": "q-gdtmqt-597",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "multiple_choice",
    "lawReference": "So sánh Vận đơn đường biển (B/L) và các chứng từ vận tải khác (AWB, CMR, RWB)",
    "title": "Câu 551: Chức năng khác biệt của vận đơn đường biển (B/L) so với các phương thức vận tải khác:",
    "content": "Chức năng khác biệt của vận đơn đường biển (B/L) so với các phương thức vận tải khác:",
    "options": [
      "Là biên lai nhận hàng của người chuyên chở",
      "Là bằng chứng của hợp đồng chuyên chở",
      "Là chứng từ sở hữu hàng hóa",
      "Tất cả đều đúng"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Là chứng từ sở hữu hàng hóa",
    "legalGround": "So sánh Vận đơn đường biển (B/L) và các chứng từ vận tải khác (AWB, CMR, RWB)",
    "explanation": "Chức năng khác biệt nổi bật nhất của vận đơn đường biển so với AWB, vận đơn đường sắt/đường bộ hay Sea Waybill là chức năng Chứng từ sở hữu hàng hóa (có thể chuyển nhượng bằng ký hậu).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.2",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 23"
    ]
  },
  {
    "id": "q-gdtmqt-598",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "true_false",
    "lawReference": "URC 522 — Hối phiếu trong Nhờ thu kèm chứng từ",
    "title": "Câu 552: Hối phiếu trong phương thức nhờ thu kèm chứng từ ký phát đòi tiền người nhập khẩu.",
    "content": "Hối phiếu trong phương thức nhờ thu kèm chứng từ ký phát đòi tiền người nhập khẩu.",
    "correctBool": true,
    "legalGround": "URC 522 — Hối phiếu trong Nhờ thu kèm chứng từ",
    "explanation": "Đúng. Trong nhờ thu kèm chứng từ (D/P, D/A), người nhập khẩu là người bị ký phát (Drawee) trên hối phiếu.",
    "difficulty": "easy",
    "sourceDataset": "gdtmqt_tf",
    "tags": [
      "Mục 4.2",
      "FTU Giữa kỳ Mã 2.2 — Phần I. Trắc nghiệm (6 điểm) — Câu 25"
    ]
  },
  {
    "id": "q-gdtmqt-599",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "multiple_choice",
    "lawReference": "URC 522 Điều 2 — Phân biệt Chứng từ Tài chính & Chứng từ Thương mại",
    "title": "Câu 553: Chứng từ nào sau đây là chứng từ tài chính (financial document)?",
    "content": "Chứng từ nào sau đây là chứng từ tài chính (financial document)?",
    "options": [
      "Hóa đơn thương mại (Commercial invoice)",
      "Giấy chứng nhận xuất xứ (C/O)",
      "Vận đơn đường biển (Bill of lading)",
      "Không có đáp án nào đúng"
    ],
    "correctOptionIndex": 3,
    "correctOptionText": "Không có đáp án nào đúng",
    "legalGround": "URC 522 Điều 2 — Phân biệt Chứng từ Tài chính & Chứng từ Thương mại",
    "explanation": "Không có đáp án nào đúng. Hóa đơn thương mại, Giấy chứng nhận xuất xứ và Vận đơn đường biển đều là Chứng từ thương mại (Commercial documents). Chứng từ tài chính (Financial documents) gồm Hối phiếu (Bill of Exchange), Kỳ phiếu (Promissory Note) và Séc (Cheque).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.2",
      "FTU Final K60CLC5 — Part I. Multiple Choice (24 Questions) — Câu 11"
    ]
  },
  {
    "id": "q-gdtmqt-600",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "multiple_choice",
    "lawReference": "Luật Các công cụ chuyển nhượng & UCP 600 — Hối phiếu trả ngay",
    "title": "Câu 554: Hối phiếu trả ngay (\"At sight Bill of Exchange\") có nghĩa là gì?",
    "content": "Hối phiếu trả ngay (\"At sight Bill of Exchange\") có nghĩa là gì?",
    "options": [
      "Người bị ký phát không có quyền từ chối thanh toán",
      "Thanh toán ngay khi xuất trình",
      "Người bị ký phát phải ký chấp nhận trả tiền ngay lập tức",
      "Thanh toán sau 3 ngày kể từ ngày chấp nhận"
    ],
    "correctOptionIndex": 1,
    "correctOptionText": "Thanh toán ngay khi xuất trình",
    "legalGround": "Luật Các công cụ chuyển nhượng & UCP 600 — Hối phiếu trả ngay",
    "explanation": "Hối phiếu trả ngay (\"At sight Bill of Exchange\") quy định người bị ký phát phải thanh toán ngay khi hối phiếu được xuất trình.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.2",
      "FTU Final K60CLC5 — Part I. Multiple Choice (24 Questions) — Câu 16"
    ]
  },
  {
    "id": "q-gdtmqt-601",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "multiple_choice",
    "lawReference": "Công ước Montreal 1999 & UCP 600 Điều 23 — Đặc điểm của AWB",
    "title": "Câu 555: Nhận định nào sau đây KHÔNG ĐÚNG về Vận đơn hàng không (Air Waybill — AWB)?",
    "content": "Nhận định nào sau đây KHÔNG ĐÚNG về Vận đơn hàng không (Air Waybill — AWB)?",
    "options": [
      "AWB là biên lai xác nhận hãng hàng không đã nhận hàng.",
      "AWB là bằng chứng của hợp đồng vận chuyển giữa người gửi hàng và người chuyên chở.",
      "AWB là chứng từ có thể chuyển nhượng quyền sở hữu.",
      "Không có nhận định nào sai."
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "AWB là chứng từ có thể chuyển nhượng quyền sở hữu.",
    "legalGround": "Công ước Montreal 1999 & UCP 600 Điều 23 — Đặc điểm của AWB",
    "explanation": "Nhận định C là KHÔNG ĐÚNG: Vận đơn hàng không (Air Waybill — AWB) KHÔNG phải chứng từ sở hữu hàng hóa và KHÔNG có tính chuyển nhượng (Non-negotiable).",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.2",
      "FTU Final K60CLC5 — Part I. Multiple Choice (24 Questions) — Câu 17"
    ]
  },
  {
    "id": "q-gdtmqt-602",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Chứng từ ngoại thương & Vận đơn (B/L, AWB, C/O, Invoice, Packing List, Hối phiếu)",
    "type": "multiple_choice",
    "lawReference": "Nghị định 31/2018/NĐ-CP — Cơ quan cấp C/O tại Việt Nam",
    "title": "Câu 556: Giấy chứng nhận xuất xứ hàng hóa (C/O) được cấp bởi:",
    "content": "Giấy chứng nhận xuất xứ hàng hóa (C/O) được cấp bởi:",
    "options": [
      "Ban quản lý khu chế xuất",
      "Bộ Nông nghiệp và Phát triển nông thôn và Bộ Công Thương",
      "Phòng Thương mại và Công nghiệp Việt Nam (VCCI) và Ban quản lý khu chế xuất (hoặc Bộ Công Thương/đơn vị được ủy quyền)",
      "Phòng Thương mại và Công nghiệp Việt Nam (VCCI)"
    ],
    "correctOptionIndex": 2,
    "correctOptionText": "Phòng Thương mại và Công nghiệp Việt Nam (VCCI) và Ban quản lý khu chế xuất (hoặc Bộ Công Thương/đơn vị được ủy quyền)",
    "legalGround": "Nghị định 31/2018/NĐ-CP — Cơ quan cấp C/O tại Việt Nam",
    "explanation": "Tại Việt Nam, Giấy chứng nhận xuất xứ hàng hóa (C/O) do Bộ Công Thương (các Phòng Quản lý XNK khu vực, Ban quản lý KCN/KCX được ủy quyền cấp C/O ưu đãi như Form D, E, AK, EUR.1...) và Liên đoàn Thương mại & Công nghiệp Việt Nam (VCCI — cấp C/O không ưu đãi Form B và một số form đặc thù) cấp.",
    "difficulty": "medium",
    "sourceDataset": "gdtmqt_mcq",
    "tags": [
      "Mục 4.2",
      "UEL — 50 câu GDTMQT — Câu 50"
    ]
  },
  {
    "id": "q-gdtmqt-603",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 4 & 5)",
    "type": "essay",
    "lawReference": "Điều 308–314 Luật Thương mại Việt Nam 2005 (Slide tr. 4)",
    "title": "Câu 557: Chế tài vi phạm hợp đồng: Khi nào một bên được quyền áp dụng chế tài tạm ngừng, đình chỉ hoặc hủy bỏ hợp đồng ngoại thương?",
    "content": "**Chế tài vi phạm hợp đồng:** Khi nào một bên được quyền áp dụng chế tài tạm ngừng, đình chỉ hoặc hủy bỏ hợp đồng ngoại thương?",
    "legalGround": "Điều 308–314 Luật Thương mại Việt Nam 2005 (Slide tr. 4)",
    "explanation": "Bên áp dụng chế tài phải thông báo ngay cho bên kia biết; nếu không thông báo gây thiệt hại thì phải bồi thường.",
    "modelAnswer": "Các chế tài Tạm ngừng, Đình chỉ và Hủy bỏ hợp đồng theo Luật Thương mại Việt Nam 2005 (Điều 308, 310, 312):\nMột bên được quyền áp dụng các chế tài này (trừ trường hợp miễn trách nhiệm tại Điều 294) khi xảy ra một trong hai căn cứ:\n1. Xảy ra hành vi vi phạm mà các bên đã thỏa thuận là điều kiện để tạm ngừng, đình chỉ hoặc hủy bỏ hợp đồng; HOẶC\n2. Một bên vi phạm CƠ BẢN nghĩa vụ hợp đồng (Fundamental breach — gây thiệt hại cho bên kia đến mức làm cho bên kia không đạt được mục đích của việc giao kết hợp đồng).\n- Lưu ý hậu quả khác nhau: Tạm ngừng (hợp đồng vẫn còn hiệu lực, tạm dừng thực hiện); Đình chỉ (chấm dứt thực hiện từ thời điểm thông báo, phần đã thực hiện vẫn có giá trị); Hủy bỏ (hợp đồng không có hiệu lực từ thời điểm giao kết, các bên hoàn trả cho nhau những gì đã nhận).",
    "evaluationCriteria": {
      "legalBasis": "Điều 308–314 Luật Thương mại Việt Nam 2005 (Slide tr. 4)",
      "reasoning": "Nêu chính xác 2 căn cứ áp dụng và phân biệt hệ quả pháp lý giữa Tạm ngừng, Đình chỉ và Hủy bỏ hợp đồng.",
      "conclusion": "Bên áp dụng chế tài phải thông báo ngay cho bên kia biết; nếu không thông báo gây thiệt hại thì phải bồi thường."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 4.3",
      "Slide bài giảng CH4 — Câu 1"
    ]
  },
  {
    "id": "q-gdtmqt-604",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 4 & 5)",
    "type": "essay",
    "lawReference": "UCP 600 & Quy trình thực hiện HĐ xuất khẩu thanh toán L/C (Slide tr. 7, 10, 48)",
    "title": "Câu 558: Kiểm tra L/C & Chuẩn bị thanh toán (Xuất khẩu / Nhập khẩu):\nTrong trường hợp thanh toán bằng L/C, người xuất khẩu cần kiểm tra những nội dung gì ngay khi nhận L/C?\nBài tập tính thời hạn mở L/C: Một công ty Việt Nam xuất khẩu hàng đi Pháp, ngày giao hàng quy định là 31/12/2020 (biết cần 48 giờ cho ngân hàng mở và chuyển L/C, 24 giờ cho ngân hàng thông báo chuyển L/C cho nhà XK, cộng thời gian kiểm tra và chuẩn bị hàng). Xác định mốc ngày mở L/C phù hợp.\nTrong thanh toán bằng L/C, nếu người xuất khẩu không thể chuẩn bị được bộ chứng từ đúng như quy định của L/C thì nên xử lý như thế nào?",
    "content": "**Kiểm tra L/C & Chuẩn bị thanh toán (Xuất khẩu / Nhập khẩu):**\n* Trong trường hợp thanh toán bằng L/C, người xuất khẩu cần kiểm tra những nội dung gì ngay khi nhận L/C?\n* *Bài tập tính thời hạn mở L/C:* Một công ty Việt Nam xuất khẩu hàng đi Pháp, ngày giao hàng quy định là 31/12/2020 (biết cần 48 giờ cho ngân hàng mở và chuyển L/C, 24 giờ cho ngân hàng thông báo chuyển L/C cho nhà XK, cộng thời gian kiểm tra và chuẩn bị hàng). Xác định mốc ngày mở L/C phù hợp.\n* Trong thanh toán bằng L/C, nếu người xuất khẩu không thể chuẩn bị được bộ chứng từ đúng như quy định của L/C thì nên xử lý như thế nào?",
    "legalGround": "UCP 600 & Quy trình thực hiện HĐ xuất khẩu thanh toán L/C (Slide tr. 7, 10, 48)",
    "explanation": "Kiểm tra L/C kỹ ngay khi nhận và tu chỉnh trước khi giao hàng là nguyên tắc vàng tránh bị từ chối thanh toán.",
    "modelAnswer": "1. Các nội dung người xuất khẩu cần kiểm tra ngay khi nhận L/C:\n- Loại L/C (có đúng không hủy ngang, xác nhận hay không), uy tín ngân hàng phát hành.\n- Tên, địa chỉ chính xác của người thụ hưởng và người yêu cầu mở L/C.\n- Số tiền, đồng tiền thanh toán, dung sai (±%).\n- Tên hàng, số lượng, đơn giá, điều kiện Incoterms.\n- Thời hạn giao hàng muộn nhất (Latest date of shipment), thời hạn hiệu lực L/C (Expiry date), thời hạn xuất trình chứng từ (Presentation period), cảng đi/cảng đến, cho phép giao hàng từng phần/chuyển tải hay không.\n- Danh mục chứng từ yêu cầu (kiểm tra xem có chứng từ nào bất khả thi hoặc do người mua kiểm soát không).\n2. Bài tập tính mốc ngày mở L/C (giao hàng 31/12/2020): Lấy ngày giao hàng 31/12/2020 trừ đi: thời gian chuẩn bị/đóng gói/vận chuyển ra cảng & làm thủ tục XK (thường 7–15 ngày tùy mặt hàng) + 2 ngày kiểm tra & sửa đổi L/C (nếu cần) + 1 ngày (24h) NH thông báo chuyển L/C + 2 ngày (48h) NH phát hành mở và chuyển L/C -> tối thiểu người mua phải mở L/C trước ngày giao hàng khoảng 15–20 ngày (tức khoảng ngày 10–15/12/2020).\n3. Xử lý khi người XK không thể chuẩn bị bộ chứng từ đúng như quy định L/C:\n- Trước khi giao hàng: Liên hệ ngay người mua yêu cầu NH phát hành TU CHỈNH L/C (L/C Amendment) cho phù hợp thực tế.\n- Sau khi đã giao hàng nhưng phát hiện sai sót không sửa được: (a) Đề nghị người mua chấp nhận bất hợp lệ (waiver of discrepancies) để NHPH vẫn thanh toán; (b) Chuyển sang nhờ thu hoặc đòi tiền trực tiếp nếu L/C bị từ chối; (c) Xuất trình kèm thư bảo lãnh (Letter of Indemnity — ít khuyến nghị).",
    "evaluationCriteria": {
      "legalBasis": "UCP 600 & Quy trình thực hiện HĐ xuất khẩu thanh toán L/C (Slide tr. 7, 10, 48)",
      "reasoning": "Trả lời trọn vẹn cả 3 ý: checklist kiểm tra L/C, phương pháp tính ngược mốc mở L/C và phương án xử lý sai sót chứng từ.",
      "conclusion": "Kiểm tra L/C kỹ ngay khi nhận và tu chỉnh trước khi giao hàng là nguyên tắc vàng tránh bị từ chối thanh toán."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 4.3",
      "Slide bài giảng CH4 — Câu 2"
    ]
  },
  {
    "id": "q-gdtmqt-605",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 4 & 5)",
    "type": "essay",
    "lawReference": "Quy trình tổ chức thực hiện HĐ ngoại thương — Chương 4 (Slide tr. 16–17, 19, 63)",
    "title": "Câu 559: Đóng gói, Ký mã hiệu & Giám định hàng hóa:\nNhững nhân tố nào cần quan tâm khi tiến hành đóng gói bao bì hàng xuất khẩu? Mục đích của việc kẻ ký mã hiệu (marking) là gì?\nTại sao phải kiểm tra, giám định hàng hóa xuất/nhập khẩu? Ai yêu cầu và ai thực hiện việc kiểm tra, giám định?",
    "content": "**Đóng gói, Ký mã hiệu & Giám định hàng hóa:**\n* Những nhân tố nào cần quan tâm khi tiến hành đóng gói bao bì hàng xuất khẩu? Mục đích của việc kẻ ký mã hiệu (*marking*) là gì?\n* Tại sao phải kiểm tra, giám định hàng hóa xuất/nhập khẩu? Ai yêu cầu và ai thực hiện việc kiểm tra, giám định?",
    "legalGround": "Quy trình tổ chức thực hiện HĐ ngoại thương — Chương 4 (Slide tr. 16–17, 19, 63)",
    "explanation": "Đóng gói và giám định chuẩn xác giúp giảm thiểu tổn thất vận tải và tạo chứng cứ vững chắc khi tranh chấp.",
    "modelAnswer": "1. Các nhân tố cần quan tâm khi đóng gói bao bì hàng xuất khẩu:\n- Tính chất tự nhiên của hàng hóa (dễ vỡ, hút ẩm, dễ hỏng, hàng nguy hiểm).\n- Phương thức vận tải và tuyến đường (đường biển có độ ẩm/muối cao và va đập mạnh; hàng không cần nhẹ; container cần tối ưu kích thước pallet).\n- Quy định pháp luật & môi trường của nước nhập khẩu (quy định hun trùng gỗ ISPM 15, tái chế bao bì, nhãn mác).\n- Chi phí bao bì và yêu cầu cụ thể trong hợp đồng/L/C.\n2. Mục đích của ký mã hiệu (Marking): Giúp nhận diện lô hàng nhanh chóng, thuận tiện kiểm đếm/phân loại, hướng dẫn cách thức xếp dỡ/bảo quản an toàn (tránh ẩm, dễ vỡ, chiều thẳng đứng) và đáp ứng yêu cầu kiểm tra hải quan.\n3. Kiểm tra, giám định hàng hóa XNK:\n- Tại sao: Xác minh tính phù hợp về số lượng, trọng lượng, chất lượng, bao bì trước khi giao hoặc nhận hàng; làm bằng chứng khách quan để thanh toán L/C, thông quan hoặc giải quyết khiếu nại.\n- Ai yêu cầu: Do quy định hợp đồng/L/C, do yêu cầu bắt buộc của cơ quan nhà nước (kiểm dịch, kiểm tra chất lượng) hoặc do người mua/người bán/bảo hiểm chủ động yêu cầu.\n- Ai thực hiện: Các tổ chức giám định độc lập có uy tín (Vinacontrol, SGS, Bureau Veritas, Intertek) hoặc cơ quan kiểm định chuyên ngành nhà nước.",
    "evaluationCriteria": {
      "legalBasis": "Quy trình tổ chức thực hiện HĐ ngoại thương — Chương 4 (Slide tr. 16–17, 19, 63)",
      "reasoning": "Trình bày logic các yếu tố đóng gói, 4 mục đích của marking và 3 câu hỏi (tại sao/ai yêu cầu/ai thực hiện) về giám định.",
      "conclusion": "Đóng gói và giám định chuẩn xác giúp giảm thiểu tổn thất vận tải và tạo chứng cứ vững chắc khi tranh chấp."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 4.3",
      "Slide bài giảng CH4 — Câu 3"
    ]
  },
  {
    "id": "q-gdtmqt-606",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 4 & 5)",
    "type": "essay",
    "lawReference": "Incoterms® 2020 & Nghiệp vụ Thuê tàu biển (Slide tr. 25, 27–28)",
    "title": "Câu 560: Thuê tàu & Mua bảo hiểm:\nKhi nào người bán phải thuê phương tiện vận tải và khi nào người bán phải mua bảo hiểm? Phân biệt thuê tàu chợ (Liner) và thuê tàu chuyến (Voyage Charter).",
    "content": "**Thuê tàu & Mua bảo hiểm:**\n* Khi nào người bán phải thuê phương tiện vận tải và khi nào người bán phải mua bảo hiểm? Phân biệt thuê tàu chợ (*Liner*) và thuê tàu chuyến (*Voyage Charter*).",
    "legalGround": "Incoterms® 2020 & Nghiệp vụ Thuê tàu biển (Slide tr. 25, 27–28)",
    "explanation": "Chọn sai hình thức thuê tàu sẽ làm đội chi phí logistics và phát sinh rủi ro phạt lưu tàu (Demurrage).",
    "modelAnswer": "1. Khi nào người bán phải thuê PTVT và mua bảo hiểm (Incoterms® 2020):\n- Người bán thuê PTVT: Nhóm C (CFR, CIF, CPT, CIP) và Nhóm D (DAP, DPU, DDP).\n- Người bán bắt buộc mua bảo hiểm cho người mua: CIF (tối thiểu ICC C, 110%) và CIP (tối thiểu ICC A, 110%). (Ở Nhóm D người bán tự chịu rủi ro nên thường tự mua bảo hiểm để tự bảo vệ).\n2. Phân biệt Thuê tàu chợ (Liner) và Thuê tàu chuyến (Voyage Charter):\n- Loại hàng: Tàu chợ chở hàng bách hóa, hàng đóng container số lượng nhỏ/vừa; Tàu chuyến chở hàng rời khối lượng lớn nguyên tàu (gạo, than, quặng, phân bón, thép).\n- Lịch trình & Tuyến đường: Tàu chợ chạy theo tuyến cố định, lịch trình công bố sẵn; Tàu chuyến chạy theo hành trình và cảng do người thuê tàu yêu cầu.\n- Cước phí & Xếp dỡ: Tàu chợ áp biểu cước cố định (Liner Terms — thường bao gồm chi phí xếp dỡ); Tàu chuyến thỏa thuận giá cước linh hoạt theo thị trường và điều kiện xếp dỡ riêng (FIO, FIOS, FIOST), có quy định thưởng/phạt xếp dỡ (Despatch/Demurrage).\n- Chứng từ pháp lý: Tàu chợ dùng Vận đơn đường biển (Liner B/L); Tàu chuyến ký Hợp đồng thuê tàu chuyến (Charter Party — C/P) và phát hành Vận đơn theo hợp đồng thuê tàu (Charter Party B/L).",
    "evaluationCriteria": {
      "legalBasis": "Incoterms® 2020 & Nghiệp vụ Thuê tàu biển (Slide tr. 25, 27–28)",
      "reasoning": "Xác định chuẩn nhóm Incoterms và phân biệt đủ 4 tiêu chí giữa Tàu chợ (Liner) và Tàu chuyến (Voyage Charter).",
      "conclusion": "Chọn sai hình thức thuê tàu sẽ làm đội chi phí logistics và phát sinh rủi ro phạt lưu tàu (Demurrage)."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 4.3",
      "Slide bài giảng CH4 — Câu 4"
    ]
  },
  {
    "id": "q-gdtmqt-607",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 4 & 5)",
    "type": "essay",
    "lawReference": "Luật Hải quan 2014; Thông tư 38/2015/TT-BTC & TT 39/2018/TT-BTC (Slide tr. 35)",
    "title": "Câu 561: Thủ tục hải quan: Khi làm thủ tục hải quan xuất/nhập khẩu, nhân viên cần chuẩn bị và nộp những loại giấy tờ, chứng từ gì?",
    "content": "**Thủ tục hải quan:** Khi làm thủ tục hải quan xuất/nhập khẩu, nhân viên cần chuẩn bị và nộp những loại giấy tờ, chứng từ gì?",
    "legalGround": "Luật Hải quan 2014; Thông tư 38/2015/TT-BTC & TT 39/2018/TT-BTC (Slide tr. 35)",
    "explanation": "Chuẩn bị đồng bộ bộ chứng từ trước khi tàu cập cảng giúp tránh phí lưu container/lưu bãi (DEM/DET).",
    "modelAnswer": "Bộ hồ sơ chứng từ cần chuẩn bị khi làm thủ tục hải quan xuất khẩu / nhập khẩu (theo Thông tư 38/2015/TT-BTC sửa đổi bởi TT 39/2018/TT-BTC):\n1. Tờ khai hải quan điện tử (khai trên hệ thống VNACCS/VCIS).\n2. Hóa đơn thương mại (Commercial Invoice) hoặc chứng từ có giá trị tương đương.\n3. Hợp đồng mua bán hàng hóa quốc tế (Sales Contract — xuất trình khi cơ quan hải quan yêu cầu kiểm tra trị giá/hồ sơ).\n4. Phiếu đóng gói (Packing List).\n5. Chứng từ vận tải (Vận đơn đường biển B/L, Vận đơn hàng không AWB... — bắt buộc với hàng nhập khẩu).\n6. Giấy chứng nhận xuất xứ hàng hóa (C/O — bắt buộc nếu đề nghị hưởng thuế suất ưu đãi đặc biệt theo FTA).\n7. Giấy phép xuất khẩu/nhập khẩu (nếu hàng thuộc diện quản lý theo giấy phép).\n8. Giấy chứng nhận kiểm tra chuyên ngành (kiểm dịch động/thực vật, kiểm tra chất lượng, vệ sinh ATTP, công bố hợp quy — nếu thuộc danh mục bắt buộc).",
    "evaluationCriteria": {
      "legalBasis": "Luật Hải quan 2014; Thông tư 38/2015/TT-BTC & TT 39/2018/TT-BTC (Slide tr. 35)",
      "reasoning": "Liệt kê đầy đủ cả chứng từ cơ bản bắt buộc và các chứng từ chuyên ngành/ưu đãi tùy mặt hàng.",
      "conclusion": "Chuẩn bị đồng bộ bộ chứng từ trước khi tàu cập cảng giúp tránh phí lưu container/lưu bãi (DEM/DET)."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 4.3",
      "Slide bài giảng CH4 — Câu 5"
    ]
  },
  {
    "id": "q-gdtmqt-608",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 4 & 5)",
    "type": "essay",
    "lawReference": "Nghiệp vụ Nhận hàng & Khiếu nại Nhập khẩu — Chương 4 (Slide tr. 60, 64)",
    "title": "Câu 562: Nhận hàng & Khiếu nại nhập khẩu:\nKhi mở hầm hàng hoặc mở container tại cảng đến cần có sự chứng kiến của những bên nào?\nKhi phát hiện tổn thất hàng hóa nhập khẩu nhưng không chắc chắn về đối tượng chịu trách nhiệm khiếu nại, doanh nghiệp nên làm gì?",
    "content": "**Nhận hàng & Khiếu nại nhập khẩu:**\n* Khi mở hầm hàng hoặc mở container tại cảng đến cần có sự chứng kiến của những bên nào?\n* Khi phát hiện tổn thất hàng hóa nhập khẩu nhưng không chắc chắn về đối tượng chịu trách nhiệm khiếu nại, doanh nghiệp nên làm gì?",
    "legalGround": "Nghiệp vụ Nhận hàng & Khiếu nại Nhập khẩu — Chương 4 (Slide tr. 60, 64)",
    "explanation": "Gửi thư dự kháng kịp thời và thu thập biên bản giám định khách quan là điều kiện tiên quyết để đòi bồi thường thành công.",
    "modelAnswer": "1. Các bên cần có mặt chứng kiến khi mở hầm hàng hoặc mở container tại cảng đến (đặc biệt khi nghi ngờ có tổn thất/mất mát): Đơn vị nhập khẩu (chủ hàng), đại diện người bán (nếu có), cơ quan giám định độc lập (như Vinacontrol/SGS), đại diện tàu/đại lý hãng tàu, cơ quan hải quan, đại diện cảng và đại diện công ty bảo hiểm.\n2. Cách xử lý khi phát hiện tổn thất hàng hóa nhập khẩu nhưng chưa chắc chắn bên nào chịu trách nhiệm (người bán, hãng tàu hay công ty bảo hiểm):\n- Giữ nguyên hiện trạng hàng hóa/container và mời giám định độc lập lập Biên bản giám định (Survey Report) xác định nguyên nhân và mức độ tổn thất.\n- Lập ngay các biên bản pháp lý tại cảng (Biên bản kết toán nhận hàng ROROC, Biên bản hàng đổ vỡ hư hỏng COR, Giấy chứng nhận hàng thiếu CSC).\n- Gửi Thư dự kháng (Letter of Reservation) và hồ sơ khiếu nại ĐỒNG THỜI (bảo lưu quyền khiếu nại) cho tất cả các bên có khả năng liên quan (người bán, hãng vận tải và công ty bảo hiểm) trong thời hiệu khiếu nại luật định/hợp đồng để không bị mất quyền đòi bồi thường.",
    "evaluationCriteria": {
      "legalBasis": "Nghiệp vụ Nhận hàng & Khiếu nại Nhập khẩu — Chương 4 (Slide tr. 60, 64)",
      "reasoning": "Liệt kê đủ 7 thành phần chứng kiến mở container và quy trình bảo lưu quyền khiếu nại đồng thời.",
      "conclusion": "Gửi thư dự kháng kịp thời và thu thập biên bản giám định khách quan là điều kiện tiên quyết để đòi bồi thường thành công."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 4.3",
      "Slide bài giảng CH4 — Câu 6"
    ]
  },
  {
    "id": "q-gdtmqt-609",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 4 & 5)",
    "type": "essay",
    "lawReference": "Chương 5 — Hệ thống Chứng từ trong TMQT (Slide tr. 65, 68, 71, 73–75)",
    "title": "Câu 563: Hệ thống chứng từ hàng hóa: Nêu mục đích sử dụng, trường hợp cần dùng và người lập của từng chứng từ sau: (a) Hóa đơn thương mại (Commercial Invoice); (b) Phiếu đóng gói (Packing List); (c) Giấy chứng nhận phẩm chất (C/Q); (d) Giấy chứng nhận số lượng/trọng lượng (C/W); (e) Giấy chứng nhận xuất xứ (C/O — tổ chức cấp và các Form C/O).",
    "content": "**Hệ thống chứng từ hàng hóa:** Nêu mục đích sử dụng, trường hợp cần dùng và người lập của từng chứng từ sau: (a) Hóa đơn thương mại (*Commercial Invoice*); (b) Phiếu đóng gói (*Packing List*); (c) Giấy chứng nhận phẩm chất (*C/Q*); (d) Giấy chứng nhận số lượng/trọng lượng (*C/W*); (e) Giấy chứng nhận xuất xứ (*C/O* — tổ chức cấp và các Form C/O).",
    "legalGround": "Chương 5 — Hệ thống Chứng từ trong TMQT (Slide tr. 65, 68, 71, 73–75)",
    "explanation": "Mọi chứng từ trong bộ chứng từ thanh toán L/C phải thống nhất dữ liệu với nhau theo Điều 14(d) UCP 600.",
    "modelAnswer": "Hệ thống 5 chứng từ hàng hóa trọng yếu trong TMQT:\n(a) Hóa đơn thương mại (Commercial Invoice): Do Người bán (nhà XK) lập; dùng để yêu cầu thanh toán tiền hàng, tính trị giá hải quan, tính thuế XNK và tính số tiền bảo hiểm.\n(b) Phiếu đóng gói (Packing List): Do Người bán/nhà sản xuất lập; kê khai chi tiết số kiện, trọng lượng tịnh/cả bì, thể tích, cách đóng gói; dùng để xếp dỡ, kiểm đếm hàng hóa tại cảng và kiểm tra hải quan.\n(c) Giấy chứng nhận phẩm chất (C/Q — Certificate of Quality): Do Nhà sản xuất/người bán hoặc Tổ chức giám định độc lập cấp; chứng minh hàng hóa đáp ứng tiêu chuẩn chất lượng đã thỏa thuận trong hợp đồng/L/C.\n(d) Giấy chứng nhận số lượng/trọng lượng (C/W — Certificate of Weight/Quantity): Do Người bán hoặc Tổ chức giám định độc lập cấp; xác nhận khối lượng/số lượng thực giao (đặc biệt quan trọng với hàng rời, nông sản tính theo trọng lượng).\n(e) Giấy chứng nhận xuất xứ (C/O — Certificate of Origin): Do cơ quan có thẩm quyền cấp (tại VN là Bộ Công Thương/đơn vị ủy quyền và VCCI); xác định nước xuất xứ hàng hóa để hưởng ưu đãi thuế quan FTA (Form D, E, AK, AJ, VJ, EUR.1, CPTPP, RCEP...) hoặc quản lý hạn ngạch/phòng vệ thương mại (Form B không ưu đãi).",
    "evaluationCriteria": {
      "legalBasis": "Chương 5 — Hệ thống Chứng từ trong TMQT (Slide tr. 65, 68, 71, 73–75)",
      "reasoning": "Nêu chính xác cả 3 yếu tố (người lập, mục đích, trường hợp dùng) cho từng loại chứng từ và phân biệt C/O ưu đãi vs không ưu đãi.",
      "conclusion": "Mọi chứng từ trong bộ chứng từ thanh toán L/C phải thống nhất dữ liệu với nhau theo Điều 14(d) UCP 600."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 4.3",
      "Slide bài giảng CH4 — Câu 7"
    ]
  },
  {
    "id": "q-gdtmqt-610",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 4 & 5)",
    "type": "essay",
    "lawReference": "Điều 27 UCP 600 & ISBP 745 — Clean Transport Document (Slide tr. 81)",
    "title": "Câu 564: Bài tập nhận diện Vận đơn sạch (Clean B/L) hay Vận đơn không sạch (Unclean B/L): Xác định các ghi chú sau trên vận đơn đường biển làm vận đơn trở thành Sạch (Clean) hay Không sạch (Unclean):\n\"Some bags torn\" (Một số bao bị rách)\n\"Case No. 12 missing\" (Thiếu kiện số 12)\n\"Five boxes broken\" (Năm thùng bị vỡ)\n\"Secondhand cases\" (Thùng đã qua sử dụng)\n\"Packing may not be sufficient for the sea journey\" (Bao bì có thể không đủ tiêu chuẩn đi biển)\n\"Packing is not sufficient for the sea journey\" (Bao bì không đủ tiêu chuẩn đi biển)",
    "content": "**Bài tập nhận diện Vận đơn sạch (Clean B/L) hay Vận đơn không sạch (Unclean B/L):** Xác định các ghi chú sau trên vận đơn đường biển làm vận đơn trở thành *Sạch (Clean)* hay *Không sạch (Unclean)*:\n* *\"Some bags torn\" (Một số bao bị rách)*\n* *\"Case No. 12 missing\" (Thiếu kiện số 12)*\n* *\"Five boxes broken\" (Năm thùng bị vỡ)*\n* *\"Secondhand cases\" (Thùng đã qua sử dụng)*\n* *\"Packing may not be sufficient for the sea journey\" (Bao bì có thể không đủ tiêu chuẩn đi biển)*\n* *\"Packing is not sufficient for the sea journey\" (Bao bì không đủ tiêu chuẩn đi biển)*",
    "legalGround": "Điều 27 UCP 600 & ISBP 745 — Clean Transport Document (Slide tr. 81)",
    "explanation": "Chỉ các phê chú khẳng định dứt khoát tình trạng hư hỏng/khuyết tật mới biến B/L thành Unclean B/L.",
    "modelAnswer": "Phân loại Vận đơn sạch (Clean B/L) vs Vận đơn không sạch (Unclean/Foul B/L) theo Điều 27 UCP 600:\n- Nguyên tắc: Vận đơn chỉ trở thành UNCLEAN khi phê chú khẳng định rõ ràng (expressly declares) tình trạng khuyết tật/hư hỏng của hàng hóa hoặc bao bì.\n1. \"Some bags torn\" (Một số bao bị rách) → UNCLEAN B/L (khẳng định bao bì bị hư hỏng).\n2. \"Case No. 12 missing\" (Thiếu kiện số 12) → UNCLEAN B/L (khẳng định thiếu hụt hàng hóa).\n3. \"Five boxes broken\" (Năm thùng bị vỡ) → UNCLEAN B/L (khẳng định bao bì/hàng bị vỡ).\n4. \"Secondhand cases\" (Thùng đã qua sử dụng) → CLEAN B/L (chỉ mô tả loại bao bì, không khẳng định khuyết tật).\n5. \"Packing may not be sufficient for the sea journey\" (Bao bì CÓ THỂ không đủ tiêu chuẩn đi biển) → CLEAN B/L (chỉ là phỏng đoán \"may not\", không khẳng định chắc chắn tình trạng khuyết tật hiện tại).\n6. \"Packing is not sufficient for the sea journey\" (Bao bì KHÔNG đủ tiêu chuẩn đi biển) → UNCLEAN B/L (khẳng định trực tiếp bao bì có khuyết tật không đạt chuẩn).",
    "evaluationCriteria": {
      "legalBasis": "Điều 27 UCP 600 & ISBP 745 — Clean Transport Document (Slide tr. 81)",
      "reasoning": "Phân loại chuẩn xác cả 6 câu, đặc biệt phân biệt sắc thái giữa câu 5 (\"may not\" -> Clean) và câu 6 (\"is not\" -> Unclean).",
      "conclusion": "Chỉ các phê chú khẳng định dứt khoát tình trạng hư hỏng/khuyết tật mới biến B/L thành Unclean B/L."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 4.3",
      "Slide bài giảng CH4 — Câu 8"
    ]
  },
  {
    "id": "q-gdtmqt-611",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Thực Hiện Hợp Đồng Ngoại Thương & Chứng Từ",
    "topic": "Câu hỏi ôn tập & thảo luận từ Slide bài giảng (Chương 4 & 5)",
    "type": "essay",
    "lawReference": "Điều 20, Điều 23 & Điều 28 UCP 600 (Slide tr. 83, 88)",
    "title": "Câu 565: Chứng từ vận tải & Bảo hiểm:\nPhân biệt sự khác nhau cơ bản giữa Vận đơn đường biển (Marine B/L) và Vận đơn hàng không (Air Waybill — AWB).\nPhân biệt sự khác nhau giữa Đơn bảo hiểm (Insurance Policy) và Giấy chứng nhận bảo hiểm (Insurance Certificate).",
    "content": "**Chứng từ vận tải & Bảo hiểm:**\n* Phân biệt sự khác nhau cơ bản giữa Vận đơn đường biển (*Marine B/L*) và Vận đơn hàng không (*Air Waybill — AWB*).\n* Phân biệt sự khác nhau giữa Đơn bảo hiểm (*Insurance Policy*) và Giấy chứng nhận bảo hiểm (*Insurance Certificate*).",
    "legalGround": "Điều 20, Điều 23 & Điều 28 UCP 600 (Slide tr. 83, 88)",
    "explanation": "Nắm chắc quy tắc Điều 28(d) UCP 600 giúp tránh bất hợp lệ khi xuất trình chứng từ bảo hiểm.",
    "modelAnswer": "1. So sánh Vận đơn đường biển (Marine B/L) và Vận đơn hàng không (Air Waybill — AWB):\n- Chức năng sở hữu & chuyển nhượng: Marine B/L LÀ chứng từ sở hữu hàng hóa và có thể chuyển nhượng (negotiable) bằng ký hậu; AWB KHÔNG phải chứng từ sở hữu hàng hóa và KHÔNG chuyển nhượng được (non-negotiable).\n- Nhận hàng tại đích: Marine B/L yêu cầu xuất trình 1 bản gốc B/L (trừ Surrendered B/L / SWB); AWB giao thẳng cho người nhận hàng (Consignee) ghi trên AWB mà không cần xuất trình bản gốc.\n- Số bản gốc: Marine B/L thường phát hành bộ 3 bản gốc (3/3 originals); AWB phát hành 3 bản gốc (bản 1 cho hãng bay, bản 2 đi theo hàng cho người nhận, bản 3 cho người gửi hàng).\n2. So sánh Đơn bảo hiểm (Insurance Policy) và Giấy chứng nhận bảo hiểm (Insurance Certificate):\n- Đơn bảo hiểm (Insurance Policy): Chứng từ đầy đủ nhất của hợp đồng bảo hiểm, in đầy đủ cả mặt trước (thông tin lô hàng) và mặt sau (toàn văn các điều khoản, điều kiện bảo hiểm chi tiết).\n- Giấy chứng nhận bảo hiểm (Insurance Certificate): Thường cấp cho từng lô hàng trong khuôn khổ hợp đồng bảo hiểm bao (Open Cover), nội dung tóm tắt ngắn gọn hơn (không in toàn văn điều kiện ở mặt sau). Theo Điều 28(d) UCP 600, Đơn bảo hiểm được chấp nhận thay cho Giấy chứng nhận bảo hiểm, nhưng ngược lại Giấy chứng nhận bảo hiểm KHÔNG được chấp nhận nếu L/C yêu cầu đích danh Đơn bảo hiểm (Insurance Policy).",
    "evaluationCriteria": {
      "legalBasis": "Điều 20, Điều 23 & Điều 28 UCP 600 (Slide tr. 83, 88)",
      "reasoning": "Phân biệt chính xác tính sở hữu/chuyển nhượng giữa Marine B/L vs AWB, và giá trị pháp lý/quy tắc thay thế giữa Policy vs Certificate theo UCP 600.",
      "conclusion": "Nắm chắc quy tắc Điều 28(d) UCP 600 giúp tránh bất hợp lệ khi xuất trình chứng từ bảo hiểm."
    },
    "difficulty": "hard",
    "sourceDataset": "gdtmqt_slides",
    "tags": [
      "Mục 4.3",
      "Slide bài giảng CH4 — Câu 9"
    ]
  }
];

export const GDTMQT_SUMMARY_TABLE: DurationEntry[] = [
  {
    "id": "gdt-sum-exw",
    "subject": "EXW (Ex Works — Giao tại xưởng)",
    "category": "Incoterms 2020 — Mọi phương thức",
    "duration": "Rủi ro & Chi phí chuyển tại xưởng/kho người bán (chưa bốc lên xe)",
    "renewal": "Người mua làm cả thông quan XK & NK, thuê vận tải chính",
    "legalBasis": "Incoterms® 2020 (ICC Pub. No. 723)",
    "note": "Nghĩa vụ tối thiểu cho người bán; không phù hợp khi người mua không thể trực tiếp làm thủ tục xuất khẩu ở nước người bán (nên dùng FCA)."
  },
  {
    "id": "gdt-sum-fca",
    "subject": "FCA (Free Carrier — Giao cho người chuyên chở)",
    "category": "Incoterms 2020 — Mọi phương thức",
    "duration": "Rủi ro chuyển khi giao cho người chuyên chở đầu tiên (tại xưởng: người bán bốc; tại nơi khác: người mua dỡ)",
    "renewal": "Người bán thông quan XK; Incoterms 2020 cho phép thỏa thuận B/L on-board (A6/B6)",
    "legalBasis": "Incoterms® 2020 — Điều A2/B2, A6/B6",
    "note": "Quy tắc chuẩn thay thế FOB cho hàng đóng container (CY/CFS)."
  },
  {
    "id": "gdt-sum-cpt",
    "subject": "CPT (Carriage Paid To — Cước phí trả tới)",
    "category": "Incoterms 2020 — Mọi phương thức",
    "duration": "Rủi ro chuyển tại nơi đi (giao người chuyên chở đầu tiên); Chi phí cước đến nơi đến quy định",
    "renewal": "Không bắt buộc mua bảo hiểm; điểm chuyển rủi ro khác điểm chuyển chi phí",
    "legalBasis": "Incoterms® 2020 — Nhóm C",
    "note": "Quy tắc đa phương thức tương đương CFR; dùng tốt cho hàng container/đường hàng không."
  },
  {
    "id": "gdt-sum-cip",
    "subject": "CIP (Carriage and Insurance Paid To)",
    "category": "Incoterms 2020 — Mọi phương thức",
    "duration": "Rủi ro chuyển tại nơi đi; Người bán trả cước + mua bảo hiểm tối thiểu Điều kiện A (ICC A — All Risks, 110%)",
    "renewal": "Thay đổi trọng yếu của Incoterms 2020: nâng mức BH từ loại C lên loại A",
    "legalBasis": "Incoterms® 2020 — Điều A5/B5",
    "note": "Quy tắc đa phương thức tương đương CIF nhưng yêu cầu mức bảo hiểm cao nhất (ICC A)."
  },
  {
    "id": "gdt-sum-dap",
    "subject": "DAP (Delivered at Place — Giao tại nơi đến)",
    "category": "Incoterms 2020 — Mọi phương thức",
    "duration": "Rủi ro & Chi phí chuyển khi hàng sẵn sàng để dỡ tại nơi đến quy định",
    "renewal": "Người bán chưa dỡ hàng; Người mua dỡ hàng và làm thông quan nhập khẩu",
    "legalBasis": "Incoterms® 2020 — Nhóm D",
    "note": "Người bán chịu mọi rủi ro suốt hành trình vận tải chính tới điểm đích đã định."
  },
  {
    "id": "gdt-sum-dpu",
    "subject": "DPU (Delivered at Place Unloaded — Giao tại nơi đến đã dỡ)",
    "category": "Incoterms 2020 — Mọi phương thức",
    "duration": "Rủi ro & Chi phí chuyển sau khi hàng đã được DỠ XUỐNG tại nơi đến quy định",
    "renewal": "Thay thế DAT (2010); là quy tắc DUY NHẤT buộc người bán phải dỡ hàng tại đích",
    "legalBasis": "Incoterms® 2020 — Nhóm D (thay DAT)",
    "note": "Người mua vẫn làm thủ tục và nộp thuế nhập khẩu; địa điểm giao có thể là bất kỳ nơi nào (không giới hạn Terminal)."
  },
  {
    "id": "gdt-sum-ddp",
    "subject": "DDP (Delivered Duty Paid — Giao đã nộp thuế)",
    "category": "Incoterms 2020 — Mọi phương thức",
    "duration": "Rủi ro & Chi phí chuyển khi hàng sẵn sàng dỡ tại nơi đến đã thông quan NK & nộp thuế NK",
    "renewal": "Nghĩa vụ tối đa của người bán (kể cả thuế NK/VAT trừ khi thỏa thuận loại trừ)",
    "legalBasis": "Incoterms® 2020 — Nhóm D",
    "note": "Người bán vẫn không bắt buộc dỡ hàng khỏi phương tiện chở đến tại điểm đích."
  },
  {
    "id": "gdt-sum-fas-fob",
    "subject": "FAS & FOB (Đường biển & thủy nội địa)",
    "category": "Incoterms 2020 — Đường biển",
    "duration": "FAS: Dọc mạn tàu tại cảng bốc; FOB: Đã xếp an toàn lên boong tàu (on board) tại cảng bốc",
    "renewal": "Người bán thông quan XK; Người mua thuê tàu chính và mua bảo hiểm",
    "legalBasis": "Incoterms® 2020 — Nhóm F (Đường biển)",
    "note": "Chỉ dùng cho hàng rời/hàng không đóng container (gạo, than, thép, dầu); hàng container nên chuyển sang FCA."
  },
  {
    "id": "gdt-sum-cfr-cif",
    "subject": "CFR & CIF (Đường biển & thủy nội địa)",
    "category": "Incoterms 2020 — Đường biển",
    "duration": "Rủi ro chuyển khi hàng đã lên tàu tại cảng bốc; Chi phí cước đến cảng đến (CIF thêm BH tối thiểu ICC C — 110%)",
    "renewal": "Công thức tính: CIF = (FOB + F) / (1 - 1,1 × R) với R là tỷ suất phí bảo hiểm",
    "legalBasis": "Incoterms® 2020 — Nhóm C (Đường biển)",
    "note": "Hai điểm phân chia tách biệt: cảng ghi sau CFR/CIF là cảng đến (Port of Destination) để tính cước, KHÔNG phải điểm chuyển rủi ro."
  },
  {
    "id": "gdt-sum-cisg",
    "subject": "Giao kết Hợp đồng: Chào hàng, Hoàn giá & Chấp nhận",
    "category": "Hợp đồng & CISG 1980",
    "duration": "Rút lại (Withdrawal): đến trước/cùng lúc chào hàng; Hủy bỏ (Revocation): đến trước khi gửi chấp nhận",
    "renewal": "Hoàn giá (Counter-offer) = từ chối chào hàng gốc + tạo chào hàng mới (thay đổi giá, thanh toán, chất lượng, số lượng, giao hàng, tranh chấp)",
    "legalBasis": "CISG 1980 — Điều 14, 15, 16, 18, 19",
    "note": "Im lặng tự nó KHÔNG cấu thành chấp nhận chào hàng (Đ.18.1 CISG). Việt Nam là thành viên CISG từ 01/01/2017."
  },
  {
    "id": "gdt-sum-payment",
    "subject": "Phương thức Thanh toán: T/T, Nhờ thu (D/P, D/A) & Tín dụng chứng từ (L/C)",
    "category": "Thanh toán & Chứng từ",
    "duration": "T/T: Trả tiền trực tiếp; D/P: Trả tiền đổi chứng từ; D/A: Chấp nhận hối phiếu đổi chứng từ; L/C: Cam kết trả tiền có điều kiện của Ngân hàng",
    "renewal": "Nguyên tắc độc lập của L/C (Đ.4–5 UCP 600): Ngân hàng chỉ giao dịch trên chứng từ, tối đa 5 ngày làm việc để kiểm tra",
    "legalBasis": "UCP 600 (ICC), URC 522 (ICC), ISBP 745",
    "note": "Mức độ an toàn cho người xuất khẩu tăng dần: Ghi sổ (Open Account) < D/A < D/P < T/T trả trước / L/C không hủy ngang có xác nhận."
  },
  {
    "id": "gdt-sum-bl",
    "subject": "Vận đơn Đường biển (Bill of Lading — B/L) & Chứng từ XNK",
    "category": "Thanh toán & Chứng từ",
    "duration": "3 chức năng cốt lõi: Biên lai nhận hàng, Bằng chứng HĐ vận chuyển, Chứng từ sở hữu hàng hóa (chuyển nhượng được nếu là B/L theo lệnh)",
    "renewal": "Clean B/L (Hoàn hảo): không có phê chú xấu rõ ràng về tình trạng hàng/bao bì; xuất trình tối đa 21 ngày sau ngày giao hàng (Đ.14c UCP 600)",
    "legalBasis": "UCP 600 — Điều 20, 27 & Bộ luật Hàng hải 2015",
    "note": "Sea Waybill, Air Waybill (AWB) và Surrendered B/L KHÔNG phải chứng từ sở hữu hàng hóa nên không chuyển nhượng bằng ký hậu."
  }
];

export const GDTMQT_CASES: DisputeCase[] = [
  {
    "id": "gdt-case-01",
    "title": "Bẫy \"Xuất FOB, Nhập CIF\" & Chuyển dịch sang FCA cho hàng Container",
    "parties": "Doanh nghiệp xuất khẩu nông sản/dệt may Việt Nam vs. Đối tác nhập khẩu EU/Hoa Kỳ",
    "category": "Incoterms 2020 & Vận tải Container",
    "summary": "Nhiều doanh nghiệp Việt Nam giao hàng đóng trong container nguyên (FCL) tại bãi CY Cát Lái/Hải Phòng nhưng vẫn ký hợp đồng theo điều kiện FOB Incoterms 2020 thay vì FCA. Khi container bị rơi vỡ lúc cẩu trong bãi CY trước khi lên tàu, tranh chấp rủi ro phát sinh dữ dội.",
    "conflictPoint": "Theo FOB, rủi ro chỉ chuyển sang người mua khi hàng đã xếp an toàn lên boong tàu (on board), dù thực tế người bán đã mất quyền kiểm soát container kể từ lúc giao cho hãng tàu tại bãi CY vài ngày trước đó.",
    "resolution": "ICC khuyến nghị dứt khoát dùng FCA (hoặc CPT/CIP) cho hàng container. Incoterms® 2020 bổ sung cơ chế A6/B6 cho phép hai bên thỏa thuận người mua chỉ thị hãng tàu cấp Vận đơn đã xếp hàng lên tàu (On-board B/L) cho người bán theo FCA để đáp ứng yêu cầu thanh toán L/C.",
    "legalLesson": "Tuyệt đối phân biệt nhóm 4 quy tắc đường biển thuần túy (FAS, FOB, CFR, CIF) với 7 quy tắc mọi phương thức (EXW, FCA, CPT, CIP, DAP, DPU, DDP) khi chọn điều kiện giao hàng cho hàng container.",
    "keyArticles": "Incoterms® 2020 — Hướng dẫn áp dụng FCA (A2/B2, A6/B6) & FOB"
  },
  {
    "id": "gdt-case-02",
    "title": "Sự khác biệt chí tử giữa mức Bảo hiểm CIF (ICC C) và CIP (ICC A) trong Incoterms 2020",
    "parties": "Công ty xuất khẩu máy móc chính xác (Đức) vs. Công ty nhập khẩu thiết bị công nghiệp (Việt Nam)",
    "category": "Bảo hiểm Hàng hải & Incoterms 2020",
    "summary": "Lô linh kiện điện tử giá trị cao vận chuyển đường biển theo điều kiện CIF Hải Phòng Incoterms 2020 bị thấm nước mưa và mất cắp một phần trong quá trình vận chuyển. Người mua yêu cầu công ty bảo hiểm bồi thường nhưng bị từ chối.",
    "conflictPoint": "Theo CIF Incoterms 2020, nghĩa vụ bảo hiểm tối thiểu của người bán chỉ dừng ở Điều kiện C (Institute Cargo Clauses C — phạm vi bảo hiểm hẹp nhất, không bao gồm tổn thất do nước mưa hay trộm cắp), khác với CIP Incoterms 2020 đã nâng chuẩn tối thiểu lên Điều kiện A (All Risks).",
    "resolution": "Người bán không vi phạm hợp đồng vì đã mua đúng mức tối thiểu ICC C (110% trị giá CIF) theo mặc định của CIF. Người mua phải tự gánh tổn thất do không quy định nâng mức bảo hiểm lên ICC A ngay trong hợp đồng.",
    "legalLesson": "Với hàng chế tạo, máy móc, hàng giá trị cao mua theo CIF, nhà nhập khẩu phải ghi rõ yêu cầu \"Insurance: ICC (A) 110% CIF value\" trong hợp đồng hoặc chuyển sang điều kiện CIP Incoterms 2020.",
    "keyArticles": "Incoterms® 2020 — Điều A5/B5 (CIF vs CIP), Institute Cargo Clauses (A/B/C)"
  },
  {
    "id": "gdt-case-03",
    "title": "Tranh chấp Hoàn giá (Counter-Offer) & Hiệu lực Chấp nhận Chào hàng theo CISG 1980",
    "parties": "Nhà xuất khẩu cà phê Việt Nam vs. Công ty rang xay nhập khẩu Đức",
    "category": "Giao kết Hợp đồng & CISG 1980",
    "summary": "Người bán gửi chào hàng cố định bán 200 MT cà phê Robusta giá 2.400 USD/MT FOB TP.HCM, thanh toán L/C trả ngay, hiệu lực 7 ngày. Ngày thứ 3, người mua phúc đáp: \"Đồng ý mua 200 MT giá 2.400 USD/MT, nhưng đề nghị thanh toán bằng D/P trả ngay\". Khi người bán từ chối bán vì giá thị trường tăng, người mua quay lại chấp nhận điều kiện L/C ban đầu vào ngày thứ 5 và khởi kiện đòi giao hàng.",
    "conflictPoint": "Thay đổi điều khoản thanh toán từ L/C sang D/P là sửa đổi cơ bản (material alteration) theo Điều 19(3) CISG 1980, do đó phúc đáp ngày thứ 3 là một Hoàn giá (Counter-offer), làm chấm dứt hiệu lực chào hàng gốc ngay lập tức.",
    "resolution": "Hội đồng Trọng tài xác định chào hàng gốc đã bị từ chối và chấm dứt từ ngày thứ 3; lời \"chấp nhận\" vào ngày thứ 5 của người mua không thể làm sống lại chào hàng cũ mà chỉ là một đề nghị giao kết mới, người bán không có nghĩa vụ giao hàng.",
    "legalLesson": "Bất kỳ sửa đổi nào về giá, thanh toán, phẩm chất, số lượng, địa điểm/thời gian giao hàng, phạm vi trách nhiệm hoặc giải quyết tranh chấp đều cấu thành Hoàn giá và hủy bỏ chào hàng ban đầu.",
    "keyArticles": "Công ước Viên CISG 1980 — Điều 15, Điều 16, Điều 18 & Điều 19"
  },
  {
    "id": "gdt-case-04",
    "title": "Vận đơn Không hoàn hảo (Unclean B/L) & Ngân hàng Từ chối Thanh toán L/C theo UCP 600",
    "parties": "Công ty xuất khẩu nông sản Việt Nam vs. Ngân hàng phát hành L/C (Hàn Quốc)",
    "category": "Thanh toán L/C & Chứng từ Vận tải",
    "summary": "Khi xếp 500 bao hạt tiêu lên tàu, thuyền trưởng ghi chú trên Vận đơn đường biển: \"15 bags torn and stained, contents leaking\". Người xuất khẩu vẫn nộp bộ chứng từ lên ngân hàng đòi tiền theo L/C trả ngay nhưng bị ngân hàng phát hành gửi thông báo từ chối (Refusal Notice).",
    "conflictPoint": "Theo Điều 27 UCP 600, ngân hàng chỉ chấp nhận Vận đơn hoàn hảo (Clean transport document) — tức không chứa điều khoản hay ghi chú tuyên bố rõ ràng tình trạng khuyết tật của hàng hóa hoặc bao bì. Ghi chú bao bì bị rách, rỉ hàng làm vận đơn trở thành Unclean/Foul B/L.",
    "resolution": "Ngân hàng từ chối thanh toán là hoàn toàn đúng theo UCP 600 (tính độc lập và nguyên tắc tuân thủ chặt chẽ). Người bán buộc phải thương lượng giảm giá trực tiếp với người mua để người mua chấp nhận bất hợp lệ (waiver of discrepancies) hoặc thay thế hàng trước khi giao.",
    "legalLesson": "Khi đóng gói và giao hàng, doanh nghiệp xuất khẩu phải kiểm soát bao bì tuyệt đối chắc chắn và phân biệt rõ các ghi chú KHÔNG làm mất tính hoàn hảo (như \"Second-hand bags\", \"Shipper's load and count\") với các phê chú xấu rõ ràng về khuyết tật hàng hóa.",
    "keyArticles": "UCP 600 — Điều 14, Điều 16, Điều 20 & Điều 27; ISBP 745"
  },
  {
    "id": "gdt-case-05",
    "title": "Tổn thất Hàng nhập khẩu tại Cảng đến: Thủ tục Lập COR, ROROC & Bảo lưu Quyền Khiếu nại",
    "parties": "Công ty nhập khẩu phân bón (Việt Nam) vs. Hãng tàu biển & Công ty Bảo hiểm",
    "category": "Thực hiện Hợp đồng Nhập khẩu & Khiếu nại",
    "summary": "Tàu cập cảng Hải Phòng dỡ lô 5.000 tấn phân bón đóng bao mua theo CIF. Khi nhận hàng, người nhập khẩu phát hiện 300 bao bị ướt vón cục và thiếu 120 bao so với Vận đơn, nhưng không lập biên bản với cảng và hãng tàu trước khi đưa hàng ra khỏi khu vực cảng.",
    "conflictPoint": "Thiếu Biên bản hàng đổ vỡ hư hỏng (COR — Cargo Outturn Report) đối với tổn thất rõ rệt và Biên bản kết toán nhận hàng với tàu (ROROC — Report on Receipt of Cargo) khiến người nhập khẩu mất chứng cứ pháp lý ban đầu chứng minh tổn thất xảy ra khi hàng còn trong trách nhiệm người chuyên chở.",
    "resolution": "Công ty bảo hiểm từ chối bồi thường phần tổn thất mà người mua làm mất quyền thế quyền (subrogation) đòi hãng tàu; hãng tàu viện dẫn quy định suy đoán giao hàng nguyên vẹn do người nhận không thông báo tổn thất kịp thời tại thời điểm giao nhận.",
    "legalLesson": "Trong quy trình nhận hàng nhập khẩu tại cảng, luôn kiểm đếm chặt chẽ và lập ngay ROROC (thiếu hụt), COR (hư hỏng rõ rệt), CSC (giấy chứng nhận hàng thiếu), Thư dự kháng (Letter of Reservation — trong 3 ngày với tổn thất không rõ rệt) và Biên bản giám định tổn thất.",
    "keyArticles": "Bộ luật Hàng hải Việt Nam 2015 (Đ.174), Quy tắc Hague-Visby (Đ.III.6), Giáo trình GDTMQT Ch.4"
  }
];

export const GDTMQT_FLASHCARDS: Flashcard[] = [
  {
    "id": "gdt-fc-01",
    "chapterId": "ch1",
    "term": "Chào hàng cố định (Firm Offer) vs Chào hàng tự do (Free Offer)",
    "definition": "Chào hàng cố định gửi tới một hoặc một số người xác định, nêu rõ thời hạn hiệu lực và ràng buộc người chào hàng trong thời hạn đó. Chào hàng tự do không ràng buộc trách nhiệm, có thể gửi cho nhiều người cùng lúc và chỉ thành hợp đồng khi người chào hàng xác nhận lại.",
    "legalBasis": "Điều 14 & Điều 16 CISG 1980",
    "practicalExample": "Thư chào giá ghi \"This offer is firm for your acceptance until 17:00 on May 20\" là chào hàng cố định; thư ghi \"Subject to our final confirmation / Without engagement\" là chào hàng tự do."
  },
  {
    "id": "gdt-fc-02",
    "chapterId": "ch1",
    "term": "Hoàn giá (Counter-Offer)",
    "definition": "Phúc đáp nhằm chấp nhận chào hàng nhưng có chứa đựng các điểm bổ sung, hạn chế hoặc sửa đổi cơ bản (về giá, thanh toán, phẩm chất, số lượng, giao hàng, trách nhiệm, tranh chấp). Hoàn giá cấu thành sự từ chối chào hàng gốc và tạo ra một chào hàng mới.",
    "legalBasis": "Điều 19 Công ước Viên CISG 1980",
    "practicalExample": "Bên bán chào giá 500 USD/MT thanh toán L/C; bên mua trả lời đồng ý mua với giá 485 USD/MT -> Chào hàng 500 USD tự động chấm dứt hiệu lực."
  },
  {
    "id": "gdt-fc-03",
    "chapterId": "ch1",
    "term": "Môi giới (Broker) vs Đại lý (Agent)",
    "definition": "Môi giới chỉ kết nối người mua và người bán, không đại diện cho bên nào, không đứng tên ký hợp đồng và nhận hoa hồng môi giới (brokerage). Đại lý đại diện cho bên ủy thác theo hợp đồng đại lý lâu dài, hành động theo chỉ thị của bên giao đại lý và hưởng thù lao/hoa hồng.",
    "legalBasis": "Mục 2 & Mục 3 Chương V Luật Thương mại 2005",
    "practicalExample": "Shipbroker kết nối chủ hàng xuất khẩu gạo với chủ tàu biển theo từng chuyến; trong khi đại lý độc quyền phân phối ô tô đại diện hãng trên lãnh thổ Việt Nam."
  },
  {
    "id": "gdt-fc-04",
    "chapterId": "ch1",
    "term": "Mua bán đối lưu (Countertrade): Barter, Counter-purchase, Buyback, Offset",
    "definition": "Phương thức kết hợp chặt chẽ xuất khẩu với nhập khẩu, người bán đồng thời là người mua. Gồm Hàng đổi hàng (Barter), Mua đối lưu (Counter-purchase), Mua lại sản phẩm (Buyback — bán thiết bị trả bằng thành phẩm), Bù trừ (Offset), Giao dịch chuyển nợ (Switch).",
    "legalBasis": "Giáo trình GDTMQT (FTU) — Chương 1",
    "practicalExample": "Doanh nghiệp Nhật cung cấp dây chuyền dệt may cho nhà máy Việt Nam và nhận thanh toán bằng chính sản phẩm quần áo sản xuất từ dây chuyền đó (Buyback)."
  },
  {
    "id": "gdt-fc-05",
    "chapterId": "ch1",
    "term": "Gia công quốc tế (International Processing)",
    "definition": "Bên đặt gia công ở nước ngoài cung cấp nguyên phụ liệu (hoặc bán đứt nguyên liệu) và mẫu mã; bên nhận gia công tổ chức sản xuất thành phẩm và nhận phí gia công (CM / CMT / FOB). Thường dùng L/C dự phòng (Standby L/C) hoặc thanh toán trực tiếp phí gia công.",
    "legalBasis": "Điều 178–184 Luật Thương mại 2005 & Nghị định 69/2018/NĐ-CP",
    "practicalExample": "Các hãng thời trang EU/Mỹ đặt xưởng may Việt Nam gia công theo hình thức CMT (Cut - Make - Trim), nhập nguyên liệu miễn thuế và xuất trả 100% thành phẩm."
  },
  {
    "id": "gdt-fc-06",
    "chapterId": "ch1",
    "term": "Tạm nhập tái xuất (Re-exportation) vs Chuyển khẩu (Transshipment/Switch)",
    "definition": "Tạm nhập tái xuất là mua hàng nước ngoài làm thủ tục nhập vào lãnh thổ Việt Nam rồi làm thủ tục xuất ra nước thứ ba (có thể lưu kho tối đa 60 ngày, gia hạn không quá 2 lần × 30 ngày = tối đa 120 ngày). Chuyển khẩu không làm thủ tục nhập/xuất khẩu vào nội địa Việt Nam.",
    "legalBasis": "Điều 29 & Điều 30 Luật Thương mại 2005; NĐ 69/2018/NĐ-CP",
    "practicalExample": "Thương nhân Việt Nam mua hàng điện tử từ Singapore mở tờ khai tạm nhập về Hải Phòng rồi tái xuất sang thị trường nước láng giềng (dùng Back-to-back L/C)."
  },
  {
    "id": "gdt-fc-07",
    "chapterId": "ch2",
    "term": "Phạm vi điều chỉnh của Incoterms® 2020",
    "definition": "Incoterms quy định 3 nội dung chính giữa người bán và người mua: (1) Nghĩa vụ giao nhận, vận tải, bảo hiểm, thông quan; (2) Thời điểm và địa điểm chuyển giao rủi ro; (3) Phân chia chi phí. Incoterms KHÔNG điều chỉnh quyền sở hữu hàng hóa, giá cả/thanh toán, vi phạm hợp đồng hay bất khả kháng.",
    "legalBasis": "Incoterms® 2020 — Phần Giới thiệu (ICC Pub. No. 723)",
    "practicalExample": "Dù ký hợp đồng theo CIF Incoterms 2020, các bên vẫn bắt buộc phải quy định riêng điều khoản thanh toán, quyền sở hữu và luật áp dụng trong hợp đồng."
  },
  {
    "id": "gdt-fc-08",
    "chapterId": "ch2",
    "term": "7 điểm thay đổi chính của Incoterms® 2020 so với 2010",
    "definition": "(1) Đổi DAT thành DPU; (2) Nâng mức bảo hiểm tối thiểu của CIP lên ICC A (CIF giữ nguyên ICC C); (3) Cho phép B/L on-board trong FCA (A6/B6); (4) Cho phép tự vận tải bằng phương tiện riêng trong FCA, DAP, DPU, DDP; (5) Bổ sung rõ nghĩa vụ an ninh vận tải; (6) Sắp xếp lại thứ tự mục A1–A10 / B1–B10; (7) Bổ sung Explanatory Notes.",
    "legalBasis": "Incoterms® 2020 (ICC Publication No. 723)",
    "practicalExample": "Hàng xuất bằng container theo FCA có thanh toán L/C nay có thể thỏa thuận hãng tàu phát hành On-board B/L cho người bán xuất trình ngân hàng."
  },
  {
    "id": "gdt-fc-09",
    "chapterId": "ch2",
    "term": "Công thức quy đổi giá FOB — CFR — CIF",
    "definition": "CFR = FOB + F (cước biển). Với mức bảo hiểm thông thường bằng 110% trị giá CIF và tỷ suất phí bảo hiểm R: CIF = (FOB + F) / (1 - 1,1 × R) = CFR / (1 - 1,1 × R). Phí bảo hiểm I = CIF × 1,1 × R = CIF - CFR.",
    "legalBasis": "Nghiệp vụ tính giá Xuất nhập khẩu — GDTMQT Ch.2",
    "practicalExample": "FOB = 1.000 USD, F = 100 USD, R = 0,5% (0,005) => CIF = 1.100 / (1 - 0,0055) ≈ 1.106,08 USD."
  },
  {
    "id": "gdt-fc-10",
    "chapterId": "ch2",
    "term": "Phân biệt Nhóm C (CFR, CIF, CPT, CIP) và Nhóm D (DAP, DPU, DDP)",
    "definition": "Nhóm C là các điều kiện GIAO HÀNG TẠI NƠI ĐI (Shipment contracts): người bán trả cước đến nơi đến nhưng rủi ro chuyển ngay tại nơi/cảng đi. Nhóm D là các điều kiện GIAO HÀNG TẠI NƠI ĐẾN (Arrival contracts): người bán chịu cả chi phí lẫn rủi ro tới tận địa điểm đích.",
    "legalBasis": "Incoterms® 2020 — Nhóm C vs Nhóm D",
    "practicalExample": "Tàu gặp bão chìm giữa đại dương: nếu bán CIF thì người mua chịu rủi ro (và đòi bảo hiểm); nếu bán DAP thì người bán phải chịu rủi ro."
  },
  {
    "id": "gdt-fc-11",
    "chapterId": "ch3",
    "term": "Dung sai số lượng (Tolerance) & Trọng lượng thương mại (Commercial Weight)",
    "definition": "Dung sai (ví dụ: ±5% at Seller's/Buyer's option) cho phép giao thừa hoặc thiếu trong biên độ thỏa thuận đối với hàng rời. Trọng lượng thương mại dùng cho hàng hút ẩm (len, bông, cà phê): G_TM = G_TT × (100 + W_TC) / (100 + W_TT).",
    "legalBasis": "Giáo trình GDTMQT Ch.3 & Điều 30 UCP 600",
    "practicalExample": "Lô hàng 100 tấn bông có độ ẩm thực tế 12%, độ ẩm tiêu chuẩn 8% => G_TM = 100 × (108 / 112) ≈ 96,43 tấn."
  },
  {
    "id": "gdt-fc-12",
    "chapterId": "ch3",
    "term": "Giá di động / Giá trượt (Sliding Scale Price)",
    "definition": "Giá được xác định lúc ký kết nhưng có thể điều chỉnh lại vào thời điểm giao hàng theo công thức biến động của chi phí nguyên vật liệu và nhân công: P1 = P0 × (a + b × M1/M0 + c × S1/S0), với a + b + c = 100%.",
    "legalBasis": "Giáo trình GDTMQT Ch.3 — Điều khoản Giá cả",
    "practicalExample": "Thường áp dụng trong hợp đồng đóng tàu biển, chế tạo thiết bị toàn bộ có thời gian sản xuất kéo dài nhiều năm."
  },
  {
    "id": "gdt-fc-13",
    "chapterId": "ch3",
    "term": "Điều khoản Bất khả kháng (Force Majeure)",
    "definition": "Sự kiện xảy ra một cách khách quan, không thể lường trước được tại thời điểm ký hợp đồng và không thể khắc phục được dù đã áp dụng mọi biện pháp cần thiết (thiên tai, chiến tranh, lệnh cấm chính phủ). Bên gặp bất khả kháng được miễn trách nhiệm bồi thường nếu thông báo và cung cấp xác nhận kịp thời.",
    "legalBasis": "Điều 79 CISG 1980 & Điều 294 Luật Thương mại 2005",
    "practicalExample": "Biến động giá thị trường thông thường hoặc nhà cung cấp nguyên liệu chậm giao hàng KHÔNG được coi là sự kiện bất khả kháng."
  },
  {
    "id": "gdt-fc-14",
    "chapterId": "ch3",
    "term": "Trọng tài Thương mại Quốc tế vs Tòa án",
    "definition": "Trọng tài giải quyết dựa trên thỏa thuận trọng tài của hai bên, xét xử kín (bảo mật), linh hoạt chọn trọng tài viên chuyên môn và phán quyết có giá trị CHUNG THẨM (không kháng cáo nội dung), được công nhận thi hành tại hơn 170 quốc gia theo Công ước New York 1958.",
    "legalBasis": "Công ước New York 1958 & Luật Trọng tài Thương mại 2010",
    "practicalExample": "Các hợp đồng xuất nhập khẩu Việt Nam thường chọn Trung tâm Trọng tài Quốc tế Việt Nam (VIAC) hoặc SIAC (Singapore), ICC (Paris)."
  },
  {
    "id": "gdt-fc-15",
    "chapterId": "ch4",
    "term": "Vận đơn Đường biển hoàn hảo (Clean B/L) & Ký hậu (Endorsement)",
    "definition": "Clean B/L là vận đơn không có phê chú xấu rõ ràng về khuyết tật của hàng hóa/bao bì. Vận đơn theo lệnh (To order B/L) có thể chuyển nhượng quyền sở hữu hàng hóa bằng cách ký hậu (ký hậu đích danh, ký hậu theo lệnh, ký hậu để trống).",
    "legalBasis": "Điều 20 & Điều 27 UCP 600; Bộ luật Hàng hải 2015",
    "practicalExample": "L/C yêu cầu \"Full set 3/3 original clean on board marine B/L made out to order of Issuing Bank, marked Freight Prepaid\" (khi bán CIF/CFR)."
  },
  {
    "id": "gdt-fc-16",
    "chapterId": "ch4",
    "term": "Bộ Biên bản Giao nhận & Giám định Tổn thất tại Cảng (ROROC, COR, CSC)",
    "definition": "ROROC (Report on Receipt of Cargo): Biên bản kết toán nhận hàng với tàu xác định thừa/thiếu. COR (Cargo Outturn Report): Biên bản hàng đổ vỡ hư hỏng rõ rệt. CSC (Certificate of Shortlanded Cargo): Giấy chứng nhận hàng thiếu của cảng dùng để khiếu nại hãng tàu/bảo hiểm.",
    "legalBasis": "Quy trình Thực hiện Hợp đồng Nhập khẩu — GDTMQT Ch.4",
    "practicalExample": "Nếu thiếu 50 bao gạo khi dỡ tàu, đại diện chủ hàng phải lập ngay ROROC với đại lý tàu và xin CSC tại cảng để hoàn thiện hồ sơ đòi bồi thường."
  }
];
