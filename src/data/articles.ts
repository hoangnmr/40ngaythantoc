export interface Article {
  id: string;
  title: string;
  desc: string;
  image: string;
  type: 'landscape' | 'portrait';
  size: 'small' | 'normal' | 'large';
  fastener: 'tape' | 'pin' | 'clip';
  sticker?: 'hot' | 'new';
  contentType: 'pdf' | 'html' | 'text' | 'audio' | 'youtube';
  contentPath: string;
  textContent?: string;
  author: string;
  date: string;
  category: string;
  enabled: boolean;
}

export const articles: Article[] = [
  {
    id: "nhung-bac-si-soi-hang-tai-tan-thuan-ti-mi-tung-ly-",
    title: "Những \"Bác Sĩ\" Soi Hàng Tại Tân Thuận: Tỉ Mỉ Từng Ly, Bứt Phá Từng Phút",
    desc: "Khắc họa sống động công việc kiểm đếm thép tại bãi hàng – nơi các nhân viên kho vận hóa thân thành những \"bác sĩ\" tỉ mỉ bắt mạch cho từng khối sắt thép khô khan.",
    image: "/articles/images/bac-si.jpg",
    type: "landscape",
    size: "large",
    fastener: "pin",
    contentType: "html",
    contentPath: "/articles/bac-si-kho-hang.html",
    author: "TRẦN TRỌNG ĐẠT - Trưởng Bãi hàng rời",
    date: "17/12/2025",
    category: "Tin tức",
    enabled: true
  },
  {
    id: "bien-bai-xa-ban-thanh-vuon-thuong-uyen-khi-anh-em-",
    title: "Biến Bãi Xà Bần Thành \"Vườn Thượng Uyển\" - Khi Anh Em Tân Thuận Trổ Tài \"Nông Dân\"!",
    desc: "Bên cạnh mục tiêu sản lượng, anh em Tân Thuận đã thực hiện một chiến dịch \"bứt phá\" đặc biệt: tự tay cải tạo bãi xà bần thành góc vườn xanh mát, kiến tạo không gian làm việc sạch đẹp và nhân văn.",
    image: "/articles/images/nong-dan.jpg",
    type: "landscape",
    size: "large",
    fastener: "pin",
    contentType: "html",
    contentPath: "/articles/ae-lam-nong-dan.html",
    author: "Nguyễn Thị Thanh Mai - Đội Phó Đội Kho hàng",
    date: "17/12/2025",
    category: "Tin nổi bật",
    enabled: true
  },
  {
    id: "dieu-phoi-giua-lo-nung-bai-sat-ban-linh-cua-nguoi-",
    title: "Điều Phối Giữa \"Lò Nung\" Bãi Sắt: Bản Lĩnh Của Người Chỉ Huy Bằng Giọng Nói",
    desc: "Chân thực sự khốc liệt của công việc chỉ đạo hạ hàng sắt thép ngoài trời – nơi người lao động phải đối mặt với nắng cháy, bụi thép và áp lực an toàn cực độ chỉ bằng những khẩu lệnh qua bộ đàm.",
    image: "/articles/images/dieu-phoi-lo-nung.png",
    type: "portrait",
    size: "small",
    fastener: "pin",
    contentType: "html",
    contentPath: "/articles/dieu-phoi-lo-nung-bai-sat.pdf",
    author: "Phạm Văn Luyến – Đội Kho hàng",
    date: "17/12/2025",
    category: "Tin tức",
    enabled: true
  },
  {
    id: "go-bua-vang-troi-cang-bat-vuot-gio-anh-em-ta-can-h",
    title: "Gõ Búa Vang Trời, Căng Bạt Vượt Gió, Anh Em Ta \"Cân\" Hết!",
    desc: "Không khí hối hả tại hai \"mặt trận\": xưởng gỗ chế tác dụng cụ và bãi cảng giăng bạt bảo quản hàng hóa, nơi các thành viên Tân Thuận đồng lòng vượt qua thử thách khắc nghiệt.",
    image: "/articles/images/go-bua.jpg",
    type: "portrait",
    size: "normal",
    fastener: "pin",
    contentType: "html",
    contentPath: "/articles/go-bua-vang-troi.html",
    author: "Nguyễn Thị Thanh Mai - Đội Phó Đội Kho hàng",
    date: "17/12/2025",
    category: "Tin tức",
    enabled: true
  },
  {
    id: "ban-hoa-ca-giua-van-phong-va-cau-cang",
    title: "Bản Hòa Ca Giữa Văn Phòng Và Cầu Cảng",
    desc: "Sự phối hợp nhịp nhàng giữa sự tĩnh lặng, tỉ mỉ của phòng điều hành và nhịp độ sôi động, hối hả trên bến cảng để đảm bảo dòng chảy hàng hóa thông suốt.",
    image: "/articles/images/nhip-dieu-vp-cau-cang.jpg",
    type: "landscape",
    size: "normal",
    fastener: "pin",
    contentType: "pdf",
    contentPath: "/articles/nhip-dieu-giua-vp-va-ben-cang.pdf",
    author: "Đoàn Gia Nghi – Nguyễn Thị Thanh Ngọc – Hàng Chí Thiện – Hồng Ngọc Quang – Đội kho hàng – Trung tâm ĐHKTKV Tân Thuận",
    date: "17/12/2025",
    category: "Tin",
    enabled: true
  },
  {
    id: "song-gio-ngap-troi-anh-em-ta-chap-het-hay-chap-nha",
    title: "Sóng Gió Ngập Trời, Anh Em Ta Chấp Hết! (Hay Chấp Nhận Ướt Hết!)",
    desc: "Cuộc chiến không cân sức với triều cường của anh em Đội Kho hàng Tân Thuận, nơi kho bãi biến thành \"biển hồ\" nhưng tinh thần thép của người lao động vẫn không hề lay chuyển.",
    image: "/articles/images/song-gio-ngap-troi.jpg",
    type: "landscape",
    size: "normal",
    fastener: "tape",
    contentType: "html",
    contentPath: "/articles/song-gio-ngap-troi-chap-het.html",
    author: "HUỲNH THANH HẢI - ĐỘI TRƯỞNG ĐỘI KHO HÀNG",
    date: "17/12/2025",
    category: "TIN NỔI BẬT",
    enabled: true
  },
  {
    id: "to-cau-can-tan-thuan-dong-long-but-pha-than-toc-ve",
    title: "Tổ Cầu Cân Tân Thuận: Đồng Lòng Bứt Phá – Thần Tốc Về Đích",
    desc: "Tinh thần quyết tâm của Tổ cầu cân và Đội Kho Hàng trong chiến dịch \"40 ngày thần tốc\", hướng tới mục tiêu hoàn thành xuất sắc kế hoạch năm của Trung tâm Tân Thuận.",
    image: "/articles/images/to-cau-can-dong-long.jpg",
    type: "landscape",
    size: "normal",
    fastener: "pin",
    contentType: "pdf",
    contentPath: "/articles/to-cau-can-dong-long-but-pha.pdf",
    author: "TRƯƠNG THỊ BÍCH VÂN - Đội Kho hàng",
    date: "17/12/2025",
    category: "Tin tức",
    enabled: true
  },
  {
    id: "doi-kho-hang-ca-3-trach-nhiem-trong-cong-viec-tan-",
    title: "Đội Kho Hàng Ca 3: Trách Nhiệm Trong Công Việc, Tận Tâm Với Khách Hàng",
    desc: "Tinh thần làm việc trách nhiệm và sự linh hoạt của tập thể Ca 3 tại Đội kho hàng Tân Thuận, từ việc đảm bảo an toàn cho các mặt hàng mới đến nỗ lực hỗ trợ sản xuất ngoài giờ.",
    image: "/articles/images/Picture3.jpg",
    type: "landscape",
    size: "normal",
    fastener: "pin",
    contentType: "html",
    contentPath: "/articles/trach-nhiem-cong-viec-tan-tam-khach-hang-khohangca3.html",
    author: "Lê Trung Thảo – Đội kho hàng",
    date: "16/12/2025",
    category: "tin",
    enabled: true
  },
  {
    id: "nhung-buoc-chan-dau-tien-noi-cang-lon-khi-linh-moi",
    title: "Những Bước Chân Đầu Tiên Nơi Cảng Lớn: Khi \"Lính Mới\" Gặp Những Người Thầy Tận Tâm",
    desc: "Hành trình trưởng thành của những \"lính mới\" tại cảng biển, từ sự choáng ngợp ban đầu đến khi tự tin làm chủ công nghệ nhờ sự chỉ dạy tận tình của những người đi trước.",
    image: "/articles/images/linh-moi-gap-thay-tan-tam.png",
    type: "landscape",
    size: "normal",
    fastener: "tape",
    contentType: "pdf",
    contentPath: "/articles/linh-moi-gap-nguoi-thay-tan-tam.pdf",
    author: "Nhân viên Đội Container",
    date: "16/12/2025",
    category: "Tin tức",
    enabled: true
  },
  {
    id: "phut-nghi-trua-sau-nhung-con-so-goc-khuat-cua-nu-n",
    title: "Phút Nghỉ Trưa Sau Những Con Số: Góc Khuất Của Nữ Nhân Viên Kho",
    desc: "Ap lực thầm lặng của công việc dò máy dữ liệu hàng hóa, nơi sự chính xác tuyệt đối được đặt lên hàng đầu giữa môi trường kho bãi ồn ào.",
    image: "/articles/images/buoi-trua.png",
    type: "portrait",
    size: "large",
    fastener: "clip",
    sticker: "new",
    contentType: "text",
    contentPath: "",
    textContent: "Buổi trưa đối với tôi không chỉ là khoảng thời gian nghỉ ngơi giữa ca làm, mà còn là lúc để tôi nhìn lại nửa ngày đã trôi qua trong công việc dò máy – một công việc tưởng nhẹ nhàng nhưng lại đòi hỏi sự tập trung cao độ và cẩn thận từng chi tiết. Là nhân viên nữ làm việc trong kho, tôi không phải bốc xếp hay chỉ đạo hạ hàng như các anh bên ngoài sân bãi, nhưng tôi lại đối diện với một kiểu áp lực khác: áp lực từ những con số, dữ liệu và tiếng máy chạy không ngừng.\nBắt đầu từ giữa buổi sáng, công việc dò máy đã chiếm trọn tâm trí tôi. Màn hình nhấp nháy liên tục, từng mã hàng, từng số liệu về độ dày, kích thước của sắt khoanh và sắt tấm được đưa vào hệ thống cần được kiểm tra kỹ lưỡng. Chỉ cần một sơ suất, hàng hóa có thể bị nhập sai, dẫn đến sự chậm trễ cả dây chuyền vận hành trong buổi chiều. Tôi luôn tự nhắc mình: “Dò sai một con số nhỏ thôi cũng đủ làm rối cả kho.” Vì vậy, đôi mắt phải luôn căng ra, tay di chuột đều đặn, còn đầu óc thì phải tỉnh táo.\nĐến buổi trưa, khi đồng hồ điểm 12 giờ, tôi mới thở phào và rời màn hình. Không giống như môi trường văn phòng mát lạnh, khu vực tôi làm việc nằm sát kho hàng, gió mang theo mùi bụi sắt và tiếng máy móc từ khu vực cẩu hàng vọng lại. Đôi khi tiếng va chạm của sắt tấm làm cả không gian rung nhẹ, nhưng tôi cũng quen rồi. Đối với tôi, những âm thanh đó như nhịp điệu lao động quen thuộc của mọi người trong kho.\nBữa trưa của tôi thường đơn giản, chỉ là phần cơm mua vội hoặc đồ mang theo từ nhà. Tôi ngồi cùng vài chị cùng bộ phận, nói chuyện đôi chút để giải tỏa căng thẳng. Có khi chúng tôi kể chuyện gia đình, chuyện thời tiết, hoặc đơn giản là than thở về việc máy hôm nay chạy hơi chậm, hệ thống báo lỗi nhiều. Những câu chuyện nhỏ ấy giúp tôi cảm thấy ấm lòng, vì giữa không gian kho bãi đầy bụi và mùi dầu máy, vẫn có sự kết nối thật dễ thương giữa đồng nghiệp.\nSau khi ăn xong, khoảng thời gian tôi thích nhất là vài phút ngồi yên lặng. Không tiếng máy, không màn hình chói mắt, chỉ là tôi tựa lưng vào ghế, nhắm mắt lại để đầu óc được thả lỏng. Trong kho bãi, người ta thường nói công việc ngoài trời mới cực, nhưng những người ngồi máy như tôi cũng có cái mệt riêng – cái mệt vì tập trung quá lâu, vì sợ sai, sợ nhầm, vì dữ liệu thay đổi liên tục và phải phản ứng nhanh.\nKhi mở mắt dậy, tôi chuẩn bị quay lại với buổi chiều đầy nhiệm vụ. Tôi biết rằng những tiếng gõ bàn phím sẽ lại vang lên, những bảng số liệu sẽ tiếp tục chạy dọc màn hình, và tôi lại phải tiếp tục dò từng dòng một. Nhưng nhờ khoảng nghỉ trưa ngắn ngủi ấy, tôi lấy lại được phần nào năng lượng.\nBuổi trưa tuy ngắn nhưng rất quý. Nó giống như một khoảng dừng để tôi cân bằng giữa nhịp công việc đều đặn. Nhờ buổi trưa đó, tôi có thể tiếp tục cố gắng trong công việc mà tôi đã chọn, dù đôi khi áp lực mệt mỏi vẫn đến bất ngờ. Nhưng tôi tin rằng chỉ cần làm việc nghiêm túc và giữ tinh thần tốt, tôi sẽ hoàn thành tốt công việc và đóng góp một phần nhỏ cho cả bộ phận.\nĐối với tôi, buổi trưa không chỉ là nghỉ – mà là khoảnh khắc để tự nhắc mình rằng dù công việc có lặp lại mỗi ngày, nhưng mỗi ngày đều có ý nghĩa nếu mình đặt vào đó sự cố gắng và trách nhiệm.\n",
    author: "Nguyễn Thị Ngọc Tú - Đội Kho hàng",
    date: "16/12/2025",
    category: "Tin tức",
    enabled: true
  },
  {
    id: "video-clip-quyet-tam-doi-kho-hang",
    title: "Video clip quyết tâm Đội Kho hàng",
    desc: "Quyết tâm về đích thần tốc và thành công",
    image: "/articles/images/video-kho.png",
    type: "landscape",
    size: "large",
    fastener: "clip",
    contentType: "pdf",
    contentPath: "/articles/video-kho.mp4",
    author: "Đội Kho hàng",
    date: "16/12/2025",
    category: "Tin tức",
    enabled: true
  },
  {
    id: "chuyen-o-bai-thep-ban-linh-nguoi-chi-huy-tham-lang",
    title: "Chuyện Ở Bãi Thép: Bản Lĩnh Người Chỉ Huy Thầm Lặng",
    desc: "Những lát cắt chân thực về một buổi làm việc đầy áp lực của người chỉ đạo hạ hàng, nơi sự tập trung và trách nhiệm đặt lên hàng đầu để đảm bảo an toàn giữa nắng nóng, bụi bặm. Vượt lên trên sự vất vả, đó là niềm tự hào của một người lao động khi góp sức tạo ra giá trị thực thụ từ những khối thép nặng nề.",
    image: "/articles/images/chuyen-bai-thep.png",
    type: "landscape",
    size: "normal",
    fastener: "pin",
    contentType: "text",
    contentPath: "",
    textContent: "Buổi sáng của tôi bắt đầu từ khá sớm, như mọi ngày đi làm ở bãi thép. Trời vẫn còn hơi tối, ánh sáng chỉ vừa đủ để nhìn thấy những dãy hàng xếp cao phía xa, còn không khí thì đậm mùi bụi thép quen thuộc. Tôi làm công việc chỉ đạo hạ sắt khoanh, sắt tấm – không trực tiếp dùng tay bốc dỡ, nhưng điều đó không làm công việc nhẹ nhàng đi bao nhiêu. Chỉ cần đứng dưới cái nắng ngoài trời, giữa tiếng máy móc ầm ầm và mùi dầu nhớt pha lẫn bụi kim loại, đã đủ để cả người lúc nào cũng căng như dây đàn. Nhưng dù vậy, tôi vẫn quen, vẫn coi đây là một phần cuộc sống của mình.\n\nKhi tôi đến bãi, chiếc xe cẩu đã nổ máy từ trước, tiếng động cơ đều đều như báo hiệu một ngày làm việc mới sắp bắt đầu. Tài xế cẩu quen mặt, nhìn thấy tôi thì giơ tay chào. Chúng tôi chẳng nói gì nhiều, chỉ trao nhau vài câu hỏi nhanh: “Hôm nay có hàng gì?”, “Hạ ở khu nào trước?”, “Có cần gom khoang không?”. Những câu hỏi này nghe qua thì đơn giản, nhưng đằng sau đó là cả quy trình công việc đòi hỏi sự chính xác và an toàn tuyệt đối. Một lời nói sai, một vị trí chỉ nhầm, một đống sắt tấm có thể rơi xuống sai chỗ, gây hư hại hoặc nguy hiểm cho người đứng gần.\n\nTôi mở file sổ hàng đã gửi từ tối hôm trước, xem lại số lượng, kích thước và thứ tự xe vào bãi. Hôm nay hàng không quá nhiều, nhưng đều là thép nặng: sắt khoanh loại lớn và vài lô sắt tấm dày. Dù không phải dùng tay để hạ, nhưng chỉ đạo cẩu loại hàng này thì không thể lơ là, bởi mỗi tấm thép đều nặng cả trăm ký, còn các cuộn sắt khoanh thì nặng gấp nhiều lần. Một cú xoay móc sai hướng là đủ để gây chuyện.\n\nKhoảng 7 giờ, trời bắt đầu hửng sáng rõ. Cái lạnh mờ mờ ban nãy biến mất nhường chỗ cho hơi nóng nhẹ nhưng khó chịu, báo hiệu một ngày khá oi. Tôi đi kiểm tra khu vực hạ hàng, nhìn từng khoảng trống, từng lối đi xem có cần dọn gì trước không. Kho bãi ngoài trời là vậy – ngày hôm qua thì sạch mà hôm nay gió thổi một cái là bụi phủ lại như chưa lau chùi bao giờ. Tôi quen với cảnh đó, nhưng mỗi lần đứng nhìn ánh nắng chiếu lên từng lớp bụi thép lơ lửng trong không khí, tôi vẫn thấy có chút buồn cười. Cả ngày chỉ hít bụi, uống bụi, nói chuyện với công nhân cũng toàn bụi bám miệng.\n\nKhoảng vài phút sau, chiếc xe tải chở sắt đến. Tài xế mở cửa bước xuống, báo cho tôi số lượng hàng: “Ba cuộn khoanh, sáu tấm thép, tất cả theo đơn số 347.” Tôi gật đầu, kiểm lại giấy tờ rồi chỉ cho xe lùi về gần khu vực cẩu. Công việc chỉ đạo bắt đầu từ lúc này – không phải động tay, nhưng đầu óc lúc nào cũng phải tập trung. Tôi đứng ở vị trí dễ quan sát, nơi tài xế cẩu và tài xế xe đều nhìn thấy được. Không dùng ký hiệu tay như trong các bãi chuyên nghiệp hơn, chúng tôi chủ yếu giao tiếp bằng lời. Điều này đòi hỏi giọng phải to, rõ, và quan trọng nhất là chỉ đúng, không mập mờ.\n\n“Cho móc xuống chút nữa!” – tôi hét lên, át cả tiếng máy.  \n“Rồi, giữ đó! Lách qua trái chút… chút nữa… được!”  \n\nTài xế cẩu làm theo nhịp của tôi, thuần thục như đã quá quen. Hôm nào không có tôi, anh ấy bảo thấy thiếu thiếu, vì mỗi người có một cách chỉ khác nhau, không thể nhầm được.\n\nKhi móc được đặt đúng vào vị trí để cẩu cuộn sắt khoanh đầu tiên, tôi nhìn thật kỹ, rồi ra hiệu bằng lời:\n\n“Kéo lên từ từ! Chậm thôi!”  \n\nChiếc móc nâng cuộn sắt nặng hàng tấn lên khỏi sàn xe. Đó luôn là khoảnh khắc khiến tôi hồi hộp nhất, dù đã làm việc này không biết bao nhiêu lần. Chỉ cần một tiếng nổ dây, một cái trượt nhỏ, là tai nạn xảy ra ngay. Tôi phải quan sát từng li từng tí: dây có căng đều không, cuộn có lệch không, gió có thổi làm hàng lắc không. Đôi khi đứng cách vài mét mà cảm giác như đứng ngay dưới cuộn sắt treo lơ lửng trên đầu. Công việc ngoài trời là vậy – không có mái che, không có khoảng cách an toàn xa xỉ, chỉ có sự tập trung và kinh nghiệm.\n\n“Đưa qua đây! Đúng rồi… nghiêng qua phải chút! Rồi hạ xuống từ từ!”\n\nKhi cuộn sắt chạm đất, mặt tôi mới giãn ra đôi chút. Nhưng chưa kịp nghỉ, tôi phải tiếp tục chỉ đạo cho cuộn tiếp theo. Một buổi sáng làm việc của tôi cứ thế trôi đi – đứng, nhìn, hét, tính toán, quan sát, rồi lại đứng tiếp.  \nKhông bốc dỡ bằng tay, không chạm vào hàng, nhưng cái mệt của công việc này lại đến từ áp lực và môi trường. Cái nóng phả lên từ nền xi măng, cái bụi thép bám đầy mặt mũi, tiếng máy cẩu, tiếng xe ben, tiếng thép va vào nhau vang lên chan chát. Hơn nữa, tôi phải luôn giữ sự an toàn cho mọi người – đó mới là trách nhiệm nặng nhất.\n\nĐến lúc chuyển sang hạ sắt tấm, công việc càng đòi hỏi cẩn thận. Sắt tấm thì dễ trượt, dễ lắc, và chỉ cần một cạnh thép quẹt vào chân người là đủ gây thương. Tôi lại đứng vị trí giữa xe và khu hạ, quan sát từng động tác cẩu.\n\n“Từ từ… hạ nhẹ… dừng! Dô phải chút xíu!”  \n“Rồi, hạ luôn!”  \n\nChiếc cẩu tuân theo từng câu của tôi. Dù không trực tiếp nâng tấm thép, tôi vẫn cảm thấy một phần sức nặng của nó dồn lên vai mình. Nhất là khi nhìn những tấm thép lớn lơ lửng trên không, tôi luôn phải giữ tâm lý vững, không được phân tâm bởi bất cứ thứ gì.\n\nKhoảng gần 10 giờ, mặt trời bắt đầu lên cao hơn, hơi nóng lan ra rõ rệt. Tôi lau mồ hôi trên trán, cảm giác da mặt như đang bị nung nhẹ. Bụi thép bám thành lớp, mỗi lần đổ mồ hôi lại dính càng nhiều. Tôi giơ chai nước lên uống vài ngụm, vừa uống vừa nghe tiếng máy nổ bên cạnh. Nhiều lúc nghĩ vui: “Không biết mình uống nước hay uống thêm bụi vào người.”\n\nBuổi sáng cứ trôi đi với những đợt hạ hàng liên tục. Khi hàng cuối cùng được đặt xuống bãi một cách an toàn, tôi nhìn quanh, kiểm lại sổ và thở ra một hơi dài. Không phải vì mệt, mà vì cảm giác nhẹ lòng khi mọi thứ kết thúc suôn sẻ.\n\nĐứng giữa kho bãi rộng lớn, nhìn những cuộn sắt khoanh nằm gọn gàng và những tấm thép xếp ngay ngắn, tôi thấy một chút tự hào. Công việc này không sang trọng, không bàn giấy, không máy lạnh. Nhưng mỗi thứ thép được hạ đúng vị trí, đúng quy cách, đúng an toàn đều có công sức của tôi. Dù chỉ là người đứng chỉ đạo, tôi biết công việc mình làm có ý nghĩa – vì chỉ cần một sai sót, cả quy trình phía sau có thể rối tung.\n\nKết thúc buổi sáng, tôi bước lại bàn làm việc nhỏ trong góc bãi, ghi chú lại số lượng hàng đã hạ, vị trí đã xếp. Áo tôi đầy bụi, cổ áo lấm lem màu gỉ thép, đôi giày bám lớp đất khô và phấn thép. Nhưng tất cả những điều đó đối với tôi đã quá quen thuộc.  \n\nMột số người nhìn công việc ngoài trời chắc sẽ thấy vất vả, nhưng đối với tôi, nó là một phần của cuộc sống. Mỗi ngày làm việc ở bãi thép, dù nóng, dù bụi, dù ồn ào, vẫn đem lại cho tôi cảm giác rõ ràng rằng mình đang tạo ra một giá trị gì đó – dù nhỏ, nhưng thật.\n\nĐó là trải nghiệm một buổi sáng làm việc của tôi – không cầu kỳ, không hào nhoáng, chỉ là những giờ lao động chân thật giữa kho bãi đầy bụi và nắng, nơi mà sự cẩn thận và trách nhiệm quan trọng không thua gì sức lực.\n",
    author: "Trác Văn Tấn",
    date: "16/12/2025",
    category: "Tin tức",
    enabled: true
  },
  {
    id: "nhung-nguoi-ve-sinh",
    title: "Những người giữ gìn diện mạo bến cảng'",
    desc: "Những bàn tay thầm lặng giữ vững vẻ đẹp nơi bến cảng, góp phần tạo nên hình ảnh chuyên nghiệp của VIMC Tân Thuận.",
    image: "/articles/images/ve-sinh.png",
    type: "landscape",
    size: "large",
    fastener: "pin",
    sticker: "new",
    contentType: "pdf",
    contentPath: "/articles/nhung-nguoi-giu-gin-dien-mao-ben-cang.pdf",
    author: "Ban HSSE",
    date: "16/12/2025",
    category: "Thông báo",
    enabled: true
  },
  {
    id: "theo-dau-1-ngay-lam-viec",
    title: "Theo Dấu Những Chuyến Tàu: Bên Trong Một Ngày Làm Việc Tại VIMC",
    desc: "Từ cầu cảng đến văn phòng, từ xe nâng đến khu vực chứng từ – mọi vị trí đều liên kết với nhau như một mắt xích của dây chuyền logistics.",
    image: "/articles/images/theo-dau-1-ngay.png",
    type: "landscape",
    size: "large",
    fastener: "clip",
    sticker: "hot",
    contentType: "html",
    contentPath: "/articles/theo-dau-1-ngay-lam-viec.html",
    author: "Bùi Thị Lê Phương – Nguyễn Việt Hưng – Ngô Thị Quỳnh Như, Lương Quốc Bảo – Đội kho hàng – Trung tâm ĐHKT KV Tân Thuận",
    date: "16/12/2025",
    category: "Tin nổi bật",
    enabled: true
  }
];

export function getArticleById(id: string): Article | undefined {
  return articles.find(article => article.id === id);
}

export function getEnabledArticles(): Article[] {
  return articles.filter(article => article.enabled);
}