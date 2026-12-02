import { Question } from '../types';

/**
 * BỘ CÂU HỎI TRẮC NGHIỆM B (Gồm 107 câu từ Đề cương 50 câu, Đề trắc nghiệm 40 câu,
 * 10 câu tình huống và 7 câu hỏi ngắn).
 * Chuẩn hóa 100% nguyên văn câu hỏi theo đề gốc và đối chiếu đáp án chính xác
 * theo Luật Sở hữu trí tuệ Việt Nam & Điều ước quốc tế.
 */
export const QUESTION_BANK_B: Question[] = [
  {
    "id": "q-tnb-p1-01",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Giải pháp kỹ thuật",
    "type": "multiple_choice",
    "lawReference": "Điều 58 & Điều 84 Luật SHTT",
    "title": "Phần 1 - Câu 1: Bảo vệ giải pháp kỹ thuật",
    "content": "Một giải pháp kỹ thuật có thể được bảo vệ bởi",
    "options": [
      "Bằng độc quyền sáng chế, quyền SHCN đối với nhãn hiệu, quyền SHCN đối với kiểu dáng công nghiệp",
      "Bằng độc quyền sáng chế, bằng độc quyền giải pháp hữu ích, quyền SHCN đối với bí mật thương mại",
      "Bằng độc quyền sáng chế, bằng độc quyền giải pháp hữu ích, quyền SHCN đối kiểu dáng công nghiệp"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điều 58 và Điều 84 Luật Sở hữu trí tuệ.",
    "explanation": "Giải pháp kỹ thuật có thể được bảo hộ dưới danh nghĩa Sáng chế (Bằng độc quyền sáng chế/Bằng độc quyền giải pháp hữu ích) hoặc Bí mật kinh doanh (bí mật thương mại) nếu đáp ứng các điều kiện giữ bí mật."
  },
  {
    "id": "q-tnb-p1-02",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Thỏa ước Madrid",
    "type": "multiple_choice",
    "lawReference": "Thỏa ước Madrid & Nghị định thư Madrid",
    "title": "Phần 1 - Câu 2: Mục đích cơ bản của Thỏa ước Madrid",
    "content": "Mục đích cơ bản của Thỏa ước Madrid là",
    "options": [
      "Đơn giản hóa và tăng hiệu quả của quá trình đăng ký bảo hộ nhãn hiệu tại nhiều quốc gia",
      "Cấp giấy chứng nhận đăng ký nhãn hiệu toàn cầu",
      "Giám sát việc đăng ký bảo hộ nhãn hiệu trên toàn cầu",
      "Khiến giấy chứng nhận đăng ký nhãn hiệu quốc gia có giá trị toàn cầu"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Hệ thống Madrid về Đăng ký quốc tế nhãn hiệu.",
    "explanation": "Thỏa ước Madrid và Nghị định thư Madrid tạo ra hệ thống đăng ký quốc tế một cửa nhằm đơn giản hóa thủ tục và nâng cao hiệu quả cho người nộp đơn khi đăng ký nhãn hiệu tại nhiều quốc gia thành viên."
  },
  {
    "id": "q-tnb-p1-03",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Quy định chung và Đối tượng bảo hộ SHTT",
    "topic": "Trắc nghiệm B - Mục đích bảo hộ SHTT",
    "type": "multiple_choice",
    "lawReference": "Lý luận pháp luật Sở hữu trí tuệ",
    "title": "Phần 1 - Câu 3: Mục đích cơ bản của cơ chế bảo hộ pháp lý SHTT",
    "content": "Mục đích cơ bản của việc đưa ra cơ chế bảo hộ pháp lý đối với quyền SHTT là",
    "options": [
      "Khuyến khích việc tiếp cận với tri thức và thông tin",
      "Khuyến khích đầu tư cho các hoạt động sáng tạo",
      "Cân bằng giữa việc khuyến khích đầu tư cho các hoạt động sáng tạo và gia tăng tiếp cận với tri thức và thông tin",
      "Tạo ra một thị trường cạnh tranh hoàn hảo"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Nguyên tắc cân bằng lợi ích trong pháp luật SHTT.",
    "explanation": "Cơ chế bảo hộ SHTT nhằm cân bằng giữa việc trao quyền độc quyền có thời hạn để khuyến khích nhà đầu tư/tác giả sáng tạo và việc đảm bảo công chúng được tiếp cận tri thức, thông tin để phát triển xã hội."
  },
  {
    "id": "q-tnb-p1-04",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Hiệp ước PCT",
    "type": "multiple_choice",
    "lawReference": "Hiệp ước Hợp tác Sáng chế (PCT)",
    "title": "Phần 1 - Câu 4: Nhận định về Hiệp ước PCT",
    "content": "Tìm nhận định ĐÚNG trong các nhận định sau:",
    "options": [
      "Hiệp ước hợp tác về bằng độc quyền sáng chế (PCT) không cấp bằng độc quyền sáng chế.",
      "Hiệp ước hợp tác về bằng độc quyền sáng chế (PCT) cấp bằng độc quyền sáng chế có giá trị toàn cầu.",
      "Hiệp ước hợp tác về bằng độc quyền sáng chế (PCT) đảm bảo cho chủ sở hữu sáng chế được cấp bằng độc quyền tại tất cả các quốc gia chỉ định"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Hiệp ước Hợp tác Sáng chế (Patent Cooperation Treaty - PCT).",
    "explanation": "Hiệp ước PCT thiết lập hệ thống nộp đơn sáng chế quốc tế thống nhất nhưng PCT không cấp bằng độc quyền sáng chế. Việc thẩm định nội dung và cấp bằng sáng chế thuộc thẩm quyền riêng của cơ quan sáng chế từng quốc gia thành viên chỉ định."
  },
  {
    "id": "q-tnb-p1-05",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Cạn quyền phân phối",
    "type": "multiple_choice",
    "lawReference": "Khoản 1 Điều 20 & Điều 28 Luật SHTT",
    "title": "Phần 1 - Câu 5: Cạn quyền phân phối của tác giả",
    "content": "Một tác giả tìm thấy một quyển sách mà ông viết trong một cửa hàng sách cũ. Cuốn sách này hiện nay không còn được in nữa. Trong trường hợp nào trong số các trường hợp sau đây, tác giả này sẽ KHÔNG có cơ hội buộc tội chủ cửa hàng đã xâm phạm quyền phân phối của ông",
    "options": [
      "Đây là một cuốn sách mà ông đã ký tặng cho một người hâm mộ tại buổi giới thiệu khi cuốn sách vừa xuất bản",
      "Đây là bản thảo viết tay mà tác giả nghĩ đã bị mất",
      "Đây là một cuốn sách xuất bản trái phép",
      "Đây là một bản copy cuốn sách để lưu ở thư viện, được thủ thư bán ra thị trường"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Nguyên tắc cạn quyền phân phối (First Sale Doctrine / Exhaustion of Rights).",
    "explanation": "Khi tác giả đã tự nguyện tặng bản sao cuốn sách cho người khác một cách hợp pháp, quyền phân phối của tác giả đối với bản sách cụ thể đó đã bị cạn quyền (exhaustion). Người nhận quà hoặc tiệm sách cũ có quyền bán lại cuốn sách đó mà không vi phạm bản quyền."
  },
  {
    "id": "q-tnb-p1-06",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Thời hạn bảo hộ Nhãn hiệu",
    "type": "multiple_choice",
    "lawReference": "Khoản 6 Điều 93 Luật SHTT",
    "title": "Phần 1 - Câu 6: Thời hạn bảo vệ nhãn hiệu đã đăng ký",
    "content": "Một nhãn hiệu đã đăng ký có thể được bảo vệ trong",
    "options": [
      "75 năm kể từ khi cấp giấy chứng nhận đăng ký nhãn hiệu",
      "Trong thời hạn cố định là 100 năm, được xem xét và cấp mới sau từng giai đoạn 20 năm",
      "Vô hạn định, thường là phải gia hạn sau từng giai đoạn 10 năm",
      "Vô hạn định"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Khoản 6 Điều 93 Luật SHTT.",
    "explanation": "Giấy chứng nhận đăng ký nhãn hiệu có hiệu lực 10 năm kể từ ngày nộp đơn và có thể gia hạn liên tiếp nhiều lần, mỗi lần 10 năm không hạn chế số lần. Do đó nhãn hiệu có thể được bảo vệ vô hạn định nếu chủ sở hữu gia hạn định kỳ 10 năm/lần."
  },
  {
    "id": "q-tnb-p1-07",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Nhãn hiệu nổi tiếng",
    "type": "multiple_choice",
    "lawReference": "Điểm a Khoản 3 Điều 6 & Điều 75 Luật SHTT",
    "title": "Phần 1 - Câu 7: Điều kiện bảo vệ nhãn hiệu chưa đăng ký",
    "content": "Một nhãn hiệu chưa được đăng ký sẽ chỉ được bảo vệ theo luật về nhãn hiệu nếu:",
    "options": [
      "Một tòa án quốc gia công nhận nhãn hiệu này có tính nguyên gốc",
      "Nhãn hiệu đã được thiết lập uy tín trên thị trường và thỏa mãn điều kiện của một nhãn hiệu nổi tiếng.",
      "Sản phẩm mang nhãn hiệu là thuộc lĩnh vực thực phẩm, đồ uống",
      "Nhãn hiệu được bảo hộ tại các quốc gia khác thông qua hệ thống Madrid"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điểm a Khoản 3 Điều 6 Luật SHTT.",
    "explanation": "Quyền sở hữu công nghiệp đối với nhãn hiệu nổi tiếng được xác lập trên cơ sở thực tiễn sử dụng rộng rãi và uy tín trên thị trường mà không phụ thuộc vào thủ tục đăng ký văn bằng bảo hộ tại cơ quan quản lý."
  },
  {
    "id": "q-tnb-p1-08",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Ngoại lệ quyền tác giả",
    "type": "multiple_choice",
    "lawReference": "Điều 25 & Điều 28 Luật SHTT",
    "title": "Phần 1 - Câu 8: Trường hợp không phải ngoại lệ quyền tác giả",
    "content": "Tất cả các hành vi sau đây đều được coi là ngoại lệ đối với quyền tác giả, ngoại trừ:",
    "options": [
      "Trích dẫn một số đoạn văn ngắn từ một cuốn sách để viết một bài đánh giá cho mục điểm sách của một tạp chí văn học",
      "Sao một đĩa CD có nội dung phim yêu thích của mình để xem lại",
      "Download một số hình ảnh trên internet và sử dụng cho web bán hàng online của bạn",
      "Sao một đĩa CD mới mua cho máy nghe nhạc trên ô tô"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Điều 25 Luật SHTT.",
    "explanation": "Tải hình ảnh có bản quyền trên mạng để gắn lên website bán hàng trực tuyến nhằm mục đích thương mại không thuộc các trường hợp ngoại lệ quyền tác giả không phải xin phép không phải trả tiền nhuận bút."
  },
  {
    "id": "q-tnb-p1-09",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Quy định chung và Đối tượng bảo hộ SHTT",
    "topic": "Trắc nghiệm B - Đối tượng trừu tượng",
    "type": "multiple_choice",
    "lawReference": "Điều 6, 14, 58 Luật SHTT",
    "title": "Phần 1 - Câu 9: Đối tượng bảo hộ đối tượng trừu tượng",
    "content": "Một đối tượng trừu tượng có thể là đối tượng bảo hộ của:",
    "options": [
      "Quyền tác giả",
      "Bằng độc quyền sáng chế",
      "Nhãn hiệu",
      "Không lĩnh vực nào trong số lĩnh vực trên"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Nguyên tắc bảo hộ SHTT: Không bảo hộ ý tưởng trừu tượng thuần túy.",
    "explanation": "Pháp luật SHTT bảo hộ hình thức thể hiện (quyền tác giả), giải pháp kỹ thuật cụ thể (sáng chế), dấu hiệu phân biệt (nhãn hiệu), chứ không bao giờ bảo hộ ý tưởng hoặc đối tượng trừu tượng thuần túy."
  },
  {
    "id": "q-tnb-p1-10",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Nhãn hiệu lừa dối",
    "type": "multiple_choice",
    "lawReference": "Điểm b Khoản 2 Điều 74 Luật SHTT",
    "title": "Phần 1 - Câu 10: Ví dụ về nhãn hiệu lừa dối",
    "content": "Ví dụ về một nhãn hiệu mang tính lừa dối là:",
    "options": [
      "Một nhãn hàng hóa có chứa một tên vùng gắn lên hàng hóa không thực sự từ vùng đó",
      "Một hình ảnh không mô tả chính xác hàng hóa mang nhãn hiệu",
      "Một nhãn hiệu trái với thuần phong mỹ tục của địa phương"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Điểm b Khoản 2 Điều 74 Luật SHTT.",
    "explanation": "Gắn tên địa danh/tên vùng xuất xứ lên hàng hóa mà không có nguồn gốc từ vùng đó sẽ làm cho người tiêu dùng hiểu sai lệch về nguồn gốc địa lý thực tế của hàng hóa, bị coi là nhãn hiệu có tính lừa dối."
  },
  {
    "id": "q-tnb-p1-11",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Hết hạn bằng độc quyền sáng chế",
    "type": "multiple_choice",
    "lawReference": "Điều 93 & Khoản 2 Điều 125 Luật SHTT",
    "title": "Phần 1 - Câu 11: Hậu quả khi bằng độc quyền sáng chế hết hạn",
    "content": "Chọn trong danh sách dưới đây 2 câu trả lời đúng cho câu hỏi sau: Khi một bằng độc quyền sáng chế hết hạn nó sẽ:\n1. Tự động được bảo hộ thêm 20 năm nữa\n2. Được chuyển thành thông tin thuộc về công chúng\n3. Trở thành bí mật kinh doanh\n4. Có thể được khai thác mà không cần được chủ sở hữu bằng độc quyền sáng chế chuyển giao quyền sử dụng sáng chế\nTrả lời:",
    "options": [
      "1 và 2",
      "1 và 4",
      "2 và 3",
      "2 và 4"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Điều 93 Luật SHTT.",
    "explanation": "Khi bằng độc quyền sáng chế hết hạn (20 năm kể từ ngày nộp đơn), sáng chế sẽ rơi vào phạm vi công cộng (public domain) và bất kỳ ai cũng có thể tự do khai thác sử dụng mà không cần xin phép hay trả phí cho chủ sở hữu cũ."
  },
  {
    "id": "q-tnb-p1-12",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Thỏa ước Hague",
    "type": "multiple_choice",
    "lawReference": "Thỏa ước Hague về Kiểu dáng công nghiệp",
    "title": "Phần 1 - Câu 12: Thỏa ước đăng ký quốc tế kiểu dáng công nghiệp",
    "content": "Chọn trong danh sách sau thỏa ước liên quan đến đăng ký quốc tế kiểu dáng công nghiệp",
    "options": [
      "Thỏa ước Hague",
      "Thỏa ước Madrid",
      "Thỏa ước Lisbon",
      "Thỏa ước Rome"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Thỏa ước La Hay (Hague Agreement).",
    "explanation": "Thỏa ước Hague điều chỉnh việc đăng ký quốc tế kiểu dáng công nghiệp. (Madrid: Nhãn hiệu; Lisbon: Tên gọi xuất xứ; Rome: Quyền liên quan)."
  },
  {
    "id": "q-tnb-p1-13",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Chỉ dẫn địa lý",
    "type": "multiple_choice",
    "lawReference": "Điều 79 Luật SHTT",
    "title": "Phần 1 - Câu 13: Xác định chỉ dẫn địa lý",
    "content": "Trong số các từ/cụm từ sau, từ/cụm từ nào là một chỉ dẫn địa lý:",
    "options": [
      "Vinashin",
      "Công ty TNHH Hoàng Gia",
      "Mộc Châu",
      "Việt Nam"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Điều 79 Luật SHTT.",
    "explanation": "Mộc Châu là dấu hiệu chỉ nguồn gốc địa lý của sản phẩm (ví dụ Chè Shan tuyết Mộc Châu) đáp ứng điều kiện là một chỉ dẫn địa lý theo luật định."
  },
  {
    "id": "q-tnb-p1-14",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Hành vi không xâm phạm nhãn hiệu",
    "type": "multiple_choice",
    "lawReference": "Điều 74 & Điều 129 Luật SHTT",
    "title": "Phần 1 - Câu 14: Hành vi KHÔNG xâm phạm quyền đối với nhãn hiệu",
    "content": "Trong số các hành vi sau đây, hành vi nào KHÔNG xâm phạm quyền SHCN đối với nhãn hiệu\n1. Sử dụng nhãn hiệu tương tự với nhãn hiệu đã đăng ký của người khác trên website thương mại của mình\n2. Gắn nhãn hiệu đã đăng ký của người khác lên sản phẩm của mình nhưng ở vị trí khuất\n3. Giới thiệu bao bì của các đối thủ cạnh tranh, trong đó có nhãn hiệu trên một chương trình quảng cáo nhằm so sánh sản phẩm của một công ty thương mại với sản phẩm của một đối thủ cạnh tranh\n4. Sử dụng phần có chứa tên gọi chung trong nhãn hiệu đã đăng ký của người khác để đưa vào nhãn hiệu của mình",
    "options": [
      "1 và 3",
      "2 và 4",
      "2 và 3",
      "3 và 4"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Điều 74 và Điều 129 Luật SHTT.",
    "explanation": "Sử dụng tên gọi chung không xâm phạm vì tên gọi chung bị loại trừ bảo hộ độc quyền; và quảng cáo so sánh hợp pháp nhằm giới thiệu thông tin đối thủ cạnh tranh không nhằm chiếm đoạt nhãn hiệu thuộc các trường hợp 3 và 4."
  },
  {
    "id": "q-tnb-p1-15",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Đối tượng bảo hộ quyền tác giả",
    "type": "multiple_choice",
    "lawReference": "Điều 6 & Điều 14 Luật SHTT",
    "title": "Phần 1 - Câu 15: Quyền tác giả bảo hộ đối tượng nào",
    "content": "Quyền tác giả bảo hộ:",
    "options": [
      "Những ý tưởng độc đáo",
      "Sự thể hiện ý tưởng một cách độc đáo",
      "Quyền của người biểu diễn, của nhà sản xuất các bản ghi âm và các tổ chức phát thanh, truyền hình",
      "Các giải pháp kỹ thuật"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Khoản 1 Điều 6 Luật SHTT.",
    "explanation": "Quyền tác giả chỉ bảo hộ hình thức thể hiện của ý tưởng (tác phẩm văn học nghệ thuật được định hình cụ thể), không bảo hộ bản thân ý tưởng, nguyên lý hay giải pháp kỹ thuật."
  },
  {
    "id": "q-tnb-p1-16",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Chức năng nhãn hiệu",
    "type": "multiple_choice",
    "lawReference": "Điều 72 & Lý luận nhãn hiệu",
    "title": "Phần 1 - Câu 16: Ba chức năng chính của nhãn hiệu",
    "content": "Ba chức năng chính của nhãn hiệu là",
    "options": [
      "Chỉ dẫn nguồn gốc, đảm bảo chất lượng, quảng bá và xúc tiến sản phẩm",
      "Chỉ dẫn nguồn gốc, xúc tiến đổi mới và sáng tạo, quảng bá và xúc tiến sản phẩm",
      "Khuyến khích đổi mới và sáng tạo, quảng bá và xúc tiến sản phẩm, loại bỏ đối thủ cạnh tranh và nắm vị trí độc quyền",
      "Mô tả sản phẩm và các đặc tính của sản phẩm, khuyến khích đổi mới và sáng tạo, chỉ dẫn nguồn gốc"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Lý luận bảo hộ nhãn hiệu thương mại.",
    "explanation": "Ba chức năng cơ bản của nhãn hiệu là: (1) Chỉ dẫn nguồn gốc thương mại của hàng hóa/dịch vụ; (2) Bảo đảm chất lượng sản phẩm cho người tiêu dùng; (3) Quảng bá, tiếp thị và xúc tiến thương mại."
  },
  {
    "id": "q-tnb-p1-17",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Khái niệm quyền liên quan",
    "type": "multiple_choice",
    "lawReference": "Khoản 2 Điều 4 & Điều 16 Luật SHTT",
    "title": "Phần 1 - Câu 17: Mối liên hệ của quyền liên quan",
    "content": "Các quyền liên quan là các quyền liên quan đến:",
    "options": [
      "Bằng độc quyền sáng chế",
      "Quyền tác giả",
      "Nhãn hiệu",
      "Chỉ dẫn địa lý"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Khoản 2 Điều 4 Luật SHTT.",
    "explanation": "Quyền liên quan đến quyền tác giả (gọi tắt là Quyền liên quan) là quyền của tổ chức, cá nhân đối với cuộc biểu diễn, bản ghi âm, ghi hình, chương trình phát sóng, tín hiệu vệ tinh mang chương trình được mã hóa."
  },
  {
    "id": "q-tnb-p1-18",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Điều kiện bảo hộ sáng chế",
    "type": "multiple_choice",
    "lawReference": "Điều 58 & 60 Luật SHTT",
    "title": "Phần 1 - Câu 18: Động cơ vĩnh cửu không được cấp bằng sáng chế",
    "content": "Lý do nào khiến cho động cơ vĩnh cửu không thể được bảo hộ bởi bằng độc quyền sáng chế",
    "options": [
      "Vì bằng độc quyền sáng chế không bảo hộ đối với các sáng chế không liên quan đến máy móc",
      "Vì sản phẩm này đã được phát minh ra trước đó",
      "Vì việc sử dụng rộng rãi động cơ này là không hợp pháp",
      "Vì một cỗ máy như vậy không tuân theo quy luật tự nhiên"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Khoản 1 Điều 58 Luật SHTT (Khả năng áp dụng công nghiệp và tính khả thi).",
    "explanation": "Động cơ vĩnh cửu vi phạm các định luật nhiệt động lực học (quy luật tự nhiên khách quan), không thể chế tạo và vận hành trong thực tế nên không có khả năng áp dụng công nghiệp để được cấp bằng sáng chế."
  },
  {
    "id": "q-tnb-p1-19",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Phân biệt Sáng chế và Kiểu dáng",
    "type": "multiple_choice",
    "lawReference": "Điều 58 & Điều 63 Luật SHTT",
    "title": "Phần 1 - Câu 19: Khác biệt giữa Sáng chế và Kiểu dáng công nghiệp",
    "content": "Sự khác biệt cơ bản giữa một bằng độc quyền sáng chế và quyền SHCN đối với kiểu dáng công nghiệp là:",
    "options": [
      "Bằng độc quyền sáng chế bảo vệ các giải pháp kỹ thuật liên quan đến chức năng của đối tượng, quyền SHCN với kiểu dáng công nghiệp bảo hộ các giải pháp thẩm mỹ liên quan vẻ bề ngoài của một đối tượng",
      "Bằng độc quyền sáng chế bảo vệ các giải pháp thẩm mỹ liên quan đến vẻ bề ngoài của đối tượng, quyền SHCN với kiểu dáng công nghiệp bảo hộ các giải pháp kỹ thuật liên quan đến chức năng của đối tượng",
      "Bằng độc quyền sáng chế bảo vệ các sáng chế, quyền SHCN với kiểu dáng công nghiệp bảo hộ các chỉ dẫn thương mại",
      "Không có sự khác biệt về đối tượng bảo hộ của hai đối tượng này"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Điều 58 và Điều 63 Luật SHTT.",
    "explanation": "Sáng chế bảo hộ giải pháp kỹ thuật dưới dạng sản phẩm hoặc quy trình nhằm giải quyết một vấn đề xác định; còn Kiểu dáng công nghiệp bảo hộ hình dáng bên ngoài mang tính thẩm mỹ (đường nét, hình khối, màu sắc)."
  },
  {
    "id": "q-tnb-p1-20",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Thời hạn bảo hộ quyền liên quan",
    "type": "multiple_choice",
    "lawReference": "Điều 34 Luật SHTT",
    "title": "Phần 1 - Câu 20: Thời hạn bảo hộ quyền liên quan theo Luật SHTT",
    "content": "Thời hạn bảo hộ các quyền liên quan theo Luật SHTT năm 2015 của VN là",
    "options": [
      "50 năm kể từ cuối năm mà người biểu diễn qua đời",
      "50 năm kể từ cuối năm mà cuộc biểu diễn được thực hiện",
      "50 năm kể từ cuối năm mà cuộc biểu diễn được định hình",
      "70 năm kể từ cuối năm mà cuộc biểu diễn được thực hiện"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Điều 34 Luật SHTT.",
    "explanation": "Quyền của người biểu diễn được bảo hộ 50 năm tính từ năm tiếp theo năm cuộc biểu diễn được định hình; bản ghi âm ghi hình được bảo hộ 50 năm từ năm tiếp theo năm công bố hoặc định hình."
  },
  {
    "id": "q-tnb-p1-21",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Kinh tế học bảo hộ nhãn hiệu",
    "type": "multiple_choice",
    "lawReference": "Lý thuyết kinh tế về Sở hữu trí tuệ",
    "title": "Phần 1 - Câu 21: Nhận định KHÔNG chính xác về bảo hộ nhãn hiệu",
    "content": "Tìm nhận định KHÔNG chính xác về việc bảo hộ SHCN đối với nhãn hiệu trong các nhận định sau đây",
    "options": [
      "Giống như cơ chế độc quyền đối với sáng chế, việc bảo hộ đối với nhãn hiệu làm giảm thặng dư của người tiêu dùng, tạo ra phần mất trắng",
      "Việc bảo hộ nhãn hiệu phát huy vai trò “ra tín hiệu” của nhãn hiệu, giúp làm giảm chi phí của người tiêu dùng trong việc tìm kiếm và lựa chọn hàng hóa phù hợp",
      "Việc bảo hộ nhãn hiệu khuyến khích các công ty đầu tư vào danh tiếng và chất lượng",
      "Việc bảo hộ nhãn hiệu có thể cùng tồn tại với các thị trường cạnh tranh"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Lý thuyết kinh tế học về Nhãn hiệu và Cạnh tranh.",
    "explanation": "Nhãn hiệu không tạo ra sự độc quyền về bản thân sản phẩm hàng hóa như sáng chế mà chỉ độc quyền dấu hiệu phân biệt, giúp giảm chi phí tìm kiếm của người tiêu dùng và thúc đẩy cạnh tranh chất lượng, không làm mất trắng thặng dư tiêu dùng."
  },
  {
    "id": "q-tnb-p1-22",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Xâm phạm quyền tác giả",
    "type": "multiple_choice",
    "lawReference": "Điều 20 & Điều 28 Luật SHTT",
    "title": "Phần 1 - Câu 22: Trường hợp xâm phạm quyền tác giả đối với sách",
    "content": "Bạn đã phát triển ý tưởng về một hệ thống ghi sổ kế toán và có thể trở nên giàu có. Ý tưởng rất đơn giản, tất cả việc bạn phải làm là thể hiện ý tưởng đó bằng việc viết một cuốn sách, qua đó bạn được bảo hộ quyền tác giả. Bạn đã thành công, cả triệu người đã mua và đọc cuốn sách này. Sau đó có các vấn đề nảy sinh. Trong số các trường hợp sau, trường hợp nào đã có sự xâm phạm quyền tác giả của bạn",
    "options": [
      "Những người bán sách sao chép các cuốn sách để đưa vào thư viện của riêng họ",
      "Một đối thủ cạnh tranh lấy ý tưởng tuyệt vời của bạn sau đó viết một cuốn sách khác với các hướng dẫn đơn giản hơn cũng như đảo ngược định dạng ý tưởng của bạn về việc ghi sổ kế toán",
      "Một website phi lợi nhuận cho phép download miễn phí cuốn sách của bạn",
      "Cuốn sách của bạn được bán trong cửa hàng sách cũ với giá chỉ bằng 50% giá bán lẻ ban đầu"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Điều 20 và Điều 28 Luật SHTT.",
    "explanation": "Website (dù phi lợi nhuận) cho phép công chúng tải xuống toàn bộ cuốn sách mà không có sự cho phép của chủ sở hữu quyền tác giả là hành vi sao chép và truyền đạt tác phẩm đến công chúng trái phép, xâm phạm quyền tác giả."
  },
  {
    "id": "q-tnb-p1-23",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Tính phân biệt của nhãn hiệu",
    "type": "multiple_choice",
    "lawReference": "Điều 74 Luật SHTT",
    "title": "Phần 1 - Câu 23: Biểu tượng con sò cho dầu nhờn",
    "content": "Việc sử dụng biểu tượng một con sò để đại diện cho một doanh nghiệp kinh doanh dầu nhờn được coi là:",
    "options": [
      "Có khả năng phân biệt",
      "Mang tính mô tả",
      "Mang tính lừa dối",
      "Trái với đạo đức và trật tự xã hội"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Điều 74 Luật SHTT (Nhãn hiệu tùy ý / Arbitrary Mark).",
    "explanation": "Biểu tượng con sò (như hãng Shell) hoàn toàn không có mối liên hệ tự nhiên hay mô tả về dầu nhờn nhớt máy móc, đây là dạng nhãn hiệu tùy ý có khả năng phân biệt vốn có rất mạnh."
  },
  {
    "id": "q-tnb-p1-24",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Công ước Berne",
    "type": "multiple_choice",
    "lawReference": "Điều 7 Công ước Berne",
    "title": "Phần 1 - Câu 24: Thời hạn bảo hộ tối thiểu theo Công ước Berne",
    "content": "Thời hạn bảo hộ tối thiểu quyền tác giả theo Công ước Berne là:",
    "options": [
      "20 năm kể từ khi tác phẩm được tạo ra",
      "50 năm kể từ cuối năm mà tác giả qua đời",
      "70 năm kể từ cuối năm mà tác giả qua đời",
      "50 năm kể từ khi tác phẩm được tạo ra"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điều 7 Công ước Berne về bảo hộ tác phẩm văn học nghệ thuật.",
    "explanation": "Công ước Berne quy định thời hạn bảo hộ tối thiểu chung là suốt cuộc đời tác giả và 50 năm sau khi tác giả qua đời (tính từ ngày 01/01 của năm tiếp theo năm tác giả chết)."
  },
  {
    "id": "q-tnb-p1-25",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Hệ thống Madrid",
    "type": "multiple_choice",
    "lawReference": "Thỏa ước Madrid & Nghị định thư Madrid",
    "title": "Phần 1 - Câu 25: Hệ thống đăng ký nhãn hiệu quốc tế",
    "content": "Hệ thống đăng ký nhãn hiệu quốc tế là:",
    "options": [
      "Hệ thống Madrid",
      "Thỏa ước Hague",
      "Công ước Rome",
      "Thỏa ước Lisbon"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Hệ thống Madrid (WIPO).",
    "explanation": "Hệ thống Madrid là hệ thống đăng ký nhãn hiệu quốc tế; Hague là kiểu dáng công nghiệp; Rome là quyền liên quan; Lisbon là tên gọi xuất xứ."
  },
  {
    "id": "q-tnb-p1-26",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Điều kiện bảo hộ kiểu dáng",
    "type": "multiple_choice",
    "lawReference": "Điều 63 & Điều 64 Luật SHTT",
    "title": "Phần 1 - Câu 26: Điều kiện bảo hộ kiểu dáng công nghiệp",
    "content": "Để đủ điều kiện bảo hộ, một kiểu dáng công nghiệp phải:",
    "options": [
      "Là kiểu dáng 3 chiều, có tính mới, có tính sáng tạo và có khả năng áp dụng công nghiệp",
      "Có thể nhìn thấy được trong quá trình sử dụng và có tính mới, có tính sáng tạo và có khả năng áp dụng công nghiệp",
      "Do đặc điểm kỹ thuật của sản phẩm quyết định, có tính mới, có tính sáng tạo và có khả năng áp dụng công nghiệp"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điều 63 và Điều 64 Luật SHTT.",
    "explanation": "Kiểu dáng công nghiệp phải có khả năng nhìn thấy được trong quá trình sử dụng thông thường của sản phẩm, có tính mới, tính sáng tạo và khả năng áp dụng công nghiệp (không được thuần túy do đặc tính kỹ thuật quy định)."
  },
  {
    "id": "q-tnb-p1-27",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Phí duy trì hiệu lực sáng chế",
    "type": "multiple_choice",
    "lawReference": "Khoản 1 Điều 95 Luật SHTT",
    "title": "Phần 1 - Câu 27: Không nộp phí duy trì hiệu lực sáng chế",
    "content": "Nếu bạn không đóng phí duy trì hiệu lực bằng độc quyền sáng chế tại một quốc gia:",
    "options": [
      "Chủ bằng sẽ tự động được bảo hộ thêm một năm nữa",
      "Việc bảo hộ đối với bằng độc quyền sáng chế chấm dứt, bằng độc quyền sáng chế này không còn giá trị tại quốc gia này và trở thành thông tin dành cho công chúng",
      "Bằng độc quyền sáng chế chỉ hết hiệu lực sau thời gian cố định là 20 năm",
      "Việc bảo hộ đối với bằng độc quyền sáng chế chấm dứt, bằng độc quyền sáng chế này không còn giá trị tại tất cả các quốc gia mà bạn đăng ký"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điểm a Khoản 1 Điều 95 Luật SHTT & Nguyên tắc lãnh thổ.",
    "explanation": "Nếu không nộp phí duy trì hiệu lực theo thời hạn quy định tại một quốc gia, văn bằng bảo hộ tại quốc gia đó sẽ bị chấm dứt hiệu lực và trở thành tài sản thuộc phạm vi công cộng tại quốc gia đó."
  },
  {
    "id": "q-tnb-p1-28",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Thời hạn bảo hộ kiểu dáng quốc tế",
    "type": "multiple_choice",
    "lawReference": "Hiệp định TRIPS & Luật SHTT các nước",
    "title": "Phần 1 - Câu 28: Thời hạn bảo hộ quyền SHCN đối với kiểu dáng công nghiệp",
    "content": "Thời hạn bảo hộ quyền SHCN đối với kiểu dáng công nghiệp là:",
    "options": [
      "10 năm và gia hạn 10 năm một lần",
      "20 năm",
      "50 năm",
      "10 năm, 15 năm hoặc 20 năm tùy theo pháp luật của từng quốc gia"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Hiệp định TRIPS (Điều 26.3) và pháp luật các quốc gia.",
    "explanation": "TRIPS quy định thời hạn tối thiểu là 10 năm; tại Việt Nam là 5 năm gia hạn 2 lần (tổng 15 năm); nhiều quốc gia khác áp dụng 10, 15 hoặc 20, 25 năm tùy theo pháp luật quốc gia."
  },
  {
    "id": "q-tnb-p1-29",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Mục đích chỉ dẫn địa lý",
    "type": "multiple_choice",
    "lawReference": "Điều 79 Luật SHTT",
    "title": "Phần 1 - Câu 29: Mục đích bảo hộ chỉ dẫn địa lý",
    "content": "Mục đích của việc bảo hộ đối với chỉ dẫn địa lý là:",
    "options": [
      "Xúc tiến thương mại thông qua việc chuyển tải tới khách hàng thông tin về nguồn gốc hàng hóa",
      "Là một cách ít tốn kém hơn để bảo hộ nhãn hiệu",
      "Để bảo hộ một quy trình sản xuất công nghiệp",
      "Để bảo hộ tên thương mại của doanh nghiệp"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Mục đích và bản chất của Chỉ dẫn địa lý.",
    "explanation": "Bảo hộ chỉ dẫn địa lý nhằm truyền tải thông tin đáng tin cậy cho khách hàng về nguồn gốc xuất xứ địa lý gắn liền với danh tiếng, tính chất và chất lượng đặc thù của sản phẩm."
  },
  {
    "id": "q-tnb-p1-30",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Chủ thể quyền liên quan",
    "type": "multiple_choice",
    "lawReference": "Điều 16 Luật SHTT",
    "title": "Phần 1 - Câu 30: Đối tượng KHÔNG được hưởng quyền liên quan",
    "content": "Đối tượng nào trong số các đối tượng sau KHÔNG được hưởng quyền liên quan",
    "options": [
      "Các nghệ sĩ biểu diễn",
      "Các nhà xuất bản ghi âm",
      "Các công ty cung cấp nội dung internet",
      "Các tổ chức phát thanh, truyền hình"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Điều 16 Luật SHTT.",
    "explanation": "Chủ thể quyền liên quan theo Luật SHTT gồm: người biểu diễn, nhà sản xuất bản ghi âm/ghi hình, và tổ chức phát sóng. Công ty cung cấp nội dung internet (ISP / Content providers) không phải chủ thể được hưởng quyền liên quan."
  },
  {
    "id": "q-tnb-p1-31",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Sử dụng đĩa CD tại sàn nhảy",
    "type": "multiple_choice",
    "lawReference": "Điều 20 & Điều 29, 30 Luật SHTT",
    "title": "Phần 1 - Câu 31: Bật đĩa CD tại sàn nhảy",
    "content": "Nếu định bật một đĩa CD (được mua một cách hợp pháp) tại một sàn nhảy, về nguyên tắc bạn cần được sự cho phép của:",
    "options": [
      "Tác giả của các bản nhạc trong đĩa CD, nghệ sĩ biểu diễn các bản nhạc trong đĩa CD, người thiết kế bìa cho đĩa CD",
      "Tác giả các bản nhạc trong đĩa CD, nghệ sĩ biểu diễn các bản nhạc trong đĩa CD, hãng âm nhạc sản xuất đĩa CD",
      "Hãng âm nhạc sản xuất đĩa CD",
      "Tác giả các bản nhạc trong đĩa CD, nghệ sĩ biểu diễn các bản nhạc trong đĩa CD, hãng âm nhạc sản xuất đĩa CD và người thiết kế bìa cho đĩa CD"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điều 20, 29 và 30 Luật SHTT.",
    "explanation": "Việc sử dụng đĩa CD để phát tại sàn nhảy là hình thức truyền đạt/biểu diễn trước công chúng, cần có sự cho phép và trả tiền thù lao cho 3 chủ thể: Tác giả tác phẩm âm nhạc (quyền tác giả), Người biểu diễn và Nhà sản xuất bản ghi âm (quyền liên quan)."
  },
  {
    "id": "q-tnb-p1-32",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Tính sáng tạo tác phẩm",
    "type": "multiple_choice",
    "lawReference": "Khoản 1 Điều 6 & Điều 14 Luật SHTT",
    "title": "Phần 1 - Câu 32: Tác phẩm không được bảo hộ quyền tác giả",
    "content": "Các tác phẩm sau đều có thể được bảo hộ bởi quyền tác giả, ngoại trừ:",
    "options": [
      "Các tác phẩm không còn được in và bán nữa",
      "Các tác phẩm sẵn có trên internet",
      "Các bức ảnh được chụp tự động bởi một rada kiểm soát tốc độ trên đường cao tốc",
      "Các tác phẩm do một tác giả 5 tuổi tạo ra"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Khoản 1 Điều 6 và Điều 12a Luật SHTT.",
    "explanation": "Quyền tác giả chỉ phát sinh từ sự sáng tạo trí tuệ của con người. Bức ảnh do máy móc/radar camera tự động chụp không có sự sáng tạo cá nhân của tác giả nên không được bảo hộ quyền tác giả."
  },
  {
    "id": "q-tnb-p1-33",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Bí mật kinh doanh",
    "type": "multiple_choice",
    "lawReference": "Điều 84 Luật SHTT",
    "title": "Phần 1 - Câu 33: Đối tượng bảo hộ bí mật kinh doanh",
    "content": "Trong số các đối tượng sau, đối tượng nào có thể được bảo hộ như một bí mật kinh doanh:\n1. Một logo\n2. Một danh sách địa chỉ khách hàng\n3. Một công thức chuẩn để làm bánh mỳ\n4. Nhiệt độ tại đó một hợp chất kim loại nhựa sẽ có được những tính chất tối ưu\nTrả lời:",
    "options": [
      "1 và 2",
      "1 và 3",
      "2 và 4",
      "3 và 4"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Điều 84 Luật SHTT.",
    "explanation": "Danh sách khách hàng (2) và thông số kỹ thuật tối ưu (4) (hoặc công thức bánh mì) là các thông tin có thể giữ bí mật để tạo lợi thế kinh doanh. Logo (1) là dấu hiệu công khai không thể giữ bí mật."
  },
  {
    "id": "q-tnb-p1-34",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Ngoại lệ xâm phạm quyền tác giả",
    "type": "multiple_choice",
    "lawReference": "Điều 20 & Điều 28 Luật SHTT",
    "title": "Phần 1 - Câu 34: Hành vi không xâm phạm quyền tác giả",
    "content": "Các hành vi xâm phạm quyền tác giả, ngoại trừ:",
    "options": [
      "Sao chép nhạc từ đĩa CD mà người khác mua để nạp vào máy nghe nhạc MP3 của mình",
      "Đưa cho bạn cùng lớp bản sao của CD mà mình mới mua",
      "Bán lại một đĩa CD mà mình đã mua tại một cửa hàng đồ cũ",
      "Gửi mail một file nhạc MP3 bài hát ưa thích của mình cho một người bạn cùng lớp."
    ],
    "correctOptionIndex": 2,
    "legalGround": "Nguyên tắc cạn quyền phân phối (Exhaustion of Rights).",
    "explanation": "Khi đã mua hợp pháp bản sao vật lý của đĩa CD, chủ sở hữu bản sao có quyền bán lại đĩa CD đã mua tại cửa hàng đồ cũ mà không xâm phạm quyền phân phối của tác giả."
  },
  {
    "id": "q-tnb-p1-35",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Bản chất kiểu dáng công nghiệp",
    "type": "multiple_choice",
    "lawReference": "Điều 4 & Điều 63 Luật SHTT",
    "title": "Phần 1 - Câu 35: Đối tượng bảo hộ của kiểu dáng công nghiệp",
    "content": "Đối tượng bảo hộ của kiểu dáng công nghiệp có thể là:",
    "options": [
      "Một tác phẩm hội họa",
      "Một logo đi kèm với slogan của công ty",
      "Một giải pháp mới, sáng tạo làm tăng tính thẩm mỹ của sản phẩm",
      "Một giải pháp kỹ thuật mới, sáng tạo nhằm tăng khả năng vận hành của một máy móc"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Khoản 13 Điều 4 và Điều 63 Luật SHTT.",
    "explanation": "Kiểu dáng công nghiệp là hình dáng bên ngoài của sản phẩm được thể hiện bằng hình khối, đường nét, màu sắc làm tăng tính thẩm mỹ của sản phẩm."
  },
  {
    "id": "q-tnb-p1-36",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Hành vi cạnh tranh không lành mạnh",
    "type": "multiple_choice",
    "lawReference": "Điều 130 Luật SHTT",
    "title": "Phần 1 - Câu 36: Hành vi KHÔNG phải cạnh tranh không lành mạnh",
    "content": "Trong số các hành vi sau, hành vi nào KHÔNG phải là cạnh tranh không lành mạnh theo Luật SHTT của VN",
    "options": [
      "Đăng ký tên miền tương tự với nhãn hiệu nổi tiếng",
      "Sao chép một đĩa CD và bán các bản sao với giá rẻ hơn bản gốc",
      "Sử dụng một nhãn hiệu tương tự như nhãn hiệu của đối thủ cạnh tranh",
      "Một đại lý tiêu thụ sản phẩm của một doanh nghiệp nước ngoài (chưa đăng ký nhãn hiệu tại VN) đăng ký nhãn hiệu của doanh nghiệp đó tại VN mà không được sự cho phép của chủ doanh nghiệp"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điều 130 Luật SHTT.",
    "explanation": "Hành vi sao chép đĩa CD và bán bản sao là hành vi xâm phạm quyền tác giả/quyền liên quan (thuộc Điều 28 và 35), không phải là hành vi cạnh tranh không lành mạnh trong lĩnh vực sở hữu công nghiệp theo Điều 130."
  },
  {
    "id": "q-tnb-p1-37",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Quyền nhân thân của tác giả",
    "type": "multiple_choice",
    "lawReference": "Điều 19 & Điều 45 Luật SHTT",
    "title": "Phần 1 - Câu 37: Quyền vẫn thuộc tác giả sau khi chuyển giao quyền kinh tế",
    "content": "Trong số các quyền sau, quyền nào sẽ vẫn thuộc tác giả sau khi các quyền kinh tế được chuyển giao:",
    "options": [
      "Quyền sao chép",
      "Quyền truyền bá tác phẩm tới công chúng",
      "Quyền nhân thân",
      "Quyền biểu diễn tác phẩm"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Điều 19 và Điều 45 Luật SHTT.",
    "explanation": "Quyền nhân thân của tác giả (đặt tên, đứng tên, bảo vệ sự toàn vẹn) gắn liền với tác giả suốt đời và không thể chuyển nhượng cho người khác (trừ quyền công bố tác phẩm)."
  },
  {
    "id": "q-tnb-p1-38",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Giới hạn quyền biểu diễn công chúng",
    "type": "multiple_choice",
    "lawReference": "Điều 20 & Điều 25 Luật SHTT",
    "title": "Phần 1 - Câu 38: Không xâm phạm quyền biểu diễn trước công chúng",
    "content": "Trong các trường hợp sau, trường hợp nào không phải xin phép chủ sở hữu tác giả và/hoặc quyền liên quan (không xâm phạm quyền biểu diễn trước công chúng)",
    "options": [
      "Một vở kịch được biểu diễn ngoài trời trong một công viên",
      "Một đĩa CD phim (được mua hợp pháp) được bật cho toàn thể gia đình (50 người) xem",
      "Một đĩa CD nhạc jazz (được mua hợp pháp) được bật qua hệ thống loa của một nhà hàng",
      "Một bài hát được hát live trong nhà hàng."
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điều 20 và Điều 25 Luật SHTT.",
    "explanation": "Bật đĩa phim cho các thành viên trong gia đình xem là sinh hoạt gia đình riêng tư (private use), không cấu thành hành vi biểu diễn trước công chúng (public performance)."
  },
  {
    "id": "q-tnb-p1-39",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Điều chỉnh cạnh tranh không lành mạnh",
    "type": "multiple_choice",
    "lawReference": "Điều 127 & Điều 130 Luật SHTT",
    "title": "Phần 1 - Câu 39: Chống cạnh tranh không lành mạnh theo Luật SHTT 2005",
    "content": "Hành vi nào trong số các hành vi sau đây có thể được điều chỉnh bởi các quy định về chống cạnh tranh không lành mạnh theo Luật SHTT 2005 của VN?",
    "options": [
      "Nói rằng khoai tây rán của cửa hàng đối thủ được rán trong mỡ bò khi không phải như vậy.",
      "Lấy trộm công thức nước uống của đối thủ cạnh tranh",
      "Sử dụng bao gói sản phẩm có trang trí sao và các gạch giống như cờ của Mỹ trong khi sản phẩm không phải được sản xuất tại Mỹ",
      "Xuất bản kết quả của một điều tra độc lập có nhắc tới sản phẩm của đối thủ cạnh tranh"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điều 127 và Điều 130 Luật SHTT 2005.",
    "explanation": "Lấy trộm bí mật kinh doanh của đối thủ cạnh tranh là hành vi xâm phạm bí mật kinh doanh và hành vi cạnh tranh không lành mạnh được điều chỉnh trực tiếp bởi Luật Sở hữu trí tuệ."
  },
  {
    "id": "q-tnb-p1-40",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Đối tượng sáng chế",
    "type": "multiple_choice",
    "lawReference": "Khoản 12 Điều 4 & Điều 58 Luật SHTT",
    "title": "Phần 1 - Câu 40: Đối tượng bảo hộ bằng độc quyền sáng chế",
    "content": "Trong các đối tượng sau, đối tượng nào có thể là đối tượng được bảo hộ bằng độc quyền sáng chế?\n1. Một quy trình hóa học mới\n2. Một bức tranh\n3. Một mẫu thiết kế trang phục mới\n4. Một cỗ máy chiết xuất nước hoa cải tiến",
    "options": [
      "1 và 3",
      "1 và 4",
      "2 và 4",
      "3 và 4"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Khoản 12 Điều 4 và Điều 58 Luật SHTT.",
    "explanation": "Sáng chế bảo hộ giải pháp kỹ thuật dưới dạng sản phẩm (cỗ máy chiết xuất nước hoa) hoặc quy trình (quy trình hóa học mới). Bức tranh thuộc quyền tác giả; thiết kế trang phục thuộc kiểu dáng công nghiệp."
  },
  {
    "id": "q-tnb-p1-41",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Quyền tác giả trên mạng xã hội",
    "type": "multiple_choice",
    "lawReference": "Điều khoản dịch vụ Facebook & Luật bản quyền",
    "title": "Phần 1 - Câu 41: Chính sách quyền tác giả của Facebook",
    "content": "Theo chính sách hiện hành về quyền tác giả của Facebook, khi một người sử dụng đưa nội dung lên Facebook:",
    "options": [
      "Quyền tác giả đối với nội dung này được chuyển giao toàn bộ cho Facebook",
      "Quyền tác giả đối với nội dung vẫn thuộc về người sử dụng nhưng Facebook được cấp phép sử dụng các nội dung này",
      "Quyền tác giả đối với nội dung này vẫn thuộc về người sử dụng và mọi hành vi sử dụng tiếp theo đối với nội dung bởi Facebook cần phải được phép chủ sở hữu quyền",
      "Quyền tác giả đối với nội dung này đã được chuyển giao một phần cho Facebook và Facebook phải chịu trách nhiệm về tính hợp pháp của những nội dung này"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điều khoản dịch vụ tiêu chuẩn của mạng xã hội Facebook / Meta.",
    "explanation": "Người dùng vẫn sở hữu bản quyền đối với nội dung do mình tạo ra và đăng tải, nhưng theo điều khoản sử dụng, người dùng cấp cho Facebook giấy phép phi độc quyền, có thể chuyển nhượng, miễn phí bản quyền để lưu trữ, sử dụng và phân phối các nội dung đó."
  },
  {
    "id": "q-tnb-p1-42",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Nhãn hiệu chứa tên địa danh",
    "type": "multiple_choice",
    "lawReference": "Điểm đ Khoản 2 Điều 74 Luật SHTT",
    "title": "Phần 1 - Câu 42: Nhãn hiệu chứa cụm từ 'Hà Nội'",
    "content": "Một nhãn hiệu có chứa cụm từ “Hà Nội”",
    "options": [
      "Không thể được bảo hộ vì cụm từ Hà Nội là dấu hiệu chỉ nguồn gốc địa lý",
      "Có thể được bảo hộ nếu cụm từ Hà Nội có khả năng phân biệt khi xét đến mối quan hệ với hàng hóa dịch vụ mang nhãn hiệu trên lãnh thổ tương ứng",
      "Có thể được bảo hộ nếu phần còn lại của nhãn hiệu có khả năng phân biệt khi xét đến mối quan hệ với hàng hóa dịch vụ mang nhãn hiệu trên lãnh thổ tương ứng",
      "Không thể được bảo hộ vì cụm từ Hà Nội mang tính chất mô tả nếu hàng hóa có nguồn gốc từ Hà Nội và mang tính chất lừa dối nếu hàng hóa không có nguồn gốc từ Hà Nội"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Điểm đ Khoản 2 Điều 74 Luật SHTT.",
    "explanation": "Cụm từ chỉ địa danh như 'Hà Nội' thường bị tuyên bố không bảo hộ riêng (disclaimer), nhưng toàn bộ nhãn hiệu vẫn có thể được cấp văn bằng bảo hộ nếu phần còn lại của nhãn hiệu có đủ khả năng phân biệt."
  },
  {
    "id": "q-tnb-p1-43",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Tuyển tập văn học",
    "type": "multiple_choice",
    "lawReference": "Khoản 1 Điều 14 Luật SHTT",
    "title": "Phần 1 - Câu 43: Bảo hộ tuyển tập văn học",
    "content": "Các tuyển tập văn học:",
    "options": [
      "Không phải đối tượng bảo hộ của quyền tác giả vì chỉ là một tập hợp gồm nhiều tác phẩm văn học riêng lẻ, mỗi tác phẩm trong số này đều có thể là một đối tượng bảo hộ của quyền tác giả",
      "Không phải đối tượng bảo hộ của quyền tác giả vì không phải là một tác phẩm văn học",
      "Có thể được bảo hộ quyền tác giả sau khi xin phép các tác giả của các tác phẩm văn học trong tập",
      "Có thể được bảo hộ quyền tác giả nếu việc tuyển chọn, sắp xếp các tác phẩm mang tính tôn trọng quyền tác giả của các tác phẩm văn học nằm trong tuyển tập"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Khoản 1 Điều 14 Luật SHTT.",
    "explanation": "Tuyển tập văn học là tác phẩm sưu tập, được bảo hộ quyền tác giả nếu việc tuyển chọn, sắp xếp các tác phẩm thể hiện sự sáng tạo và không gây phương hại đến quyền tác giả của các tác phẩm được sử dụng."
  },
  {
    "id": "q-tnb-p1-44",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Bật CD trên máy bay",
    "type": "multiple_choice",
    "lawReference": "Điều 20 & Điều 29, 30 Luật SHTT",
    "title": "Phần 1 - Câu 44: Hãng hàng không bật CD trên chuyến bay",
    "content": "Khi một hãng hàng không bật đĩa CD đã mua hợp pháp trên các chuyến bay của mình:",
    "options": [
      "Hãng cần xin phép chủ sở hữu quyền tác giả và quyền liên quan vì nếu không xin phép hãng đã xâm phạm quyền truyền đạt tác phẩm và bản ghi âm tới công chúng là một độc quyền thuộc chủ sở hữu quyền tác giả và quyền liên quan",
      "Hãng không cần xin phép và không xâm phạm quyền tác giả và quyền liên quan bởi đĩa CD đã được mua hợp pháp và được trả tiền đầy đủ",
      "Hãng không cần xin phép và không xâm phạm quyền tác giả và quyền liên quan bởi hãng nắm quyền sở hữu đối với các bản nhạc trong đĩa CD",
      "Hãng cần xin phép chủ sở hữu quyền tác giả và quyền liên quan vì nếu không xin phép hãng đã xâm phạm quyền sao chép và quyền phân phối tác phẩm và bản ghi âm, là một độc quyền thuộc chủ sở hữu quyền tác giả và quyền liên quan"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Điều 20 và Điều 29, 30 Luật SHTT.",
    "explanation": "Hành vi phát nhạc cho hành khách trên máy bay là truyền đạt tác phẩm và bản ghi âm tới công chúng (truyền thông công cộng). Việc mua đĩa CD chỉ trao quyền sở hữu vật thể đĩa, không bao gồm quyền truyền đạt tới công chúng."
  },
  {
    "id": "q-tnb-p1-45",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Quảng cáo so sánh nhãn hiệu",
    "type": "multiple_choice",
    "lawReference": "Điều 129 & Điều 130 Luật SHTT",
    "title": "Phần 1 - Câu 45: Quảng cáo so sánh in bao bì nhãn hiệu đối thủ",
    "content": "Trong một chương trình quảng cáo, một công ty thương mại so sánh sản phẩm của mình với sản phẩm của một đối thủ cạnh tranh. Đoạn quảng cáo xác định sản phẩm của đối thủ cạnh tranh bằng cách in lại bao bì của chúng, trên đó có các nhãn hiệu. Căn cứ vào Luật SHTT 2005 của VN, trong trường hợp này:",
    "options": [
      "Chủ sở hữu nhãn hiệu có quyền kiện công ty này vì đây là hành vi xâm phạm quyền đối với nhãn hiệu",
      "Chủ sở hữu nhãn hiệu không có quyền kiện công ty này vì hành vi sử dụng này không xâm phạm quyền SHCN đối với nhãn hiệu",
      "Chủ sở hữu nhãn hiệu có quyền kiện công ty này vì đây là hành vi sử dụng nhãn hiệu trong thương mại, là một độc quyền thuộc chủ sở hữu nhãn hiệu",
      "Chủ sở hữu nhãn hiệu không có quyền kiện công ty này vì nhãn hiệu không thuộc đối tượng bảo hộ của quyền SHTT"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Điều 129 và Điều 130 Luật SHTT 2005.",
    "explanation": "Việc tự ý in lại bao bì nhãn hiệu của đối thủ trong quảng cáo thương mại nhằm so sánh mà không được phép là hành vi xâm phạm quyền sở hữu công nghiệp đối với nhãn hiệu và có thể cấu thành hành vi cạnh tranh không lành mạnh."
  },
  {
    "id": "q-tnb-p1-46",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Nhập khẩu song song",
    "type": "multiple_choice",
    "lawReference": "Điểm b Khoản 2 Điều 125 Luật SHTT",
    "title": "Phần 1 - Câu 46: Bản chất của nhập khẩu song song",
    "content": "Nhập khẩu song song là:",
    "options": [
      "Được phép tại những quốc gia áp dụng chính sách cạn quyền quốc gia",
      "Được phép tại những quốc gia áp dụng chính sách cạn quyền quốc tế",
      "Được phép tại những quốc gia áp dụng chính sách cạn quyền khu vực",
      "Không được phép tại những quốc gia áp dụng chính sách cạn quyền quốc tế"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Chính sách cạn quyền quốc tế (International Exhaustion Doctrine).",
    "explanation": "Chính sách cạn quyền quốc tế quy định quyền của chủ sở hữu đối với sản phẩm đã bị cạn sau khi sản phẩm được đưa ra thị trường hợp pháp ở bất kỳ quốc gia nào trên thế giới, do đó cho phép nhập khẩu song song hàng chính hãng."
  },
  {
    "id": "q-tnb-p1-47",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Quyền ưu tiên sáng chế",
    "type": "multiple_choice",
    "lawReference": "Điều 91 Luật SHTT & Công ước Paris",
    "title": "Phần 1 - Câu 47: Thời hạn quyền ưu tiên đối với sáng chế",
    "content": "Một doanh nghiệp nộp đơn đăng ký bằng độc quyền sáng chế tại Nhật Bản vào ngày 1/6/2013. Quyền ưu tiên đối với doanh nghiệp này khi nộp đơn đăng ký bằng độc quyền sáng chế tại Việt Nam sẽ kết thúc",
    "options": [
      "Ngày 1/6/2013",
      "Ngày 30/11/2013",
      "Ngày 28/2/2014",
      "Ngày 31/5/2014"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Điều 91 Luật SHTT và Điều 4 Công ước Paris.",
    "explanation": "Thời hạn hưởng quyền ưu tiên đối với đơn đăng ký sáng chế là 12 tháng kể từ ngày nộp đơn đầu tiên (1/6/2013 + 12 tháng = ngày 31/5/2014 hoặc 1/6/2014)."
  },
  {
    "id": "q-tnb-p1-48",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Quyền của chủ bằng sáng chế",
    "type": "multiple_choice",
    "lawReference": "Điều 123 & Điều 125 Luật SHTT",
    "title": "Phần 1 - Câu 48: Nhận xét đúng về bằng độc quyền sáng chế",
    "content": "Tìm nhận xét ĐÚNG trong số các nhận xét sau:",
    "options": [
      "Bí mật kinh doanh luôn có thể được bảo hộ bởi bằng độc quyền sáng chế",
      "Hiệp ước hợp tác sáng chế (PCT) quy định cơ chế cấp bằng độc quyền sáng chế quốc tế",
      "Tồn tại một bằng độc quyền sáng chế “toàn cầu”",
      "Chủ sở hữu bằng độc quyền sáng chế có quyền ngăn cản người khác sử dụng sáng chế"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Khoản 1 Điều 123 và Khoản 1 Điều 125 Luật SHTT.",
    "explanation": "Bằng độc quyền sáng chế trao cho chủ sở hữu độc quyền sử dụng và quyền cấm người khác sử dụng sáng chế được bảo hộ nếu không có sự đồng ý của mình."
  },
  {
    "id": "q-tnb-p1-49",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Khả năng phân biệt tên thương mại",
    "type": "multiple_choice",
    "lawReference": "Điều 78 Luật SHTT",
    "title": "Phần 1 - Câu 49: Xác định khả năng phân biệt của tên thương mại",
    "content": "Khả năng phân biệt của tên thương mại được xác định",
    "options": [
      "Trong quan hệ với hàng hóa dịch vụ mà doanh nghiệp sản xuất, kinh doanh trên phạm vi lãnh thổ quốc gia",
      "Trong mối quan hệ với các doanh nghiệp thuộc lĩnh vực và địa bàn kinh doanh",
      "Trong phạm vi lãnh thổ quốc gia",
      "Trong mối quan hệ với các doanh nghiệp trên cùng địa bàn kinh doanh"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điều 78 Luật SHTT.",
    "explanation": "Tên thương mại được coi là có khả năng phân biệt nếu không trùng hoặc tương tự gây nhầm lẫn với tên thương mại của chủ thể khác trong cùng lĩnh vực và địa bàn kinh doanh."
  },
  {
    "id": "q-tnb-p1-50",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Phạm vi bí mật kinh doanh",
    "type": "multiple_choice",
    "lawReference": "Điều 84 & Điều 85 Luật SHTT",
    "title": "Phần 1 - Câu 50: Bí mật kinh doanh theo Luật SHTT 2005",
    "content": "Bí mật kinh doanh được bảo hộ theo Luật SHTT 2005 bao gồm:",
    "options": [
      "Những thông tin bí mật tạo lợi thế kinh doanh cho người sử dụng và được bảo mật bởi chủ sở hữu",
      "Những thông tin bí mật tạo lợi thế kinh doanh cho người sử dụng và được bảo mật bởi chủ sở hữu, bí mật về nhân thân và bí mật quản lý nhà nước",
      "Những thông tin bí mật tạo lợi thế cho người sử dụng và được bảo mật bởi chủ sở hữu."
    ],
    "correctOptionIndex": 0,
    "legalGround": "Điều 84 và Điều 85 Luật SHTT 2005.",
    "explanation": "Bí mật kinh doanh là thông tin thu được từ hoạt động đầu tư tài chính, trí tuệ, chưa bị bộc lộ và có khả năng sử dụng trong kinh doanh tạo lợi thế kinh doanh. Luật loại trừ các thông tin về bí mật nhân thân, quản lý nhà nước, quốc phòng an ninh."
  },
  {
    "id": "q-tnb-p2-01",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Xác lập quyền SHTT",
    "type": "multiple_choice",
    "lawReference": "Khoản 3 Điều 6 Luật SHTT",
    "title": "Phần 2 - Câu 1: Quyền SHTT bảo hộ không phụ thuộc thủ tục đăng ký",
    "content": "Quyền sở hữu trí tuệ nào sau đây được bảo hộ không phụ thuộc vào thủ tục đăng ký và cấp văn bằng?",
    "options": [
      "Sáng chế",
      "Kiểu dáng công nghiệp",
      "Nhãn hiệu",
      "Bí mật kinh doanh"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Điểm c Khoản 3 Điều 6 Luật SHTT.",
    "explanation": "Quyền sở hữu công nghiệp đối với bí mật kinh doanh được xác lập tự động trên cơ sở có được một cách hợp pháp thông tin bí mật và thực hiện việc bảo mật thông tin đó, không phụ thuộc vào thủ tục đăng ký tại cơ quan nhà nước."
  },
  {
    "id": "q-tnb-p2-02",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Đối tượng không thuộc phạm vi bản quyền",
    "type": "multiple_choice",
    "lawReference": "Khoản 2 Điều 15 Luật SHTT",
    "title": "Phần 2 - Câu 2: Đối tượng không được bảo hộ quyền tác giả",
    "content": "Đối tượng nào sau đây không được bảo hộ quyền tác giả:",
    "options": [
      "Trò chơi dân gian",
      "Phần mềm điều khiển hoạt động xe điện",
      "Văn bản quy phạm pháp luật",
      "Bản tin thời sự"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Khoản 2 Điều 15 Luật SHTT.",
    "explanation": "Văn bản quy phạm pháp luật, văn bản hành chính, văn bản khác thuộc lĩnh vực tư pháp và bản dịch chính thức của văn bản đó không thuộc phạm vi bảo hộ quyền tác giả."
  },
  {
    "id": "q-tnb-p2-03",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Quyền nhân thân không gắn với tài sản",
    "type": "multiple_choice",
    "lawReference": "Khoản 1 Điều 27 Luật SHTT",
    "title": "Phần 2 - Câu 3: Thời hạn bảo hộ quyền nhân thân không gắn với tài sản",
    "content": "Một bộ phim tài liệu được định hình vào năm 2007 và được công bố lần đầu vào năm 2017. Xác định thời hạn bảo hộ quyền nhân thân không gắn với tài sản của tác giả?",
    "options": [
      "Thời hạn bảo hộ quyền nhân thân không gắn với tài sản của tác giả là 100 năm, kể từ năm 2007",
      "Vô thời hạn",
      "Thời hạn bảo hộ quyền nhân thân không gắn với tài sản của tác giả là 75 năm, kể từ năm 2017",
      "Bảo hộ suốt cuộc đời tác giả cộng thêm 50 năm tiếp theo năm tác giả mất."
    ],
    "correctOptionIndex": 1,
    "legalGround": "Khoản 1 Điều 27 Luật SHTT.",
    "explanation": "Quyền nhân thân quy định tại các khoản 1, 2 và 4 Điều 19 (đặt tên cho tác phẩm, đứng tên thật hoặc bút danh, bảo vệ sự toàn vẹn của tác phẩm) được bảo hộ vô thời hạn."
  },
  {
    "id": "q-tnb-p2-04",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Thời điểm kết thúc bảo hộ quyền tác giả",
    "type": "multiple_choice",
    "lawReference": "Điều 27 Luật SHTT",
    "title": "Phần 2 - Câu 4: Thời điểm kết thúc bảo hộ đối với truyện ngắn",
    "content": "Một truyện ngắn được công bố lần đầu vào ngày 15/6/2012 và tác giả truyện ngắn mất vào ngày 20/2/2016. Xác định thời điểm kết thúc bảo hộ quyền nhân thân không gắn với tài sản và quyền tài sản?",
    "options": [
      "Không có thời điểm kết thúc",
      "Thời điểm kết thúc bảo hộ là 24 giờ ngày 31/12/2066",
      "Thời điểm kết thúc bảo hộ là 24 giờ ngày 31/12/2081",
      "Cả A, B, C đều sai"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Khoản 1 & Khoản 2 Điều 27 Luật SHTT.",
    "explanation": "Quyền nhân thân không gắn với tài sản được bảo hộ vô thời hạn (không có thời điểm kết thúc), trong khi quyền tài sản kết thúc vào 24 giờ ngày 31/12/2066 (50 năm sau năm tác giả mất). Vì câu hỏi gộp cả hai loại quyền có thời hạn khác nhau nên các phương án A, B, C đều không chính xác."
  },
  {
    "id": "q-tnb-p2-05",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Quyền đối với giống cây trồng",
    "topic": "Trắc nghiệm B - Điều kiện giống cây trồng",
    "type": "multiple_choice",
    "lawReference": "Điều 158 Luật SHTT",
    "title": "Phần 2 - Câu 5: Nhận định đúng về SHTT",
    "content": "Nhận định nào sau đây là đúng?",
    "options": [
      "Cục Sở hữu trí tuệ là cơ quan tiếp nhận, xử lý đơn và cấp văn bằng bảo hộ đối với các đối tượng quyền sở hữu trí tuệ.",
      "Trích dẫn tác phẩm mà không làm sai ý tác giả để viết báo, dùng trong ấn phẩm định kỳ là trường hợp sử dụng tác phẩm đã công bố không xin phép nhưng phải trả tiền nhuận bút, thù lao.",
      "Sửa chữa, nâng cấp chương trình máy tính mà không được phép của tác giả, chủ sở hữu là hành vi xâm phạm quyền tác giả.",
      "Giống cây trồng có tính mới, tính đồng nhất, tính khác biệt, tính ổn định và tên phù hợp thì sẽ được bảo hộ khi có yêu cầu."
    ],
    "correctOptionIndex": 3,
    "legalGround": "Điều 158 Luật SHTT.",
    "explanation": "Giống cây trồng được bảo hộ nếu có tính mới, tính khác biệt, tính đồng nhất, tính ổn định và có tên phù hợp. (A sai vì Cục SHTT không cấp bằng giống cây trồng/quyền tác giả; B sai vì trích dẫn hợp lý không phải trả nhuận bút; C sai vì làm bản sao lưu/sửa lỗi theo luật định được cho phép)."
  },
  {
    "id": "q-tnb-p2-06",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Phản đối đơn sáng chế",
    "type": "multiple_choice",
    "lawReference": "Điểm a Khoản 1 Điều 112a Luật SHTT",
    "title": "Phần 2 - Câu 6: Thời hạn phản đối đơn đăng ký sáng chế",
    "content": "Thời hạn để người thứ ba phản đối đơn đăng ký sáng chế trước ngày ra quyết định cấp văn bằng bảo hộ là:",
    "options": [
      "Bốn tháng kể từ ngày đơn đăng ký sáng chế được công bố",
      "Chín tháng kể từ ngày đơn đăng ký sáng chế được công bố",
      "Năm tháng kể từ ngày đơn đăng ký sáng chế được công bố",
      "Ba tháng kể từ ngày đơn đăng ký sáng chế được công bố"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điểm a Khoản 1 Điều 112a Luật SHTT 2005 (sửa đổi, bổ sung 2022).",
    "explanation": "Người thứ ba có quyền phản đối việc cấp văn bằng bảo hộ trong thời hạn 09 tháng kể từ ngày đơn đăng ký sáng chế được công bố."
  },
  {
    "id": "q-tnb-p2-07",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Cấm chuyển giao quyền SHTT",
    "type": "multiple_choice",
    "lawReference": "Khoản 2 Điều 139 & Điều 142 Luật SHTT",
    "title": "Phần 2 - Câu 7: Đối tượng không được phép chuyển giao",
    "content": "Đối tượng nào sau đây không được phép chuyển giao?",
    "options": [
      "Quyền tác giả",
      "Quyền sử dụng sáng chế",
      "Quyền sử dụng chỉ dẫn địa lý",
      "Quyền sử dụng nhãn hiệu tập thể"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Khoản 2 Điều 139 và Điều 142 Luật SHTT.",
    "explanation": "Quyền đối với chỉ dẫn địa lý thuộc sở hữu toàn dân do Nhà nước đại diện quản lý, quyền sử dụng chỉ dẫn địa lý không được chuyển giao dưới bất kỳ hình thức nào."
  },
  {
    "id": "q-tnb-p2-08",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Tác giả tác phẩm",
    "type": "multiple_choice",
    "lawReference": "Điều 12a Luật SHTT",
    "title": "Phần 2 - Câu 8: Nhận định đúng về quyền tác giả",
    "content": "Nhận định nào sau đây là đúng?",
    "options": [
      "Sao chép bản ghi âm, ghi hình mà không xin phép chủ sở hữu là hành vi xâm phạm quyền liên quan đến quyền tác giả",
      "Thời hạn bảo hộ giải pháp hữu ích là mười lăm năm kể từ ngày cấp văn bằng bảo hộ.",
      "Nếu nhãn hiệu không được chủ sở hữu sử dụng trong thời hạn năm năm liên tục thì văn bằng bảo hộ nhãn hiệu bị hủy bỏ hiệu lực.",
      "Tác giả của tác phẩm chỉ có thể là cá nhân"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Điều 12a Luật SHTT (sửa đổi bổ sung 2022).",
    "explanation": "Tác giả là người trực tiếp sáng tạo ra tác phẩm, do đó tác giả chỉ có thể là cá nhân (con người cụ thể), tổ chức/pháp nhân chỉ có thể là chủ sở hữu quyền tác giả."
  },
  {
    "id": "q-tnb-p2-09",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Gia hạn hiệu lực sáng chế",
    "type": "multiple_choice",
    "lawReference": "Khoản 2 Điều 93 Luật SHTT",
    "title": "Phần 2 - Câu 9: Nhận định đúng về sáng chế",
    "content": "Nhận định nào sau đây là đúng về sáng chế:",
    "options": [
      "Quyền sở hữu công nghiệp đối với sáng chế chỉ được phát sinh trên cơ sở thủ tục đăng ký",
      "Không ai được sử dụng sáng chế đang được bảo hộ của người khác mà chưa xin phép chủ văn bằng bảo hộ",
      "Bằng độc quyền sáng chế không thể được gia hạn hiệu lực",
      "Chấm dứt văn bằng bảo hộ sáng chế và hủy bỏ hiệu lực của văn bằng bảo hộ sáng chế là giống nhau"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Khoản 2 Điều 93 Luật SHTT.",
    "explanation": "Bằng độc quyền sáng chế có hiệu lực tối đa 20 năm tính từ ngày nộp đơn và không được gia hạn hiệu lực dưới bất kỳ hình thức nào (để thúc đẩy công nghệ đi vào phạm vi công cộng)."
  },
  {
    "id": "q-tnb-p2-10",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Thời hạn bảo hộ phim tài liệu",
    "type": "multiple_choice",
    "lawReference": "Điểm a Khoản 2 Điều 27 Luật SHTT",
    "title": "Phần 2 - Câu 10: Thời hạn bảo hộ phim tài liệu đã công bố",
    "content": "Một bộ phim tài liệu được định hình vào năm 2007 và được công bố lần đầu vào năm 2017. Xác định thời hạn bảo hộ quyền nhân thân gắn với tài sản và quyền tài sản?",
    "options": [
      "Thời hạn bảo hộ quyền nhân thân gắn với tài sản của tác giả và quyền tài sản là 50 năm, kể từ năm 2017",
      "Thời hạn bảo hộ quyền nhân thân gắn với tài sản của tác giả và quyền tài sản là 75 năm, kể từ năm 2017",
      "Thời hạn bảo hộ quyền nhân thân gắn với tài sản của tác giả và quyền tài sản là 50 năm, kể từ năm 2007",
      "Thời hạn bảo hộ quyền nhân thân gắn với tài sản của tác giả và quyền tài sản là 75 năm, kể từ năm 2007"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điểm a Khoản 2 Điều 27 Luật SHTT.",
    "explanation": "Tác phẩm điện ảnh, nhiếp ảnh, mỹ thuật ứng dụng đã công bố có thời hạn bảo hộ quyền tài sản và quyền công bố tác phẩm là 75 năm kể từ khi tác phẩm được công bố lần đầu tiên (năm 2017)."
  },
  {
    "id": "q-tnb-p2-11",
    "chapterId": "ch5",
    "chapterTitle": "Chương 5: Bảo vệ quyền và Xử lý hành vi xâm phạm",
    "topic": "Trắc nghiệm B - Bồi thường thiệt hại tinh thần",
    "type": "multiple_choice",
    "lawReference": "Khoản 2 Điều 205 Luật SHTT",
    "title": "Phần 2 - Câu 11: Mức bồi thường tổn thất tinh thần đối với nhãn hiệu",
    "content": "Theo quy định của Luật SHTT, mức bồi thường tối đa về tinh thần khi xâm phạm quyền sở hữu trí tuệ đối với nhãn hiệu là bao nhiêu?",
    "options": [
      "50.000.000 đồng",
      "100.000.000 đồng",
      "500.000.000 đồng",
      "Cả A, B, C đều sai"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Khoản 2 Điều 205 Luật SHTT.",
    "explanation": "Theo Luật SHTT, tổn thất về tinh thần (tối đa 50 triệu đồng) chỉ áp dụng cho cá nhân tác giả, người biểu diễn khi quyền nhân thân bị xâm phạm. Nhãn hiệu là đối tượng sở hữu công nghiệp của tổ chức/cá nhân chỉ bồi thường thiệt hại về vật chất (tổn thất tài sản, giảm sút lợi nhuận)."
  },
  {
    "id": "q-tnb-p2-12",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Khái niệm nhãn hiệu nổi tiếng",
    "type": "multiple_choice",
    "lawReference": "Khoản 20 Điều 4 Luật SHTT",
    "title": "Phần 2 - Câu 12: Định nghĩa nhãn hiệu nổi tiếng",
    "content": "Luật SHTT quy định nhãn hiệu nổi tiếng như thế nào?",
    "options": [
      "Là nhãn hiệu được người tiêu dùng biết đến rộng rãi trên toàn lãnh thổ Việt Nam.",
      "Là nhãn hiệu được bộ phận công chúng có liên quan biết đến rộng rãi trên lãnh thổ Việt Nam",
      "Là nhãn hiệu được tất cả công chúng trên lãnh thổ Việt Nam biết đến",
      "Cả A, B, C đều đúng"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Khoản 20 Điều 4 Luật SHTT (sửa đổi bổ sung 2022).",
    "explanation": "Theo Luật SHTT sửa đổi 2022: 'Nhãn hiệu nổi tiếng là nhãn hiệu được bộ phận công chúng có liên quan biết đến rộng rãi trên lãnh thổ Việt Nam'."
  },
  {
    "id": "q-tnb-p2-13",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Quy định chung và Đối tượng bảo hộ SHTT",
    "topic": "Trắc nghiệm B - Xác lập quyền không cần văn bằng",
    "type": "multiple_choice",
    "lawReference": "Điều 6 Luật SHTT",
    "title": "Phần 2 - Câu 13: Các đối tượng bảo hộ tự động không cần cấp bằng",
    "content": "Tất cả các đối tượng quyền sở hữu trí tuệ nào sau đây được bảo hộ không phụ thuộc vào thủ tục đăng ký và cấp văn bằng bảo hộ của cơ quan nhà nước có thẩm quyền:",
    "options": [
      "Quyền tác giả, Bí mật kinh doanh, Tên thương mại, Kiểu dáng công nghiệp",
      "Nhãn hiệu, Bí mật kinh doanh, Sáng chế, Tên thương mại",
      "Bí mật kinh doanh, Nhãn hiệu nổi tiếng, Tên thương mại, Quyền tác giả",
      "Tên thương mại, Bí mật kinh doanh, Quyền tác giả, nhãn hiệu"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Điều 6 Luật SHTT.",
    "explanation": "Quyền tác giả (phát sinh khi tác phẩm được sáng tạo), Bí mật kinh doanh (phát sinh khi có thông tin và giữ bí mật), Tên thương mại (phát sinh khi sử dụng hợp pháp), Nhãn hiệu nổi tiếng (xác lập trên cơ sở sử dụng rộng rãi) đều không cần thủ tục cấp văn bằng."
  },
  {
    "id": "q-tnb-p2-14",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Tác phẩm phái sinh",
    "type": "multiple_choice",
    "lawReference": "Khoản 8 Điều 4 Luật SHTT & Nghị định hướng dẫn",
    "title": "Phần 2 - Câu 14: Khái niệm cải biên tác phẩm",
    "content": "[...] là việc sáng tạo ra tác phẩm từ một tác phẩm đã có nhưng có sự thay đổi về nội dung hay hình thức thể hiện, cũng như thêm vào các yếu tố mới so với tác phẩm gốc.",
    "options": [
      "Phóng tác",
      "Chuyển thể",
      "Biên soạn",
      "Cải biên"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Quy định về Tác phẩm phái sinh (Cải biên tác phẩm).",
    "explanation": "Cải biên là hành vi sáng tạo ra tác phẩm dựa trên tác phẩm đã có nhưng có sự thay đổi về nội dung hay hình thức thể hiện, hoặc thêm các yếu tố mới so với tác phẩm gốc."
  },
  {
    "id": "q-tnb-p2-15",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Thẩm quyền cấp văn bằng SHCN",
    "type": "multiple_choice",
    "lawReference": "Điều 11 Luật SHTT & Nghị định Chính phủ",
    "title": "Phần 2 - Câu 15: Thẩm quyền cấp bằng sở hữu công nghiệp",
    "content": "Cơ quan có thẩm quyền cấp văn bằng bảo hộ quyền sở hữu trí tuệ đối với các đối tượng sở hữu công nghiệp là:",
    "options": [
      "Bộ Văn hóa, Thể thao và Du lịch",
      "Cục Sở hữu trí tuệ",
      "Cục Bản quyền tác giả",
      "Thủ tướng Chính phủ"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điều 11 Luật SHTT và Nghị định 65/2023/NĐ-CP.",
    "explanation": "Cục Sở hữu trí tuệ (thuộc Bộ Khoa học và Công nghệ) là cơ quan nhà nước có thẩm quyền tiếp nhận đơn, thẩm định và cấp văn bằng bảo hộ đối với các đối tượng sở hữu công nghiệp."
  },
  {
    "id": "q-tnb-p2-16",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Chủ sở hữu quyền tác giả nước ngoài",
    "type": "multiple_choice",
    "lawReference": "Điều 13 Luật SHTT",
    "title": "Phần 2 - Câu 16: Chủ thể quyền tác giả nước ngoài",
    "content": "Nhận định nào sau đây là đúng?",
    "options": [
      "Tổ chức, cá nhân nước ngoài có thể trở thành chủ sở hữu quyền tác giả khi đáp ứng những điều kiện nhất định",
      "Trong trường hợp có từ hai đơn đăng ký sáng chế trùng nhau có cùng ngày nộp đơn, văn bằng bảo hộ có thể được cấp cho cả các đơn hợp lệ",
      "Theo quy định của Luật Sở hữu trí tuệ, tác phẩm đã kết thúc thời hạn bảo hộ thuộc về Nhà nước",
      "Đơn đăng ký sáng chế không được thẩm định nội dung nếu không có đơn yêu cầu từ người nộp đơn."
    ],
    "correctOptionIndex": 0,
    "legalGround": "Điều 13 Luật SHTT.",
    "explanation": "Tổ chức, cá nhân nước ngoài có thể là tác giả hoặc chủ sở hữu quyền tác giả tại Việt Nam nếu tác phẩm được công bố lần đầu tại VN hoặc được bảo hộ theo các điều ước quốc tế mà VN tham gia."
  },
  {
    "id": "q-tnb-p2-17",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Tác giả và Chủ sở hữu sáng chế",
    "type": "multiple_choice",
    "lawReference": "Điều 86, 93, 122 Luật SHTT",
    "title": "Phần 2 - Câu 17: Tình huống sáng chế máy cắt cỏ của nhân viên",
    "content": "Ông Bình là nhân viên làm việc tại Công ty M. Theo yêu cầu công việc, ông Bình sáng tạo ra máy cắt cỏ với các tính năng vượt trội so với những sản phẩm cùng loại trên thị trường. Ngày 10/02/2020, công ty M nộp đơn đăng ký sáng chế đối với sản phẩm trên và được cấp Bằng độc quyền sáng chế ngày 05/12/2021. Câu nào dưới đây là đúng?\nA. Chỉ có ông Bình là tác giả của sản phẩm máy cắt cỏ nêu trên\nB. Ông Bình và Công ty M đều là tác giả của sản phẩm máy cắt cỏ nêu trên\nC. Thời hạn bảo hộ sáng chế nêu trên là 20 năm, kể từ ngày 10/02/2020\nD. Cả A và C đúng",
    "options": [
      "Chỉ có ông Bình là tác giả của sản phẩm máy cắt cỏ nêu trên",
      "Ông Bình và Công ty M đều là tác giả của sản phẩm máy cắt cỏ nêu trên",
      "Thời hạn bảo hộ sáng chế nêu trên là 20 năm, kể từ ngày 10/02/2020",
      "Cả A và C đúng"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Điều 86 và Điều 93 Luật SHTT.",
    "explanation": "Tác giả chỉ có thể là thể nhân (ông Bình) trực tiếp sáng tạo; Công ty M chỉ là chủ sở hữu quyền đăng ký và văn bằng; Thời hạn bảo hộ sáng chế là 20 năm kể từ ngày nộp đơn hợp lệ (10/02/2020)."
  },
  {
    "id": "q-tnb-p2-18",
    "chapterId": "ch5",
    "chapterTitle": "Chương 5: Bảo vệ quyền và Xử lý hành vi xâm phạm",
    "topic": "Trắc nghiệm B - Yêu cầu bồi thường của pháp nhân",
    "type": "multiple_choice",
    "lawReference": "Điều 202 & Điều 205 Luật SHTT",
    "title": "Phần 2 - Câu 18: Yêu cầu bồi thường danh dự uy tín của công ty",
    "content": "Công ty X có hành vi xâm phạm quyền sở hữu trí tuệ đối với nhãn hiệu của Công ty Y. Hỏi: yêu cầu nào sau đây của công ty Y sẽ không được Tòa án chấp nhận?",
    "options": [
      "Buộc công ty X công khai xin lỗi và đăng cải chính công khai trên 03 tờ báo liên tiếp",
      "Buộc công ty X bồi thường về danh dự, uy tín là 20.000.000 đồng",
      "Buộc công ty X bồi thường tổn thất thực tế gây ra là 100.000.000 đồng",
      "Buộc công ty X trả khoản chi phí thuê luật sư thực tế là 30.000.000 đồng"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điều 202 và Điều 205 Luật SHTT.",
    "explanation": "Doanh nghiệp/pháp nhân chỉ có uy tín thương mại gắn với thiệt hại kinh tế, không có danh dự nhân phẩm cá nhân để yêu cầu bồi thường tổn thất tinh thần 20 triệu đồng theo chế định bồi thường tổn thất tinh thần của thể nhân."
  },
  {
    "id": "q-tnb-p2-19",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Hiệu lực hợp đồng chuyển nhượng SHCN",
    "type": "multiple_choice",
    "lawReference": "Khoản 1 Điều 148 Luật SHTT",
    "title": "Phần 2 - Câu 19: Hiệu lực hợp đồng chuyển nhượng kiểu dáng công nghiệp",
    "content": "Hợp đồng chuyển nhượng quyền sở hữu trí tuệ đối với kiểu dáng công nghiệp:",
    "options": [
      "Có hiệu lực theo sự thỏa thuận của các bên",
      "Chỉ có hiệu lực khi được công chứng, chứng thực",
      "Chỉ có hiệu lực khi đã được đăng ký tại cơ quan quản lý nhà nước về quyền sở hữu công nghiệp",
      "Có hiệu lực theo sự thỏa thuận của các bên; nếu các bên không thỏa thuận thì sẽ có hiệu lực khi đã được đăng ký tại cơ quan quản lý nhà nước về quyền sở hữu công nghiệp"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Khoản 1 Điều 148 Luật SHTT.",
    "explanation": "Hợp đồng chuyển nhượng quyền sở hữu công nghiệp (bao gồm kiểu dáng công nghiệp) chỉ có hiệu lực khi đã được đăng ký tại cơ quan quản lý nhà nước về quyền sở hữu công nghiệp (Cục Sở hữu trí tuệ)."
  },
  {
    "id": "q-tnb-p2-20",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Phản đối kiểu dáng công nghiệp",
    "type": "multiple_choice",
    "lawReference": "Điểm b Khoản 1 Điều 112a Luật SHTT",
    "title": "Phần 2 - Câu 20: Thời hạn phản đối cấp văn bằng kiểu dáng công nghiệp",
    "content": "Nhận định “Thời hạn phản đối việc cấp văn bằng bảo hộ đối với kiểu dáng công nghiệp là bốn tháng kể từ ngày kiểu dáng công nghiệp được công bố” là",
    "options": [
      "Đúng",
      "Sai",
      "Không thể xác định được",
      "Có thể đúng, cũng có thể sai"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Điểm b Khoản 1 Điều 112a Luật SHTT 2005 (sửa đổi, bổ sung 2022).",
    "explanation": "Quy định chính xác tại Điểm b Khoản 1 Điều 112a Luật SHTT sửa đổi 2022: Thời hạn người thứ ba phản đối việc cấp văn bằng đối với kiểu dáng công nghiệp là 04 tháng kể từ ngày đơn được công bố."
  },
  {
    "id": "q-tnb-p2-21",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Hiệu lực bằng độc quyền sáng chế",
    "type": "multiple_choice",
    "lawReference": "Khoản 2 Điều 93 Luật SHTT",
    "title": "Phần 2 - Câu 21: Thời điểm phát sinh và chấm dứt hiệu lực bằng sáng chế",
    "content": "Hiệu lực của Bằng độc quyền sáng chế được quy định:",
    "options": [
      "Bằng độc quyền sáng chế có hiệu lực từ ngày cấp và kéo dài đến hai mươi năm kể từ ngày nộp đơn.",
      "Bằng độc quyền sáng chế có hiệu lực từ ngày nộp đơn và kéo dài đến hai mươi năm kể từ ngày cấp.",
      "Bằng độc quyền sáng chế có hiệu lực từ ngày cấp và kéo dài đến hết hai mươi năm kể từ ngày nộp đơn.",
      "Bằng độc quyền sáng chế có hiệu lực từ ngày nộp đơn và kéo dài đến hết hai mươi năm kể từ ngày cấp."
    ],
    "correctOptionIndex": 2,
    "legalGround": "Khoản 2 Điều 93 Luật SHTT.",
    "explanation": "Luật SHTT quy định nguyên văn: Bằng độc quyền sáng chế có hiệu lực từ ngày cấp và kéo dài đến hết hai mươi năm kể từ ngày nộp đơn."
  },
  {
    "id": "q-tnb-p2-22",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Quy định chung và Đối tượng bảo hộ SHTT",
    "topic": "Trắc nghiệm B - Bản chất quyền SHTT",
    "type": "multiple_choice",
    "lawReference": "Điều 105 & Điều 115 Bộ luật Dân sự 2015",
    "title": "Phần 2 - Câu 22: Nhận định đúng về bản chất tài sản của quyền SHTT",
    "content": "Nhận định nào sau đây là đúng?",
    "options": [
      "Để được bảo hộ quyền sở hữu trí tuệ, các chủ thể phải tiến hành đăng ký bảo hộ tại cơ quan nhà nước có thẩm quyền",
      "Quyền sở hữu trí tuệ là một loại tài sản",
      "Tất cả các quyền sở hữu trí tuệ đều được bảo hộ có thời hạn",
      "Một sản phẩm trí tuệ không thể được bảo hộ bởi nhiều loại quyền sở hữu trí tuệ khác nhau"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điều 105 và Điều 115 Bộ luật Dân sự 2015.",
    "explanation": "Quyền sở hữu trí tuệ là quyền tài sản (vô hình). (A sai vì bản quyền/bí mật kinh doanh không cần đăng ký; C sai vì quyền nhân thân và nhãn hiệu/chỉ dẫn địa lý có thể bảo hộ vô hạn định; D sai vì một sản phẩm có thể được bảo hộ đồng thời bởi nhiều quyền như nhãn hiệu, kiểu dáng, bản quyền)."
  },
  {
    "id": "q-tnb-p2-23",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Thời hạn cấp Giấy chứng nhận bản quyền",
    "type": "multiple_choice",
    "lawReference": "Điều 52 Luật SHTT",
    "title": "Phần 2 - Câu 23: Thời hạn cấp Giấy chứng nhận quyền tác giả",
    "content": "Thời hạn cấp Giấy chứng nhận đăng ký quyền tác giả, Giấy chứng nhận đăng ký quyền liên quan là:",
    "options": [
      "15 ngày kể từ ngày nhận đơn",
      "15 ngày, kể từ ngày nhận đơn hợp lệ",
      "30 ngày, kể từ ngày nhận đơn",
      "30 ngày kể từ ngày nhận đơn hợp lệ"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điều 52 Luật SHTT.",
    "explanation": "Trong thời hạn 15 ngày làm việc, kể từ ngày nhận đơn hợp lệ, cơ quan quản lý nhà nước về quyền tác giả, quyền liên quan có trách nhiệm cấp Giấy chứng nhận đăng ký quyền tác giả, Giấy chứng nhận đăng ký quyền liên quan."
  },
  {
    "id": "q-tnb-p2-24",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Nguyên tắc nộp đơn đầu tiên",
    "type": "multiple_choice",
    "lawReference": "Điều 90 Luật SHTT",
    "title": "Phần 2 - Câu 24: Đối tượng không áp dụng nguyên tắc nộp đơn đầu tiên",
    "content": "Đối tượng nào sau đây không áp dụng nguyên tắc nộp đơn đầu tiên?",
    "options": [
      "Kiểu dáng công nghiệp",
      "Sáng chế",
      "Bí mật kinh doanh",
      "Giống cây trồng"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Điều 90 và Điều 6 Luật SHTT.",
    "explanation": "Bí mật kinh doanh xác lập tự động trên cơ sở bảo mật thông tin thực tế, không qua thủ tục nộp đơn đăng ký nên không áp dụng nguyên tắc nộp đơn đầu tiên (first to file)."
  },
  {
    "id": "q-tnb-p2-25",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Chủ sở hữu chỉ dẫn địa lý Việt Nam",
    "type": "multiple_choice",
    "lawReference": "Khoản 4 Điều 121 Luật SHTT",
    "title": "Phần 2 - Câu 25: Chủ sở hữu chỉ dẫn địa lý Việt Nam",
    "content": "Chủ sở hữu chỉ dẫn địa lý của Việt Nam là:",
    "options": [
      "Nhà nước",
      "Tổ chức, cá nhân tiến hành sản xuất sản phẩm mang chỉ dẫn địa lý tại địa phương tương ứng và đưa sản phẩm đó ra thị trường.",
      "Cả A, B đều đúng",
      "Cả A, B đều sai"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Khoản 4 Điều 121 Luật SHTT.",
    "explanation": "Khoản 4 Điều 121 khẳng định rõ: 'Chủ sở hữu chỉ dẫn địa lý của Việt Nam là Nhà nước. Nhà nước trao quyền sử dụng chỉ dẫn địa lý cho tổ chức, cá nhân tiến hành việc sản xuất sản phẩm mang chỉ dẫn địa lý'."
  },
  {
    "id": "q-tnb-p2-26",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Quyền đối với giống cây trồng",
    "topic": "Trắc nghiệm B - Hiệu lực bằng bảo hộ giống cây trồng",
    "type": "multiple_choice",
    "lawReference": "Khoản 1 & 2 Điều 169 Luật SHTT",
    "title": "Phần 2 - Câu 26: Hiệu lực lãnh thổ của Bằng bảo hộ giống cây trồng",
    "content": "Bằng bảo hộ giống cây trồng:",
    "options": [
      "Có hiệu lực tại địa phương nơi giống cây trồng được bảo hộ",
      "Có hiệu lực trên toàn lãnh thổ Việt Nam",
      "Có hiệu lực kể từ ngày cấp đến hết hai mươi lăm năm",
      "Cả B và C đúng"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Khoản 1 Điều 169 Luật SHTT.",
    "explanation": "Bằng bảo hộ giống cây trồng có hiệu lực trên toàn lãnh thổ Việt Nam. (C không đúng với tất cả vì thời hạn 25 năm chỉ áp dụng cho cây thân gỗ và cây leo; các giống cây trồng khác là 20 năm)."
  },
  {
    "id": "q-tnb-p2-27",
    "chapterId": "ch4",
    "chapterTitle": "Chương 4: Quyền đối với giống cây trồng",
    "topic": "Trắc nghiệm B - Cơ quan tiếp nhận đơn giống cây trồng",
    "type": "multiple_choice",
    "lawReference": "Điều 11 Luật SHTT & Nghị định hướng dẫn",
    "title": "Phần 2 - Câu 27: Đăng ký bảo hộ giống cây trồng",
    "content": "Đăng ký bảo hộ quyền sở hữu trí tuệ đối với giống cây trồng được thực hiện tại:",
    "options": [
      "Cục Trồng trọt thuộc Bộ Nông nghiệp và Phát triển nông thôn",
      "Cục Bản quyền tác giả thuộc Bộ Văn hóa, Thể thao và Du lịch",
      "Cục Sở hữu trí tuệ thuộc Bộ Khoa học và Công nghệ",
      "Có thể thực hiện tại một trong ba cơ quan nêu trên"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Điều 11 Luật SHTT và Nghị định Bộ NN&PTNT.",
    "explanation": "Cục Trồng trọt (thuộc Bộ Nông nghiệp và Phát triển nông thôn) là cơ quan có thẩm quyền tiếp nhận đơn và thực hiện các thủ tục xác lập quyền đối với giống cây trồng."
  },
  {
    "id": "q-tnb-p2-28",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Dấu hiệu âm thanh được bảo hộ",
    "type": "multiple_choice",
    "lawReference": "Điều 72 Luật SHTT",
    "title": "Phần 2 - Câu 28: Đối tượng quyền SHTT theo luật hiện hành",
    "content": "Đâu là đối tượng quyền sở hữu trí tuệ theo pháp luật sở hữu trí tuệ Việt Nam?",
    "options": [
      "Tên miền",
      "Âm thanh",
      "Mùi vị",
      "Cả A, B, C đều sai"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điều 72 Luật SHTT (sửa đổi, bổ sung 2022).",
    "explanation": "Luật SHTT sửa đổi 2022 đã chính thức bổ sung 'dấu hiệu âm thanh thể hiện được dưới dạng đồ họa' là dấu hiệu nhìn thấy được để được bảo hộ làm nhãn hiệu."
  },
  {
    "id": "q-tnb-p2-29",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Thời hạn bảo hộ tác phẩm di cảo",
    "type": "multiple_choice",
    "lawReference": "Khoản 2 Điều 27 Luật SHTT",
    "title": "Phần 2 - Câu 29: Nhận định SAI về quyền SHTT",
    "content": "Nhận định nào sau đây là SAI?",
    "options": [
      "Đối với các chỉ dẫn địa lý của Việt Nam, quyền sử dụng chỉ dẫn địa lý không được chuyển giao.",
      "Nguyên tắc nộp đơn đầu tiên không được áp dụng đối với bí mật kinh doanh",
      "Đơn đăng ký sáng chế không được thẩm định nội dung nếu không có ai yêu cầu thẩm định",
      "Thời hạn bảo hộ tác phẩm di cảo là năm mươi năm kể từ khi tác giả chết"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Điểm b Khoản 2 Điều 27 Luật SHTT.",
    "explanation": "Tác phẩm di cảo có thời hạn bảo hộ là 50 năm kể từ khi tác phẩm được công bố lần đầu tiên, KHÔNG phải kể từ khi tác giả chết. Do đó nhận định D là sai."
  },
  {
    "id": "q-tnb-p2-30",
    "chapterId": "ch5",
    "chapterTitle": "Chương 5: Bảo vệ quyền và Xử lý hành vi xâm phạm",
    "topic": "Trắc nghiệm B - Chế tài hình sự về SHTT",
    "type": "multiple_choice",
    "lawReference": "Điều 225 & Điều 226 Bộ luật Hình sự 2015",
    "title": "Phần 2 - Câu 30: Đối tượng không bị chế tài hình sự",
    "content": "Hành vi xâm phạm đối tượng quyền sở hữu trí tuệ nào sau đây không bị áp dụng chế tài hình sự?",
    "options": [
      "Nhãn hiệu",
      "Chỉ dẫn địa lý",
      "Kiểu dáng công nghiệp",
      "Quyền tác giả"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Điều 225 và Điều 226 BLHS 2015 (sửa đổi 2017).",
    "explanation": "Bộ luật Hình sự Việt Nam hiện hành chỉ xử lý hình sự đối với tội xâm phạm quyền tác giả, quyền liên quan (Đ225) và tội xâm phạm quyền sở hữu công nghiệp đối với Nhãn hiệu và Chỉ dẫn địa lý (Đ226). Kiểu dáng công nghiệp không bị xử lý hình sự."
  },
  {
    "id": "q-tnb-p2-31",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Chấm dứt hiệu lực nhãn hiệu do không sử dụng",
    "type": "multiple_choice",
    "lawReference": "Điểm d Khoản 1 Điều 95 Luật SHTT",
    "title": "Phần 2 - Câu 31: Nhãn hiệu không sử dụng 5 năm liên tục",
    "content": "Trong trường hợp nhãn hiệu không được sử dụng liên tục từ năm năm trở lên thì văn bằng bảo hộ nhãn hiệu sẽ:",
    "options": [
      "Bị hủy bỏ hiệu lực",
      "Bị chấm dứt hiệu lực",
      "Bị thu hồi",
      "Bị chỉnh sửa hiệu lực"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điểm d Khoản 1 Điều 95 Luật SHTT.",
    "explanation": "Văn bằng bảo hộ nhãn hiệu bị chấm dứt toàn bộ hoặc một phần hiệu lực nếu chủ sở hữu nhãn hiệu không sử dụng nhãn hiệu trong thời hạn 05 năm liên tục mà không có lý do chính đáng."
  },
  {
    "id": "q-tnb-p2-32",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Xâm phạm nhãn hiệu nổi tiếng",
    "type": "multiple_choice",
    "lawReference": "Điểm d Khoản 1 Điều 129 Luật SHTT",
    "title": "Phần 2 - Câu 32: Nhận định đúng về hành vi xâm phạm nhãn hiệu",
    "content": "Nhận định nào sau đây là đúng?",
    "options": [
      "Nguyên tắc nộp đơn ưu tiên chỉ áp dụng cho đối tượng quyền sở hữu công nghiệp.",
      "Việc rút đơn đăng ký bảo hộ giống cây trồng phải được thực hiện trước khi công bố đơn.",
      "Không chỉ có những hành vi sử dụng trùng hoặc tương tự với nhãn hiệu được bảo hộ cho hàng hóa, dịch vụ trùng hoặc tương tự hoặc có liên quan tới hàng hóa, dịch vụ mang nhãn hiệu, có khả năng gây nhầm lẫn mới bị coi là hành vi xâm phạm đối với nhãn hiệu.",
      "Khi các điều kiện địa lý tạo nên danh tiếng, chất lượng của sản phẩm mang chỉ dẫn địa lý bị thay đổi làm mất danh tiếng, chất lượng của sản phẩm đó thì văn bằng bảo hộ chỉ dẫn địa lý bị hủy bỏ hiệu lực vì không đáp ứng các điều kiện bảo hộ chỉ dẫn địa lý."
    ],
    "correctOptionIndex": 2,
    "legalGround": "Điểm d Khoản 1 Điều 129 Luật SHTT.",
    "explanation": "Đối với nhãn hiệu nổi tiếng, hành vi sử dụng dấu hiệu trùng hoặc tương tự cho hàng hóa, dịch vụ KHÔNG trùng, KHÔNG tương tự vẫn bị coi là xâm phạm nếu có khả năng gây nhầm lẫn về nguồn gốc hoặc gây ấn tượng sai lệch về mối quan hệ giữa người sử dụng dấu hiệu đó với chủ sở hữu nhãn hiệu nổi tiếng."
  },
  {
    "id": "q-tnb-p2-33",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Xâm phạm bản quyền phần mềm",
    "type": "multiple_choice",
    "lawReference": "Điều 25 & Điều 202 Luật SHTT",
    "title": "Phần 2 - Câu 33: Tình huống sao chép phần mềm dạy học trực tuyến",
    "content": "Ông A là nhân viên làm việc tại Công ty TNHH Toàn Phát. Theo yêu cầu của công ty, ông A viết ra phần mềm Dạy học trực tuyến. Công ty TNHH Toàn Phát tiến hành đăng ký quyền sở hữu trí tuệ đối với phần mềm trên tại cơ quan nhà nước có thẩm quyền và được cấp Giấy chứng nhận đăng ký quyền tác giả. Sau đó, Công ty TNHH Toàn Phát phát hiện phần mềm trên được sử dụng trái phép bởi Công ty CP Huy Hoàng. Cơ quan quản lý hành chính địa phương đã lập biên bản về việc phát hiện trên máy tính của một số nhân viên tại trụ sở Công ty CP Huy Hoàng có sao chép phần mềm này. Hành vi trên đã bị xử phạt vi phạm hành chính. Công ty TNHH Toàn Phát cũng tiến hành khởi kiện Công ty CP Huy Hoàng tại Tòa án. Tại Tòa án, Công ty CP Huy Hoàng trình bày việc sử dụng phần mềm của các nhân viên đơn thuần phục vụ hoạt động học tập chứ không nhằm kinh doanh thương mại, đồng thời hành vi này cũng đã bị xử phạt vi phạm hành chính nên không chấp nhận yêu cầu bồi thường thiệt hại.\nA. Công ty CP Huy Hoàng không xâm phạm quyền sở hữu trí tuệ\nB. Công ty CP Huy Hoàng vi phạm quyền sở hữu trí tuệ nhưng không phải bồi thường thiệt hại vì công ty này đã bị xử phạt vi phạm hành chính\nC. Cả hai lập luận của Công ty CP Huy Hoàng đều không có cơ sở để chấp nhận\nD. Công ty CP Huy Hoàng phải bồi thường 500.000.000 đồng",
    "options": [
      "Công ty CP Huy Hoàng không xâm phạm quyền sở hữu trí tuệ",
      "Công ty CP Huy Hoàng vi phạm quyền sở hữu trí tuệ nhưng không phải bồi thường thiệt hại vì công ty này đã bị xử phạt vi phạm hành chính",
      "Cả hai lập luận của Công ty CP Huy Hoàng đều không có cơ sở để chấp nhận",
      "Công ty CP Huy Hoàng phải bồi thường 500.000.000 đồng"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Điều 25, 28 và Điều 202 Luật SHTT.",
    "explanation": "Thứ nhất, sao chép chương trình máy tính không được áp dụng ngoại lệ sao chép học tập cá nhân theo Điều 25. Thứ hai, trách nhiệm hành chính và trách nhiệm dân sự bồi thường thiệt hại là độc lập, việc bị phạt hành chính không làm chấm dứt nghĩa vụ bồi thường thiệt hại cho chủ sở hữu."
  },
  {
    "id": "q-tnb-p2-34",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Nâng cấp phần mềm máy tính",
    "type": "multiple_choice",
    "lawReference": "Khoản 4 Điều 19 & Điều 22 Luật SHTT",
    "title": "Phần 2 - Câu 34: Tình huống nâng cấp phát triển phần mềm xe điện",
    "content": "Công ty trách nhiệm hữu hạn Omega hoạt động trong lĩnh vực sản xuất và kinh doanh phần mềm máy tính từ năm 2015. Ông Nam và ông Dũng là nhân viên làm việc tại Công ty Omega đã cùng nhau xây dựng ra phần mềm điều khiển hoạt động xe điện, được Công ty đăng ký bảo hộ quyền tác giả tại cơ quan nhà nước có thẩm quyền. Theo đó, ông Nam và ông Dũng được ghi tên là đồng tác giả phần mềm. Các bên thỏa thuận với nhau thống nhất chủ sở hữu quyền tác giả là Công ty Omega và ông Nam. Năm 2020, Công ty Omega phát hiện phần mềm trên được sử dụng trái phép bởi Công ty Delta. Cơ quan hành chính địa phương đã lập biên bản về việc phát hiện trên máy tính của một số nhân viên tại trụ sở Công ty Delta có sao chép phần mềm này. Hành vi trên đã bị xử lý vi phạm hành chính. Công ty Omega khởi kiện Công ty Delta tại Tòa án có thẩm quyền về hành vi xâm phạm quyền sở hữu trí tuệ và yêu cầu bồi thường thiệt hại 100.000.000 đồng do lợi nhuận của công ty bị giảm sút. Tại Tòa, Công ty Delta trình bày việc sử dụng phần mềm của nhân viên đơn thuần phục vụ hoạt động học tập chứ không nhằm kinh doanh thương mại, đồng thời hành vi này cũng đã bị xử phạt vi phạm hành chính nên không chấp nhận yêu cầu bồi thường thiệt hại.\nA. Công ty Delta không có hành vi vi phạm quyền sở hữu trí tuệ của Công ty Omega\nB. Lập luận của Công ty Delta là có cơ sở để chấp nhận\nC. Nếu Công ty Omega có nhu cầu nâng cấp, phát triển phần mềm trên theo hướng mở rộng các module mới, làm thay đổi một phần mềm ban đầu thì Công ty Omega phải xin phép ông Nam và ông Dũng\nD. Nếu Công ty Omega có nhu cầu nâng cấp, phát triển phần mềm trên theo hướng mở rộng các module mới, làm thay đổi một phần mềm ban đầu thì Công ty Omega không phải xin phép ông Nam và ông Dũng, vì công ty Omega là chủ sở hữu quyền tác giả",
    "options": [
      "Công ty Delta không có hành vi vi phạm quyền sở hữu trí tuệ của Công ty Omega",
      "Lập luận của Công ty Delta là có cơ sở để chấp nhận",
      "Nếu Công ty Omega có nhu cầu nâng cấp, phát triển phần mềm trên theo hướng mở rộng các module mới, làm thay đổi một phần mềm ban đầu thì Công ty Omega phải xin phép ông Nam và ông Dũng",
      "Nếu Công ty Omega có nhu cầu nâng cấp, phát triển phần mềm trên theo hướng mở rộng các module mới, làm thay đổi một phần mềm ban đầu thì Công ty Omega không phải xin phép ông Nam và ông Dũng, vì công ty Omega là chủ sở hữu quyền tác giả"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Điều 19 và Điều 22 Luật SHTT.",
    "explanation": "Việc sửa đổi, nâng cấp, làm tác phẩm phái sinh hoặc làm thay đổi mã nguồn phần mềm ảnh hưởng đến quyền nhân thân của tác giả (ông Nam và ông Dũng là đồng tác giả), chủ sở hữu phải thỏa thuận và xin phép tác giả."
  },
  {
    "id": "q-tnb-p2-35",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Hình thức hợp đồng bản quyền",
    "type": "multiple_choice",
    "lawReference": "Điều 46 Luật SHTT",
    "title": "Phần 2 - Câu 35: Hình thức của hợp đồng chuyển nhượng quyền tác giả",
    "content": "Hợp đồng chuyển nhượng quyền tác giả:",
    "options": [
      "Phải thể hiện dưới hình thức văn bản",
      "Có thể thể hiện dưới các hình thức phi văn bản",
      "Chỉ có hiệu lực khi đã được đăng ký với cơ quan nhà nước có thẩm quyền",
      "Phải được công chứng hoặc chứng thực"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Điều 46 Luật SHTT.",
    "explanation": "Khoản 1 Điều 46 Luật SHTT quy định rõ: Hợp đồng chuyển nhượng quyền tác giả, quyền liên quan phải được lập thành văn bản."
  },
  {
    "id": "q-tnb-p2-36",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Tác phẩm di cảo",
    "type": "multiple_choice",
    "lawReference": "Điểm b Khoản 2 Điều 27 Luật SHTT",
    "title": "Phần 2 - Câu 36: Quy định về tác phẩm di cảo",
    "content": "Theo quy định của Luật Sở hữu trí tuệ:\nA. Tác phẩm di cảo là tác phẩm không có tên tác giả khi công bố.\nB. Thời hạn bảo hộ quyền nhân thân không gắn với tài sản đối với tác phẩm di cảo là 50 năm, kể từ khi tác giả chết\nC. Thời hạn bảo hộ quyền nhân thân và quyền tài sản đối với tác phẩm di cảo là 50 năm, kể từ khi tác phẩm được công bố lần đầu tiên\nD. Tác phẩm di cảo là tác phẩm khuyết danh",
    "options": [
      "Tác phẩm di cảo là tác phẩm không có tên tác giả khi công bố.",
      "Thời hạn bảo hộ quyền nhân thân không gắn với tài sản đối với tác phẩm di cảo là 50 năm, kể từ khi tác giả chết",
      "Thời hạn bảo hộ quyền nhân thân và quyền tài sản đối với tác phẩm di cảo là 50 năm, kể từ khi tác phẩm được công bố lần đầu tiên",
      "Tác phẩm di cảo là tác phẩm khuyết danh"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Điểm b Khoản 2 Điều 27 Luật SHTT.",
    "explanation": "Đối với tác phẩm di cảo (tác phẩm được công bố lần đầu sau khi tác giả chết), thời hạn bảo hộ quyền tài sản và quyền công bố là 50 năm kể từ khi tác phẩm được công bố lần đầu tiên."
  },
  {
    "id": "q-tnb-p2-37",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Loại trừ bảo hộ kiểu dáng",
    "type": "multiple_choice",
    "lawReference": "Điều 64 Luật SHTT",
    "title": "Phần 2 - Câu 37: Đối tượng không được bảo hộ kiểu dáng công nghiệp",
    "content": "Đối tượng nào sau đây không được bảo hộ với danh nghĩa kiểu dáng công nghiệp?\nA. Hình dáng bên ngoài của sản phẩm do đặc tính kỹ thuật của sản phẩm bắt buộc phải có;\nB. Hình dáng bên ngoài của công trình xây dựng dân dụng hoặc công nghiệp;\nC. Hình dáng của sản phẩm không nhìn thấy được trong quá trình sử dụng sản phẩm.\nD. Cả A, B, C đều đúng",
    "options": [
      "Hình dáng bên ngoài của sản phẩm do đặc tính kỹ thuật của sản phẩm bắt buộc phải có;",
      "Hình dáng bên ngoài của công trình xây dựng dân dụng hoặc công nghiệp;",
      "Hình dáng của sản phẩm không nhìn thấy được trong quá trình sử dụng sản phẩm.",
      "Cả A, B, C đều đúng"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Điều 64 Luật SHTT.",
    "explanation": "Cả 3 đối tượng trên đều thuộc danh mục loại trừ không được bảo hộ với danh nghĩa kiểu dáng công nghiệp theo Điều 64 Luật SHTT."
  },
  {
    "id": "q-tnb-p2-38",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Quyền được chuyển nhượng",
    "type": "multiple_choice",
    "lawReference": "Khoản 2 Điều 45 Luật SHTT",
    "title": "Phần 2 - Câu 38: Quyền nhân thân duy nhất được chuyển nhượng",
    "content": "Tác giả được chuyển nhượng đối với quyền tác giả nào sau đây?",
    "options": [
      "Đứng tên thật hoặc bút danh trên tác phẩm",
      "Đặt tên cho tác phẩm",
      "Công bố tác phẩm",
      "Cả 3 quyền nêu trên đều được chuyển nhượng"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Khoản 2 Điều 45 Luật SHTT.",
    "explanation": "Tác giả chỉ được chuyển nhượng quyền tài sản và quyền công bố tác phẩm (quyền nhân thân tại Khoản 3 Điều 19). Các quyền nhân thân còn lại (đặt tên, đứng tên, bảo vệ sự toàn vẹn) không được chuyển nhượng."
  },
  {
    "id": "q-tnb-p2-39",
    "chapterId": "ch5",
    "chapterTitle": "Chương 5: Bảo vệ quyền và Xử lý hành vi xâm phạm",
    "topic": "Trắc nghiệm B - Nghĩa vụ chứng minh thiệt hại",
    "type": "multiple_choice",
    "lawReference": "Khoản 1 Điều 205 Luật SHTT",
    "title": "Phần 2 - Câu 39: Nhận định đúng về giải quyết tranh chấp SHTT",
    "content": "Nhận định nào đúng?",
    "options": [
      "Việc xác định nhãn hiệu nổi tiếng không phụ thuộc vào số lượng quốc gia công nhận nhãn hiệu đó là nổi tiếng.",
      "Mức bồi thường chi phí luật sư tối đa trong các tranh chấp về quyền sở hữu trí tuệ là năm mươi triệu đồng",
      "Cục Sở hữu trí tuệ là cơ quan có thẩm quyền cấp Giấy chứng nhận đăng ký quyền tác giả.",
      "Trong trường hợp có yêu cầu bồi thường thiệt hại thì nguyên đơn phải chứng minh thiệt hại thực tế đã xảy ra"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Khoản 1 Điều 205 Luật SHTT.",
    "explanation": "Nguyên đơn yêu cầu Tòa án bồi thường thiệt hại do hành vi xâm phạm quyền SHTT gây ra có nghĩa vụ chứng minh thiệt hại thực tế đã xảy ra và căn cứ xác định mức bồi thường."
  },
  {
    "id": "q-tnb-p2-40",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Thù lao cho tác giả sáng chế",
    "type": "multiple_choice",
    "lawReference": "Điều 135 Luật SHTT",
    "title": "Phần 2 - Câu 40: Mức thù lao trả cho tác giả sáng chế",
    "content": "Mức thù lao chủ sở hữu sáng chế sẽ trả cho tác giả sáng chế là bao nhiêu, nếu sáng chế đó không phải là kết quả của nhiệm vụ khoa học và công nghệ sử dụng ngân sách nhà nước?\nA. Theo thỏa thuận của các bên\nB. 10% lợi nhuận trước thuế mà chủ sở hữu thu được do sử dụng sáng chế\nC. 15% tổng số tiền mà chủ sở hữu nhận được trong mỗi lần nhận tiền thanh toán do chuyển giao quyền sử dụng sáng chế\nD. Cả A, B, C đều đúng",
    "options": [
      "Theo thỏa thuận của các bên",
      "10% lợi nhuận trước thuế mà chủ sở hữu thu được do sử dụng sáng chế",
      "15% tổng số tiền mà chủ sở hữu nhận được trong mỗi lần nhận tiền thanh toán do chuyển giao quyền sử dụng sáng chế",
      "Cả A, B, C đều đúng"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Điều 135 Luật SHTT.",
    "explanation": "Chủ sở hữu và tác giả có quyền thỏa thuận mức thù lao; trường hợp không có thỏa thuận thì mức thù lao được xác định theo luật định: tối thiểu 10% lợi nhuận trước thuế thu được từ sử dụng sáng chế hoặc 15% số tiền thanh toán khi chuyển giao li-xăng."
  },
  {
    "id": "q-tnb-p3-01",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Điều kiện cấp bằng sáng chế",
    "type": "multiple_choice",
    "lawReference": "Khoản 1 Điều 58 Luật SHTT",
    "title": "Phần 3 - Câu 1: Điều kiện bảo hộ Bằng độc quyền sáng chế",
    "content": "Sáng chế được bảo hộ dưới hình thức cấp Bằng độc quyền sáng chế nếu đáp ứng các điều kiện nào sau đây:",
    "options": [
      "Tính mới",
      "Trình độ sáng tạo",
      "Khả năng áp dụng công nghiệp",
      "Cả 3 điều kiện trên"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Khoản 1 Điều 58 Luật SHTT.",
    "explanation": "Sáng chế được bảo hộ dưới hình thức cấp Bằng độc quyền sáng chế nếu đáp ứng đầy đủ 3 điều kiện: Có tính mới, Có trình độ sáng tạo, và Có khả năng áp dụng công nghiệp."
  },
  {
    "id": "q-tnb-p3-02",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Các học thuyết về sáng chế",
    "type": "multiple_choice",
    "lawReference": "Lý luận Sở hữu trí tuệ",
    "title": "Phần 3 - Câu 2: Nhóm học thuyết giải thích việc bảo hộ sáng chế",
    "content": "Nhóm học thuyết nào sau đây giải thích cho việc cần thiết phải bảo hộ các sáng chế?",
    "options": [
      "Thuyết phần thưởng, thuyết khuyến khích, thuyết hợp đồng.",
      "Thuyết bảo hộ, thuyết luật tự nhiên, thuyết báo hiệu.",
      "Thuyết bảo hộ, thuyết phần thưởng, thuyết khuyến khích.",
      "Thuyết bảo hộ, thuyết phần thưởng, thuyết báo hiệu."
    ],
    "correctOptionIndex": 0,
    "legalGround": "Lý luận kinh điển về Sở hữu trí tuệ.",
    "explanation": "Ba học thuyết căn bản giải thích cơ chế bảo hộ sáng chế là: Thuyết phần thưởng (Reward theory), Thuyết khuyến khích đầu tư/nghiên cứu (Incentive theory), và Thuyết hợp đồng bộc lộ thông tin giữa nhà sáng chế và xã hội (Contract theory)."
  },
  {
    "id": "q-tnb-p3-03",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Chuyển giao quyền sử dụng bắt buộc",
    "type": "multiple_choice",
    "lawReference": "Điều 146 Luật SHTT",
    "title": "Phần 3 - Câu 3: Quyền sử dụng sáng chế theo quyết định bắt buộc",
    "content": "Nhận định nào sau đây là đúng:\nA. Người được chuyển giao quyền sử dụng sáng chế theo quyết định của cơ quan nhà nước có thẩm quyền chuyển giao quyền sử dụng đó cho một người khác theo một hợp đồng thứ cấp.\nB. Người được chuyển giao quyền sử dụng không được chuyển nhượng quyền đó cho người khác kể cả trường hợp chuyển nhượng cùng với cơ sở kinh doanh của mình.\nC. Quyền sử dụng sáng chế được chuyển giao theo quyết định của cơ quan nhà nước có thẩm quyền thuộc dạng không độc quyền.\nD. Cả 3 đáp án đều đúng.",
    "options": [
      "Người được chuyển giao quyền sử dụng sáng chế theo quyết định của cơ quan nhà nước có thẩm quyền chuyển giao quyền sử dụng đó cho một người khác theo một hợp đồng thứ cấp.",
      "Người được chuyển giao quyền sử dụng không được chuyển nhượng quyền đó cho người khác kể cả trường hợp chuyển nhượng cùng với cơ sở kinh doanh của mình.",
      "Quyền sử dụng sáng chế được chuyển giao theo quyết định của cơ quan nhà nước có thẩm quyền thuộc dạng không độc quyền.",
      "Cả 3 đáp án đều đúng."
    ],
    "correctOptionIndex": 2,
    "legalGround": "Điểm b Khoản 1 Điều 146 Luật SHTT.",
    "explanation": "Quyền sử dụng sáng chế được chuyển giao theo quyết định của cơ quan nhà nước có thẩm quyền (li-xăng bắt buộc) thuộc dạng không độc quyền, và không được chuyển giao quyền sử dụng tiếp cho người khác."
  },
  {
    "id": "q-tnb-p3-04",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Mất tính mới của sáng chế",
    "type": "multiple_choice",
    "lawReference": "Điều 60 Luật SHTT",
    "title": "Phần 3 - Câu 4: Trường hợp sáng chế bị mất tính mới",
    "content": "Tính mới của sáng chế bị mất khi:",
    "options": [
      "Đơn đăng ký sáng chế được nộp khi người trong nhóm nghiên cứu bộc lộ công khai trước đó 11 tháng 5 ngày",
      "Sáng chế được tiết lộ công khai bằng lời nói tại Mỹ trước ngày nộp đơn đăng ký tại Việt Nam",
      "Sáng chế được công khai dưới hình thức văn bản cho từng người trong nhóm nghiên cứu trước ngày nộp đơn đăng ký.",
      "Cả ba đáp án trên đều sai"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Khoản 1 Điều 60 Luật SHTT.",
    "explanation": "Sáng chế bị coi là mất tính mới nếu đã bị bộc lộ công khai dưới hình thức sử dụng, mô tả bằng văn bản hoặc bất kỳ hình thức nào khác ở trong nước hoặc ở nước ngoài trước ngày nộp đơn."
  },
  {
    "id": "q-tnb-p3-05",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Quy định chung và Đối tượng bảo hộ SHTT",
    "topic": "Trắc nghiệm B - Hình thức thể hiện và Nội dung",
    "type": "multiple_choice",
    "lawReference": "Điều 6 & Điều 58 Luật SHTT",
    "title": "Phần 3 - Câu 5: Bản chất bảo hộ của quyền tác giả và sáng chế",
    "content": "Đáp án nào sau đây là đúng:\nA. Quyền tác giả chỉ tập trung bảo hộ hình thức thể hiện của đối tượng được bảo hộ quyền tác giả, không bảo hộ nội dung ý tưởng.\nB. Quyền sáng chế chỉ tập trung bảo hộ nội dung ý tưởng của đối tượng bảo hộ, không bảo hộ hình thức thể hiện\nC. Cả 2 đáp án trên đều sai\nD. Cả 2 đáp án trên đều đúng",
    "options": [
      "Quyền tác giả chỉ tập trung bảo hộ hình thức thể hiện của đối tượng được bảo hộ quyền tác giả, không bảo hộ nội dung ý tưởng.",
      "Quyền sáng chế chỉ tập trung bảo hộ nội dung ý tưởng của đối tượng bảo hộ, không bảo hộ hình thức thể hiện",
      "Cả 2 đáp án trên đều sai",
      "Cả 2 đáp án trên đều đúng"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Nguyên lý bảo hộ của Quyền tác giả và Sáng chế.",
    "explanation": "Quyền tác giả chỉ bảo hộ hình thức biểu đạt (expression), không bảo hộ ý tưởng (idea). Ngược lại, sáng chế bảo hộ bản chất giải pháp kỹ thuật/nội dung ý tưởng kỹ thuật được hiện thực hóa, không phụ thuộc vào từ ngữ diễn đạt."
  },
  {
    "id": "q-tnb-p3-06",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Trình độ sáng tạo của sáng chế",
    "type": "multiple_choice",
    "lawReference": "Điều 61 Luật SHTT",
    "title": "Phần 3 - Câu 6: Tình huống mô hình cầu trượt tự động",
    "content": "Em A học sinh của Trường Trung học phổ thông X đã tham gia cuộc thi khoa học sáng tạo cấp tỉnh. Sản phẩm A đem tới là mô hình “cầu trượt tự động” dành cho trẻ em. Nhờ có sự kết hợp của ròng rọc và các thanh lăn phía trong ròng rọc để tạo bề mặt phẳng, người ngồi phía trên cao sẽ tự động được đưa xuống thấp. Cầu trượt thiết kế với góc 45 độ tạo độ dốc thoải, đảm bảo an toàn cho người chơi. Thầy X cho rằng ròng rọc luôn được dùng để vận chuyển đồ rất hữu ích trong ngành công nông nghiệp. Thầy X dành lời khen cho A đã biết vận dụng sáng tạo ròng rọc để trở thành mô hình trò chơi cho trẻ em. Phương án nào sau đây đúng?\nA. Sáng tạo của A về mô hình trò chơi trẻ em thuộc các đối tượng được bảo hộ dưới danh nghĩa sáng chế.\nB. Giải pháp của A không đảm bảo có trình độ sáng tạo, không được bảo hộ dưới hình thức cấp bằng độc quyền sáng chế.\nC. Tất cả phương án trên sai.\nD. Sáng tạo của A là một phát minh",
    "options": [
      "Sáng tạo của A về mô hình trò chơi trẻ em thuộc các đối tượng được bảo hộ dưới danh nghĩa sáng chế.",
      "Giải pháp của A không đảm bảo có trình độ sáng tạo, không được bảo hộ dưới hình thức cấp bằng độc quyền sáng chế.",
      "Tất cả phương án trên sai.",
      "Sáng tạo của A là một phát minh"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điều 61 Luật SHTT.",
    "explanation": "Giải pháp kỹ thuật của em A chỉ là sự kết hợp cơ học thông thường giữa ròng rọc và thanh lăn dốc, là sự suy diễn hiển nhiên đối với người có hiểu biết trung bình về kỹ thuật, không có bước tiến sáng tạo nên không đáp ứng điều kiện 'Trình độ sáng tạo' để cấp Bằng độc quyền sáng chế."
  },
  {
    "id": "q-tnb-p3-07",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Xâm phạm quyền độc quyền sáng chế",
    "type": "multiple_choice",
    "lawReference": "Điều 125 & Điều 126 Luật SHTT",
    "title": "Phần 3 - Câu 7: Tình huống máy cắt tỉa cây năng lượng mặt trời",
    "content": "Tháng 4/2015, anh Khánh Tú ở Hà Nội phát minh ra loại máy có khả năng cắt tỉa cây cảnh chạy bằng năng lượng mặt trời. Anh đã được cấp bằng sáng chế và phát minh này được bảo hộ tại Việt Nam. Tháng 10/2015, anh Minh ở Kon Tum nhận thấy công việc cắt tỉa cây cảnh mất nhiều thời gian nên đã nghĩ ra ý tưởng chế tạo một chiếc máy để giúp công việc cắt tỉa cây trở nên dễ dàng và nhanh chóng hơn. Sau khi thành công chế tạo một chiếc máy có công dụng cắt tỉa cây cảnh, sử dụng năng lượng mặt trời, anh Minh nhận thấy phát minh của mình rất hữu ích nên đã làm thêm vài chiếc để tặng cho hàng xóm xung quanh. Tuy nhiên, chiếc máy mà anh Minh phát minh giống với sáng chế của anh Tú (hiện đang trong thời hạn bảo hộ tại Việt Nam) mặc dù trước đó anh Minh không hề tham khảo thông tin và biết về sáng chế của Khánh Tú.\nA. Chỉ xâm phạm khi anh Minh bán sản phẩm máy cắt tỉa cây cảnh đó trên thị trường để thu lợi nhuận.\nB. Không xâm phạm vì không biết gì về thông tin sáng chế của Khánh Tú\nC. Chưa đủ căn cứ để xác định anh Minh có xâm phạm hay không\nD. Có xâm phạm quyền sở hữu công nghiệp đối với sáng chế của Khánh Tú",
    "options": [
      "Chỉ xâm phạm khi anh Minh bán sản phẩm máy cắt tỉa cây cảnh đó trên thị trường để thu lợi nhuận.",
      "Không xâm phạm vì không biết gì về thông tin sáng chế của Khánh Tú",
      "Chưa đủ căn cứ để xác định anh Minh có xâm phạm hay không",
      "Có xâm phạm quyền sở hữu công nghiệp đối với sáng chế của Khánh Tú"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Điều 126 Luật SHTT.",
    "explanation": "Bằng độc quyền sáng chế mang lại quyền độc quyền tuyệt đối trên lãnh thổ được bảo hộ. Việc anh Minh tự sản xuất sản phẩm trùng với sáng chế đang được bảo hộ (dù tự nghiên cứu độc lập và đem tặng hàng xóm) vẫn là hành vi xâm phạm quyền SHCN đối với sáng chế của anh Tú."
  },
  {
    "id": "q-tnb-p3-08",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Quyền sở hữu sáng chế tại doanh nghiệp",
    "type": "multiple_choice",
    "lawReference": "Điều 86 Luật SHTT",
    "title": "Phần 3 - Câu 8: Tình huống sữa chua collagen tại công ty cổ phần",
    "content": "Anh A làm ở bộ phận nghiên cứu và phát triển của một công ty cổ phần D chuyên về mỹ phẩm cho phái nữ. Nhiều năm nay, anh vẫn cố gắng để nghiên cứu tìm ra phương pháp giúp cung cấp collagen cho cơ thể sao cho hiệu quả nhất, dễ hấp thụ nhất. Sau nhiều năm nghiên cứu, anh nhận thấy rằng, chỉ chiết xuất các collagen từ tự nhiên rồi đưa trực tiếp vào cơ thể là chưa đủ, bởi collagen là một phân tử lớn, cơ thể rất khó mà hấp thu, từ đó việc cung cấp collagen không hiệu quả. Anh nảy ra ý tưởng gắn collagen vào các vi khuẩn lợi cho sức khoẻ có ở trong sữa chua, làm ra loại sữa chua collagen theo công nghệ đặc biệt của anh. Anh nhờ một người bạn là B đồng nghiệp thiết kế quy trình thử nghiệm để tạo ra một mẫu thử nghiệm. Thử nghiệm thành công, A muốn đăng ký bảo hộ cho sáng chế sữa chua collagen của mình nhưng B không đồng ý. B cho rằng anh cũng có công đóng góp để tạo nên sản phẩm này. Hai bên đã xảy ra tranh chấp. Phát biểu nào sau đây đúng?\nA. A và B có thể coi là đồng sáng chế\nB. Chỉ A là chủ sở hữu sáng chế về sữa chua collagen\nC. A không là chủ sở hữu sáng chế bởi sữa chua collagen không phải đối tượng được bảo hộ sáng chế\nD. A không là chủ sở hữu sáng chế, sáng chế này thuộc về công ty cổ phần nơi làm việc của A.",
    "options": [
      "A và B có thể coi là đồng sáng chế",
      "Chỉ A là chủ sở hữu sáng chế về sữa chua collagen",
      "A không là chủ sở hữu sáng chế bởi sữa chua collagen không phải đối tượng được bảo hộ sáng chế",
      "A không là chủ sở hữu sáng chế, sáng chế này thuộc về công ty cổ phần nơi làm việc của A."
    ],
    "correctOptionIndex": 3,
    "legalGround": "Điều 86 Luật SHTT.",
    "explanation": "Anh A làm việc tại bộ phận R&D của Công ty CP D, sáng chế được tạo ra do thực hiện công việc được giao và sử dụng cơ sở vật chất của công ty. Căn cứ Điều 86, quyền đăng ký và quyền sở hữu sáng chế thuộc về Công ty CP D; anh A là tác giả hưởng quyền nhân thân và nhận thù lao."
  },
  {
    "id": "q-tnb-p3-09",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Trình độ sáng tạo của áo giữ lạnh",
    "type": "multiple_choice",
    "lawReference": "Điều 61 Luật SHTT",
    "title": "Phần 3 - Câu 9: Tình huống chiếc áo bọc đá giữ lạnh",
    "content": "Anh A và anh B cùng làm việc tại một công trường. Trong những ngày hè nóng bức, anh A đã nghĩ ra được một chiếc áo, trong đó có các miếng đá giữ lạnh, giúp cơ thể không bị ảnh hưởng bởi thời tiết. Điểm mấu chốt của sản phẩm này là anh có bọc bên ngoài những miếng đá bằng những miếng khăn ướt sáng màu. Anh A đã tạo ra được một chiếc cho mình và chia sẻ cho anh B cùng biết. Sau một vài tuần, thấy chiếc áo quá tiện lợi, anh B đã gợi ý cho anh A đi đăng ký bằng độc quyền sáng chế để được bảo hộ và tạo thêm lợi nhuận. Vậy gợi ý của anh B có khả thi không?\nA. Không được cấp bằng, vì thiếu tính mới\nB. Không được cấp bằng, vì thiếu tính sáng tạo\nC. Không được cấp bằng, vì thiếu khả năng áp dụng công nghiệp\nD. Được cấp bằng.",
    "options": [
      "Không được cấp bằng, vì thiếu tính mới",
      "Không được cấp bằng, vì thiếu tính sáng tạo",
      "Không được cấp bằng, vì thiếu khả năng áp dụng công nghiệp",
      "Được cấp bằng."
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điều 61 Luật SHTT.",
    "explanation": "Giải pháp bọc đá bằng khăn ướt để giữ mát là kiến thức vật lý phổ thông, hiển nhiên đối với người có hiểu biết trung bình về kỹ thuật, không thể hiện bước tiến sáng tạo (inventive step) nên không đáp ứng điều kiện trình độ sáng tạo để được cấp Bằng độc quyền sáng chế."
  },
  {
    "id": "q-tnb-p3-10",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Rút đơn sáng chế trước khi công bố",
    "type": "multiple_choice",
    "lawReference": "Điều 116 Luật SHTT",
    "title": "Phần 3 - Câu 10: Tình huống rút đơn đăng ký sáng chế máy cắt tỉa",
    "content": "Ngày 16/01/2017 anh A nộp đơn đăng ký độc quyền sáng chế đối với sản phẩm máy cắt tỉa đa năng, trong quá trình thụ lý đơn thì 09/07/2017 anh A rút đơn đăng ký vì cho rằng sáng chế trên có đưa vào sản xuất cũng gây khó khăn vì nguyên liệu đầu vào hạn chế. Ngày 25/12/2017 anh B cũng nghiên cứu và chế tạo thành công máy cắt tỉa đa năng (nghiên cứu độc lập với A). Ngày 10/01/2018 anh B nộp đơn đăng ký tại Cục Sở hữu trí tuệ thì bị người có thẩm quyền của Cục từ chối với lý do sáng chế trên không có tính mới vì anh A đã bộc lộ ngày 16/01/2017. Hãy chọn đáp án đúng:\nA. Việc từ chối của Cục Sở hữu trí tuệ là sai và anh B hoàn toàn được cấp bằng độc quyền sáng chế\nB. Việc từ chối của Cục Sở hữu trí tuệ là đúng vì sản phẩm của anh B không có tính mới\nC. Chưa đủ căn cứ để xác minh sản phẩm của anh B có tính mới hay không\nD. Tất cả đáp án trên đều sai",
    "options": [
      "Việc từ chối của Cục Sở hữu trí tuệ là sai và anh B hoàn toàn được cấp bằng độc quyền sáng chế",
      "Việc từ chối của Cục Sở hữu trí tuệ là đúng vì sản phẩm của anh B không có tính mới",
      "Chưa đủ căn cứ để xác minh sản phẩm của anh B có tính mới hay không",
      "Tất cả đáp án trên đều sai"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Điều 116 Luật SHTT.",
    "explanation": "Đơn của anh A nộp tháng 01/2017 nhưng đã rút đơn vào tháng 07/2017 (trước thời hạn công bố đơn 19 tháng). Theo Điều 116, đơn đăng ký bị rút trước khi công bố coi như chưa từng được nộp và không làm mất tính mới của sáng chế nộp sau của anh B. Việc Cục từ chối đơn của anh B là sai."
  },
  {
    "id": "q-tnb-p4-01",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Ôn tập ngắn",
    "type": "essay",
    "lawReference": "Khoản 2 Điều 93 Luật SHTT",
    "title": "Phần 4 - Câu 1: Hiệu lực Bằng độc quyền sáng chế",
    "content": "Bằng độc quyền sáng chế có hiệu lực từ ngày cấp đến?",
    "modelAnswer": "Bằng độc quyền sáng chế có hiệu lực từ ngày cấp và kéo dài đến hết hai mươi (20) năm kể từ ngày nộp đơn (Khoản 2 Điều 93 Luật SHTT 2005 sửa đổi 2022).",
    "evaluationCriteria": {
      "legalBasis": "Khoản 2 Điều 93 Luật SHTT",
      "reasoning": "Phân tích chính xác căn cứ pháp lý và bản chất đối tượng bảo hộ theo Luật SHTT.",
      "conclusion": "Đưa ra câu trả lời đầy đủ, chính xác, viện dẫn quy định cụ thể."
    },
    "legalGround": "Khoản 2 Điều 93 Luật SHTT.",
    "explanation": "Bằng độc quyền sáng chế có hiệu lực từ ngày cấp văn bằng và kéo dài đến hết 20 năm kể từ ngày nộp đơn hợp lệ."
  },
  {
    "id": "q-tnb-p4-02",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Quy định chung và Đối tượng bảo hộ SHTT",
    "topic": "Trắc nghiệm B - Ôn tập ngắn",
    "type": "essay",
    "lawReference": "Điều 1 Luật SHTT & Mục đích lập pháp",
    "title": "Phần 4 - Câu 2: Mục đích bảo hộ SHTT",
    "content": "Bảo hộ SHTT nhằm?",
    "modelAnswer": "Bảo hộ SHTT nhằm: (1) Khuyến khích, thúc đẩy hoạt động đổi mới sáng tạo và đầu tư phát triển khoa học công nghệ, văn học nghệ thuật; (2) Bảo vệ quyền và lợi ích hợp pháp của tác giả, chủ sở hữu; (3) Cân bằng lợi ích giữa chủ thể nắm giữ quyền và lợi ích công cộng của xã hội trong việc tiếp cận tri thức và thông tin.",
    "evaluationCriteria": {
      "legalBasis": "Điều 1 Luật SHTT & Mục đích lập pháp",
      "reasoning": "Phân tích chính xác căn cứ pháp lý và bản chất đối tượng bảo hộ theo Luật SHTT.",
      "conclusion": "Đưa ra câu trả lời đầy đủ, chính xác, viện dẫn quy định cụ thể."
    },
    "legalGround": "Nguyên tắc cân bằng lợi ích trong Luật SHTT.",
    "explanation": "Mục đích cốt lõi là bảo vệ quyền lợi của người sáng tạo đồng thời bảo đảm lợi ích của xã hội trong việc khai thác tri thức và phát triển thị trường cạnh tranh lành mạnh."
  },
  {
    "id": "q-tnb-p4-03",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Ôn tập ngắn",
    "type": "essay",
    "lawReference": "Khoản 3 Điều 6 & Điều 75 Luật SHTT",
    "title": "Phần 4 - Câu 3: Thời hạn bảo hộ nhãn hiệu nổi tiếng",
    "content": "Thời hạn bảo hộ nhãn hiệu nổi tiếng?",
    "modelAnswer": "Thời hạn bảo hộ nhãn hiệu nổi tiếng là vô hạn định, tồn tại chừng nào nhãn hiệu đó còn duy trì được danh tiếng và tính chất nổi tiếng được bộ phận công chúng có liên quan biết đến rộng rãi theo quy định tại Điều 75 Luật SHTT.",
    "evaluationCriteria": {
      "legalBasis": "Khoản 3 Điều 6 & Điều 75 Luật SHTT",
      "reasoning": "Phân tích chính xác căn cứ pháp lý và bản chất đối tượng bảo hộ theo Luật SHTT.",
      "conclusion": "Đưa ra câu trả lời đầy đủ, chính xác, viện dẫn quy định cụ thể."
    },
    "legalGround": "Điều 6 và Điều 75 Luật SHTT.",
    "explanation": "Quyền đối với nhãn hiệu nổi tiếng phát sinh trên cơ sở sử dụng và được bảo hộ không xác định thời hạn miễn là nhãn hiệu vẫn giữ được vị thế nổi tiếng trên thị trường."
  },
  {
    "id": "q-tnb-p4-04",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Ôn tập ngắn",
    "type": "essay",
    "lawReference": "Điều 26.3 Hiệp định TRIPS",
    "title": "Phần 4 - Câu 4: Thời hạn bảo hộ kiểu dáng theo TRIPS",
    "content": "Theo Hiệp định TRIPS, kiểu dáng công nghiệp được bảo hộ trong thời gian bao lâu?",
    "modelAnswer": "Theo Điều 26 Khoản 3 Hiệp định TRIPS (Trade-Related Aspects of Intellectual Property Rights), thời hạn bảo hộ tối thiểu đối với kiểu dáng công nghiệp là ít nhất mười (10) năm.",
    "evaluationCriteria": {
      "legalBasis": "Điều 26.3 Hiệp định TRIPS",
      "reasoning": "Phân tích chính xác căn cứ pháp lý và bản chất đối tượng bảo hộ theo Luật SHTT.",
      "conclusion": "Đưa ra câu trả lời đầy đủ, chính xác, viện dẫn quy định cụ thể."
    },
    "legalGround": "Điều 26.3 Hiệp định TRIPS.",
    "explanation": "TRIPS quy định chuẩn mực tối thiểu bắt buộc các quốc gia thành viên WTO phải dành thời hạn bảo hộ kiểu dáng công nghiệp tối thiểu 10 năm."
  },
  {
    "id": "q-tnb-p4-05",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Ôn tập ngắn",
    "type": "essay",
    "lawReference": "Điều 14, 58, 63, 72 Luật SHTT",
    "title": "Phần 4 - Câu 5: Các hình thức bảo hộ bề ngoài chiếc xe đặc biệt",
    "content": "Ông A có chiếc xe có bề ngoài đặc biệt. Hỏi ngoài đăng ký bảo hộ kiểu dáng công nghiệp ra còn có thể bảo hộ bằng gì?",
    "modelAnswer": "Ngoài đăng ký bảo hộ Kiểu dáng công nghiệp, ông A còn có thể: (1) Đăng ký bảo hộ Nhãn hiệu phi truyền thống (nhãn hiệu hình thể 3D); (2) Bảo hộ Quyền tác giả đối với tác phẩm mỹ thuật ứng dụng (áp dụng tự động không cần cấp bằng); (3) Bảo hộ theo quy định chống cạnh tranh không lành mạnh nếu bề ngoài xe đã tạo nên dấu hiệu thương mại nhận diện riêng biệt.",
    "evaluationCriteria": {
      "legalBasis": "Điều 14, 58, 63, 72 Luật SHTT",
      "reasoning": "Phân tích chính xác căn cứ pháp lý và bản chất đối tượng bảo hộ theo Luật SHTT.",
      "conclusion": "Đưa ra câu trả lời đầy đủ, chính xác, viện dẫn quy định cụ thể."
    },
    "legalGround": "Điều 14, Điều 72 và Điều 130 Luật SHTT.",
    "explanation": "Hình thức bên ngoài đặc thù của sản phẩm có thể được bảo hộ đồng thời hoặc đan xen dưới các hình thức: Tác phẩm mỹ thuật ứng dụng (bản quyền), Nhãn hiệu 3 chiều, hoặc Chống cạnh tranh không lành mạnh."
  },
  {
    "id": "q-tnb-p4-06",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Ôn tập ngắn",
    "type": "essay",
    "lawReference": "Điều 22 Luật SHTT & Hiệp định TRIPS",
    "title": "Phần 4 - Câu 6: Chế độ bảo hộ chương trình máy tính",
    "content": "Chương trình máy tính được bảo hộ như?",
    "modelAnswer": "Chương trình máy tính được bảo hộ như tác phẩm văn học theo quy định của pháp luật về quyền tác giả (Điều 22 Luật SHTT và Điều 10 Hiệp định TRIPS), dù được thể hiện dưới dạng mã nguồn (source code) hay mã máy (object code).",
    "evaluationCriteria": {
      "legalBasis": "Điều 22 Luật SHTT & Hiệp định TRIPS",
      "reasoning": "Phân tích chính xác căn cứ pháp lý và bản chất đối tượng bảo hộ theo Luật SHTT.",
      "conclusion": "Đưa ra câu trả lời đầy đủ, chính xác, viện dẫn quy định cụ thể."
    },
    "legalGround": "Điều 22 Luật SHTT và Điều 10 Hiệp định TRIPS.",
    "explanation": "Pháp luật Việt Nam và quốc tế bảo hộ chương trình máy tính dưới chế định Quyền tác giả tương tự như tác phẩm văn học."
  },
  {
    "id": "q-tnb-p4-07",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Ôn tập ngắn",
    "type": "essay",
    "lawReference": "Nguyên tắc lãnh thổ trong quyền SHTT",
    "title": "Phần 4 - Câu 7: Sản xuất thiết bị dựa trên thiết bị nước khác",
    "content": "Công dân nước A sản xuất một thiết bị, công dân nước B sản xuất dựa trên thiết bị đó được không?",
    "modelAnswer": "Được, nếu sáng chế/kiểu dáng của thiết bị đó chưa được đăng ký bảo hộ tại nước B (theo nguyên tắc lãnh thổ của quyền sở hữu trí tuệ). Tuy nhiên, nếu công dân nước A đã nộp đơn và được cấp văn bằng bảo hộ tại nước B (hoặc đang trong thời hạn quyền ưu tiên), thì hành vi của công dân nước B bị coi là xâm phạm quyền SHTT nếu không được phép của công dân nước A.",
    "evaluationCriteria": {
      "legalBasis": "Nguyên tắc lãnh thổ trong quyền SHTT",
      "reasoning": "Phân tích chính xác căn cứ pháp lý và bản chất đối tượng bảo hộ theo Luật SHTT.",
      "conclusion": "Đưa ra câu trả lời đầy đủ, chính xác, viện dẫn quy định cụ thể."
    },
    "legalGround": "Nguyên tắc bảo hộ theo lãnh thổ (Territoriality principle).",
    "explanation": "Quyền sở hữu công nghiệp chỉ phát sinh hiệu lực trong phạm vi lãnh thổ quốc gia cấp văn bằng bảo hộ. Nếu không đăng ký bảo hộ tại nước B, công chúng tại nước B có quyền tự do khai thác."
  }
];
