import { Question } from '../types/index.ts';

const CH1_TITLE = 'Chương 1: Các Phương Thức Giao Dịch Trên Thị Trường Thế Giới';
const CH1_TOPIC = 'Câu hỏi ôn tập tổng hợp — Phần 1 (Đề cương)';

const CH2_TITLE = 'Chương 2: Incoterms® 2020 & Điều Khoản Giao Hàng';
const CH2_TOPIC = 'Câu hỏi ôn tập tổng hợp — Phần 2: Incoterms (Đề cương)';

export const GDTMQT_REVIEW_CH1_QUESTIONS: Question[] = [
  {
    id: 'q-gdtmqt-rev-ch1-01',
    chapterId: 'ch1',
    chapterTitle: CH1_TITLE,
    topic: CH1_TOPIC,
    type: 'essay',
    lawReference: 'Giáo trình Giao dịch Thương mại Quốc tế (FTU) — Chương 1: Các hình thức thâm nhập thị trường nước ngoài',
    title: 'Em hãy trình bày các hình thức tham gia thị trường nước ngoài? Ưu nhược điểm của từng phương thức. *',
    content: 'Em hãy trình bày các hình thức tham gia thị trường nước ngoài? Ưu nhược điểm của từng phương thức. *',
    legalGround: 'Giáo trình Giao dịch Thương mại Quốc tế (FTU) — Chương 1: Chiến lược và phương thức thâm nhập thị trường quốc tế',
    explanation: 'Doanh nghiệp lựa chọn phương thức thâm nhập từ xuất khẩu, hợp đồng (cấp phép/nhượng quyền/gia công) đến đầu tư trực tiếp (liên doanh, 100% vốn) dựa trên nguồn lực, mức độ kiểm soát và rủi ro chấp nhận được.',
    modelAnswer: `Các hình thức tham gia thị trường nước ngoài thường được chia thành 3 nhóm chính theo mức độ cam kết vốn và kiểm soát tăng dần:

1. Xuất khẩu (Exporting):
- Gồm xuất khẩu gián tiếp (qua công ty thương mại, đại lý, môi giới trong nước) và xuất khẩu trực tiếp (bán thẳng cho đối tác, nhà phân phối hoặc chi nhánh bán hàng ở nước ngoài).
- Ưu điểm: Chi phí đầu tư ban đầu thấp, rủi ro chính trị/tài chính thấp, dễ rút lui khi thị trường biến động, tận dụng lợi thế kinh tế nhờ quy mô sản xuất trong nước.
- Nhược điểm: Chịu rào cản thuế quan, hạn ngạch, chi phí vận tải quốc tế cao; khó kiểm soát giá bán lẻ và hoạt động tiếp thị (đặc biệt với xuất khẩu gián tiếp); dễ bị ảnh hưởng bởi biến động tỷ giá.

2. Thâm nhập theo hình thức hợp đồng (Contractual Entry Modes):
- Gồm cấp phép sử dụng quyền SHTT (Licensing), nhượng quyền thương mại (Franchising), gia công quốc tế, hợp đồng quản lý và hợp đồng chìa khóa trao tay (Turnkey).
- Ưu điểm: Mở rộng nhanh ra nhiều thị trường với vốn đầu tư thấp; vượt qua rào cản thương mại và hạn chế sở hữu nước ngoài; tận dụng hiểu biết thị trường địa phương của đối tác.
- Nhược điểm: Lợi nhuận chia sẻ thấp hơn đầu tư trực tiếp; nguy cơ rò rỉ bí quyết công nghệ hoặc tạo ra đối thủ cạnh tranh trong tương lai; khó kiểm soát tuyệt đối chất lượng sản phẩm/dịch vụ.

3. Đầu tư trực tiếp ra nước ngoài (FDI — Foreign Direct Investment):
- Gồm thành lập liên doanh (Joint Venture), mua lại/sáp nhập (M&A), hoặc lập doanh nghiệp 100% vốn nước ngoài (Wholly Owned Subsidiary — Greenfield).
- Ưu điểm: Quyền kiểm soát cao nhất đối với công nghệ, chất lượng, thương hiệu và chiến lược kinh doanh; vượt hàng rào thuế quan, tiết kiệm chi phí vận chuyển và tận dụng nhân công/tài nguyên bản địa; giữ trọn lợi nhuận (với công ty 100% vốn).
- Nhược điểm: Đòi hỏi nguồn vốn lớn và cam kết dài hạn; rủi ro kinh tế, pháp lý và chính trị cao; dễ phát sinh mâu thuẫn văn hóa hoặc xung đột quyền quản trị (đối với liên doanh); chi phí rút lui rất lớn.`,
    evaluationCriteria: {
      legalBasis: 'Phân loại chuẩn 3 nhóm phương thức tham gia thị trường nước ngoài theo Giáo trình GDTMQT.',
      reasoning: 'Trình bày rõ đặc trưng, ưu điểm và nhược điểm tương ứng của Xuất khẩu, Hình thức hợp đồng và Đầu tư trực tiếp.',
      conclusion: 'Nhấn mạnh sự đánh đổi giữa mức độ kiểm soát/lợi nhuận và mức độ vốn/rủi ro khi lựa chọn phương thức.',
    },
    difficulty: 'hard',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 1 — Câu 1'],
  },
  {
    id: 'q-gdtmqt-rev-ch1-02',
    chapterId: 'ch1',
    chapterTitle: CH1_TITLE,
    topic: CH1_TOPIC,
    type: 'essay',
    lawReference: 'Giáo trình GDTMQT — Giao dịch trực tiếp (Bước 1: Hỏi hàng / Inquiry)',
    title: 'Hỏi hàng nhằm mục đích gì? *',
    content: 'Hỏi hàng nhằm mục đích gì? *',
    legalGround: 'Giáo trình Giao dịch Thương mại Quốc tế — Quy trình giao dịch trực tiếp; CISG 1980 (phân biệt lời mời chào hàng với chào hàng)',
    explanation: 'Hỏi hàng là lời đề nghị bước vào giao dịch của người mua nhằm thu thập thông tin về hàng hóa, giá cả và điều kiện giao dịch, chưa mang tính ràng buộc pháp lý.',
    modelAnswer: `1. Khái niệm hỏi hàng (Inquiry):
Hỏi hàng là việc người mua đề nghị người bán cung cấp thông tin về hàng hóa, giá cả và các điều kiện giao dịch cần thiết để làm cơ sở xem xét ký kết hợp đồng. Về mặt pháp lý, hỏi hàng không ràng buộc trách nhiệm phải mua hàng của người mua.

2. Mục đích của hỏi hàng:
- Khảo sát và thu thập thông tin thị trường: Tìm hiểu xem người bán có khả năng cung cấp mặt hàng cần mua (quy cách, phẩm chất, số lượng, mẫu mã) hay không.
- So sánh và lựa chọn nhà cung cấp tối ưu: Người mua thường gửi thư hỏi hàng đồng thời cho nhiều nhà xuất khẩu khác nhau để so sánh giá chào, điều kiện giao hàng (Incoterms), thời hạn giao hàng và phương thức thanh toán.
- Khởi động quá trình đàm phán: Thể hiện thiện chí muốn giao dịch, thúc đẩy người bán gửi bản chào hàng (Offer) cụ thể với các điều kiện ưu đãi hơn.
- Tạo căn cứ dự toán chi phí: Giúp doanh nghiệp nhập khẩu tính toán giá thành nhập khẩu, biên lợi nhuận và phương án kinh doanh trước khi đưa ra quyết định đặt hàng chính thức.`,
    evaluationCriteria: {
      legalBasis: 'Nêu đúng bản chất pháp lý không ràng buộc của Hỏi hàng (Inquiry).',
      reasoning: 'Chỉ ra đầy đủ các mục đích thương mại: thu thập thông tin, so sánh nhiều nhà cung cấp, khởi động đàm phán và lập phương án chi phí.',
      conclusion: 'Khẳng định hỏi hàng chỉ là bước thăm dò, không phát sinh nghĩa vụ giao kết hợp đồng.',
    },
    difficulty: 'easy',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 1 — Câu 2'],
  },
  {
    id: 'q-gdtmqt-rev-ch1-03',
    chapterId: 'ch1',
    chapterTitle: CH1_TITLE,
    topic: CH1_TOPIC,
    type: 'essay',
    lawReference: 'Điều 14, Điều 15, Điều 16 CISG 1980 & Bộ luật Dân sự 2015',
    title: 'Có mấy loại chào hàng? Giá trị pháp lý của chào hàng cố định? Giá trị pháp lý của đặt hàng? *',
    content: 'Có mấy loại chào hàng? Giá trị pháp lý của chào hàng cố định? Giá trị pháp lý của đặt hàng? *',
    legalGround: 'Điều 14–16 Công ước Viên 1980 (CISG) và Giáo trình GDTMQT Chương 1',
    explanation: 'Phân biệt rõ chào hàng cố định (ràng buộc pháp lý trong thời hạn hiệu lực) với chào hàng tự do (không ràng buộc) và giá trị pháp lý của đơn đặt hàng.',
    modelAnswer: `1. Phân loại chào hàng (Offer):
- Xét theo tính chất ràng buộc pháp lý (phổ biến nhất), có 2 loại chào hàng:
  + Chào hàng cố định (Firm Offer): Là việc chào bán một lô hàng nhất định cho một người mua xác định, nêu rõ các điều kiện giao dịch chủ yếu và ấn định rõ thời hạn hiệu lực mà người chào hàng chịu sự ràng buộc.
  + Chào hàng tự do (Free Offer): Là loại chào hàng không ấn định thời hạn hiệu lực ràng buộc, có thể gửi đồng thời cho nhiều người mua (thường ghi chú "không ràng buộc", "chờ xác nhận lại của người bán" — subject to final confirmation).
- Ngoài ra, xét theo chủ thể khởi xướng còn có chào hàng chủ động (người bán tự gửi) và chào hàng thụ động (gửi để trả lời thư hỏi hàng).

2. Giá trị pháp lý của chào hàng cố định (Điều 14–16 CISG 1980):
- Khi đã đến tay người được chào hàng và còn trong thời hạn hiệu lực, chào hàng cố định có giá trị ràng buộc pháp lý đối với người chào hàng.
- Người bán không được tự ý rút lại, hủy bỏ hoặc bán lô hàng đó cho người khác trong thời hạn hiệu lực của chào hàng cố định (trừ trường hợp thông báo thu hồi đến trước hoặc cùng lúc với chào hàng theo Điều 15.2 CISG).
- Nếu người mua chấp nhận vô điều kiện toàn bộ nội dung chào hàng trong thời hạn hiệu lực, hợp đồng mua bán hàng hóa quốc tế mặc nhiên được hình thành và phát sinh hiệu lực ràng buộc cả hai bên.

3. Giá trị pháp lý của đặt hàng (Order):
- Đặt hàng là lời đề nghị ký kết hợp đồng xuất phát từ phía người mua, nêu rõ tên hàng, số lượng, phẩm chất, giá cả, thời gian giao hàng và điều kiện thanh toán.
- Về bản chất pháp lý: Nếu đơn đặt hàng gửi cho một người bán xác định, có đủ nội dung rõ ràng và thể hiện ý chí chịu sự ràng buộc khi được chấp nhận, thì đặt hàng đóng vai trò như một "chào hàng mua" (Firm Offer từ phía người mua).
- Trong thời hạn hiệu lực của đơn đặt hàng, nếu người bán chấp nhận hoàn toàn (xác nhận đơn hàng — Order Confirmation), hợp đồng được xác lập và người mua bị ràng buộc pháp lý phải nhận hàng và thanh toán. Ngược lại, nếu đặt hàng chưa có sự chấp nhận của người bán thì chưa tạo thành hợp đồng.`,
    evaluationCriteria: {
      legalBasis: 'Viện dẫn đúng Điều 14, 15, 16 CISG 1980 và phân loại chào hàng trong GDTMQT.',
      reasoning: 'Phân biệt chính xác chào hàng cố định vs chào hàng tự do, phân tích đầy đủ hệ quả pháp lý của chào hàng cố định và đặt hàng.',
      conclusion: 'Chốt rõ: Chào hàng cố định ràng buộc người bán; Đặt hàng đủ điều kiện là chào hàng từ phía người mua và ràng buộc khi người bán chấp nhận.',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 1 — Câu 3'],
  },
  {
    id: 'q-gdtmqt-rev-ch1-04',
    chapterId: 'ch1',
    chapterTitle: CH1_TITLE,
    topic: CH1_TOPIC,
    type: 'essay',
    lawReference: 'Điều 18, Điều 19, Điều 20, Điều 21 CISG 1980 & Điều 393 Bộ luật Dân sự 2015',
    title: 'Chấp nhận là gì? Điều kiện hiệu lực của chấp nhận là như thế nào? *',
    content: 'Chấp nhận là gì? Điều kiện hiệu lực của chấp nhận là như thế nào? *',
    legalGround: 'Điều 18–23 Công ước Viên 1980 (CISG) & Điều 393–394 Bộ luật Dân sự 2015',
    explanation: 'Chấp nhận chào hàng có hiệu lực khi được chính người nhận chào hàng đưa ra vô điều kiện, đúng thời hạn và được truyền đạt tới người chào hàng.',
    modelAnswer: `1. Khái niệm Chấp nhận chào hàng (Acceptance):
Theo khoản 1 Điều 18 CISG 1980, chấp nhận chào hàng là lời tuyên bố hoặc hành vi khác của người được chào hàng biểu lộ sự đồng ý hoàn toàn với các điều kiện nêu trong chào hàng. Sự im lặng hoặc bất hợp tác bản thân nó không mặc nhiên cấu thành sự chấp nhận.

2. Các điều kiện để chấp nhận có hiệu lực pháp lý:
- Thứ nhất, phải do chính người được chào hàng (hoặc người đại diện hợp pháp của họ) đưa ra.
- Thứ hai, phải chấp nhận hoàn toàn và vô điều kiện toàn bộ nội dung của chào hàng:
  + Nếu sự trả lời có chứa các sửa đổi, bổ sung làm thay đổi cơ bản nội dung chào hàng (giá cả, thanh toán, phẩm chất, số lượng, địa điểm/thời gian giao hàng, trách nhiệm bồi thường, giải quyết tranh chấp — Điều 19.3 CISG), thì đó không phải là chấp nhận mà là từ chối chào hàng và cấu thành một Hoàn giá (Counter-offer).
- Thứ ba, phải được đưa ra trong thời hạn hiệu lực của chào hàng:
  + Nếu chào hàng có ấn định thời hạn: chấp nhận phải tới tay người chào hàng trước khi hết hạn đó.
  + Nếu chào hàng không ấn định thời hạn: phải trả lời trong một thời hạn hợp lý (hoặc ngay lập tức đối với chào hàng bằng lời nói, trừ khi hoàn cảnh cho thấy ngược lại).
  + Trường hợp chấp nhận đến muộn (Điều 21 CISG): vẫn có thể có hiệu lực nếu người chào hàng lập tức thông báo chấp thuận, hoặc sự chậm trễ do lỗi bưu điện/truyền tin mà người chào hàng không lập tức phản đối.
- Thứ tư, phải được truyền đạt đến người chào hàng bằng hình thức phù hợp:
  + Theo học thuyết "Tống đạt" của CISG 1980 (Điều 18.2), chấp nhận chỉ có hiệu lực từ thời điểm thông báo chấp nhận tới nơi người chào hàng (khác với học thuyết "Gửi đi" — Mailbox Rule trong một số hệ thống Thông luật).`,
    evaluationCriteria: {
      legalBasis: 'Điều 18, 19, 21 CISG 1980 và Điều 393 BLDS 2015.',
      reasoning: 'Nêu đủ định nghĩa (nhấn mạnh sự im lặng không phải chấp nhận) và 4 điều kiện hiệu lực kèm ngoại lệ về hoàn giá và chấp nhận muộn.',
      conclusion: 'Khẳng định chấp nhận có hiệu lực là mốc pháp lý xác lập hợp đồng mua bán hàng hóa quốc tế.',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 1 — Câu 4'],
  },
  {
    id: 'q-gdtmqt-rev-ch1-05',
    chapterId: 'ch1',
    chapterTitle: CH1_TITLE,
    topic: CH1_TOPIC,
    type: 'essay',
    lawReference: 'Luật Thương mại 2005 (Điều 185–221), Luật Đấu thầu & Giáo trình GDTMQT Chương 1',
    title: 'Đấu thầu? Đấu giá? So sánh 2 phương thức tìm ra những lợi và bất lợi đối với người bán và người mua? *',
    content: 'Đấu thầu? Đấu giá? So sánh 2 phương thức tìm ra những lợi và bất lợi đối với người bán và người mua? *',
    legalGround: 'Mục 2 & Mục 3 Chương VI Luật Thương mại 2005 (Điều 185–221) và Giáo trình GDTMQT',
    explanation: 'Đấu thầu là cuộc cạnh tranh giữa nhiều người bán để phục vụ 1 người mua (có lợi cho người mua); Đấu giá là cuộc cạnh tranh giữa nhiều người mua để mua hàng của 1 người bán (có lợi cho người bán).',
    modelAnswer: `1. Khái niệm:
- Đấu thầu quốc tế (International Tendering/Bidding): Là phương thức giao dịch đặc biệt trong đó người mua (bên mời thầu) công bố trước các yêu cầu kỹ thuật, thương mại và điều kiện mua hàng/dịch vụ/xây lắp để nhiều người bán (nhà thầu) cạnh tranh chào bán, nhằm chọn ra nhà thầu đáp ứng tốt nhất yêu cầu với giá cả và điều kiện tối ưu.
- Đấu giá quốc tế (International Auction): Là phương thức bán hàng công khai tại một địa điểm và thời gian nhất định, trong đó người mua được xem trước hàng hóa và tự do cạnh tranh trả giá; hàng hóa được bán cho người trả giá cao nhất (đấu giá lên) hoặc người chấp nhận đầu tiên mức giá hạ xuống (đấu giá xuống).

2. So sánh hai phương thức:
- Quan hệ thị trường:
  + Đấu thầu: 1 người mua — nhiều người bán (thị trường thuộc về người mua).
  + Đấu giá: 1 người bán — nhiều người mua (thị trường thuộc về người bán).
- Đối tượng giao dịch:
  + Đấu thầu: Hàng hóa có khối lượng/giá trị lớn, máy móc thiết bị đồng bộ, công trình xây lắp, dự án đầu tư, dịch vụ tư vấn (thường chưa sản xuất sẵn).
  + Đấu giá: Hàng hóa hữu hình có sẵn, khó tiêu chuẩn hóa, chất lượng không đồng đều hoặc mang tính độc đáo (chè, cà phê, lông thú, gỗ quý, hoa tươi, tác phẩm nghệ thuật).
- Xu hướng biến động giá:
  + Đấu thầu: Cạnh tranh làm giảm giá (chọn giá đánh giá thấp/hiệu quả nhất).
  + Đấu giá: Cạnh tranh đẩy giá tăng lên (chọn giá cao nhất).
- Tính công khai của mức giá:
  + Đấu thầu: Thường bỏ thầu kín (chỉ mở công khai vào thời điểm mở thầu).
  + Đấu giá: Trả giá công khai trực tiếp tại phiên đấu giá.

3. Lợi thế và bất lợi đối với Người bán và Người mua:
- Trong Đấu thầu:
  + Với người mua (bên mời thầu): Lợi thế lớn vì chủ động đưa ra điều kiện kỹ thuật, tài chính, chọn được nhà cung cấp tối ưu với chi phí thấp. Bất lợi: Tốn thời gian, chi phí lập hồ sơ mời thầu và tổ chức xét thầu; có thể gặp rủi ro nhà thầu thông đồng (quân xanh — quân đỏ) hoặc bỏ giá quá thấp rồi thi công kém chất lượng.
  + Với người bán (nhà thầu): Lợi thế là tiếp cận được đơn hàng/dự án quy mô lớn, minh bạch tiêu chí đánh giá. Bất lợi: Áp lực cạnh tranh giá gay gắt làm giảm biên lợi nhuận, tốn chi phí lập hồ sơ dự thầu và bảo lãnh dự thầu dù không chắc trúng thầu.
- Trong Đấu giá:
  + Với người bán: Lợi thế lớn vì bán được hàng nhanh, đẩy giá lên cao nhất có thể, chuyển rủi ro xem xét chất lượng sang người mua (mua theo hiện trạng "as is"). Bất lợi: Tốn phí ủy thác/tổ chức đấu giá; nếu ít người tham gia hàng có thể bị ế hoặc bán giá thấp.
  + Với người mua: Lợi thế là được trực tiếp kiểm tra hàng hóa thật trước khi mua và tiếp cận nguồn hàng quý hiếm. Bất lợi: Bị cuốn vào tâm lý cạnh tranh dễ mua hớ với giá cao; ít quyền khiếu nại chất lượng sau khi đã gõ búa trúng đấu giá; phải nộp tiền đặt trước.`,
    evaluationCriteria: {
      legalBasis: 'Điều 185–221 Luật Thương mại 2005 và kiến thức phương thức giao dịch đặc biệt GDTMQT.',
      reasoning: 'Định nghĩa đúng cả hai khái niệm, so sánh đủ các tiêu chí cốt lõi và phân tích đối xứng lợi/hại cho cả người bán lẫn người mua.',
      conclusion: 'Khẳng định đấu thầu tạo lợi thế nghiêng về người mua, còn đấu giá tạo lợi thế nghiêng về người bán.',
    },
    difficulty: 'hard',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 1 — Câu 5'],
  },
  {
    id: 'q-gdtmqt-rev-ch1-06',
    chapterId: 'ch1',
    chapterTitle: CH1_TITLE,
    topic: CH1_TOPIC,
    type: 'essay',
    lawReference: 'Giáo trình GDTMQT Chương 1 — Phương thức Đấu thầu quốc tế',
    title: 'Tại sao người ta lại gọi đấu thầu là phương thức mua hàng có hiệu quả nhất? *',
    content: 'Tại sao người ta lại gọi đấu thầu là phương thức mua hàng có hiệu quả nhất? *',
    legalGround: 'Giáo trình Giao dịch Thương mại Quốc tế — Mục Đấu thầu quốc tế',
    explanation: 'Đấu thầu tập hợp nhiều nhà cung cấp cạnh tranh công khai, minh bạch trên cùng một bộ tiêu chí do người mua đặt ra, giúp tối ưu đồng thời giá cả, chất lượng, tiến độ và hạn chế tiêu cực.',
    modelAnswer: `Đấu thầu được coi là phương thức mua hàng có hiệu quả nhất đối với người mua (đặc biệt với các gói mua sắm lớn và sử dụng vốn nhà nước/tài trợ quốc tế) bởi các lý do cốt lõi sau:

1. Tối ưu hóa chi phí nhờ cơ chế cạnh tranh đa chiều:
- Nhiều nhà cung cấp cùng cạnh tranh chào giá kín trên cùng một đề bài (Hồ sơ mời thầu). Để thắng thầu, các nhà thầu buộc phải cắt giảm chi phí bất hợp lý, tối ưu công nghệ và đưa ra mức giá cạnh tranh sát thực tế nhất.

2. Đảm bảo chất lượng và yêu cầu kỹ thuật theo đúng nhu cầu:
- Người mua giữ vai trò chủ động hoàn toàn trong việc quy định trước các tiêu chuẩn kỹ thuật, xuất xứ, năng lực tài chính, kinh nghiệm thi công, tiến độ giao hàng và dịch vụ hậu mãi.
- Việc chấm thầu không chỉ xét giá thấp nhất mà thường xét tổng hợp cả kỹ thuật lẫn tài chính (phương pháp giá đánh giá), tránh mua phải hàng rẻ nhưng kém chất lượng.

3. Minh bạch, khách quan và hạn chế tiêu cực:
- Quy trình đấu thầu tuân thủ trình tự chặt chẽ (thông báo mời thầu, phát hành hồ sơ, đóng/mở thầu công khai, đánh giá theo thang điểm định lượng, công bố kết quả), giúp giảm thiểu tình trạng độc quyền, thiên vị hay tham nhũng trong mua sắm.

4. Ràng buộc trách nhiệm chặt chẽ bằng các cơ chế bảo lãnh:
- Nhà thầu phải nộp bảo lãnh dự thầu (Bid Bond) và bảo lãnh thực hiện hợp đồng (Performance Bond), bảo vệ người mua trước rủi ro nhà thầu rút lui giữa chừng hoặc vi phạm cam kết sau khi trúng thầu.

5. Tiết kiệm thời gian đàm phán đơn lẻ với quy mô lớn:
- Thay vì phải tự tìm kiếm và thương lượng riêng rẽ với từng nhà bán hàng, một đợt tổ chức đấu thầu thu hút đồng thời nhiều nhà cung cấp uy tín toàn cầu đến chào giải pháp tổng thể cho toàn bộ gói hàng hoặc dự án.`,
    evaluationCriteria: {
      legalBasis: 'Cơ chế vận hành của phương thức đấu thầu theo Giáo trình GDTMQT và Luật Đấu thầu.',
      reasoning: 'Phân tích đủ 5 trụ cột: cạnh tranh giảm giá, chủ động kiểm soát kỹ thuật/chất lượng, tính minh bạch, cơ chế bảo lãnh rủi ro và hiệu quả quy mô.',
      conclusion: 'Kết luận đấu thầu giúp người mua đạt điểm cân bằng tối ưu giữa "giá hợp lý nhất" và "chất lượng/tiến độ đảm bảo nhất".',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 1 — Câu 6'],
  },
  {
    id: 'q-gdtmqt-rev-ch1-07',
    chapterId: 'ch1',
    chapterTitle: CH1_TITLE,
    topic: CH1_TOPIC,
    type: 'essay',
    lawReference: 'Giáo trình GDTMQT Chương 1 — Phương thức Mua bán đối lưu (Counter-trade)',
    title: 'Mua bán đối lưu? Vai trò của buôn bán đối lưu trong điều kiện toàn cầu hóa? *',
    content: 'Mua bán đối lưu? Vai trò của buôn bán đối lưu trong điều kiện toàn cầu hóa? *',
    legalGround: 'Giáo trình Giao dịch Thương mại Quốc tế — Phương thức Mua bán đối lưu (Counter-trade)',
    explanation: 'Mua bán đối lưu gắn chặt xuất khẩu với nhập khẩu nhằm thanh toán bằng hàng hóa hoặc bù trừ nghĩa vụ; trong toàn cầu hóa, nó hỗ trợ tiết kiệm ngoại tệ, mở rộng thị trường khó tính và thúc đẩy chuyển giao công nghệ.',
    modelAnswer: `1. Khái niệm Mua bán đối lưu (Counter-trade):
Mua bán đối lưu là phương thức giao dịch thương mại quốc tế trong đó xuất khẩu gắn liền với nhập khẩu: người bán đồng thời là người mua, lượng hàng hóa/dịch vụ giao đi có giá trị tương đương với lượng hàng hóa/dịch vụ nhận về. Tiền tệ (nếu có) chủ yếu đóng vai trò làm thước đo tính toán giá trị chứ không nhất thiết thực hiện thanh toán hoàn toàn bằng ngoại tệ tự do chuyển đổi.
- Các hình thức chủ yếu: Hàng đổi hàng (Barter), Bù trừ (Compensation), Mua đối lưu (Counter-purchase), Mua lại sản phẩm (Buy-back), Giao dịch chuyển nợ (Switch) và Bồi hoàn (Offset).

2. Vai trò của buôn bán đối lưu trong điều kiện toàn cầu hóa:
- Khắc phục tình trạng thiếu hụt ngoại tệ mạnh và bất ổn tỷ giá: Giúp các quốc gia đang phát triển hoặc doanh nghiệp có đồng nội tệ chưa tự do chuyển đổi vẫn nhập khẩu được máy móc, công nghệ, năng lượng mà không gây áp lực lên dự trữ ngoại hối.
- Thâm nhập thị trường mới và vượt qua rào cản thương mại: Khi thị trường toàn cầu cạnh tranh gay gắt hoặc có chính sách kiểm soát ngoại hối, bảo hộ mậu dịch, đối lưu (nhất là Offset trong mua sắm quốc phòng, hàng không) giúp doanh nghiệp mở cửa vào các thị trường khó tiếp cận.
- Thúc đẩy chuyển giao công nghệ và phát triển sản xuất nội địa: Thông qua hình thức Mua lại sản phẩm (Buy-back), nước tiếp nhận nhận được dây chuyền thiết bị, công nghệ hiện đại và trả nợ bằng chính sản phẩm sản xuất ra từ dây chuyền đó.
- Giải phóng hàng tồn kho và cân bằng cán cân thương mại song phương: Giúp tiêu thụ nông sản, khoáng sản, hàng hóa khó bán bằng tiền mặt, đồng thời hỗ trợ cân bằng xuất nhập khẩu giữa các quốc gia đối tác.
- Xây dựng quan hệ đối tác chiến lược dài hạn: Các cam kết đối lưu thường kéo dài nhiều năm, tạo sự gắn kết chuỗi cung ứng bền chặt giữa các tập đoàn đa quốc gia và doanh nghiệp bản địa.`,
    evaluationCriteria: {
      legalBasis: 'Khái niệm và phân loại các hình thức mua bán đối lưu theo Giáo trình GDTMQT.',
      reasoning: 'Trình bày rõ bản chất "xuất gắn với nhập" và phân tích vai trò thực tiễn trong bối cảnh toàn cầu hóa (ngoại tệ, mở thị trường, chuyển giao công nghệ, cân bằng thương mại).',
      conclusion: 'Khẳng định dù thanh toán quốc tế phát triển, đối lưu vẫn giữ vai trò bổ trợ quan trọng trong thương mại hiện đại (đặc biệt là Buy-back và Offset).',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 1 — Câu 7'],
  },
  {
    id: 'q-gdtmqt-rev-ch1-08',
    chapterId: 'ch1',
    chapterTitle: CH1_TITLE,
    topic: CH1_TOPIC,
    type: 'essay',
    lawReference: 'Giáo trình GDTMQT Chương 1 — Đặc điểm và yêu cầu của Mua bán đối lưu',
    title: 'Các yêu cầu cân bằng của phương thức mua bán đối lưu là gì? *',
    content: 'Các yêu cầu cân bằng của phương thức mua bán đối lưu là gì? *',
    legalGround: 'Giáo trình Giao dịch Thương mại Quốc tế — Nguyên tắc cân bằng trong Mua bán đối lưu',
    explanation: 'Mua bán đối lưu đòi hỏi 4 yêu cầu cân bằng cốt lõi: cân bằng về mặt hàng, giá cả, tổng giá trị trao đổi và điều kiện giao hàng.',
    modelAnswer: `Để đảm bảo công bằng lợi ích giữa hai bên vì xuất khẩu gắn trực tiếp với nhập khẩu, phương thức mua bán đối lưu đặt ra 4 yêu cầu cân bằng cơ bản sau:

1. Cân bằng về mặt hàng (tính thiết yếu/độ quý hiếm):
- Hàng hóa trao đổi giữa hai bên cần tương xứng về mức độ thiết yếu và khả năng tiêu thụ trên thị trường (ví dụ: hàng quý/hàng chiến lược đổi lấy hàng quý; hàng thông thường đổi lấy hàng thông thường).
- Tránh tình trạng một bên giao hàng dễ bán, có giá trị thanh khoản cao còn bên kia giao hàng thứ yếu, khó tiêu thụ hoặc kém phẩm chất.

2. Cân bằng về giá cả (cơ sở định giá):
- Hai bên phải áp dụng cùng một cơ sở xác định giá và cùng thời điểm tham chiếu (ví dụ: đều lấy giá thị trường thế giới tại cùng một Sở giao dịch hàng hóa, hoặc cùng áp dụng phương pháp tính giá thống nhất).
- Tránh tình trạng một bên định giá cao hơn mặt bằng chung trong khi bên kia phải giao theo giá thấp.

3. Cân bằng về tổng trị giá:
- Tổng giá trị lô hàng xuất khẩu và tổng giá trị lô hàng nhập khẩu đối ứng phải tương đương nhau (cân bằng 100% trong Barter thuần túy, hoặc theo tỷ lệ đối ứng đã thỏa thuận trong Counter-purchase/Compensation; phần chênh lệch nếu có sẽ được thanh toán bằng tiền hoặc giao bổ sung hàng).

4. Cân bằng về điều kiện giao hàng (Incoterms và thời hạn):
- Hai bên thường thỏa thuận điều kiện giao hàng tương đương nhau về phân chia chi phí vận tải, bảo hiểm và rủi ro (ví dụ: cả hai chiều đều giao theo FOB hoặc đều theo CIF), đồng thời sắp xếp lịch giao hàng và bảo lãnh thực hiện (như L/C đối ứng — Reciprocal L/C) tương ứng để không bên nào bị chiếm dụng vốn hay chịu rủi ro đơn phương.`,
    evaluationCriteria: {
      legalBasis: 'Giáo trình GDTMQT Chương 1 — 4 yêu cầu cân bằng của giao dịch đối lưu.',
      reasoning: 'Trình bày chính xác và giải thích ngắn gọn cả 4 yếu tố: mặt hàng, giá cả, tổng trị giá và điều kiện giao hàng.',
      conclusion: 'Nhấn mạnh việc đảm bảo 4 cân bằng giúp ngăn ngừa thiệt hại do chênh lệch giá trị thực tế giữa hai chiều hàng hóa.',
    },
    difficulty: 'easy',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 1 — Câu 8'],
  },
  {
    id: 'q-gdtmqt-rev-ch1-09',
    chapterId: 'ch1',
    chapterTitle: CH1_TITLE,
    topic: CH1_TOPIC,
    type: 'essay',
    lawReference: 'Điều 29 Luật Thương mại 2005; Điều 13 Nghị định 69/2018/NĐ-CP & Giáo trình GDTMQT',
    title: 'Tái xuất khẩu là gì? Hãy trình bày trình tự ký kết hợp đồng tái xuất khẩu? *',
    content: 'Tái xuất khẩu là gì? Hãy trình bày trình tự ký kết hợp đồng tái xuất khẩu? *',
    legalGround: 'Điều 29 Luật Thương mại 2005, Nghị định 69/2018/NĐ-CP và Giáo trình GDTMQT Chương 1',
    explanation: 'Tái xuất khẩu là việc xuất khẩu trở ra nước ngoài hàng hóa đã nhập khẩu từ nước khác mà không qua chế biến làm thay đổi bản chất hàng hóa, gồm 2 hình thức (tạm nhập tái xuất và chuyển khẩu) với quy trình ký 2 hợp đồng đồng bộ.',
    modelAnswer: `1. Khái niệm Tái xuất khẩu (Re-export):
- Tái xuất khẩu là phương thức giao dịch trong đó doanh nghiệp (nước tái xuất) mua hàng hóa của một nước (nước xuất khẩu) rồi bán lại hàng hóa đó sang một nước thứ ba (nước nhập khẩu) mà không qua gia công chế biến làm thay đổi bản chất hàng hóa, nhằm mục đích thu lợi nhuận từ chênh lệch giá hoặc hưởng ưu đãi thương mại.
- Có 2 hình thức phổ biến:
  + Tạm nhập tái xuất đúng nghĩa (hàng đi qua lãnh thổ/cửa khẩu nước tái xuất, làm thủ tục hải quan tạm nhập rồi tái xuất).
  + Chuyển khẩu (hàng đi thẳng từ nước xuất khẩu sang nước nhập khẩu, hoặc qua kho ngoại quan/khu vực trung chuyển mà không làm thủ tục nhập khẩu vào nội địa nước tái xuất).

2. Trình tự ký kết hợp đồng tái xuất khẩu (Giao dịch 3 bên — 2 hợp đồng độc lập):
Giao dịch tái xuất đòi hỏi thương nhân tái xuất phải ký 2 hợp đồng: Hợp đồng mua (Nhập khẩu) với nước xuất khẩu và Hợp đồng bán (Xuất khẩu) với nước nhập khẩu. Trình tự chuẩn nhằm hạn chế rủi ro tồn đọng hàng và vốn như sau:

- Bước 1: Nghiên cứu thị trường và tìm kiếm đối tác ở cả hai đầu (nguồn hàng xuất khẩu và đầu ra tiêu thụ), tính toán chênh lệch giá, cước vận tải, bảo hiểm, chi phí lưu kho và thủ tục pháp lý (giấy phép tạm nhập tái xuất nếu thuộc diện kinh doanh có điều kiện).
- Bước 2: Đàm phán song song các điều kiện giữa Hợp đồng mua và Hợp đồng bán sao cho khớp nhau về: tên hàng, quy cách, số lượng, phẩm chất, bao bì, lịch giao hàng (hạn giao của HĐ mua phải sớm hơn HĐ bán một khoảng thời gian hợp lý), điều kiện Incoterms và chứng từ.
- Bước 3: Ký kết Hợp đồng xuất khẩu (Hợp đồng bán) trước hoặc ký đồng thời với Hợp đồng nhập khẩu (Hợp đồng mua), kèm điều khoản điều kiện ràng buộc (ví dụ: HĐ mua chỉ có hiệu lực sau khi nhận được L/C gốc của người mua cuối cùng). Thực tiễn ưu tiên chốt đầu ra trước để tránh rủi ro mua hàng về nhưng không bán được.
- Bước 4: Ký kết Hợp đồng nhập khẩu (Hợp đồng mua) và thiết lập cơ chế thanh toán đồng bộ — thường sử dụng Thư tín dụng giáp lưng (Back-to-back L/C) hoặc Thư tín dụng chuyển nhượng (Transferable L/C):
  + Người nhập khẩu cuối mở L/C gốc (Master L/C) cho thương nhân tái xuất hưởng lợi.
  + Dựa trên L/C gốc, thương nhân tái xuất yêu cầu ngân hàng mở L/C giáp lưng (hoặc chuyển nhượng) cho nhà xuất khẩu ban đầu.
- Bước 5: Tổ chức giao nhận, đổi chứng từ (thay hóa đơn thương mại, giữ bí mật thông tin nhà cung cấp gốc và khách hàng cuối), làm thủ tục hải quan tạm nhập — tái xuất và thanh quyết toán chênh lệch lợi nhuận.`,
    evaluationCriteria: {
      legalBasis: 'Điều 29 Luật Thương mại 2005, Nghị định 69/2018/NĐ-CP và quy trình nghiệp vụ tái xuất.',
      reasoning: 'Định nghĩa đúng bản chất không chế biến, phân biệt tạm nhập tái xuất và chuyển khẩu, nêu trình tự ký 2 hợp đồng ưu tiên chốt đầu ra/khớp điều kiện và dùng L/C giáp lưng.',
      conclusion: 'Nhấn mạnh nguyên tắc sống còn là đồng bộ điều khoản giữa 2 hợp đồng và bảo mật đầu mối hai bên đối tác.',
    },
    difficulty: 'hard',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 1 — Câu 9'],
  },
  {
    id: 'q-gdtmqt-rev-ch1-10',
    chapterId: 'ch1',
    chapterTitle: CH1_TITLE,
    topic: CH1_TOPIC,
    type: 'essay',
    lawReference: 'Điều 178–184 Luật Thương mại 2005 & Giáo trình GDTMQT Chương 1',
    title: 'Gia công quốc tế có những hạn chế gì? *',
    content: 'Gia công quốc tế có những hạn chế gì? *',
    legalGround: 'Điều 178–184 Luật Thương mại 2005 và Giáo trình GDTMQT Chương 1 — Gia công quốc tế',
    explanation: 'Gia công quốc tế tạo việc làm nhanh nhưng mang lại giá trị gia tăng thấp, gây phụ thuộc vào đối tác nước ngoài về nguyên liệu/đầu ra/thương hiệu và tiềm ẩn rủi ro tranh chấp định mức, môi trường.',
    modelAnswer: `Gia công quốc tế (International Processing) là phương thức sản xuất hàng xuất khẩu trong đó bên đặt gia công cung cấp nguyên phụ liệu (hoặc bán thành phẩm), thiết kế, mẫu mã và đôi khi cả máy móc để bên nhận gia công chế biến thành thành phẩm và hưởng tiền công gia công. Phương thức này có các hạn chế lớn đối với cả hai phía:

1. Hạn chế đối với bên nhận gia công (thường là doanh nghiệp các nước đang phát triển như Việt Nam):
- Giá trị gia tăng và tỷ suất lợi nhuận rất thấp: Bên nhận gia công chủ yếu chỉ bán sức lao động phổ thông (mô hình CMT — Cut, Make, Trim), phần lớn lợi nhuận rơi vào khâu thiết kế, thương hiệu và phân phối của bên đặt gia công.
- Phụ thuộc nặng nề vào đối tác nước ngoài: Phụ thuộc từ nguồn nguyên phụ liệu đầu vào, mẫu mã thiết kế đến thị trường tiêu thụ đầu ra; khó xây dựng thương hiệu riêng và kênh phân phối quốc tế độc lập.
- Rủi ro kinh tế và đơn hàng bấp bênh: Khi chi phí nhân công trong nước tăng hoặc thị trường thế giới suy thoái, bên đặt gia công dễ dàng dịch chuyển đơn hàng sang quốc gia khác có chi phí rẻ hơn.
- Nguy cơ công nghệ lạc hậu và ô nhiễm môi trường: Dễ bị chuyển giao máy móc cũ, tiêu hao nhiều năng lượng, phát sinh chất thải công nghiệp tại nước nhận gia công.
- Áp lực quản lý hải quan và định mức tiêu hao nguyên liệu: Phải theo dõi chặt chẽ báo cáo quyết toán nguyên phụ liệu miễn thuế; nếu định mức sai lệch hoặc quản lý phế liệu kém dễ bị truy thu thuế và xử phạt.

2. Hạn chế đối với bên đặt gia công:
- Khó kiểm soát trực tiếp tiến độ và chất lượng sản xuất do khoảng cách địa lý; dễ gặp rủi ro chậm giao hàng hoặc sai lỗi kỹ thuật hàng loạt.
- Rủi ro rò rỉ bí mật kinh doanh, mẫu mã thiết kế hoặc vi phạm quyền sở hữu trí tuệ (bên nhận gia công tự ý sản xuất dư bán ra ngoài).
- Rủi ro từ bất ổn chính trị, đình công, gián đoạn chuỗi cung ứng hoặc thay đổi chính sách thuế quan/xuất xứ tại nước nhận gia công.`,
    evaluationCriteria: {
      legalBasis: 'Điều 178–184 Luật Thương mại 2005 và lý thuyết Gia công quốc tế trong GDTMQT.',
      reasoning: 'Phân tích đầy đủ hạn chế ở cả hai phía (trọng tâm là giá trị gia tăng thấp, phụ thuộc nguyên liệu/thương hiệu, rủi ro dịch chuyển đơn hàng, môi trường và rủi ro kiểm soát chất lượng/SHTT).',
      conclusion: 'Gợi mở hướng khắc phục: chuyển dịch từ gia công thuần túy (CMT) sang FOB/ODM/OBM để nâng cao giá trị gia tăng.',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 1 — Câu 10'],
  },
  {
    id: 'q-gdtmqt-rev-ch1-11',
    chapterId: 'ch1',
    chapterTitle: CH1_TITLE,
    topic: CH1_TOPIC,
    type: 'essay',
    lawReference: 'Điều 63–73 Luật Thương mại 2005 & Giáo trình GDTMQT Chương 1',
    title: 'Sở giao dịch hàng hóa là gì? Các loại giao dịch tại SGD hàng hóa? *',
    content: 'Sở giao dịch hàng hóa là gì? Các loại giao dịch tại SGD hàng hóa? *',
    legalGround: 'Mục 3 Chương II Luật Thương mại 2005 (Điều 63–73) và Giáo trình GDTMQT Chương 1',
    explanation: 'Sở giao dịch hàng hóa là thị trường đặc biệt mua bán hàng hóa đồng loại, tiêu chuẩn hóa theo hợp đồng mẫu qua môi giới; gồm giao dịch giao ngay, giao dịch kỳ hạn, quyền chọn và tự bảo hiểm (Hedging).',
    modelAnswer: `1. Khái niệm Sở giao dịch hàng hóa (Commodity Exchange):
- Sở giao dịch hàng hóa là một thị trường đặc biệt, được tổ chức tại một địa điểm và thời gian cố định, nơi các bên thông qua những người môi giới do Sở giao dịch chỉ định tiến hành mua bán những mặt hàng có khối lượng lớn, tính chất đồng loại, có phẩm chất thay thế được cho nhau và đã được tiêu chuẩn hóa cao (như nông sản: cà phê, lúa mì, cao su; kim loại: đồng, nhôm; năng lượng: dầu thô).
- Đặc trưng: Hàng hóa không cần mang đến sàn; giao dịch theo hợp đồng mẫu tiêu chuẩn hóa; có cơ chế ký quỹ và thanh toán bù trừ qua Trung tâm thanh toán bù trừ (Clearing House).

2. Các loại giao dịch tại Sở giao dịch hàng hóa:
- Giao dịch giao ngay (Spot Transaction):
  + Hàng hóa được giao thực tế và thanh toán tiền ngay (hoặc trong thời hạn rất ngắn sau khi ký kết) theo giá tại thời điểm giao dịch. Tỷ trọng giao dịch này tại SGD thường thấp.
- Giao dịch kỳ hạn (Forward / Futures Transaction):
  + Hai bên thỏa thuận mua bán một lượng hàng tiêu chuẩn theo mức giá cố định tại thời điểm ký hợp đồng, nhưng việc giao hàng và thanh toán (hoặc thanh toán chênh lệch giá) được thực hiện vào một thời điểm xác định trong tương lai.
  + Đây là giao dịch chiếm tỷ trọng chủ yếu, thường dùng cho mục đích đầu cơ hưởng chênh lệch giá (đầu cơ giá lên — Bull, đầu cơ giá xuống — Bear) mà không cần giao nhận hàng thật.
- Giao dịch quyền chọn (Option Transaction):
  + Là hợp đồng trong đó người mua quyền chọn trả một khoản phí (Premium) để có quyền (nhưng không có nghĩa vụ) mua (Call Option) hoặc bán (Put Option) một lượng hàng hóa nhất định với mức giá thực hiện (Strike Price) đã thỏa thuận trước trong hoặc vào một thời hạn nhất định.
- Nghiệp vụ tự bảo hiểm / Phòng vệ giá (Hedging):
  + Là kỹ thuật kết hợp giao dịch mua/bán hàng thực tế ngoài thị trường với một giao dịch kỳ hạn ngược chiều có cùng khối lượng tại Sở giao dịch hàng hóa, nhằm triệt tiêu rủi ro biến động giá (lãi ở vị thế này bù lỗ cho vị thế kia).`,
    evaluationCriteria: {
      legalBasis: 'Điều 63–73 Luật Thương mại 2005 và Giáo trình GDTMQT Chương 1.',
      reasoning: 'Nêu đủ đặc trưng của SGD hàng hóa và phân biệt rõ giao dịch giao ngay, giao dịch kỳ hạn (kèm đầu cơ Bull/Bear), quyền chọn (Call/Put) và nghiệp vụ tự bảo hiểm (Hedging).',
      conclusion: 'Nhấn mạnh SGD hàng hóa vừa là kênh hình thành giá tham chiếu thế giới vừa là công cụ phòng ngừa rủi ro giá hiệu quả.',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 1 — Câu 11'],
  },
  {
    id: 'q-gdtmqt-rev-ch1-12',
    chapterId: 'ch1',
    chapterTitle: CH1_TITLE,
    topic: CH1_TOPIC,
    type: 'essay',
    lawReference: 'Giáo trình GDTMQT Chương 1 — Trình tự nghiệp vụ tại Sở giao dịch hàng hóa',
    title: 'Trình bày trình tự giao dịch tại sở giao dịch hàng hóa? *',
    content: 'Trình bày trình tự giao dịch tại sở giao dịch hàng hóa? *',
    legalGround: 'Giáo trình Giao dịch Thương mại Quốc tế — Quy trình giao dịch tại Sở giao dịch hàng hóa',
    explanation: 'Trình tự giao dịch gồm 6 bước khép kín từ mở tài khoản/ủy thác môi giới, đặt lệnh, chuyển lệnh vào sàn khớp lệnh, xác nhận giao dịch, ký quỹ bù trừ hàng ngày đến thanh toán hoặc tất toán hợp đồng.',
    modelAnswer: `Trình tự tiến hành một giao dịch tiêu chuẩn tại Sở giao dịch hàng hóa gồm 6 bước cơ bản sau:

- Bước 1: Lựa chọn công ty môi giới (thành viên kinh doanh của SGD) và ký hợp đồng ủy thác giao dịch
  + Khách hàng (người mua/người bán không phải thành viên sàn) mở tài khoản giao dịch tại công ty môi giới được SGD cấp phép và nộp khoản tiền ký quỹ ban đầu (Initial Margin) để đảm bảo nghĩa vụ thực hiện hợp đồng.

- Bước 2: Khách hàng ra lệnh giao dịch (Order)
  + Khách hàng gửi lệnh mua hoặc bán cho công ty môi giới, ghi rõ: tên hàng, khối lượng (số lô — lot), kỳ hạn giao hàng, loại lệnh (lệnh thị trường, lệnh giới hạn giá, lệnh dừng lỗ...) và thời hạn hiệu lực của lệnh.

- Bước 3: Chuyển lệnh vào sàn giao dịch và khớp lệnh
  + Công ty môi giới kiểm tra hạn mức ký quỹ và chuyển lệnh tới đại diện giao dịch trên sàn (hoặc hệ thống khớp lệnh điện tử của SGD).
  + Trên sàn, các nhà môi giới tiến hành chào mua/chào bán (bằng khớp lệnh điện tử hoặc hô giá/ra hiệu tay truyền thống) theo nguyên tắc ưu tiên về giá và thời gian để khớp lệnh giao dịch.

- Bước 4: Ghi nhận, xác nhận giao dịch và đăng ký tại Trung tâm thanh toán bù trừ
  + Khi lệnh khớp thành công, SGD ghi nhận hợp đồng; Trung tâm thanh toán bù trừ (Clearing House) đứng ra làm đối tác trung gian cho cả bên mua và bên bán nhằm loại trừ rủi ro mất khả năng thanh toán của đối tác.
  + Công ty môi giới gửi giấy xác nhận kết quả khớp lệnh (Confirmation) cho khách hàng.

- Bước 5: Hạch toán theo giá thị trường hàng ngày (Mark-to-Market) và quản lý ký quỹ
  + Cuối mỗi phiên giao dịch, tài khoản của khách hàng được tính lãi/lỗ theo giá đóng cửa. Nếu số dư ký quỹ giảm xuống dưới mức ký quỹ duy trì (Maintenance Margin), khách hàng nhận được lệnh gọi ký quỹ bổ sung (Margin Call).

- Bước 6: Thực hiện hoặc thanh lý (tất toán) hợp đồng khi đến hạn
  + Tất toán bằng giao dịch đối ứng (phổ biến nhất — trên 95%): Trước ngày đáo hạn, khách hàng thực hiện lệnh ngược chiều (đã mua thì bán lại, đã bán thì mua lại) để đóng vị thế và chỉ thanh toán khoản chênh lệch giá bằng tiền.
  + Giao nhận hàng thực tế: Nếu giữ hợp đồng đến ngày đáo hạn, người bán giao hàng tại kho chỉ định của SGD (bằng chứng nhận kho hàng — Warrant) và người mua thanh toán toàn bộ giá trị hợp đồng.`,
    evaluationCriteria: {
      legalBasis: 'Quy trình nghiệp vụ chuẩn tại Sở giao dịch hàng hóa theo Giáo trình GDTMQT.',
      reasoning: 'Trình bày logic theo đúng tuần tự 6 bước, nêu rõ vai trò của công ty môi giới, ký quỹ (Margin), Trung tâm thanh toán bù trừ và 2 cách tất toán hợp đồng.',
      conclusion: 'Khẳng định cơ chế thanh toán bù trừ và ký quỹ là xương sống đảm bảo an toàn cho giao dịch trên sàn.',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 1 — Câu 12'],
  },
  {
    id: 'q-gdtmqt-rev-ch1-13',
    chapterId: 'ch1',
    chapterTitle: CH1_TITLE,
    topic: CH1_TOPIC,
    type: 'essay',
    lawReference: 'Hiệp định GATS (WTO — Mode 2: Tiêu dùng ngoài lãnh thổ) & Giáo trình GDTMQT',
    title: 'Du lịch quốc tế là gì? Những lợi thế của hoạt động du lịch quốc tế trong điều kiện toàn cầu hóa? *',
    content: 'Du lịch quốc tế là gì? Những lợi thế của hoạt động du lịch quốc tế trong điều kiện toàn cầu hóa? *',
    legalGround: 'Hiệp định GATS (WTO — Phương thức 2: Tiêu dùng ngoài lãnh thổ) & Giáo trình GDTMQT',
    explanation: 'Du lịch quốc tế là hoạt động xuất nhập khẩu dịch vụ tại chỗ (xuất khẩu vô hình); toàn cầu hóa tạo ra lợi thế vượt trội về hạ tầng kết nối, nới lỏng thị thực, quảng bá số và nhu cầu trải nghiệm đa văn hóa.',
    modelAnswer: `1. Khái niệm Du lịch quốc tế (International Tourism):
- Du lịch quốc tế là hoạt động di chuyển của con người ra khỏi quốc gia thường trú sang một quốc gia khác trong một khoảng thời gian nhất định (không nhằm mục đích cư trú lâu dài hay làm việc hưởng lương tại nơi đến) để tham quan, nghỉ dưỡng, công tác, học tập, khám chữa bệnh hoặc giao lưu văn hóa.
- Dưới góc độ thương mại quốc tế (Hiệp định GATS — WTO), du lịch quốc tế thuộc Phương thức 2 (Tiêu dùng ngoài lãnh thổ — Consumption Abroad) và được xem là hoạt động "xuất khẩu tại chỗ" (xuất khẩu vô hình): nước đón khách thu ngoại tệ thông qua cung cấp dịch vụ lưu trú, ăn uống, vận chuyển, vui chơi giải trí và bán hàng lưu niệm ngay trên lãnh thổ mình.

2. Những lợi thế của hoạt động du lịch quốc tế trong điều kiện toàn cầu hóa:
- Mở rộng quy mô thị trường và tăng nguồn thu ngoại tệ hiệu quả ("công nghiệp không khói"):
  + Không tốn chi phí vận tải hàng hóa xuất khẩu hay chịu rào cản thuế quan biên giới như hàng hóa hữu hình; giúp cải thiện cán cân thanh toán dịch vụ quốc tế.
- Hạ tầng giao thông và công nghệ thông tin phát triển vượt bậc:
  + Mạng lưới hàng không giá rẻ, đường bay thẳng quốc tế, nền tảng đặt phòng/vé trực tuyến toàn cầu (OTA), thanh toán thẻ/ví điện tử xuyên biên giới và truyền thông số giúp du khách tiếp cận điểm đến dễ dàng, giảm mạnh chi phí giao dịch.
- Xu hướng tự do hóa đi lại và hợp tác quốc tế:
  + Nhiều quốc gia áp dụng chính sách miễn thị thực (visa), cấp thị thực điện tử (e-visa) và liên kết tuyến du lịch khu vực (như ASEAN, Schengen), thúc đẩy mạnh dòng khách qua biên giới.
- Hiệu ứng lan tỏa đa ngành và tạo việc làm rộng lớn:
  + Kích thích phát triển đồng bộ các ngành bổ trợ như hàng không, khách sạn, ẩm thực, nông sản đặc sản, thủ công mỹ nghệ và bất động sản nghỉ dưỡng.
- Quảng bá hình ảnh quốc gia và thu hút đầu tư — thương mại:
  + Du lịch quốc tế tạo cầu nối giao lưu văn hóa, nâng cao vị thế mềm của quốc gia và mở ra cơ hội xúc tiến thương mại, đầu tư nước ngoài (FDI) dài hạn.`,
    evaluationCriteria: {
      legalBasis: 'Gắn khái niệm du lịch quốc tế với thương mại dịch vụ (GATS Mode 2 — xuất khẩu tại chỗ).',
      reasoning: 'Phân tích cụ thể các lợi thế do toàn cầu hóa mang lại: kết nối hàng không/công nghệ số, tự do hóa thị thực, thu ngoại tệ không chịu thuế quan, lan tỏa đa ngành.',
      conclusion: 'Khẳng định du lịch quốc tế là ngành xuất khẩu dịch vụ mũi nhọn hưởng lợi trực tiếp từ hội nhập toàn cầu.',
    },
    difficulty: 'easy',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 1 — Câu 13'],
  },
  {
    id: 'q-gdtmqt-rev-ch1-14',
    chapterId: 'ch1',
    chapterTitle: CH1_TITLE,
    topic: CH1_TOPIC,
    type: 'essay',
    lawReference: 'Điều 3 & Điều 16–18 Luật Thương mại 2005 & Giáo trình GDTMQT Chương 1',
    title: 'Khi nào thì đặt văn phòng đại diện ở nước ngoài? Mục đích để làm gì? *',
    content: 'Khi nào thì đặt văn phòng đại diện ở nước ngoài? Mục đích để làm gì? *',
    legalGround: 'Luật Thương mại 2005 (về Văn phòng đại diện thương nhân) & Giáo trình GDTMQT',
    explanation: 'Doanh nghiệp đặt văn phòng đại diện ở nước ngoài khi thị trường có tiềm năng lớn hoặc đã có quan hệ giao dịch thường xuyên nhưng chưa đủ điều kiện lập chi nhánh/công ty con; mục đích là xúc tiến thương mại, nghiên cứu thị trường và hỗ trợ giao dịch (không trực tiếp kinh doanh sinh lời).',
    modelAnswer: `1. Khi nào doanh nghiệp nên đặt Văn phòng đại diện (Representative Office) ở nước ngoài?
- Khi doanh nghiệp xác định thị trường nước ngoài đó là thị trường mục tiêu có tiềm năng tăng trưởng lớn và cần hiện diện thường xuyên để nghiên cứu sâu trước khi quyết định đầu tư lớn (lập chi nhánh hoặc công ty con).
- Khi kim ngạch xuất nhập khẩu, số lượng đối tác, đại lý hoặc dự án tại thị trường đó đã đạt quy mô đáng kể, đòi hỏi nhân sự thường trực để giám sát, đôn đốc thực hiện hợp đồng và xử lý kịp thời vướng mắc.
- Khi doanh nghiệp chưa đủ nguồn lực tài chính, nhân sự quản trị hoặc còn gặp rào cản pháp lý/thuế tại nước sở tại nên chưa muốn thành lập pháp nhân kinh doanh độc lập.
- Khi chi phí duy trì văn phòng đại diện thấp hơn chi phí cử đoàn công tác thường xuyên hoặc chi phí rủi ro khi giao dịch hoàn toàn từ xa.

2. Mục đích của Văn phòng đại diện ở nước ngoài:
Lưu ý pháp lý quan trọng: Văn phòng đại diện là đơn vị phụ thuộc của doanh nghiệp, KHÔNG có tư cách pháp nhân độc lập và KHÔNG được thực hiện hoạt động kinh doanh sinh lời trực tiếp (không tự ký hợp đồng mua bán hàng hóa vì mục đích lợi nhuận nếu không có ủy quyền riêng hợp pháp). Mục đích chính gồm:
- Thực hiện chức năng văn phòng liên lạc: Làm cầu nối thông tin thường trực giữa công ty mẹ với khách hàng, nhà cung cấp, cơ quan quản lý và hiệp hội ngành hàng tại nước sở tại.
- Nghiên cứu thị trường và tìm kiếm đối tác: Thu thập thông tin về nhu cầu, thị hiếu, đối thủ cạnh tranh, giá cả, chính sách thuế quan và pháp luật bản địa; tìm kiếm khách hàng và nhà phân phối mới.
- Xúc tiến thương mại và quảng bá thương hiệu: Tham gia hội chợ triển lãm quốc tế, giới thiệu sản phẩm mẫu, xây dựng hình ảnh doanh nghiệp tại địa phương.
- Hỗ trợ đàm phán và giám sát thực hiện hợp đồng: Thúc đẩy tiến độ ký kết hợp đồng cho công ty mẹ, theo dõi giao nhận, bảo hành, chăm sóc khách hàng sau bán hàng và hỗ trợ giải quyết khiếu nại nhanh chóng.`,
    evaluationCriteria: {
      legalBasis: 'Bản chất pháp lý của Văn phòng đại diện (đơn vị phụ thuộc, không trực tiếp kinh doanh sinh lời).',
      reasoning: 'Trả lời tách bạch 2 ý: thời điểm/điều kiện nên mở VPĐD và các nhóm mục đích hoạt động cụ thể.',
      conclusion: 'Khẳng định VPĐD là bước đệm chi phí thấp, rủi ro thấp trước khi hiện diện thương mại sâu hơn.',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 1 — Câu 14'],
  },
  {
    id: 'q-gdtmqt-rev-ch1-15',
    chapterId: 'ch1',
    chapterTitle: CH1_TITLE,
    topic: CH1_TOPIC,
    type: 'essay',
    lawReference: 'Giáo trình GDTMQT & Kinh doanh Quốc tế — Phương thức Đầu tư Liên doanh (Joint Venture)',
    title: 'Công ty liên doanh ở nước ngoài nhằm mục đích gì? *',
    content: 'Công ty liên doanh ở nước ngoài nhằm mục đích gì? *',
    legalGround: 'Giáo trình Giao dịch Thương mại Quốc tế — Đầu tư trực tiếp ra nước ngoài (Joint Venture)',
    explanation: 'Thành lập công ty liên doanh ở nước ngoài nhằm kết hợp nguồn lực/công nghệ với lợi thế địa phương của đối tác, chia sẻ vốn và rủi ro, đồng thời vượt qua rào cản pháp lý và thương mại.',
    modelAnswer: `Công ty liên doanh ở nước ngoài (International Joint Venture — IJV) là pháp nhân mới được thành lập trên cơ sở góp vốn, cùng quản trị, cùng chia sẻ lợi nhuận và rủi ro giữa doanh nghiệp trong nước với một hoặc nhiều đối tác tại nước sở tại. Doanh nghiệp thành lập công ty liên doanh ở nước ngoài nhằm các mục đích trọng tâm sau:

1. Tận dụng hiểu biết thị trường và mạng lưới sẵn có của đối tác địa phương:
- Đối tác bản địa am hiểu sâu sắc văn hóa tiêu dùng, ngôn ngữ, tập quán kinh doanh, hệ thống phân phối và có sẵn mối quan hệ với nhà cung cấp, khách hàng cũng như cơ quan quản lý nước sở tại, giúp rút ngắn thời gian thâm nhập thị trường.

2. Chia sẻ gánh nặng vốn đầu tư và phân tán rủi ro:
- Giảm nhu cầu vốn đầu tư ban đầu so với việc tự lập công ty 100% vốn; chia sẻ rủi ro tài chính, rủi ro thị trường và rủi ro chính trị (nhất là nguy cơ bị quốc hữu hóa hoặc phân biệt đối xử).

3. Vượt qua rào cản pháp lý và rào cản thương mại:
- Nhiều quốc gia hạn chế tỷ lệ sở hữu nước ngoài trong các ngành nhạy cảm (viễn thông, tài chính, năng lượng, vận tải), bắt buộc nhà đầu tư nước ngoài phải liên doanh với doanh nghiệp nội địa mới được cấp phép hoạt động.
- Sản xuất tại chỗ thông qua liên doanh còn giúp tránh thuế nhập khẩu cao, hạn ngạch và các biện pháp phòng vệ thương mại.

4. Kết hợp và bổ sung thế mạnh công nghệ — nguồn lực:
- Một bên đóng góp công nghệ, thương hiệu, năng lực quản trị và tài chính; bên còn lại đóng góp đất đai, nhà xưởng, nhân công giá rẻ, nguồn nguyên liệu hoặc giấy phép kinh doanh, tạo ra sức mạnh cộng hưởng (Synergy).

5. Đạt lợi thế kinh tế nhờ quy mô và mở rộng thị phần nhanh:
- Nhanh chóng chiếm lĩnh thị phần, giảm chi phí sản xuất — logistics và tạo bàn đạp xuất khẩu sang các nước lân cận trong cùng khối thương mại tự do (FTA).`,
    evaluationCriteria: {
      legalBasis: 'Định nghĩa chuẩn bản chất của Công ty liên doanh quốc tế (góp vốn, đồng quản trị, chia sẻ rủi ro/lợi nhuận).',
      reasoning: 'Nêu đầy đủ 5 nhóm mục đích: tận dụng am hiểu/kênh phân phối bản địa, chia sẻ vốn và rủi ro, vượt rào cản pháp lý/thuế quan, bổ trợ nguồn lực và mở rộng thị phần.',
      conclusion: 'Cân bằng ngắn gọn: tuy hiệu quả để thâm nhập thị trường, liên doanh đòi hỏi thỏa thuận quản trị rõ ràng để tránh xung đột lợi ích.',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 1 — Câu 15'],
  },
  {
    id: 'q-gdtmqt-rev-ch1-16',
    chapterId: 'ch1',
    chapterTitle: CH1_TITLE,
    topic: CH1_TOPIC,
    type: 'essay',
    lawReference: 'Giáo trình Kinh doanh Quốc tế & GDTMQT — Công ty đa quốc gia (MNC) và Công ty toàn cầu (Global Company)',
    title: 'Công ty đa quốc gia là gì? Sự khác nhau với công ty toàn cầu? *',
    content: 'Công ty đa quốc gia là gì? Sự khác nhau với công ty toàn cầu? *',
    legalGround: 'Giáo trình GDTMQT & Kinh doanh Quốc tế — Phân loại doanh nghiệp hoạt động quốc tế',
    explanation: 'Công ty đa quốc gia (MNC/MNE) sở hữu và kiểm soát hoạt động sản xuất — kinh doanh tại nhiều quốc gia với mức độ thích nghi địa phương cao, trong khi công ty toàn cầu coi cả thế giới là một thị trường thống nhất, ưu tiên tiêu chuẩn hóa và tập trung hóa toàn cầu.',
    modelAnswer: `1. Khái niệm Công ty đa quốc gia (Multinational Corporation — MNC / MNE):
- Theo nghĩa rộng, công ty đa quốc gia là doanh nghiệp có trụ sở chính tại một quốc gia (chính quốc) nhưng sở hữu, kiểm soát và điều hành các cơ sở sản xuất, chi nhánh, công ty con hoạt động kinh doanh tại ít nhất hai quốc gia trở lên thông qua đầu tư trực tiếp nước ngoài (FDI).
- Theo nghĩa chiến lược (mô hình đa nội địa — Multidomestic/MNC), công ty đa quốc gia thường tổ chức các công ty con hoạt động tương đối độc lập tại từng nước, tập trung điều chỉnh sản phẩm và chiến lược tiếp thị phù hợp với từng thị trường bản địa.

2. Sự khác nhau cơ bản giữa Công ty đa quốc gia (theo định hướng đa nội địa) và Công ty toàn cầu (Global Company):

- Tư duy thị trường:
  + Công ty đa quốc gia: Coi mỗi quốc gia là một thị trường riêng biệt với nhu cầu, văn hóa và quy định khác nhau.
  + Công ty toàn cầu: Coi toàn bộ thế giới là một thị trường thống nhất duy nhất (One Global Market).

- Chiến lược sản phẩm và tiếp thị:
  + Công ty đa quốc gia: Ưu tiên địa phương hóa (Localization), thiết kế sản phẩm, bao bì và thông điệp marketing riêng cho từng nước.
  + Công ty toàn cầu: Ưu tiên tiêu chuẩn hóa (Standardization), cung cấp sản phẩm đồng nhất trên toàn thế giới để tối ưu hóa lợi thế kinh tế nhờ quy mô và giảm chi phí.

- Mức độ tập trung quyền lực quản trị:
  + Công ty đa quốc gia: Phân quyền mạnh cho các chi nhánh/công ty con ở từng quốc gia; mỗi công ty con có thể tự thực hiện đầy đủ chuỗi giá trị (R&D, sản xuất, marketing).
  + Công ty toàn cầu: Tập trung quyền quyết định chiến lược cao tại trụ sở chính; các công ty con thực thi theo kế hoạch thống nhất toàn cầu.

- Tổ chức chuỗi cung ứng và R&D:
  + Công ty đa quốc gia: Sản xuất và R&D phân tán theo từng thị trường sở tại, mức độ liên kết giữa các công ty con không cao.
  + Công ty toàn cầu: Chuyên môn hóa và tích hợp chặt chẽ toàn cầu — đặt R&D, sản xuất linh kiện, lắp ráp ở những quốc gia có lợi thế chi phí/công nghệ tốt nhất rồi phân phối đi toàn thế giới.

- Nguồn nhân lực lãnh đạo:
  + Công ty đa quốc gia: Thường ưu tiên quản lý người địa phương điều hành từng chi nhánh (đa tâm — Polycentric).
  + Công ty toàn cầu: Tuyển chọn nhân sự giỏi nhất toàn cầu không phân biệt quốc tịch (địa tâm — Geocentric) hoặc điều phối chặt từ trụ sở chính.`,
    evaluationCriteria: {
      legalBasis: 'Định nghĩa chuẩn MNC và khung phân biệt MNC (đa nội địa) vs Công ty toàn cầu.',
      reasoning: 'So sánh rõ trên 5 tiêu chí cốt lõi: tư duy thị trường, sản phẩm (địa phương hóa vs tiêu chuẩn hóa), phân quyền vs tập trung, chuỗi giá trị và nhân sự.',
      conclusion: 'Tổng kết: MNC mạnh về thích nghi địa phương, còn Công ty toàn cầu mạnh về hiệu quả chi phí và quy mô toàn cầu.',
    },
    difficulty: 'hard',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 1 — Câu 16'],
  },
  {
    id: 'q-gdtmqt-rev-ch1-17',
    chapterId: 'ch1',
    chapterTitle: CH1_TITLE,
    topic: CH1_TOPIC,
    type: 'essay',
    lawReference: 'Giáo trình Kinh doanh Quốc tế & GDTMQT — Công ty toàn cầu (Global Enterprise)',
    title: 'Công ty toàn cầu có đặc điểm gì? Cơ cấu tổ chức của công ty toàn cầu? *',
    content: 'Công ty toàn cầu có đặc điểm gì? Cơ cấu tổ chức của công ty toàn cầu? *',
    legalGround: 'Giáo trình GDTMQT & Quản trị Kinh doanh Quốc tế — Đặc điểm và mô hình tổ chức công ty toàn cầu',
    explanation: 'Công ty toàn cầu vận hành dựa trên tiêu chuẩn hóa, tích hợp chuỗi giá trị toàn cầu và tập trung chiến lược; cơ cấu tổ chức phổ biến gồm cơ cấu sản phẩm toàn cầu, địa lý toàn cầu, chức năng toàn cầu và cơ cấu ma trận.',
    modelAnswer: `1. Đặc điểm của Công ty toàn cầu (Global Company):
- Xem thế giới là một thị trường thống nhất: Chiến lược kinh doanh, tài chính và cạnh tranh được hoạch định ở tầm vĩ mô toàn cầu thay vì tách rời từng quốc gia.
- Tiêu chuẩn hóa cao sản phẩm và quy trình: Sản phẩm, thương hiệu và tiêu chuẩn chất lượng có tính đồng nhất rất cao trên toàn thế giới nhằm tối đa hóa lợi thế kinh tế theo quy mô (Economies of Scale) và đường cong kinh nghiệm.
- Tối ưu hóa vị trí chuỗi giá trị toàn cầu: Tách rời các công đoạn (R&D, cung ứng nguyên liệu, sản xuất linh kiện, lắp ráp, trung tâm dịch vụ) và bố trí mỗi công đoạn tại quốc gia có lợi thế so sánh tối ưu nhất.
- Tính tích hợp và phụ thuộc lẫn nhau cao: Các công ty con trên toàn cầu liên kết chặt chẽ thành một mạng lưới cung ứng thống nhất; dòng hàng hóa, vốn, công nghệ và dữ liệu lưu chuyển xuyên biên giới liên tục.
- Quản trị chiến lược tập trung tại trụ sở chính: Các quyết định lớn về đầu tư, R&D, định vị thương hiệu và phân bổ vốn do tổng công ty điều phối thống nhất.
- Đội ngũ nhân sự và nguồn vốn mang tính quốc tế: Huy động vốn trên các thị trường tài chính quốc tế và sử dụng nhân tài đa quốc tịch.

2. Cơ cấu tổ chức của Công ty toàn cầu:
Tùy theo đặc điểm danh mục sản phẩm và mức độ đa dạng thị trường, công ty toàn cầu thường áp dụng một trong các mô hình tổ chức sau:

- Cơ cấu theo sản phẩm toàn cầu (Global Product Division Structure — phổ biến nhất cho chiến lược toàn cầu):
  + Chia công ty thành các khối/bộ phận theo từng dòng sản phẩm chủ lực; mỗi bộ phận chịu trách nhiệm toàn diện từ R&D, sản xuất đến tiêu thụ dòng sản phẩm đó trên phạm vi toàn cầu.
  + Ưu điểm: Tối ưu tiêu chuẩn hóa, giảm chi phí và đẩy nhanh chuyển giao công nghệ.

- Cơ cấu theo khu vực địa lý toàn cầu (Global Area/Geographic Structure):
  + Chia thế giới thành các vùng địa lý (Châu Á - Thái Bình Dương, Châu Âu, Bắc Mỹ...); mỗi giám đốc khu vực điều hành toàn bộ hoạt động trong vùng.
  + Phù hợp khi nhu cầu tiêu dùng có sự khác biệt đáng kể giữa các châu lục.

- Cơ cấu theo chức năng toàn cầu (Global Functional Structure):
  + Chia theo các phòng ban chức năng quản trị trên toàn cầu (Sản xuất toàn cầu, Marketing toàn cầu, Tài chính toàn cầu, R&D toàn cầu).
  + Phù hợp với doanh nghiệp có ít dòng sản phẩm mang tính đồng nhất rất cao (như dầu khí, khai khoáng, hàng không).

- Cơ cấu ma trận toàn cầu (Global Matrix Structure):
  + Kết hợp đồng thời hai chiều quản lý (thường là theo Dòng sản phẩm và theo Khu vực địa lý).
  + Giúp vừa tận dụng được hiệu quả quy mô toàn cầu vừa phản ứng linh hoạt với đặc thù địa phương, nhưng đòi hỏi cơ chế phối hợp tốt để tránh chồng chéo quyền chỉ huy.`,
    evaluationCriteria: {
      legalBasis: 'Lý thuyết quản trị công ty toàn cầu trong Giáo trình GDTMQT & Kinh doanh Quốc tế.',
      reasoning: 'Nêu đủ các đặc điểm nhận diện của công ty toàn cầu và trình bày rõ 4 mô hình cơ cấu tổ chức (Sản phẩm, Khu vực địa lý, Chức năng và Ma trận).',
      conclusion: 'Nhấn mạnh cơ cấu theo sản phẩm toàn cầu và cơ cấu ma trận là hai lựa chọn phổ biến nhất của các tập đoàn toàn cầu hiện đại.',
    },
    difficulty: 'hard',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 1 — Câu 17'],
  },
];

export const GDTMQT_REVIEW_CH2_QUESTIONS: Question[] = [
  {
    id: 'q-gdtmqt-rev-ch2-01',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Phòng Thương mại Quốc tế (ICC) — Incoterms® 1936 đến Incoterms® 2020 (Pub. No. 723)',
    title: 'Incoterms là gì? Quá trình hình thành và phát triển của Incoterms? *',
    content: 'Incoterms là gì? Quá trình hình thành và phát triển của Incoterms? *',
    legalGround: 'Phòng Thương mại Quốc tế (ICC) — Hệ thống các phiên bản Incoterms (1936–2020)',
    explanation: 'Incoterms là bộ quy tắc tập quán thương mại quốc tế do ICC ban hành nhằm giải thích thống nhất các điều kiện giao hàng; được ban hành lần đầu năm 1936 và đã qua 8 lần sửa đổi đến phiên bản Incoterms 2020.',
    modelAnswer: `1. Khái niệm Incoterms:
- Incoterms (viết tắt của International Commercial Terms — Các điều kiện thương mại quốc tế) là bộ quy tắc do Phòng Thương mại Quốc tế (ICC — International Chamber of Commerce, trụ sở tại Paris) ban hành nhằm giải thích thống nhất các tập quán thương mại phổ biến nhất liên quan đến việc giao nhận hàng hóa trong hợp đồng mua bán hàng hóa (quốc tế và nội địa).
- Về bản chất pháp lý: Incoterms là tập quán thương mại có tính tùy ý (không phải điều ước quốc tế hay luật bắt buộc), chỉ có hiệu lực ràng buộc khi hai bên dẫn chiếu cụ thể trong hợp đồng.

2. Quá trình hình thành và phát triển của Incoterms:
Từ khi ra đời năm 1936 đến nay, Incoterms đã được ICC sửa đổi, bổ sung 8 lần (tổng cộng 9 phiên bản) nhằm thích ứng với sự phát triển của vận tải container, thương mại điện tử và an ninh chuỗi cung ứng:
- Incoterms 1936 (Phiên bản đầu tiên): Gồm 7 điều kiện (EXW, FCA, FOT/FOR, FAS, FOB, C&F, CIF) — chủ yếu phục vụ vận tải đường biển và đường sắt truyền thống.
- Incoterms 1953: Bổ sung điều kiện vận tải đường bộ/đường sắt và EXS, EXQ (tổng 9 điều kiện).
- Incoterms 1967: Bổ sung 2 điều kiện DAF và DDP (tổng 11 điều kiện).
- Incoterms 1976: Bổ sung điều kiện FOB Airport cho vận tải hàng không (tổng 12 điều kiện).
- Incoterms 1980: Bổ sung CIP và FRC (Free Carrier) để thích ứng với sự bùng nổ của vận tải container và vận tải đa phương thức (14 điều kiện).
- Incoterms 1990: Sắp xếp lại toàn bộ thành 13 điều kiện chia làm 4 nhóm (E, F, C, D) theo mức độ tăng dần nghĩa vụ người bán; chấp nhận chứng từ điện tử (EDI).
- Incoterms 2000: Giữ nguyên 13 điều kiện (4 nhóm E, F, C, D), điều chỉnh nghĩa vụ thông quan xuất khẩu (FAS) và thông quan nhập khẩu (DEQ), làm rõ nghĩa vụ bốc/dỡ hàng trong FCA.
- Incoterms 2010: Rút gọn từ 13 xuống còn 11 điều kiện, phân loại lại theo 2 nhóm phương thức vận tải (7 điều kiện mọi phương thức và 4 điều kiện đường biển/thủy nội địa); thay DAF, DES, DEQ, DDU bằng DAT và DAP; bỏ khái niệm "lan can tàu" (ship's rail) trong FOB, CFR, CIF thay bằng "đặt trên boong tàu" (on board).
- Incoterms 2020 (có hiệu lực từ 01/01/2020, hiện hành): Giữ 11 điều kiện, đổi tên DAT thành DPU (Delivered at Place Unloaded — giao tại bất kỳ địa điểm nào đã dỡ), nâng mức bảo hiểm bắt buộc của CIP lên ICC (A) (CIF giữ ICC C), cho phép vận đơn có ghi chú "on board" trong FCA, bổ sung quy định vận chuyển bằng phương tiện tự có (FCA, DAP, DPU, DDP) và làm rõ nghĩa vụ an ninh chuỗi cung ứng.`,
    evaluationCriteria: {
      legalBasis: 'Các mốc lịch sử chính thức của ICC: 1936, 1953, 1967, 1976, 1980, 1990, 2000, 2010 và 2020.',
      reasoning: 'Nêu chính xác định nghĩa, bản chất tùy ý của Incoterms và diễn tiến các cột mốc lớn (nhất là 1990, 2000, 2010, 2020).',
      conclusion: 'Khẳng định Incoterms liên tục được cập nhật để phản ánh thực tiễn vận tải và logistics hiện đại.',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 1'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-02',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2020 (ICC Pub. No. 723) — Phần Giới thiệu & Cấu trúc 10 cặp nghĩa vụ A1–A10 / B1–B10',
    title: 'Nội dung của Incoterms đề cập đến những vấn đề gì? *',
    content: 'Nội dung của Incoterms đề cập đến những vấn đề gì? *',
    legalGround: 'Incoterms® 2020 — Phạm vi điều chỉnh (3 trụ cột: Nghĩa vụ, Rủi ro, Chi phí) và 10 cặp điều khoản A1–A10 / B1–B10',
    explanation: 'Incoterms giải quyết 3 vấn đề cốt lõi (phân chia nghĩa vụ, điểm chuyển giao rủi ro và phân chia chi phí) thông qua 10 nhóm điều khoản A1–A10/B1–B10, và KHÔNG điều chỉnh chuyển quyền sở hữu, thanh toán hay vi phạm hợp đồng.',
    modelAnswer: `1. Ba vấn đề cốt lõi mà Incoterms đề cập:
- Nghĩa vụ (Obligations): Phân định rõ bên nào (người bán hay người mua) chịu trách nhiệm thực hiện từng công việc trong quá trình giao nhận hàng hóa: tổ chức vận tải, mua bảo hiểm, đóng gói, kiểm tra, cung cấp chứng từ giao hàng, làm thủ tục hải quan xuất khẩu/quá cảnh/nhập khẩu và đáp ứng yêu cầu an ninh.
- Rủi ro (Risk): Xác định chính xác thời điểm và địa điểm chuyển giao rủi ro mất mát, hư hỏng hàng hóa từ người bán sang người mua.
- Chi phí (Costs): Xác định bên nào phải trả các loại chi phí liên quan đến hàng hóa (đóng gói, bốc xếp, vận chuyển, bảo hiểm, thuế và lệ phí hải quan, kiểm tra hàng hóa) và điểm ranh giới phân chia chi phí.

2. Cấu trúc chi tiết gồm 10 cặp nghĩa vụ đối xứng (A1–A10 của Người bán và B1–B10 của Người mua trong Incoterms 2020):
- A1/B1: Nghĩa vụ chung (giao hàng & hóa đơn / trả tiền).
- A2/B2: Giao hàng / Nhận hàng.
- A3/B3: Chuyển giao rủi ro.
- A4/B4: Vận tải.
- A5/B5: Bảo hiểm.
- A6/B6: Chứng từ giao hàng / vận tải.
- A7/B7: Thông quan xuất khẩu / nhập khẩu.
- A8/B8: Kiểm tra / Đóng gói / Ký mã hiệu.
- A9/B9: Phân chia chi phí.
- A10/B10: Thông báo cho nhau.

3. Những vấn đề Incoterms KHÔNG đề cập (phạm vi loại trừ quan trọng):
- Thời điểm chuyển giao quyền sở hữu hàng hóa.
- Giá cả, đồng tiền và phương thức thanh toán (T/T, L/C...).
- Biện pháp chế tài khi vi phạm hợp đồng, phạt vi phạm, bồi thường thiệt hại, miễn trách do bất khả kháng hay giải quyết tranh chấp.
- Tính hiệu lực của hợp đồng hoặc quy cách phẩm chất chi tiết của hàng hóa.`,
    evaluationCriteria: {
      legalBasis: 'Cấu trúc 3 trụ cột và 10 cặp điều khoản A1–A10/B1–B10 trong Incoterms 2020.',
      reasoning: 'Trình bày rõ cả phần "Incoterms điều chỉnh gì" và "Incoterms không điều chỉnh gì".',
      conclusion: 'Nhấn mạnh Incoterms chỉ giải quyết nghĩa vụ giao hàng, chi phí và rủi ro, không thay thế toàn bộ hợp đồng mua bán.',
    },
    difficulty: 'easy',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 2'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-03',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2020 — Hướng dẫn sử dụng (Guidance Notes)',
    title: 'Những lưu ý khi sử dụng Incoterms? *',
    content: 'Những lưu ý khi sử dụng Incoterms? *',
    legalGround: 'Incoterms® 2020 (ICC Pub. No. 723) — Nguyên tắc áp dụng thực tiễn',
    explanation: 'Khi sử dụng Incoterms cần dẫn chiếu rõ phiên bản, ghi cụ thể địa điểm/cảng chỉ định, chọn đúng quy tắc theo phương thức vận tải (đặc biệt hàng container), hiểu rõ tính tùy ý và tránh biến thể tùy tiện.',
    modelAnswer: `Khi vận dụng Incoterms vào hợp đồng ngoại thương, doanh nghiệp cần nắm vững 7 lưu ý quan trọng sau:

1. Phải dẫn chiếu rõ phiên bản Incoterms trong hợp đồng:
- Incoterms không mang tính bắt buộc tự động và phiên bản mới không phủ nhận phiên bản cũ. Do đó phải ghi rõ phiên bản áp dụng, ví dụ: "CIF Hai Phong Port, Vietnam, Incoterms® 2020". Nếu không ghi rõ phiên bản, dễ phát sinh tranh chấp (ví dụ: mức bảo hiểm CIP theo 2010 là ICC C còn theo 2020 là ICC A).

2. Chỉ định địa điểm hoặc cảng càng cụ thể, chính xác càng tốt:
- Địa điểm ghi sau quy tắc Incoterms quyết định điểm chuyển rủi ro hoặc điểm đích tính cước. Nên ghi rõ tên địa điểm/cảng/kho cụ thể (ví dụ: "FCA Cat Lai Terminal, Ho Chi Minh City, Incoterms® 2020") thay vì chỉ ghi tên thành phố chung chung.

3. Chọn đúng điều kiện phù hợp với phương thức vận tải (nhất là hàng container):
- 4 quy tắc FAS, FOB, CFR, CIF CHỈ áp dụng cho vận tải đường biển và đường thủy nội địa (hàng rời, hàng không đóng container).
- Đối với hàng đóng container giao tại bãi CY/CFS hoặc vận tải đa phương thức, đường bộ, đường hàng không, nên dùng 7 quy tắc mọi phương thức (đặc biệt thay FOB bằng FCA, CFR bằng CPT, CIF bằng CIP) để tránh khoảng trống rủi ro khi hàng nằm tại bãi cảng chờ xếp lên tàu.

4. Hiểu đúng điểm chuyển giao rủi ro khác điểm chuyển giao chi phí ở nhóm C:
- Trong CFR, CIF, CPT, CIP, có hai điểm tới hạn khác nhau: rủi ro chuyển sang người mua ngay tại nơi/cảng đi khi giao cho người chuyên chở/lên tàu, nhưng người bán trả cước phí (và bảo hiểm) tới cảng/nơi đến.

5. Incoterms chỉ điều chỉnh giao hàng, chi phí và rủi ro — không thay thế hợp đồng:
- Hai bên vẫn phải quy định rõ trong hợp đồng các điều khoản chuyển quyền sở hữu, thanh toán, phẩm chất, khiếu nại, phạt vi phạm, bất khả kháng và luật áp dụng/trọng tài.

6. Cẩn trọng với các biến thể (Variants) của Incoterms:
- Incoterms cho phép các bên thỏa thuận sửa đổi bổ sung (như FOB Stowed, CIF Landed, EXW Loaded), nhưng nếu dùng biến thể phải quy định thật rõ trong hợp đồng bên nào chịu rủi ro và chi phí cho phần việc bổ sung đó để tránh hiểu nhầm.

7. Lưu ý năng lực thông quan và kiểm tra thực tế ở EXW và DDP:
- Trong EXW, người mua nước ngoài khó tự làm thủ tục thông quan xuất khẩu tại nước người bán (nên cân nhắc FCA).
- Trong DDP, người bán nước ngoài khó đứng tên làm thủ tục thông quan nhập khẩu và nộp thuế tại nước người mua (nên cân nhắc DAP/DPU).`,
    evaluationCriteria: {
      legalBasis: 'Hướng dẫn sử dụng chính thức của ICC trong Incoterms 2010 và Incoterms 2020.',
      reasoning: 'Nêu đủ các lưu ý cốt lõi: ghi rõ phiên bản, ghi cụ thể địa điểm, phân biệt vận tải biển vs container, phân biệt điểm rủi ro/chi phí nhóm C, phạm vi loại trừ, biến thể và thông quan EXW/DDP.',
      conclusion: 'Khẳng định áp dụng chuẩn xác Incoterms giúp phòng ngừa phần lớn tranh chấp giao nhận trong TMQT.',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 3'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-04',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2020 — Quy tắc EXW (Ex Works / Giao tại xưởng), Mục A1–A10',
    title: 'Trình bày trách nhiệm người bán trong điều kiện EXW. *',
    content: 'Trình bày trách nhiệm người bán trong điều kiện EXW. *',
    legalGround: 'Incoterms® 2020 — Quy tắc EXW (Nghĩa vụ Người bán A1–A10)',
    explanation: 'EXW quy định mức nghĩa vụ tối thiểu nhất cho người bán: chỉ cần đặt hàng dưới quyền định đoạt của người mua tại cơ sở của mình (chưa bốc lên phương tiện, chưa thông quan xuất khẩu).',
    modelAnswer: `Trong điều kiện EXW (Ex Works — Giao tại xưởng / địa điểm quy định), người bán chịu mức trách nhiệm tối thiểu nhất trong tất cả 11 quy tắc Incoterms. Cụ thể các nghĩa vụ chính của người bán (A1–A10):

1. Cung cấp hàng hóa và hóa đơn (A1):
- Chuẩn bị hàng hóa đúng quy cách, phẩm chất, số lượng theo hợp đồng cùng hóa đơn thương mại (bản giấy hoặc điện tử) và các chứng từ phù hợp khác theo thỏa thuận.

2. Giao hàng (A2):
- Đặt hàng hóa dưới quyền định đoạt của người mua tại địa điểm giao hàng quy định (xưởng, nhà máy, kho của người bán hoặc địa điểm chỉ định khác) vào ngày hoặc trong thời hạn đã thỏa thuận.
- Lưu ý quan trọng: Người bán KHÔNG có nghĩa vụ bốc hàng lên phương tiện vận tải do người mua điều đến (nếu hỗ trợ bốc, rủi ro và chi phí vẫn thuộc về người mua trừ khi thỏa thuận khác).

3. Chịu rủi ro và chi phí đến khi hoàn thành giao hàng (A3, A9):
- Chịu mọi rủi ro mất mát, hư hỏng và mọi chi phí liên quan đến hàng hóa cho đến thời điểm hàng đã được đặt dưới quyền định đoạt của người mua tại xưởng theo A2.

4. Kiểm tra, đóng gói và ký mã hiệu (A8):
- Chịu chi phí kiểm tra chất lượng, cân đo đong đếm cần thiết để giao hàng; đóng gói hàng hóa phù hợp và ghi ký mã hiệu (trừ khi thông lệ hàng đó không cần đóng gói) theo yêu cầu vận chuyển đã được thông báo trước.

5. Thông báo cho người mua (A10):
- Gửi thông báo kịp thời cho người mua về thời gian và địa điểm cụ thể để người mua có thể đến nhận hàng.

6. Vận tải, bảo hiểm và thông quan (A4, A5, A7):
- Người bán KHÔNG có nghĩa vụ ký hợp đồng vận tải và KHÔNG có nghĩa vụ mua bảo hiểm.
- Người bán KHÔNG có nghĩa vụ làm thủ tục thông quan xuất khẩu, quá cảnh hay nhập khẩu. Tuy nhiên, nếu người mua yêu cầu (và chịu chi phí, rủi ro), người bán có trách nhiệm hỗ trợ cung cấp thông tin, chứng từ cần thiết (như C/O, giấy phép, thông tin an ninh) để người mua làm thủ tục xuất khẩu và mua bảo hiểm.`,
    evaluationCriteria: {
      legalBasis: 'Incoterms® 2020 — EXW (A1–A10).',
      reasoning: 'Nêu rõ điểm giao hàng tại xưởng, nhấn mạnh 3 "KHÔNG" của người bán (không bốc hàng, không thuê vận tải/bảo hiểm, không thông quan xuất khẩu) cùng nghĩa vụ đóng gói, thông báo và hỗ trợ chứng từ.',
      conclusion: 'Khẳng định EXW là điều kiện có nghĩa vụ thấp nhất cho người bán, phù hợp hơn với giao dịch nội địa hoặc khi người mua có năng lực thông quan tại nước xuất khẩu.',
    },
    difficulty: 'easy',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 4'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-05',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2020 — Quy tắc EXW (Ex Works / Giao tại xưởng), Mục B1–B10',
    title: 'Trình bày trách nhiệm người mua trong điều kiện EXW. *',
    content: 'Trình bày trách nhiệm người mua trong điều kiện EXW. *',
    legalGround: 'Incoterms® 2020 — Quy tắc EXW (Nghĩa vụ Người mua B1–B10)',
    explanation: 'Trong EXW, người mua gánh chịu mức trách nhiệm tối đa: tự bốc hàng tại xưởng người bán, thông quan xuất khẩu/quá cảnh/nhập khẩu, thuê vận tải suốt tuyến và chịu rủi ro từ lúc hàng được đặt sẵn tại xưởng.',
    modelAnswer: `Trong điều kiện EXW (Ex Works — Giao tại xưởng), người mua phải gánh chịu mức trách nhiệm, chi phí và rủi ro tối đa trong toàn bộ 11 quy tắc Incoterms. Cụ thể các nghĩa vụ chính của người mua (B1–B10):

1. Thanh toán tiền hàng (B1):
- Trả đủ tiền hàng theo đúng quy định của hợp đồng mua bán.

2. Nhận hàng và tự tổ chức bốc hàng (B2):
- Nhận hàng khi người bán đã đặt hàng dưới quyền định đoạt của mình tại địa điểm quy định và đã thông báo hợp lệ.
- Tự chịu chi phí và rủi ro bốc hàng lên phương tiện vận tải của mình tại cơ sở người bán.

3. Chịu rủi ro từ thời điểm nhận hàng (B3):
- Chịu mọi rủi ro mất mát, hư hỏng hàng hóa kể từ thời điểm hàng được đặt dưới quyền định đoạt của mình theo A2 (hoặc từ ngày quy định/ngày cuối của thời hạn nếu người mua không thông báo/không đến nhận hàng đúng hạn).

4. Thuê phương tiện vận tải suốt tuyến (B4):
- Tự ký hợp đồng và trả toàn bộ cước phí vận tải từ cơ sở của người bán (vận tải nội địa nước xuất khẩu, vận tải chặng chính quốc tế và vận tải nội địa nước nhập khẩu) về đến kho của mình.

5. Bảo hiểm hàng hóa (B5):
- Không bắt buộc với người bán theo Incoterms, nhưng vì người mua gánh toàn bộ rủi ro suốt hành trình nên người mua tự quyết định và tự chịu chi phí mua bảo hiểm để bảo vệ quyền lợi của mình.

6. Cung cấp bằng chứng đã nhận hàng (B6):
- Cung cấp cho người bán bằng chứng thích hợp (biên bản giao nhận) xác nhận đã nhận hàng tại xưởng.

7. Thông quan xuất khẩu, quá cảnh và nhập khẩu (B7):
- Tự chịu mọi chi phí và rủi ro để xin giấy phép xuất khẩu, làm thủ tục hải quan xuất khẩu tại nước người bán, thủ tục quá cảnh (nếu có) và thủ tục thông quan nhập khẩu, nộp mọi loại thuế xuất/nhập khẩu.

8. Thanh toán chi phí phát sinh và kiểm tra bắt buộc (B8, B9):
- Trả toàn bộ chi phí liên quan đến hàng hóa kể từ thời điểm giao hàng, bao gồm cả chi phí kiểm tra trước khi gửi hàng do cơ quan chức năng nước xuất khẩu/nhập khẩu yêu cầu, và hoàn trả mọi chi phí phát sinh khi nhờ người bán hỗ trợ chứng từ.

9. Thông báo cho người bán (B10):
- Nếu có quyền quyết định thời gian trong khoảng thời hạn và/hoặc địa điểm cụ thể trong nơi giao hàng, người mua phải thông báo kịp thời cho người bán.`,
    evaluationCriteria: {
      legalBasis: 'Incoterms® 2020 — EXW (B1–B10).',
      reasoning: 'Liệt kê đầy đủ các trách nhiệm nặng nề của người mua: bốc hàng tại xưởng, thông quan cả 2 đầu xuất và nhập, thuê vận tải toàn trình, chịu rủi ro ngay tại xưởng người bán.',
      conclusion: 'Lưu ý thực tiễn: trong mua bán quốc tế, nếu người mua không thể làm thủ tục hải quan xuất khẩu ở nước người bán thì nên chuyển sang FCA.',
    },
    difficulty: 'easy',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 5'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-06',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2020 — Quy tắc FAS (Free Alongside Ship / Giao dọc mạn tàu), Mục A1–A10',
    title: 'Trình bày trách nhiệm người bán trong điều kiện FAS. *',
    content: 'Trình bày trách nhiệm người bán trong điều kiện FAS. *',
    legalGround: 'Incoterms® 2020 — Quy tắc FAS (Nghĩa vụ Người bán A1–A10)',
    explanation: 'FAS chỉ áp dụng cho vận tải đường biển và thủy nội địa; người bán làm thủ tục thông quan xuất khẩu và đặt hàng dọc mạn con tàu do người mua chỉ định tại cảng bốc quy định.',
    modelAnswer: `Điều kiện FAS (Free Alongside Ship — Giao dọc mạn tàu tại cảng bốc hàng quy định) chỉ áp dụng cho vận tải đường biển và đường thủy nội địa (phù hợp hàng rời, hàng siêu trường siêu trọng, không dùng cho hàng container). Trách nhiệm của người bán (A1–A10) gồm:

1. Cung cấp hàng hóa và hóa đơn (A1):
- Giao hàng đúng hợp đồng kèm hóa đơn thương mại và các chứng từ phù hợp khác.

2. Giao hàng dọc mạn tàu (A2):
- Đặt hàng hóa dọc mạn con tàu do người mua chỉ định (ví dụ: trên cầu cảng hoặc trên sà lan sát mạn tàu) tại địa điểm bốc hàng do người mua chỉ định ở cảng bốc hàng quy định, đúng ngày hoặc trong thời hạn đã thỏa thuận.
- Lưu ý: Người bán KHÔNG có nghĩa vụ bốc hàng từ cầu cảng/sà lan lên boong tàu.

3. Chuyển giao rủi ro và phân chia chi phí (A3, A9):
- Chịu mọi rủi ro mất mát, hư hỏng và toàn bộ chi phí (vận tải nội địa, bốc dỡ đưa hàng ra cầu cảng/sà lan...) cho đến khi hàng được đặt dọc mạn tàu tại cảng bốc.

4. Vận tải và bảo hiểm (A4, A5):
- Người bán KHÔNG có nghĩa vụ thuê tàu vận tải chặng chính và KHÔNG có nghĩa vụ mua bảo hiểm hàng hóa (chỉ hỗ trợ cung cấp thông tin nếu người mua yêu cầu và chịu chi phí/rủi ro).

5. Cung cấp bằng chứng giao hàng (A6):
- Tự chịu chi phí cung cấp cho người bán bằng chứng thông thường xác nhận hàng đã được giao dọc mạn tàu (ví dụ: Biên lai cầu cảng / Biên lai thuyền phó). Nếu chứng từ này không phải chứng từ vận tải, phải hỗ trợ người mua (với chi phí và rủi ro của người mua) lấy chứng từ vận tải.

6. Thông quan xuất khẩu (A7):
- Tự chịu chi phí và rủi ro làm thủ tục thông quan xuất khẩu, xin giấy phép xuất khẩu, nộp thuế/lệ phí xuất khẩu và đáp ứng yêu cầu an ninh xuất khẩu. (Không làm thủ tục quá cảnh nước thứ ba hay nhập khẩu).

7. Kiểm tra, đóng gói, ký mã hiệu và thông báo (A8, A10):
- Chịu chi phí kiểm tra, đóng gói và ký mã hiệu phù hợp; thông báo kịp thời cho người mua biết hàng đã được giao dọc mạn tàu hoặc tàu chưa nhận hàng đúng hạn.`,
    evaluationCriteria: {
      legalBasis: 'Incoterms® 2020 — FAS (A1–A10).',
      reasoning: 'Nhấn mạnh phạm vi chỉ dành cho đường biển/thủy nội địa, điểm giao hàng là dọc mạn tàu (chưa xếp lên tàu) và nghĩa vụ thông quan xuất khẩu thuộc về người bán.',
      conclusion: 'Chốt rõ: kể từ khi đặt dọc mạn tàu, chi phí bốc lên tàu, cước tàu và rủi ro thuộc về người mua.',
    },
    difficulty: 'easy',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 6'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-07',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2020 — Quy tắc FOB (Free On Board / Giao hàng trên tàu), Mục A1–A10',
    title: 'Trình bày trách nhiệm người bán trong điều kiện FOB. *',
    content: 'Trình bày trách nhiệm người bán trong điều kiện FOB. *',
    legalGround: 'Incoterms® 2020 — Quy tắc FOB (Nghĩa vụ Người bán A1–A10)',
    explanation: 'FOB chỉ áp dụng cho vận tải biển/thủy nội địa; người bán thông quan xuất khẩu, bốc hàng an toàn lên boong con tàu do người mua chỉ định tại cảng bốc quy định và chịu rủi ro đến khi hàng ở trên tàu.',
    modelAnswer: `Điều kiện FOB (Free On Board — Giao hàng trên tàu tại cảng bốc hàng quy định) chỉ áp dụng cho vận tải đường biển và đường thủy nội địa. Các nghĩa vụ chính của người bán (A1–A10) gồm:

1. Cung cấp hàng hóa và hóa đơn thương mại (A1):
- Cung cấp hàng hóa phù hợp với hợp đồng cùng hóa đơn thương mại và các chứng từ chứng minh sự phù hợp theo thỏa thuận.

2. Giao hàng lên boong tàu (A2):
- Giao hàng bằng cách đặt hàng an toàn LÊN TRÊN BOONG CON TÀU (on board the vessel) do người mua chỉ định tại địa điểm bốc hàng thuộc cảng bốc quy định, đúng ngày hoặc trong thời hạn đã thỏa thuận (hoặc mua lại lô hàng đã giao như vậy trong trường hợp bán hàng theo chuỗi).
- Lưu ý: Từ Incoterms 2010 và 2020 đã bỏ khái niệm "qua lan can tàu" (ship's rail); hàng phải thực sự nằm yên vị trên tàu.

3. Chuyển giao rủi ro và chịu chi phí (A3, A9):
- Chịu mọi rủi ro mất mát, hư hỏng hàng hóa và toàn bộ chi phí (vận chuyển nội địa ra cảng, phí nâng hạ, chi phí bốc hàng lên boong tàu...) cho đến khi hàng được đặt xong trên tàu tại cảng bốc.

4. Thông quan xuất khẩu (A7):
- Tự chịu chi phí và rủi ro xin giấy phép xuất khẩu, thực hiện toàn bộ thủ tục hải quan xuất khẩu, nộp thuế xuất khẩu (nếu có) và đáp ứng yêu cầu an ninh xuất khẩu.

5. Chứng từ giao hàng (A6):
- Tự chịu chi phí cung cấp cho người mua bằng chứng thông thường chứng minh hàng đã được giao lên tàu (ví dụ: Biên lai thuyền phó — Mate's Receipt hoặc hỗ trợ người mua lấy Vận đơn đường biển đã xếp hàng lên tàu — On Board B/L với chi phí và rủi ro của người mua).

6. Vận tải và bảo hiểm (A4, A5):
- Người bán KHÔNG có nghĩa vụ thuê tàu vận tải chặng biển và KHÔNG có nghĩa vụ mua bảo hiểm hàng hóa (chỉ cung cấp thông tin cần thiết để người mua mua bảo hiểm khi được yêu cầu).

7. Kiểm tra, đóng gói, ký mã hiệu và thông báo (A8, A10):
- Đóng gói phù hợp vận tải biển, kiểm tra chất lượng/số lượng trước khi giao và thông báo đầy đủ, kịp thời cho người mua biết hàng đã giao lên tàu (để người mua kịp mua bảo hiểm) hoặc tàu không nhận hàng đúng hạn.`,
    evaluationCriteria: {
      legalBasis: 'Incoterms® 2020 — FOB (A1–A10).',
      reasoning: 'Làm rõ mốc chuyển rủi ro là khi hàng đặt trên boong tàu (bỏ mốc lan can tàu), người bán chịu phí xếp lên tàu và thông quan xuất khẩu, không thuê tàu/bảo hiểm.',
      conclusion: 'Nhấn mạnh FOB chỉ dùng cho đường biển/thủy nội địa; nếu đóng container nên chuyển sang FCA.',
    },
    difficulty: 'easy',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 7'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-08',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2020 — Quy tắc FCA (Free Carrier / Giao cho người chuyên chở), Mục A1–A10',
    title: 'Trình bày trách nhiệm người bán trong điều kiện FCA. *',
    content: 'Trình bày trách nhiệm người bán trong điều kiện FCA. *',
    legalGround: 'Incoterms® 2020 — Quy tắc FCA (Nghĩa vụ Người bán A1–A10)',
    explanation: 'FCA áp dụng cho mọi phương thức vận tải; người bán thông quan xuất khẩu và giao hàng cho người chuyên chở do người mua chỉ định tại cơ sở người bán (đã bốc lên xe) hoặc tại địa điểm khác (chưa dỡ khỏi xe người bán).',
    modelAnswer: `Điều kiện FCA (Free Carrier — Giao cho người chuyên chở tại địa điểm quy định) áp dụng cho MỌI phương thức vận tải (đặc biệt tối ưu cho hàng container và vận tải đa phương thức). Trách nhiệm của người bán (A1–A10) gồm:

1. Cung cấp hàng hóa và hóa đơn (A1):
- Chuẩn bị hàng hóa đúng hợp đồng kèm hóa đơn thương mại và các chứng từ chứng minh sự phù hợp.

2. Giao hàng cho người chuyên chở theo 2 trường hợp địa điểm (A2):
Người bán hoàn thành nghĩa vụ giao hàng khi giao cho người chuyên chở hoặc người khác do người mua chỉ định vào đúng thời hạn quy định:
- Trường hợp 1 — Địa điểm quy định là cơ sở của người bán: Hàng được coi là đã giao khi người bán đã BỐC HÀNG LÊN phương tiện vận tải do người mua điều đến.
- Trường hợp 2 — Địa điểm quy định là nơi khác ngoài cơ sở người bán (ví dụ: bãi container CY, kho CFS, sân bay, nhà ga): Hàng được coi là đã giao khi hàng được chở đến địa điểm đó trên phương tiện vận tải của người bán, SẴN SÀNG ĐỂ DỠ dưới quyền định đoạt của người chuyên chở (người bán KHÔNG phải dỡ hàng).

3. Chuyển giao rủi ro và phân chia chi phí (A3, A9):
- Chịu mọi rủi ro mất mát, hư hỏng và toàn bộ chi phí liên quan đến hàng hóa cho đến khi hoàn thành việc giao hàng cho người chuyên chở theo đúng một trong hai trường hợp nêu trên.

4. Thông quan xuất khẩu (A7):
- Tự chịu mọi chi phí và rủi ro xin giấy phép xuất khẩu, làm thủ tục hải quan xuất khẩu, nộp thuế/lệ phí xuất khẩu và đáp ứng yêu cầu an ninh xuất khẩu.

5. Chứng từ giao hàng và điểm mới của Incoterms 2020 (A6):
- Tự chịu chi phí cung cấp bằng chứng giao hàng thông thường cho người mua (ví dụ: Biên lai nhận hàng của người chuyên chở — FCR).
- Điểm mới Incoterms 2020: Hai bên có thể thỏa thuận để người mua chỉ thị người chuyên chở cấp cho người bán Vận đơn có ghi chú "đã xếp hàng lên tàu" (On-board B/L) sau khi hàng được xếp lên tàu, phục vụ thanh toán L/C (chi phí và rủi ro do người mua chịu).

6. Vận tải, bảo hiểm, đóng gói và thông báo (A4, A5, A8, A10):
- Không có nghĩa vụ thuê vận tải chặng chính hay mua bảo hiểm (trừ khi hai bên thỏa thuận hoặc thông lệ thương mại cho phép người bán thuê hộ với chi phí và rủi ro của người mua; Incoterms 2020 cũng cho phép vận chuyển bằng phương tiện tự có của người mua).
- Chịu chi phí kiểm tra, đóng gói, ký mã hiệu phù hợp và thông báo kịp thời cho người mua biết hàng đã được giao hoặc người chuyên chở chưa nhận hàng.`,
    evaluationCriteria: {
      legalBasis: 'Incoterms® 2020 — FCA (A1–A10), bao gồm quy tắc 2 địa điểm giao hàng và tùy chọn On-board B/L.',
      reasoning: 'Phân biệt chính xác nghĩa vụ bốc/dỡ tại 2 trường hợp địa điểm giao hàng, nêu rõ thông quan xuất khẩu và không chịu cước chính/bảo hiểm.',
      conclusion: 'Khẳng định FCA là điều kiện nhóm F linh hoạt và an toàn nhất cho hàng container/đa phương thức.',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 8'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-09',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2020 — So sánh Quy tắc FOB và FCA',
    title: 'So sánh trách nhiệm người bán theo điều kiện FOB và FCA. *',
    content: 'So sánh trách nhiệm người bán theo điều kiện FOB và FCA. *',
    legalGround: 'Incoterms® 2020 — Nhóm F: Đối chiếu FOB và FCA',
    explanation: 'FOB và FCA đều thuộc nhóm F (người bán thông quan xuất khẩu, không thuê vận tải chặng chính/bảo hiểm), nhưng khác nhau căn bản về phương thức vận tải áp dụng, địa điểm giao hàng, nghĩa vụ bốc hàng và thời điểm chuyển rủi ro.',
    modelAnswer: `1. Điểm giống nhau về trách nhiệm của người bán trong FOB và FCA:
- Đều thuộc nhóm F (cước vận tải chính chưa trả): Người bán KHÔNG có nghĩa vụ thuê phương tiện vận tải chặng chính quốc tế và KHÔNG có nghĩa vụ mua bảo hiểm hàng hóa.
- Đều yêu cầu người bán tự chịu chi phí và rủi ro làm thủ tục thông quan xuất khẩu (xin giấy phép, nộp thuế/lệ phí xuất khẩu nếu có).
- Đều yêu cầu người bán chịu chi phí kiểm tra, đóng gói, ký mã hiệu, gửi thông báo giao hàng và cung cấp bằng chứng giao hàng thông thường.
- Rủi ro và chi phí đều chuyển giao đồng thời tại cùng một điểm ở nước xuất khẩu.

2. Điểm khác nhau về trách nhiệm của người bán giữa FOB và FCA:

- Phương thức vận tải áp dụng:
  + FOB: Chỉ áp dụng cho vận tải đường biển và đường thủy nội địa (thích hợp hàng rời, hàng truyền thống).
  + FCA: Áp dụng cho MỌI phương thức vận tải, kể cả vận tải đa phương thức, hàng không, đường bộ, đường sắt và đặc biệt phù hợp cho hàng đóng container.

- Địa điểm giao hàng & chuyển giao rủi ro:
  + FOB: Chỉ có 1 điểm duy nhất — hàng phải được đặt an toàn LÊN TRÊN BOONG CON TÀU tại cảng bốc hàng quy định.
  + FCA: Linh hoạt tại bất kỳ địa điểm thỏa thuận nào ở nước xuất khẩu — giao cho người chuyên chở tại cơ sở người bán (đã bốc lên xe của người mua) HOẶC tại địa điểm khác như bãi CY/CFS/sân bay (đặt sẵn trên xe người bán, chưa dỡ).

- Phạm vi chi phí và rủi ro tại cảng xuất khẩu:
  + FOB: Trách nhiệm người bán kéo dài hơn — phải chịu thêm phí vận chuyển ra cảng, phí nâng hạ/bến bãi (THC đầu xuất) và chi phí, rủi ro bốc hàng lên tàu. (Nếu giao hàng container tại bãi CY nhưng ký FOB, người bán mất quyền kiểm soát hàng tại bãi nhưng vẫn chịu rủi ro cho đến khi container được cẩu lên tàu).
  + FCA: Trách nhiệm người bán kết thúc sớm hơn — ngay khi bàn giao container/hàng cho người chuyên chở tại kho hoặc bãi CY/CFS; mọi rủi ro lưu bãi và chi phí xếp lên tàu do người mua chịu.

- Chứng từ giao hàng:
  + FOB: Thường liên quan trực tiếp tới vận đơn đường biển đã xếp hàng lên tàu (On-board B/L) hoặc Biên lai thuyền phó.
  + FCA: Thường là biên lai nhận hàng của người chuyên chở (FCR) hoặc vận đơn nhận để xếp; trong Incoterms 2020 bổ sung tùy chọn thỏa thuận cấp On-board B/L để đáp ứng yêu cầu thanh toán L/C.`,
    evaluationCriteria: {
      legalBasis: 'Incoterms® 2020 — Đối chiếu trực tiếp A2, A3, A6, A7, A9 của FOB và FCA.',
      reasoning: 'Trình bày rõ cả điểm giống nhau (nhóm F, thông quan XK, không thuê cước chính) và 4 điểm khác nhau cốt lõi (phương thức vận tải, điểm giao hàng/rủi ro, chi phí tại cảng, chứng từ).',
      conclusion: 'Khẳng định người bán chịu trách nhiệm hẹp hơn, an toàn hơn với FCA khi xuất khẩu hàng container.',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 9'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-10',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2020 — Quy tắc CFR (Cost and Freight / Tiền hàng và cước phí), Mục A1–A10',
    title: 'Trình bày trách nhiệm người bán trong điều kiện CFR. *',
    content: 'Trình bày trách nhiệm người bán trong điều kiện CFR. *',
    legalGround: 'Incoterms® 2020 — Quy tắc CFR (Nghĩa vụ Người bán A1–A10)',
    explanation: 'CFR chỉ dùng cho vận tải biển/thủy nội địa; người bán thông quan xuất khẩu, giao hàng lên tàu tại cảng đi (chuyển rủi ro tại đây), thuê tàu và trả cước phí đến cảng đích quy định, nhưng không phải mua bảo hiểm.',
    modelAnswer: `Điều kiện CFR (Cost and Freight — Tiền hàng và cước phí tại cảng đến quy định) chỉ áp dụng cho vận tải đường biển và đường thủy nội địa. Đặc trưng quan trọng của CFR là điểm chuyển rủi ro (tại cảng đi) tách rời điểm chuyển chi phí (tại cảng đến). Trách nhiệm người bán (A1–A10) gồm:

1. Cung cấp hàng hóa và hóa đơn thương mại (A1):
- Chuẩn bị hàng đúng hợp đồng kèm hóa đơn thương mại và các chứng từ phù hợp khác.

2. Giao hàng lên tàu tại cảng bốc (A2):
- Đặt hàng hóa an toàn lên boong con tàu tại cảng bốc hàng trong thời hạn quy định (hoặc mua lại lô hàng đã giao lên tàu).

3. Chuyển giao rủi ro tại cảng đi (A3):
- Chịu mọi rủi ro mất mát, hư hỏng hàng hóa cho đến khi hàng được đặt lên tàu tại cảng bốc. (Kể từ khi hàng lên tàu, mọi rủi ro trên chặng biển thuộc về người mua dù người bán là người thuê tàu).

4. Thuê tàu và trả cước phí tới cảng đến (A4, A9):
- Tự chịu chi phí ký hợp đồng vận tải biển theo tuyến đường thông thường, trên loại tàu thông thường để chở hàng từ cảng bốc đến cảng đến quy định.
- Trả toàn bộ cước phí vận tải chặng biển, chi phí bốc hàng lên tàu và cả chi phí dỡ hàng tại cảng đến NẾU chi phí dỡ đã nằm trong hợp đồng vận tải mà người bán ký kết (ví dụ: điều kiện tàu chợ — Liner Terms).

5. Bảo hiểm hàng hóa (A5):
- Người bán KHÔNG có nghĩa vụ mua bảo hiểm cho người mua, nhưng phải cung cấp kịp thời các thông tin cần thiết (tên tàu, ngày tàu chạy, số lượng...) để người mua tự mua bảo hiểm (người mua chịu chi phí nếu phát sinh).

6. Cung cấp chứng từ vận tải thông thường (A6):
- Tự chịu chi phí cung cấp kịp thời cho người mua chứng từ vận tải biển thông thường (thường là trọn bộ Vận đơn đường biển gốc sạch, ghi chú "on board" — Clean On-board B/L) cho phép người mua nhận hàng tại cảng đích hoặc chuyển nhượng hàng trên đường đi.

7. Thông quan xuất khẩu (A7):
- Tự chịu chi phí và rủi ro làm thủ tục thông quan xuất khẩu, nộp thuế/lệ phí xuất khẩu và đáp ứng yêu cầu an ninh xuất khẩu. (Không làm thủ tục quá cảnh trừ khi thuộc hợp đồng vận tải và không làm thủ tục nhập khẩu).

8. Đóng gói, kiểm tra và thông báo (A8, A10):
- Đóng gói phù hợp vận tải biển, chịu phí kiểm tra trước khi giao và gửi thông báo kịp thời cho người mua biết hàng đã giao lên tàu để người mua chủ động mua bảo hiểm và chuẩn bị nhận hàng tại cảng đích.`,
    evaluationCriteria: {
      legalBasis: 'Incoterms® 2020 — CFR (A1–A10).',
      reasoning: 'Nhấn mạnh tính chất 2 điểm tới hạn (rủi ro chuyển ở cảng đi, cước phí trả đến cảng đích), nghĩa vụ thuê tàu + cấp B/L + thông quan XK, và KHÔNG phải mua bảo hiểm.',
      conclusion: 'Nhắc lại vai trò cực kỳ quan trọng của thông báo giao hàng (A10) để người mua kịp thời mua bảo hiểm hàng hải.',
    },
    difficulty: 'easy',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 10'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-11',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2020 — Quy tắc CIF (Cost, Insurance and Freight / Tiền hàng, bảo hiểm và cước phí), Mục A1–A10',
    title: 'Trình bày trách nhiệm người bán trong điều kiện CIF. *',
    content: 'Trình bày trách nhiệm người bán trong điều kiện CIF. *',
    legalGround: 'Incoterms® 2020 — Quy tắc CIF (Nghĩa vụ Người bán A1–A10) & Điều kiện bảo hiểm ICC (C)',
    explanation: 'CIF tương tự CFR (giao hàng lên tàu tại cảng đi, thông quan xuất khẩu, thuê tàu trả cước tới cảng đích), cộng thêm nghĩa vụ bắt buộc của người bán phải mua bảo hiểm hàng hải tối thiểu mức ICC (C) với giá trị ít nhất 110% trị giá hợp đồng.',
    modelAnswer: `Điều kiện CIF (Cost, Insurance and Freight — Tiền hàng, bảo hiểm và cước phí tại cảng đến quy định) chỉ áp dụng cho vận tải đường biển và đường thủy nội địa. Nghĩa vụ của người bán trong CIF bao gồm toàn bộ nghĩa vụ của CFR cộng thêm nghĩa vụ mua bảo hiểm cho quyền lợi của người mua:

1. Cung cấp hàng hóa và hóa đơn (A1):
- Giao hàng đúng hợp đồng kèm hóa đơn thương mại và các chứng từ phù hợp.

2. Giao hàng lên tàu và chuyển rủi ro tại cảng đi (A2, A3):
- Đặt hàng an toàn lên boong tàu tại cảng bốc đúng thời hạn.
- Rủi ro mất mát, hư hỏng hàng hóa chuyển từ người bán sang người mua ngay khi hàng đã được đặt lên tàu tại cảng đi (dù người bán trả cước và mua bảo hiểm đến cảng đến).

3. Thuê tàu và trả cước phí đến cảng đích (A4, A9):
- Tự chịu chi phí ký hợp đồng vận tải biển theo tuyến thông thường tới cảng đến quy định; trả cước biển, phí xếp hàng lên tàu và phí dỡ tại cảng đến nếu đã bao gồm trong hợp đồng vận tải.

4. Mua bảo hiểm hàng hải cho người mua (A5 — điểm đặc trưng của CIF):
- Tự chịu chi phí mua bảo hiểm cho hàng hóa tại công ty bảo hiểm có uy tín.
- Phạm vi bảo hiểm tối thiểu: Theo điều kiện C của Hiệp hội Bảo hiểm London — ICC (C) (Incoterms 2020 vẫn giữ nguyên mức tối thiểu ICC C cho CIF; nếu người mua muốn bảo hiểm cao hơn như ICC A/B hoặc bảo hiểm chiến tranh/đình công thì phải thỏa thuận riêng và người mua trả thêm phí).
- Giá trị bảo hiểm tối thiểu: 110% tổng trị giá hợp đồng, bằng chính đồng tiền của hợp đồng.
- Thời hạn bảo hiểm: Bảo vệ hàng hóa ít nhất từ điểm giao hàng tại cảng đi đến cảng đến quy định.
- Quyền khiếu nại: Cung cấp cho người mua Đơn bảo hiểm (Insurance Policy) hoặc Giấy chứng nhận bảo hiểm cho phép người mua trực tiếp khiếu nại đòi bồi thường từ công ty bảo hiểm khi có tổn thất trên biển.

5. Chứng từ vận tải (A6):
- Cung cấp kịp thời cho người mua chứng từ vận tải biển thông thường (thường là trọn bộ Vận đơn đường biển gốc sạch, on-board, có thể chuyển nhượng).

6. Thông quan xuất khẩu, đóng gói và thông báo (A7, A8, A10):
- Tự chịu chi phí và rủi ro thông quan xuất khẩu; đóng gói, kiểm tra hàng hóa đầy đủ và thông báo kịp thời cho người mua về việc giao hàng lên tàu.`,
    evaluationCriteria: {
      legalBasis: 'Incoterms® 2020 — CIF (A1–A10), cụ thể các thông số bảo hiểm A5 (ICC C, 110%, đồng tiền hợp đồng).',
      reasoning: 'Trình bày đủ các nghĩa vụ giống CFR và nêu chi tiết, chính xác toàn bộ yêu cầu về hợp đồng bảo hiểm hàng hải của người bán.',
      conclusion: 'Khẳng định CIF vẫn chuyển rủi ro tại cảng đi; người bán mua bảo hiểm là để bảo vệ lợi ích của người mua trên chặng biển.',
    },
    difficulty: 'easy',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 11'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-12',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2020 — So sánh Quy tắc FOB và CIF',
    title: 'So sánh trách nhiệm người bán theo điều kiện FOB và CIF. *',
    content: 'So sánh trách nhiệm người bán theo điều kiện FOB và CIF. *',
    legalGround: 'Incoterms® 2020 — Đối chiếu FOB (Nhóm F) và CIF (Nhóm C)',
    explanation: 'FOB và CIF có cùng phương thức vận tải (đường biển), cùng điểm giao hàng/chuyển rủi ro (trên tàu tại cảng đi) và cùng nghĩa vụ thông quan xuất khẩu; khác nhau ở việc người bán CIF phải thuê tàu trả cước đến cảng đích, mua bảo hiểm tối thiểu ICC (C) và cung cấp bộ chứng từ vận tải + bảo hiểm.',
    modelAnswer: `1. Điểm giống nhau về trách nhiệm của người bán trong FOB và CIF:
- Phương thức vận tải: Cả hai chỉ áp dụng cho vận tải đường biển và đường thủy nội địa.
- Địa điểm giao hàng và chuyển giao rủi ro: Rủi ro mất mát, hư hỏng hàng hóa đều chuyển từ người bán sang người mua tại cùng một thời điểm — khi hàng hóa được đặt an toàn lên boong tàu tại cảng bốc hàng quy định.
- Thông quan xuất khẩu: Người bán đều tự chịu chi phí và rủi ro làm thủ tục thông quan xuất khẩu, nộp thuế/lệ phí xuất khẩu.
- Đóng gói và thông quan nhập khẩu: Người bán đều đóng gói hàng phù hợp vận tải biển và đều KHÔNG có nghĩa vụ làm thủ tục thông quan nhập khẩu.

2. Điểm khác nhau về trách nhiệm của người bán giữa FOB và CIF:

- Nghĩa vụ thuê tàu và trả cước vận tải biển (A4, A9):
  + FOB: Người bán KHÔNG phải thuê tàu và không trả cước chặng chính (người mua chỉ định tàu và trả cước).
  + CIF: Người bán PHẢI ký hợp đồng thuê tàu, chọn hãng tàu/tuyến đường thông thường và trả toàn bộ cước phí vận tải biển tới cảng đích quy định (kèm phí dỡ nếu đã gộp trong hợp đồng vận tải).

- Nghĩa vụ mua bảo hiểm hàng hải (A5):
  + FOB: Người bán KHÔNG phải mua bảo hiểm cho người mua.
  + CIF: Người bán BẮT BUỘC phải mua bảo hiểm hàng hải cho người mua với phạm vi tối thiểu ICC (C), giá trị tối thiểu 110% trị giá hợp đồng, bằng đồng tiền hợp đồng.

- Quan hệ giữa điểm chuyển rủi ro và điểm chuyển chi phí:
  + FOB: Rủi ro và chi phí chuyển giao đồng thời tại một điểm duy nhất (trên boong tàu tại cảng đi).
  + CIF: Điểm chuyển rủi ro (trên tàu tại cảng đi) tách rời điểm chuyển chi phí (tại cảng đến quy định).

- Nghĩa vụ cung cấp chứng từ (A6, A5):
  + FOB: Chỉ cần cung cấp bằng chứng giao hàng thông thường (như Mate's Receipt) và hỗ trợ người mua lấy B/L.
  + CIF: Phải tự chịu chi phí cung cấp trọn bộ chứng từ vận tải biển (On-board B/L) và Đơn/Giấy chứng nhận bảo hiểm chuyển nhượng được cho người mua.

- Cấu thành giá bán:
  + Giá CIF cao hơn giá FOB vì đã bao gồm cước biển (F) và phí bảo hiểm (I): CIF = (FOB + F) / (1 - 1,1 × R) (với R là tỷ lệ phí bảo hiểm).`,
    evaluationCriteria: {
      legalBasis: 'Incoterms® 2020 — Đối chiếu trực tiếp FOB và CIF.',
      reasoning: 'Chỉ rõ điểm giống cốt lõi (đều chuyển rủi ro tại cảng đi trên boong tàu!) và 5 điểm khác biệt chính về thuê tàu, bảo hiểm, điểm chi phí, chứng từ và giá.',
      conclusion: 'Nhấn mạnh lưu ý hay nhầm trong đề thi: CIF không phải hợp đồng giao hàng tại cảng đến, rủi ro vẫn chuyển ở cảng đi giống hệt FOB.',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 12'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-13',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2020 — Quy tắc CPT (Carriage Paid To / Cước phí trả tới), Mục A1–A10',
    title: 'Trình bày trách nhiệm người bán trong điều kiện CPT. *',
    content: 'Trình bày trách nhiệm người bán trong điều kiện CPT. *',
    legalGround: 'Incoterms® 2020 — Quy tắc CPT (Nghĩa vụ Người bán A1–A10)',
    explanation: 'CPT áp dụng cho mọi phương thức vận tải; người bán thông quan xuất khẩu, giao hàng cho người chuyên chở đầu tiên (chuyển rủi ro tại đây), ký hợp đồng vận tải và trả cước phí tới nơi đến quy định, nhưng không phải mua bảo hiểm.',
    modelAnswer: `Điều kiện CPT (Carriage Paid To — Cước phí trả tới địa điểm đích quy định) áp dụng cho MỌI phương thức vận tải, đặc biệt thích hợp với hàng container và vận tải đa phương thức. Đây là phiên bản đa phương thức tương ứng của CFR. Trách nhiệm của người bán (A1–A10) gồm:

1. Cung cấp hàng hóa và hóa đơn (A1):
- Chuẩn bị hàng hóa đúng hợp đồng kèm hóa đơn thương mại và chứng từ phù hợp khác.

2. Giao hàng cho người chuyên chở (A2):
- Giao hàng bằng cách chuyển giao hàng cho người chuyên chở do chính người bán thuê tại địa điểm thỏa thuận ở nước xuất khẩu vào đúng thời hạn.
- Lưu ý vận tải đa phương thức: Nếu có nhiều người chuyên chở tham gia chặng liên tiếp, nghĩa vụ giao hàng hoàn thành khi giao cho người chuyên chở ĐẦU TIÊN (trừ khi hai bên thỏa thuận địa điểm giao cụ thể khác).

3. Chuyển giao rủi ro sớm tại nơi đi (A3):
- Chịu mọi rủi ro mất mát, hư hỏng hàng hóa cho đến khi giao hàng cho người chuyên chở đầu tiên theo A2. Từ thời điểm đó trở đi, mọi rủi ro trong quá trình vận chuyển thuộc về người mua.

4. Ký hợp đồng vận tải và trả cước phí đến nơi đến quy định (A4, A9):
- Tự chịu chi phí ký hợp đồng vận tải theo tuyến đường và cách thức thông thường để đưa hàng từ điểm giao hàng đến tận địa điểm đích quy định (hoặc một điểm cụ thể trong nơi đến đó).
- Trả toàn bộ cước phí vận tải chặng chính, chi phí bốc hàng và chi phí dỡ hàng tại đích NẾU hợp đồng vận tải của người bán đã bao gồm phí dỡ.

5. Bảo hiểm (A5):
- Người bán KHÔNG có nghĩa vụ mua bảo hiểm cho người mua, nhưng phải cung cấp các thông tin cần thiết khi người mua yêu cầu (chi phí và rủi ro của người mua) để người mua tự thu xếp bảo hiểm.

6. Chứng từ vận tải (A6):
- Tự chịu chi phí cung cấp cho người mua chứng từ vận tải thông thường phù hợp với phương thức vận tải đã chọn (ví dụ: Vận đơn đa phương thức, Vận đơn hàng không AWB, Vận đơn đường bộ CMR, Vận đơn đường biển B/L...) để người mua có thể nhận hàng tại nơi đến.

7. Thông quan xuất khẩu và quá cảnh (A7):
- Tự chịu chi phí và rủi ro làm thủ tục thông quan xuất khẩu, nộp thuế xuất khẩu và làm thủ tục quá cảnh qua nước thứ ba nếu chi phí quá cảnh thuộc hợp đồng vận tải người bán ký. (Không làm thủ tục thông quan nhập khẩu).

8. Đóng gói, kiểm tra và thông báo (A8, A10):
- Đóng gói phù hợp suốt chặng vận chuyển, chịu phí kiểm tra giao hàng và thông báo kịp thời cho người mua rằng hàng đã giao cho người chuyên chở cùng các thông tin để nhận hàng.`,
    evaluationCriteria: {
      legalBasis: 'Incoterms® 2020 — CPT (A1–A10).',
      reasoning: 'Nêu rõ áp dụng mọi phương thức vận tải, 2 điểm tới hạn (rủi ro chuyển khi giao cho người chuyên chở đầu tiên, chi phí trả đến địa điểm đích), thông quan XK và không phải mua bảo hiểm.',
      conclusion: 'Khẳng định CPT nên được ưu tiên thay cho CFR đối với hàng container và vận tải đa phương thức.',
    },
    difficulty: 'easy',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 13'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-14',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2020 — Quy tắc CIP (Carriage and Insurance Paid To / Cước phí và bảo hiểm trả tới), Mục A1–A10',
    title: 'Trình bày trách nhiệm người bán trong điều kiện CIP. *',
    content: 'Trình bày trách nhiệm người bán trong điều kiện CIP. *',
    legalGround: 'Incoterms® 2020 — Quy tắc CIP (Nghĩa vụ Người bán A1–A10) & Điều kiện bảo hiểm ICC (A)',
    explanation: 'CIP áp dụng cho mọi phương thức vận tải; người bán chịu toàn bộ nghĩa vụ như CPT (giao người chuyên chở đầu tiên, trả cước tới đích, thông quan XK) cộng thêm nghĩa vụ mua bảo hiểm tối đa mức ICC (A) (theo Incoterms 2020) ít nhất 110% trị giá hợp đồng.',
    modelAnswer: `Điều kiện CIP (Carriage and Insurance Paid To — Cước phí và bảo hiểm trả tới địa điểm đích quy định) áp dụng cho MỌI phương thức vận tải. Nghĩa vụ của người bán trong CIP bao gồm toàn bộ trách nhiệm của CPT cộng thêm nghĩa vụ mua bảo hiểm hàng hóa mức cao cho người mua:

1. Cung cấp hàng hóa và hóa đơn thương mại (A1):
- Chuẩn bị hàng đúng hợp đồng kèm hóa đơn thương mại và các chứng từ phù hợp khác.

2. Giao hàng và chuyển giao rủi ro tại nơi đi (A2, A3):
- Giao hàng cho người chuyên chở đầu tiên do người bán thuê tại điểm thỏa thuận ở nước xuất khẩu.
- Rủi ro mất mát, hư hỏng hàng hóa chuyển từ người bán sang người mua ngay tại thời điểm giao hàng cho người chuyên chở đầu tiên.

3. Ký hợp đồng vận tải và trả cước phí tới nơi đến quy định (A4, A9):
- Tự chịu chi phí thuê phương tiện vận tải và trả toàn bộ cước phí đưa hàng đến địa điểm đích quy định (gồm cả phí dỡ tại đích nếu hợp đồng vận tải đã bao gồm).

4. Mua bảo hiểm hàng hóa cho quyền lợi của người mua (A5 — điểm cập nhật quan trọng của Incoterms 2020):
- Người bán tự chịu chi phí mua bảo hiểm tại công ty bảo hiểm có uy tín.
- Phạm vi bảo hiểm tối thiểu:
  + Theo Incoterms® 2020: Mức tối thiểu được nâng lên điều kiện cao nhất ICC (A) ("mọi rủi ro" — All Risks), trừ khi hai bên có thỏa thuận mức thấp hơn. (Lưu ý: theo Incoterms 2010 trước đây chỉ yêu cầu mức tối thiểu ICC C).
- Giá trị bảo hiểm tối thiểu: 110% trị giá hợp đồng, bằng đồng tiền của hợp đồng.
- Thời hạn bảo hiểm: Ít nhất từ điểm giao hàng cho người chuyên chở đầu tiên đến nơi đến quy định.
- Cung cấp Đơn bảo hiểm hoặc Giấy chứng nhận bảo hiểm cho phép người mua trực tiếp đòi bồi thường từ công ty bảo hiểm.

5. Chứng từ vận tải (A6):
- Tự chịu chi phí cung cấp chứng từ vận tải thông thường (Vận đơn đa phương thức, AWB, B/L...) cho người mua đúng hạn.

6. Thông quan xuất khẩu, đóng gói và thông báo (A7, A8, A10):
- Tự chịu chi phí và rủi ro thông quan xuất khẩu (và quá cảnh nếu nằm trong hợp đồng vận tải), đóng gói phù hợp, kiểm tra hàng hóa và gửi thông báo giao hàng kịp thời cho người mua.`,
    evaluationCriteria: {
      legalBasis: 'Incoterms® 2020 — CIP (A1–A10), đặc biệt quy định nâng mức bảo hiểm lên ICC (A).',
      reasoning: 'Nêu đủ 2 điểm tới hạn (rủi ro tại người chuyên chở đầu tiên, chi phí tới nơi đến), nghĩa vụ thuê vận tải, thông quan XK và chi tiết nghĩa vụ bảo hiểm ICC (A) / 110%.',
      conclusion: 'Nhấn mạnh thay đổi nổi bật từ ICC (C) (2010) lên ICC (A) (2020) để bảo vệ hàng công nghiệp/container giá trị cao.',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 14'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-15',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2020 — So sánh Quy tắc CIF và CIP',
    title: 'So sánh trách nhiệm người bán theo điều kiện CIF và CIP. *',
    content: 'So sánh trách nhiệm người bán theo điều kiện CIF và CIP. *',
    legalGround: 'Incoterms® 2020 — Đối chiếu CIF và CIP (Đặc biệt A2, A3, A5, A6)',
    explanation: 'CIF và CIP đều thuộc nhóm C (người bán thông quan xuất khẩu, thuê vận tải và mua bảo hiểm đến đích, rủi ro chuyển ở nước đi), nhưng khác nhau về phương thức vận tải, điểm chuyển rủi ro và đặc biệt là mức bảo hiểm tối thiểu (ICC C cho CIF vs ICC A cho CIP trong Incoterms 2020).',
    modelAnswer: `1. Điểm giống nhau về trách nhiệm của người bán trong CIF và CIP:
- Đều thuộc nhóm C: Có hai điểm tới hạn tách rời nhau — rủi ro chuyển sang người mua tại nước xuất khẩu, trong khi người bán trả cước phí vận tải và phí bảo hiểm đến điểm đích tại nước nhập khẩu.
- Người bán đều chịu trách nhiệm và chi phí thông quan xuất khẩu (không thông quan nhập khẩu).
- Người bán đều phải ký hợp đồng vận tải chặng chính, cung cấp chứng từ vận tải và chứng từ bảo hiểm có giá trị bảo hiểm tối thiểu 110% trị giá hợp đồng bằng đồng tiền hợp đồng.

2. Điểm khác nhau về trách nhiệm của người bán giữa CIF và CIP:

- Phương thức vận tải áp dụng:
  + CIF: Chỉ dùng cho vận tải đường biển và đường thủy nội địa (phù hợp hàng rời, nông sản, dầu mỏ, khoáng sản).
  + CIP: Dùng cho MỌI phương thức vận tải, bao gồm hàng không, đường bộ, đường sắt, đường biển và vận tải đa phương thức (rất phù hợp cho hàng công nghiệp, hàng đóng container).

- Địa điểm giao hàng và chuyển giao rủi ro (A2, A3):
  + CIF: Người bán giao hàng và chuyển rủi ro khi hàng đã được đặt an toàn LÊN BOONG TÀU tại cảng bốc hàng quy định.
  + CIP: Người bán giao hàng và chuyển rủi ro sớm hơn — ngay khi bàn giao hàng cho NGƯỜI CHUYÊN CHỞ ĐẦU TIÊN tại điểm thỏa thuận (kho, bãi CY, CFS, sân bay...).

- Địa điểm đích ghi sau điều kiện:
  + CIF: Luôn là tên một CẢNG ĐẾN (Named Port of Destination).
  + CIP: Có thể là bất kỳ ĐỊA ĐIỂM ĐẾN nào (Named Place of Destination: cảng, sân bay, nhà ga, kho nội địa của người mua).

- Mức bảo hiểm tối thiểu bắt buộc (A5 — điểm khác biệt lớn nhất trong Incoterms® 2020):
  + CIF: Chỉ yêu cầu mức bảo hiểm tối thiểu ICC (C) (phạm vi hẹp, phù hợp hàng nguyên liệu/hàng rời giá trị đơn vị thấp).
  + CIP: Yêu cầu mức bảo hiểm tối đa ICC (A) ("mọi rủi ro" — All Risks, trừ khi hai bên thỏa thuận mức khác), làm chi phí bảo hiểm của người bán CIP cao hơn CIF (tuy nhiên phản ánh đúng nhu cầu bảo vệ hàng chế tạo/container giá trị cao).

- Chứng từ vận tải (A6):
  + CIF: Chứng từ vận tải đường biển (thường là On-board Marine B/L).
  + CIP: Chứng từ vận tải tương ứng phương thức sử dụng (Multimodal Transport Document, AWB, CMR, B/L...).`,
    evaluationCriteria: {
      legalBasis: 'Incoterms® 2020 — So sánh A2, A3, A5, A6 giữa CIF và CIP.',
      reasoning: 'Chỉ ra rõ điểm giống nhau nhóm C và 5 điểm khác biệt, đặc biệt nhấn mạnh sự phân hóa mức bảo hiểm ICC (C) vs ICC (A) trong Incoterms 2020.',
      conclusion: 'Khẳng định CIF dùng cho hàng rời đường biển, còn CIP là chuẩn mực cho hàng container và đa phương thức.',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 15'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-16',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2010 — Quy tắc DAT (Delivered At Terminal) & Incoterms® 2020 — DPU (Delivered at Place Unloaded)',
    title: 'Trình bày trách nhiệm người bán trong điều kiện DAT. *',
    content: 'Trình bày trách nhiệm người bán trong điều kiện DAT. *',
    legalGround: 'Incoterms® 2010 — Quy tắc DAT (A1–A10); Cập nhật thành DPU trong Incoterms® 2020',
    explanation: 'DAT (Incoterms 2010 — Giao tại bến, nay được mở rộng thành DPU trong Incoterms 2020) là quy tắc duy nhất buộc người bán chịu rủi ro và chi phí đưa hàng tới bến đích VÀ DỠ HÀNG XUỐNG khỏi phương tiện vận tải, nhưng không làm thủ tục thông quan nhập khẩu.',
    modelAnswer: `Điều kiện DAT (Delivered At Terminal — Giao tại bến, theo Incoterms 2010; lưu ý: từ Incoterms® 2020 đã được đổi tên và mở rộng thành DPU — Delivered at Place Unloaded, cho phép giao và dỡ tại bất kỳ địa điểm đích nào chứ không chỉ tại "bến/terminal"). Quy tắc này áp dụng cho MỌI phương thức vận tải.

Trách nhiệm của người bán trong điều kiện DAT (A1–A10):

1. Cung cấp hàng hóa và hóa đơn (A1):
- Chuẩn bị hàng hóa đúng hợp đồng kèm hóa đơn thương mại và các chứng từ phù hợp khác.

2. Giao hàng ĐÃ DỠ tại bến quy định (A2 — đặc trưng cốt lõi):
- Đưa hàng hóa đến bến quy định (cầu cảng, kho bãi, bãi container CY, nhà ga đường sắt, nhà ga hàng không...) tại cảng hoặc nơi đến quy định.
- DỠ HÀNG XUỐNG KHỎI phương tiện vận tải đến và đặt hàng dưới quyền định đoạt của người mua tại bến đó đúng thời hạn.
- Lưu ý: DAT (và DPU 2020) là điều kiện DUY NHẤT trong Incoterms quy định người bán có nghĩa vụ và chịu rủi ro cho khâu DỠ HÀNG tại nơi đến.

3. Chịu toàn bộ rủi ro và chi phí đến khi dỡ xong hàng (A3, A9):
- Chịu mọi rủi ro mất mát, hư hỏng hàng hóa và toàn bộ chi phí vận chuyển suốt tuyến cùng chi phí dỡ hàng cho đến khi hàng đã được dỡ an toàn xuống bến quy định.

4. Vận tải và bảo hiểm (A4, A5):
- Tự chịu chi phí ký hợp đồng vận tải đưa hàng đến tận bến quy định tại nước đến.
- Không có nghĩa vụ bắt buộc mua bảo hiểm đối với người mua, nhưng vì người bán tự gánh toàn bộ rủi ro suốt hành trình đến khi dỡ xong nên người bán thường tự mua bảo hiểm để tự bảo vệ mình.

5. Chứng từ nhận hàng (A6):
- Tự chịu chi phí cung cấp cho người mua chứng từ cho phép người mua nhận hàng tại bến (như Lệnh giao hàng D/O, vận đơn...).

6. Thông quan xuất khẩu và quá cảnh (A7):
- Tự chịu chi phí và rủi ro làm thủ tục thông quan xuất khẩu và thủ tục quá cảnh qua các nước thứ ba trước khi giao hàng.
- Lưu ý: Người bán KHÔNG có nghĩa vụ làm thủ tục thông quan nhập khẩu hay nộp thuế nhập khẩu (thuộc trách nhiệm người mua).

7. Đóng gói, kiểm tra và thông báo (A8, A10):
- Đóng gói phù hợp vận chuyển và dỡ hàng, chịu phí kiểm tra trước khi giao và thông báo kịp thời cho người mua để chuẩn bị tiếp nhận hàng và thông quan nhập khẩu.`,
    evaluationCriteria: {
      legalBasis: 'Incoterms® 2010 — DAT (A1–A10) kèm ghi chú cập nhật chính xác sang DPU trong Incoterms® 2020.',
      reasoning: 'Nhấn mạnh điểm then chốt: người bán chịu rủi ro suốt tuyến VÀ bắt buộc dỡ hàng xuống bến đích, nhưng không thông quan nhập khẩu.',
      conclusion: 'Chốt rõ: người bán chỉ nên chọn DAT/DPU khi đảm bảo có đủ phương tiện, thiết bị dỡ hàng tại điểm đến.',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 16'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-17',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2020 — Quy tắc DAP (Delivered At Place / Giao tại nơi đến), Mục A1–A10',
    title: 'Trình bày trách nhiệm người bán trong điều kiện DAP. *',
    content: 'Trình bày trách nhiệm người bán trong điều kiện DAP. *',
    legalGround: 'Incoterms® 2020 — Quy tắc DAP (Nghĩa vụ Người bán A1–A10)',
    explanation: 'DAP áp dụng cho mọi phương thức vận tải; người bán chịu toàn bộ chi phí và rủi ro đưa hàng tới địa điểm đích trên phương tiện vận tải sẵn sàng để dỡ, thông quan xuất khẩu/quá cảnh nhưng KHÔNG dỡ hàng và KHÔNG thông quan nhập khẩu.',
    modelAnswer: `Điều kiện DAP (Delivered At Place — Giao tại nơi đến quy định) thuộc nhóm D, áp dụng cho MỌI phương thức vận tải (kể cả vận tải đa phương thức và sử dụng phương tiện vận tải tự có của người bán theo Incoterms 2020). Trách nhiệm của người bán (A1–A10) gồm:

1. Cung cấp hàng hóa và hóa đơn (A1):
- Chuẩn bị hàng hóa phù hợp hợp đồng kèm hóa đơn thương mại và các chứng từ cần thiết khác.

2. Giao hàng trên phương tiện vận tải, SẴN SÀNG ĐỂ DỠ (A2):
- Đặt hàng hóa dưới quyền định đoạt của người mua trên phương tiện vận tải đến, SẴN SÀNG ĐỂ DỠ, tại địa điểm đến quy định (ví dụ: kho, nhà máy người mua, cửa khẩu, cảng đích...) vào đúng ngày hoặc trong thời hạn thỏa thuận.
- Lưu ý: Người bán KHÔNG có nghĩa vụ dỡ hàng xuống khỏi phương tiện vận tải tại nơi đến (trừ khi hợp đồng vận tải mà người bán ký đã bao gồm chi phí dỡ hàng thì người bán không được đòi lại người mua khoản phí đó).

3. Chịu toàn bộ rủi ro và chi phí tới điểm đích (A3, A9):
- Chịu mọi rủi ro mất mát, hư hỏng hàng hóa và mọi chi phí vận tải suốt tuyến cho đến khi hàng được đặt sẵn sàng để dỡ tại địa điểm đích quy định.

4. Ký hợp đồng vận tải và bảo hiểm (A4, A5):
- Tự chịu chi phí thuê phương tiện vận tải (hoặc tự vận chuyển bằng phương tiện của mình) đưa hàng tới địa điểm đích quy định.
- Không có nghĩa vụ bắt buộc mua bảo hiểm đối với người mua (người bán tự cân nhắc mua để bảo vệ rủi ro của chính mình suốt hành trình).

5. Chứng từ nhận hàng (A6):
- Tự chịu chi phí cung cấp cho người mua chứng từ cần thiết để người mua có thể nhận hàng tại địa điểm quy định.

6. Thông quan xuất khẩu và quá cảnh (A7):
- Tự chịu chi phí và rủi ro làm thủ tục thông quan xuất khẩu và thủ tục quá cảnh qua bất kỳ nước nào trước khi giao hàng.
- Lưu ý: Người bán KHÔNG phải làm thủ tục thông quan nhập khẩu và KHÔNG phải nộp thuế nhập khẩu (nếu người mua chậm thông quan nhập khẩu khiến hàng bị giữ ở biên giới thì rủi ro và chi phí lưu kho phát sinh do người mua chịu).

7. Đóng gói, kiểm tra và thông báo (A8, A10):
- Đóng gói chắc chắn cho toàn bộ hành trình, chịu phí kiểm tra giao hàng và gửi thông báo kịp thời cho người mua để người mua chuẩn bị dỡ hàng và thông quan nhập khẩu.`,
    evaluationCriteria: {
      legalBasis: 'Incoterms® 2020 — DAP (A1–A10).',
      reasoning: 'Làm nổi bật 3 điểm chốt: chịu rủi ro & cước đến tận nơi đến quy định, giao trên xe "sẵn sàng để dỡ" (không dỡ hàng) và không thông quan nhập khẩu.',
      conclusion: 'Khẳng định DAP là lựa chọn thay thế an toàn hơn DDP khi người bán muốn giao tận nơi nhưng không thể đứng tên thông quan nhập khẩu.',
    },
    difficulty: 'easy',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 17'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-18',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2020 — Quy tắc DDP (Delivered Duty Paid / Giao hàng đã nộp thuế), Mục A1–A10',
    title: 'Trình bày trách nhiệm người bán trong điều kiện DDP. *',
    content: 'Trình bày trách nhiệm người bán trong điều kiện DDP. *',
    legalGround: 'Incoterms® 2020 — Quy tắc DDP (Nghĩa vụ Người bán A1–A10)',
    explanation: 'DDP quy định mức nghĩa vụ cao nhất cho người bán: thông quan cả xuất khẩu, quá cảnh và nhập khẩu (nộp mọi thuế NK, VAT), chịu rủi ro và chi phí vận tải đến tận nơi đến, đặt hàng trên xe sẵn sàng để dỡ (không dỡ hàng).',
    modelAnswer: `Điều kiện DDP (Delivered Duty Paid — Giao hàng đã nộp thuế tại nơi đến quy định) áp dụng cho MỌI phương thức vận tải và là quy tắc đặt ra mức trách nhiệm, chi phí và rủi ro CAO NHẤT cho người bán trong toàn bộ 11 quy tắc Incoterms. Cụ thể các nghĩa vụ của người bán (A1–A10):

1. Cung cấp hàng hóa và hóa đơn (A1):
- Chuẩn bị hàng hóa đúng hợp đồng kèm hóa đơn thương mại và chứng từ phù hợp.

2. Giao hàng tại nơi đến, sẵn sàng để dỡ (A2):
- Đặt hàng hóa dưới quyền định đoạt của người mua trên phương tiện vận tải đến, SẴN SÀNG ĐỂ DỠ, tại địa điểm đích quy định (thường là kho/cơ sở của người mua) vào đúng thời hạn.
- Lưu ý rất hay nhầm: Mặc dù nghĩa vụ cao nhất về thuế và thủ tục, người bán DDP KHÔNG có nghĩa vụ dỡ hàng xuống khỏi phương tiện vận tải tại nơi đến (chi phí và rủi ro dỡ hàng thuộc về người mua, trừ khi đã gộp trong hợp đồng vận tải).

3. Chịu toàn bộ rủi ro và chi phí suốt hành trình (A3, A9):
- Chịu mọi rủi ro mất mát, hư hỏng hàng hóa và toàn bộ chi phí vận chuyển, thuế, lệ phí cho đến khi hoàn thành việc đặt hàng sẵn sàng để dỡ tại nơi đến quy định.

4. Ký hợp đồng vận tải và bảo hiểm (A4, A5):
- Tự chịu chi phí thuê vận tải (hoặc dùng phương tiện tự có theo Incoterms 2020) đưa hàng suốt tuyến tới địa điểm đích.
- Không có nghĩa vụ pháp lý phải mua bảo hiểm cho người mua, nhưng thực tế người bán nên tự mua bảo hiểm vì người bán chịu toàn bộ rủi ro tới tận đích.

5. Thông quan xuất khẩu, quá cảnh VÀ NHẬP KHẨU (A7 — đặc trưng lớn nhất của DDP):
- Tự chịu mọi chi phí và rủi ro để thực hiện toàn bộ thủ tục hải quan ở cả ba chặng: thông quan xuất khẩu, thông quan quá cảnh (nếu có) và THÔNG QUAN NHẬP KHẨU tại nước người mua.
- Phải xin giấy phép nhập khẩu, thực hiện kiểm tra chuyên ngành (kiểm dịch, kiểm tra chất lượng...) và nộp toàn bộ thuế nhập khẩu, thuế giá trị gia tăng (VAT) nhập khẩu cũng như các loại thuế, lệ phí hải quan khác (trừ khi hai bên loại trừ rõ VAT trong hợp đồng).

6. Chứng từ, đóng gói, kiểm tra và thông báo (A6, A8, A10):
- Cung cấp chứng từ nhận hàng cần thiết, đóng gói đảm bảo an toàn suốt tuyến, chịu chi phí kiểm tra bắt buộc kể cả ở nước nhập khẩu và thông báo kịp thời cho người mua chuẩn bị dỡ hàng.`,
    evaluationCriteria: {
      legalBasis: 'Incoterms® 2020 — DDP (A1–A10).',
      reasoning: 'Nhấn mạnh nghĩa vụ tối đa (thông quan cả xuất/quá cảnh/nhập và nộp toàn bộ thuế NK/VAT) nhưng chỉ rõ điểm ngoại lệ quan trọng: người bán KHÔNG dỡ hàng tại đích.',
      conclusion: 'Cảnh báo thực tế: không nên dùng DDP nếu người bán không có pháp nhân/đại lý để đứng tên thông quan nhập khẩu tại nước người mua.',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 18'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-19',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Giáo trình GDTMQT Chương 2 — Lựa chọn điều kiện Incoterms trong Xuất nhập khẩu',
    title: 'Tiêu chí lựa chọn điều kiện FOB hay CIF khi xuất hoặc nhập khẩu hàng hóa? *',
    content: 'Tiêu chí lựa chọn điều kiện FOB hay CIF khi xuất hoặc nhập khẩu hàng hóa? *',
    legalGround: 'Giáo trình GDTMQT — Phân tích lựa chọn FOB vs CIF và tập quán "Xuất FOB, Nhập CIF"',
    explanation: 'Việc chọn FOB hay CIF dựa trên 6 tiêu chí chính: năng lực thuê tàu và giá cước, năng lực mua bảo hiểm, dự báo biến động cước/tỷ giá, vị thế đàm phán, chính sách thương mại/tiết kiệm ngoại tệ và năng lực logistics nội bộ.',
    modelAnswer: `Khi xuất khẩu hoặc nhập khẩu bằng đường biển/thủy nội địa (đối với hàng phù hợp với FOB/CIF), doanh nghiệp căn cứ vào 6 tiêu chí cốt lõi sau để quyết định chọn FOB hay CIF:

1. Khả năng tiếp cận hãng tàu và lợi thế về giá cước vận tải biển (Freight):
- Nếu doanh nghiệp có quan hệ tốt với hãng tàu/forwarder, thuê được tàu có giá cước rẻ hơn và lịch trình chủ động hơn đối tác: nên Xuất khẩu CIF và Nhập khẩu FOB để giành quyền thuê tàu, hưởng phần chênh lệch cước và chủ động lịch giao nhận.
- Ngược lại, nếu đối tác có mạng lưới hãng tàu mạnh và giá cước thấp hơn hẳn: có thể cân nhắc Xuất khẩu FOB hoặc Nhập khẩu CIF để tối ưu tổng giá thành.

2. Năng lực thu xếp bảo hiểm hàng hải và xử lý khiếu nại tổn thất:
- Khi Nhập khẩu FOB: Doanh nghiệp nhập khẩu tự mua bảo hiểm trong nước theo đúng mức cần thiết (ICC A thay vì chỉ ICC C như người bán CIF thường mua), dễ dàng giám định và đòi bồi thường bằng thủ tục nội địa khi xảy ra tổn thất.
- Khi Xuất khẩu CIF: Người bán bán kèm dịch vụ bảo hiểm, tạo thêm doanh thu dịch vụ cho các công ty bảo hiểm trong nước và nâng cao giá trị hợp đồng xuất khẩu.

3. Xu hướng biến động của cước vận tải và phí bảo hiểm:
- Nếu dự báo giá cước tàu biển và phí bảo hiểm có xu hướng GIẢM: có lợi khi Xuất CIF (giá bán cố định cao, thuê tàu giá giảm nên tăng lãi) và Nhập FOB (tự hưởng giá cước giảm).
- Nếu dự báo giá cước tàu biển có xu hướng TĂNG MẠNH hoặc khan hiếm chỗ trên tàu: người xuất khẩu chọn FOB để chuyển rủi ro tăng cước sang người mua; người nhập khẩu chọn CIF để cố định tổng chi phí nhập khẩu ngay từ đầu.

4. Vị thế đàm phán và tập quán thương mại ngành hàng:
- Bên có vị thế mạnh hơn (khách mua số lượng rất lớn hoặc nhà cung cấp độc quyền) thường giành quyền thuê tàu (người mua lớn thích mua FOB; nhà xuất khẩu mạnh thích bán CIF).

5. Mức độ kiểm soát rủi ro chứng từ và thanh toán (đặc biệt với L/C):
- Khi Xuất khẩu FOB: Người bán dễ gặp rủi ro người mua chỉ định tàu đến trễ (tốn phí lưu bãi, hỏng nông sản) hoặc forwarder của người mua chậm cấp B/L khiến người bán không kịp xuất trình bộ chứng từ thanh toán L/C. Khi xuất khẩu CIF, người bán kiểm soát hãng tàu và B/L chủ động hơn.

6. Năng lực đội ngũ nghiệp vụ ngoại thương và định hướng vĩ mô:
- Doanh nghiệp mới, thiếu kinh nghiệm thuê tàu quốc tế thường chọn Xuất FOB, Nhập CIF cho đơn giản; tuy nhiên về lâu dài doanh nghiệp và quốc gia luôn khuyến khích nâng cao năng lực logistics để chuyển sang "Xuất CIF, Nhập FOB" nhằm tăng thu ngoại tệ, tiết kiệm chi ngoại tệ và phát triển đội tàu, ngành bảo hiểm trong nước.`,
    evaluationCriteria: {
      legalBasis: 'Phân tích kinh tế — nghiệp vụ lựa chọn FOB vs CIF theo Giáo trình GDTMQT (FTU).',
      reasoning: 'Đưa ra hệ thống tiêu chí rõ ràng cho cả 2 chiều xuất khẩu và nhập khẩu: giá cước, bảo hiểm, biến động thị trường cước, vị thế đàm phán, rủi ro B/L và năng lực nghiệp vụ.',
      conclusion: 'Nhấn mạnh quy tắc thực chiến: bên nào thuê tàu/bảo hiểm tốt hơn và dự báo giá cước có lợi hơn thì nên giành quyền vận tải (Xuất CIF, Nhập FOB).',
    },
    difficulty: 'hard',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 19'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-20',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2020 — Hướng dẫn lựa chọn giữa FOB và FCA',
    title: 'Tiêu chí lựa chọn điều kiện FOB hay FCA khi xuất hoặc nhập khẩu hàng hóa. *',
    content: 'Tiêu chí lựa chọn điều kiện FOB hay FCA khi xuất hoặc nhập khẩu hàng hóa. *',
    legalGround: 'Incoterms® 2020 — Phân biệt ứng dụng thực tiễn FOB vs FCA',
    explanation: 'Tiêu chí quyết định chọn FOB hay FCA là phương thức vận tải, cách đóng gói (hàng rời vs hàng container), địa điểm bàn giao thực tế (trên tàu vs kho/bãi CY/CFS) và yêu cầu chứng từ thanh toán L/C.',
    modelAnswer: `Cả FOB và FCA đều thuộc nhóm F (người mua thuê vận tải chính và chịu rủi ro chặng chính, người bán thông quan xuất khẩu). Doanh nghiệp lựa chọn giữa FOB và FCA dựa trên 5 tiêu chí then chốt sau:

1. Phương thức vận tải sử dụng (tiêu chí quyết định đầu tiên):
- Chọn FOB: CHỈ khi vận chuyển thuần túy bằng đường biển hoặc đường thủy nội địa.
- Chọn FCA: BẮT BUỘC phải chọn FCA khi vận chuyển bằng đường hàng không, đường bộ, đường sắt hoặc vận tải đa phương thức (kết hợp nhiều phương thức).

2. Đặc điểm đóng gói hàng hóa (Hàng rời vs Hàng container):
- Chọn FOB: Phù hợp với hàng rời (gạo xá, than, quặng, dầu, gỗ, máy móc không đóng container) được người bán trực tiếp đưa ra cầu cảng và cẩu thẳng lên boong tàu.
- Chọn FCA: Khuyến nghị mạnh mẽ của ICC đối với hàng đóng trong container (cả FCL và LCL). Lý do: hàng container luôn được bàn giao cho người chuyên chở tại bãi container (CY) hoặc kho gom hàng lẻ (CFS) từ nhiều ngày trước khi tàu cập cảng; nếu dùng FOB, người bán mất quyền kiểm soát hàng tại bãi nhưng vẫn phải gánh rủi ro cháy nổ, hư hỏng, mất cắp cho đến khi container được xếp lên boong tàu.

3. Địa điểm bàn giao hàng mong muốn ở nước xuất khẩu:
- Chọn FCA (tại kho người bán): Nếu người mua muốn đến tận nhà máy/kho của người bán lấy hàng (người bán chỉ cần bốc lên xe và thông quan xuất khẩu), giảm tối đa chi phí và rủi ro vận chuyển nội địa cho người bán.
- Chọn FCA (tại bãi CY/CFS/ICD) hoặc FOB (tại cảng biển): Nếu người bán có khả năng đưa hàng ra bãi cảng hoặc lên tận tàu.

4. Phân chia chi phí nâng hạ và phí địa phương tại cảng đi (THC đầu xuất):
- Với FOB: Người bán chịu chi phí đưa hàng ra cảng và chi phí xếp hàng lên tàu (bao gồm phí nâng hạ tại cảng — THC đầu xuất).
- Với FCA (tại kho hoặc bãi CY): Chi phí bốc hàng lên tàu và các phụ phí tại cảng sau thời điểm bàn giao tại bãi thuộc về người mua (đặc biệt tránh tình trạng người bán phải trả trùng phí THC cho forwarder do người mua chỉ định).

5. Yêu cầu chứng từ thanh toán L/C (On-board B/L):
- Trước đây nhiều doanh nghiệp container vẫn miễn cưỡng dùng FOB vì ngân hàng yêu cầu Vận đơn đã xếp hàng lên tàu (On-board B/L) để thanh toán L/C.
- Từ Incoterms® 2020, quy tắc FCA (mục A6/B6) đã cho phép hai bên thỏa thuận để người mua chỉ thị hãng tàu cấp On-board B/L cho người bán sau khi hàng lên tàu — khắc phục hoàn toàn vướng mắc L/C, giúp doanh nghiệp xuất nhập khẩu hàng container yên tâm chọn FCA thay cho FOB.`,
    evaluationCriteria: {
      legalBasis: 'Incoterms® 2020 — Guidance Notes cho FOB và FCA (kèm cơ chế A6/B6 On-board B/L).',
      reasoning: 'Trình bày rõ 5 tiêu chí: phương thức vận tải, hàng rời vs container (khoảng trống rủi ro tại bãi CY), địa điểm giao, chi phí THC đầu xuất và thanh toán L/C.',
      conclusion: 'Chốt rõ quy tắc vàng của ICC: Hàng rời đường biển -> FOB; Hàng container hoặc đa phương thức -> FCA.',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 20'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-21',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2020 — Hướng dẫn lựa chọn giữa CIF và CIP',
    title: 'Tiêu chí lựa chọn điều kiện CIF hay CIP khi xuất hoặc nhập khẩu hàng hóa? *',
    content: 'Tiêu chí lựa chọn điều kiện CIF hay CIP khi xuất hoặc nhập khẩu hàng hóa? *',
    legalGround: 'Incoterms® 2020 — Phân biệt tiêu chí lựa chọn CIF vs CIP',
    explanation: 'Tiêu chí lựa chọn giữa CIF và CIP tập trung vào phương thức vận tải, loại hàng hóa (hàng rời vs container/hàng chế tạo), nhu cầu mức độ bảo hiểm (ICC C vs ICC A), địa điểm giao hàng đi/đến và chi phí bảo hiểm trong giá bán.',
    modelAnswer: `Cả CIF và CIP đều thuộc nhóm C, trong đó người bán thuê phương tiện vận tải và mua bảo hiểm đến điểm đích nhưng rủi ro chuyển cho người mua ở nước xuất khẩu. Doanh nghiệp lựa chọn giữa CIF và CIP dựa trên 5 tiêu chí sau:

1. Phương thức vận tải:
- Chọn CIF: Chỉ dùng khi vận tải hoàn toàn bằng đường biển hoặc đường thủy nội địa (cảng tới cảng — Port to Port).
- Chọn CIP: Dùng cho vận tải hàng không, đường bộ, đường sắt, vận tải đa phương thức hoặc vận tải biển kết hợp chặng nội địa (đến tận kho/ICD/sân bay nội địa của người mua).

2. Tính chất hàng hóa và hình thức đóng gói:
- Chọn CIF: Thích hợp cho hàng rời, hàng nguyên liệu thô, nông sản, khoáng sản, dầu mỏ có giá trị đơn vị không quá cao và giao trực tiếp lên tàu.
- Chọn CIP: Thích hợp cho hàng chế tạo, linh kiện điện tử, máy móc thiết bị, hàng tiêu dùng có giá trị cao, dễ hư hỏng/mất cắp và thường đóng trong container.

3. Yêu cầu về phạm vi bảo hiểm tối thiểu (tiêu chí nổi bật trong Incoterms® 2020):
- Chọn CIF: Khi hai bên chỉ cần mức bảo hiểm tối thiểu ICC (C) (chỉ bồi thường các rủi ro lớn như cháy nổ, tàu mắc cạn, chìm đắm, đâm va...) để tiết kiệm phí bảo hiểm.
- Chọn CIP: Khi hàng hóa có giá trị cao, nhạy cảm với ẩm ướt, va đập, mất cắp — cần phạm vi bảo hiểm rộng nhất ICC (A) ("mọi rủi ro") mặc định theo Incoterms® 2020. (Người nhập khẩu hàng giá trị cao rất có lợi khi mua CIP 2020 vì được bảo vệ toàn diện).

4. Điểm chuyển giao rủi ro tại nước xuất khẩu:
- Với hàng container bàn giao cho hãng tàu tại bãi CY/CFS: người bán nên chọn CIP thay vì CIF để chấm dứt rủi ro ngay khi giao cho người chuyên chở đầu tiên tại bãi, tránh rủi ro phát sinh trong thời gian container chờ xếp lên tàu.

5. Phạm vi địa điểm đến và tính cạnh tranh của giá chào:
- Nếu người mua muốn hàng được vận chuyển tới tận cảng cạn (ICD), sân bay hoặc địa điểm nội địa gần kho của mình -> bắt buộc chọn CIP (vì CIF chỉ dừng ở cảng biển đến).
- Nếu người bán muốn chào giá thấp nhất có thể cho lô hàng rời đường biển để tăng sức cạnh tranh -> chọn CIF (phí bảo hiểm ICC C thấp hơn đáng kể so với ICC A của CIP).`,
    evaluationCriteria: {
      legalBasis: 'Incoterms® 2020 — Khuyến nghị áp dụng CIF (ICC C) vs CIP (ICC A).',
      reasoning: 'Nêu đủ 5 tiêu chí: phương thức vận tải, tính chất hàng rời vs container, mức bảo hiểm ICC (C) vs ICC (A), điểm kết thúc rủi ro của người bán và địa điểm đích.',
      conclusion: 'Khẳng định CIF tối ưu cho hàng rời đường biển cần tiết kiệm phí bảo hiểm; CIP tối ưu cho hàng container/đa phương thức giá trị cao cần bảo hiểm toàn diện.',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 21'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-22',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2020 — So sánh Quy tắc DAP và DDP',
    title: 'So sánh trách nhiệm người bán theo điều kiện DAP và DDP. *',
    content: 'So sánh trách nhiệm người bán theo điều kiện DAP và DDP. *',
    legalGround: 'Incoterms® 2020 — Nhóm D: Đối chiếu DAP và DDP',
    explanation: 'DAP và DDP giống nhau ở phương thức vận tải, giao hàng tại nơi đến trên phương tiện sẵn sàng để dỡ (không dỡ hàng) và chuyển rủi ro tại nơi đến; điểm khác biệt duy nhất nhưng lớn nhất là nghĩa vụ thông quan nhập khẩu và nộp thuế nhập khẩu/VAT thuộc về người bán trong DDP, còn trong DAP thuộc về người mua.',
    modelAnswer: `1. Điểm giống nhau về trách nhiệm của người bán trong DAP và DDP:
- Phương thức vận tải: Đều áp dụng cho MỌI phương thức vận tải (bao gồm đa phương thức và phương tiện vận tải tự có của người bán).
- Địa điểm và cách thức giao hàng (A2): Đều giao hàng tại địa điểm đích quy định bằng cách đặt hàng trên phương tiện vận tải đến, SẴN SÀNG ĐỂ DỠ.
- Nghĩa vụ dỡ hàng tại đích: Cả hai điều kiện người bán đều KHÔNG có nghĩa vụ dỡ hàng xuống khỏi phương tiện vận tải (chi phí và rủi ro dỡ hàng thuộc về người mua).
- Vận tải, rủi ro và bảo hiểm: Người bán đều tự thuê vận tải, chịu toàn bộ chi phí vận chuyển và gánh mọi rủi ro mất mát/hư hỏng suốt hành trình cho đến khi giao hàng tại địa điểm đích (không bắt buộc mua bảo hiểm cho người mua).
- Thông quan xuất khẩu và quá cảnh: Người bán đều chịu trách nhiệm và chi phí làm thủ tục thông quan xuất khẩu và quá cảnh.

2. Điểm khác nhau cơ bản về trách nhiệm của người bán giữa DAP và DDP:

- Thủ tục thông quan nhập khẩu và giấy phép nhập khẩu (A7):
  + DAP: Người bán KHÔNG có nghĩa vụ làm thủ tục thông quan nhập khẩu (người mua chịu trách nhiệm và rủi ro thông quan nhập khẩu tại nước mình).
  + DDP: Người bán BẮT BUỘC tự chịu chi phí và rủi ro làm toàn bộ thủ tục hải quan nhập khẩu, xin giấy phép nhập khẩu và hoàn thành kiểm tra chuyên ngành tại nước người mua.

- Nghĩa vụ nộp thuế và lệ phí nhập khẩu (A7, A9):
  + DAP: Người bán KHÔNG phải nộp thuế nhập khẩu, thuế VAT nhập khẩu và các lệ phí hải quan đầu nhập.
  + DDP: Người bán PHẢI nộp toàn bộ thuế nhập khẩu, thuế VAT/thuế tiêu thụ đặc biệt khâu nhập khẩu và mọi lệ phí thông quan nhập khẩu (trừ khi hợp đồng có thỏa thuận loại trừ rõ thuế VAT).

- Mức độ rủi ro pháp lý — hành chính tại nước nhập khẩu:
  + DAP: Thấp hơn đáng kể — nếu hàng bị tắc ở cửa khẩu do vướng thủ tục nhập khẩu, người mua chịu trách nhiệm và rủi ro.
  + DDP: Rất cao — nếu người bán nước ngoài không có pháp nhân/mã số thuế tại nước nhập khẩu hoặc chính sách thuế đột ngột thay đổi, người bán chịu toàn bộ rủi ro chậm giao và phát sinh chi phí.

- Cấu thành giá bán:
  + Giá DDP luôn cao hơn giá DAP một khoản tương ứng với thuế nhập khẩu, VAT và chi phí dịch vụ thông quan nhập khẩu.`,
    evaluationCriteria: {
      legalBasis: 'Incoterms® 2020 — Đối chiếu A2, A3, A7, A9 giữa DAP và DDP.',
      reasoning: 'Chỉ rõ cả điểm giống (đặc biệt cả hai đều KHÔNG dỡ hàng) và điểm khác biệt cốt lõi duy nhất về thông quan + thuế nhập khẩu.',
      conclusion: 'Nhấn mạnh nguyên tắc: nếu người bán không có khả năng thông quan nhập khẩu tại nước người mua thì phải dùng DAP thay vì DDP.',
    },
    difficulty: 'easy',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 22'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-23',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2010 (DAT vs DDP) & Incoterms® 2020 (DPU vs DDP)',
    title: 'So sánh trách nhiệm người bán theo điều kiện DAT và DDP. *',
    content: 'So sánh trách nhiệm người bán theo điều kiện DAT và DDP. *',
    legalGround: 'Incoterms® 2010 — Đối chiếu DAT và DDP (lưu ý DAT được đổi tên thành DPU trong Incoterms® 2020)',
    explanation: 'DAT (DPU 2020) và DDP đều thuộc nhóm D (mọi phương thức vận tải, người bán chịu rủi ro và vận tải tới đích, thông quan XK/quá cảnh), nhưng khác nhau ngược chiều ở 2 điểm then chốt: người bán DAT phải DỠ HÀNG nhưng không thông quan NK; ngược lại người bán DDP phải THÔNG QUAN NK & nộp thuế nhưng không dỡ hàng.',
    modelAnswer: `Lưu ý phiên bản: DAT (Delivered At Terminal — Giao tại bến) thuộc Incoterms 2010 và đã được đổi tên, mở rộng địa điểm thành DPU (Delivered at Place Unloaded — Giao tại nơi đến đã dỡ) trong Incoterms® 2020.

1. Điểm giống nhau về trách nhiệm của người bán trong DAT (DPU) và DDP:
- Phương thức vận tải: Đều áp dụng cho MỌI phương thức vận tải và vận tải đa phương thức.
- Nghĩa vụ vận tải và rủi ro chặng chính: Người bán đều ký hợp đồng vận tải, trả cước phí và tự gánh chịu toàn bộ rủi ro mất mát/hư hỏng hàng hóa trong suốt chặng đường vận chuyển đến nước nhập khẩu.
- Thông quan xuất khẩu và quá cảnh: Người bán đều chịu trách nhiệm và chi phí thông quan xuất khẩu, quá cảnh.
- Bảo hiểm: Đều không bắt buộc người bán mua bảo hiểm cho người mua (người bán tự quyết định mua để bảo vệ chính mình).

2. Điểm khác nhau về trách nhiệm của người bán giữa DAT (DPU) và DDP:

- Nghĩa vụ và rủi ro DỠ HÀNG tại điểm đến (A2, A3, A9):
  + DAT (DPU 2020): Người bán BẮT BUỘC chịu chi phí và rủi ro DỠ HÀNG xuống khỏi phương tiện vận tải đến rồi mới hoàn thành giao hàng.
  + DDP: Người bán KHÔNG có nghĩa vụ dỡ hàng — chỉ đặt hàng trên phương tiện vận tải đến, sẵn sàng để dỡ (người mua chịu chi phí và rủi ro dỡ hàng).

- Nghĩa vụ thông quan nhập khẩu và nộp thuế nhập khẩu (A7, A9):
  + DAT (DPU 2020): Người bán KHÔNG làm thủ tục thông quan nhập khẩu và KHÔNG nộp thuế nhập khẩu/VAT (thuộc trách nhiệm người mua).
  + DDP: Người bán BẮT BUỘC làm toàn bộ thủ tục thông quan nhập khẩu, xin giấy phép nhập khẩu và nộp đầy đủ thuế nhập khẩu, VAT và lệ phí liên quan.

- Phạm vi địa điểm giao hàng:
  + DAT (Incoterms 2010): Giới hạn tại một "bến" (Terminal: cầu cảng, kho bãi, bãi container, nhà ga...). *(Lưu ý: DPU trong Incoterms 2020 đã mở rộng ra bất kỳ địa điểm đích nào có thể dỡ hàng)*.
  + DDP: Bất kỳ địa điểm đích quy định nào trong nội địa nước nhập khẩu (thường là kho/nhà máy của người mua).

- Tổng mức độ nghĩa vụ:
  + DDP có tổng trách nhiệm pháp lý và tài chính nặng nề nhất (vì gánh thuế và thủ tục nhập khẩu tại nước ngoài), trong khi DAT/DPU nặng hơn DDP riêng ở khâu tác nghiệp dỡ hàng vật lý tại nơi đến.`,
    evaluationCriteria: {
      legalBasis: 'Incoterms® 2010 (DAT vs DDP) và cập nhật sang DPU trong Incoterms® 2020.',
      reasoning: 'Làm rõ 3 khác biệt đối lập: dỡ hàng (DAT có, DDP không), thông quan + thuế nhập khẩu (DDP có, DAT không) và địa điểm giao hàng (bến vs mọi nơi đến).',
      conclusion: 'Chốt gọn sự hoán đổi nghĩa vụ giữa hai điều kiện để sinh viên không nhầm lẫn khi giải bài tập chọn điều kiện.',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 23'],
  },
  {
    id: 'q-gdtmqt-rev-ch2-24',
    chapterId: 'ch2',
    chapterTitle: CH2_TITLE,
    topic: CH2_TOPIC,
    type: 'essay',
    lawReference: 'Incoterms® 2010 (DAT vs DAP) & Incoterms® 2020 (DPU vs DAP)',
    title: 'So sánh trách nhiệm người bán theo điều kiện DAT và DAP. *',
    content: 'So sánh trách nhiệm người bán theo điều kiện DAT và DAP. *',
    legalGround: 'Incoterms® 2010 — Đối chiếu DAT và DAP (cập nhật DAT -> DPU trong Incoterms® 2020)',
    explanation: 'DAT (DPU 2020) và DAP đều là điều kiện nhóm D không bao gồm thông quan nhập khẩu; điểm khác biệt cốt lõi nằm ở nghĩa vụ dỡ hàng (DAT/DPU người bán phải dỡ hàng, DAP người mua dỡ hàng) và phạm vi địa điểm giao hàng trong bản 2010.',
    modelAnswer: `Lưu ý phiên bản: DAT (Delivered At Terminal — Giao tại bến) thuộc Incoterms 2010 và đã được đổi tên thành DPU (Delivered at Place Unloaded) trong Incoterms® 2020.

1. Điểm giống nhau về trách nhiệm của người bán trong DAT (DPU) và DAP:
- Phương thức vận tải: Đều áp dụng cho MỌI phương thức vận tải và vận tải đa phương thức.
- Vận tải và rủi ro chặng chính: Người bán đều thuê vận tải, trả toàn bộ cước phí và chịu mọi rủi ro mất mát/hư hỏng hàng hóa trong suốt quá trình vận chuyển đến nước nhập khẩu.
- Nghĩa vụ thông quan: Người bán đều làm thủ tục thông quan xuất khẩu và quá cảnh; cả hai điều kiện người bán đều KHÔNG làm thủ tục thông quan nhập khẩu và KHÔNG nộp thuế nhập khẩu (thuộc về người mua).
- Bảo hiểm: Đều không bắt buộc người bán mua bảo hiểm cho người mua.

2. Điểm khác nhau về trách nhiệm của người bán giữa DAT (DPU) và DAP:

- Nghĩa vụ và rủi ro DỠ HÀNG tại nơi đến (khác biệt cốt lõi nhất — A2, A3, A9):
  + DAT (và DPU 2020): Người bán PHẢI chịu mọi chi phí và rủi ro DỠ HÀNG xuống khỏi phương tiện vận tải đến và đặt hàng dưới quyền định đoạt của người mua. Rủi ro chỉ chấm dứt sau khi hàng đã dỡ xuống đất/bến an toàn.
  + DAP: Người bán KHÔNG phải dỡ hàng — chỉ đặt hàng trên phương tiện vận tải đến, sẵn sàng để dỡ tại nơi đến quy định. Chi phí và rủi ro trong quá trình dỡ hàng thuộc về người mua.

- Địa điểm giao hàng quy định:
  + DAT (Incoterms 2010): Địa điểm giao hàng là một "Bến" (Terminal — ví dụ: cầu cảng, kho bãi cảng, bãi container CY, nhà ga đường sắt/hàng không).
  + DAP (Incoterms 2010 & 2020): Địa điểm giao hàng có thể là BẤT KỲ nơi đến quy định nào (kho riêng của người mua, công trường xây dựng, cửa khẩu, cảng...), linh hoạt hơn DAT 2010.
  + (Cập nhật Incoterms® 2020: Khi DAT đổi thành DPU, cả DPU và DAP đều giao được tại bất kỳ địa điểm nào; do đó trong Incoterms 2020, sự khác biệt duy nhất giữa DPU và DAP chính là việc người bán có phải dỡ hàng hay không — và vị trí trong bảng quy tắc cũng đổi thứ tự thành DAP trước, DPU sau vì nghĩa vụ DPU lớn hơn DAP).

- Chi phí và mức độ rủi ro cuối chặng:
  + Do phải gánh thêm công đoạn dỡ hàng (dễ xảy ra rơi vỡ, hư hỏng hàng nặng/máy móc khi cẩu dỡ), nghĩa vụ và chi phí của người bán trong DAT/DPU tại cùng một địa điểm đến luôn cao hơn DAP.`,
    evaluationCriteria: {
      legalBasis: 'Incoterms® 2010 (DAT vs DAP) và cập nhật sang DPU vs DAP trong Incoterms® 2020.',
      reasoning: 'Chỉ ra chính xác điểm giống nhau (nhóm D, không thông quan NK) và 2 điểm khác biệt cốt lõi (dỡ hàng vs sẵn sàng để dỡ; bến vs mọi địa điểm trong 2010, và giải thích sự đổi tên DPU + đảo thứ tự DAP/DPU trong 2020).',
      conclusion: 'Khẳng định: nếu người mua có sẵn thiết bị dỡ hàng tại kho thì chọn DAP; nếu muốn người bán chịu trách nhiệm dỡ hàng an toàn xuống bãi/công trường thì chọn DAT/DPU.',
    },
    difficulty: 'medium',
    sourceDataset: 'gdtmqt_review_txt',
    tags: ['Tổng hợp ôn tập', 'Phần 2: Incoterms — Câu 24'],
  },
];
