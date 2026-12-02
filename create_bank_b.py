# Script to generate src/data/questionBankB.ts with full questions from user's PDF
import json

questions = []

# ==================== PHẦN 1: ĐỀ CƯƠNG 50 CÂU ====================
# Q1
questions.append({
    "id": "q-tnb-p1-01",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Giải pháp kỹ thuật",
    "type": "multiple_choice",
    "lawReference": "Điều 58 & Điều 84 Luật SHTT",
    "title": "Phần 1 - Câu 1: Bảo hộ giải pháp kỹ thuật",
    "content": "Một giải pháp kỹ thuật có thể được bảo vệ bởi",
    "options": [
        "Bằng độc quyền sáng chế, quyền SHCN đối với nhãn hiệu, quyền SHCN đối với kiểu dáng công nghiệp",
        "Bằng độc quyền sáng chế, bằng độc quyền giải pháp hữu ích, quyền SHCN đối với bí mật thương mại",
        "Bằng độc quyền sáng chế, bằng độc quyền giải pháp hữu ích, quyền SHCN đối kiểu dáng công nghiệp"
    ],
    "correctOptionIndex": 1,
    "legalGround": "Điều 58 (Sáng chế/Giải pháp hữu ích) và Điều 84 (Bí mật kinh doanh/bí mật thương mại) Luật SHTT.",
    "explanation": "Giải pháp kỹ thuật có thể được bảo hộ dưới hình thức Bằng độc quyền sáng chế, Bằng độc quyền giải pháp hữu ích hoặc được bảo hộ dưới dạng Bí mật kinh doanh/bí mật thương mại nếu đáp ứng các điều kiện giữ bí mật."
})

# Q2
questions.append({
    "id": "q-tnb-p1-02",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Điều ước quốc tế về Nhãn hiệu",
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
    "legalGround": "Hệ thống Madrid về đăng ký quốc tế nhãn hiệu.",
    "explanation": "Hệ thống Madrid (Thỏa ước và Nghị định thư Madrid) nhằm tạo ra cơ chế một cửa nộp đơn quốc tế tập trung, giúp người nộp đơn đơn giản hóa thủ tục và giảm chi phí đăng ký nhãn hiệu tại nhiều quốc gia thành viên, chứ không cấp bằng nhãn hiệu có giá trị toàn cầu tự động."
})

# Q3
questions.append({
    "id": "q-tnb-p1-03",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Quy định chung và Đối tượng bảo hộ SHTT",
    "topic": "Trắc nghiệm B - Mục đích bảo hộ SHTT",
    "type": "multiple_choice",
    "lawReference": "Lý luận pháp luật SHTT & Hiến pháp",
    "title": "Phần 1 - Câu 3: Mục đích cơ chế bảo hộ pháp lý quyền SHTT",
    "content": "Mục đích cơ bản của việc đưa ra cơ chế bảo hộ pháp lý đối với quyền SHTT là",
    "options": [
        "Khuyến khích việc tiếp cận với tri thức và thông tin",
        "Khuyến khích đầu tư cho các hoạt động sáng tạo",
        "Cân bằng giữa việc khuyến khích đầu tư cho các hoạt động sáng tạo và gia tăng tiếp cận với tri thức và thông tin",
        "Tạo ra một thị trường cạnh tranh hoàn hảo"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Nguyên tắc cân bằng lợi ích trong pháp luật SHTT.",
    "explanation": "Mục đích cốt lõi của pháp luật SHTT là thiết lập sự cân bằng hài hòa giữa việc trao quyền độc quyền có thời hạn nhằm khuyến khích đầu tư sáng tạo với việc bảo đảm lợi ích của xã hội trong việc tiếp cận tri thức, thông tin và công nghệ."
})

# Q4
questions.append({
    "id": "q-tnb-p1-04",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Hiệp ước PCT",
    "type": "multiple_choice",
    "lawReference": "Hiệp ước hợp tác về sáng chế (PCT)",
    "title": "Phần 1 - Câu 4: Nhận định về Hiệp ước PCT",
    "content": "Tìm nhận định ĐÚNG trong các nhận định sau:",
    "options": [
        "Hiệp ước hợp tác về bằng độc quyền sáng chế (PCT) không cấp bằng độc quyền sáng chế.",
        "Hiệp ước hợp tác về bằng độc quyền sáng chế (PCT) cấp bằng độc quyền sáng chế có giá trị toàn cầu.",
        "Hiệp ước hợp tác về bằng độc quyền sáng chế (PCT) đảm bảo cho chủ sở hữu sáng chế được cấp bằng độc quyền tại tất cả các quốc gia chỉ định"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Hiệp ước PCT (Patent Cooperation Treaty).",
    "explanation": "Hiệp ước PCT chỉ cung cấp quy trình nộp đơn, tra cứu và đánh giá sơ bộ quốc tế; PCT KHÔNG trực tiếp cấp bằng sáng chế. Thẩm quyền quyết định cấp bằng độc quyền sáng chế thuộc về cơ quan sở hữu trí tuệ của từng quốc gia được chỉ định trong giai đoạn quốc gia."
})

# Q5
questions.append({
    "id": "q-tnb-p1-05",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Cạn quyền phân phối",
    "type": "multiple_choice",
    "lawReference": "Khoản 1 Điều 20 & Điều 28 Luật SHTT",
    "title": "Phần 1 - Câu 5: Giới hạn quyền phân phối của tác giả",
    "content": "Một tác giả tìm thấy một quyển sách mà ông viết trong một cửa hàng sách cũ. Cuốn sách này hiện nay không còn được in nữa. Trong trường hợp nào trong số các trường hợp sau đây, tác giả này sẽ KHÔNG có cơ hội buộc tội chủ cửa hàng đã xâm phạm quyền phân phối của ông",
    "options": [
        "Đây là một cuốn sách mà ông đã ký tặng cho một người hâm mộ tại buổi giới thiệu khi cuốn sách vừa xuất bản",
        "Đây là bản thảo viết tay mà tác giả nghĩ đã bị mất",
        "Đây là một cuốn sách xuất bản trái phép",
        "Đây là một bản copy cuốn sách để lưu ở thư viện, được thủ thư bán ra thị trường"
    ],
    "correctOptionIndex": 0,
    "legalGround": "Nguyên tắc cạn quyền phân phối (First-sale doctrine / Exhaustion of rights).",
    "explanation": "Khi tác giả đã tự nguyện tặng bản sách hợp pháp cho người hâm mộ, quyền phân phối của tác giả đối với bản sách cụ thể đó đã bị cạn quyền (exhaustion). Người nhận quà hoặc chủ tiệm sách cũ có quyền bán lại bản sách gốc hợp pháp đó mà không xâm phạm quyền phân phối của tác giả."
})

# Q6
questions.append({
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
    "explanation": "Giấy chứng nhận đăng ký nhãn hiệu có hiệu lực 10 năm kể từ ngày nộp đơn và có thể gia hạn liên tiếp nhiều lần, mỗi lần 10 năm không hạn chế số lần gia hạn (có thể bảo hộ vô hạn định miễn là nộp phí gia hạn định kỳ)."
})

# Q7
questions.append({
    "id": "q-tnb-p1-07",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Bảo hộ Nhãn hiệu nổi tiếng",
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
    "explanation": "Quyền sở hữu công nghiệp đối với nhãn hiệu nổi tiếng được xác lập trên cơ sở thực tiễn sử dụng rộng rãi và uy tín trên thị trường mà không phụ thuộc vào thủ tục đăng ký văn bằng bảo hộ."
})

# Q8
questions.append({
    "id": "q-tnb-p1-08",
    "chapterId": "ch2",
    "chapterTitle": "Chương 2: Quyền tác giả và Quyền liên quan",
    "topic": "Trắc nghiệm B - Ngoại lệ quyền tác giả",
    "type": "multiple_choice",
    "lawReference": "Điều 25 & Điều 28 Luật SHTT",
    "title": "Phần 1 - Câu 8: Hành vi không thuộc ngoại lệ quyền tác giả",
    "content": "Tất cả các hành vi sau đây đều được coi là ngoại lệ đối với quyền tác giả, ngoại trừ:",
    "options": [
        "Trích dẫn một số đoạn văn ngắn từ một cuốn sách để viết một bài đánh giá cho mục điểm sách của một tạp chí văn học",
        "Sao một đĩa CD có nội dung phim yêu thích của mình để xem lại",
        "Download một số hình ảnh trên internet và sử dụng cho web bán hàng online của bạn",
        "Sao một đĩa CD mới mua cho máy nghe nhạc trên ô tô"
    ],
    "correctOptionIndex": 2,
    "legalGround": "Điều 25 Luật SHTT 2005 (sửa đổi bổ sung 2022).",
    "explanation": "Việc tải hình ảnh có bản quyền trên internet về để sử dụng trên website bán hàng kinh doanh thương mại là hành vi khai thác thương mại, bắt buộc phải xin phép và trả tiền thù lao, không được coi là ngoại lệ giới hạn quyền tác giả."
})

# Q9
questions.append({
    "id": "q-tnb-p1-09",
    "chapterId": "ch1",
    "chapterTitle": "Chương 1: Quy định chung và Đối tượng bảo hộ SHTT",
    "topic": "Trắc nghiệm B - Đối tượng bảo hộ",
    "type": "multiple_choice",
    "lawReference": "Điều 6, Điều 14, Điều 58 Luật SHTT",
    "title": "Phần 1 - Câu 9: Bảo hộ đối tượng trừu tượng",
    "content": "Một đối tượng trừu tượng có thể là đối tượng bảo hộ của:",
    "options": [
        "Quyền tác giả",
        "Bằng độc quyền sáng chế",
        "Nhãn hiệu",
        "Không lĩnh vực nào trong số lĩnh vực trên"
    ],
    "correctOptionIndex": 3,
    "legalGround": "Nguyên tắc bảo hộ SHTT: Bảo hộ sự thể hiện, không bảo hộ ý tưởng trừu tượng.",
    "explanation": "Pháp luật SHTT không bảo hộ các ý tưởng hay đối tượng trừu tượng thuần túy. Quyền tác giả bảo hộ hình thức thể hiện; sáng chế bảo hộ giải pháp kỹ thuật cụ thể; nhãn hiệu bảo hộ dấu hiệu nhìn thấy/nghe thấy dùng để phân biệt hàng hóa."
})

# Q10
questions.append({
    "id": "q-tnb-p1-10",
    "chapterId": "ch3",
    "chapterTitle": "Chương 3: Quyền sở hữu công nghiệp",
    "topic": "Trắc nghiệm B - Nhãn hiệu mang tính lừa dối",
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
    "explanation": "Dấu hiệu chỉ nguồn gốc địa lý nhưng gắn lên hàng hóa không có nguồn gốc từ địa phương đó làm cho người tiêu dùng hiểu sai lệch về nguồn gốc xuất xứ hàng hóa, bị coi là mang tính chất lừa dối và không được bảo hộ nhãn hiệu."
})

# Write to json file first
with open("bank_b_questions.json", "w", encoding="utf-8") as f:
    json.dump(questions, f, ensure_ascii=False, indent=2)

print("Saved first batch of questions to bank_b_questions.json")
