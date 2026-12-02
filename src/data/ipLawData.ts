import { ChapterMeta, Question, DurationEntry, DisputeCase, Flashcard } from '../types';
import { BODE_TN_31_TO_65 } from './googleDocsExamPart1';
import { BODE_TN_66_TO_100, BODE_TH_03_TO_05 } from './googleDocsExamPart2';
import { QUESTION_BANK_B } from './questionBankB';

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'ch1',
    title: 'Chương 1: Quy định chung và Đối tượng bảo hộ SHTT',
    shortName: 'Chương 1: Tổng quan SHTT',
    description: 'Khái niệm tài sản trí tuệ, cơ chế bảo hộ, tính công - tính độc quyền, căn cứ phát sinh và các biện pháp chế tài.',
    subtopics: ['Khái niệm TSTT & Quyền SHTT', 'Đặc điểm & Tính chất SHTT', 'Căn cứ phát sinh quyền', 'Biện pháp bảo vệ quyền (Hành chính, Dân sự, Hình sự)'],
    articleRange: 'Điều 1 - Điều 12 Luật SHTT, BLDS 2015, BLHS 2015'
  },
  {
    id: 'ch2',
    title: 'Chương 2: Quyền tác giả và Quyền liên quan',
    shortName: 'Chương 2: Quyền tác giả & Liên quan',
    description: 'Tác phẩm được bảo hộ, tác phẩm phái sinh, đối tượng loại trừ, quyền nhân thân & quyền tài sản, giới hạn và ngoại lệ.',
    subtopics: ['Khái niệm & Tính nguyên gốc', 'Các loại hình tác phẩm & Tác phẩm phái sinh', 'Đối tượng không thuộc phạm vi bảo hộ', 'Quyền nhân thân & Quyền tài sản', 'Thời hạn bảo hộ & Giới hạn quyền (Điều 25, 26)', 'Quyền liên quan (Điều 29 - 35)'],
    articleRange: 'Điều 13 - Điều 57 Luật SHTT, Công ước Berne 1886, Công ước Rome 1961, NĐ 17/2023'
  },
  {
    id: 'ch3',
    title: 'Chương 3: Quyền sở hữu công nghiệp',
    shortName: 'Chương 3: Sở hữu công nghiệp',
    description: 'Sáng chế, Kiểu dáng CN, Mạch tích hợp bán dẫn, Nhãn hiệu, Chỉ dẫn địa lý, Tên thương mại, Bí mật kinh doanh và Chống cạnh tranh không lành mạnh.',
    subtopics: ['Nguyên tắc First to file & Ngày ưu tiên', 'Sáng chế & Giải pháp hữu ích', 'Kiểu dáng công nghiệp', 'Thiết kế bố trí mạch tích hợp bán dẫn', 'Nhãn hiệu (Tập thể, Chứng nhận, Liên kết, Nổi tiếng)', 'Chỉ dẫn địa lý', 'Tên thương mại & Bí mật kinh doanh', 'Hành vi xâm phạm quyền SHCN'],
    articleRange: 'Điều 58 - Điều 156 Luật SHTT, Công ước Paris 1883, PCT, La-hay, Madrid, Lisbon'
  },
  {
    id: 'ch4',
    title: 'Chương 4: Quyền đối với giống cây trồng',
    shortName: 'Chương 4: Giống cây trồng',
    description: 'Khái niệm, điều kiện bảo hộ (mới, khác biệt, đồng nhất, ổn định, tên gọi), thủ tục cấp văn bằng, thời hạn và ngoại lệ.',
    subtopics: ['Khái niệm & Chủ thể bảo hộ', 'Tiêu chuẩn bảo hộ (DUS & Tính mới thương mại)', 'Trình tự thẩm định & Cấp bằng bảo hộ', 'Thời hạn bảo hộ & Quyền tác giả giống cây', 'Giới hạn quyền & Ngoại lệ nông dân (Điều 190)'],
    articleRange: 'Điều 157 - Điều 197 Luật SHTT, Công ước UPOV 1991'
  },
  {
    id: 'ch5',
    title: 'Chương 5: Bảo vệ quyền và Xử lý hành vi xâm phạm',
    shortName: 'Chương 5: Bảo vệ quyền & Chế tài',
    description: 'Xác định hành vi vi phạm, chứng cứ thực tế, chế tài hành chính, bồi thường dân sự và trách nhiệm hình sự.',
    subtopics: ['Biện pháp tự bảo vệ', 'Biện pháp hành chính (Nghị định 99/2013, NĐ 126/2021)', 'Biện pháp dân sự & Tổn thất thực tế (Điều 204, 205)', 'Biện pháp hình sự (Điều 192 - 226 BLHS 2015)'],
    articleRange: 'Điều 198 - Điều 219 Luật SHTT, NĐ 99/2013, NĐ 126/2021, BLHS 2015'
  }
];

export const QUESTIONS: Question[] = [
  // =========================================================================
  // --- CHƯƠNG 1: QUY ĐỊNH CHUNG VÀ ĐỐI TƯỢNG BẢO HỘ SHTT ---
  // =========================================================================
  {
    id: 'q-ch1-01',
    chapterId: 'ch1',
    chapterTitle: 'Chương 1: Quy định chung và Đối tượng bảo hộ SHTT',
    topic: 'Khái niệm TSTT & Quyền SHTT',
    type: 'cloze',
    lawReference: 'Điều 4 Khoản 1 Luật SHTT & Slide bài giảng FTU',
    title: 'Định nghĩa Quyền sở hữu trí tuệ',
    content: '...',
    clozeTemplate: 'Quyền sở hữu trí tuệ là quyền của tổ chức, cá nhân đối với {{1}}, bao gồm quyền tác giả và quyền liên quan đến quyền tác giả, quyền sở hữu công nghiệp và quyền đối với {{2}}.',
    clozeBlanks: [
      { id: 1, answer: 'tài sản trí tuệ', acceptableAnswers: ['tài sản trí tuệ', 'tai san tri tue'] },
      { id: 2, answer: 'giống cây trồng', acceptableAnswers: ['giống cây trồng', 'giong cay trong'] }
    ],
    legalGround: 'Khoản 1 Điều 4 Luật Sở hữu trí tuệ 2005 (sửa đổi, bổ sung 2022).',
    explanation: 'Quyền sở hữu trí tuệ gồm ba nhóm trụ cột: (1) Quyền tác giả và quyền liên quan; (2) Quyền sở hữu công nghiệp; (3) Quyền đối với giống cây trồng.'
  },
  {
    id: 'q-ch1-02',
    chapterId: 'ch1',
    chapterTitle: 'Chương 1: Quy định chung và Đối tượng bảo hộ SHTT',
    topic: 'Căn cứ phát sinh quyền',
    type: 'multiple_choice',
    lawReference: 'Điều 6 Luật SHTT',
    title: 'Căn cứ phát sinh Quyền tác giả so với Quyền sở hữu công nghiệp',
    content: 'Điểm khác biệt cơ bản về căn cứ phát sinh giữa Quyền tác giả và phần lớn Quyền sở hữu công nghiệp (Sáng chế, Kiểu dáng, Nhãn hiệu thông thường) là gì?',
    options: [
      'Quyền tác giả phát sinh khi được Cục Bản quyền tác giả cấp Giấy chứng nhận đăng ký, còn Quyền SHCN phát sinh tự động ngay khi người nộp đơn nộp hồ sơ hợp lệ tại Cục SHTT.',
      'Quyền tác giả tự động phát sinh kể từ khi tác phẩm được sáng tạo và thể hiện dưới hình thức vật chất nhất định; còn Quyền SHCN phần lớn phát sinh dựa trên Quyết định cấp văn bằng bảo hộ của cơ quan có thẩm quyền.',
      'Cả hai nhóm quyền đều bắt buộc phải đăng ký xác lập tại Cục Sở hữu trí tuệ hoặc Cục Bản quyền tác giả mới được pháp luật công nhận, bảo hộ và xử lý vi phạm trên thực tế.',
      'Quyền tác giả phát sinh theo các quy định của Thỏa ước Madrid, còn Quyền SHCN phát sinh độc quyền theo các chuẩn mực bảo hộ tác phẩm của Công ước Berne quốc tế.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điều 6 Khoản 1 & Khoản 3 Luật SHTT.',
    explanation: 'Quyền tác giả phát sinh tự động theo cơ chế hành vi pháp lý sáng tạo (không phụ thuộc vào việc đăng ký). Ngược lại, quyền SHCN đối với sáng chế, kiểu dáng, nhãn hiệu... phát sinh dựa trên quyết định cấp văn bằng của Cục SHTT (trừ tên thương mại, bí mật kinh doanh, nhãn hiệu nổi tiếng).'
  },
  {
    id: 'q-ch1-03',
    chapterId: 'ch1',
    chapterTitle: 'Chương 1: Quy định chung và Đối tượng bảo hộ SHTT',
    topic: 'Tính chất quyền SHTT',
    type: 'true_false',
    lawReference: 'Nguyên tắc bảo hộ SHTT & Slide bài giảng',
    title: 'Nhận định về Tính độc quyền tuyệt đối của tài sản trí tuệ',
    content: 'Nhận định: "Tài sản trí tuệ thuộc quyền sở hữu tuyệt đối và vĩnh viễn của chủ sở hữu, Nhà nước không có quyền can thiệp hay trưng dụng dưới bất kỳ hoàn cảnh nào."',
    correctBool: false,
    legalGround: 'Tính công của quyền SHTT, Điều 133, 145 Luật SHTT & Quy định trưng dụng trong trường hợp khẩn cấp.',
    explanation: 'Sai. Quyền SHTT mang tính tương đối và tính công. Nhà nước bảo hộ có thời hạn xác định, có giới hạn không gian lãnh thổ. Trong các tình huống khẩn cấp vì lợi ích công cộng (ví dụ dịch bệnh cần sản xuất vắc-xin, an ninh quốc phòng), Nhà nước có thể áp dụng cơ chế li-xăng bắt buộc hoặc trưng dụng quyền khai thác.'
  },
  {
    id: 'q-ch1-04',
    chapterId: 'ch1',
    chapterTitle: 'Chương 1: Quy định chung và Đối tượng bảo hộ SHTT',
    topic: 'Biện pháp bảo vệ quyền',
    type: 'multiple_choice',
    lawReference: 'Nghị định 99/2013/NĐ-CP & NĐ 126/2021/NĐ-CP',
    title: 'Mức phạt tiền tối đa trong xử phạt vi phạm hành chính lĩnh vực SHCN',
    content: 'Theo quy định hiện hành về xử phạt vi phạm hành chính trong lĩnh vực sở hữu công nghiệp, mức phạt tiền tối đa đối với cá nhân và tổ chức lần lượt là:',
    options: [
      'Cá nhân tối đa 100 triệu đồng; tổ chức tối đa 200 triệu đồng',
      'Cá nhân tối đa 250 triệu đồng; tổ chức tối đa 500 triệu đồng',
      'Cá nhân tối đa 500 triệu đồng; tổ chức tối đa 1 tỷ đồng',
      'Không giới hạn mức phạt mà phạt theo 5 lần doanh thu bất chính'
    ],
    correctOptionIndex: 1,
    legalGround: 'Khoản 1 Điều 2 Nghị định 99/2013/NĐ-CP và Nghị định 126/2021/NĐ-CP.',
    explanation: 'Mức phạt tiền tối đa trong xử phạt vi phạm hành chính lĩnh vực sở hữu công nghiệp đối với cá nhân là dưới 250 triệu đồng, đối với tổ chức là dưới 500 triệu đồng.'
  },
  {
    id: 'q-ch1-05',
    chapterId: 'ch1',
    chapterTitle: 'Chương 1: Quy định chung và Đối tượng bảo hộ SHTT',
    topic: 'Khái niệm TSTT & Quyền tài sản',
    type: 'multiple_choice',
    lawReference: 'Điều 105 Bộ luật Dân sự 2015 & Slide bài giảng B1',
    title: 'Bản chất tài sản của Tài sản trí tuệ',
    content: 'Theo Điều 105 Bộ luật Dân sự 2015, tài sản bao gồm: vật, tiền, giấy tờ có giá và quyền tài sản. Vì sao Tài sản trí tuệ (TSTT) lại được xếp vào nhóm "quyền tài sản"?',
    options: [
      'Vì TSTT chỉ tồn tại ở dạng giấy chứng nhận do cơ quan nhà nước có thẩm quyền in ấn và cấp cho các chủ thể đứng tên trên văn bằng bảo hộ.',
      'Vì TSTT là kết quả của quá trình lao động trí óc, có thể chuyển giao, nhượng quyền và giao dịch thương mại (ví dụ bán quy trình công nghệ, nhượng quyền thương hiệu như McDonald’s, KFC).',
      'Vì TSTT có thể cầm nắm trực tiếp và lưu giữ vật lý trong kho giống như các loại tài sản hữu hình thông thường như máy móc, thiết bị, nhà xưởng.',
      'Vì TSTT là tài sản công thuộc quyền sở hữu toàn dân nên Nhà nước nghiêm cấm việc định giá bằng tiền, thế chấp ngân hàng hoặc chuyển nhượng thương mại.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điều 105 BLDS 2015 và bài giảng Slide B1.',
    explanation: 'TSTT là tài sản vô hình (phi vật thể) sinh ra từ trí tuệ con người, mang bản chất là quyền tài sản vì chủ sở hữu có quyền chiếm hữu (nắm giữ công thức/sáng chế), sử dụng (khai thác, nhượng quyền franchise, license) và định đoạt (chuyển nhượng, thừa kế) mang lại giá trị kinh tế.'
  },
  {
    id: 'q-ch1-06',
    chapterId: 'ch1',
    chapterTitle: 'Chương 1: Quy định chung và Đối tượng bảo hộ SHTT',
    topic: 'Đặc điểm TSTT',
    type: 'multiple_choice',
    lawReference: 'Slide bài giảng B1 & Lịch sử khoa học',
    title: 'Tình huống Đèn măng-xông hầm mỏ của Humphry Davy (1778 - 1892)',
    content: 'Nhà khoa học Humphry Davy sáng chế ra "đèn an toàn trong hầm mỏ" (đèn măng-xông) với mục đích nhân đạo cho mọi thợ mỏ sử dụng tự do. Tuy nhiên, nhiều xưởng cơ khí đã sao chép và sản xuất hàng kém chất lượng gây nguy hiểm. Tình huống này trong bài giảng minh họa cho đặc điểm nào của TSTT?',
    options: [
      'TSTT có tính tăng trưởng giá trị liên tục qua các năm mà không bao giờ bị khấu hao hay giảm sút giá trị sử dụng trong kinh doanh.',
      'TSTT dễ bị người khác sao chép, cần cơ chế bảo hộ pháp lý để đảm bảo chất lượng và ngăn ngừa sản phẩm giả mạo.',
      'TSTT là tài sản hữu hình có thể dễ dàng bị chiếm đoạt bằng vũ lực hoặc các hành vi chiếm giữ trái phép tài sản vật chất thông thường.',
      'TSTT tự động được pháp luật bảo hộ vĩnh viễn trên phạm vi toàn cầu mà không cần thực hiện bất kỳ thủ tục đăng ký hoặc gia hạn nào.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Slide bài giảng B1 - Mục 2.4 Dễ bị người khác sao chép.',
    explanation: 'Vì TSTT là tri thức thể hiện dưới dạng thông tin nên rất dễ bị sao chép. Việc bảo hộ không chỉ bảo vệ quyền lợi kinh tế của tác giả mà còn đảm bảo chất lượng sản phẩm chuẩn xác khi đưa ra thị trường.'
  },
  {
    id: 'q-ch1-07',
    chapterId: 'ch1',
    chapterTitle: 'Chương 1: Quy định chung và Đối tượng bảo hộ SHTT',
    topic: 'Đặc điểm TSTT',
    type: 'multiple_choice',
    lawReference: 'Slide bài giảng B1 & Thương vụ P/S Unilever',
    title: 'Định giá Tài sản trí tuệ trong thương vụ liên doanh P/S (1995)',
    content: 'Năm 1995, tập đoàn Unilever liên doanh và định giá nhãn hiệu kem đánh răng P/S của Việt Nam là 5 triệu USD. Sự kiện này thể hiện rõ nét đặc điểm nào sau đây của tài sản trí tuệ?',
    options: [
      'TSTT là tài sản vô hình thuần túy nên không thể xác định giá trị bằng tiền hay đưa vào làm điều khoản thanh toán trong hợp đồng kinh tế.',
      'TSTT có thể định giá được bằng tiền và là đối tượng có giá trị lớn trong các giao dịch thương mại, chuyển nhượng vốn.',
      'TSTT bắt buộc phải quy đổi tương đương ra vàng hoặc ngoại tệ mạnh theo các bảng tỷ giá niêm yết của Ngân hàng Nhà nước Việt Nam.',
      'TSTT chỉ có giá trị tinh thần nhằm tôn vinh tác giả, hoàn toàn không được phép khai thác để mang lại doanh thu và lợi nhuận kinh tế.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Slide bài giảng B1 - Mục 2.5 Có thể định giá được bằng tiền và trao đổi mua bán.',
    explanation: 'TSTT có thể định giá được bằng tiền dựa trên uy tín thương mại, thị phần, khả năng sinh lời tương lai và có thể được đem góp vốn, chuyển nhượng hoặc mua bán như một tài sản tài chính.'
  },
  {
    id: 'q-ch1-08',
    chapterId: 'ch1',
    chapterTitle: 'Chương 1: Quy định chung và Đối tượng bảo hộ SHTT',
    topic: 'Căn cứ phát sinh & Loại giấy phép',
    type: 'multiple_choice',
    lawReference: 'Slide bài giảng B1 & Điều 4, Điều 72, Điều 76 Luật SHTT',
    title: 'Tình huống Pháp lý: Tên "Đồng Khánh" trong kinh doanh bánh ngọt',
    content: 'Công ty A được Cục SHCN cấp Giấy chứng nhận đăng ký nhãn hiệu "Đồng Khánh" cho sản phẩm bánh ngọt. Trong khi đó, Sở KH-ĐT TP.HCM cấp Giấy chứng nhận ĐKKD cho Công ty TNHH sản xuất bánh kẹo Đồng Khánh. Hai loại giấy phép này có chức năng giống nhau không?',
    options: [
      'Giống nhau: Đều là văn bằng bảo hộ độc quyền quyền sở hữu trí tuệ đối với từ ngữ "Đồng Khánh" do các cơ quan có thẩm quyền của Nhà nước cấp.',
      'Không giống nhau: Giấy chứng nhận đăng ký nhãn hiệu bảo hộ dấu hiệu phân biệt gắn lên sản phẩm bánh ngọt (nhãn hiệu); còn Giấy ĐKKD xác nhận tư cách pháp nhân hoạt động của doanh nghiệp (liên quan đến tên thương mại).',
      'Giống nhau: Doanh nghiệp nào được cấp giấy phép trước theo thời gian thì doanh nghiệp kia bắt buộc bị thu hồi giấy phép và đình chỉ hoạt động ngay lập tức.',
      'Không giống nhau: Giấy ĐKKD do Sở Kế hoạch và Đầu tư cấp có giá trị pháp lý tối cao bao trùm và vô hiệu hóa văn bằng nhãn hiệu của Cục SHTT.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Slide bài giảng B1 (trang 7-8) và Điều 4 Khoản 16, 21 Luật SHTT.',
    explanation: 'Hai giấy phép có đối tượng và chức năng khác nhau: Cấp cho sản phẩm (Cục SHTT cấp văn bằng nhãn hiệu cho phép độc quyền in lên bao bì); cấp cho doanh nghiệp (Sở KH-ĐT cấp ĐKKD cho phép doanh nghiệp hoạt động hợp pháp dưới tên thương mại).'
  },
  {
    id: 'q-ch1-09',
    chapterId: 'ch1',
    chapterTitle: 'Chương 1: Quy định chung và Đối tượng bảo hộ SHTT',
    topic: 'Biện pháp bảo vệ quyền',
    type: 'multiple_choice',
    lawReference: 'Slide B1 & Slide B11 - Vụ việc Marvel vs ICP',
    title: 'Vụ tranh chấp nhãn hiệu X-MEN: Marvel Characters Inc. vs Công ty ICP Việt Nam',
    content: 'Công ty Marvel (Mỹ) sở hữu nhãn hiệu chữ "X-MEN" cho phim hoạt hình, truyện tranh và đồ chơi. Công ty Hàng gia dụng Quốc tế (ICP - Việt Nam) được Cục SHTT cấp bằng cho nhãn hiệu "X-MEN, hình" cho hóa mỹ phẩm gia dụng (dầu gội nam). Marvel khiếu nại nhưng không thể xử lý vi phạm đối với ICP vì lý do cốt lõi nào?',
    options: [
      'Vì công ty có nguồn gốc nước ngoài không có quyền khiếu nại hay khởi kiện về quyền sở hữu công nghiệp đối với doanh nghiệp nội địa tại Việt Nam.',
      'Vì chữ X-MEN được ICP thiết kế trình bày khác biệt và hai công ty kinh doanh ở hai nhóm hàng hóa/dịch vụ hoàn toàn khác nhau về chức năng, công dụng, kênh phân phối.',
      'Vì các sản phẩm mỹ phẩm gia dụng và dầu gội đầu nam không thuộc đối tượng bảo hộ quyền sở hữu công nghiệp theo danh mục phân loại của Luật SHTT.',
      'Vì Công ước Berne chỉ bảo hộ các tác phẩm nghệ thuật, hoàn toàn không có hiệu lực ràng buộc đối với các tranh chấp về nhãn hiệu hàng hóa thương mại.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Slide bài giảng B1 (trang 11-12) & Điều 72, Điều 74 Luật SHTT.',
    explanation: 'Nhãn hiệu được bảo hộ theo nguyên tắc tương ứng với nhóm sản phẩm/dịch vụ đăng ký theo Bảng phân loại Ni-xơ. Do mỹ phẩm (Nhóm 03) và phim ảnh, đồ chơi (Nhóm 09, 28) khác biệt hoàn toàn về công dụng và kênh tiêu thụ, đồng thời thiết kế cách điệu khác nhau nên không gây nhầm lẫn cho người tiêu dùng.'
  },
  {
    id: 'q-ch1-10',
    chapterId: 'ch1',
    chapterTitle: 'Chương 1: Quy định chung và Đối tượng bảo hộ SHTT',
    topic: 'Biện pháp bảo vệ quyền',
    type: 'multiple_choice',
    lawReference: 'Nghị định 99/2013/NĐ-CP & Slide bài giảng B1',
    title: 'Cơ quan có thẩm quyền xử phạt vi phạm hành chính trong lĩnh vực SHCN',
    content: 'Theo quy định pháp luật và bài giảng SHTT, cơ quan nào sau đây KHÔNG có thẩm quyền trực tiếp xử phạt vi phạm hành chính trong lĩnh vực sở hữu công nghiệp?',
    options: [
      'Thanh tra Bộ Khoa học và Công nghệ; Thanh tra Thông tin và Truyền thông',
      'Lực lượng Quản lý thị trường; Cơ quan Hải quan; Cảnh sát kinh tế',
      'Hội đồng Trọng tài Quốc tế Việt Nam (VIAC)',
      'Chủ tịch Ủy ban nhân dân các cấp theo thẩm quyền'
    ],
    correctOptionIndex: 2,
    legalGround: 'Khoản 1 Điều 15 Nghị định 99/2013/NĐ-CP & Slide B1.',
    explanation: 'VIAC là tổ chức giải quyết tranh chấp thương mại bằng trọng tài theo thỏa thuận của các bên, KHÔNG phải cơ quan quản lý nhà nước có thẩm quyền ban hành quyết định xử phạt vi phạm hành chính.'
  },

  // =========================================================================
  // --- CHƯƠNG 2: QUYỀN TÁC GIẢ VÀ QUYỀN LIÊN QUAN ---
  // =========================================================================
  {
    id: 'q-ch2-01',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Khái niệm & Tính nguyên gốc',
    type: 'cloze',
    lawReference: 'Điều 6 Khoản 1 Luật SHTT & Slide Chương 2',
    title: 'Bảo hộ hình thức biểu hiện trong Quyền tác giả',
    content: '...',
    clozeTemplate: 'Quyền tác giả chỉ bảo hộ {{1}} của các ý tưởng, không bảo hộ {{2}} hay nội dung tác phẩm.',
    clozeBlanks: [
      { id: 1, answer: 'hình thức biểu hiện', acceptableAnswers: ['hình thức biểu hiện', 'hinh thuc bieu hien', 'hình thức thể hiện'] },
      { id: 2, answer: 'ý tưởng', acceptableAnswers: ['ý tưởng', 'y tuong'] }
    ],
    legalGround: 'Khoản 1 Điều 6 Luật SHTT & Slide bài giảng FTU.',
    explanation: 'Quyền tác giả chỉ bảo hộ hình thức biểu hiện của ý tưởng (văn bản, nét vẽ, âm điệu, mã nguồn...), pháp luật không bảo hộ bản thân ý tưởng hay phương pháp, nguyên lý.'
  },
  {
    id: 'q-ch2-02',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Đối tượng không thuộc phạm vi bảo hộ',
    type: 'multiple_choice',
    lawReference: 'Điều 15 Luật SHTT',
    title: 'Đối tượng KHÔNG thuộc phạm vi bảo hộ quyền tác giả',
    content: 'Theo Điều 15 Luật Sở hữu trí tuệ, đối tượng nào sau đây KHÔNG thuộc phạm vi bảo hộ quyền tác giả?',
    options: [
      'Chương trình máy tính và sưu tập dữ liệu',
      'Văn bản quy phạm pháp luật, văn bản hành chính và bản dịch chính thức của văn bản đó',
      'Bài giảng, bài phát biểu của giảng viên đại học được ghi âm lại',
      'Tác phẩm mỹ thuật ứng dụng trên bao bì gốm sứ'
    ],
    correctOptionIndex: 1,
    legalGround: 'Khoản 2 Điều 15 Luật SHTT.',
    explanation: 'Điều 15 quy định 3 đối tượng không thuộc phạm vi bảo hộ: (1) Tin tức thời sự thuần túy đưa tin; (2) Văn bản QPPL, văn bản hành chính, văn bản tư pháp và bản dịch chính thức; (3) Quy trình, hệ thống, phương pháp hoạt động, khái niệm, nguyên lý, số liệu.'
  },
  {
    id: 'q-ch2-03',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Quyền nhân thân & Thời hạn bảo hộ',
    type: 'true_false',
    lawReference: 'Điều 19 & Điều 27 Luật SHTT',
    title: 'Thời hạn bảo hộ các quyền nhân thân của tác giả',
    content: 'Nhận định: "Tất cả các quyền nhân thân của tác giả quy định tại Điều 19 Luật SHTT đều được bảo hộ vô thời hạn."',
    correctBool: false,
    legalGround: 'Điều 19, Điều 27 Khoản 1 & Khoản 2 Luật SHTT.',
    explanation: 'Sai. Các quyền nhân thân không gắn với tài sản (đặt tên tác phẩm, đứng tên thật/bút danh, bảo vệ sự toàn vẹn của tác phẩm) được bảo hộ vô thời hạn. Riêng quyền nhân thân gắn với tài sản là "Quyền công bố tác phẩm hoặc cho phép người khác công bố tác phẩm" có thời hạn bảo hộ theo thời hạn quyền tài sản (suốt đời tác giả cộng 50 năm sau khi tác giả qua đời).'
  },
  {
    id: 'q-ch2-04',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Giới hạn quyền tác giả (Điều 25)',
    type: 'multiple_choice',
    lawReference: 'Điều 25 Luật SHTT (sửa đổi 2022)',
    title: 'Trường hợp sử dụng tác phẩm không phải xin phép và không phải trả tiền',
    content: 'Trường hợp nào sau đây được phép sử dụng tác phẩm đã công bố mà KHÔNG phải xin phép và KHÔNG phải trả tiền bản quyền?',
    options: [
      'Tự do sao chép không giới hạn số lượng bản in để bán thương mại cho học sinh sinh viên tại các trường đại học với giá rẻ.',
      'Tự sao chép một bản nhằm mục đích nghiên cứu khoa học, học tập của cá nhân và không nhằm mục đích thương mại.',
      'Tự do sao chép toàn bộ một tác phẩm kiến trúc hoặc phần mềm máy tính có bản quyền để cài đặt trên máy tính cá nhân.',
      'Biểu diễn tác phẩm âm nhạc có bán vé thu tiền nhưng trích nộp một phần lợi nhuận đóng góp vào các quỹ khuyến học của địa phương.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điểm a Khoản 1 Điều 25 Luật SHTT.',
    explanation: 'Điều 25 cho phép tự sao chép 1 bản phục vụ nghiên cứu, học tập cá nhân phi thương mại. Kinh doanh quán cafe, khách sạn phát nhạc thuộc trường hợp thương mại theo Điều 26 (không phải xin phép nhưng bắt buộc phải trả tiền thù lao bản quyền).'
  },
  {
    id: 'q-ch2-05',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Tác phẩm phái sinh & Tranh chấp thực tế',
    type: 'essay',
    lawReference: 'Điều 14, 20, 27 Luật SHTT & Tình huống slide bài hát Y từ X',
    title: 'Phân tích bản quyền tác phẩm phái sinh khi tác phẩm gốc hết thời hạn bảo hộ',
    content: 'Tình huống trong bài giảng:\nBản nhạc gốc X của một cố nhạc sĩ đã hết thời hạn bảo hộ quyền tài sản (qua đời hơn 50 năm). Nhạc sĩ Y dựa trên giai điệu bản nhạc X để cải biên và phối khí thành một bản hòa tấu mới Y. Một công ty quảng cáo muốn sử dụng bản hòa tấu Y vào clip truyền thông.\n\nHỏi:\n1. Việc sử dụng bản nhạc X hoặc bản nhạc Y có phải trả tiền tác quyền hay không?\n2. Gia đình của cố nhạc sĩ tác phẩm X còn quyền gì đối với tác phẩm X không? Phân tích rõ căn cứ pháp lý theo Luật SHTT.',
    legalGround: 'Điều 14 Khoản 2 (Tác phẩm phái sinh), Điều 19 (Quyền nhân thân không chuyển giao), Điều 20, Điều 27 Luật SHTT.',
    explanation: '1. Bản nhạc X đã hết thời hạn bảo hộ quyền tài sản (50 năm sau khi tác giả chết), thuộc về công chúng. Tuy nhiên quyền nhân thân (đứng tên, giữ nguyên vẹn) được bảo hộ vô thời hạn.\n2. Tác phẩm Y là tác phẩm phái sinh hợp pháp, là sản phẩm trí tuệ mới của Y có tính nguyên gốc về phần phối khí, chuyển soạn. Do đó, công ty quảng cáo sử dụng bản Y phải xin phép và trả tiền cho nhạc sĩ Y.\n3. Gia đình cố nhạc sĩ X không có quyền đòi tiền tác quyền đối với bản nhạc X vì quyền tài sản đã chấm dứt, nhưng có quyền yêu cầu ghi rõ tên tác giả bản gốc X và không được xuyên tạc làm phương hại uy tín của tác giả bản gốc.',
    modelAnswer: 'Theo quy định của Luật SHTT Việt Nam:\n1. Đối với bản nhạc X: Sau 50 năm kể từ ngày tác giả qua đời, quyền tài sản chấm dứt, tác phẩm bước vào phạm vi công cộng. Người khác có quyền sử dụng mà không cần trả tiền bản quyền tài sản cho X.\n2. Quyền nhân thân của tác giả bản nhạc X (ghi nhận tên tuổi, bảo vệ tính toàn vẹn) được bảo hộ vô thời hạn. Nhạc sĩ Y khi sáng tác bản phái sinh phải ghi rõ tên tác giả và xuất xứ của bản nhạc gốc X.\n3. Đối với bản hòa tấu Y: Là tác phẩm phái sinh đáp ứng tính sáng tạo nguyên gốc, phát sinh quyền tác giả độc lập dành cho Y. Do đó công ty quảng cáo muốn sử dụng bản Y phải được sự cho phép và trả tiền bản quyền cho nhạc sĩ Y.',
    evaluationCriteria: {
      legalBasis: 'Viện dẫn chính xác Điều 14 K2, Điều 19, Điều 20 và Điều 27 Luật SHTT.',
      reasoning: 'Phân định rạch ròi giữa thời hạn quyền tài sản đã hết của bản gốc X và quyền tác giả mới phát sinh độc lập đối với tác phẩm phái sinh Y.',
      conclusion: 'Khẳng định phải trả tiền cho Y; gia đình X không được đòi tiền tài sản nhưng được bảo vệ quyền nhân thân vô thời hạn.'
    }
  },
  {
    id: 'q-ch2-06',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Khái niệm & Quyền sở hữu',
    type: 'multiple_choice',
    lawReference: 'Slide bài giảng B2 (trang 17)',
    title: 'Phân biệt sở hữu cuốn truyện vật lý và sở hữu tác phẩm văn học',
    content: 'Bạn bỏ tiền mua một cuốn truyện tranh "A" do nhà văn B sáng tác tại nhà sách. Phát biểu nào sau đây phân định ĐÚNG quyền sở hữu giữa bạn và nhà văn B?',
    options: [
      'Cả hai người cùng là đồng sở hữu quyền tác giả đối với toàn bộ nội dung văn học và hình vẽ nghệ thuật bên trong cuốn truyện.',
      'Bạn sở hữu cuốn truyện vật lý (tài sản hữu hình) và có quyền chiếm hữu, sử dụng, định đoạt cuốn sách giấy; còn tác giả sở hữu tác phẩm vô hình bên trong sách.',
      'Bạn có toàn quyền sao chép, in ấn hàng loạt và xuất bản lại cuốn truyện đó để kinh doanh thương mại vì đã thanh toán đủ tiền mua sách.',
      'Tác giả đã mất toàn bộ các quyền nhân thân và quyền tài sản đối với tác phẩm ngay sau khi nhận tiền nhuận bút từ công ty phát hành sách.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Slide bài giảng B2 trang 17 & Điều 105 BLDS 2015, Điều 18, 20 Luật SHTT.',
    explanation: 'Người mua chỉ sở hữu vật mang tin (cuốn sách vật lý cụ thể). Quyền tác giả vô hình đối với tác phẩm (quyền nhân thân và quyền tài sản sao chép, khai thác) vẫn hoàn toàn thuộc về tác giả/chủ sở hữu tác phẩm.'
  },
  {
    id: 'q-ch2-07',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Nguyên tắc bảo hộ hình thức',
    type: 'multiple_choice',
    lawReference: 'Slide bài giảng B2 (trang 18) - Case "Sống như anh"',
    title: 'Bảo hộ hình thức biểu hiện: Tác phẩm "Sống như anh"',
    content: 'Chị Phan Thị Quyên kể lại bằng lời nói về cuộc đời người anh hùng Nguyễn Văn Trỗi cho nhà văn Trần Đình Vân. Trần Đình Vân dùng văn phong, cách sắp xếp câu từ của mình để viết thành cuốn sách "Sống như anh". Pháp luật quyền tác giả bảo hộ cho ai?',
    options: [
      'Bảo hộ câu chuyện kể bằng lời của chị Quyên vì chị là nguồn cung cấp toàn bộ nội dung.',
      'Bảo hộ tác phẩm viết "Sống như anh" cho nhà văn Trần Đình Vân vì quyền tác giả chỉ bảo hộ hình thức thể hiện thành văn bản, câu từ cụ thể.',
      'Cả chị Quyên và nhà văn Trần Đình Vân bắt buộc là đồng tác giả.',
      'Tác phẩm thuộc sở hữu của Nhà nước ngay từ đầu.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Slide B2 trang 18 & Khoản 1 Điều 6, Điều 13 Luật SHTT.',
    explanation: 'Quyền tác giả chỉ bảo hộ hình thức biểu hiện hữu hình, không bảo hộ ý tưởng hay câu chuyện truyền miệng. Trần Đình Vân là người trực tiếp định hình câu từ, cấu trúc chương mục tác phẩm thành văn bản nên ông là tác giả cuốn sách.'
  },
  {
    id: 'q-ch2-08',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Đặc điểm quyền tác giả',
    type: 'true_false',
    lawReference: 'Slide bài giảng B2 (trang 18-19) - Case Học thuyết Darwin',
    title: 'Bảo hộ quyền tác giả đối với học thuyết khoa học',
    content: 'Nhận định: "Một học thuyết khoa học nếu bị chứng minh là sai lầm hoặc chưa hoàn chỉnh trong thực tiễn (ví dụ học thuyết tiến hóa của Darwin bị một số ý kiến phản bác) thì sẽ bị tước bỏ quyền tác giả."',
    correctBool: false,
    legalGround: 'Slide bài giảng B2 trang 19: Quyền tác giả không phụ thuộc vào chất lượng, giá trị hay tính đúng sai.',
    explanation: 'Sai. Việc bảo hộ quyền tác giả không phụ thuộc vào chất lượng, giá trị hay tính đúng sai của tác phẩm. Chỉ cần tác phẩm do chính tác giả trực tiếp sáng tạo và định hình dưới dạng vật chất nhất định thì được bảo hộ.'
  },
  {
    id: 'q-ch2-09',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Chủ thể quyền tác giả',
    type: 'multiple_choice',
    lawReference: 'Slide bài giảng B2 (trang 23-24) & Điều 13 Luật SHTT',
    title: 'Xác định Đồng tác giả theo Luật SHTT',
    content: 'Trong các trường hợp sau đây, trường hợp nào người hỗ trợ ĐƯỢC CÔNG NHẬN là đồng tác giả?',
    options: [
      'Trợ lý gõ máy và tra cứu tài liệu hỗ trợ GS Stephen Hawking hoàn thành cuốn sách vật lý.',
      'Người vợ chăm sóc cơm nước, phục vụ sinh hoạt hàng ngày cho nhạc sĩ trong thời gian sáng tác bài hát.',
      'Người cùng bạn trực tiếp viết lời và phối bè hòa âm cho một ca khúc mới.',
      'Thư ký tòa soạn sửa lỗi chính tả và dấu câu cho một bài báo khoa học.'
    ],
    correctOptionIndex: 2,
    legalGround: 'Khoản 1 Điều 13 Luật SHTT & Slide B2 trang 23.',
    explanation: 'Đồng tác giả là những người CÙNG TRỰC TIẾP sáng tạo ra tác phẩm bằng lao động trí tuệ. Những người chỉ hỗ trợ vật chất, kỹ thuật, đánh máy, sinh hoạt cá nhân hoặc góp ý đơn thuần không được công nhận là đồng tác giả.'
  },
  {
    id: 'q-ch2-10',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Sao chép & Tranh chấp giai điệu',
    type: 'multiple_choice',
    lawReference: 'Slide bài giảng B2 (trang 24) - Vụ "Tình thôi xót xa"',
    title: 'Vụ việc tranh chấp bài hát "Tình thôi xót xa" (1994) và "Frontiers" (1991)',
    content: 'Năm 2004, dư luận phát hiện bài hát "Tình thôi xót xa" của nhạc sĩ Bảo Chấn có giai điệu giống 90% bài "Frontiers" của nhạc sĩ Nhật Bản Kenko Matsui sáng tác năm 1991. Lập luận "ý tưởng lớn gặp nhau" của nhạc sĩ Bảo Chấn không được Hội nhạc sĩ chấp nhận vì nguyên tắc pháp lý nào?',
    options: [
      'Vì tác phẩm đã giống nhau đến 90% về hình thức thể hiện giai điệu cụ thể, chứ không phải sự trùng lặp trừu tượng về ý tưởng ca ngợi quê hương.',
      'Vì tác giả bài hát trước đã đăng ký độc quyền toàn bộ các nốt nhạc trong thang âm giai hưởng ứng phong trào ca hát truyền thống.',
      'Vì pháp luật Việt Nam nghiêm cấm sáng tác bài hát có cùng chủ đề về quê hương đất nước nếu đã có bài hát khác ra mắt trước đó.',
      'Vì Cục Bản quyền tác giả quy định mỗi chủ đề âm nhạc chỉ cấp phép tối đa cho một tác giả được quyền khai thác thương mại mỗi năm.'
    ],
    correctOptionIndex: 0,
    legalGround: 'Slide B2 trang 24 & Điều 13, 14 Luật SHTT.',
    explanation: 'Quyền tác giả bảo hộ hình thức biểu hiện giai điệu cụ thể. Khi hai bản nhạc trùng nhau đến 90% về câu nhạc, nốt nhạc và tiết tấu thì đó là hành vi sao chép vi phạm tính nguyên gốc, không thể giải thích bằng sự trùng hợp ngẫu nhiên của ý tưởng.'
  },
  {
    id: 'q-ch2-11',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Chủ thể quyền tác giả',
    type: 'true_false',
    lawReference: 'Slide bài giảng B2 (trang 27) - Vụ khỉ chụp ảnh selfie Wikipedia',
    title: 'Bản quyền tác phẩm do động vật tự chụp',
    content: 'Nhận định: "Chú khỉ Macaca nigra tự bấm nút chụp ảnh selfie trên máy ảnh của người thợ chụp hình sẽ được pháp luật công nhận là tác giả và sở hữu bản quyền bức ảnh đó."',
    correctBool: false,
    legalGround: 'Slide B2 trang 27 & Điều 13 Luật SHTT.',
    explanation: 'Sai. Chủ thể quyền tác giả bắt buộc phải là con người (thể nhân). Động vật không có tư cách pháp lý để trở thành tác giả hay chủ sở hữu quyền SHTT; bức ảnh thuộc sở hữu công chúng (public domain).'
  },
  {
    id: 'q-ch2-12',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Giới hạn quyền Điều 26',
    type: 'multiple_choice',
    lawReference: 'Điều 26 Luật SHTT & Nghị định 17/2023/NĐ-CP, Slide B4',
    title: 'Nghĩa vụ trả tiền bản quyền khi sử dụng âm nhạc trong kinh doanh',
    content: 'Theo Nghị định 17/2023/NĐ-CP và bài giảng SHTT, trường hợp khách sạn, nhà hàng, siêu thị, phòng tập gym mở nhạc phát trên TV hoặc loa để tạo không gian thu hút khách hàng thì có phải trả tiền bản quyền không?',
    options: [
      'Không cần xin phép và không phải trả thù lao vì trung tâm thương mại chỉ mở nhạc nền phục vụ khách hàng mua sắm tự do.',
      'Chỉ cần trả thù lao nếu bài hát đó được biểu diễn trực tiếp bởi chính ca sĩ đó tại sân khấu của trung tâm thương mại.',
      'Bắt buộc phải trả tiền bản quyền/thù lao cho chủ sở hữu quyền tác giả và quyền liên quan theo quy định sử dụng thương mại.',
      'Chỉ phải trả tiền cho nhà sản xuất bản ghi âm, hoàn toàn không phải trả bất kỳ khoản thù lao nào cho nhạc sĩ và người biểu diễn.'
    ],
    correctOptionIndex: 2,
    legalGround: 'Điều 26 Luật SHTT & Nghị định 17/2023/NĐ-CP, Slide B4 trang 31-36.',
    explanation: 'Việc mở nhạc trong cơ sở kinh doanh thương mại (khách sạn, siêu thị, nhà hàng, gym) thuộc trường hợp sử dụng tác phẩm không cần xin phép nhưng bắt buộc phải trả tiền bản quyền vì âm nhạc tạo tâm lý thư giãn, gia tăng doanh thu kinh doanh.'
  },
  {
    id: 'q-ch2-13',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Quyền liên quan & Tranh chấp thực tế',
    type: 'multiple_choice',
    lawReference: 'Slide B5 (trang 34-36) - Vụ Ca sĩ Mỹ Tâm kiện nhạc chuông',
    title: 'Vụ kiện bản quyền nhạc chuông chờ di động của ca sĩ Mỹ Tâm',
    content: 'Ca sĩ Mỹ Tâm khởi kiện các nhà mạng viễn thông khi phát hiện các bài hát do cô thể hiện bị sử dụng làm nhạc chuông chờ thu phí mà không trả tiền cho cô. Phía Hiệp hội RIAV lập luận các hãng đĩa đầu tư tiền sản xuất đã nhận thù lao rồi nên nhà mạng không cần trả cho ca sĩ. Tòa án đã phán quyết như thế nào?',
    options: [
      'Mỹ Tâm bị bác đơn vì hãng phim đã thanh toán trọn gói toàn bộ chi phí sản xuất và quyền sử dụng hình ảnh diễn viên trong toàn bộ bộ phim điện ảnh.',
      'Mỹ Tâm thắng kiện vì theo Điều 29 Luật SHTT, người biểu diễn có quyền tài sản độc lập đối với cuộc biểu diễn được định hình; đơn vị kinh doanh thương mại phải trả tiền cho cả chủ sở hữu bản ghi âm VÀ người biểu diễn.',
      'Đơn vị kinh doanh nhạc chuông thắng kiện vì đã được Bộ Thông tin và Truyền thông cấp phép cung cấp dịch vụ viễn thông giá trị gia tăng trên toàn quốc.',
      'Tòa án bác đơn của ca sĩ Mỹ Tâm và tuyên chuyển toàn bộ số tiền thu lợi từ dịch vụ tải nhạc chuông vào quỹ phát triển văn hóa nghệ thuật quốc gia.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Slide B5 trang 34-35 & Điều 29 Luật SHTT, Nghị định 17/2023/NĐ-CP.',
    explanation: 'Người biểu diễn được pháp luật bảo vệ quyền tài sản đối với cuộc biểu diễn trực tiếp và cuộc biểu diễn đã được định hình. Việc khai thác nhạc chuông chờ là hoạt động kinh doanh thương mại sinh lợi nên các nhà mạng phải trả tiền bản quyền cho cả người biểu diễn và chủ sở hữu bản ghi âm.'
  },

  // =========================================================================
  // --- CHƯƠNG 3: QUYỀN SỞ HỮU CÔNG NGHIỆP ---
  // =========================================================================
  {
    id: 'q-ch3-01',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Kiểu dáng công nghiệp',
    type: 'cloze',
    lawReference: 'Điều 4 Khoản 13 & Điều 93 Khoản 4 Luật SHTT',
    title: 'Khái niệm và Thời hạn bảo hộ Kiểu dáng công nghiệp',
    content: '...',
    clozeTemplate: 'Kiểu dáng công nghiệp là {{1}} của sản phẩm được thể hiện bằng hình khối, đường nét, màu sắc hoặc sự kết hợp những yếu tố này. Bằng độc quyền KDCN có hiệu lực từ ngày cấp đến hết 5 năm kể từ ngày nộp đơn, có thể gia hạn 2 lần liên tiếp, mỗi lần {{2}} năm (tối đa {{3}} năm).',
    clozeBlanks: [
      { id: 1, answer: 'hình dáng bên ngoài', acceptableAnswers: ['hình dáng bên ngoài', 'hinh dang ben ngoai'] },
      { id: 2, answer: '5', acceptableAnswers: ['5', 'năm'] },
      { id: 3, answer: '15', acceptableAnswers: ['15', 'mười lăm'] }
    ],
    legalGround: 'Khoản 13 Điều 4 và Khoản 4 Điều 93 Luật SHTT.',
    explanation: 'KDCN bảo hộ hình dáng bên ngoài của sản phẩm. Thời hạn hiệu lực là 5 năm kể từ ngày nộp đơn, được gia hạn tối đa 2 lần liên tiếp, mỗi lần 5 năm (tổng cộng 15 năm).'
  },
  {
    id: 'q-ch3-02',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Sáng chế & Giải pháp hữu ích',
    type: 'multiple_choice',
    lawReference: 'Điều 58 & Điều 93 Khoản 2, 3 Luật SHTT',
    title: 'Sự khác biệt giữa Bằng độc quyền sáng chế và Giải pháp hữu ích',
    content: 'Phát biểu nào sau đây là ĐÚNG khi so sánh giữa Bằng độc quyền sáng chế và Bằng độc quyền giải pháp hữu ích theo Luật SHTT Việt Nam?',
    options: [
      'Sáng chế được bảo hộ 20 năm và yêu cầu trình độ sáng tạo; Giải pháp hữu ích bảo hộ 10 năm và không đòi hỏi trình độ sáng tạo.',
      'Sáng chế và giải pháp hữu ích đều được bảo hộ 20 năm nhưng giải pháp hữu ích không cần tính mới.',
      'Giải pháp hữu ích được cấp cho quy trình sản xuất, còn sáng chế chỉ cấp cho sản phẩm vật thể.',
      'Giải pháp hữu ích có thể gia hạn thêm 10 năm sau khi hết hạn, còn sáng chế không được gia hạn.'
    ],
    correctOptionIndex: 0,
    legalGround: 'Điều 58 và Khoản 2, Khoản 3 Điều 93 Luật SHTT.',
    explanation: 'Sáng chế bảo hộ 20 năm từ ngày nộp đơn (đòi hỏi: tính mới, trình độ sáng tạo, khả năng áp dụng CN). Giải pháp hữu ích bảo hộ 10 năm từ ngày nộp đơn (đòi hỏi: tính mới, khả năng áp dụng CN, KHÔNG phải là hiểu biết thông thường nhưng không yêu cầu có trình độ sáng tạo như sáng chế).'
  },
  {
    id: 'q-ch3-03',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Nguyên tắc nộp đơn & Quyền ưu tiên',
    type: 'multiple_choice',
    lawReference: 'Điều 90, 91 Luật SHTT & Công ước Paris',
    title: 'Thời hạn hưởng quyền ưu tiên theo Công ước Paris',
    content: 'Theo Công ước Paris và Luật SHTT Việt Nam, thời hạn để người nộp đơn yêu cầu hưởng quyền ưu tiên kể từ ngày nộp đơn hợp lệ đầu tiên là bao lâu?',
    options: [
      '6 tháng đối với Sáng chế; 12 tháng đối với Kiểu dáng công nghiệp và Nhãn hiệu',
      '12 tháng đối với Sáng chế và Giải pháp hữu ích; 6 tháng đối với Kiểu dáng công nghiệp và Nhãn hiệu',
      'Đều là 12 tháng cho tất cả các đối tượng sở hữu công nghiệp',
      'Đều là 6 tháng cho tất cả các đối tượng sở hữu công nghiệp'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điều 91 Luật SHTT và Điều 4 Công ước Paris 1883.',
    explanation: 'Quyền ưu tiên theo Công ước Paris: 12 tháng đối với đơn đăng ký sáng chế, giải pháp hữu ích; 6 tháng đối với đơn đăng ký kiểu dáng công nghiệp và nhãn hiệu.'
  },
  {
    id: 'q-ch3-04',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Nhãn hiệu & Tiêu chí phân biệt',
    type: 'true_false',
    lawReference: 'Điều 73, 74 Luật SHTT & Slide bài giảng',
    title: 'Khả năng bảo hộ của dấu hiệu mô tả đơn thuần',
    content: 'Nhận định: "Một dấu hiệu chỉ chủng loại hoặc mang tính mô tả trực tiếp tính năng, công dụng của sản phẩm (ví dụ đặt tên nhãn hiệu là \'Nước Cam\' cho sản phẩm nước ép cam) không thể được cấp bảo hộ làm nhãn hiệu."',
    correctBool: true,
    legalGround: 'Điểm b Khoản 2 Điều 74 Luật SHTT.',
    explanation: 'Đúng. Dấu hiệu chỉ tên gọi thông thường, chủng loại, hoặc mô tả công dụng, tính chất của hàng hóa không có khả năng tự phân biệt nên bị loại trừ bảo hộ (trừ khi dấu hiệu đó đã đạt được khả năng phân biệt thông qua quá trình sử dụng rộng rãi - secondary meaning).'
  },
  {
    id: 'q-ch3-05',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Chỉ dẫn địa lý',
    type: 'cloze',
    lawReference: 'Điều 79, Điều 88, Điều 93 Khoản 7 Luật SHTT',
    title: 'Chủ sở hữu và Thời hạn bảo hộ Chỉ dẫn địa lý tại Việt Nam',
    content: '...',
    clozeTemplate: 'Chủ sở hữu chỉ dẫn địa lý của Việt Nam là {{1}}. Giấy chứng nhận đăng ký chỉ dẫn địa lý có hiệu lực {{2}} kể từ ngày cấp. Quyền sử dụng chỉ dẫn địa lý {{3}} được chuyển giao.',
    clozeBlanks: [
      { id: 1, answer: 'Nhà nước', acceptableAnswers: ['Nhà nước', 'nha nuoc', 'Nhà nước Việt Nam'] },
      { id: 2, answer: 'vô thời hạn', acceptableAnswers: ['vô thời hạn', 'vo thoi han'] },
      { id: 3, answer: 'không', acceptableAnswers: ['không', 'khong'] }
    ],
    legalGround: 'Điều 88 và Khoản 7 Điều 93 Luật SHTT.',
    explanation: 'Chủ sở hữu CDĐL tại Việt Nam là Nhà nước (giao cho UBND cấp tỉnh quản lý). Giấy chứng nhận có hiệu lực vô thời hạn kể từ ngày cấp. Quyền sử dụng CDĐL không được chuyển giao cho chủ thể khác ngoài địa phương.'
  },
  {
    id: 'q-ch3-06',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Tình huống tranh chấp nhãn hiệu',
    type: 'essay',
    lawReference: 'Điều 125 Khoản 2 Điểm b, Điều 129 Luật SHTT & Vụ việc Henessy XO vs Thuận Lợi',
    title: 'Phân tích hành vi thu gom vỏ chai hàng hiệu đóng rượu khác bán ra thị trường',
    content: 'Tình huống thực tế:\nCông ty Henessy là chủ sở hữu hợp pháp Bằng độc quyền Kiểu dáng công nghiệp và Giấy chứng nhận nhãn hiệu cho chai rượu "Henessy XO".\nCơ sở Thuận Lợi chuyên thu gom vỏ chai rượu Henessy XO thật đã qua sử dụng, sau đó rót rượu của cơ sở mình vào rồi dán nhãn giấy đè lên chữ Henessy ghi rõ "Rượu đế Thuận Lợi".\nKhi bị Henessy khiếu nại lên cơ quan chức năng, Thuận Lợi lập luận: Theo Điều 125 Luật SHTT về giới hạn quyền SHCN, sản phẩm chai rượu đã do chính Henessy đưa ra thị trường nên chủ sở hữu đã hết quyền (nguyên tắc cạn quyền - exhaustion of rights), do đó Thuận Lợi có quyền tái sử dụng vỏ chai.\n\nHỏi:\nLập luận của cơ sở Thuận Lợi có đúng không? Hành vi của Thuận Lợi có xâm phạm quyền sở hữu công nghiệp của Henessy hay không? Giải thích rõ căn cứ pháp lý.',
    legalGround: 'Điều 125 Khoản 2 Điểm b (Nguyên tắc cạn quyền chỉ áp dụng khi hàng hóa giữ nguyên trạng), Điều 129 Luật SHTT (Xâm phạm quyền đối với nhãn hiệu và kiểu dáng CN).',
    explanation: 'Lập luận của Thuận Lợi là sai hoàn toàn. Nguyên tắc cạn quyền chỉ cho phép phân phối lại sản phẩm nguyên bản mà chủ sở hữu đã đưa ra thị trường mà không làm thay đổi tính chất, bao bì, nhãn mác. Việc lợi dụng hình dáng chai rượu XO đặc thù của Henessy để đóng loại rượu khác gây nhầm lẫn nghiêm trọng cho người tiêu dùng về nguồn gốc và chất lượng hàng hóa, xâm phạm đồng thời quyền kiểu dáng công nghiệp và nhãn hiệu của Henessy.',
    modelAnswer: 'Lập luận của cơ sở Thuận Lợi là hoàn toàn SAI theo quy định của Luật SHTT Việt Nam:\n1. Về nguyên tắc hết quyền (cạn quyền) theo Điều 125 Khoản 2 Điểm b: Nguyên tắc này chỉ áp dụng đối với việc lưu thông tiếp tục chính sản phẩm hàng hóa nguyên trạng do chủ sở hữu đưa ra thị trường mà không làm biến đổi hình thức, nội dung, chất lượng.\n2. Về hành vi vi phạm: Thuận Lợi đã đưa sản phẩm rượu khác vào bao bì mang kiểu dáng và nhãn hiệu nổi tiếng của Henessy XO. Kiểu dáng chai Henessy XO là đối tượng được bảo hộ độc quyền; việc dán nhãn giấy thủ công không làm mất đi khả năng gây nhầm lẫn của tổng thể kiểu dáng chai.\n3. Kết luận: Hành vi của Thuận Lợi cấu thành hành vi xâm phạm quyền SHCN đối với Kiểu dáng công nghiệp và Nhãn hiệu theo Điều 129 Luật SHTT, đồng thời có dấu hiệu kinh doanh gian lận thương mại.',
    evaluationCriteria: {
      legalBasis: 'Viện dẫn chuẩn xác Điều 125 Khoản 2 Điểm b và Điều 129 Luật SHTT.',
      reasoning: 'Phân tích rõ điều kiện áp dụng nguyên tắc cạn quyền và lý giải vì sao việc thay đổi ruột sản phẩm làm mất hiệu lực của ngoại lệ cạn quyền.',
      conclusion: 'Kết luận đanh thép hành vi của Thuận Lợi là vi phạm pháp luật và phải chịu chế tài.'
    }
  },
  {
    id: 'q-ch3-07',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Bí mật kinh doanh & Tên thương mại',
    type: 'true_false',
    lawReference: 'Điều 76, 77, 84, 85 Luật SHTT',
    title: 'Điều kiện xác lập quyền đối với Tên thương mại và Bí mật kinh doanh',
    content: 'Nhận định: "Cả Tên thương mại và Bí mật kinh doanh đều bắt buộc phải làm thủ tục nộp hồ sơ đăng ký và được Cục SHTT cấp văn bằng bảo hộ thì mới phát sinh quyền sở hữu công nghiệp."',
    correctBool: false,
    legalGround: 'Điều 6 Khoản 3 Điểm b Luật SHTT.',
    explanation: 'Sai. Tên thương mại được xác lập trên cơ sở sử dụng hợp pháp trong hoạt động kinh doanh (không cần đăng ký tại Cục SHTT). Bí mật kinh doanh được xác lập trên cơ sở có được một cách hợp pháp và thực hiện biện pháp bảo mật (không công khai đăng ký vì bản chất là phải giữ bí mật).'
  },
  {
    id: 'q-ch3-08',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Nguyên tắc First to file',
    type: 'multiple_choice',
    lawReference: 'Điều 90 Luật SHTT & Slide B6 (trang 39)',
    title: 'Giải quyết đơn trùng nhau theo nguyên tắc nộp đơn đầu tiên (First to file)',
    content: 'Trong trường hợp có 3 cá nhân A, B, C độc lập nghiên cứu và cùng nộp đơn đăng ký sáng chế cho cùng một giải pháp kỹ thuật vào cùng một ngày, hồ sơ đều hợp lệ và đủ điều kiện bảo hộ. Pháp luật xử lý như thế nào?',
    options: [
      'Cấp bằng cho người có ngày nộp đơn hợp lệ sớm nhất; nếu cùng ngày nộp đơn thì ưu tiên cho người có cơ sở sản xuất quy mô lớn hơn.',
      'Các bên phải tự thỏa thuận để cấp một văn bằng duy nhất (đứng tên chung hoặc một bên); nếu không thỏa thuận được thì Cục SHTT sẽ từ chối cấp bằng cho tất cả các đơn.',
      'Cục Sở hữu trí tuệ tự động chia đôi thời hạn bảo hộ độc quyền của sáng chế, mỗi bên được quyền khai thác trong 10 năm kế tiếp.',
      'Cục Sở hữu trí tuệ tổ chức buổi quay số ngẫu nhiên công khai có công chứng để xác định người duy nhất được cấp văn bằng bảo hộ.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Khoản 2 Điều 90 Luật SHTT & Slide B6 trang 39.',
    explanation: 'Theo Khoản 2 Điều 90 Luật SHTT, khi có nhiều đơn cùng nộp cho một giải pháp trùng nhau, văn bằng chỉ được cấp cho một đơn duy nhất theo thỏa thuận của tất cả những người nộp đơn; nếu không thỏa thuận được thì tất cả các đơn đều bị từ chối cấp văn bằng bảo hộ.'
  },
  {
    id: 'q-ch3-09',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Quyền ưu tiên Công ước Paris',
    type: 'multiple_choice',
    lawReference: 'Điều 91 Luật SHTT & Slide B6 (trang 40-41)',
    title: 'Chuyển giao quyền ưu tiên theo Công ước Paris',
    content: 'Ngày 01/7, Công ty A nộp đơn sáng chế X tại Mỹ. Ngày 01/9, A rút đơn tại Mỹ và bán lại hồ sơ cho Công ty B. Ngày 01/11, Công ty B nộp đơn đăng ký sáng chế X tại Việt Nam. Trong khi đó, ngày 01/10, Công ty C cũng nộp đơn sáng chế X tại Việt Nam. Đơn của ai sẽ được ưu tiên xem xét?',
    options: [
      'Công ty B không được hưởng quyền ưu tiên vì hồ sơ nộp tại Nhật Bản không có hiệu lực pháp lý ràng buộc đối với Cục SHTT Việt Nam.',
      'Công ty B được hưởng quyền ưu tiên tính từ ngày 01/7 của A vì Công ước Paris quy định quyền ưu tiên gắn liền với đơn đầu tiên và người nhận chuyển nhượng hợp pháp được kế thừa quyền đó.',
      'Công ty B chỉ được tính ngày ưu tiên từ ngày ký kết hợp đồng chuyển nhượng quyền nộp đơn giữa hai doanh nghiệp tại Tokyo.',
      'Cục SHTT Việt Nam sẽ bác bỏ toàn bộ yêu cầu hưởng quyền ưu tiên và buộc Công ty B phải nộp đơn lại từ đầu với tư cách độc lập.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Slide B6 trang 40-41 & Điều 4 Công ước Paris, Điều 91 Luật SHTT.',
    explanation: 'Theo Công ước Paris, quyền ưu tiên được phép chuyển giao. Việc người nộp đơn đầu tiên (A) rút đơn sau đó không làm mất đi quyền ưu tiên của đối tượng đã được chuyển giao hợp pháp cho B trong thời hạn 12 tháng (mốc ưu tiên vẫn là 01/7).'
  },
  {
    id: 'q-ch3-10',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Sáng chế vs Phát minh',
    type: 'multiple_choice',
    lawReference: 'Slide B6 (trang 43) & Điều 59 Luật SHTT',
    title: 'Phân biệt Phát minh khoa học và Sáng chế',
    content: 'Tại sao việc phát hiện ra tia X của nhà khoa học Roentgen được coi là "Phát minh", còn việc chế tạo ra máy chụp X-quang y tế được coi là "Sáng chế"?',
    options: [
      'Vì phát minh là phát hiện quy luật tự nhiên có sẵn chưa từng được biết đến (không cấp patent); còn sáng chế là giải pháp kỹ thuật do con người tạo ra dựa trên quy luật tự nhiên để giải quyết vấn đề xác định (được cấp patent).',
      'Vì máy chụp X-quang y tế có chi phí nghiên cứu chế tạo đắt tiền hơn nhiều so với tia X và đòi hỏi phải thi công hệ thống tường chì bảo vệ phòng khám.',
      'Vì phát minh khoa học do các giáo sư phương Tây tìm ra trong phòng thí nghiệm, còn sáng chế là thiết bị cơ khí do kỹ sư nhà máy trực tiếp lắp ráp.',
      'Vì tia X thuộc danh mục tác phẩm khoa học tự nhiên được bảo hộ quyền tác giả, còn máy chụp X-quang y tế là phần mềm chẩn đoán hình ảnh kỹ thuật số.'
    ],
    correctOptionIndex: 0,
    legalGround: 'Slide B6 trang 43 & Điều 4 K12, Điều 59 K1 Luật SHTT.',
    explanation: 'Phát minh là nhận thức quy luật tự nhiên vốn có trong vũ trụ (bị loại trừ bảo hộ sáng chế theo Điều 59). Sáng chế là giải pháp kỹ thuật do con người ứng dụng quy luật tự nhiên để tạo ra sản phẩm/quy trình giải quyết một vấn đề kỹ thuật cụ thể.'
  },
  {
    id: 'q-ch3-11',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Sáng chế & Trình độ sáng tạo',
    type: 'multiple_choice',
    lawReference: 'Slide B6 (trang 48) - Case Anh B trộn bê tông',
    title: 'Tình huống Anh B trộn bê tông: Xác định Trình độ sáng tạo của sáng chế',
    content: 'Trong xây dựng, người ta thường trộn xi măng, cát và sỏi rồi thêm phụ gia X theo tỉ lệ k%. Một hôm do đãng trí, anh B cho phụ gia X với tỉ lệ cao hơn nhiều, đồng thời đảo thứ tự cho sỏi vào trước tạo ra các kẽ hở giúp phụ gia phản ứng nhanh, làm bê tông đông kết siêu tốc phù hợp cho thi công hầm cầu. Mọi người can ngăn anh nộp đơn sáng chế vì việc tạo kẽ hở là chuyện tự nhiên. Ý kiến nào sau đây đúng theo luật?',
    options: [
      'Mọi người can ngăn đúng vì sự đãng trí ngẫu nhiên không thể hiện ý chí sáng tạo có định hướng nghiên cứu bài bản ban đầu của kỹ sư xây dựng.',
      'Anh B có quyền nộp đơn bảo hộ sáng chế quy trình vì giải pháp của anh có tính mới, có trình độ sáng tạo (không hiển nhiên đối với người có hiểu biết trung bình) và có khả năng áp dụng công nghiệp.',
      'Anh B chỉ được cấp Giấy chứng nhận bảo hộ kiểu dáng công nghiệp cho khối bê tông đúc sẵn, hoàn toàn không được quyền bảo hộ quy trình công nghệ trộn.',
      'Anh B chỉ được cấp Giấy chứng nhận bản quyền tác giả cho bài viết chia sẻ kinh nghiệm kỹ thuật trên diễn đàn mạng, không thể đăng ký bằng sáng chế.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Slide B6 trang 48 & Điều 60, Điều 61, Điều 62 Luật SHTT.',
    explanation: 'Quy trình kỹ thuật mới tạo ra hiệu quả kỹ thuật vượt trội bất ngờ (bê tông đông kết nhanh) không hiển nhiên đối với thợ xây dựng thông thường, do đó đáp ứng đầy đủ 3 điều kiện: tính mới, trình độ sáng tạo và áp dụng công nghiệp.'
  },
  {
    id: 'q-ch3-12',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Sáng chế & Tính mới',
    type: 'multiple_choice',
    lawReference: 'Slide B6 (trang 45) - Case GPS taxi Ông H',
    title: 'Mất tính mới của sáng chế do thương mại hóa trước khi nộp đơn: Vụ việc Ông H',
    content: 'Năm 2010, ông H hoàn thành đề tài "Sử dụng thiết bị GPS và phần mềm quản lý xe taxi". Trong thời gian thử nghiệm, ông đã bán thiết bị và cung cấp giải pháp cho một số hãng taxi thương mại tại TP.HCM. Đến năm 2011, khi hệ thống chạy ổn định, ông mới nộp đơn đăng ký sáng chế. Cục SHTT đã xử lý thế nào?',
    options: [
      'Vẫn cấp bằng bình thường vì luận văn tốt nghiệp thạc sĩ chỉ lưu hành nội bộ trong thư viện trường đại học mà thôi.',
      'Từ chối cấp bằng vì giải pháp kỹ thuật đã bị bộc lộ công khai dưới hình thức văn bản trước ngày nộp đơn, làm mất tính mới trên phạm vi toàn cầu.',
      'Chỉ cấp Bằng độc quyền giải pháp hữu ích với thời hạn 10 năm thay vì cấp Bằng độc quyền sáng chế 20 năm cho tác giả.',
      'Chấp thuận cấp bằng nhưng rút ngắn thời hạn bảo hộ độc quyền của sáng chế xuống còn 05 năm kể từ ngày ký quyết định cấp bằng.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Slide B6 trang 45 & Điều 60 Luật SHTT.',
    explanation: 'Việc bán sản phẩm chứa giải pháp kỹ thuật ra thị trường mở cho bên thứ ba mà không có thỏa thuận giữ bí mật (NDA) được coi là bộc lộ công khai, làm mất tính mới của sáng chế theo Điều 60 Luật SHTT.'
  },
  {
    id: 'q-ch3-13',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Sáng chế & Quy trình xử lý đơn',
    type: 'multiple_choice',
    lawReference: 'Slide B7 (trang 50-52) & Điều 109, 110, 113 Luật SHTT',
    title: 'Thời hạn các giai đoạn xử lý đơn đăng ký sáng chế tại Cục SHTT',
    content: 'Theo quy định của Luật SHTT Việt Nam, thời hạn thẩm định hình thức, công bố đơn và thời hạn nộp yêu cầu thẩm định nội dung đơn sáng chế lần lượt là:',
    options: [
      'Thẩm định hình thức 1 tháng; Công bố đơn trong tháng thứ 19 (hoặc 2 tháng kể từ ngày yêu cầu công bố sớm); Thẩm định nội dung tối đa 18 tháng.',
      'Thẩm định hình thức 6 tháng; Công bố đơn trên Công báo SHCN sau 3 năm; Thẩm định nội dung không giới hạn thời gian thực hiện.',
      'Thẩm định hình thức 12 tháng; Công bố đơn ngay trong tuần tiếp theo; Thẩm định nội dung kéo dài liên tục trong vòng 5 năm.',
      'Thẩm định hình thức 3 tháng; Cấp bằng tạm thời ngay sau khi công bố đơn; Hoàn toàn không cần tiến hành thủ tục thẩm định nội dung.'
    ],
    correctOptionIndex: 0,
    legalGround: 'Điều 109, 110, 113 Luật SHTT & Slide B7 trang 50-52.',
    explanation: 'Thẩm định hình thức: 1 tháng từ ngày nộp đơn. Công bố đơn: tháng thứ 19 kể từ ngày nộp đơn hoặc ngày ưu tiên. Thẩm định nội dung: không tự động, người nộp đơn phải yêu cầu trong hạn 42 tháng (36 tháng với giải pháp hữu ích).'
  },
  {
    id: 'q-ch3-14',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Kiểu dáng công nghiệp',
    type: 'multiple_choice',
    lawReference: 'Slide B8 (trang 57-58) & Điều 64 Luật SHTT',
    title: 'Đối tượng bị LOẠI TRỪ khỏi bảo hộ Kiểu dáng công nghiệp',
    content: 'Đối tượng nào sau đây KHÔNG ĐƯỢC bảo hộ dưới danh nghĩa Kiểu dáng công nghiệp theo Luật SHTT?',
    options: [
      'Mẫu hoa văn trang trí hình học trừu tượng in trên bề mặt gạch men ốp lát cao cấp dùng cho nội thất các công trình biệt thự nghỉ dưỡng sang trọng.',
      'Hình dáng bên ngoài của chiếc xe máy tay ga điện có kiểu dáng khí động học và hệ thống đèn chiếu sáng LED ban ngày được cách điệu rất độc đáo.',
      'Hình dáng bên ngoài của đĩa CD hình tròn có lỗ tâm (do đặc tính kỹ thuật bắt buộc phải có), hình dáng công trình xây dựng (tòa nhà) và pít-tông bơm bên trong động cơ không nhìn thấy được khi sử dụng.',
      'Mẫu vỏ chai nước giải khát bằng thủy tinh uốn lượn thẩm mỹ có các đường gân nổi giúp người tiêu dùng dễ dàng cầm nắm chắc chắn mà không bị trơn trượt.'
    ],
    correctOptionIndex: 2,
    legalGround: 'Điều 64 Luật SHTT & Slide B8 trang 57-58.',
    explanation: 'Điều 64 quy định 3 đối tượng loại trừ KDCN: (1) Hình dáng do đặc tính kỹ thuật bắt buộc phải có (đĩa CD); (2) Hình dáng công trình xây dựng dân dụng/công nghiệp; (3) Hình dáng của sản phẩm không nhìn thấy được trong quá trình sử dụng thông thường (pít-tông động cơ).'
  },
  {
    id: 'q-ch3-15',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Kiểu dáng công nghiệp',
    type: 'multiple_choice',
    lawReference: 'Slide B8 (trang 57) - Case Trái bưởi tạo hình hồ lô',
    title: 'Hình thức bảo hộ phù hợp cho sản phẩm "Trái bưởi tạo hình hồ lô"',
    content: 'Nông dân sáng tạo ra phương pháp dùng khuôn ép để cây bưởi sinh trưởng tạo thành hình quả hồ lô có chữ tài lộc. Chuyên gia sở hữu trí tuệ tư vấn bảo hộ như thế nào là đúng luật?',
    options: [
      'Đăng ký bảo hộ Kiểu dáng công nghiệp trực tiếp cho từng quả bưởi thu hoạch tại vườn để ngăn chặn các hộ nông dân xung quanh bắt chước hình dáng quả.',
      'Không thể bảo hộ KDCN cho từng quả bưởi vì nông sản tự nhiên lồi lõm không giống hệt nhau; thay vào đó nên đăng ký bảo hộ KDCN cho CÁI KHUÔN ép và bảo hộ Bằng độc quyền sáng chế cho QUY TRÌNH tạo hình.',
      'Đăng ký bảo hộ giống cây trồng mới cho toàn bộ các cây bưởi trong vườn vì quá trình ép khuôn đã làm thay đổi hoàn toàn đặc tính sinh học tự nhiên của quả.',
      'Đăng ký xác lập bản quyền tác phẩm mỹ thuật ứng dụng cho toàn bộ diện tích vườn bưởi theo cơ chế bảo hộ tự động không cần đăng ký của Luật Bản quyền.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Slide B8 trang 57 & Điều 58, 63 Luật SHTT.',
    explanation: 'Quả bưởi là sản vật tự nhiên, mỗi quả có độ lồi lõm khác nhau nên không đáp ứng tính ổn định công nghiệp của KDCN. Giải pháp tối ưu là bảo hộ KDCN cho chiếc khuôn tạo hình và đăng ký sáng chế cho quy trình kỹ thuật nén ép tạo quả.'
  },
  {
    id: 'q-ch3-16',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Thiết kế bố trí mạch tích hợp',
    type: 'multiple_choice',
    lawReference: 'Slide B9 (trang 61-62) & Điều 93 Khoản 5 Luật SHTT',
    title: 'Thời hạn bảo hộ Thiết kế bố trí mạch tích hợp bán dẫn',
    content: 'Một thiết kế bố trí vi mạch được tạo ra ngày 01/01/2010. Đến ngày 01/01/2017, chủ sở hữu bắt đầu khai thác thương mại lần đầu tiên trên thế giới. Ngày 01/01/2018, chủ sở hữu nộp đơn đăng ký tại Cục SHTT. Thời hạn bảo hộ của thiết kế bố trí này kết thúc vào thời điểm nào?',
    options: [
      'Ngày 01/01/2020 (kết thúc 10 năm kể từ ngày thiết kế bố trí vi mạch được cấp văn bằng bảo hộ tại Cục Sở hữu trí tuệ).',
      'Ngày 01/01/2025 (kết thúc 15 năm kể từ ngày thiết kế bố trí được tạo ra, do mốc này đến sớm hơn mốc 10 năm kể từ ngày nộp đơn/khai thác).',
      'Ngày 01/01/2027 (kết thúc 10 năm kể từ ngày doanh nghiệp nộp đơn đăng ký bảo hộ chính thức tại Cục Sở hữu trí tuệ).',
      'Ngày 01/01/2030 (kết thúc thời hạn bảo hộ 20 năm theo quy định chung áp dụng tương tự đối với Bằng độc quyền sáng chế).'
    ],
    correctOptionIndex: 1,
    legalGround: 'Slide B9 trang 61-62 & Khoản 5 Điều 93 Luật SHTT.',
    explanation: 'Thời hạn bảo hộ thiết kế bố trí kết thúc vào ngày sớm hơn giữa: (1) 10 năm từ ngày nộp đơn/KTTM đầu tiên (01/01/2027); và (2) 15 năm kể từ ngày thiết kế bố trí được tạo ra (01/01/2010 + 15 = 01/01/2025). Do mốc 15 năm đến trước nên quyền chấm dứt vào 01/01/2025.'
  },
  {
    id: 'q-ch3-17',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Nhãn hiệu đặc thù',
    type: 'multiple_choice',
    lawReference: 'Slide B10 (trang 64-65) & Điều 4 K17, K18 Luật SHTT',
    title: 'Phân biệt Nhãn hiệu tập thể và Nhãn hiệu chứng nhận',
    content: 'Điểm khác biệt cốt lõi giữa "Nhãn hiệu tập thể" (ví dụ: Chè Thái Nguyên, Chuối Laba) và "Nhãn hiệu chứng nhận" (ví dụ: Hàng Việt Nam chất lượng cao, VietGAP) là gì?',
    options: [
      'Nhãn hiệu tập thể chỉ dùng cho các sản phẩm nông sản làng nghề, còn nhãn hiệu chứng nhận chỉ dùng cho thiết bị điện tử gia dụng sản xuất trong khu công nghệ cao.',
      'Chủ sở hữu nhãn hiệu tập thể là tổ chức của các thành viên trực tiếp sử dụng nhãn hiệu; còn chủ sở hữu nhãn hiệu chứng nhận KHÔNG kinh doanh hàng hóa đó mà chỉ kiểm soát tiêu chuẩn và cấp phép cho người khác sử dụng.',
      'Nhãn hiệu chứng nhận được bảo hộ trong thời hạn 05 năm, trong khi nhãn hiệu tập thể được bảo hộ không giới hạn thời gian kể từ ngày cấp văn bằng bảo hộ.',
      'Cả hai loại nhãn hiệu này đều bắt buộc do cơ quan quản lý nhà nước cấp bộ trực tiếp đứng tên sở hữu và ban hành quy chế sử dụng cho các doanh nghiệp hội viên.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Khoản 17, 18 Điều 4, Điều 87 Luật SHTT & Slide B10.',
    explanation: 'Nhãn hiệu chứng nhận cấm chủ sở hữu tự sản xuất kinh doanh hàng hóa mang nhãn hiệu đó nhằm bảo đảm tính khách quan trong việc kiểm tra, chứng nhận chất lượng của bên thứ ba.'
  },
  {
    id: 'q-ch3-18',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Nhãn hiệu & Tính phân biệt',
    type: 'multiple_choice',
    lawReference: 'Slide B10 (trang 66-67) & Secondary Meaning',
    title: 'Khả năng bảo hộ từ tự đặt "FRUMATO" và "Keo 502"',
    content: 'Tại sao từ tự tạo "FRUMATO" (ghép từ FRUit + toMATO) cho nước uống đóng chai và nhãn hiệu "502" cho keo dán lại được Cục SHTT chấp nhận bảo hộ?',
    options: [
      'Vì FRUMATO là từ tự tạo có tính phân biệt ngẫu hứng; còn nhãn hiệu 502 dù ban đầu là con số đơn giản nhưng đã đạt được khả năng phân biệt qua quá trình sử dụng lâu dài (secondary meaning).',
      'Vì các chuỗi ký tự chữ số tự nhiên luôn tự động có khả năng phân biệt cao hơn các từ ngữ trừu tượng trong nhận thức và trí nhớ của người tiêu dùng bình thường.',
      'Vì quy định của pháp luật sở hữu trí tuệ thừa nhận mọi từ ghép tiếng Anh đều mặc nhiên có khả năng phân biệt và được bảo hộ độc quyền tại thị trường Việt Nam.',
      'Vì cả hai nhãn hiệu này đã nộp đơn đăng ký quốc tế theo Thỏa ước Madrid và Nghị định thư Madrid trước khi tiến hành mở rộng thương mại vào Việt Nam.'
    ],
    correctOptionIndex: 0,
    legalGround: 'Slide B10 trang 66-67 & Điểm a Khoản 2 Điều 74 Luật SHTT.',
    explanation: 'Từ tự tạo (coined/fanciful word) có tính phân biệt tự thân cao nhất. Còn dấu hiệu là con số đơn giản (502) ban đầu không có tính phân biệt nhưng đã được chứng minh đạt được khả năng phân biệt thông qua quá trình sử dụng rộng rãi và lâu dài trên thị trường.'
  },
  {
    id: 'q-ch3-19',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Nhãn hiệu & Đình chỉ văn bằng',
    type: 'multiple_choice',
    lawReference: 'Slide B10 (trang 71-72) & Điều 95 Luật SHTT',
    title: 'Tranh chấp nhãn hiệu Sữa Đặc "Longevity" vs "Sữa Ông Thọ"',
    content: 'Trước năm 1975, công ty Hà Lan đưa nhãn hiệu sữa "Longevity" kèm hình ông thọ vào Việt Nam. Sau 1975, họ rời đi và không sử dụng nhãn hiệu tại Việt Nam trong hơn 5 năm. Khi công ty Hà Lan quay lại kiện đòi quyền sở hữu, căn cứ pháp lý nào đã được áp dụng?',
    options: [
      'Nguyên tắc chuyển giao quyền sử dụng bắt buộc (compulsory licensing) theo các quy định nghiêm ngặt của Hiệp định TRIPS và các điều ước quốc tế liên quan.',
      'Quy định tại Điều 95 Luật SHTT: Văn bằng bảo hộ nhãn hiệu bị đình chỉ hiệu lực nếu chủ sở hữu không sử dụng liên tục trong 05 năm trước ngày có yêu cầu đình chỉ mà không có lý do chính đáng.',
      'Quy định về nhãn hiệu nổi tiếng tự động gia hạn hiệu lực bảo hộ lên đến 100 năm mà không cần chủ bằng phải chứng minh bất kỳ hành vi sử dụng thực tế nào.',
      'Quy định về bảo hộ tên thương mại trong Bộ luật Dân sự về việc tên gọi doanh nghiệp tự động mất hiệu lực nếu doanh nghiệp không phát sinh doanh thu sau 03 năm.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điểm d Khoản 1 Điều 95 Luật SHTT & Slide B10 trang 71-72.',
    explanation: 'Nhãn hiệu không được sử dụng liên tục trong 5 năm mà không có lý do chính đáng sẽ bị cơ quan có thẩm quyền đình chỉ hiệu lực. Nhờ đó, Việt Nam được tiếp tục sử dụng nhãn hiệu "Sữa Ông Thọ" cho Vinamilk.'
  },
  {
    id: 'q-ch3-20',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Chỉ dẫn địa lý',
    type: 'multiple_choice',
    lawReference: 'Slide B11 (trang 74-76) & Điều 79 Luật SHTT',
    title: 'Tại sao "Gốm Bát Tràng" chưa được cấp Bằng bảo hộ Chỉ dẫn địa lý?',
    content: 'Trong khi "Nước mắm Phú Quốc", "Tỏi Lý Sơn" đã được cấp bảo hộ Chỉ dẫn địa lý (CDĐL), tại sao "Gốm Bát Tràng" hiện nay vẫn chưa được cấp bảo hộ dưới danh nghĩa CDĐL?',
    options: [
      'Vì các sản phẩm thủ công mỹ nghệ gốm sứ truyền thống không thuộc danh mục các đối tượng được xem xét bảo hộ chỉ dẫn địa lý theo quy định của Luật SHTT.',
      'Vì mỏ đất sét nguyên liệu tại Bát Tràng đã bị khai thác hết, các cơ sở phải nhập đất sét từ những vùng khác về sản xuất, làm thiếu mối liên hệ quyết định giữa điều kiện tự nhiên địa phương với đặc tính sản phẩm.',
      'Vì làng nghề gốm Bát Tràng chưa tiến hành thành lập hợp tác xã nông nghiệp tiểu thủ công nghiệp đại diện để đứng tên nộp hồ sơ xin cấp chứng nhận bảo hộ.',
      'Vì chỉ dẫn địa lý gốm Bát Tràng đã bị các tổ chức thương mại quốc tế ở các nước châu Âu nộp đơn đăng ký bảo hộ độc quyền trước trên phạm vi toàn cầu.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Slide B11 trang 74-75 & Khoản 2 Điều 79 Luật SHTT.',
    explanation: 'Chỉ dẫn địa lý bắt buộc phải có mối liên hệ mật thiết giữa điều kiện tự nhiên địa phương (thổ nhưỡng, mỏ đất sét) với đặc tính chất lượng của sản phẩm. Khi đất sét phải nhập từ nơi khác thì không đáp ứng tiêu chuẩn CDĐL (chỉ có thể bảo hộ nhãn hiệu tập thể).'
  },
  {
    id: 'q-ch3-21',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Tên thương mại',
    type: 'multiple_choice',
    lawReference: 'Slide B11 (trang 77-78) - Vụ Vincom vs Vincon, Phúc Sinh A vs B',
    title: 'Tranh chấp Tên thương mại giữa hai doanh nghiệp cùng ngành nghề',
    content: 'Công ty TNHH Quốc tế Phúc Sinh (Công ty A) thành lập năm 2001 kinh doanh nông sản. Đến năm 2008, Công ty CP Thương mại XNK Nông sản Phúc Sinh (Công ty B) đăng ký kinh doanh tại TP.HCM cùng ngành nông sản. Tranh chấp tên thương mại được giải quyết thế nào?',
    options: [
      'Công ty B được giữ nguyên vì có chữ "Cổ phần Thương mại XNK" phân biệt với "TNHH Quốc tế".',
      'Công ty B phải đổi tên thương mại vì Công ty A đã sử dụng hợp pháp thành phần tên riêng "Phúc Sinh" trong cùng lĩnh vực và khu vực kinh doanh từ trước.',
      'Cả hai công ty phải giải thể vì trùng tên gây nhầm lẫn.',
      'Công ty nào có vốn điều lệ lớn hơn sẽ được giữ lại tên Phúc Sinh.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điều 78 Luật SHTT & Slide B11 trang 77-78.',
    explanation: 'Tên thương mại được xác lập quyền dựa trên việc sử dụng thực tế trước. Khi hai doanh nghiệp cùng ngành nghề và khu vực địa lý có phần tên riêng trùng nhau gây nhầm lẫn cho khách hàng, doanh nghiệp thành lập sau (B) bắt buộc phải đổi tên thương mại.'
  },
  {
    id: 'q-ch3-22',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Bí mật kinh doanh',
    type: 'multiple_choice',
    lawReference: 'Slide B12 (trang 79-80) & Điều 84, Điều 128 Luật SHTT',
    title: 'Hành vi KHÔNG bị coi là xâm phạm Bí mật kinh doanh',
    content: 'Theo Điều 128 Luật SHTT và bài giảng, hành vi nào sau đây KHÔNG BỊ COI là xâm phạm bí mật kinh doanh của chủ sở hữu?',
    options: [
      'Đột nhập vào phòng nghiên cứu bảo mật của công ty đối thủ và bẻ khóa hệ thống máy chủ để sao chép tài liệu kỹ thuật nội bộ.',
      'Mua chuộc trưởng nhóm kỹ thuật đang chịu ràng buộc của thỏa thuận bảo mật thông tin (NDA) để tuồn tài liệu công nghệ ra bên ngoài.',
      'Mua sản phẩm lưu thông hợp pháp trên thị trường rồi tiến hành tháo dỡ, phân tích kỹ thuật (kỹ nghệ ngược - reverse engineering) để tìm ra quy trình sản xuất.',
      'Sử dụng thông tin bí mật kinh doanh khi biết rõ nguồn gốc thông tin đó do người khác thu thập bất hợp pháp thông qua hành vi phạm tội.'
    ],
    correctOptionIndex: 2,
    legalGround: 'Điểm đ Khoản 2 Điều 128 Luật SHTT & Slide B12 trang 79-80.',
    explanation: 'Bí mật kinh doanh không được bảo hộ độc quyền tuyệt đối. Hành vi độc lập sáng tạo ra hoặc tiến hành phân tích, giải mã sản phẩm được phân phối hợp pháp (reverse engineering) là hoàn toàn hợp pháp và không bị coi là xâm phạm.'
  },

  // =========================================================================
  // --- CHƯƠNG 4: QUYỀN ĐỐI VỚI GIỐNG CÂY TRỒNG ---
  // =========================================================================
  {
    id: 'q-ch4-01',
    chapterId: 'ch4',
    chapterTitle: 'Chương 4: Quyền đối với giống cây trồng',
    topic: 'Tiêu chuẩn bảo hộ giống cây trồng',
    type: 'cloze',
    lawReference: 'Điều 158 - Điều 163 Luật SHTT & UPOV 1991',
    title: 'Các điều kiện bảo hộ đối với Giống cây trồng',
    content: '...',
    clozeTemplate: 'Giống cây trồng được bảo hộ phải đáp ứng 5 tiêu chuẩn: (1) Tính mới; (2) Tính {{1}}; (3) Tính đồng nhất; (4) Tính {{2}}; và (5) Có {{3}} phù hợp.',
    clozeBlanks: [
      { id: 1, answer: 'khác biệt', acceptableAnswers: ['khác biệt', 'khac biet'] },
      { id: 2, answer: 'ổn định', acceptableAnswers: ['ổn định', 'on dinh'] },
      { id: 3, answer: 'tên gọi', acceptableAnswers: ['tên gọi', 'ten goi'] }
    ],
    legalGround: 'Điều 158 Luật SHTT (Tiêu chuẩn DUS + Tính mới + Tên gọi phù hợp).',
    explanation: '5 điều kiện bảo hộ giống cây trồng gồm: Tính mới (chưa khai thác thương mại quá hạn), Tính khác biệt (Distinct), Tính đồng nhất (Uniform), Tính ổn định (Stable) và Tên gọi phù hợp.'
  },
  {
    id: 'q-ch4-02',
    chapterId: 'ch4',
    chapterTitle: 'Chương 4: Quyền đối với giống cây trồng',
    topic: 'Thời hạn bảo hộ giống cây trồng',
    type: 'multiple_choice',
    lawReference: 'Điều 169 Luật SHTT',
    title: 'Thời hạn hiệu lực của Bằng bảo hộ giống cây trồng',
    content: 'Theo quy định của Luật SHTT Việt Nam, Bằng bảo hộ giống cây trồng có hiệu lực trong thời hạn bao lâu kể từ ngày cấp?',
    options: [
      '20 năm đối với tất cả các loại giống cây trồng nông nghiệp và hoa màu ngắn ngày kể từ ngày nộp đơn.',
      '25 năm đối với cây thân gỗ và cây leo thân gỗ; 20 năm đối với các giống cây trồng khác kể từ ngày cấp bằng.',
      '50 năm đối với các giống cây lương thực chủ lực; 25 năm đối với các loại cây ăn quả xuất khẩu đặc sản.',
      'Suốt cuộc đời của người chọn tạo giống cộng thêm 20 năm sau khi tác giả qua đời theo luật sở hữu trí tuệ.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Khoản 2 Điều 169 Luật SHTT.',
    explanation: 'Bằng bảo hộ giống cây trồng có hiệu lực từ ngày cấp đến hết 25 năm đối với cây thân gỗ và cây leo thân gỗ; đến hết 20 năm đối với các giống cây trồng khác.'
  },
  {
    id: 'q-ch4-03',
    chapterId: 'ch4',
    chapterTitle: 'Chương 4: Quyền đối với giống cây trồng',
    topic: 'Giới hạn quyền & Ngoại lệ nông dân',
    type: 'true_false',
    lawReference: 'Điều 190 Luật SHTT & Slide bài giảng',
    title: 'Quyền tự nhân giống của hộ nông dân cá thể',
    content: 'Nhận định: "Hộ sản xuất cá thể sử dụng sản phẩm thu hoạch từ giống cây trồng được bảo hộ để tự nhân giống và gieo trồng cho vụ sau trên diện tích đất của mình không bị coi là hành vi xâm phạm quyền đối với giống cây trồng."',
    correctBool: true,
    legalGround: 'Điểm d Khoản 1 Điều 190 Luật SHTT (Đặc quyền nông dân - Farmers\' privilege).',
    explanation: 'Đúng. Đây là ngoại lệ nhân văn và truyền thống trong nông nghiệp theo Điều 190 Luật SHTT, cho phép hộ cá thể tự giữ lại hạt/mầm giống thu hoạch để canh tác vụ sau trên đất của mình.'
  },
  {
    id: 'q-ch4-04',
    chapterId: 'ch4',
    chapterTitle: 'Chương 4: Quyền đối với giống cây trồng',
    topic: 'Điều kiện tính mới & Đối tượng từ tự nhiên',
    type: 'essay',
    lawReference: 'Điều 158, Điều 159 Luật SHTT & Case Mai An Tiêm dưa hấu',
    title: 'Phân tích trường hợp phát hiện giống cây trồng có sẵn trong tự nhiên',
    content: 'Tình huống giả định trong bài giảng SHTT:\nGiả sử Mai An Tiêm phát hiện ra quả dưa hấu trên đảo hoang và đưa về đất liền nhân giống. Mai An Tiêm nộp đơn xin cấp Bằng bảo hộ giống cây trồng đối với giống dưa hấu này.\n\nHỏi:\nTheo Luật SHTT Việt Nam hiện hành, giống dưa hấu của Mai An Tiêm có đủ điều kiện để được cấp Bằng bảo hộ giống cây trồng hay không? Tại sao? Nêu rõ tiêu chí bảo hộ.',
    legalGround: 'Điều 158, Điều 159, Khoản 1 Điều 164 Luật SHTT.',
    explanation: 'Không được cấp bảo hộ. Giống cây trồng có sẵn trong tự nhiên mà con người chỉ tình cờ phát hiện thuần túy mà không qua quá trình chọn tạo, lai tạo, phát triển và khảo nghiệm DUS thì không được coi là sáng tạo trí tuệ. Cần phải có công sức lao động trí tuệ để chọn lọc, ổn định các tính trạng di truyền mới.',
    modelAnswer: 'Theo quy định của Luật SHTT Việt Nam:\n1. Giống dưa hấu của Mai An Tiêm KHÔNG được cấp Bằng bảo hộ giống cây trồng.\n2. Căn cứ pháp lý: Điều 158 và Điều 164 Luật SHTT quy định chủ thể được bảo hộ phải là người chọn tạo hoặc phát hiện VÀ PHÁT TRIỂN giống cây trồng. Việc chỉ đơn thuần nhặt được, tìm thấy giống cây có sẵn trong hoang dã tự nhiên mà không qua quá trình lai tạo, chọn lọc tính trạng, khảo nghiệm kỹ thuật DUS (Khác biệt - Đồng nhất - Ổn định) thì không cấu thành sản phẩm lao động trí tuệ được bảo hộ.\n3. Hơn nữa, giống cây đã tồn tại sẵn trong tự nhiên sẽ không đáp ứng tiêu chuẩn tính mới và tính khác biệt theo quy định của pháp luật.',
    evaluationCriteria: {
      legalBasis: 'Dẫn chiếu Điều 158 và yêu cầu về "chọn tạo hoặc phát hiện và phát triển" giống cây trồng.',
      reasoning: 'Làm rõ sự khác biệt giữa "thuần túy phát hiện sản vật tự nhiên" với "phát hiện và đầu tư nghiên cứu phát triển/chọn lọc tính trạng".',
      conclusion: 'Kết luận chính xác không đủ điều kiện bảo hộ giống cây trồng.'
    }
  },
  {
    id: 'q-ch4-05',
    chapterId: 'ch4',
    chapterTitle: 'Chương 4: Quyền đối với giống cây trồng',
    topic: 'Hình thức bảo hộ TRIPS & UPOV',
    type: 'multiple_choice',
    lawReference: 'Slide Chương 4 (trang 6, trang 81) & TRIPS Điều 27.3(b)',
    title: 'Hình thức bảo hộ giống cây trồng tại Việt Nam theo Hiệp định TRIPS',
    content: 'Hiệp định TRIPS cho phép 3 hình thức bảo hộ giống cây trồng: (1) Bằng sáng chế; (2) Hệ thống pháp luật riêng biệt (sui generis); hoặc (3) Kết hợp cả hai. Việt Nam lựa chọn hình thức nào?',
    options: [
      'Bảo hộ bằng Bằng độc quyền sáng chế áp dụng chung cho tất cả các giống cây trồng và sinh vật biến đổi gen.',
      'Thiết lập hệ thống pháp luật riêng biệt (sui generis) theo tiêu chuẩn của Công ước UPOV 1991 (quy định tại Phần thứ tư của Luật SHTT).',
      'Không ban hành cơ chế bảo hộ giống cây trồng vì Việt Nam là quốc gia nông nghiệp cần ưu tiên quyền tự do canh tác.',
      'Chỉ thực hiện bảo hộ giống cây trồng theo cơ chế bí mật kinh doanh để tránh bị các công ty đa quốc gia thâu tóm.'
    ],
    correctOptionIndex: 1,
    legalGround: 'TRIPS Điều 27.3(b) & Slide Chương 4 trang 6, 81.',
    explanation: 'Việt Nam chọn cơ chế bảo hộ riêng biệt (sui generis) với đạo luật cụ thể về Giống cây trồng theo Công ước UPOV 1991, vì lai tạo giống cây mang bản chất sinh học, cần thời gian khảo nghiệm DUS và gắn với chính sách nông nghiệp đặc thù.'
  },
  {
    id: 'q-ch4-06',
    chapterId: 'ch4',
    chapterTitle: 'Chương 4: Quyền đối với giống cây trồng',
    topic: 'Tính mới thương mại giống cây',
    type: 'multiple_choice',
    lawReference: 'Điều 159 Luật SHTT & Slide Chương 4 (trang 8, 82)',
    title: 'Thời hạn khai thác thương mại trước ngày nộp đơn (Tính mới thương mại)',
    content: 'Theo Điều 159 Luật SHTT, giống cây trồng vẫn được coi là có tính mới nếu vật liệu nhân giống hoặc sản phẩm thu hoạch chưa bị người có thẩm quyền bán/phân phối nhằm mục đích khai thác quá thời hạn nào trước ngày nộp đơn?',
    options: [
      'Không quá 01 năm trên lãnh thổ Việt Nam; không quá 06 năm đối với cây thân gỗ, cây nho và không quá 04 năm đối với giống cây khác ngoài lãnh thổ Việt Nam.',
      'Không quá 06 tháng trên lãnh thổ Việt Nam và không quá 12 tháng ngoài lãnh thổ Việt Nam kể từ thời điểm mở bán đầu tiên.',
      'Tuyệt đối chưa từng được bán hay phân phối thương mại ở bất kỳ đâu trên thế giới dù chỉ 01 ngày trước ngày nộp đơn.',
      'Không quá 02 năm đối với tất cả các loại giống cây trồng cả trong và ngoài lãnh thổ Việt Nam trước ngày nộp đơn.'
    ],
    correctOptionIndex: 0,
    legalGround: 'Điều 159 Luật SHTT & Slide Chương 4 trang 8, 82.',
    explanation: 'Khác với sáng chế đòi hỏi tính mới tuyệt đối, giống cây trồng áp dụng tính mới thương mại: cho phép bán thử nghiệm không quá 1 năm tại VN; ngoài VN được từ 4 đến 6 năm (đối với cây thân gỗ/nho) do chu kỳ sinh trưởng dài và thủ tục xuất nhập khẩu phức tạp.'
  },
  {
    id: 'q-ch4-07',
    chapterId: 'ch4',
    chapterTitle: 'Chương 4: Quyền đối với giống cây trồng',
    topic: 'Khảo nghiệm DUS',
    type: 'multiple_choice',
    lawReference: 'Slide Chương 4 (trang 11-12, 83) & Điều 161, 162 Luật SHTT',
    title: 'Tình huống Ghép cành bưởi ra quả hồng: Đánh giá tiêu chuẩn DUS',
    content: 'Một nông dân thử nghiệm ghép một cành hồng vào cây bưởi và tình cờ thu hoạch được một quả có vị hồng thơm ngọt. Người này làm đơn xin cấp Bằng bảo hộ giống cây trồng mới. Đơn này có được chấp thuận không?',
    options: [
      'Được chấp thuận cấp bằng vì cây bưởi này cho ra quả có hình dáng mới lạ và độc đáo chưa từng xuất hiện trên thị trường.',
      'Không được chấp thuận vì vi phạm tính ổn định (chỉ là hiện tượng ngẫu nhiên duy nhất, không giữ được các biểu hiện tính trạng sau các vụ hoặc chu kỳ nhân giống kế tiếp).',
      'Được chuyển sang cấp Bằng độc quyền sáng chế giải pháp hữu ích thay vì cấp bằng bảo hộ giống cây trồng mới.',
      'Được Ủy ban nhân dân tỉnh cấp giấy chứng nhận nhãn hiệu tập thể đặc sản địa phương cho toàn bộ cây trong vườn.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Slide Chương 4 trang 12, 83 & Điều 162 Luật SHTT.',
    explanation: 'Tiêu chuẩn DUS bắt buộc giống cây phải có Tính ổn định (Stability): các tính trạng liên quan vẫn giữ được các biểu hiện như mô tả ban đầu sau mỗi vụ nhân giống. Biến dị ghép cành đơn lẻ không di truyền ổn định nên không đủ điều kiện bảo hộ.'
  },
  {
    id: 'q-ch4-08',
    chapterId: 'ch4',
    chapterTitle: 'Chương 4: Quyền đối với giống cây trồng',
    topic: 'Quyền tác giả giống cây trồng',
    type: 'multiple_choice',
    lawReference: 'Slide Chương 4 (trang 19, 85) & Điều 185, 191 Luật SHTT',
    title: 'Mức thù lao trả cho tác giả chọn tạo giống cây trồng',
    content: 'Trường hợp tác giả chọn tạo giống cây trồng không đồng thời là chủ sở hữu Bằng bảo hộ (làm việc theo hợp đồng giao việc), tác giả có quyền nhận mức thù lao tối thiểu theo luật định là bao nhiêu?',
    options: [
      '05% lợi nhuận thu được từ việc khai thác thương mại và 10% tổng số tiền nhận được từ các hợp đồng chuyển giao li-xăng giống cây.',
      '10% lợi nhuận trước thuế thu được từ việc sử dụng giống cây; và 15% tổng số tiền chủ bằng nhận được trong mỗi lần chuyển giao (hoặc 35% cho lần đầu tiên và duy nhất).',
      '20% doanh thu thuần từ hoạt động bán hạt giống cây trồng trên thị trường nội địa cho bà con nông dân địa phương.',
      'Được thanh toán một lần duy nhất theo định mức tiền lương cơ sở của cán bộ công chức nhà nước quy định tại thời điểm cấp bằng.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Slide Chương 4 trang 19, 85 & Điều 191 Luật SHTT.',
    explanation: 'Khoản 2 Điều 191 Luật SHTT quy định mức thù lao tối thiểu: 10% lợi nhuận trước thuế từ việc khai thác thương mại giống cây; 15% tổng số tiền nhận được từ mỗi lần chuyển giao quyền sử dụng (hoặc 35% cho lần chuyển giao đầu tiên và duy nhất).'
  },

  // =========================================================================
  // --- CHƯƠNG 5: BẢO VỆ QUYỀN VÀ XỬ LÝ HÀNH VI XÂM PHẠM ---
  // =========================================================================
  {
    id: 'q-ch5-01',
    chapterId: 'ch5',
    chapterTitle: 'Chương 5: Bảo vệ quyền và Xử lý hành vi xâm phạm',
    topic: 'Biện pháp dân sự & Tổn thất thực tế',
    type: 'multiple_choice',
    lawReference: 'Điều 204, 205 Luật SHTT',
    title: 'Căn cứ xác định tổn thất thực tế do hành vi xâm phạm quyền SHTT',
    content: 'Theo Điều 204 Luật SHTT, điều kiện nào sau đây KHÔNG PHẢI là căn cứ bắt buộc để xác định thiệt hại thực tế được bồi thường?',
    options: [
      'Thiệt hại thực tế (bao gồm thiệt hại vật chất hoặc tổn thất tinh thần) là có thực và thuộc về chính người bị xâm phạm.',
      'Người bị xâm phạm phải chứng minh doanh nghiệp của mình đã đăng ký kinh doanh ít nhất 5 năm trước thời điểm xảy ra xâm phạm.',
      'Người bị thiệt hại đã có khả năng thực tế đạt được khoản lợi ích kinh tế đó nếu không có hành vi xâm phạm của đối thủ.',
      'Hành vi xâm phạm quyền SHTT là nguyên nhân trực tiếp và duy nhất dẫn đến sự giảm sút, mất mát khoản lợi ích kinh tế đó.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điều 204 Luật SHTT và Điều 16 Nghị định 105/2006/NĐ-CP.',
    explanation: 'Điều 204 quy định 4 căn cứ: thiệt hại có thực, người bị hại có khả năng đạt lợi ích, có sự giảm sút lợi ích, và hành vi xâm phạm là nguyên nhân trực tiếp. Thời gian đăng ký kinh doanh không phải là điều kiện.'
  },
  {
    id: 'q-ch5-02',
    chapterId: 'ch5',
    chapterTitle: 'Chương 5: Bảo vệ quyền và Xử lý hành vi xâm phạm',
    topic: 'Tình huống bồi thường thiệt hại',
    type: 'essay',
    lawReference: 'Điều 205 Luật SHTT & Tình huống slide B14',
    title: 'Xác định các khoản bồi thường thiệt hại được Tòa án chấp thuận',
    content: 'Tình huống slide bài giảng:\nCông ty A sử dụng nhãn hiệu tương tự gây nhầm lẫn với nhãn hiệu đã được bảo hộ của Công ty B. Công ty B khởi kiện ra Tòa án và yêu cầu bồi thường các khoản sau:\n1. Chi phí giám định nhãn hiệu tại Viện Khoa học SHTT: 5 triệu đồng.\n2. Chi phí thuê dịch vụ pháp lý ngăn chặn thiệt hại: 20 triệu đồng.\n3. Chi phí thuê luật sư bảo vệ quyền lợi: 100 triệu đồng.\n4. Doanh thu bị giảm sút do hành vi thiệt hại: 500 triệu đồng.\n5. Tổn thất về cơ hội kinh doanh: 1 tỷ đồng.\n\nHỏi: Theo quy định của Luật SHTT, Tòa án sẽ xem xét chấp thuận những khoản yêu cầu bồi thường nào? Nêu rõ điều kiện để được chấp thuận từng khoản.',
    legalGround: 'Điều 205 Luật SHTT (Các căn cứ xác định mức bồi thường thiệt hại do xâm phạm quyền SHTT).',
    explanation: 'Khoản 1, 2, 3 (chi phí giám định 5tr, ngăn chặn 20tr, luật sư 100tr) chắc chắn được chấp thuận nếu có hóa đơn, hợp đồng hợp pháp. Khoản 4 (doanh thu sụt giảm 500tr) được chấp thuận nếu chứng minh được mối liên hệ trực tiếp giữa việc doanh thu giảm với hành vi xâm phạm của A. Khoản 5 (cơ hội kinh doanh 1 tỷ) rất khó chấp thuận trừ khi có bằng chứng trực tiếp về hợp đồng bị hủy bỏ do hành vi xâm phạm gây ra.',
    modelAnswer: 'Theo quy định tại Điều 205 Luật SHTT:\n1. Chi phí giám định (5 triệu) và chi phí dịch vụ ngăn chặn thiệt hại (20 triệu): Tòa án chấp thuận vì đây là các chi phí hợp lý để ngăn chặn và khắc phục thiệt hại.\n2. Chi phí thuê luật sư (100 triệu): Tòa án chấp thuận nếu có hợp đồng dịch vụ pháp lý và chứng từ thanh toán thực tế phù hợp theo quy định tại Điểm b Khoản 1 Điều 205.\n3. Doanh thu bị giảm sút (500 triệu): Tòa án xem xét chấp thuận nếu Công ty B chứng minh được mối quan hệ nhân quả trực tiếp giữa hành vi xâm phạm của bên A và sự sụt giảm doanh thu (loại trừ các yếu tố suy thoái thị trường, đối thủ khác).\n4. Tổn thất cơ hội kinh doanh (1 tỷ): Chỉ được chấp thuận nếu có bằng chứng xác thực chứng minh cơ hội kinh doanh cụ thể bị mất (như hợp đồng đã đàm phán bị đối tác hủy do nhãn hiệu bị vi phạm).',
    evaluationCriteria: {
      legalBasis: 'Viện dẫn chuẩn xác Điều 205 Luật SHTT về các khoản bồi thường vật chất và chi phí hợp lý thuê luật sư.',
      reasoning: 'Phân tích từng nhóm chi phí: chi phí thực tế có hóa đơn (giám định, luật sư) so với chi phí tổn thất gián tiếp đòi hỏi chứng minh mối liên hệ nhân quả trực tiếp.',
      conclusion: 'Xác định cụ thể khoản nào chắc chắn được chấp nhận và khoản nào cần cung cấp thêm chứng cứ chặt chẽ.'
    }
  },
  {
    id: 'q-ch5-03',
    chapterId: 'ch5',
    chapterTitle: 'Chương 5: Bảo vệ quyền và Xử lý hành vi xâm phạm',
    topic: 'Trách nhiệm đơn vị gia công bao bì',
    type: 'multiple_choice',
    lawReference: 'Slide B10 (trang 68-69) - Case Safoco gia công nhãn Bụi Tre',
    title: 'Trách nhiệm pháp lý của đơn vị gia công bao bì xâm phạm quyền SHTT',
    content: 'Công ty Safoco nhận hợp đồng gia công bánh tráng cho khách hàng với nhãn hiệu "Bụi Tre", có mẫu mã và hình ảnh tương tự gây nhầm lẫn với nhãn hiệu "Bánh tráng Mỹ Tho" đang được bảo hộ. Khi xảy ra tranh chấp, Safoco lập luận họ chỉ làm gia công theo mẫu của khách hàng nên không chịu trách nhiệm. Lập luận này đúng hay sai?',
    options: [
      'Đúng, người đặt hàng gia công phải chịu 100% trách nhiệm pháp lý bồi thường, đơn vị gia công chỉ là bên làm thuê đơn thuần nên được miễn trừ mọi trách nhiệm.',
      'Sai, đơn vị gia công sản xuất, đóng gói sản phẩm mang nhãn hiệu vi phạm vẫn cấu thành hành vi xâm phạm quyền SHCN liên đới; trước khi nhận gia công phải thẩm định pháp lý và yêu cầu khách hàng ký cam kết đảm bảo quyền SHTT.',
      'Đúng, vì đây là quyền tự do kinh doanh và cung cấp dịch vụ sản xuất hợp pháp của doanh nghiệp đã được ghi nhận trong Luật Doanh nghiệp hiện hành.',
      'Sai, Safoco sẽ bị cơ quan điều tra công an khởi tố hình sự ngay lập tức mà không cần cơ quan chức năng xem xét đến yếu tố lỗi cố ý hay vô ý của ban giám đốc.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Slide B10 trang 68 & Điều 124, Điều 129 Luật SHTT.',
    explanation: 'Theo Điều 124 và 129 Luật SHTT, hành vi sản xuất, đóng gói, gắn dấu hiệu trùng/tương tự lên bao bì hàng hóa đều là hành vi sử dụng nhãn hiệu. Do đó, đơn vị gia công vẫn bị coi là xâm phạm quyền nếu không kiểm tra tính hợp pháp của nhãn hiệu do khách hàng cung cấp.'
  },
  {
    id: 'q-ch5-04',
    chapterId: 'ch5',
    chapterTitle: 'Chương 5: Bảo vệ quyền và Xử lý hành vi xâm phạm',
    topic: 'Tội phạm hình sự SHTT',
    type: 'multiple_choice',
    lawReference: 'Điều 225, 226 Bộ luật Hình sự 2015 & Slide B1',
    title: 'Xử lý hình sự đối với hành vi xâm phạm quyền SHTT',
    content: 'Theo Bộ luật Hình sự 2015 (sửa đổi, bổ sung 2017), tội danh xâm phạm quyền tác giả, quyền liên quan (Điều 225) và tội xâm phạm quyền sở hữu công nghiệp (Điều 226) áp dụng đối với đối tượng nào?',
    options: [
      'Chỉ áp dụng truy cứu trách nhiệm hình sự đối với cá nhân, hoàn toàn không áp dụng đối với pháp nhân thương mại trong mọi trường hợp.',
      'Áp dụng truy cứu trách nhiệm hình sự đối với cả cá nhân và pháp nhân thương mại khi thực hiện hành vi với quy mô thương mại hoặc thu lợi bất chính lớn.',
      'Chỉ áp dụng hình phạt tù giam có thời hạn, tuyệt đối không áp dụng hình phạt tiền đối với các tội danh xâm phạm quyền sở hữu trí tuệ.',
      'Chỉ áp dụng khi giá trị hàng hóa xâm phạm được cơ quan giám định định giá từ 10 tỷ đồng trở lên và gây chết người.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điều 225, Điều 226 Bộ luật Hình sự 2015 & Slide B1.',
    explanation: 'BLHS 2015 lần đầu tiên quy định trách nhiệm hình sự của Pháp nhân thương mại đối với tội xâm phạm quyền tác giả, quyền liên quan (Đ225) và tội xâm phạm quyền SHCN (Đ226 đối với nhãn hiệu và chỉ dẫn địa lý) khi có yếu tố cố ý và quy mô thương mại.'
  },

  // =========================================================================
  // --- BỘ ĐỀ THI VÀ ĐÁP ÁN MÔN SỞ HỮU TRÍ TUỆ: PHẦN 1 - TRẮC NGHIỆM (30 CÂU) ---
  // =========================================================================
  {
    id: 'q-bode-tn-01',
    chapterId: 'ch1',
    chapterTitle: 'Chương 1: Quy định chung và Đối tượng bảo hộ SHTT',
    topic: 'Đối tượng bảo hộ quyền SHTT',
    type: 'multiple_choice',
    lawReference: 'Điều 3 Luật SHTT',
    title: 'Các nhóm đối tượng quyền sở hữu trí tuệ theo Luật SHTT',
    content: 'Theo Điều 3 Luật Sở hữu trí tuệ Việt Nam, đối tượng quyền sở hữu trí tuệ bao gồm những nhóm nào sau đây?',
    options: [
      'Chỉ bao gồm quyền tác giả đối với tác phẩm văn học, nghệ thuật và sáng chế khoa học kỹ thuật.',
      'Quyền tác giả và quyền liên quan; Quyền sở hữu công nghiệp; Quyền đối với giống cây trồng.',
      'Quyền tác giả, quyền phát minh sáng kiến và quyền đối với tài sản vật chất gắn liền.',
      'Quyền sở hữu công nghiệp, quyền sở hữu thương mại và quyền bảo hộ bí mật quốc gia.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điều 3 Luật Sở hữu trí tuệ 2005 (sửa đổi, bổ sung 2009, 2019, 2022).',
    explanation: 'Luật SHTT phân chia đối tượng bảo hộ thành 3 trụ cột rõ ràng: (1) Quyền tác giả và quyền liên quan đến quyền tác giả; (2) Quyền sở hữu công nghiệp; (3) Quyền đối với giống cây trồng.'
  },
  {
    id: 'q-bode-tn-02',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Căn cứ phát sinh Quyền tác giả',
    type: 'multiple_choice',
    lawReference: 'Khoản 1 Điều 6 Luật SHTT',
    title: 'Thời điểm xác lập quyền tác giả',
    content: 'Quyền tác giả đối với tác phẩm phát sinh kể từ thời điểm nào sau đây?',
    options: [
      'Kể từ ngày tác phẩm được cấp Giấy chứng nhận đăng ký quyền tác giả chính thức tại Cục Bản quyền tác giả thuộc Bộ Văn hóa Thể thao và Du lịch Việt Nam.',
      'Kể từ ngày tác phẩm được in ấn, phát hành thương mại và nộp lưu chiểu hợp pháp tại Cục Xuất bản, In và Phát hành theo đúng quy định của Luật Xuất bản.',
      'Kể từ khi tác phẩm được sáng tạo và được thể hiện dưới một hình thức vật chất nhất định, không phân biệt nội dung, chất lượng, hình thức, phương tiện, ngôn ngữ, đã công bố hay chưa công bố, đã đăng ký hay chưa đăng ký.',
      'Kể từ ngày tác phẩm được công bố công khai lần đầu tiên trước công chúng trên các kênh truyền hình trung ương hoặc các phương tiện truyền thông báo chí đại chúng.'
    ],
    correctOptionIndex: 2,
    legalGround: 'Khoản 1 Điều 6 Luật SHTT 2005 (sửa đổi, bổ sung 2022).',
    explanation: 'Quyền tác giả áp dụng nguyên tắc bảo hộ tự động (theo Công ước Berne). Quyền phát sinh ngay khi tác phẩm được định hình dưới hình thức vật chất nhất định mà không bắt buộc phải đăng ký hay công bố.'
  },
  {
    id: 'q-bode-tn-03',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Căn cứ xác lập Quyền SHCN',
    type: 'multiple_choice',
    lawReference: 'Khoản 3 Điều 6 Luật SHTT',
    title: 'Căn cứ xác lập quyền sở hữu công nghiệp đối với Sáng chế, Kiểu dáng, Nhãn hiệu',
    content: 'Quyền sở hữu công nghiệp đối với sáng chế, kiểu dáng công nghiệp, thiết kế bố trí, nhãn hiệu thông thường được xác lập trên cơ sở nào?',
    options: [
      'Thỏa thuận bằng văn bản có công chứng giữa các bên kinh doanh trong cùng lĩnh vực và khu vực thị trường liên quan.',
      'Quyết định cấp văn bằng bảo hộ của cơ quan nhà nước có thẩm quyền theo thủ tục đăng ký quy định tại Luật SHTT hoặc công nhận đăng ký quốc tế theo điều ước quốc tế mà CHXHCN Việt Nam là thành viên.',
      'Khai thác sử dụng thực tế liên tục trên thị trường trong thời hạn tối thiểu 03 năm mà không có tranh chấp khiếu nại.',
      'Quyết định thành lập doanh nghiệp và cấp Giấy chứng nhận đăng ký doanh nghiệp của Sở Kế hoạch và Đầu tư.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điểm a Khoản 3 Điều 6 Luật SHTT.',
    explanation: 'Đối với sáng chế, kiểu dáng công nghiệp, thiết kế bố trí và nhãn hiệu (trừ nhãn hiệu nổi tiếng), quyền sở hữu công nghiệp bắt buộc phải thông qua thủ tục đăng ký và dựa trên quyết định cấp văn bằng bảo hộ của Cục SHTT.'
  },
  {
    id: 'q-bode-tn-04',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Điều kiện bảo hộ Tác phẩm phái sinh',
    type: 'multiple_choice',
    lawReference: 'Khoản 2 Điều 14 Luật SHTT',
    title: 'Điều kiện tiên quyết để tác phẩm phái sinh được bảo hộ',
    content: 'Theo quy định của Luật SHTT, tác phẩm phái sinh chỉ được bảo hộ nếu đáp ứng điều kiện nào sau đây?',
    options: [
      'Phải được tác giả của tác phẩm gốc từ bỏ quyền tác giả bằng văn bản.',
      'Phải có độ dài hoặc quy mô lớn hơn tác phẩm gốc.',
      'Không gây phương hại đến quyền tác giả đối với tác phẩm được dùng để làm tác phẩm phái sinh.',
      'Phải nộp đơn đăng ký và được Cục Bản quyền tác giả phê duyệt kịch bản.'
    ],
    correctOptionIndex: 2,
    legalGround: 'Khoản 2 Điều 14 Luật SHTT.',
    explanation: 'Khoản 2 Điều 14 quy định rõ: "Tác phẩm phái sinh chỉ được bảo hộ quy định tại khoản 1 Điều này nếu không gây phương hại đến quyền tác giả đối với tác phẩm được dùng để làm tác phẩm phái sinh". Người làm tác phẩm phái sinh phải xin phép và trả thù lao cho chủ sở hữu tác phẩm gốc (trừ trường hợp làm tác phẩm phái sinh nhằm mục đích giảng dạy, nghiên cứu không thương mại theo ngoại lệ luật định).'
  },
  {
    id: 'q-bode-tn-05',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Đối tượng loại trừ quyền tác giả',
    type: 'multiple_choice',
    lawReference: 'Điều 15 Luật SHTT',
    title: 'Đối tượng KHÔNG thuộc phạm vi bảo hộ quyền tác giả',
    content: 'Đối tượng nào dưới đây KHÔNG thuộc phạm vi bảo hộ quyền tác giả theo Điều 15 Luật SHTT?',
    options: [
      'Tác phẩm văn học, khoa học, sách giáo khoa, giáo trình bài giảng và các tác phẩm khác được thể hiện dưới dạng chữ viết hoặc ký tự ghi âm ghi hình chuyên dụng.',
      'Tin tức thời sự thuần túy đưa tin; Văn bản quy phạm pháp luật, văn bản hành chính, văn bản khác thuộc lĩnh vực tư pháp và bản dịch chính thức của văn bản đó; Quy trình, hệ thống, phương pháp hoạt động, khái niệm, nguyên lý, số liệu.',
      'Tác phẩm âm nhạc, sân khấu, điện ảnh, tạo hình, mỹ thuật ứng dụng, nhiếp ảnh nghệ thuật, kiến trúc công trình, bản họa đồ, sơ đồ và bản đồ địa lý chuyên ngành.',
      'Chương trình phần mềm máy tính, sưu tập dữ liệu số, tác phẩm văn học nghệ thuật dân gian và các tác phẩm phái sinh được sáng tạo hợp pháp từ tác phẩm gốc.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điều 15 Luật SHTT 2005 (sửa đổi, bổ sung 2022).',
    explanation: 'Điều 15 quy định 3 nhóm đối tượng không thuộc phạm vi bảo hộ: (1) Tin tức thời sự thuần túy đưa tin; (2) Văn bản quy phạm pháp luật, văn bản hành chính, văn bản khác thuộc lĩnh vực tư pháp và bản dịch chính thức của văn bản đó; (3) Quy trình, hệ thống, phương pháp hoạt động, khái niệm, nguyên lý, số liệu.'
  },
  {
    id: 'q-bode-tn-06',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Thời hạn bảo hộ Quyền nhân thân',
    type: 'multiple_choice',
    lawReference: 'Điều 19 & Khoản 1 Điều 27 Luật SHTT',
    title: 'Thời hạn bảo hộ các quyền nhân thân của tác giả',
    content: 'Theo Luật SHTT, các quyền nhân thân nào của tác giả được bảo hộ vô thời hạn?',
    options: [
      'Quyền công bố tác phẩm hoặc cho phép người khác công bố tác phẩm; Quyền làm tác phẩm phái sinh; Quyền biểu diễn tác phẩm trước công chúng tại các sân khấu ca nhạc.',
      'Quyền đặt tên cho tác phẩm; Quyền đứng tên thật hoặc bút danh trên tác phẩm; được nêu tên thật hoặc bút danh khi tác phẩm được công bố, sử dụng; Quyền bảo vệ sự toàn vẹn của tác phẩm không cho người khác xuyên tạc, cắt xén hoặc sửa đổi.',
      'Quyền sao chép trực tiếp hoặc gián tiếp toàn bộ hoặc một phần tác phẩm; Quyền phân phối, nhập khẩu để phân phối đến công chúng bản gốc hoặc bản sao tác phẩm.',
      'Quyền phát sóng, truyền đạt tác phẩm đến công chúng bằng phương tiện hữu tuyến, vô tuyến, mạng thông tin điện tử hoặc bất kỳ phương tiện kỹ thuật số nào khác.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Khoản 1 Điều 27 kết hợp các khoản 1, 2, 4 Điều 19 Luật SHTT.',
    explanation: 'Theo Khoản 1 Điều 27, quyền nhân thân quy định tại các khoản 1, 2 và 4 Điều 19 (đặt tên cho tác phẩm, đứng tên thật/bút danh, bảo vệ sự toàn vẹn) được bảo hộ vô thời hạn. Riêng quyền công bố tác phẩm (Khoản 3 Điều 19) có thời hạn bảo hộ gắn liền với thời hạn bảo hộ của quyền tài sản.'
  },
  {
    id: 'q-bode-tn-07',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Thời hạn bảo hộ Tác phẩm điện ảnh, nhiếp ảnh',
    type: 'multiple_choice',
    lawReference: 'Điểm a Khoản 2 Điều 27 Luật SHTT',
    title: 'Thời hạn bảo hộ tác phẩm điện ảnh, nhiếp ảnh, mỹ thuật ứng dụng',
    content: 'Tác phẩm điện ảnh, nhiếp ảnh, mỹ thuật ứng dụng, tác phẩm khuyết danh có thời hạn bảo hộ quyền tài sản và quyền công bố là bao lâu?',
    options: [
      'Suốt cuộc đời tác giả và 50 năm tiếp theo năm tác giả chết; trường hợp đồng tác giả thì chấm dứt vào năm thứ 50 sau năm đồng tác giả cuối cùng chết.',
      '75 năm kể từ khi tác phẩm được công bố lần đầu; nếu chưa công bố trong thời hạn 25 năm kể từ khi định hình thì thời hạn là 100 năm kể từ khi tác phẩm được định hình.',
      '50 năm kể từ ngày tác phẩm được cấp Giấy chứng nhận đăng ký quyền tác giả tại cơ quan nhà nước có thẩm quyền.',
      'Vô thời hạn đối với cả quyền nhân thân và quyền tài sản nhằm bảo tồn di sản văn hóa và nghệ thuật quốc gia.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điểm a Khoản 2 Điều 27 Luật SHTT 2005 (sửa đổi, bổ sung 2022).',
    explanation: 'Theo Luật SHTT sửa đổi, tác phẩm điện ảnh, nhiếp ảnh, mỹ thuật ứng dụng, tác phẩm khuyết danh có thời hạn bảo hộ là 75 năm kể từ khi tác phẩm được công bố lần đầu. Đối với tác phẩm chưa được công bố trong thời hạn 25 năm kể từ khi tác phẩm được định hình thì thời hạn bảo hộ là 100 năm kể từ khi tác phẩm được định hình.'
  },
  {
    id: 'q-bode-tn-08',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Thời hạn bảo hộ Tác phẩm văn học, âm nhạc',
    type: 'multiple_choice',
    lawReference: 'Điểm b Khoản 2 Điều 27 Luật SHTT',
    title: 'Thời hạn bảo hộ quyền tác giả đối với tác phẩm không thuộc trường hợp đặc biệt',
    content: 'Tác phẩm văn học, tác phẩm âm nhạc của một tác giả cá nhân có thời hạn bảo hộ quyền tài sản như thế nào?',
    options: [
      'Chấm dứt ngay tại thời điểm tác giả qua đời và toàn bộ quyền tài sản thuộc về các đồng thừa kế theo di chúc.',
      '50 năm kể từ ngày tác phẩm được xuất bản, in ấn và phát hành lần đầu tiên trên thị trường sách báo toàn quốc.',
      'Suốt cuộc đời tác giả và 50 năm tiếp theo năm tác giả chết; trường hợp đồng tác giả thì chấm dứt vào năm thứ 50 sau năm đồng tác giả cuối cùng chết.',
      '75 năm kể từ ngày tác phẩm được cấp Giấy chứng nhận bản quyền chính thức tại Cục Bản quyền tác giả Việt Nam.'
    ],
    correctOptionIndex: 2,
    legalGround: 'Điểm b Khoản 2 Điều 27 Luật SHTT.',
    explanation: 'Thời hạn bảo hộ là suốt cuộc đời tác giả và 50 năm tiếp theo năm tác giả chết (tính đến 24 giờ ngày 31 tháng 12 của năm thứ 50 sau năm tác giả qua đời). Đối với tác phẩm đồng tác giả, thời hạn tính từ sau năm đồng tác giả cuối cùng chết.'
  },
  {
    id: 'q-bode-tn-09',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Đối tượng Quyền liên quan',
    type: 'multiple_choice',
    lawReference: 'Điều 16, Điều 17 Luật SHTT',
    title: 'Các đối tượng của Quyền liên quan đến quyền tác giả',
    content: 'Quyền liên quan đến quyền tác giả bảo hộ đối với những đối tượng nào sau đây?',
    options: [
      'Tác phẩm phái sinh; Tuyển tập, hợp tuyển các tác phẩm văn học dân gian; Cơ sở dữ liệu điện tử có bản quyền.',
      'Cuộc biểu diễn; Bản ghi âm, ghi hình; Chương trình phát sóng; Tín hiệu vệ tinh mang chương trình được mã hóa.',
      'Kiểu dáng công nghiệp; Nhãn hiệu hàng hóa và dịch vụ; Tên thương mại; Chỉ dẫn địa lý; Bí mật kinh doanh.',
      'Sáng chế kỹ thuật; Giải pháp hữu ích; Thiết kế bố trí mạch tích hợp bán dẫn; Giống cây trồng nông nghiệp mới.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điều 16 và Điều 17 Luật SHTT.',
    explanation: 'Theo Điều 16 và 17, đối tượng của quyền liên quan gồm: (1) Cuộc biểu diễn của người biểu diễn; (2) Bản ghi âm, ghi hình của nhà sản xuất; (3) Chương trình phát sóng của tổ chức phát sóng; (4) Tín hiệu vệ tinh mang chương trình được mã hóa.'
  },
  {
    id: 'q-bode-tn-10',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Điều kiện bảo hộ Sáng chế',
    type: 'multiple_choice',
    lawReference: 'Khoản 1 Điều 58 Luật SHTT',
    title: 'Ba điều kiện cấp Bằng độc quyền sáng chế',
    content: 'Sáng chế được bảo hộ dưới hình thức cấp Bằng độc quyền sáng chế nếu đáp ứng đầy đủ các điều kiện nào?',
    options: [
      'Có tính mới; Có tính ứng dụng cao; Có khả năng sinh lời lớn.',
      'Có tính mới; Có trình độ sáng tạo; Có khả năng áp dụng công nghiệp.',
      'Có tính mới; Đã được thử nghiệm lâm sàng thành công; Được cộng đồng khoa học tán thành.',
      'Không trùng lặp với tên thương mại; Có trình độ sáng tạo; Có tính mỹ thuật công nghiệp.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Khoản 1 Điều 58 Luật SHTT.',
    explanation: 'Sáng chế cấp Bằng độc quyền sáng chế phải thỏa mãn 3 điều kiện tích lũy: (1) Có tính mới (trên phạm vi toàn thế giới); (2) Có trình độ sáng tạo (không thể tạo ra một cách hiển nhiên đối với người có hiểu biết trung bình về lĩnh vực kỹ thuật tương ứng); (3) Có khả năng áp dụng công nghiệp (có thể chế tạo hoặc áp dụng lặp đi lặp lại với kết quả ổn định).'
  },
  {
    id: 'q-bode-tn-11',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Điều kiện bảo hộ Giải pháp hữu ích',
    type: 'multiple_choice',
    lawReference: 'Khoản 2 Điều 58 Luật SHTT',
    title: 'Điều kiện bảo hộ đối với Giải pháp hữu ích',
    content: 'Điểm khác biệt cơ bản về điều kiện bảo hộ giữa Giải pháp hữu ích so với Sáng chế là gì?',
    options: [
      'Giải pháp hữu ích không yêu cầu có tính mới trên thế giới, chỉ cần chưa từng xuất hiện trên thị trường Việt Nam.',
      'Giải pháp hữu ích không yêu cầu phải có trình độ sáng tạo (chỉ cần không phải là hiểu biết thông thường) nhưng vẫn phải có tính mới và khả năng áp dụng công nghiệp.',
      'Giải pháp hữu ích chỉ áp dụng cho cá nhân, tuyệt đối không cấp văn bằng bảo hộ cho các tổ chức hay doanh nghiệp thương mại.',
      'Giải pháp hữu ích không cần nộp đơn đăng ký tại Cục SHTT mà tự động phát sinh hiệu lực ngay sau khi hoàn thành chế tạo.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Khoản 2 Điều 58 Luật SHTT.',
    explanation: 'Khoản 2 Điều 58 quy định giải pháp hữu ích được cấp Bằng độc quyền giải pháp hữu ích nếu: (1) Có tính mới; (2) Không phải là hiểu biết thông thường; (3) Có khả năng áp dụng công nghiệp. Điểm cốt lõi là không đòi hỏi "trình độ sáng tạo" khắt khe như sáng chế.'
  },
  {
    id: 'q-bode-tn-12',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Thời hạn hiệu lực Bằng độc quyền sáng chế',
    type: 'multiple_choice',
    lawReference: 'Khoản 2 Điều 93 Luật SHTT',
    title: 'Thời hạn hiệu lực của Bằng độc quyền sáng chế',
    content: 'Bằng độc quyền sáng chế có hiệu lực trong thời hạn bao lâu và có được gia hạn không?',
    options: [
      'Có hiệu lực 10 năm kể từ ngày cấp bằng và được gia hạn 1 lần.',
      'Có hiệu lực từ ngày cấp và kéo dài đến hết 20 năm kể từ ngày nộp đơn, không được gia hạn.',
      'Có hiệu lực vĩnh viễn nếu nộp phí duy trì hàng năm.',
      'Có hiệu lực 25 năm kể từ ngày công bố đơn, được gia hạn thêm 5 năm nếu có thử nghiệm.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Khoản 2 Điều 93 Luật SHTT.',
    explanation: 'Theo Khoản 2 Điều 93: Bằng độc quyền sáng chế có hiệu lực từ ngày cấp và kéo dài đến hết 20 năm kể từ ngày nộp đơn (chủ bằng phải nộp lệ phí duy trì hiệu lực hàng năm). Hết 20 năm, sáng chế chấm dứt độc quyền và thuộc về công chúng.'
  },
  {
    id: 'q-bode-tn-13',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Thời hạn hiệu lực Giải pháp hữu ích',
    type: 'multiple_choice',
    lawReference: 'Khoản 3 Điều 93 Luật SHTT',
    title: 'Thời hạn hiệu lực của Bằng độc quyền giải pháp hữu ích',
    content: 'Bằng độc quyền giải pháp hữu ích có hiệu lực trong thời hạn bao lâu?',
    options: [
      '05 năm kể từ ngày nộp đơn hợp lệ và được phép gia hạn thêm 02 lần liên tiếp, mỗi lần gia hạn là 05 năm.',
      'Có hiệu lực từ ngày cấp và kéo dài đến hết 10 năm kể từ ngày nộp đơn, không được gia hạn.',
      '15 năm kể từ ngày cấp bằng bảo hộ chính thức và có thể gia hạn 01 lần duy nhất với thời hạn 05 năm.',
      '20 năm giống như Bằng độc quyền sáng chế và phải nộp phí duy trì hiệu lực văn bằng bảo hộ hàng năm.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Khoản 3 Điều 93 Luật SHTT.',
    explanation: 'Khoản 3 Điều 93 quy định: Bằng độc quyền giải pháp hữu ích có hiệu lực từ ngày cấp và kéo dài đến hết 10 năm kể từ ngày nộp đơn, không được gia hạn.'
  },
  {
    id: 'q-bode-tn-14',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Điều kiện bảo hộ Kiểu dáng công nghiệp',
    type: 'multiple_choice',
    lawReference: 'Điều 63 Luật SHTT',
    title: 'Ba điều kiện bảo hộ đối với Kiểu dáng công nghiệp',
    content: 'Kiểu dáng công nghiệp được bảo hộ nếu đáp ứng các điều kiện nào sau đây?',
    options: [
      'Có tính mới; Có tính độc đáo nghệ thuật; Có khả năng lưu giữ vĩnh viễn.',
      'Có tính mới; Có tính sáng tạo; Có khả năng áp dụng công nghiệp.',
      'Có màu sắc bắt mắt; Có hình khối 3 chiều; Không trùng với tên doanh nghiệp.',
      'Được thiết kế bởi kiến trúc sư có chứng chỉ hành nghề; Có tính mới.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điều 63 Luật SHTT.',
    explanation: 'Điều 63 quy định kiểu dáng công nghiệp được bảo hộ nếu đáp ứng: (1) Có tính mới; (2) Có tính sáng tạo; (3) Có khả năng áp dụng công nghiệp (dùng làm mẫu để chế tạo hàng loạt sản phẩm công nghiệp hoặc thủ công nghiệp).'
  },
  {
    id: 'q-bode-tn-15',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Thời hạn hiệu lực Kiểu dáng công nghiệp',
    type: 'multiple_choice',
    lawReference: 'Khoản 4 Điều 93 Luật SHTT',
    title: 'Thời hạn hiệu lực và khả năng gia hạn của Bằng độc quyền kiểu dáng công nghiệp',
    content: 'Bằng độc quyền kiểu dáng công nghiệp có hiệu lực bao lâu và được gia hạn tối đa mấy lần?',
    options: [
      'Hiệu lực 10 năm kể từ ngày nộp đơn hợp lệ, được gia hạn 01 lần duy nhất thêm 10 năm (tổng thời gian tối đa là 20 năm).',
      'Hiệu lực 5 năm kể từ ngày nộp đơn, có thể gia hạn 2 lần liên tiếp, mỗi lần 5 năm (tổng cộng tối đa 15 năm).',
      'Hiệu lực 03 năm kể từ ngày cấp văn bằng bảo hộ và được phép gia hạn không giới hạn số lần cho đến khi chấm dứt sản xuất.',
      'Hiệu lực 07 năm kể từ ngày nộp đơn đầu tiên và không được phép gia hạn trong bất kỳ trường hợp nào.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Khoản 4 Điều 93 Luật SHTT.',
    explanation: 'Khoản 4 Điều 93 quy định: Bằng độc quyền kiểu dáng công nghiệp có hiệu lực từ ngày cấp và kéo dài đến hết 05 năm kể từ ngày nộp đơn, có thể gia hạn 02 lần liên tiếp, mỗi lần 05 năm (tối đa là 15 năm).'
  },
  {
    id: 'q-bode-tn-16',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Dấu hiệu loại trừ không được bảo hộ Nhãn hiệu',
    type: 'multiple_choice',
    lawReference: 'Điều 73 Luật SHTT',
    title: 'Dấu hiệu không được bảo hộ với danh nghĩa nhãn hiệu',
    content: 'Dấu hiệu nào sau đây bị LOẠI TRỪ và không được bảo hộ với danh nghĩa nhãn hiệu?',
    options: [
      'Hình vẽ cách điệu hoặc từ ngữ tự đặt không có nghĩa trong từ điển tiếng Việt hay bất kỳ ngôn ngữ nước ngoài nào.',
      'Dấu hiệu trùng hoặc tương tự đến mức gây nhầm lẫn với Quốc kỳ, Quốc huy của các nước; biểu tượng, cờ, huy hiệu, tên viết tắt của cơ quan nhà nước, tổ chức chính trị - xã hội.',
      'Sự kết hợp giữa hình ảnh con vật cách điệu và chữ viết Latinh đã qua xử lý đồ họa mang tính nghệ thuật cao.',
      'Nhãn hiệu âm thanh có thể thể hiện dưới dạng đồ họa nốt nhạc hoặc đoạn trích âm thanh ngắn độc đáo.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Khoản 1 Điều 73 Luật SHTT.',
    explanation: 'Điều 73 quy định dấu hiệu không được bảo hộ nhãn hiệu bao gồm dấu hiệu trùng hoặc tương tự gây nhầm lẫn với Quốc kỳ, Quốc huy, biểu tượng, tên viết tắt của cơ quan, tổ chức chính trị, dấu hiệu làm hiểu sai lệch về nguồn gốc, tính chất hàng hóa...'
  },
  {
    id: 'q-bode-tn-17',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Thời hạn hiệu lực Giấy chứng nhận đăng ký nhãn hiệu',
    type: 'multiple_choice',
    lawReference: 'Khoản 6 Điều 93 Luật SHTT',
    title: 'Thời hạn hiệu lực và gia hạn của Giấy chứng nhận đăng ký nhãn hiệu',
    content: 'Giấy chứng nhận đăng ký nhãn hiệu có hiệu lực trong bao lâu và có thể gia hạn như thế nào?',
    options: [
      'Hiệu lực 20 năm kể từ ngày nộp đơn hợp lệ và không được phép gia hạn thời gian bảo hộ dưới bất kỳ hình thức nào.',
      'Hiệu lực từ ngày cấp đến hết 10 năm kể từ ngày nộp đơn, có thể gia hạn nhiều lần liên tiếp, mỗi lần 10 năm (không giới hạn số lần).',
      'Hiệu lực 05 năm kể từ ngày nộp đơn và chỉ được gia hạn tối đa 02 lần liên tiếp, mỗi lần gia hạn là 05 năm.',
      'Hiệu lực vĩnh viễn ngay từ lần cấp đầu tiên nếu chủ sở hữu duy trì hoạt động sản xuất kinh doanh liên tục.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Khoản 6 Điều 93 Luật SHTT.',
    explanation: 'Giấy chứng nhận đăng ký nhãn hiệu có hiệu lực từ ngày cấp đến hết 10 năm kể từ ngày nộp đơn, có thể gia hạn nhiều lần liên tiếp, mỗi lần 10 năm. Đây là đối tượng SHCN duy nhất có thể được bảo hộ không giới hạn thời gian thông qua việc gia hạn liên tục.'
  },
  {
    id: 'q-bode-tn-18',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Căn cứ xác lập quyền đối với Nhãn hiệu nổi tiếng',
    type: 'multiple_choice',
    lawReference: 'Điểm a Khoản 3 Điều 6 & Điều 75 Luật SHTT',
    title: 'Cơ chế xác lập quyền đối với Nhãn hiệu nổi tiếng',
    content: 'Quyền sở hữu công nghiệp đối với Nhãn hiệu nổi tiếng được xác lập dựa trên căn cứ nào?',
    options: [
      'Bắt buộc phải có Giấy chứng nhận đăng ký nhãn hiệu nổi tiếng do Bộ Khoa học và Công nghệ thẩm định và cấp văn bằng.',
      'Xác lập trên cơ sở sử dụng thực tế, không phụ thuộc vào thủ tục đăng ký; được bảo hộ vượt khỏi phạm vi nhóm hàng hóa/dịch vụ đăng ký nếu có nguy cơ làm giảm tính phân biệt.',
      'Chỉ được xác lập khi nhãn hiệu đó được Đại hội đồng Tổ chức Sở hữu Trí tuệ Thế giới (WIPO) bỏ phiếu công nhận chính thức.',
      'Xác lập theo thứ tự nộp đơn đầu tiên tại Cục SHTT Việt Nam và phải đạt doanh thu hàng năm từ 1.000 tỷ đồng trở lên.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điểm a Khoản 3 Điều 6 và Điều 75 Luật SHTT.',
    explanation: 'Quyền đối với nhãn hiệu nổi tiếng được xác lập trên cơ sở thực tiễn sử dụng rộng rãi, uy tín mà không bắt buộc phải đăng ký (Điều 6 Khoản 3 Điểm a). Nhãn hiệu nổi tiếng được bảo vệ mạnh hơn nhãn hiệu thông thường, kể cả đối với hàng hóa không cùng loại.'
  },
  {
    id: 'q-bode-tn-19',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Điều kiện bảo hộ Tên thương mại',
    type: 'multiple_choice',
    lawReference: 'Điều 76, Điều 78 Luật SHTT',
    title: 'Điều kiện bảo hộ đối với Tên thương mại',
    content: 'Tên thương mại được bảo hộ nếu đáp ứng điều kiện nào sau đây?',
    options: [
      'Phải chứa đựng tối thiểu 03 từ đơn có nghĩa và bắt buộc phải có logo biểu trưng đã đăng ký bản quyền đính kèm theo.',
      'Có khả năng phân biệt chủ thể kinh doanh mang tên thương mại đó với chủ thể kinh doanh khác trong cùng lĩnh vực và khu vực kinh doanh.',
      'Phải được cấp Giấy chứng nhận tên thương mại tại Cục Sở hữu trí tuệ sau quy trình thẩm định hình thức và nội dung.',
      'Phải trùng khớp hoàn toàn với tên tác phẩm văn học nổi tiếng đã được bảo hộ quyền tác giả theo quy định của pháp luật.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điều 76 và Điều 78 Luật SHTT.',
    explanation: 'Điều 76 và 78 quy định điều kiện bảo hộ tên thương mại là có khả năng phân biệt chủ thể kinh doanh mang tên đó với các chủ thể khác trong cùng lĩnh vực và khu vực kinh doanh (không trùng hoặc tương tự gây nhầm lẫn).'
  },
  {
    id: 'q-bode-tn-20',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Căn cứ xác lập quyền đối với Tên thương mại',
    type: 'multiple_choice',
    lawReference: 'Điểm b Khoản 3 Điều 6 Luật SHTT',
    title: 'Cơ chế xác lập quyền đối với Tên thương mại',
    content: 'Quyền sở hữu công nghiệp đối với Tên thương mại được xác lập theo cơ chế nào?',
    options: [
      'Phải nộp đơn đăng ký hợp lệ và được Cục Sở hữu trí tuệ cấp Bằng bảo hộ tên thương mại theo quy trình thẩm định luật định.',
      'Xác lập trên cơ sở sử dụng hợp pháp tên thương mại đó trong hoạt động kinh doanh thực tế mà không cần làm thủ tục đăng ký tại Cục SHTT.',
      'Xác lập ngay tại thời điểm người đại diện doanh nghiệp nộp hồ sơ xin cấp mã số thuế tại Chi cục Thuế địa phương.',
      'Xác lập sau khi doanh nghiệp đăng thông báo công khai trên báo trung ương liên tiếp trong 03 kỳ báo theo luật định.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điểm b Khoản 3 Điều 6 Luật SHTT.',
    explanation: 'Quyền sở hữu công nghiệp đối với tên thương mại được xác lập trên cơ sở thực tiễn sử dụng hợp pháp tên thương mại đó tương ứng với khu vực và lĩnh vực kinh doanh mà không phụ thuộc vào thủ tục đăng ký văn bằng tại Cục SHTT.'
  },
  {
    id: 'q-bode-tn-21',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Điều kiện bảo hộ Chỉ dẫn địa lý',
    type: 'multiple_choice',
    lawReference: 'Điều 79 Luật SHTT',
    title: 'Điều kiện bảo hộ đối với Chỉ dẫn địa lý',
    content: 'Chỉ dẫn địa lý được bảo hộ nếu đáp ứng các điều kiện nào sau đây?',
    options: [
      'Sản phẩm mang chỉ dẫn địa lý có nguồn gốc từ khu vực tương ứng; Có danh tiếng, chất lượng hoặc đặc tính chủ yếu do điều kiện địa lý của khu vực đó quyết định.',
      'Khu vực địa lý phải có diện tích canh tác tối thiểu từ 1.000 ha trở lên và có ranh giới tự nhiên giáp biển hoặc giáp biên giới quốc gia.',
      'Doanh nghiệp nộp đơn độc quyền sở hữu mảnh đất canh tác nông nghiệp tại khu vực đó và có giấy chứng nhận quyền sử dụng đất.',
      'Sản phẩm phải được xuất khẩu đi tối thiểu 05 quốc gia phát triển và đạt các chứng nhận an toàn thực phẩm quốc tế khắt khe.'
    ],
    correctOptionIndex: 0,
    legalGround: 'Điều 79 Luật SHTT.',
    explanation: 'Điều 79 quy định điều kiện bảo hộ chỉ dẫn địa lý: (1) Sản phẩm mang chỉ dẫn địa lý có nguồn gốc địa lý từ khu vực, địa phương, vùng lãnh thổ tương ứng; (2) Có danh tiếng, chất lượng hoặc đặc tính chủ yếu do điều kiện địa lý (tự nhiên và con người) của khu vực, địa phương, vùng lãnh thổ đó quyết định.'
  },
  {
    id: 'q-bode-tn-22',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Chủ sở hữu Chỉ dẫn địa lý tại Việt Nam',
    type: 'multiple_choice',
    lawReference: 'Khoản 4 Điều 121 Luật SHTT',
    title: 'Chủ thể nắm quyền sở hữu đối với Chỉ dẫn địa lý tại Việt Nam',
    content: 'Theo Luật SHTT Việt Nam, quyền sở hữu đối với chỉ dẫn địa lý thuộc về chủ thể nào?',
    options: [
      'Doanh nghiệp đầu tiên phát hiện ra quy trình sản xuất đặc sản truyền thống và có công thương mại hóa trên thị trường.',
      'Hội đồng quản trị của Hợp tác xã nông nghiệp địa phương nơi đang trực tiếp tổ chức canh tác và thu hoạch sản phẩm.',
      'Nhà nước Việt Nam (Nhà nước trao quyền sử dụng cho tổ chức, cá nhân tiến hành sản xuất sản phẩm tại địa phương tương ứng).',
      'Ủy ban nhân dân cấp huyện nơi có ranh giới địa lý sản xuất sản phẩm đặc sản mang tên chỉ dẫn địa lý tương ứng.'
    ],
    correctOptionIndex: 2,
    legalGround: 'Khoản 4 Điều 121 Luật SHTT.',
    explanation: 'Khoản 4 Điều 121 quy định: "Quyền sở hữu chỉ dẫn địa lý của Việt Nam thuộc về Nhà nước. Nhà nước trao quyền sử dụng chỉ dẫn địa lý cho tổ chức, cá nhân tiến hành việc sản xuất sản phẩm mang chỉ dẫn địa lý tại địa phương tương ứng và đưa sản phẩm đó ra thị trường".'
  },
  {
    id: 'q-bode-tn-23',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Thời hạn hiệu lực Giấy chứng nhận Chỉ dẫn địa lý',
    type: 'multiple_choice',
    lawReference: 'Khoản 7 Điều 93 Luật SHTT',
    title: 'Thời hạn hiệu lực của Giấy chứng nhận đăng ký chỉ dẫn địa lý',
    content: 'Giấy chứng nhận đăng ký chỉ dẫn địa lý có thời hạn hiệu lực là bao lâu?',
    options: [
      '10 năm kể từ ngày nộp đơn.',
      '20 năm và phải gia hạn định kỳ.',
      'Có hiệu lực vô thời hạn kể từ ngày cấp.',
      '50 năm tính từ ngày có quyết định công nhận làng nghề truyền thống.'
    ],
    correctOptionIndex: 2,
    legalGround: 'Khoản 7 Điều 93 Luật SHTT.',
    explanation: 'Khoản 7 Điều 93 quy định rõ: Giấy chứng nhận đăng ký chỉ dẫn địa lý có hiệu lực vô thời hạn kể từ ngày cấp (vì danh tiếng và điều kiện tự nhiên, truyền thống văn hóa của vùng đất gắn liền với lịch sử và tồn tại lâu dài).'
  },
  {
    id: 'q-bode-tn-24',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Điều kiện bảo hộ Bí mật kinh doanh',
    type: 'multiple_choice',
    lawReference: 'Điều 84 Luật SHTT',
    title: 'Ba điều kiện bảo hộ đối với Bí mật kinh doanh',
    content: 'Thông tin được bảo hộ dưới danh nghĩa Bí mật kinh doanh nếu đáp ứng đầy đủ các điều kiện nào?',
    options: [
      'Được viết hoàn toàn bằng hệ thống mật mã chuyên dụng; Do đích thân tổng giám đốc doanh nghiệp bảo mật lưu giữ; Đã đăng ký hồ sơ lưu trữ với cơ quan công an địa phương.',
      'Không phải là hiểu biết thông thường và không dễ dàng có được; Khi được sử dụng trong kinh doanh sẽ tạo cho người nắm giữ lợi thế hơn người không nắm giữ; Được chủ sở hữu bảo mật bằng các biện pháp cần thiết để thông tin đó không bị bộc lộ và không dễ dàng tiếp cận được.',
      'Là bí quyết làng nghề truyền thống được truyền miệng qua 03 thế hệ gia đình trở lên; Tuyệt đối chưa từng chia sẻ cho bất kỳ nhân viên hợp đồng hay học việc nào.',
      'Đã được nộp hồ sơ niêm phong bảo mật lưu giữ trong kho lưu trữ bí mật của Cục Bản quyền tác giả thuộc Bộ Văn hóa Thể thao Du lịch trước khi đưa vào sản xuất.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điều 84 Luật SHTT.',
    explanation: 'Điều 84 quy định 3 điều kiện tích lũy: (1) Tính bí mật (không phải là hiểu biết thông thường và không dễ dàng có được); (2) Tính giá trị thương mại (tạo lợi thế cạnh tranh); (3) Có biện pháp bảo mật cần thiết từ chủ sở hữu (hợp đồng NDA, phân quyền bảo mật, két sắt, tường lửa).'
  },
  {
    id: 'q-bode-tn-25',
    chapterId: 'ch4',
    chapterTitle: 'Chương 4: Quyền đối với Giống cây trồng',
    topic: 'Điều kiện bảo hộ Giống cây trồng',
    type: 'multiple_choice',
    lawReference: 'Điều 158 Luật SHTT',
    title: 'Điều kiện chung đối với giống cây trồng được bảo hộ',
    content: 'Theo Điều 158 Luật SHTT, giống cây trồng được bảo hộ phải đáp ứng các điều kiện nào?',
    options: [
      'Cho năng suất cao hơn giống cũ tối thiểu 20%; Chống chịu sâu bệnh tốt.',
      'Tính mới, Tính khác biệt, Tính đồng nhất, Tính ổn định và có Tên phù hợp.',
      'Phải là giống cây biến đổi gen đã qua khảo nghiệm an toàn sinh học.',
      'Được gieo trồng phổ biến trên toàn bộ 63 tỉnh thành Việt Nam.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điều 158 Luật SHTT (Công ước UPOV 1991).',
    explanation: 'Điều 158 quy định giống cây trồng được bảo hộ là giống cây trồng được chọn tạo hoặc phát hiện và phát triển, có tính mới, tính khác biệt, tính đồng nhất, tính ổn định (tiêu chuẩn DUS) và có tên phù hợp.'
  },
  {
    id: 'q-bode-tn-26',
    chapterId: 'ch4',
    chapterTitle: 'Chương 4: Quyền đối với Giống cây trồng',
    topic: 'Thời hạn bảo hộ Giống cây thân gỗ',
    type: 'multiple_choice',
    lawReference: 'Khoản 2 Điều 169 Luật SHTT',
    title: 'Thời hạn bảo hộ đối với giống cây thân gỗ và cây leo thân gỗ',
    content: 'Bằng bảo hộ giống cây trồng đối với giống cây thân gỗ và giống cây leo thân gỗ có hiệu lực trong bao lâu?',
    options: [
      '20 năm kể từ ngày cấp bằng.',
      '25 năm kể từ ngày cấp bằng bảo hộ.',
      '30 năm kể từ ngày nộp đơn.',
      'Suốt thời gian cây còn sống và cho thu hoạch.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Khoản 2 Điều 169 Luật SHTT.',
    explanation: 'Theo Khoản 2 Điều 169: Bằng bảo hộ giống cây trồng có hiệu lực từ ngày cấp đến hết 25 năm đối với giống cây thân gỗ và giống cây leo thân gỗ (do chu kỳ sinh trưởng, ra hoa kết trái của cây gỗ dài hơn nhiều so với cây hoa màu thông thường).'
  },
  {
    id: 'q-bode-tn-27',
    chapterId: 'ch4',
    chapterTitle: 'Chương 4: Quyền đối với Giống cây trồng',
    topic: 'Thời hạn bảo hộ Giống cây trồng khác',
    type: 'multiple_choice',
    lawReference: 'Khoản 2 Điều 169 Luật SHTT',
    title: 'Thời hạn bảo hộ đối với các giống cây trồng khác (lúa, ngô, đậu, hoa...)',
    content: 'Bằng bảo hộ giống cây trồng đối với các giống cây trồng khác (không phải cây thân gỗ) có hiệu lực trong bao lâu?',
    options: [
      '10 năm kể từ ngày nộp đơn.',
      '15 năm kể từ ngày cấp bằng.',
      '20 năm kể từ ngày cấp bằng bảo hộ.',
      '50 năm kể từ ngày thu hoạch vụ đầu tiên.'
    ],
    correctOptionIndex: 2,
    legalGround: 'Khoản 2 Điều 169 Luật SHTT.',
    explanation: 'Theo Khoản 2 Điều 169: Bằng bảo hộ giống cây trồng có hiệu lực từ ngày cấp đến hết 20 năm đối với các giống cây trồng khác.'
  },
  {
    id: 'q-bode-tn-28',
    chapterId: 'ch5',
    chapterTitle: 'Chương 5: Bảo vệ quyền và Xử lý hành vi xâm phạm',
    topic: 'Biện pháp dân sự của Tòa án',
    type: 'multiple_choice',
    lawReference: 'Điều 202 Luật SHTT',
    title: 'Các biện pháp dân sự Tòa án áp dụng xử lý xâm phạm quyền SHTT',
    content: 'Theo Điều 202 Luật SHTT, Tòa án áp dụng các biện pháp dân sự nào sau đây để xử lý hành vi xâm phạm quyền SHTT?',
    options: [
      'Phạt tiền nộp vào ngân sách nhà nước tối đa 500 triệu đồng và tước quyền kinh doanh các ngành nghề đầu tư kinh doanh có điều kiện trong thời hạn 02 năm liên tiếp.',
      'Buộc chấm dứt hành vi xâm phạm; Buộc xin lỗi, cải chính công khai; Buộc thực hiện nghĩa vụ dân sự; Buộc bồi thường thiệt hại; Buộc tiêu hủy hoặc buộc phân phối/đưa vào sử dụng không nhằm mục đích thương mại đối với hàng hóa giả mạo, nguyên liệu, vật liệu, phương tiện dùng để sản xuất hàng hóa xâm phạm.',
      'Tịch thu toàn bộ giấy phép đăng ký kinh doanh thành lập doanh nghiệp và niêm phong cưỡng chế vĩnh viễn toàn bộ nhà xưởng sản xuất của bên có hành vi xâm phạm quyền.',
      'Cấm xuất cảnh vĩnh viễn khỏi lãnh thổ Việt Nam đối với người đại diện theo pháp luật và các cổ đông sáng lập của doanh nghiệp có hành vi vi phạm quyền sở hữu trí tuệ.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điều 202 Luật SHTT.',
    explanation: 'Điều 202 quy định 5 biện pháp dân sự: (1) Buộc chấm dứt hành vi; (2) Buộc xin lỗi, cải chính công khai; (3) Buộc thực hiện nghĩa vụ dân sự; (4) Buộc bồi thường thiệt hại; (5) Buộc tiêu hủy hoặc buộc đưa vào sử dụng không nhằm mục đích thương mại hàng hóa giả mạo SHTT.'
  },
  {
    id: 'q-bode-tn-29',
    chapterId: 'ch5',
    chapterTitle: 'Chương 5: Bảo vệ quyền và Xử lý hành vi xâm phạm',
    topic: 'Xác định mức bồi thường thiệt hại',
    type: 'multiple_choice',
    lawReference: 'Điều 205 Luật SHTT',
    title: 'Căn cứ xác định mức bồi thường thiệt hại vật chất do xâm phạm quyền SHTT',
    content: 'Khi nguyên đơn yêu cầu bồi thường thiệt hại vật chất theo Điều 205 Luật SHTT mà không thể xác định được mức bồi thường theo tổn thất thực tế hoặc giá chuyển giao li-xăng, Tòa án có quyền ấn định mức bồi thường như thế nào?',
    options: [
      'Tòa án sẽ bác toàn bộ yêu cầu khởi kiện và không công nhận bất kỳ khoản bồi thường nào của nguyên đơn do thiếu chứng từ.',
      'Tòa án ấn định mức bồi thường thiệt hại tùy thuộc vào mức độ tổn thất nhưng không quá 500 triệu đồng.',
      'Tòa án buộc bên xâm phạm bồi thường khoản tiền cố định gấp 10 lần vốn điều lệ đăng ký kinh doanh của công ty vi phạm.',
      'Tòa án chuyển toàn bộ hồ sơ vụ việc sang cơ quan điều tra hình sự để tiến hành kê biên, phát mại tài sản của bị đơn.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điểm c Khoản 1 Điều 205 Luật SHTT.',
    explanation: 'Theo Điểm c Khoản 1 Điều 205: Trong trường hợp không thể xác định được mức bồi thường thiệt hại về vật chất theo các căn cứ quy định tại điểm a và điểm b khoản này thì mức bồi thường thiệt hại do Tòa án ấn định tùy thuộc vào mức độ tổn thất nhưng không quá 500 triệu đồng.'
  },
  {
    id: 'q-bode-tn-30',
    chapterId: 'ch5',
    chapterTitle: 'Chương 5: Bảo vệ quyền và Xử lý hành vi xâm phạm',
    topic: 'Trách nhiệm hình sự về SHTT',
    type: 'multiple_choice',
    lawReference: 'Điều 225 & Điều 226 Bộ luật Hình sự 2015',
    title: 'Các hành vi xâm phạm quyền SHTT bị xử lý hình sự theo BLHS 2015',
    content: 'Theo Bộ luật Hình sự 2015 (sửa đổi, bổ sung 2017), những hành vi xâm phạm quyền SHTT nào cấu thành tội phạm hình sự?',
    options: [
      'Mọi hành vi xâm phạm quyền SHTT bất kể tính chất, quy mô vi phạm và mức độ thiệt hại kinh tế thực tế gây ra cho nạn nhân.',
      'Tội xâm phạm quyền tác giả, quyền liên quan (Điều 225) và Tội xâm phạm quyền sở hữu công nghiệp đối với Nhãn hiệu và Chỉ dẫn địa lý (Điều 226) thực hiện với quy mô thương mại hoặc thu lợi bất chính theo luật định.',
      'Hành vi sao chép sáng chế công nghệ cao và đánh cắp bí mật kinh doanh bí mật của doanh nghiệp đối thủ cạnh tranh.',
      'Hành vi sử dụng trùng tên thương mại của doanh nghiệp khác trên cùng địa bàn tỉnh/thành phố gây nhầm lẫn cho người tiêu dùng.'
    ],
    correctOptionIndex: 1,
    legalGround: 'Điều 225 và Điều 226 Bộ luật Hình sự 2015 (sửa đổi, bổ sung 2017).',
    explanation: 'Pháp luật hình sự Việt Nam hiện hành chỉ hình sự hóa: (1) Tội xâm phạm quyền tác giả, quyền liên quan (Điều 225); (2) Tội xâm phạm quyền sở hữu công nghiệp ĐỐI VỚI NHÃN HIỆU VÀ CHỈ DẪN ĐỊA LÝ (Điều 226). Các đối tượng khác như sáng chế, kiểu dáng, tên thương mại, bí mật kinh doanh không bị truy cứu trách nhiệm hình sự mà chỉ giải quyết bằng biện pháp dân sự hoặc hành chính.'
  },

  // =========================================================================
  // --- BỘ ĐỀ THI: PHẦN 1 (TIẾP THEO) - TRẮC NGHIỆM TỪ CÂU 31 ĐẾN 100 ---
  // =========================================================================
  ...BODE_TN_31_TO_65,
  ...BODE_TN_66_TO_100,

  // =========================================================================
  // --- BỘ ĐỀ THI: PHẦN 2 - BÀI TẬP TÌNH HUỐNG TỰ LUẬN THỰC TIỄN (5 CÂU) ---
  // =========================================================================
  {
    id: 'q-bode-th-01',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Tranh chấp Hợp đồng biên kịch & Tác phẩm phái sinh',
    type: 'essay',
    lawReference: 'Điều 14, 19, 20, 28, 38 Luật SHTT & Nghị định 17/2023/NĐ-CP',
    title: 'Tình huống 1: Tranh chấp bản quyền chuyển thể kịch bản phim truyền hình giữa Tác giả và Hãng sản xuất',
    content: 'TÌNH HUỐNG PHÁP LÝ:\nNhà văn A là tác giả của cuốn tiểu thuyết nổi tiếng "Mùa Hoa Rơi". Năm 2022, Nhà văn A ký hợp đồng bằng văn bản cho phép Hãng phim B chuyển thể tiểu thuyết thành kịch bản phim truyền hình dài tập (30 tập). Hợp đồng quy định Hãng phim B trả thù lao 300 triệu đồng cho A và Hãng phim B được toàn quyền sản xuất và phát sóng bộ phim trên truyền hình.\nTuy nhiên, sau khi hoàn thành sản xuất:\n1. Hãng phim B đã tự ý thay đổi tên các nhân vật chính và thay đổi hoàn toàn cái kết (từ kết thúc bi kịch sang kết thúc có hậu trái ngược với tinh thần tác phẩm gốc) mà không hỏi ý kiến nhà văn A.\n2. Trong phần giới thiệu đầu phim (credits), Hãng phim B chỉ ghi tên đạo diễn và nhà biên kịch chuyển thể, hoàn toàn không đề cập đến việc bộ phim được chuyển thể từ tiểu thuyết "Mùa Hoa Rơi" của Nhà văn A.\n3. Hãng phim B sau đó đã ký hợp đồng bán bản quyền phát sóng bộ phim này cho nền tảng xem phim trực tuyến xuyên biên giới NetX để thu về 2 tỷ đồng mà không chia sẻ thêm bất kỳ khoản tiền nào cho Nhà văn A.\n\nYÊU CẦU PHÂN TÍCH:\nCăn cứ quy định của Luật Sở hữu trí tuệ hiện hành:\na) Hành vi tự ý thay đổi tên nhân vật và cái kết tác phẩm của Hãng phim B có vi phạm quyền nhân thân của Nhà văn A không? Giải thích rõ cơ sở pháp lý.\nb) Việc Hãng phim B không ghi tên Nhà văn A trong phần credits có vi phạm quyền tác giả không? Thuộc nhóm quyền nào?\nc) Nhà văn A có quyền yêu cầu Hãng phim B chia sẻ khoản lợi nhuận từ hợp đồng bán phim cho nền tảng trực tuyến NetX hay không? Vì sao?',
    modelAnswer: 'BÀI GIẢI MẪU & LẬP LUẬN PHÁP LÝ CHI TIẾT:\n\na) Về hành vi tự ý sửa đổi tên nhân vật và cái kết tác phẩm:\n- Căn cứ Khoản 4 Điều 19 Luật SHTT (sửa đổi, bổ sung 2022): Tác giả có quyền "Bảo vệ sự toàn vẹn của tác phẩm không cho người khác xuyên tạc; không cho người khác sửa đổi, cắt xén tác phẩm dưới bất kỳ hình thức nào gây phương hại đến danh dự và uy tín của tác giả".\n- Khoản 2 Điều 14 Luật SHTT quy định: "Tác phẩm phái sinh chỉ được bảo hộ nếu không gây phương hại đến quyền tác giả đối với tác phẩm được dùng để làm tác phẩm phái sinh".\n- Mặc dù hợp đồng cho phép chuyển thể, nhưng việc chuyển thể không đồng nghĩa với quyền tùy tiện bóp méo, xuyên tạc thông điệp, hình tượng nhân vật và tư tưởng cốt lõi của tác phẩm gốc. Việc Hãng phim B tự ý thay đổi hoàn toàn kết cục trái ngược với ý chí tác giả mà không có sự thỏa thuận/đồng ý bằng văn bản của tác giả A đã xâm phạm quyền bảo vệ sự toàn vẹn tác phẩm (Khoản 4 Điều 19) và cấu thành hành vi xâm phạm quyền tác giả theo Khoản 4 Điều 28 Luật SHTT.\n\nb) Về việc không ghi tên Nhà văn A trên phần credits phim:\n- Căn cứ Khoản 2 Điều 19 Luật SHTT: Quyền "Đứng tên thật hoặc bút danh trên tác phẩm; được nêu tên thật hoặc bút danh khi tác phẩm được công bố, sử dụng". Đây là quyền nhân thân gắn liền với tác giả và không thể chuyển nhượng.\n- Căn cứ Điều 14 Khoản 2 và Điều 28 Luật SHTT: Khi sử dụng tác phẩm gốc để làm tác phẩm phái sinh (bộ phim truyền hình), tổ chức khai thác bắt buộc phải ghi rõ thông tin tác giả và tác phẩm gốc ("Chuyển thể từ tiểu thuyết Mùa Hoa Rơi của tác giả A").\n- Việc Hãng phim B lờ đi tên tác giả A trên phần credits là hành vi xâm phạm quyền nhân thân không thể chuyển giao của tác giả (Khoản 2 Điều 19 và Khoản 2 Điều 28 Luật SHTT).\n\nc) Về quyền yêu cầu thù lao/lợi nhuận từ việc phân phối trên nền tảng trực tuyến NetX:\n- Căn cứ Khoản 1 Điều 20 Luật SHTT: Quyền tài sản gồm quyền làm tác phẩm phái sinh (điểm a), quyền biểu diễn tác phẩm trước công chúng (điểm b), quyền sao chép tác phẩm (điểm c), quyền phân phối tác phẩm (điểm d), quyền truyền đạt tác phẩm đến công chúng bằng phương tiện hữu tuyến, vô tuyến, mạng thông tin điện tử (điểm đ).\n- Căn cứ Điều 38, Điều 45, Điều 47 Luật SHTT về Hợp đồng chuyển quyền sử dụng quyền tác giả (hợp đồng li-xăng):\n  + Hợp đồng ban đầu chỉ quy định cho phép Hãng phim B "sản xuất và phát sóng bộ phim trên truyền hình". Phạm vi cấp phép này có giới hạn về phương thức truyền đạt (truyền hình truyền thống).\n  + Việc phân phối phim trên nền tảng mạng kỹ thuật số Internet xuyên biên giới (OTT NetX) là hành vi khai thác ở một kênh truyền đạt hoàn toàn mới (Điểm đ Khoản 1 Điều 20).\n  + Theo nguyên tắc hợp đồng chuyển quyền tác giả, những quyền nào không được nêu rõ trong hợp đồng thì vẫn thuộc về chủ sở hữu quyền ban đầu. Hãng phim B đã vượt quá phạm vi li-xăng được cấp.\n  + Do đó, Nhà văn A hoàn toàn có quyền yêu cầu thanh toán bổ sung tiền bản quyền, thù lao hoặc yêu cầu chia sẻ lợi nhuận tương ứng với việc khai thác trên nền tảng NetX theo Điều 43 và Điều 205 Luật SHTT.',
    evaluationCriteria: {
      legalBasis: 'Áp dụng chính xác Điều 14 Khoản 2; Điều 19 Khoản 2, 4; Điều 20 Khoản 1 Điểm đ; Điều 28; Điều 45 và 47 Luật SHTT 2005 (sửa đổi, bổ sung 2022).',
      reasoning: 'Phân tích mạch lạc giữa quyền nhân thân tuyệt đối không thể chuyển nhượng (đứng tên, toàn vẹn tác phẩm) và phạm vi chuyển giao quyền tài sản theo hợp đồng li-xăng.',
      conclusion: 'Khẳng định Hãng phim B đã xâm phạm cả quyền nhân thân (Đ19) và vượt quá phạm vi khai thác quyền tài sản (Đ20), tác giả A có quyền yêu cầu cải chính tên, bồi thường thiệt hại và chia thù lao khai thác.'
    },
    legalGround: 'Điều 14, Điều 19, Điều 20, Điều 28, Điều 47, Điều 205 Luật SHTT 2005 (sửa đổi, bổ sung 2022).',
    explanation: 'Bài tập tình huống điển hình kiểm tra nhận thức sâu sắc về: (1) Tính độc lập và không thể chuyển nhượng của quyền nhân thân tác giả; (2) Mối quan hệ giữa tác phẩm gốc và tác phẩm phái sinh; (3) Nguyên tắc giới hạn phạm vi chuyển giao quyền tài sản trong hợp đồng li-xăng SHTT.'
  },
  {
    id: 'q-bode-th-02',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Tranh chấp Nhãn hiệu nổi tiếng vs Nguyên tắc Nộp đơn đầu tiên (Bad Faith)',
    type: 'essay',
    lawReference: 'Điều 6 Khoản 3, Điều 74 Khoản 2 Điểm i, Điều 75, Điều 90, Điều 96, Điều 129, Điều 130 Luật SHTT',
    title: 'Tình huống 2: Tranh chấp Nhãn hiệu giữa Nhãn hiệu nổi tiếng toàn cầu và Hành vi đầu cơ nộp đơn trước tại Việt Nam',
    content: 'TÌNH HUỐNG PHÁP LÝ:\nTập đoàn thể thao AeroWalk (Mỹ) sở hữu nhãn hiệu giày chạy bộ "AEROWALK" rất nổi tiếng trên thế giới từ năm 2010, đã đăng ký bảo hộ tại hơn 80 quốc gia và được vận động viên, người tiêu dùng Việt Nam biết đến rộng rãi thông qua các giải marathon quốc tế và truyền thông mạng xã hội. Tuy nhiên, do sơ suất, AeroWalk chưa nộp đơn đăng ký nhãn hiệu tại Cục Sở hữu trí tuệ Việt Nam.\nTháng 03/2023, Công ty TNHH Thời trang Tân Phát (Việt Nam) phát hiện sản phẩm AEROWALK chưa được đăng ký tại Việt Nam, nên đã nhanh chóng nộp đơn đăng ký nhãn hiệu chữ "AEROWALK" kèm hình vẽ đôi giày cho nhóm sản phẩm 25 (Quần áo, giày dép thể thao).\nTháng 09/2023, khi đơn của Tân Phát vừa kết thúc giai đoạn công bố đơn hợp lệ, Tập đoàn AeroWalk phát hiện sự việc và gửi đơn phản đối cấp văn bằng bảo hộ đến Cục Sở hữu trí tuệ, đồng thời yêu cầu xử lý Công ty Tân Phát về hành vi cạnh tranh không lành mạnh.\nCông ty Tân Phát lập luận:\n1. Việt Nam áp dụng nguyên tắc "Nộp đơn đầu tiên" (First-to-file), ai nộp đơn hợp lệ trước thì được cấp bằng trước.\n2. Nhãn hiệu của Tân Phát chưa được cấp bằng chính thức nên chưa thể coi là xâm phạm quyền.\n\nYÊU CẦU PHÂN TÍCH:\na) Lập luận viện dẫn nguyên tắc "Nộp đơn đầu tiên" của Công ty Tân Phát có hoàn toàn đúng luật không? Pháp luật Việt Nam có ngoại lệ nào bảo vệ cho Tập đoàn AeroWalk không?\nb) Căn cứ quy định nào của Luật SHTT sửa đổi 2022 để Tập đoàn AeroWalk chứng minh đơn đăng ký của Tân Phát bị từ chối cấp bằng?\nc) Nếu Tập đoàn AeroWalk nộp đơn đăng ký nhãn hiệu sau Tân Phát, Cục SHTT sẽ giải quyết như thế nào?',
    modelAnswer: 'BÀI GIẢI MẪU & LẬP LUẬN PHÁP LÝ CHI TIẾT:\n\na) Đánh giá lập luận của Công ty Tân Phát và cơ chế bảo vệ ngoại lệ cho AeroWalk:\n- Lập luận của Công ty Tân Phát chỉ đúng về nguyên tắc chung nhưng KHÔNG ĐÚNG trong trường hợp này vì bỏ qua các ngoại lệ quan trọng của Luật SHTT.\n- Việt Nam áp dụng nguyên tắc nộp đơn đầu tiên (Điều 90 Luật SHTT) đối với nhãn hiệu thông thường. Tuy nhiên, nguyên tắc này bị giới hạn bởi 2 ngoại lệ then chốt:\n  1. Cơ chế bảo hộ Nhãn hiệu nổi tiếng: Theo Điểm a Khoản 3 Điều 6 và Điều 75 Luật SHTT, quyền đối với nhãn hiệu nổi tiếng được xác lập trên cơ sở thực tiễn sử dụng rộng rãi, không phụ thuộc vào thủ tục đăng ký văn bằng.\n  2. Nguyên tắc trung thực, thiện chí (chống nộp đơn với dụng ý xấu - Bad faith): Luật SHTT sửa đổi bổ sung 2022 đã bổ sung quy định nghiêm cấm hành vi nộp đơn đăng ký với dụng ý xấu nhằm trục lợi từ danh tiếng của người khác.\n\nb) Căn cứ pháp lý để Cục SHTT từ chối cấp văn bằng bảo hộ cho Tân Phát:\nTập đoàn AeroWalk có thể viện dẫn các căn cứ pháp lý vững chắc sau:\n1. Căn cứ Điểm i Khoản 2 Điều 74 Luật SHTT: Dấu hiệu bị coi là không có khả năng phân biệt nếu "trùng hoặc tương tự đến mức gây nhầm lẫn với nhãn hiệu được coi là nổi tiếng của người khác được sử dụng cho hàng hóa, dịch vụ trùng hoặc tương tự, hoặc hàng hóa, dịch vụ không trùng, không tương tự nếu việc sử dụng dấu hiệu đó có thể làm ảnh hưởng đến khả năng phân biệt của nhãn hiệu nổi tiếng hoặc việc đăng ký nhằm mục đích lợi dụng uy tín của nhãn hiệu nổi tiếng".\n2. Căn cứ Điều 75 Luật SHTT: AeroWalk chứng minh nhãn hiệu của mình đạt các tiêu chí nhãn hiệu nổi tiếng (số lượng người tiêu dùng biết đến, doanh số toàn cầu, thời gian sử dụng liên tục, đăng ký tại nhiều quốc gia, mức độ quảng bá).\n3. Căn cứ Điều 96 Khoản 1 Điểm a và Điều 117 Khoản 1 Điểm a Luật SHTT (sửa đổi 2022): Người nộp đơn đăng ký nhãn hiệu với "dụng ý xấu" (bad faith) nhằm mục đích cản trở người sử dụng thực sự, tống tiền đòi mua lại thương hiệu, hoặc gây nhầm lẫn nguồn gốc xuất xứ thì đơn đăng ký sẽ bị từ chối cấp văn bằng bảo hộ hoặc bị hủy bỏ hiệu lực.\n4. Căn cứ Khoản 1 Điều 130 Luật SHTT: Hành vi của Tân Phát đăng ký và sử dụng nhãn hiệu trùng với nhãn hiệu nổi tiếng của người khác là hành vi cạnh tranh không lành mạnh.\n\nc) Hướng giải quyết của Cục SHTT:\n- Cục SHTT sẽ tiếp nhận đơn phản đối của AeroWalk theo Điều 112a Luật SHTT (quy định về phản đối đơn đăng ký sở hữu công nghiệp).\n- Cục SHTT tiến hành thẩm định và xem xét chứng cứ chứng minh nhãn hiệu nổi tiếng của AeroWalk và bằng chứng về dụng ý xấu của Tân Phát.\n- Sau khi xác định nhãn hiệu AEROWALK đáp ứng tiêu chí nhãn hiệu nổi tiếng và Tân Phát nộp đơn sao chép với dụng ý xấu, Cục SHTT sẽ ban hành Quyết định từ chối cấp văn bằng bảo hộ đối với đơn đăng ký của Công ty Tân Phát theo Điều 117 Luật SHTT.\n- Tập đoàn AeroWalk sau đó nộp đơn đăng ký chính thức tại Việt Nam và sẽ được thẩm định, cấp Giấy chứng nhận đăng ký nhãn hiệu hợp pháp.',
    evaluationCriteria: {
      legalBasis: 'Áp dụng chính xác Điều 6 Khoản 3 Điểm a; Điều 74 Khoản 2 Điểm i; Điều 75; Điều 90; Điều 96; Điều 112a; Điều 117 và Điều 130 Luật SHTT 2005 (sửa đổi, bổ sung 2022).',
      reasoning: 'Phân tích sắc bén xung đột giữa nguyên tắc nộp đơn đầu tiên (First-to-file) và cơ chế bảo hộ nhãn hiệu nổi tiếng, cũng như quy định mới về Dụng ý xấu (Bad faith) trong Luật SHTT sửa đổi 2022.',
      conclusion: 'Kết luận Cục SHTT sẽ từ chối cấp bằng cho Tân Phát dựa trên đơn phản đối của AeroWalk và bảo vệ quyền lợi hợp pháp cho chủ sở hữu nhãn hiệu nổi tiếng.'
    },
    legalGround: 'Điều 6, Điều 74, Điều 75, Điều 90, Điều 96, Điều 112a, Điều 117, Điều 130 Luật SHTT 2005 (sửa đổi, bổ sung 2022).',
    explanation: 'Đây là tình huống thực tế kinh điển trong thương mại quốc tế (tương tự các vụ việc nhãn hiệu Honda, Starbucks, Nike tại các thị trường mới nổi). Giúp học viên nắm vững ngoại lệ của nguyên tắc First-to-file và vũ khí pháp lý chống nạn đầu cơ nhãn hiệu (cybersquatting/trademark squatting).'
  },

  // --- BÀI TẬP TÌNH HUỐNG THỰC TIỄN (TIẾP THEO) - TÌNH HUỐNG 3 ĐẾN 5 ---
  ...BODE_TH_03_TO_05,

  // =========================================================================
  // --- BỘ ĐỀ THI: PHẦN 3 - NGÂN HÀNG CÂU HỎI TỰ LUẬN CHUYÊN ĐỀ (8 CÂU) ---
  // =========================================================================
  {
    id: 'q-bode-tl-01',
    chapterId: 'ch1',
    chapterTitle: 'Chương 1: Quy định chung và Đối tượng bảo hộ SHTT',
    topic: 'Lý luận SHTT & Cân bằng lợi ích',
    type: 'essay',
    lawReference: 'Điều 7, Điều 8 Luật SHTT & Slide Tổng quan',
    title: 'Tự luận Chuyên đề 1: Phân tích nguyên tắc cân bằng lợi ích trong pháp luật Sở hữu trí tuệ',
    content: 'ĐỀ BÀI TỰ LUẬN:\nAnh/Chị hãy phân tích nguyên tắc bảo đảm cân bằng lợi ích giữa chủ sở hữu quyền sở hữu trí tuệ và lợi ích của xã hội, công cộng theo quy định của pháp luật Sở hữu trí tuệ Việt Nam. Cho ví dụ minh họa cụ thể trong thực tiễn.',
    modelAnswer: 'DÀN Ý & BÀI LÀM CHI TIẾT:\n\n1. Đặt vấn đề và Cơ sở pháp lý:\n- Quyền sở hữu trí tuệ mang bản chất là quyền độc quyền kinh tế do Nhà nước trao cho người sáng tạo/đầu tư trí tuệ nhằm khuyến khích đổi mới sáng tạo.\n- Tuy nhiên, tri thức là tài sản chung của nhân loại phục vụ phát triển kinh tế, giáo dục và y tế. Do đó, Điều 7 và Điều 8 Luật SHTT đã xác lập nguyên tắc tối thượng: "Bảo đảm hài hòa lợi ích giữa chủ sở hữu quyền sở hữu trí tuệ với lợi ích của xã hội, cộng đồng".\n\n2. Các cơ chế pháp lý bảo đảm cân bằng lợi ích:\na) Giới hạn về thời gian bảo hộ (Thời hạn bảo hộ có hạn định):\n- Pháp luật không bảo hộ độc quyền vĩnh viễn (trừ nhãn hiệu nếu gia hạn liên tục và chỉ dẫn địa lý). Sáng chế chỉ được bảo hộ 20 năm, giải pháp hữu ích 10 năm, kiểu dáng 15 năm, quyền tài sản tác giả là đời người + 50 năm. Khi hết thời hạn, toàn bộ tài sản trí tuệ trở thành tài sản chung của nhân loại (public domain) để mọi người tự do khai thác.\nb) Giới hạn về quyền sử dụng (Ngoại lệ và Sử dụng hợp lý - Fair Use):\n- Điều 25, 25a Luật SHTT quy định các trường hợp sao chép, trích dẫn phục vụ học tập, nghiên cứu cá nhân, giảng dạy, đưa tin thời sự không phải xin phép và không phải trả tiền thù lao.\n- Quyền tự nhân giống của nông dân (Farmer\'s privilege - Điều 190) đối với giống cây trồng nhằm bảo đảm an ninh lương thực quốc gia.\nc) Cơ chế Bắt buộc chuyển giao quyền sử dụng (Compulsory Licensing):\n- Điều 145 - 147 Luật SHTT: Trong trường hợp khẩn cấp về quốc phòng, an ninh, dịch bệnh, thiên tai hoặc chủ bằng sáng chế độc quyền lạm dụng vị trí thống lĩnh không khai thác phục vụ nhu cầu công chúng, Nhà nước có quyền ra quyết định buộc chủ sở hữu sáng chế phải li-xăng cho bên khác sản xuất (ví dụ sản xuất thuốc chữa bệnh, vắc-xin).\nd) Nguyên tắc Cạn quyền (Exhaustion of Rights / First Sale Doctrine):\n- Điều 125 Khoản 2 Điểm b: Sau khi sản phẩm chính hãng đã được chủ sở hữu đưa ra thị trường hợp pháp, người mua có quyền tự do bán lại, lưu thông mà chủ sở hữu không có quyền ngăn cấm (cho phép nhập khẩu song song).\n\n3. Ví dụ thực tế:\n- Trong đại dịch COVID-19, Tổ chức Thương mại Thế giới (WTO) và các quốc gia đã kích hoạt điều khoản miễn trừ TRIPS cho phép sản xuất thuốc kháng virus generic nhằm cứu chữa người bệnh với chi phí thấp mà không bị kiện xâm phạm sáng chế.',
    evaluationCriteria: {
      legalBasis: 'Viện dẫn chuẩn xác Điều 7, Điều 8, Điều 25, Điều 125, Điều 145 Luật SHTT.',
      reasoning: 'Lập luận logic chỉ ra được bản chất hai mặt: khuyến khích sáng tạo cá nhân đi đôi với chia sẻ thành quả văn minh cho cộng đồng.',
      conclusion: 'Nêu bật được giải pháp cân bằng qua 4 cơ chế: thời hạn, ngoại lệ, li-xăng bắt buộc, và cạn quyền.'
    },
    legalGround: 'Điều 7, Điều 8, Điều 25, Điều 125, Điều 145 Luật SHTT.',
    explanation: 'Câu hỏi kinh điển kiểm tra tư duy triết học pháp lý và nền tảng của môn học Luật Sở hữu trí tuệ.'
  },
  {
    id: 'q-bode-tl-02',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Cơ chế phát sinh tự động & Giá trị Giấy chứng nhận',
    type: 'essay',
    lawReference: 'Điều 6 Khoản 1, Điều 49, Điều 50 Luật SHTT',
    title: 'Tự luận Chuyên đề 2: Phân tích cơ chế bảo hộ tự động và ý nghĩa của Giấy chứng nhận đăng ký quyền tác giả',
    content: 'ĐỀ BÀI TỰ LUẬN:\nAnh/Chị hãy phân tích cơ chế bảo hộ tự động của Quyền tác giả theo Luật Sở hữu trí tuệ Việt Nam và Công ước Berne. Tại sao pháp luật không bắt buộc đăng ký quyền tác giả? Việc được cấp Giấy chứng nhận đăng ký quyền tác giả có giá trị pháp lý như thế nào trong thực tiễn giải quyết tranh chấp?',
    modelAnswer: 'DÀN Ý & BÀI LÀM CHI TIẾT:\n\n1. Cơ chế bảo hộ tự động của Quyền tác giả:\n- Căn cứ Khoản 1 Điều 6 Luật SHTT và Điều 5(2) Công ước Berne 1886: Quyền tác giả phát sinh tự động kể từ khi tác phẩm được sáng tạo và thể hiện dưới một hình thức vật chất nhất định, không phụ thuộc vào bất kỳ thủ tục hình thức nào (không bắt buộc đăng ký, không cần nộp lưu chiểu, không cần đóng dấu bản quyền).\n- Bản chất: Đây là quyền phát sinh từ hành vi pháp lý sáng tạo của con người. Ngay khoảnh khắc bức tranh được vẽ xong, bài hát được ghi âm hay cuốn sách được viết xong lên trang giấy/file máy tính thì quyền tác giả lập tức hình thành trọn vẹn.\n\n2. Lý do pháp luật không bắt buộc đăng ký quyền tác giả:\n- Tôn trọng quyền tự do sáng tạo nghệ thuật của con người: Tác phẩm là sự thăng hoa cảm xúc, nếu bắt buộc đăng ký mới bảo hộ sẽ tạo rào cản hành chính tốn kém chi phí, kìm hãm tự do sáng tác.\n- Số lượng tác phẩm khổng lồ: Hàng ngày có hàng triệu bài thơ, bức ảnh, bài viết được tạo ra, không một cơ quan hành chính nhà nước nào có đủ năng lực thẩm định hết trước khi bảo hộ.\n- Tính nguyên gốc là tiêu chí cốt lõi: Quyền tác giả bảo hộ hình thức thể hiện chứ không bảo hộ ý tưởng, nên cơ chế tự động bảo vệ công bằng cho người đầu tiên định hình tác phẩm.\n\n3. Giá trị pháp lý của Giấy chứng nhận đăng ký quyền tác giả trong thực tiễn (Điều 49, Điều 50 Luật SHTT):\n- Mặc dù việc đăng ký không phải là thủ tục bắt buộc để làm phát sinh quyền, nhưng việc đăng ký mang lại giá trị thực tiễn rất to lớn:\n  a) Đảo ngược nghĩa vụ chứng minh (Khoản 3 Điều 49): Tổ chức, cá nhân đã được cấp Giấy chứng nhận đăng ký quyền tác giả không có nghĩa vụ chứng minh quyền tác giả thuộc về mình khi có tranh chấp, trừ trường hợp có chứng cứ ngược lại. Bên khởi kiện hoặc bên phản đối muốn phủ nhận phải tự chịu trách nhiệm tìm chứng cứ chứng minh giấy chứng nhận bị cấp sai.\n  b) Thuận lợi trong giao dịch thương mại: Là tài liệu pháp lý tối thượng để thực hiện ký kết hợp đồng chuyển nhượng, li-xăng, định giá tài sản trí tuệ khi góp vốn doanh nghiệp, xin giấy phép xuất bản, phát hành phim, hoặc báo cáo vi phạm trên các nền tảng số (YouTube, Facebook, TikTok).\n  c) Hỗ trợ cơ quan thực thi xử lý nhanh: Giúp Quản lý thị trường, Thanh tra văn hóa, Hải quan nhanh chóng ra quyết định tạm giữ, xử phạt hành chính đối với hành vi in lậu, sao chép trái phép.',
    evaluationCriteria: {
      legalBasis: 'Điều 6 Khoản 1, Điều 49, Điều 50 Luật SHTT; Điều 5 Công ước Berne.',
      reasoning: 'Phân tích mạch lạc giữa tính tự động phát sinh và giá trị thực chứng của Giấy chứng nhận bản quyền.',
      conclusion: 'Khẳng định Giấy chứng nhận không tạo ra quyền mà là bằng chứng thép suy đoán quyền hợp pháp giúp bảo vệ tác giả hiệu quả.'
    },
    legalGround: 'Điều 6 Khoản 1, Điều 49, Điều 50 Luật SHTT 2005 (sửa đổi, bổ sung 2022).',
    explanation: 'Làm sáng tỏ hiểu lầm rất phổ biến của sinh viên và người dân cho rằng "chưa đi đăng ký bản quyền thì chưa được luật bảo vệ".'
  },
  {
    id: 'q-bode-tl-03',
    chapterId: 'ch2',
    chapterTitle: 'Chương 2: Quyền tác giả và Quyền liên quan',
    topic: 'Giới hạn quyền tác giả (Fair Use)',
    type: 'essay',
    lawReference: 'Điều 25, Điều 25a Luật SHTT (sửa đổi, bổ sung 2022) & Nghị định 17/2023/NĐ-CP',
    title: 'Tự luận Chuyên đề 3: Phân tích các trường hợp ngoại lệ không xâm phạm quyền tác giả theo Luật SHTT 2022',
    content: 'ĐỀ BÀI TỰ LUẬN:\nAnh/Chị hãy phân tích các trường hợp sử dụng tác phẩm đã công bố không phải xin phép và không phải trả tiền bản quyền (các trường hợp ngoại lệ quyền tác giả) theo quy định tại Điều 25 Luật Sở hữu trí tuệ sửa đổi, bổ sung năm 2022. Những điều kiện bắt buộc mà người sử dụng phải tuân thủ để không bị coi là xâm phạm quyền tác giả là gì?',
    modelAnswer: 'DÀN Ý & BÀI LÀM CHI TIẾT:\n\n1. Các trường hợp ngoại lệ không phải xin phép, không phải trả tiền bản quyền (Điều 25 Luật SHTT sửa đổi 2022):\nLuật SHTT 2022 đã chuẩn hóa các trường hợp ngoại lệ bao gồm:\na) Tự sao chép một bản để nghiên cứu khoa học, học tập của cá nhân và không nhằm mục đích thương mại (không áp dụng đối với tác phẩm kiến trúc, tác phẩm mỹ thuật, chương trình máy tính);\nb) Sao chép hợp lý một phần tác phẩm bằng thiết bị sao chép để nghiên cứu khoa học, học tập của cá nhân và không nhằm mục đích thương mại;\nc) Sử dụng hợp lý tác phẩm để minh họa trong bài giảng, ấn phẩm, cuộc biểu diễn, bản ghi âm, ghi hình, chương trình phát sóng nhằm mục đích giảng dạy mà không nhằm mục đích thương mại;\nd) Sử dụng tác phẩm trong hoạt động công vụ của cơ quan nhà nước;\nđ) Trích dẫn hợp lý tác phẩm mà không làm sai ý tác giả để bình luận, giới thiệu hoặc minh họa trong tác phẩm của mình; để viết báo, dùng trong ấn phẩm định kỳ, trong chương trình phát sóng, phim tài liệu;\ne) Sử dụng tác phẩm trong hoạt động thư viện không nhằm mục đích thương mại (thư viện số phục vụ nghiên cứu);\ng) Biểu diễn tác phẩm sân khấu, âm nhạc, múa trong sinh hoạt văn hóa, tuyên truyền cổ động không thu tiền dưới bất kỳ hình thức nào;\nh) Chụp ảnh, truyền hình tác phẩm mỹ thuật, kiến trúc, nhiếp ảnh được trưng bày tại nơi công cộng nhằm giới thiệu hình ảnh của tác phẩm đó;\ni) Chuyển tác phẩm sang chữ nổi hoặc định dạng dễ tiếp cận cho người khuyết tật theo quy định tại Điều 25a.\n\n2. Các điều kiện bắt buộc để việc sử dụng được coi là hợp pháp (Khoản 2 Điều 25):\nĐể được hưởng quyền ngoại lệ, người sử dụng bắt buộc phải đáp ứng đồng thời các tiêu chí nghiêm ngặt sau:\n- Phải thông tin về tên tác giả và nguồn gốc, xuất xứ của tác phẩm (trích dẫn đầy đủ tác giả, tác phẩm, nhà xuất bản/nguồn).\n- Không làm phương hại đến việc khai thác bình thường của tác phẩm (không cạnh tranh trực tiếp với doanh thu của tác giả).\n- Không gây thiệt hại một cách bất hợp lý đến lợi ích hợp pháp của tác giả, chủ sở hữu quyền tác giả (tuân thủ nguyên tắc thử nghiệm ba bước - Three-step test của Công ước Berne).',
    evaluationCriteria: {
      legalBasis: 'Điều 25, 25a Luật SHTT 2022; Điều 9(2) Công ước Berne.',
      reasoning: 'Liệt kê đầy đủ các trường hợp ngoại lệ và phân tích sâu sắc ba tiêu chí ràng buộc của phép thử Three-step test.',
      conclusion: 'Nhấn mạnh ranh giới mong manh giữa sử dụng hợp lý (fair use) và hành vi xâm phạm bản quyền thương mại.'
    },
    legalGround: 'Điều 25, Điều 25a Luật SHTT (sửa đổi 2022), Nghị định 17/2023/NĐ-CP.',
    explanation: 'Giúp học viên nắm chắc ranh giới pháp lý khi sử dụng tài liệu học tập, nghiên cứu và trích dẫn trong thực tế.'
  },
  {
    id: 'q-bode-tl-04',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Nguyên tắc Nộp đơn đầu tiên & Quyền ưu tiên',
    type: 'essay',
    lawReference: 'Điều 90, Điều 91 Luật SHTT & Điều 4 Công ước Paris',
    title: 'Tự luận Chuyên đề 4: So sánh Nguyên tắc Nộp đơn đầu tiên (First to file) và Nguyên tắc Quyền ưu tiên (Priority right)',
    content: 'ĐỀ BÀI TỰ LUẬN:\nAnh/Chị hãy so sánh nguyên tắc "Nộp đơn đầu tiên" (First-to-file) và nguyên tắc "Quyền ưu tiên" (Priority right) trong pháp luật sở hữu công nghiệp Việt Nam. Phân tích ý nghĩa của hai nguyên tắc này đối với các doanh nghiệp Việt Nam khi đăng ký bảo hộ tài sản trí tuệ ra thị trường quốc tế.',
    modelAnswer: 'DÀN Ý & BÀI LÀM CHI TIẾT:\n\n1. Khái niệm và Nội dung hai nguyên tắc:\na) Nguyên tắc Nộp đơn đầu tiên (Điều 90 Luật SHTT):\n- Áp dụng đối với sáng chế, kiểu dáng công nghiệp và nhãn hiệu.\n- Quy định: Khi có nhiều đơn của nhiều người khác nhau cùng nộp để đăng ký cho cùng một sáng chế/kiểu dáng hoặc các nhãn hiệu trùng/tương tự nhau cho sản phẩm cùng loại, thì văn bằng bảo hộ chỉ được cấp cho đơn hợp lệ có ngày nộp đơn hoặc ngày ưu tiên sớm nhất trong số những đơn đáp ứng điều kiện bảo hộ.\n- Nếu có nhiều đơn cùng đáp ứng điều kiện và có cùng ngày nộp đơn/ngày ưu tiên sớm nhất thì văn bằng chỉ được cấp cho một đơn duy nhất trên cơ sở thỏa thuận của tất cả những người nộp đơn; nếu không thỏa thuận được thì Cục SHTT sẽ từ chối cấp bằng cho tất cả các đơn đó.\n\nb) Nguyên tắc Quyền ưu tiên (Điều 91 Luật SHTT & Điều 4 Công ước Paris 1883):\n- Người nộp đơn đăng ký sáng chế, kiểu dáng, nhãn hiệu có quyền yêu cầu hưởng quyền ưu tiên trên cơ sở đơn đầu tiên đã nộp hợp lệ tại Việt Nam hoặc tại một quốc gia thành viên của Công ước Paris.\n- Thời hạn hưởng quyền ưu tiên: 12 tháng đối với sáng chế, giải pháp hữu ích; 06 tháng đối với kiểu dáng công nghiệp và nhãn hiệu tính từ ngày nộp đơn đầu tiên.\n- Hiệu lực: Ngày nộp đơn đầu tiên sẽ được dùng làm căn cứ để xác định tính mới, trình độ sáng tạo và tính phân biệt thay cho ngày nộp đơn thực tế tại quốc gia thứ hai.\n\n2. So sánh điểm giống và khác nhau:\n- Giống nhau: Đều nhằm giải quyết xung đột quyền giữa các đơn trùng nhau; thúc đẩy người sáng tạo nhanh chóng công khai và đăng ký tài sản trí tuệ.\n- Khác nhau:\n  + First-to-file là nguyên tắc xét cấp văn bằng cơ bản trong phạm vi quốc gia.\n  + Quyền ưu tiên là cơ chế bảo lưu thời điểm pháp lý mang tính quốc tế, hỗ trợ cho nguyên tắc First-to-file khi nộp đơn xuyên biên giới.\n\n3. Ý nghĩa thực tiễn đối với doanh nghiệp Việt Nam:\n- Giúp doanh nghiệp có thời gian "vàng" (6 - 12 tháng) để khảo sát thị trường nước ngoài, tìm kiếm đối tác liên doanh, chuẩn bị kinh phí nộp đơn quốc tế mà không lo bị đối thủ cạnh tranh tại nước sở tại sao chép nộp đơn trước cướp mất quyền sở hữu.',
    evaluationCriteria: {
      legalBasis: 'Điều 90, Điều 91 Luật SHTT; Điều 4 Công ước Paris 1883.',
      reasoning: 'So sánh rành mạch bản chất, thời hạn, điều kiện áp dụng và mối liên hệ biện chứng giữa hai nguyên tắc.',
      conclusion: 'Rút ra bài học chiến lược xác lập quyền sở hữu trí tuệ cho doanh nghiệp xuất khẩu.'
    },
    legalGround: 'Điều 90, Điều 91 Luật SHTT; Công ước Paris về bảo hộ sở hữu công nghiệp.',
    explanation: 'Câu hỏi trọng tâm về thủ tục xác lập quyền sở hữu công nghiệp trong môi trường hội nhập kinh tế quốc tế.'
  },
  {
    id: 'q-bode-tl-05',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Phân biệt Nhãn hiệu, Tên thương mại và Chỉ dẫn địa lý',
    type: 'essay',
    lawReference: 'Điều 72, 76, 79, 93, 121 Luật SHTT',
    title: 'Tự luận Chuyên đề 5: Phân biệt Nhãn hiệu hàng hóa, Tên thương mại và Chỉ dẫn địa lý',
    content: 'ĐỀ BÀI TỰ LUẬN:\nAnh/Chị hãy xây dựng bảng so sánh và phân tích sự khác nhau giữa ba đối tượng sở hữu công nghiệp: Nhãn hiệu hàng hóa, Tên thương mại và Chỉ dẫn địa lý dựa trên các tiêu chí: Khái niệm, Chức năng, Căn cứ xác lập quyền, Chủ thể quyền và Thời hạn bảo hộ.',
    modelAnswer: 'DÀN Ý & BÀI LÀM CHI TIẾT:\n\n1. Bảng so sánh 5 tiêu chí cơ bản:\n\nTiêu chí 1: Khái niệm & Dấu hiệu cấu thành:\n- Nhãn hiệu (Đ4 K16): Dấu hiệu nhìn thấy được (chữ cái, từ ngữ, hình vẽ, hình ảnh, hình ba chiều) hoặc dấu hiệu âm thanh dùng để phân biệt hàng hóa, dịch vụ.\n- Tên thương mại (Đ4 K21): Tên gọi của tổ chức, cá nhân dùng trong hoạt động kinh doanh để phân biệt chủ thể kinh doanh mang tên đó với chủ thể khác.\n- Chỉ dẫn địa lý (Đ4 K22): Dấu hiệu dùng để chỉ sản phẩm có nguồn gốc từ khu vực, địa phương, vùng lãnh thổ hoặc quốc gia cụ thể.\n\nTiêu chí 2: Chức năng kinh tế:\n- Nhãn hiệu: Phân biệt HÀNG HÓA, DỊCH VỤ của các cơ sở sản xuất kinh doanh khác nhau.\n- Tên thương mại: Phân biệt CHỦ THỂ KINH DOANH (doanh nghiệp) trong cùng lĩnh vực và khu vực kinh doanh.\n- Chỉ dẫn địa lý: Chỉ NGUỒN GỐC ĐỊA LÝ và chất lượng đặc thù gắn liền với điều kiện tự nhiên và con người của địa phương.\n\nTiêu chí 3: Căn cứ xác lập quyền:\n- Nhãn hiệu: Đăng ký tại Cục SHTT cấp Giấy chứng nhận (trừ nhãn hiệu nổi tiếng xác lập qua sử dụng).\n- Tên thương mại: Tự động xác lập qua việc sử dụng hợp pháp trong kinh doanh thực tế, không cần đăng ký tại Cục SHTT.\n- Chỉ dẫn địa lý: Phải đăng ký tại Cục SHTT và được cấp Giấy chứng nhận đăng ký chỉ dẫn địa lý.\n\nTiêu chí 4: Chủ thể quyền sở hữu:\n- Nhãn hiệu: Cá nhân, pháp nhân, tổ chức tập thể nộp đơn hợp pháp.\n- Tên thương mại: Tổ chức, cá nhân kinh doanh mang tên thương mại đó.\n- Chỉ dẫn địa lý: Thuộc về NHÀ NƯỚC VIỆT NAM (Nhà nước trao quyền sử dụng cho các tổ chức, cá nhân sản xuất tại địa phương).\n\nTiêu chí 5: Thời hạn bảo hộ:\n- Nhãn hiệu: 10 năm kể từ ngày nộp đơn, có thể gia hạn nhiều lần liên tiếp, mỗi lần 10 năm.\n- Tên thương mại: Vô thời hạn (tồn tại chừng nào chủ thể còn sử dụng hợp pháp tên thương mại đó trong kinh doanh).\n- Chỉ dẫn địa lý: VÔ THỜI HẠN kể từ ngày cấp văn bằng bảo hộ.',
    evaluationCriteria: {
      legalBasis: 'Điều 4, 72, 76, 78, 79, 93, 121 Luật SHTT.',
      reasoning: 'Lập luận so sánh theo tiêu chí rõ ràng, phân biệt rành rọt tránh nhầm lẫn giữa tên công ty, nhãn dán sản phẩm và tên đặc sản địa phương.',
      conclusion: 'Tóm lược được bản chất phân loại và ý nghĩa của việc quản trị kết hợp cả 3 công cụ sở hữu công nghiệp.'
    },
    legalGround: 'Điều 4, Điều 72, Điều 76, Điều 79, Điều 93, Điều 121 Luật SHTT.',
    explanation: 'Nội dung cốt lõi của Chương 3 thường xuyên xuất hiện trong các đề thi tuyển sinh cao học và thi hết môn luật SHTT.'
  },
  {
    id: 'q-bode-tl-06',
    chapterId: 'ch3',
    chapterTitle: 'Chương 3: Quyền sở hữu công nghiệp',
    topic: 'Căn cứ Hủy bỏ hiệu lực văn bằng bảo hộ & Dụng ý xấu (Bad Faith)',
    type: 'essay',
    lawReference: 'Điều 96 Luật SHTT (sửa đổi, bổ sung 2022) & Nghị định 65/2023/NĐ-CP',
    title: 'Tự luận Chuyên đề 6: Phân tích các căn cứ hủy bỏ hiệu lực văn bằng bảo hộ và quy định về Dụng ý xấu (Bad faith)',
    content: 'ĐỀ BÀI TỰ LUẬN:\nAnh/Chị hãy phân tích các trường hợp hủy bỏ toàn bộ hoặc một phần hiệu lực văn bằng bảo hộ sở hữu công nghiệp theo quy định tại Điều 96 Luật Sở hữu trí tuệ sửa đổi, bổ sung năm 2022. Quy định mới về "nộp đơn với dụng ý xấu" có ý nghĩa thực tiễn như thế nào trong việc giải quyết tình trạng đầu cơ nhãn hiệu tại Việt Nam?',
    modelAnswer: 'DÀN Ý & BÀI LÀM CHI TIẾT:\n\n1. Các căn cứ hủy bỏ hiệu lực văn bằng bảo hộ sở hữu công nghiệp (Điều 96 Luật SHTT sửa đổi 2022):\nVăn bằng bảo hộ (Bằng sáng chế, GPHI, Kiểu dáng, Giấy chứng nhận nhãn hiệu) bị hủy bỏ toàn bộ hoặc một phần hiệu lực trong các trường hợp sau:\na) Người nộp đơn đăng ký không có quyền đăng ký và không được chuyển nhượng quyền đăng ký;\nb) Đối tượng sở hữu công nghiệp không đáp ứng các điều kiện bảo hộ tại thời điểm cấp văn bằng;\nc) Sáng chế không bộc lộ đầy đủ và rõ ràng đến mức người có hiểu biết trung bình có thể thực hiện được;\nd) Sáng chế được cấp vượt quá phạm vi bộc lộ trong bản mô tả ban đầu;\nđ) Sáng chế vi phạm quy định về bảo mật sáng chế trước khi nộp đơn ra nước ngoài;\ne) Sáng chế được tạo ra từ nguồn gen hoặc tri thức truyền thống nhưng đơn đăng ký không bộc lộ hoặc bộc lộ không chính xác nguồn gốc;\ng) Người nộp đơn đăng ký nhãn hiệu VỚI DỤNG Ý XẤU (Bad faith).\n\n2. Thời hiệu yêu cầu hủy bỏ hiệu lực văn bằng bảo hộ:\n- Thời hiệu chung là 05 năm kể từ ngày cấp văn bằng đối với Giấy chứng nhận đăng ký nhãn hiệu.\n- NGOẠI LỆ: Đối với trường hợp văn bằng được cấp do người nộp đơn có "DỤNG Ý XẤU", thì KHÔNG BỊ ÁP DỤNG THỜI HIỆU 05 NĂM (có thể yêu cầu hủy bỏ bất kỳ lúc nào trong suốt thời hạn hiệu lực của nhãn hiệu).\n\n3. Ý nghĩa thực tiễn của quy định "Dụng ý xấu" (Bad faith):\n- Trước năm 2022, nhiều cá nhân, doanh nghiệp lợi dụng nguyên tắc First-to-file để "cướp" nhãn hiệu của các thương hiệu nổi tiếng nước ngoài chưa kịp đăng ký tại Việt Nam, sau đó tống tiền đòi mua lại với giá hàng triệu USD hoặc cản trở việc kinh doanh chính đáng.\n- Việc Luật SHTT 2022 chính thức bổ sung chế định "dụng ý xấu" và bãi bỏ thời hiệu 5 năm đối với hành vi này là bước ngoặt pháp lý mang tính hội nhập quốc tế cao, trao vũ khí sắc bén cho các cơ quan giải quyết tranh chấp (Cục SHTT, Tòa án) để thanh trừng vấn nạn "nhãn hiệu ma", bảo vệ môi trường đầu tư kinh doanh minh bạch và bảo vệ quyền lợi chính đáng của người sáng tạo thực thụ.',
    evaluationCriteria: {
      legalBasis: 'Điều 96 Luật SHTT sửa đổi 2022; Điều 34 Nghị định 65/2023/NĐ-CP.',
      reasoning: 'Phân tích chuẩn xác 7 căn cứ hủy bỏ hiệu lực, đặc biệt làm nổi bật điểm mới về Dụng ý xấu và cơ chế không áp dụng thời hiệu 5 năm.',
      conclusion: 'Đánh giá được tác động tích cực của quy định mới đối với sự phát triển của nền kinh tế số và cam kết trong các FTA thế hệ mới (EVFTA, CPTPP).'
    },
    legalGround: 'Điều 96 Luật SHTT (sửa đổi, bổ sung 2022), Nghị định 65/2023/NĐ-CP.',
    explanation: 'Điểm mới cực kỳ quan trọng của Luật SHTT sửa đổi 2022 được các trường đại học và hội đồng thi đặc biệt chú trọng ra đề.'
  },
  {
    id: 'q-bode-tl-07',
    chapterId: 'ch4',
    chapterTitle: 'Chương 4: Quyền đối với Giống cây trồng',
    topic: 'Đặc quyền người nông dân (Farmer\'s Privilege)',
    type: 'essay',
    lawReference: 'Điều 190 Luật SHTT & Công ước UPOV 1991',
    title: 'Tự luận Chuyên đề 7: Phân tích ngoại lệ quyền đối với giống cây trồng (Đặc quyền của người nông dân)',
    content: 'ĐỀ BÀI TỰ LUẬN:\nAnh/Chị hãy phân tích quy định về các hành vi hạn chế quyền của chủ bằng bảo hộ giống cây trồng, đặc biệt là quyền của người nông dân (Farmer\'s privilege) theo Điều 190 Luật Sở hữu trí tuệ. Tại sao pháp luật lại quy định ngoại lệ này và phạm vi giới hạn của nó là gì?',
    modelAnswer: 'DÀN Ý & BÀI LÀM CHI TIẾT:\n\n1. Các trường hợp hạn chế quyền (Ngoại lệ không xâm phạm) đối với giống cây trồng (Điều 190 Luật SHTT):\nCác hành vi sau đây không bị coi là xâm phạm quyền đối với giống cây trồng đã được bảo hộ:\na) Sử dụng giống cây trồng phục vụ nhu cầu cá nhân và phi thương mại;\nb) Sử dụng giống cây trồng nhằm mục đích thử nghiệm, nghiên cứu khoa học;\nc) Sử dụng giống cây trồng để lai tạo nhằm chọn tạo ra giống cây trồng mới khác biệt;\nd) Hộ gia đình, cá nhân sản xuất nông nghiệp tự nhân giống cây trồng để gieo trồng cho vụ sau trên diện tích đất canh tác của chính mình (Đặc quyền của nông dân - Farmer\'s privilege).\n\n2. Lý do pháp luật quy định Đặc quyền của người nông dân:\n- Tập quán canh tác truyền thống: Nông nghiệp Việt Nam có truyền thống tích lũy hạt giống sau mỗi vụ thu hoạch để gieo cấy vụ sau.\n- Bảo đảm an sinh xã hội và an ninh lương thực: Nếu bắt buộc người nông dân vụ nào cũng phải mua hạt giống từ các tập đoàn giống cây trồng với giá bản quyền đắt đỏ sẽ làm tăng chi phí sản xuất, đe dọa sinh kế của người nông dân nghèo và an ninh lương thực quốc gia.\n- Cân bằng lợi ích theo Công ước UPOV 1991: UPOV cho phép các quốc gia thành viên quy định quyền ngoại lệ tùy chọn cho nông dân trong khuôn khổ luật quốc gia.\n\n3. Phạm vi giới hạn nghiêm ngặt của ngoại lệ này:\n- Chỉ áp dụng đối với nông dân canh tác tự nhân giống để GIEO TRỒNG TRÊN CHÍNH DIỆN TÍCH ĐẤT CỦA MÌNH.\n- NGHIÊM CẤM: Người nông dân không được phép đem hạt giống tự nhân này đi bán, chia sẻ thương mại, trao đổi hàng hóa số lượng lớn cho người khác hoặc đóng gói bán ra thị trường. Nếu người nông dân bán hạt giống thu tiền thì lập tức chuyển thành hành vi xâm phạm quyền của chủ bằng giống cây trồng theo Điều 186 và 188 Luật SHTT.',
    evaluationCriteria: {
      legalBasis: 'Điều 186, 188, 190 Luật SHTT; Điều 15 Công ước UPOV 1991.',
      reasoning: 'Lập luận nhân văn kết hợp khoa học pháp lý, phân tích rõ lý do kinh tế - xã hội và ranh giới tự gieo trồng vs bán thương mại.',
      conclusion: 'Khẳng định ngoại lệ bảo đảm quyền con người và sự cân bằng bền vững cho phát triển nông nghiệp.'
    },
    legalGround: 'Điều 190 Luật SHTT 2005 (sửa đổi, bổ sung 2022), Công ước UPOV 1991.',
    explanation: 'Giúp học sinh hiểu rõ bản chất nhân văn và kỹ thuật pháp lý của bảo hộ giống cây trồng trong nước nông nghiệp như Việt Nam.'
  },
  {
    id: 'q-bode-tl-08',
    chapterId: 'ch5',
    chapterTitle: 'Chương 5: Bảo vệ quyền và Xử lý hành vi xâm phạm',
    topic: 'Chứng minh thiệt hại thực tế & Bồi thường dân sự',
    type: 'essay',
    lawReference: 'Điều 204, Điều 205 Luật SHTT & Nghị định 105/2006/NĐ-CP (sửa đổi)',
    title: 'Tự luận Chuyên đề 8: Phân tích các yếu tố cấu thành và nghĩa vụ chứng minh tổn thất thực tế trong tố tụng dân sự SHTT',
    content: 'ĐỀ BÀI TỰ LUẬN:\nAnh/Chị hãy phân tích nguyên tắc xác định tổn thất và nghĩa vụ chứng minh thiệt hại của nguyên đơn trong vụ kiện yêu cầu bồi thường thiệt hại do hành vi xâm phạm quyền sở hữu trí tuệ theo Điều 204 và Điều 205 Luật Sở hữu trí tuệ. Tại sao trong thực tiễn xét xử tại Tòa án Việt Nam, việc yêu cầu bồi thường thiệt hại về tài sản lại là khâu khó khăn nhất đối với chủ sở hữu quyền?',
    modelAnswer: 'DÀN Ý & BÀI LÀM CHI TIẾT:\n\n1. Các yếu tố cấu thành tổn thất thực tế (Điều 204 Luật SHTT):\nTổn thất do hành vi xâm phạm quyền SHTT gây ra bao gồm:\na) Thiệt hại về vật chất:\n- Tổn thất về tài sản (giá trị tài sản bị hủy hoại, hư hỏng);\n- Mức giảm sút về thu nhập, lợi nhuận của chủ thể quyền;\n- Tổn thất về cơ hội kinh doanh (mất hợp đồng, mất khách hàng quen);\n- Chi phí hợp lý để ngăn chặn và khắc phục thiệt hại (chi phí giám định của Viện Khoa học SHTT, chi phí thuê luật sư, chi phí thu thập bằng chứng, thừa phát lại lập vi bằng).\nb) Thiệt hại về tinh thần:\n- Tổn thất về danh dự, nhân phẩm, uy tín, danh tiếng của tác giả, người biểu diễn hoặc uy tín thương hiệu của doanh nghiệp.\n\n2. Căn cứ xác định mức bồi thường theo yêu cầu của nguyên đơn (Điều 205):\nNguyên đơn được quyền lựa chọn 1 trong 3 phương thức tính mức bồi thường:\n- Phương thức 1 (Điểm a): Tổng thiệt hại vật chất tính bằng tiền CỘNG VỚI khoản lợi nhuận mà bị đơn thu được do thực hiện hành vi xâm phạm (nếu khoản lợi nhuận đó chưa được tính vào thiệt hại vật chất);\n- Phương thức 2 (Điểm b): Giá chuyển giao quyền sử dụng đối tượng SHTT (tiền li-xăng giả định nếu hai bên ký hợp đồng hợp pháp);\n- Phương thức 3 (Điểm c): Khi không thể chứng minh được theo cách 1 và 2, Tòa án sẽ ấn định mức bồi thường tùy thuộc mức độ tổn thất nhưng không quá 500 triệu đồng.\n\n3. Lý do đây là khâu khó khăn nhất đối với chủ thể quyền trong thực tiễn xét xử tại Tòa án:\n- Nghĩa vụ chứng minh mối quan hệ nhân quả: Nguyên đơn phải chứng minh doanh thu sụt giảm hoàn toàn do hành vi của bị đơn gây ra chứ không phải do biến động thị trường, do dịch bệnh, do chất lượng sản phẩm giảm hay do đối thủ khác cạnh tranh. Đây là bằng chứng kinh tế học cực kỳ khó chứng minh tuyệt đối.\n- Bị đơn che giấu sổ sách kế toán: Bị đơn sản xuất hàng giả thường dùng sổ sách hai hệ thống, không xuất hóa đơn VAT, giao dịch tiền mặt nên nguyên đơn và Tòa án không thể xác định chính xác số lượng hàng giả đã bán và lợi nhuận bất chính thực tế.\n- Thiếu cơ chế chế tài mạnh về phát hiện chứng cứ (Discovery): Thủ tục tố tụng dân sự Việt Nam chưa có cơ chế Discovery như các nước Common Law buộc bị đơn phải giao nộp toàn bộ tài liệu tài chính dưới chế tài khinh suất Tòa án, dẫn tới việc đa số các vụ kiện Tòa án đành phải áp dụng mức ấn định tối đa 500 triệu đồng, không đủ bù đắp chi phí theo kiện của nguyên đơn.',
    evaluationCriteria: {
      legalBasis: 'Điều 204, Điều 205 Luật SHTT; Bộ luật Tố tụng Dân sự 2015.',
      reasoning: 'Phân tích thấu đáo lý luận bồi thường thiệt hại và thực tiễn xét xử, nêu được các rào cản về sổ sách kế toán và chứng minh mối quan hệ nhân quả.',
      conclusion: 'Đề xuất giải pháp hoàn thiện cơ chế tố tụng và định giá tài sản trí tuệ trong giai đoạn mới.'
    },
    legalGround: 'Điều 204, Điều 205 Luật SHTT 2005 (sửa đổi, bổ sung 2022), BLTTDS 2015.',
    explanation: 'Giúp sinh viên luật và người hành nghề nắm được bức tranh thực tiễn tranh tụng tại Tòa án trong các vụ án bảo vệ quyền SHTT.'
  },

  // =========================================================================
  // --- BỘ ĐỀ THI: TRẮC NGHIỆM B (107 CÂU: ĐỀ CƯƠNG 50, TN 40, TH 10, ÔN TẬP 7) ---
  // =========================================================================
  ...QUESTION_BANK_B
];

export const DURATION_TABLE: DurationEntry[] = [
  {
    id: 'dur-1',
    subject: 'Quyền tác giả - Quyền nhân thân không gắn tài sản (đặt tên, đứng tên, toàn vẹn)',
    category: 'Quyền tác giả',
    duration: 'Vô thời hạn',
    renewal: 'Không áp dụng',
    legalBasis: 'Điều 27 Khoản 1 Luật SHTT',
    note: 'Bảo hộ vĩnh viễn, không thể chuyển giao cho người khác'
  },
  {
    id: 'dur-2',
    subject: 'Quyền tác giả - Quyền tài sản & Quyền nhân thân công bố tác phẩm',
    category: 'Quyền tác giả',
    duration: 'Suốt cuộc đời tác giả + 50 năm sau khi tác giả chết',
    renewal: 'Không gia hạn (Hết hạn chuyển sang công chúng)',
    legalBasis: 'Điều 27 Khoản 2 Điểm b Luật SHTT (CPTPP quy định tối thiểu 70 năm)',
    note: 'Nếu đồng tác giả: tính đến hết 50 năm sau khi đồng tác giả cuối cùng chết (hết 24h ngày 31/12)'
  },
  {
    id: 'dur-3',
    subject: 'Tác phẩm Điện ảnh, Nhiếp ảnh, Sân khấu, Mỹ thuật ứng dụng, Khuyết danh',
    category: 'Quyền tác giả',
    duration: '75 năm kể từ khi công bố lần đầu',
    renewal: 'Không gia hạn',
    legalBasis: 'Điều 27 Khoản 2 Điểm a Luật SHTT (sửa đổi 2022)',
    note: 'Nếu chưa công bố trong 25 năm từ khi định hình thì thời hạn là 100 năm kể từ ngày định hình'
  },
  {
    id: 'dur-4',
    subject: 'Quyền liên quan - Cuộc biểu diễn, Bản ghi âm/ghi hình, Chương trình phát sóng',
    category: 'Quyền tác giả',
    duration: '50 năm tính từ năm tiếp theo năm định hình/công bố/phát sóng',
    renewal: 'Không gia hạn',
    legalBasis: 'Điều 34 Luật SHTT (Công ước Rome: 20 năm, CPTPP: 70 năm)',
    note: 'Tính đến 24 giờ ngày 31 tháng 12 của năm thứ 50'
  },
  {
    id: 'dur-5',
    subject: 'Bằng độc quyền Sáng chế',
    category: 'Sáng chế & GPHI',
    duration: '20 năm kể từ ngày nộp đơn',
    renewal: 'Không gia hạn (Phải nộp lệ phí duy trì hàng năm tăng dần)',
    legalBasis: 'Điều 93 Khoản 2 Luật SHTT',
    note: 'Hết 20 năm sáng chế trở thành tài sản chung của nhân loại'
  },
  {
    id: 'dur-6',
    subject: 'Bằng độc quyền Giải pháp hữu ích',
    category: 'Sáng chế & GPHI',
    duration: '10 năm kể từ ngày nộp đơn',
    renewal: 'Không gia hạn (Phải nộp lệ phí duy trì hàng năm)',
    legalBasis: 'Điều 93 Khoản 3 Luật SHTT',
    note: 'Thủ tục thẩm định nhanh hơn sáng chế (khoảng 36 tháng so với 42 tháng)'
  },
  {
    id: 'dur-7',
    subject: 'Bằng độc quyền Kiểu dáng công nghiệp',
    category: 'Kiểu dáng CN',
    duration: '5 năm kể từ ngày nộp đơn',
    renewal: 'Được gia hạn 2 lần liên tiếp, mỗi lần 5 năm (Tối đa 15 năm)',
    legalBasis: 'Điều 93 Khoản 4 Luật SHTT',
    note: 'Thời gian xin gia hạn có thể trước hoặc sau 6 tháng ngày hết hiệu lực'
  },
  {
    id: 'dur-8',
    subject: 'Giấy chứng nhận đăng ký Nhãn hiệu',
    category: 'Nhãn hiệu',
    duration: '10 năm kể từ ngày nộp đơn',
    renewal: 'Gia hạn nhiều lần liên tiếp, mỗi lần 10 năm (Vô tận)',
    legalBasis: 'Điều 93 Khoản 6 Luật SHTT',
    note: 'Có thể bị đình chỉ theo Điều 95 nếu không sử dụng liên tục 5 năm không có lý do chính đáng'
  },
  {
    id: 'dur-9',
    subject: 'Chỉ dẫn địa lý',
    category: 'Chỉ dẫn địa lý & Khác',
    duration: 'Vô thời hạn kể từ ngày cấp',
    renewal: 'Không cần gia hạn',
    legalBasis: 'Điều 93 Khoản 7 Luật SHTT',
    note: 'Chủ sở hữu là Nhà nước Việt Nam, quyền sử dụng không được chuyển giao'
  },
  {
    id: 'dur-10',
    subject: 'Tên thương mại & Bí mật kinh doanh',
    category: 'Chỉ dẫn địa lý & Khác',
    duration: 'Vô thời hạn',
    renewal: 'Tự động phát sinh bảo hộ qua sử dụng/bảo mật, không cấp bằng',
    legalBasis: 'Điều 6 Khoản 3 Điểm b, c Luật SHTT',
    note: 'Tên thương mại chấm dứt khi dừng kinh doanh; BMKD chấm dứt khi bị lộ'
  },
  {
    id: 'dur-11',
    subject: 'Thiết kế bố trí mạch tích hợp bán dẫn',
    category: 'Sáng chế & GPHI',
    duration: '10 năm từ ngày nộp đơn hoặc ngày bắt đầu khai thác thương mại đầu tiên',
    renewal: 'Không gia hạn',
    legalBasis: 'Điều 93 Khoản 5 Luật SHTT (Hiệp ước Washington 1989)',
    note: 'Chấm dứt sau 15 năm kể từ ngày thiết kế bố trí được tạo ra'
  },
  {
    id: 'dur-12',
    subject: 'Bằng bảo hộ Giống cây trồng',
    category: 'Giống cây trồng',
    duration: '25 năm (cây thân gỗ, cây leo thân gỗ); 20 năm (các giống khác)',
    renewal: 'Không gia hạn (Phải nộp lệ phí duy trì hiệu lực hàng năm)',
    legalBasis: 'Điều 169 Khoản 2 Luật SHTT (Công ước UPOV 1991)',
    note: 'Hiệu lực tính từ ngày cấp văn bằng'
  }
];

export const DISPUTE_CASES: DisputeCase[] = [
  {
    id: 'case-1',
    title: 'Vụ tranh chấp nhãn hiệu X-MEN: Marvel Characters Inc. vs Công ty Hàng gia dụng Quốc tế (ICP)',
    parties: 'Nguyên đơn: Marvel Characters Inc. (Mỹ) - Bị đơn: Công ty CP Hàng gia dụng Quốc tế (Việt Nam)',
    category: 'Nhãn hiệu hàng hóa',
    summary: 'Marvel là chủ sở hữu nhãn hiệu X-MEN cho phim hoạt hình, truyện tranh, đồ chơi. Công ty ICP Việt Nam đăng ký và được cấp văn bằng nhãn hiệu "X-MEN, hình" cho sản phẩm dầu gội, mỹ phẩm nam.',
    conflictPoint: 'Marvel cho rằng ICP đã xâm phạm quyền đối với nhãn hiệu nổi tiếng và gây nhầm lẫn thương hiệu.',
    resolution: 'Tòa án và Cục SHTT xác định ICP không vi phạm: Chữ X-Men được trình bày thiết kế cách điệu khác biệt, và quan trọng nhất là hai bên kinh doanh ở hai nhóm hàng hóa hoàn toàn khác nhau (Mỹ phẩm Nhóm 03 vs Giải trí, truyện tranh Nhóm 09, 16, 28) với kênh phân phối và chức năng khác nhau.',
    legalLesson: 'Nhãn hiệu được bảo hộ theo nguyên tắc tương ứng với danh mục hàng hóa/dịch vụ đăng ký. Trừ trường hợp chứng minh được là Nhãn hiệu nổi tiếng đáp ứng đầy đủ 8 tiêu chí Điều 75 Luật SHTT.',
    keyArticles: 'Điều 72, Điều 74, Điều 75 Luật SHTT'
  },
  {
    id: 'case-2',
    title: 'Vụ tranh chấp Sữa Đặc "Longevity" vs "Sữa Ông Thọ": Đình chỉ do không sử dụng 5 năm liên tục',
    parties: 'Công ty Friesland (Hà Lan) vs Vinamilk / Nhà nước Việt Nam',
    category: 'Nhãn hiệu & Đình chỉ văn bằng',
    summary: 'Trước năm 1975, công ty Hà Lan kinh doanh sữa đặc có tên nhãn hiệu Longevity với hình vẽ ông thọ. Sau 1975 họ rút về nước, nhà máy được quốc hữu hóa và Việt Nam tiếp tục sản xuất lấy tên "Sữa Ông Thọ". Khi công ty Hà Lan quay lại khởi kiện đòi quyền sở hữu nhãn hiệu.',
    conflictPoint: 'Bên nguyên đơn cho rằng mình là chủ sở hữu ban đầu của nhãn hiệu và hình vẽ ông thọ.',
    resolution: 'Phía Việt Nam chứng minh công ty Hà Lan đã không sử dụng nhãn hiệu tại Việt Nam trong hơn 5 năm liên tục mà không có lý do chính đáng. Kết quả: Vinamilk giữ nhãn hiệu chữ "Ông Thọ" (thay đổi hình minh họa), còn công ty nước ngoài giữ nhãn hiệu chữ "Longevity Brand" và phải đặt tên tiếng Việt là "Sữa Trường Sinh".',
    legalLesson: 'Điều 95 Luật SHTT quy định văn bằng bảo hộ nhãn hiệu bị đình chỉ hiệu lực nếu chủ sở hữu không sử dụng nhãn hiệu trong 5 năm liên tục trước ngày có yêu cầu đình chỉ mà không có lý do chính đáng.',
    keyArticles: 'Điều 95 Khoản 1 Điểm d Luật SHTT'
  },
  {
    id: 'case-3',
    title: 'Vụ việc thu gom vỏ chai Henessy XO của Cơ sở Thuận Lợi',
    parties: 'Henessy (Pháp) vs Cơ sở rượu Thuận Lợi (Việt Nam)',
    category: 'Kiểu dáng công nghiệp & Nhãn hiệu',
    summary: 'Cơ sở Thuận Lợi thu mua vỏ chai rượu Henessy XO đã qua sử dụng, đổ rượu đế của mình vào và dán nhãn giấy "Rượu đế Thuận Lợi" đè lên, rồi bán ra thị trường.',
    conflictPoint: 'Thuận Lợi viện dẫn nguyên tắc cạn quyền (Điều 125) cho rằng vỏ chai đã được Henessy bán ra thì Thuận Lợi có quyền tái sử dụng.',
    resolution: 'Cục SHTT kết luận Thuận Lợi xâm phạm quyền đối với kiểu dáng công nghiệp và nhãn hiệu của Henessy. Nguyên tắc cạn quyền chỉ áp dụng đối với sản phẩm nguyên trạng do chủ sở hữu đưa ra thị trường. Đóng rượu khác vào chai Henessy làm người tiêu dùng nhầm lẫn nghiêm trọng về uy tín và xuất xứ.',
    legalLesson: 'Tái sử dụng bao bì đặc thù của thương hiệu khác để chứa đựng sản phẩm mới mà không được phép là hành vi xâm phạm quyền SHCN và cạnh tranh không lành mạnh.',
    keyArticles: 'Điều 125 Khoản 2 Điểm b, Điều 129, Điều 130 Luật SHTT'
  },
  {
    id: 'case-4',
    title: 'Vụ kiện bản quyền nhạc chuông chờ di động: Ca sĩ Mỹ Tâm vs Các nhà mạng viễn thông',
    parties: 'Ca sĩ Mỹ Tâm vs Mobifone, Vinaphone, Viettel (qua RIAV)',
    category: 'Quyền liên quan của Người biểu diễn',
    summary: 'Ca sĩ Mỹ Tâm phát hiện các nhà mạng viễn thông sử dụng các bản ghi âm giọng hát của cô làm dịch vụ nhạc chuông chờ thu phí nhưng không trả thù lao cho cô. Hiệp hội RIAV lập luận các hãng đĩa đầu tư toàn bộ tiền sản xuất nên chỉ cần trả cho hãng đĩa.',
    conflictPoint: 'Người biểu diễn (ca sĩ) có quyền tài sản độc lập đối với việc phân phối, truyền đạt cuộc biểu diễn trên mạng viễn thông hay không?',
    resolution: 'Mỹ Tâm thắng kiện. Pháp luật bảo hộ quyền của người biểu diễn (Điều 29). Khi các nhà mạng khai thác thương mại dịch vụ nhạc chuông chờ phải có sự đồng ý và trả thù lao cho cả chủ sở hữu bản ghi âm VÀ người biểu diễn (trừ khi có hợp đồng chuyển nhượng trọn gói hợp pháp).',
    legalLesson: 'Người biểu diễn hưởng quyền nhân thân và quyền tài sản đối với cuộc biểu diễn của mình; các đơn vị kinh doanh dịch vụ nhạc chuông số bắt buộc phải thực hiện nghĩa vụ trả thù lao theo luật định.',
    keyArticles: 'Điều 29, Điều 30, Điều 31 Luật SHTT, Nghị định 17/2023/NĐ-CP'
  },
  {
    id: 'case-5',
    title: 'Vụ việc đề tài GPS quản lý giao thông của Ông H: Mất tính mới do khai thác thương mại thử nghiệm',
    parties: 'Nhà nghiên cứu Ông H vs Cục Sở hữu trí tuệ',
    category: 'Sáng chế & Điều kiện Tính mới',
    summary: 'Ông H nghiên cứu đề tài "Sử dụng GPS vào việc quản lý giao thông đô thị và cân tải trọng xe tại TP.HCM". Đề tài được nghiệm thu năm 2010 và ông đã cho các hãng taxi sử dụng thiết bị, phần mềm để thử nghiệm thực tế. Đến năm 2011 ông mới nộp đơn đăng ký sáng chế.',
    conflictPoint: 'Ông H cho rằng việc sử dụng thử nghiệm là bắt buộc để chứng minh tính khả thi kỹ thuật; Cục SHTT từ chối cấp bằng vì sáng chế đã bị bộc lộ công khai và mất tính mới.',
    resolution: 'Quyết định từ chối của Cục SHTT là đúng luật: Ông H đã triển khai bán/cung cấp thiết bị trên thị trường mở cho các hãng taxi sử dụng rộng rãi, dẫn tới giải pháp kỹ thuật đã bị bộc lộ công khai trước ngày nộp đơn, không thuộc các trường hợp ngoại lệ mất tính mới.',
    legalLesson: 'Muốn bảo hộ sáng chế, phải nộp đơn trước khi đem ra thị trường thương mại hóa. Nếu thử nghiệm có đối tác, phải ký thỏa thuận bảo mật nghiêm ngặt (NDA) để không làm mất tính mới.',
    keyArticles: 'Điều 60 Luật SHTT'
  },
  {
    id: 'case-6',
    title: 'Vụ tranh chấp Tên thương mại Nông sản Phúc Sinh',
    parties: 'Công ty CP Phúc Sinh (2001) vs Công ty CP Thương mại XNK Nông sản Phúc Sinh (2008)',
    category: 'Tên thương mại',
    summary: 'Công ty A thành lập năm 2001 với tên Phúc Sinh hoạt động trong ngành hồ tiêu, cà phê nông sản. Năm 2008, công ty B thành lập tại cùng địa bàn TP.HCM cũng lấy tên Phúc Sinh và kinh doanh nông sản.',
    conflictPoint: 'Công ty B cho rằng loại hình và tên đầy đủ trong ĐKKD khác nhau nên không vi phạm.',
    resolution: 'Tên thương mại được bảo hộ trên cơ sở sử dụng trước mà không cần đăng ký tại Cục SHTT. Vì hai công ty cùng kinh doanh trong lĩnh vực nông sản và có phần tên riêng "Phúc Sinh" trùng nhau gây nhầm lẫn nghiêm trọng cho khách hàng, công ty B buộc phải đổi tên thương mại.',
    legalLesson: 'Tên thương mại phát sinh quyền tự động qua sử dụng; doanh nghiệp thành lập sau không được sử dụng tên riêng trùng hoặc tương tự gây nhầm lẫn với doanh nghiệp đã sử dụng trước trong cùng lĩnh vực.',
    keyArticles: 'Điều 76, Điều 78, Điều 129 Luật SHTT'
  },
  {
    id: 'case-7',
    title: 'Tranh chấp tính nguyên gốc ca khúc "Tình thôi xót xa": Nhạc sĩ Bảo Chấn vs Kenko Matsui',
    parties: 'Nhạc sĩ Bảo Chấn (Việt Nam) vs Kenko Matsui (Nhật Bản)',
    category: 'Quyền tác giả & Tính nguyên gốc',
    summary: 'Ca khúc "Tình thôi xót xa" công bố năm 1994 có giai điệu trùng lặp 90% với bài hòa tấu "Frontiers" của Kenko Matsui phát hành năm 1991.',
    conflictPoint: 'Nhạc sĩ giải trình đây là sự trùng hợp ngẫu nhiên về mặt ý tưởng âm nhạc.',
    resolution: 'Hội đồng chuyên môn của Hội Nhạc sĩ Việt Nam thẩm định kết luận hai tác phẩm giống nhau đến 90% về hình thức biểu hiện giai điệu. Quyền tác giả bảo hộ hình thức biểu hiện cụ thể chứ không bảo hộ ý tưởng; sự trùng lặp 90% là hành vi sao chép vi phạm quyền tác giả.',
    legalLesson: 'Sự giống nhau ngẫu nhiên chỉ được công nhận khi có bằng chứng chứng minh sáng tạo hoàn toàn độc lập và không có cơ hội tiếp cận tác phẩm trước. Trùng lặp tỉ lệ lớn về giai điệu cấu thành hành vi đạo nhạc.',
    keyArticles: 'Khoản 1 Điều 6, Điều 13, Điều 28 Luật SHTT'
  }
];

export const FLASHCARDS: Flashcard[] = [
  {
    id: 'fc-1',
    chapterId: 'ch1',
    term: 'Tài sản trí tuệ (Intellectual Property)',
    definition: 'Sản phẩm của hoạt động sáng tạo hoặc đầu tư trí óc con người, mang tính vô hình, tồn tại dưới dạng thông tin và có thể định giá được bằng tiền.',
    legalBasis: 'Điều 105 BLDS 2015, Điều 4 Luật SHTT',
    practicalExample: 'Quy trình công nghệ chế tạo chip, công thức pha chế nước giải khát, tác phẩm văn học nghệ thuật.'
  },
  {
    id: 'fc-2',
    chapterId: 'ch2',
    term: 'Tính nguyên gốc (Originality)',
    definition: 'Tác phẩm phải do chính tác giả trực tiếp sáng tạo bằng lao động trí tuệ của mình, không sao chép từ tác phẩm của người khác.',
    legalBasis: 'Khoản 1 Điều 13, Điều 14 Luật SHTT',
    practicalExample: 'Truyện Kiều mượn cốt truyện Kim Vân Kiều Truyện nhưng thể thơ lục bát và ngôn từ là sáng tạo nguyên gốc của Nguyễn Du.'
  },
  {
    id: 'fc-3',
    chapterId: 'ch2',
    term: 'Tác phẩm phái sinh (Derivative Work)',
    definition: 'Tác phẩm được sáng tạo trên cơ sở một hoặc nhiều tác phẩm đã có thông qua các hình thức dịch, phóng tác, cải biên, chuyển thể, tuyển chọn, chú giải, biên soạn.',
    legalBasis: 'Khoản 8 Điều 4, Điều 14 Khoản 2 Luật SHTT',
    practicalExample: 'Bộ phim điện ảnh chuyển thể từ một cuốn tiểu thuyết gốc.'
  },
  {
    id: 'fc-4',
    chapterId: 'ch3',
    term: 'Nguyên tắc Nộp đơn đầu tiên (First-to-file)',
    definition: 'Văn bằng bảo hộ chỉ được cấp cho đơn hợp lệ có ngày ưu tiên hoặc ngày nộp đơn sớm nhất trong số các đơn đáp ứng điều kiện bảo hộ.',
    legalBasis: 'Điều 90 Luật SHTT',
    practicalExample: 'A và B cùng độc lập sáng chế ra giải pháp X, ai nộp đơn hợp lệ trước tại Cục SHTT sẽ được cấp bằng bảo hộ.'
  },
  {
    id: 'fc-5',
    chapterId: 'ch3',
    term: 'Ngày ưu tiên (Priority Date)',
    definition: 'Ngày nộp đơn hợp lệ đầu tiên tại một quốc gia thành viên của Công ước Paris, được dùng để xác định tính mới thay cho ngày nộp đơn tại quốc gia thứ hai trong thời hạn ưu tiên.',
    legalBasis: 'Điều 91 Luật SHTT, Điều 4 Công ước Paris',
    practicalExample: 'Nộp đơn tại Mỹ ngày 01/01, nộp tại Việt Nam ngày 01/10 trong hạn 12 tháng vẫn được tính mốc ưu tiên là 01/01.'
  },
  {
    id: 'fc-6',
    chapterId: 'ch3',
    term: 'Nhãn hiệu tập thể (Collective Mark)',
    definition: 'Nhãn hiệu dùng để phân biệt hàng hóa, dịch vụ của các thành viên thuộc tổ chức là chủ sở hữu nhãn hiệu với hàng hóa, dịch vụ của tổ chức, cá nhân không phải thành viên.',
    legalBasis: 'Khoản 17 Điều 4, Điều 87 Luật SHTT',
    practicalExample: 'Nhãn hiệu "Chè Thái Nguyên", "Chuối Laba" được dùng bởi các hội viên của hiệp hội.'
  },
  {
    id: 'fc-7',
    chapterId: 'ch3',
    term: 'Nhãn hiệu chứng nhận (Certification Mark)',
    definition: 'Nhãn hiệu mà chủ sở hữu cho phép bên khác sử dụng để chứng nhận các đặc tính về xuất xứ, nguyên liệu, cách thức sản xuất, chất lượng, độ an toàn của sản phẩm.',
    legalBasis: 'Khoản 18 Điều 4, Điều 87 Luật SHTT',
    practicalExample: 'Nhãn hiệu chứng nhận "Hàng Việt Nam Chất Lượng Cao", logo "VietGAP".'
  },
  {
    id: 'fc-8',
    chapterId: 'ch3',
    term: 'Chỉ dẫn địa lý (Geographical Indication)',
    definition: 'Dấu hiệu dùng để chỉ sản phẩm có nguồn gốc từ khu vực, địa phương, vùng lãnh thổ có chất lượng, danh tiếng do điều kiện tự nhiên và con người tại đó quyết định.',
    legalBasis: 'Khoản 22 Điều 4, Điều 79 Luật SHTT',
    practicalExample: 'Nước mắm Phú Quốc, Xoài Cát Hòa Lộc, Tỏi Lý Sơn, Bưởi Phúc Trạch.'
  },
  {
    id: 'fc-9',
    chapterId: 'ch3',
    term: 'Bí mật kinh doanh (Trade Secret)',
    definition: 'Thông tin thu được từ hoạt động đầu tư tài chính, trí tuệ, chưa được bộc lộ, tạo lợi thế cạnh tranh và được chủ sở hữu bảo mật bằng các biện pháp cần thiết.',
    legalBasis: 'Khoản 23 Điều 4, Điều 84 Luật SHTT',
    practicalExample: 'Công thức cô đặc của nước giải khát Coca-Cola.'
  },
  {
    id: 'fc-10',
    chapterId: 'ch4',
    term: 'Tiêu chuẩn DUS (Giống cây trồng)',
    definition: 'Tập hợp 3 tiêu chuẩn khảo nghiệm kỹ thuật bắt buộc: Tính khác biệt (Distinctness), Tính đồng nhất (Uniformity) và Tính ổn định (Stability).',
    legalBasis: 'Điều 160, 161, 162 Luật SHTT & UPOV 1991',
    practicalExample: 'Giống lúa mới phải có đặc tính vượt trội khác biệt so với giống cũ, các cây cùng giống phát triển đồng đều và giữ nguyên gen qua các vụ sau.'
  }
];

export { QUESTION_BANK_B } from './questionBankB';
