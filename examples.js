// Mỗi mục có hai bài. Khóa gồm chỉ số chương và trang slide trong notes.js.
const examples=groupExamples(readWork(String.raw`
#0:4–7, 16–21|Dự báo khách quay lại cửa hàng
?Ngày 1/7, cửa hàng muốn dự đoán khách nào đã mua trong tháng 6 sẽ quay lại trong tháng 7.
- Cửa hàng có mã khách, mã giao dịch, ngày mua, giá trị đơn hàng và một số đơn trùng.
- Hãy xác định đơn vị quan sát, nhãn, loại bài toán và các bước KDD để tạo tập học.
:Xác định đối tượng và nhãn dự báo
- Chọn mỗi khách có mua trong tháng 6 làm một quan sát.
- Đặt nhãn 1 nếu người đó mua ít nhất một lần trong tháng 7, còn lại là 0.
- Hai nhãn rời rạc dẫn tới phân lớp nhị phân.
:Làm sạch và tích hợp đơn hàng
- Đối chiếu đơn trùng bằng mã giao dịch ở nguồn, kiểm tra ngày và ghép các đơn theo mã khách.
- Chỉ giữ khách thuộc nhóm cần dự đoán.
- Hai đơn cùng giá trị vẫn có thể là hai lần mua thật.
:Tạo đặc trưng trước ngày dự báo
- Tạo đặc trưng từ tháng 6.
- Chẳng hạn một khách có hai đơn hợp lệ 120 và 180 nghìn đồng sẽ có số đơn 2, tổng chi 300 và giá trị trung bình 150 nghìn đồng.
=\bar x=\frac{120+180}{2}=150\ \text{(nghìn đồng)}
:Huấn luyện và đánh giá theo thời gian
- Để huấn luyện trước 1/7, tạo các cặp tháng đã kết thúc, chẳng hạn lấy tháng 4 dự đoán tháng 5.
- Dùng tháng 5 dự đoán tháng 6 để đánh giá theo thời gian.
- Sau đó báo cáo tỷ lệ khách quay lại trong nhóm được chọn.
@Dữ liệu được phép sử dụng
|Giai đoạn|Tháng tạo đặc trưng|Tháng tạo nhãn
|Huấn luyện|4|5
|Đánh giá|5|6
|Dự đoán|6|7 (chưa biết)
!Mỗi dòng ứng với một khách trong một tháng gốc. Đầu ra là khả năng quay lại tháng sau. Giao dịch tháng 7 chỉ dùng để đối chiếu khi đã có kết quả thực tế.

#0:4–7, 16–21|Chọn nhiệm vụ khai phá cho cửa hàng
?Từ lịch sử mua sắm, cửa hàng cần dự báo số tiền chi tháng tới, nhận diện người có thể rời bỏ và tìm các nhóm khách tương tự.
- Hãy chọn loại bài toán cho từng yêu cầu.
:Xác định biến đích
- Tiền chi tiêu là số.
- Trạng thái rời bỏ nhận một trong hai nhãn có hoặc không.
- Yêu cầu phân nhóm chưa có nhãn cho trước.
:Chọn phương pháp có giám sát
- Dùng hồi quy để ước lượng số tiền.
- Dùng phân lớp nhị phân cho trạng thái rời bỏ.
:Xử lý yêu cầu không có nhãn
- Biểu diễn mỗi khách bằng số đơn, tổng chi và thời gian từ lần mua gần nhất.
- Chuẩn hóa các cột rồi phân cụm theo độ gần.
!Ba nhiệm vụ tương ứng là hồi quy, phân lớp và phân cụm.

#0:8–15|Từ mục tiêu giảm hủy đơn đến quyết định triển khai
?Tỷ lệ hủy đơn ban đầu là 12%.
- Cửa hàng đặt mục tiêu giảm tương đối ít nhất 20%.
- Đợt thử có 90 đơn hủy trên 1.000 đơn.
- Hãy lập quy trình CRISP-DM cho mô hình cảnh báo hủy và kiểm tra mục tiêu.
@Dữ kiện của chiến dịch
|Chỉ tiêu|Giá trị
|Tỷ lệ hủy trước thử nghiệm|12%
|Mục tiêu giảm tương đối|≥ 20%
|Đợt thử|90 / 1.000 đơn
:Hiểu nghiệp vụ và đặt tiêu chí
- Giảm 20% tương đối nghĩa là tỷ lệ sau thử nghiệm phải không quá 12% × (1 − 0,2) = 9,6%.
- Cần xác định thời điểm có thể can thiệp, chẳng hạn ngay khi đặt hàng.
=p_{\max}=12\%(1-20\%)=9{,}6\%
:Khám phá dữ liệu
- Khảo sát tỷ lệ hủy theo kênh, kiểm tra thời điểm hủy trước thời điểm đặt.
:Chuẩn bị dữ liệu
- Loại bản ghi sai đã xác minh và tạo số lần hủy trước đó của khách.
:Huấn luyện và chọn thời điểm dự báo
- Học cây phân lớp trên các đơn cũ, thử trên giai đoạn sau.
- Chỉ dùng thông tin có sẵn lúc đặt hàng, loại lý do hủy khỏi đầu vào.
:Đánh giá kết quả
- Tỷ lệ quan sát là 90/1.000 = 9%.
- Mức giảm tương đối bằng (12% − 9%)/12% = 25%.
=\frac{0{,}12-90/1000}{0{,}12}=25\%
:Triển khai và theo dõi
- Tích hợp cảnh báo vào luồng đặt hàng. Theo dõi tỷ lệ hủy và chi phí liên hệ theo tuần để phát hiện khi hiệu quả suy giảm.
!Đợt thử đạt mục tiêu quan sát vì 9% ≤ 9,6%. Cần so với nhóm đối chứng tương đương để xác định phần cải thiện do cảnh báo mang lại.

#0:8–15|Xếp công việc vào các pha CRISP-DM
?Nhà mạng cần giảm 10% tỷ lệ khách rời mạng.
- Hãy xếp các việc khám phá cước, kiểm tra cước âm, tạo biến, học cây, đánh giá chiến dịch và theo dõi mô hình vào đúng pha.
:Xác định mục tiêu và khám phá dữ liệu
- Pha 1 đặt mục tiêu giảm 10%.
- Trong pha 2, vẽ biểu đồ cước theo số cuộc gọi là Explore Data, kiểm tra cước âm là Verify Data Quality.
:Chuẩn bị và học mô hình
- Tạo biến cước trung bình là Construct Data trong pha 3.
- Huấn luyện và chọn cây thuộc pha 4.
:Đánh giá rồi triển khai
- Đối chiếu mức giảm rời mạng với mục tiêu trong pha 5.
- Tích hợp hệ thống và theo dõi hiệu quả ở pha 6.
!Khám phá và kiểm tra đều thuộc Data Understanding. Khi tạo cột mới để học mô hình, công việc đã sang Data Preparation.

#0:22–38|Chọn mô hình gợi ý phim từ kết quả kiểm thử
?Ba lượt chấm phim được giữ lại có điểm thật (5, 2, 4).
- Dự đoán theo trung bình phim là (3, 3, 4), mô hình mới cho (4, 2, 5).
- Hãy thiết kế phép so sánh bằng sai số tuyệt đối trung bình MAE và chọn phương án.
@Điểm trên ba cặp kiểm thử
|Cặp|Điểm thật|Trung bình phim|Mô hình mới
|1|5|3|4
|2|2|3|2
|3|4|4|5
:Thiết lập tập kiểm thử chung
- Mỗi đơn vị đánh giá là một cặp người dùng và phim.
- Che cả ba điểm trước khi tính trung bình phim và học mô hình.
- Dùng đúng ba cặp đó để đo cả hai phương án.
:Tính lỗi của phương án đối chứng
- Lấy trị tuyệt đối của hiệu giữa điểm thật và dự đoán.
- Phương án trung bình phim cho các sai số 2, 1, 0.
- MAE bằng (2 + 1 + 0)/3 = 1.
=\mathrm{MAE}=\frac1n\sum_i \lvert r_i-\hat r_i\rvert
:So sánh với mô hình mới
- Mô hình mới có các sai số 1, 0, 1.
- MAE bằng 2/3 ≈ 0,667.
- Mức giảm tương đối là (1 − 2/3)/1 ≈ 33,3%.
=\frac{\mathrm{MAE}_0-\mathrm{MAE}_1}{\mathrm{MAE}_0}=\frac{1-2/3}{1}=\frac13
!Mô hình mới tốt hơn trên ba cặp đã xét. Cần kiểm tra trên nhiều người và phim hơn trước khi kết luận cho toàn hệ thống.

#0:22–38|Thiết kế một đối chứng gợi ý phim
?Muốn biết thuật toán mới có dự đoán điểm phim tốt hơn trung bình từng phim.
- Hãy chọn đơn vị, cách chia dữ liệu và tiêu chí quyết định.
:Chọn đơn vị
- Một quan sát là điểm của một người dùng cho một phim.
- Giữ lại các lượt đánh giá sau một mốc thời gian để kiểm thử.
:Xây dựng đối chứng
- Chỉ dùng phần học để tính trung bình từng phim.
- Một phim có các điểm 3, 4, 5 được dự đoán bằng (3 + 4 + 5)/3 = 4.
:So sánh trên cùng mẫu
=\mathrm{MAE}=\frac1n\sum_i\lvert r_i-\hat r_i\rvert
- Nếu điểm thật là 5 và dự báo mới là 4,5 thì sai số tuyệt đối lần lượt là 1 và 0,5.
- Làm tương tự trên mọi cặp kiểm thử rồi lấy trung bình.
!Chọn phương án có MAE thấp hơn trên cùng tập đánh giá. Một lượt đơn lẻ chỉ minh họa cách chấm.

#1:4–22|Đọc đúng các con số trên phiếu giao hàng
?Hai kiện hàng có mã tuyến 01 và 02, mức ưu tiên thấp và cao, nhiệt độ 10°C và 20°C, khối lượng 2 kg và 4 kg.
- Xác định thang đo từng trường.
- Trong các trường số, trường nào cho phép nói kiện thứ hai có giá trị gấp đôi?
@Phiếu giao hàng
|Trường|Kiện 1|Kiện 2
|Mã tuyến|01|02
|Ưu tiên|Thấp|Cao
|Nhiệt độ|10°C|20°C
|Khối lượng|2 kg|4 kg
:Xét mã tuyến và mức ưu tiên
- Mã tuyến chỉ định danh.
- Đổi 01 thành A và 02 thành B vẫn giữ nguyên thông tin.
- Mức ưu tiên là thứ bậc vì biết cao đứng trên thấp nhưng chưa có đơn vị đo chênh lệch.
:Kiểm tra tỷ số khi đổi thang nhiệt độ
- Nhiệt độ Celsius là thang khoảng.
- Chênh lệch là 20 − 10 = 10°C.
- Đổi theo F = 1,8C + 32 được 50°F và 68°F.
- Tỷ số 68/50 = 1,36 khác 20/10 = 2.
=\frac{20}{10}=2,\qquad\frac{68}{50}=1{,}36
:Kiểm tra tỷ số khi đổi đơn vị khối lượng
- Khối lượng có gốc 0 tuyệt đối.
- Tỷ số 4/2 = 2 vẫn giữ nguyên khi đổi thành 4.000/2.000 gam.
=\frac{4}{2}=\frac{4000}{2000}=2
!Chỉ có thể nói khối lượng kiện thứ hai gấp đôi kiện thứ nhất. Với nhiệt độ đã cho, hãy báo chênh lệch 10°C.

#1:4–22|Phân loại bốn thang đo
?Xét mã lớp 01 và 02, xếp loại khá và giỏi, nhiệt độ 10°C và 20°C, khối lượng 10 kg và 20 kg.
- Xác định phép so sánh có nghĩa cho từng cặp.
:Kiểm tra thứ tự
- Mã lớp chỉ phân biệt hai lớp nên là nominal.
- Xếp loại có thứ tự nên là ordinal, chưa biết chênh lệch bằng bao nhiêu.
:Kiểm tra phép trừ
- Nhiệt độ chênh 20 − 10 = 10°C.
- Khi đổi sang °F, tỷ số thành 68/50 thay vì 2 nên Celsius là thang khoảng.
:Kiểm tra gốc 0
- Khối lượng có gốc 0 tuyệt đối.
- Đổi ra gam vẫn có 20.000/10.000 = 2.
!Lần lượt là định danh, thứ bậc, khoảng và tỷ lệ. Chỉ cặp khối lượng cho phép kết luận gấp đôi.

#1:24–47|Chia tập cho chuỗi đo nhiệt độ
?Ba cảm biến cùng ghi mỗi giờ một lần trong 10 ngày trọn vẹn.
- Mục tiêu là dự báo nhiệt độ giờ kế tiếp trên chính ba thiết bị này.
- Dành hai ngày cuối để kiểm thử.
- Hỏi có bao nhiêu bản ghi mỗi phần và có nên trộn ngẫu nhiên trước khi chia không?
:Xác định đơn vị quan sát
- Mỗi hàng là một cảm biến tại một giờ.
- Tổng số bản ghi là 3 × 24 × 10 = 720.
- Các hàng thuộc cùng cảm biến tạo thành chuỗi thời gian.
:Chia theo thời điểm cần dự báo
- Chia theo thời điểm của giá trị cần dự báo.
- Tám ngày đầu có 3 × 24 × 8 = 576 bản ghi.
- Hai ngày cuối có 3 × 24 × 2 = 144 bản ghi.
=N_{\rm train}+N_{\rm test}=576+144=720
:Kiểm tra giả định độc lập
- Hai giờ liền nhau trên một cảm biến có thể tương quan, nên chưa thể coi các hàng là IID.
- Trộn ngẫu nhiên có thể cho mô hình học dữ liệu tương lai để dự báo quá khứ.
!Giữ thứ tự thời gian với 576 bản ghi trước và 144 bản ghi sau. Đây là số hàng dữ liệu gốc. Mẫu đầu của mỗi chuỗi sẽ thiếu giá trị giờ trước nếu dùng đặc trưng trễ.

#1:24–47|Đánh giá giả định IID với cảm biến
?Một thiết bị đo mỗi giây.
- Nhóm trộn mọi dòng trước khi chia tập để dự báo tương lai.
- Xác định rủi ro và đề xuất cách chia.
:Xét tính độc lập
- Hai số đo liên tiếp có thể cùng chịu ảnh hưởng của một thay đổi môi trường.
- Việc đảo thứ tự không loại bỏ phụ thuộc.
:Xét phân phối
- Nếu thiết bị chạy hai chế độ ngày và đêm, trung bình hoặc độ phân tán có thể thay đổi theo thời gian.
:Thiết kế đánh giá
- Chọn một mốc thời gian.
- Học và ước lượng các bước chuẩn hóa ở phần trước mốc, đánh giá dự báo ở phần sau.
!Không thể suy ra IID chỉ nhờ trộn dòng. Tách theo thời gian phù hợp với mục đích dự báo tương lai.

#1:50–58|Chọn số đại diện cho thời gian chờ
?Thời gian chờ của sáu người là 8, 5, 6, 5, 30, 6 phút.
- Tính mean, median, mode, midrange.
- Nếu người cuối trong dãy đã sắp xếp phải chờ 60 phút thay vì 30, chỉ số nào còn giữ nguyên?
:Sắp xếp và tính trung bình
- Sắp tăng dần thành 5, 5, 6, 6, 8, 30.
- Tổng là 60 nên mean = 60/6 = 10 phút.
=\bar x=\frac{5+5+6+6+8+30}{6}=10
:Xác định trung vị và các mode
- Có 6 số, lấy trung bình vị trí 3 và 4 được median = (6 + 6)/2 = 6.
- Cả 5 và 6 đều xuất hiện hai lần, nhiều nhất, nên có hai mode.
:Xét ảnh hưởng của giá trị lớn nhất
- Midrange = (5 + 30)/2 = 17,5.
- Đổi 30 thành 60 làm tổng tăng 30 nên mean mới bằng 90/6 = 15.
- Midrange mới là (5 + 60)/2 = 32,5.
=\mathrm{midrange}=\frac{x_{\min}+x_{\max}}{2}
!Hai số giữa và tần số của 5, 6 không đổi. Median vẫn là 6 phút, hai mode vẫn là 5 và 6 phút. Median phù hợp để mô tả thời gian chờ điển hình khi có một lần chờ rất lâu.

#1:50–58|Đo mức nhạy với ngoại lệ
?Với dãy 2, 3, 3, 4, 28, tính bốn độ đo trung tâm rồi thay 28 bằng 100.
- Đại lượng nào thay đổi?
:Tính trung bình và trung điểm hai cực trị
=\bar x=\frac{\sum_i x_i}{n},\qquad m=\frac{x_{\min}+x_{\max}}{2}
- Tổng ban đầu bằng 40.
- Mean = 40/5 = 8.
- Midrange = (2 + 28)/2 = 15.
:Xác định trung vị và mode
- Vị trí (5 + 1)/2 = 3 chứa giá trị 3.
- Giá trị 3 xuất hiện hai lần, nhiều nhất, nên cả hai độ đo bằng 3.
:Thay cực trị
- Tổng mới là 40 − 28 + 100 = 112.
- Mean mới bằng 112/5 = 22,4.
- Midrange mới bằng (2 + 100)/2 = 51.
!Mean và midrange tăng. Median và mode đều giữ giá trị 3.

#1:60–75, 100|Dựng boxplot và tính phương sai
?Cho bảy số 2, 4, 4, 5, 6, 7, 21.
- Bỏ trung vị khi chia đôi dãy.
- Hãy tìm các tứ phân vị, râu hộp, ngoại lệ theo quy tắc 1,5 IQR và độ lệch chuẩn khi chia phương sai cho n.
:Chia dãy và tìm các tứ phân vị
- Dãy đã tăng.
- Số thứ tư là Q₂ = 5.
- Nửa dưới (2, 4, 4) cho Q₁ = 4.
- Nửa trên (6, 7, 21) cho Q₃ = 7.
:Tính hàng rào và xác định hai râu
- IQR = 7 − 4 = 3.
- Hai hàng rào là 4 − 1,5 × 3 = −0,5 và 7 + 1,5 × 3 = 11,5.
- Quan sát nhỏ nhất và lớn nhất trong hàng rào là 2 và 7.
=L=Q_1-1{,}5\,IQR,\qquad U=Q_3+1{,}5\,IQR
:Tính trung bình và độ lệch
- Giữ đủ 7 số khi tính độ phân tán.
- Tổng bằng 49 nên trung bình là 7.
- Các độ lệch là −5, −3, −3, −2, −1, 0, 14.
@Độ lệch quanh trung bình 7
|Giá trị|Số lần|Độ lệch|Tổng bình phương
|2|1|−5|25
|4|2|−3|18
|5|1|−2|4
|6|1|−1|1
|7|1|0|0
|21|1|14|196
|Tổng|7|—|244
:Tính phương sai và độ lệch chuẩn
- Tổng bình phương độ lệch là 25 + 9 + 9 + 4 + 1 + 0 + 196 = 244.
- Phương sai là 244/7 ≈ 34,857.
- Lấy căn được ~\sigma=\sqrt{244/7}\approx5{,}904~.
=\sigma^2=\frac{\sum_i(x_i-\bar x)^2}{n}=\frac{244}{7}
!Hộp trải từ 4 tới 7, vạch giữa ở 5. Hai râu kết thúc ở 2 và 7. Điểm 21 được vẽ riêng và vẫn được tính vào độ lệch chuẩn 5,904.

#1:60–75, 100|Phân tích tuổi của 27 người · Slide 100
?Dãy tuổi đã sắp tăng là 13, 15, 16, 16, 19, 20, 20, 21, 22, 22, 25, 25, 25, 25, 30, 33, 33, 35, 35, 35, 35, 36, 40, 45, 46, 52, 70.
- Tính các độ đo trung tâm, tóm tắt năm số, xác định râu hộp và ngoại lệ. Tính phương sai với mẫu số ~n~ rồi lấy độ lệch chuẩn.
:Tính trung bình, trung vị, mode và trung điểm hai cực trị
- Cộng 27 tuổi được 809. Trung vị ở vị trí (27 + 1)/2 = 14 nên bằng 25.
=\bar x=\frac{\sum x_i}{n}=\frac{809}{27}\approx29{,}96
- Tuổi 25 và 35 cùng xuất hiện 4 lần, nhiều nhất. Dãy có hai mode.
=\mathrm{midrange}=\dfrac{13+70}{2}=41{,}5
:Tìm các tứ phân vị
- Loại vị trí thứ 14 khi chia đôi. Mỗi nửa còn 13 số, nên lấy vị trí thứ 7 trong từng nửa.
- Trên dãy gốc hai vị trí này là 7 và 21, cho ~Q_1=20~ và ~Q_3=35~.
@Tóm tắt năm số
|Min|~Q_1~|Trung vị|~Q_3~|Max
|13|20|25|35|70
:Xác định các mốc để vẽ boxplot
- ~IQR=35-20=15~. Khoảng mở rộng mỗi phía là ~1{,}5\times15=22{,}5~.
- Hàng rào dưới là 20 − 22,5 = −2,5. Hàng rào trên là 35 + 22,5 = 57,5.
- Vẽ hộp từ 20 tới 35, vạch giữa ở 25. Hai râu kéo tới 13 và 52. Đánh dấu riêng 70 vì vượt 57,5.
:Tính phương sai và độ lệch chuẩn
- Bình phương từng số rồi cộng được ~\sum x_i^2=28\,595~. Giữ cả tuổi 70 khi tính.
=\sigma^2=\frac{28\,595}{27}-\left(\frac{809}{27}\right)^2\approx161{,}295
=\sigma=\sqrt{\sigma^2}\approx12{,}70
!Tuổi trung bình gần 29,96, trung vị 25, độ lệch chuẩn gần 12,70 tuổi. Tóm tắt năm số là (13, 20, 25, 35, 70), trong khi râu trên chỉ tới 52.

#1:78–85, 98, 101–103|Đo liên hệ giữa số giờ học và điểm kiểm tra
?Bốn sinh viên có số giờ học X = (1, 2, 3, 4) và điểm Y = (4, 6, 5, 9) theo cùng thứ tự.
- Tính hiệp phương sai mẫu và Pearson.
- Có thể khẳng định học thêm một giờ làm điểm tăng một lượng cố định không?
:Tính trung bình và độ lệch của từng cặp
%pearson
- Trung bình của X là 10/4 = 2,5 và của Y là 24/4 = 6.
- Trừ trung bình được dₓ = (−1,5; −0,5; 0,5; 1,5), dᵧ = (−2, 0, −1, 3).
@Tích độ lệch theo sinh viên
|X|Y|~d_x~|~d_y~|~d_xd_y~
|1|4|−1,5|−2|3
|2|6|−0,5|0|0
|3|5|0,5|−1|−0,5
|4|9|1,5|3|4,5
|Tổng|—|0|0|7
:Tính hiệp phương sai mẫu
- Tổng tích độ lệch bằng 3 + 0 − 0,5 + 4,5 = 7.
- Hiệp phương sai mẫu dùng n − 1 = 3 nên bằng 7/3 ≈ 2,333.
=s_{XY}=\frac{\sum_i d_{x_i}d_{y_i}}{n-1}=\frac{7}{3}
:Chuẩn hóa để tính hệ số Pearson
- Hai tổng bình phương bằng 2,25 + 0,25 + 0,25 + 2,25 = 5 và 4 + 0 + 1 + 9 = 14.
- Do đó ~r=\dfrac{7}{\sqrt{5\cdot14}}\approx0{,}837~.
=r=\frac{\sum_i d_{x_i}d_{y_i}}{\sqrt{\sum_i d_{x_i}^2\sum_i d_{y_i}^2}}
!Mẫu cho thấy liên hệ tuyến tính dương. Ngay trong dữ liệu, từ 2 tới 3 giờ thì điểm giảm từ 6 xuống 5. Hệ số này không xác lập mức tăng cố định hay quan hệ nhân quả.

#1:78–85, 98, 101–103|Kiểm tra tương quan âm hoàn hảo
?Với X = (1, 2, 3), Y = (6, 4, 2), tính hiệp phương sai mẫu và Pearson.
:Định tâm hai cột
%negative
- Trung bình là 2 và 4.
- Hai dãy lệch là (−1, 0, 1) và (2, 0, −2).
:Tính hiệp phương sai
- Tổng tích bằng −2 + 0 − 2 = −4.
- Chia cho 3 − 1 được −2.
:Chuẩn hóa
- Hai tổng bình phương là 1 + 0 + 1 = 2 và 4 + 0 + 4 = 8.
=r=\dfrac{-4}{\sqrt{2\cdot8}}=-1
!Hiệp phương sai mẫu bằng −2. Pearson bằng −1 vì mọi cặp nằm trên đường Y = 8 − 2X.

#1:87–88|Tính Spearman khi hai người đồng hạng
?Bốn người có điểm X = (10, 10, 20, 30) và Y = (1, 3, 2, 4).
- Xếp hạng tăng dần và tính Spearman, làm tròn ba chữ số thập phân.
:Gán hạng trung bình cho điểm trùng
%ties
- Hai điểm 10 chiếm vị trí 1 và 2 nên cùng nhận hạng 1,5.
- Vậy Rₓ = (1,5; 1,5; 3; 4) và Rᵧ = (1, 3, 2, 4).
:Trừ trung bình trên hai dãy hạng
- Trung bình mỗi dãy hạng là 2,5.
- Trừ đi 2,5 được (−1; −1; 0,5; 1,5) và (−1,5; 0,5; −0,5; 1,5).
@Hạng của từng người và tích sau định tâm
|Người|~R_X~|~R_Y~|Tích độ lệch
|1|1,5|1|1,5
|2|1,5|3|−0,5
|3|3|2|−0,25
|4|4|4|2,25
|Tổng|10|10|3
:Tính tổng tích và hai tổng bình phương
- Tổng tích bằng 1,5 − 0,5 − 0,25 + 2,25 = 3.
- Tổng bình phương của dãy đầu bằng 1 + 1 + 0,25 + 2,25 = 4,5, của dãy sau bằng 5.
=\rho_s=r(R_X,R_Y)=\frac{3}{\sqrt{4{,}5\times 5}}
!Tính Pearson trên hai dãy hạng được ~\rho_s=\dfrac{3}{\sqrt{4{,}5\cdot5}}\approx0{,}632~. Cách này xử lý trực tiếp trường hợp đồng hạng.

#1:87–88|Tính Spearman không có hạng trùng
?Cho hai dãy hạng (1, 2, 3, 4) và (1, 3, 2, 4).
- Tính Spearman và nêu cách xử lý nếu có đồng hạng.
:Tính hiệu hạng
%order
- Từng hiệu là 0, −1, 1, 0.
- Tổng bình phương bằng 0 + 1 + 1 + 0 = 2.
:Áp dụng công thức rút gọn
- Không có đồng hạng nên ~\rho_s=1-\dfrac{6\sum d_i^2}{n(n^2-1)}~.
- Thay số được 1 − 12/60 = 0,8.
:Xét ngoại lệ
- Với dãy (5, 5, 8), hai số 5 cùng nhận hạng (1 + 2)/2 = 1,5.
- Số 8 nhận hạng 3.
- Khi đó dùng Pearson trên hạng.
!Spearman của hai dãy đề cho là 0,8. Công thức rút gọn trên dùng khi không có hạng trùng.

#1:90–96, 104|Ngành học và sở thích chơi game · Slide 104
?Khảo sát ~N=800~ sinh viên thuộc ba ngành. Mỗi người chọn một trong hai phương án về sở thích chơi game. Giả sử các câu trả lời độc lập giữa các sinh viên.
- Bảng có ~r=3~ hàng và ~c=2~ cột phân loại. Hàng và cột tổng không tính vào kích thước này.
- Tính tần số kỳ vọng từng ô. Dùng kiểm định Pearson ~\chi^2~ ở mức ý nghĩa ~\alpha=0{,}05~ để xét liên hệ giữa ngành học và sở thích chơi game.
@Bảng tần số quan sát ~O_{ij}~
|Ngành học|Thích|Không thích|Tổng hàng ~R_i~
|Toán|130|100|230
|Lịch sử|35|165|200
|Khoa học máy tính|280|90|370
|Tổng cột ~C_j~|445|355|~N=800~
:Đặt giả thuyết
- ~H_0~ — Ngành học và sở thích chơi game độc lập với nhau.
- ~H_1~ — Ngành học và sở thích chơi game có liên hệ với nhau.
- Kiểm tra tổng hai chiều. Tổng hàng là 230 + 200 + 370 = 800, tổng cột là 445 + 355 = 800.
:Tính tần số kỳ vọng
- Nếu ~H_0~ đúng, mỗi hàng có cùng tỷ lệ thích chơi game là ~445/800~ và tỷ lệ không thích là ~355/800~.
=E_{ij}=\frac{R_i C_j}{N}
- Hàng 1 · Toán, ~R_1=230~
=E_{11}=\frac{230\times445}{800}=127{,}9375
=E_{12}=\frac{230\times355}{800}=102{,}0625
- Hàng 2 · Lịch sử, ~R_2=200~
=E_{21}=\frac{200\times445}{800}=111{,}25
=E_{22}=\frac{200\times355}{800}=88{,}75
- Hàng 3 · Khoa học máy tính, ~R_3=370~
=E_{31}=\frac{370\times445}{800}=205{,}8125
=E_{32}=\frac{370\times355}{800}=164{,}1875
- Giá trị kỳ vọng nhỏ nhất là 88,75, lớn hơn 5. Tổng kỳ vọng theo mỗi hàng và cột đều khớp với tổng quan sát.
:Tính thống kê ~\chi^2~ từ sáu ô
- Với từng ô, lấy tần số quan sát trừ tần số kỳ vọng, bình phương rồi chia cho chính tần số kỳ vọng.
=\chi^2=\sum_{i=1}^{3}\sum_{j=1}^{2}\frac{(O_{ij}-E_{ij})^2}{E_{ij}}
- Ô (1, 1) · ~\dfrac{(130-127{,}9375)^2}{127{,}9375}\approx0{,}033~
- Ô (1, 2) · ~\dfrac{(100-102{,}0625)^2}{102{,}0625}\approx0{,}042~
- Ô (2, 1) · ~\dfrac{(35-111{,}25)^2}{111{,}25}\approx52{,}261~
- Ô (2, 2) · ~\dfrac{(165-88{,}75)^2}{88{,}75}\approx65{,}511~
- Ô (3, 1) · ~\dfrac{(280-205{,}8125)^2}{205{,}8125}\approx26{,}742~
- Ô (3, 2) · ~\dfrac{(90-164{,}1875)^2}{164{,}1875}\approx33{,}521~
- Cộng bằng giá trị chưa làm tròn. Các số dưới đây được hiển thị đến ba chữ số thập phân.
=\begin{aligned}\chi^2&\approx0{,}033+0{,}042+52{,}261\\&\quad+65{,}511+26{,}742+33{,}521\\&\approx\mathbf{178{,}11}\end{aligned}
:Tính bậc tự do và ra quyết định
=df=(r-1)(c-1)=(3-1)(2-1)=2
- Với 2 bậc tự do và mức ý nghĩa 5%, tra bảng đuôi phải được ngưỡng ~\chi^2_{0{,}95;\,2}\approx5{,}991~.
- Vì ~178{,}11>5{,}991~, bác bỏ ~H_0~.
!Có bằng chứng thống kê ở mức 5% cho thấy ngành học và sở thích chơi game có liên hệ. Trong mẫu, tỷ lệ thích chơi game là 130/230 ≈ 56,52% ở ngành Toán, 35/200 = 17,50% ở ngành Lịch sử và 280/370 ≈ 75,68% ở ngành Khoa học máy tính. Kiểm định này không xác định nguyên nhân của khác biệt.

#1:90–96, 104|Kiểm định lựa chọn hình thức học
?Khảo sát 100 sinh viên độc lập. Kiểm tra năm học và hình thức học ưa thích có liên hệ không. Dùng Pearson ~\chi^2~ không hiệu chỉnh ở mức 5%.
@Tần số quan sát
|Năm học|Trực tuyến|Tại lớp|Tổng
|Năm nhất|30|20|50
|Năm hai|10|40|50
|Tổng|40|60|100
:Đặt giả thuyết
- ~H_0~ — Năm học và hình thức học độc lập.
- ~H_1~ — Hai thuộc tính có liên hệ.
:Tính kỳ vọng của bốn ô
=E_{ij}=\frac{R_iC_j}{N}
- Hai hàng đều có tổng 50. Cột trực tuyến có tổng 40, cột tại lớp có tổng 60.
=E_{11}=E_{21}=\frac{50\times40}{100}=20
=E_{12}=E_{22}=\frac{50\times60}{100}=30
- Cả bốn tần số kỳ vọng đều lớn hơn 5.
:Tính đóng góp của từng ô và cộng lại
=\chi^2=\sum_{i,j}\frac{(O_{ij}-E_{ij})^2}{E_{ij}}
- Năm nhất, trực tuyến · ~(30-20)^2/20=5~
- Năm nhất, tại lớp · ~(20-30)^2/30=10/3~
- Năm hai, trực tuyến · ~(10-20)^2/20=5~
- Năm hai, tại lớp · ~(40-30)^2/30=10/3~
=\chi^2=5+\frac{10}3+5+\frac{10}3=\frac{50}3\approx16{,}667
:Tính bậc tự do và so sánh với ngưỡng
- ~df=(2-1)(2-1)=1~. Ngưỡng đuôi phải ở mức 5% là 3,841.
- Vì 16,667 > 3,841 nên bác bỏ ~H_0~.
!Có bằng chứng về liên hệ giữa hai thuộc tính. Tỷ lệ chọn trực tuyến ở nhóm năm nhất là 30/50 = 60%, ở nhóm năm hai là 10/50 = 20%.

#2:4–25|Điền giá trị thiếu mà không dùng tập kiểm thử
?Thời gian xử lý đơn trong tập học là 4, 5, 7, 60 và một ô thiếu, đơn vị phút.
- Tập kiểm thử có ba giá trị 8, thiếu, 12.
- Quy định dùng trung vị và thêm cột báo thiếu.
- Hãy biến đổi cả hai tập, biết 60 là số đo đã xác minh.
@Thời gian xử lý đơn (phút)
|Tập|Các giá trị ban đầu
|Học|4, 5, 7, 60, thiếu
|Kiểm thử|8, thiếu, 12
:Kiểm tra dữ liệu và giữ giá trị hợp lệ
- Giữ 60 vì đó là quan sát có thật.
- Loại riêng ô thiếu khỏi phép ước lượng.
- Dãy đã biết trong tập học là 4, 5, 7, 60.
:Tính trung vị trên tập học
- Trung vị bằng (5 + 7)/2 = 6.
- Nếu dùng trung bình sẽ được (4 + 5 + 7 + 60)/4 = 19, chịu ảnh hưởng lớn từ lần xử lý 60 phút.
=\mathrm{median}=\frac{x_{(2)}+x_{(3)}}2=\frac{5+7}2=6
:Gắn cờ và điền cùng một giá trị
- Trước khi điền, ghi 1 tại vị trí thiếu và 0 tại vị trí có số đo.
- Tập học có cờ (0, 0, 0, 0, 1), tập kiểm thử có cờ (0, 1, 0).
!Dùng cùng giá trị 6 cho cả hai tập. Tập học thành (4, 5, 7, 60, 6), tập kiểm thử thành (8, 6, 12). Không tính lại trung vị từ dữ liệu kiểm thử.

#2:4–25|Chọn giá trị thay thế cho thu nhập thiếu
?Thu nhập đã biết của bốn người là 4, 5, 6, 105 triệu đồng.
- Cần điền thu nhập thiếu của người thứ năm bằng một giá trị điển hình ít bị ngoại lệ chi phối.
- Có nên điền ngày nghỉ việc của người đang làm không?
:Tính trung bình
- Tổng bằng 120.
- Chia 4 được 30 triệu đồng, cao hơn ba trong bốn số đã biết.
:Tính trung vị
=\mathrm{median}=\frac{x_{(2)}+x_{(3)}}2
- Dãy đã tăng, hai vị trí giữa là 5 và 6.
- Trung vị bằng (5 + 6)/2 = 5,5 triệu đồng.
:Xét ý nghĩa ô trống
- Thu nhập bị thất lạc có thể điền kèm cờ báo thiếu.
- Ngày nghỉ việc chưa phát sinh nên được đánh dấu chưa áp dụng.
!Điền thu nhập 5,5 triệu đồng và ghi nhận đây là giá trị ước lượng. Giữ trống ngày nghỉ việc.

#2:26–36|Gộp hai nguồn và làm trơn theo bin
?Nguồn A ghi độ dài 8, 2, 5 cm.
- Nguồn B ghi 120, 130, 180 mm.
- Sáu bản ghi thuộc sáu sản phẩm khác nhau.
- Đổi về cm, chia hai bin bằng số phần tử rồi làm trơn theo trung bình, trung vị và biên gần nhất.
- Khi hòa, chọn biên dưới.
:Đổi đơn vị và chia bin cùng kích thước
- Chia số đo ở B cho 10 được 12, 13, 18 cm.
- Ghép rồi sắp tăng thành 2, 5, 8, 12, 13, 18.
- Mỗi bin có 6/2 = 3 phần tử.
:Làm trơn bằng trung bình
- Hai bin là (2, 5, 8) và (12, 13, 18).
- Trung bình lần lượt là 15/3 = 5 và 43/3 ≈ 14,333.
- Thay cả ba phần tử mỗi bin bằng trung bình tương ứng.
=\bar x_j=\frac{1}{n_j}\sum_{i\in B_j}x_i
:So sánh trung vị và biên gần nhất
- Hai trung vị là 5 và 13.
- Với biên, số 5 cách 2 và 8 cùng 3 đơn vị nên chọn 2.
- Số 13 cách 12 một đơn vị và cách 18 năm đơn vị nên chọn 12.
@Đối chiếu ba cách làm trơn (cm)
|Giá trị|Trung bình|Trung vị|Biên
|2|5|5|2
|5|5|5|2
|8|5|5|8
|12|43/3|13|12
|13|43/3|13|12
|18|43/3|13|18
!Theo thứ tự tăng, cách dùng trung bình cho ba số 5 rồi ba số 43/3. Dùng trung vị cho (5, 5, 5, 13, 13, 13). Dùng biên cho (2, 2, 8, 12, 12, 18) cm.

#2:26–36|Làm trơn một bin bằng ba quy tắc
?Bin đã sắp chứa 4, 8, 9, 15.
- Tính kết quả làm trơn bằng mean, median và biên gần nhất.
:Dùng mean
=\bar x_B=\frac{\sum_{i\in B}x_i}{n_B}
- Tổng bằng 36.
- Mean = 36/4 = 9 nên cả bốn số thành 9.
:Dùng median
- Hai số giữa là 8 và 9.
- Median = 17/2 = 8,5 nên cả bốn số thành 8,5.
:So khoảng cách đến hai biên
- Giá trị 8 cách 4 và 15 lần lượt 4 và 7.
- Giá trị 9 cách hai biên 5 và 6.
- Cả hai gần 4 hơn.
- Hai đầu giữ nguyên.
!Dùng biên cho (4, 4, 4, 15). Hai phương pháp đầu lần lượt cho bốn giá trị 9 và bốn giá trị 8,5.

#2:38–51, 60|Biến giá bán thành đặc trưng phân loại
?Giá sản phẩm nằm trong [1, 1.000] nghìn đồng.
- Chia thành ba khoảng đều trên thang log rồi mã hóa one-hot theo thứ tự rẻ, vừa, cao.
- Giá đúng mốc trong thuộc khoảng bên phải.
- Hãy mã hóa các giá 9, 10, 100, 1.000.
:Tìm tỷ số giữa hai mốc
- Khoảng đều trên thang log có tỷ số giữa hai mốc liên tiếp cố định.
- Gọi tỷ số là r, ta có 1 × r³ = 1.000 nên r = 10.
=r=\left(\frac{b}{a}\right)^{1/k}=\sqrt[3]{1000}=10
:Lập khoảng và quy định cận
- Nhân liên tiếp với 10 được các mốc 1, 10, 100, 1.000.
- Ba khoảng là [1, 10), [10, 100) và [100, 1.000].
- Khoảng cuối chứa cận trên của miền.
:Gán nhóm và mã hóa từng sản phẩm
- Giá 9 thuộc nhóm rẻ, 10 thuộc nhóm vừa, 100 và 1.000 thuộc nhóm cao.
- Mỗi hàng chỉ bật cột ứng với nhóm đã chọn.
@Bảng chỉ báo sau mã hóa
|Giá|Rẻ|Vừa|Cao
|9|1|0|0
|10|0|1|0
|100|0|0|1
|1.000|0|0|1
!Bốn vector theo thứ tự đề bài là (1, 0, 0), (0, 1, 0), (0, 0, 1), (0, 0, 1). Hai mốc 10 và 100 đều được gán vào nhóm phía phải.

#2:38–51, 60|Chia khoảng theo log và mã hóa chuỗi
?Chia miền [1, 1.000] thành ba khoảng đều log.
- Với chuỗi (1, 3, 6, 8), lấy cửa sổ không chồng dài 2, ký hiệu L nếu trung bình dưới 4,5 và H nếu còn lại.
:Tìm mốc chia
- Tỷ số giữa các mốc là ~\sqrt[3]{1000/1}=10~.
- Nhân lần lượt với 10 được 1, 10, 100, 1.000.
:Lấy trung bình cửa sổ
- Cửa sổ đầu cho (1 + 3)/2 = 2.
- Cửa sổ sau cho (6 + 8)/2 = 7.
:Áp dụng ngưỡng
- Vì 2 < 4,5 nên ký hiệu đầu là L.
- Vì 7 ≥ 4,5 nên ký hiệu sau là H.
!Ba khoảng có bốn mốc 1, 10, 100, 1.000. Chuỗi rút gọn là LH.

#2:52–59|Chuẩn hóa một cột theo ba cách
?Cột dữ liệu học gồm 10, 20, 30, 40.
- Với giá trị 30, tính min–max về [−1, 1], z-score dùng phương sai chia n và decimal scaling.
- Nếu xuất hiện giá trị mới 50, min–max đã học cho kết quả nào khi không cắt ngưỡng?
:Co giãn theo min–max
=x'=a+\frac{x-m}{M-m}(b-a)
- Cận gốc là 10 và 40.
- Vị trí tương đối của 30 là (30 − 10)/(40 − 10) = 2/3.
- Nhân độ rộng 2 rồi cộng cận dưới −1 được 1/3.
:Tính z-score từ phương sai tổng thể
- Trung bình là 25.
- Phương sai là (225 + 25 + 25 + 225)/4 = 125.
- Vậy ~z=\dfrac{30-25}{\sqrt{125}}\approx0{,}447~.
=\sigma^2=\frac1n\sum_i(x_i-\bar x)^2
:Chọn số mũ cho decimal scaling
- Cực trị tuyệt đối bằng 40.
- Chia 10 vẫn được 4, chia 100 còn 0,4 < 1.
- Chọn j = 2 nên 30 đổi thành 0,3.
=j=\min\{k\ge0:\max_i\lvert x_i\rvert/10^k<1\}
!Ba kết quả cho 30 là 1/3, khoảng 0,447 và 0,3. Với 50, giữ tham số cũ được −1 + 2 × (50 − 10)/30 = 5/3. Điểm mới có thể vượt miền đích.

#2:52–59|Đối chiếu ba phép đổi thang
?Với x = 35, xét ba cấu hình độc lập.
- Min–max đổi [20, 80] sang [−1, 1].
- Z-score dùng trung bình 80 và s = 15.
- Decimal scaling có cực trị tuyệt đối 980.
- Tính ba giá trị mới.
:Min–max
=x'=a+\frac{x-m}{M-m}(b-a)
- Vị trí tương đối là (35 − 20)/(80 − 20) = 1/4.
- Đổi sang miền mới được −1 + 2 × 1/4 = −0,5.
:Z-score
=z=\frac{x-\bar x}{s}
- Trừ trung bình được −45, chia cho 15 được −3.
:Decimal scaling
=x'=\frac{x}{10^j},\qquad \max_i\lvert x'_i\rvert<1
- 980/100 = 9,8 còn lớn hơn 1.
- 980/1.000 = 0,98 nên chọn j = 3.
- Giá trị mới là 35/1.000 = 0,035.
!Ba phép lần lượt trả về −0,5, −3 và 0,035 theo các tham số đã cho.

#2:62–75|Tìm trục PCA và chiếu dữ liệu
?Cho ba điểm (1, 1), (2, 2), (3, 3) có cùng đơn vị ở hai chiều.
- Chỉ trừ trung bình, dùng hiệp phương sai mẫu.
- Tìm trục chính thứ nhất có tọa độ đầu dương, tỷ lệ phương sai giữ lại và tọa độ sau chiếu.
:Định tâm dữ liệu
%pca
- Trung bình bằng (2, 2).
- Ba hàng đã định tâm là (−1, −1), (0, 0), (1, 1).
%centered
=X_c=\begin{pmatrix}-1&-1\\0&0\\1&1\end{pmatrix}
:Lập ma trận hiệp phương sai mẫu
- Hai cột giống nhau.
- Mỗi tích vô hướng giữa hai cột bất kỳ bằng 1 + 0 + 1 = 2.
- Chia cho n − 1 = 2 nên ma trận hiệp phương sai có cả bốn phần tử bằng 1.
=S=\frac{X_c^\top X_c}{3-1}=\begin{pmatrix}1&1\\1&1\end{pmatrix}
:Tìm trị riêng và chuẩn hóa trục chính
- Nhân ma trận này với (1, 1) được (2, 2), với (1, −1) được (0, 0).
- Trị riêng là 2 và 0.
- Chuẩn hóa hướng thứ nhất được ~v_1=(1,1)/\sqrt2~.
=\det(S-\lambda I)=(1-\lambda)^2-1=\lambda(\lambda-2)
:Chiếu lên trục và kiểm tra phương sai
- Chiếu từng hàng đã định tâm lên v₁ bằng tích vô hướng.
- Ba kết quả là −2/√2, 0 và 2/√2.
=Z=X_cv_1=\begin{pmatrix}-\sqrt2\\0\\\sqrt2\end{pmatrix}
!Một trục cho tọa độ (−√2, 0, √2) và giữ 2/(2 + 0) = 100% phương sai. Hai cột gốc cùng biến thiên nên một chiều là đủ.

#2:62–75|Chọn số trục PCA theo ngưỡng
?Ba trị riêng là 6, 3, 1.
- Cần giữ ít nhất 85% phương sai.
- Chọn số trục ít nhất và nêu kích thước dữ liệu sau chiếu nếu có n hàng.
:Tính phương sai toàn phần
- Tổng trị riêng là 6 + 3 + 1 = 10.
- Thứ tự hiện tại đã giảm dần.
:Thử từng số trục
=\mathrm{EVR}_k=\frac{\sum_{i=1}^k\lambda_i}{\sum_i\lambda_i}
- Một trục giữ 6/10 = 60%.
- Hai trục giữ (6 + 3)/10 = 90%.
- Mức 85% nằm giữa hai kết quả.
:Kiểm tra kích thước
- Ma trận đã định tâm cỡ n × 3 nhân với hai vector riêng ghép thành ma trận 3 × 2.
!Giữ hai trục. Kết quả có n hàng, 2 cột và bảo toàn 90% phương sai.

#2:77–100|Lấy mẫu phân tầng kết hợp lấy mẫu hệ thống
?Một trường có 120 sinh viên khoa A và 80 sinh viên khoa B.
- Cần lấy 20 người theo tỷ lệ.
- Trong từng khoa, đánh số từ 1 và lấy mẫu hệ thống với điểm đầu ngẫu nhiên đã rút được là 3 ở A và 7 ở B.
- Hãy xác định các vị trí được chọn.
@Quy mô và vị trí đầu
|Khoa|Quy mô|Điểm đầu
|A|120|3
|B|80|7
:Phân bổ cỡ mẫu theo từng khoa
=n_h=n\frac{N_h}{N}
- Tổng là 200 người.
- Khoa A lấy 20 × 120/200 = 12 người, khoa B lấy 20 × 80/200 = 8 người.
- Tổng đúng 20.
:Tính bước nhảy trong mỗi tầng
- Bước nhảy trong A là 120/12 = 10 và trong B là 80/8 = 10.
- Vị trí thứ j bằng điểm đầu cộng 10(j − 1).
=i_j=r+(j-1)k
:Liệt kê vị trí và kiểm tra số người
- Khoa A lấy 3, 13, 23, 33, 43, 53, 63, 73, 83, 93, 103, 113.
- Khoa B lấy 7, 17, 27, 37, 47, 57, 67, 77.
!Mẫu gồm 12 người A và 8 người B, giữ tỷ lệ 60% và 40%. Kiểm tra hai vị trí cuối 113 ≤ 120 và 77 ≤ 80. Cần tránh danh sách có chu kỳ trùng bước nhảy 10.

#2:77–100|Tìm chỉ số lấy mẫu và cỡ tầng
?Lấy 15 người từ 157 người bằng bước nguyên, điểm đầu 7.
- Tìm bốn vị trí đầu, vị trí 10 và 15.
- Với một quần thể khác gồm hai tầng 600 và 400, chia 50 mẫu theo tỷ lệ.
:Xác định bước nhảy
=k=\lfloor157/15\rfloor=10
- Vị trí thứ j là 7 + (j − 1) × 10.
:Thay các chỉ số
- Bốn vị trí đầu là 7, 17, 27, 37.
- Vị trí 10 là 7 + 90 = 97 và vị trí 15 là 7 + 140 = 147.
:Phân bổ theo tầng
- Tổng quy mô bằng 1.000.
- Hai cỡ mẫu là 50 × 600/1.000 = 30 và 50 × 400/1.000 = 20.
!Mẫu hệ thống kết thúc ở 147, trong miền 1 tới 157. Mẫu phân tầng gồm 30 và 20 người.

#3:4–23|Phân loại thư bằng Naive Bayes có làm trơn
?Trong 10 thư có 4 thư rác và 6 thư thường.
- Ở nhóm rác, 3 thư có từ “quà” và 2 thư có liên kết.
- Ở nhóm thường, 0 thư có từ “quà” và 1 thư có liên kết.
- Một thư mới có cả hai dấu hiệu.
- Dùng prior thực nghiệm và Laplace cộng 1 cho từng đặc trưng nhị phân.
- Tính hậu nghiệm và chọn lớp có xác suất cao nhất.
@Số thư mang từng dấu hiệu
|Lớp|Số thư|Có “quà”|Có liên kết
|Rác|4|3|2
|Thường|6|0|1
|Tổng|10|3|3
:Ước lượng prior và xác định mẫu số
- Prior của thư rác là 4/10 và của thư thường là 6/10.
- Mỗi dấu hiệu có 2 trạng thái nên khi làm trơn, cộng 1 vào số đếm có dấu hiệu và cộng 2 vào cỡ lớp.
=P(X_j=1\mid c)=\frac{n_{j,c}+1}{n_c+2}
:Tính điểm cho lớp thư rác
- Với thư rác, hai xác suất là (3 + 1)/6 = 4/6 và (2 + 1)/6 = 3/6.
- Giả định độc lập có điều kiện cho điểm 0,4 × 4/6 × 3/6 = 2/15.
=s_R=\frac4{10}\cdot\frac46\cdot\frac36=\frac2{15}
:Tính điểm cho lớp thư thường
- Với thư thường, các xác suất là (0 + 1)/8 = 1/8 và (1 + 1)/8 = 2/8.
- Điểm bằng 0,6 × 1/8 × 2/8 = 3/160.
=s_T=\frac6{10}\cdot\frac18\cdot\frac28=\frac3{160}
:Chuẩn hóa để có hậu nghiệm
- Quy đồng hai điểm thành 64/480 và 9/480.
- Tổng là 73/480.
- Chia từng điểm cho tổng được 64/73 và 9/73.
=P(R\mid x)=\frac{s_R}{s_R+s_T}=\frac{64}{73}
!Xác suất thư rác khoảng 87,67%, thư thường khoảng 12,33%. Chọn lớp thư rác. Nhờ làm trơn, nhóm thường vẫn có xác suất khác 0 dù chưa gặp từ “quà”.

#3:4–23|Phân lớp hai nhãn và làm trơn Laplace
?Prior A, B là 0,3 và 0,7.
- Likelihood của x là 0,8 và 0,4.
- Tính hậu nghiệm.
- Trong ví dụ làm trơn riêng, một mức chưa xuất hiện trong 10 mẫu lớp A, thuộc tính có 4 mức.
- Tính xác suất sau khi cộng 1.
:Tính điểm từng lớp
=s_c=P(c)P(x\mid c)
- A cho 0,3 × 0,8 = 0,24.
- B cho 0,7 × 0,4 = 0,28.
- Tổng bằng 0,52.
:Chuẩn hóa
=P(A\mid x)=0{,}24/0{,}52\approx0{,}4615
- Tương tự ~P(B\mid x)=0{,}28/0{,}52\approx0{,}5385~.
:Làm trơn xác suất thành phần
- Cộng 1 cho mỗi mức làm tổng tăng từ 10 lên 14.
- Mức vắng mặt có tử số mới 0 + 1 = 1.
!Dự đoán lớp B vì hậu nghiệm lớn hơn. Xác suất của mức chưa gặp sau làm trơn là 1/14.

#3:25–51|Chọn nút gốc bằng information gain
?Có 8 mẫu gồm 4 dương và 4 âm.
- Thuộc tính A chia thành hai nhánh (3 dương, 1 âm) và (1 dương, 3 âm).
- B chia thành (2 dương, 0 âm) và (2 dương, 4 âm).
- ID3 sẽ chọn thuộc tính nào? Dùng log₂.
- Dựng tiếp cây đến độ sâu 2, với gốc ở độ sâu 0. Trong hai mẫu thuộc B₁, một mẫu thuộc A₁ và một mẫu thuộc A₂. Gán nhãn lá theo đa số.
@Số mẫu theo phương án tách
|Nhánh|Dương|Âm|Tổng
|A₁|3|1|4
|A₂|1|3|4
|B₁|2|0|2
|B₂|2|4|6
:Tính entropy của nút cha
=H(D)=-\sum_c p_c\log_2 p_c
- Nút cha có hai lớp đều nhau nên entropy là −2 × 0,5 × log₂ 0,5 = 1 bit.
^root|Trước khi tách, dấu + chỉ mẫu dương và dấu − chỉ mẫu âm.
:Tính gain cho phép tách A
- Hai nhánh A có cùng entropy do hoán đổi tỷ lệ.
- Giá trị bằng −0,75 log₂ 0,75 − 0,25 log₂ 0,25 ≈ 0,8113.
- Trung bình hai nhánh cũng bằng 0,8113 nên gain của A ≈ 0,1887.
=G_A=1-\left(\frac48+\frac48\right)0{,}8113
^a|Thử A ở gốc. Cả hai nhánh đều còn lẫn hai lớp.
:Tính entropy của từng nhánh B
- Nhánh đầu của B thuần nên entropy bằng 0.
- Nhánh sau có tỷ lệ 1/3 và 2/3 nên entropy bằng −(1/3) log₂(1/3) − (2/3) log₂(2/3) ≈ 0,9183.
=H(B_2)=-\frac13\log_2\frac13-\frac23\log_2\frac23
^b|Thử B trên cùng 8 mẫu ban đầu. B₁ đã thuần dương, B₂ còn 6 mẫu.
:Tính gain của B và chọn nút gốc
- Trọng số hai nhánh B là 2/8 và 6/8.
- Entropy sau tách bằng 0,25 × 0 + 0,75 × 0,9183 ≈ 0,6887.
- Gain của B ≈ 1 − 0,6887 = 0,3113.
=G_B=1-\left(\frac28\cdot0+\frac68\cdot0{,}9183\right)
- Chọn B vì 0,3113 > 0,1887 bit. Giữ B₁ làm lá dương.
:Tách tiếp B₂ theo thuộc tính A
- Trong A₁ có 3 dương, 1 âm. Trừ một mẫu dương đã vào B₁, còn 2 dương, 1 âm.
- Trong A₂ có 1 dương, 3 âm. Trừ mẫu dương còn lại của B₁, còn 0 dương, 3 âm.
- Hai nút con có cùng 3 mẫu. Entropy của chúng lần lượt bằng 0,9183 và 0 bit.
=G(A\mid B_2)\approx0{,}918296-\frac36\cdot0{,}918296-\frac36\cdot0=0{,}459148
^ba|Lần tách thứ hai chỉ thay đổi nhánh B₂. Phần màu xanh cho thấy nút vừa tách và hai lá mới.
- Đã đạt độ sâu 2. Nhánh A₁ dự đoán dương theo đa số, còn A₂ thuần âm.
!Cây chọn B ở gốc và chỉ xét A khi gặp B₂. Cây phân đúng 2 + 2 + 3 = 7 trong 8 mẫu, đạt 87,5% trên tập học.

#3:25–51|Đo information gain của một nút
?Nút có 5 dương và 5 âm.
- Hai nhánh sau tách có (4 dương, 0 âm) và (1 dương, 5 âm).
- Tính information gain theo bit.
:Tính entropy cha
- Hai xác suất cùng bằng 1/2.
=H=-2(1/2)\log_2(1/2)=1
:Tính entropy con
^ten|Tách 10 mẫu thành hai nhánh. Nhánh trái thuần dương nên chỉ nhánh phải đóng góp vào entropy sau tách.
- Nhánh thứ nhất thuần nên entropy bằng 0.
- Nhánh thứ hai cho ~-\frac16\log_2\frac16-\frac56\log_2\frac56\approx0{,}650~.
:Tính entropy sau tách
=\mathrm{Gain}=H_{\rm cha}-\sum_j\frac{n_j}{n}H_j
- Dùng hai trọng số 4/10 và 6/10.
- Tổng có trọng số bằng 0,4 × 0 + 0,6 × 0,650 ≈ 0,390 bit.
!Information gain bằng entropy cha trừ entropy sau tách, xấp xỉ 1 − 0,390 = 0,610 bit.

#3:52–61|Chấm một phép tách bằng gain ratio và Gini
?Một nút có 6 mẫu dương và 2 mẫu âm.
- Phép tách tạo nhánh trái (4 dương, 0 âm) và nhánh phải (2 dương, 2 âm).
- Tính SplitInfo, gain ratio và độ giảm Gini.
@Phân bố nhãn theo nhánh
|Nút|Dương|Âm|Tổng
|Trái|4|0|4
|Phải|2|2|4
|Cha|6|2|8
:Tính độ hỗn tạp của nút cha
- Tỷ lệ nhãn ở cha là 3/4 và 1/4.
- Entropy cha bằng −0,75 log₂ 0,75 − 0,25 log₂ 0,25 ≈ 0,8113 bit.
- Gini cha bằng 1 − 0,75² − 0,25² = 0,375.
=G=1-\sum_c p_c^2
:Xác định kích thước và độ thuần của hai nhánh
^eight|Mỗi nhánh nhận 4 mẫu. Nhánh trái thuần dương, nhánh phải có hai lớp bằng nhau.
- Trái thuần nên cả hai độ đo đều bằng 0.
- Phải cân bằng nên entropy bằng 1, Gini bằng 1 − 2 × 0,5² = 0,5.
- Mỗi nhánh có trọng số 4/8 = 0,5.
:Tính gain, SplitInfo và gain ratio
- Entropy sau tách là 0,5 × 0 + 0,5 × 1 = 0,5.
- Gain ≈ 0,3113.
- SplitInfo dùng tỷ lệ kích thước nhánh, bằng −2 × 0,5 log₂ 0,5 = 1 bit.
=GR=\frac{H_{\rm cha}-\sum_j w_j H_j}{-\sum_j w_j\log_2 w_j}=\frac{0{,}3113}{1}
:Tính độ giảm Gini
=\Delta G=G_{\rm cha}-\sum_j w_j G_j
- Gini sau tách bằng 0,5 × 0 + 0,5 × 0,5 = 0,25.
- Trừ khỏi Gini cha được 0,375 − 0,25 = 0,125.
!SplitInfo bằng 1 bit, gain ratio ≈ 0,3113/1 = 0,3113. Độ giảm Gini bằng 0,125.

#3:52–61|So sánh gain ratio và Gini trên cùng phép tách
?Nút cha có 5 dương và 5 âm.
- Hai con là (4 dương, 0 âm) và (1 dương, 5 âm), gain ≈ 0,610 bit.
- Tính gain ratio và độ giảm Gini.
:Tính SplitInfo
- Hai nhánh có tỷ lệ 0,4 và 0,6.
^ten|Hai nút con có trọng số 4/10 và 6/10. Dấu + và − biểu thị số mẫu dương và âm.
=-0{,}4\log_2 0{,}4-0{,}6\log_2 0{,}6\approx0{,}971
:Tính gain ratio
- Lấy gain chia SplitInfo, được 0,610/0,971 ≈ 0,628.
:Tính Gini
=G=1-\sum_c p_c^2
- Gini cha là 1 − 2 × 0,5² = 0,5.
- Gini hai con lần lượt bằng 0 và 1 − 1/36 − 25/36 = 10/36.
- Trung bình có trọng số bằng 0,6 × 10/36 = 1/6.
!Gain ratio xấp xỉ 0,628. Độ giảm Gini là 1/2 − 1/6 = 1/3.

#3:63–80|Chọn luật dự báo giao trễ
?Trong 120 đơn, luật R₁ “nếu giao xa thì trễ” khớp 48 đơn, đúng 36.
- Luật R₂ “nếu giao xa và trời mưa thì trễ” khớp 24 đơn, đúng 21.
- Hãy chọn luật có độ chính xác cao nhất trong các luật phủ ít nhất 25% số đơn.
- Nếu giảm ngưỡng phủ xuống 20% thì sao?
@Hai luật dự báo giao trễ
|Luật|Thỏa tiền đề|Đúng
|R₁|48|36
|R₂|24|21
:Tính độ phủ và độ chính xác của R₁
=\mathrm{coverage}=\frac{n_A}{n},\quad \mathrm{accuracy}=\frac{n_{A,c}}{n_A}
- Độ phủ của R₁ là 48/120 = 40%.
- Độ chính xác trong nhóm thỏa tiền đề là 36/48 = 75%.
:Đo tác động của điều kiện bổ sung
- R₂ có độ phủ 24/120 = 20%, độ chính xác 21/24 = 87,5%.
- Điều kiện mưa đã loại 24 đơn khỏi nhóm được dự đoán.
:Áp dụng ngưỡng phủ trước khi chọn luật
- Ngưỡng 25% đòi hỏi ít nhất 0,25 × 120 = 30 đơn.
- Chỉ R₁ đủ điều kiện.
- Ngưỡng 20% đòi ít nhất 24 đơn nên cả hai đều đạt.
!Ở ngưỡng 25% chọn R₁. Ở ngưỡng 20% chọn R₂ vì 87,5% > 75%. Độ chính xác tăng 12,5 điểm phần trăm nhưng số đơn được phủ giảm một nửa.

#3:63–80|Đánh giá luật duyệt hồ sơ
?Có 200 hồ sơ, 50 thỏa tiền đề, 40 trong số đó được duyệt.
- Thêm điều kiện còn 20 hồ sơ với 19 được duyệt.
- Tính thay đổi độ phủ và độ chính xác của luật dự đoán duyệt.
:Đo trước khi thêm điều kiện
=\mathrm{coverage}=\frac{n_A}{n},\quad \mathrm{accuracy}=\frac{n_{A,c}}{n_A}
- Độ phủ bằng 50/200 = 25%.
- Độ chính xác bằng 40/50 = 80%.
:Đo sau khi thêm điều kiện
- Độ phủ bằng 20/200 = 10%.
- Độ chính xác bằng 19/20 = 95%.
:Tính thay đổi
- Độ phủ giảm 25 − 10 = 15 điểm phần trăm.
- Độ chính xác tăng 95 − 80 = 15 điểm phần trăm.
!Điều kiện mới làm luật chính xác hơn trong nhóm được phủ nhưng số hồ sơ dự đoán đúng giảm từ 40 xuống 19.

#3:82–85|So sánh bỏ phiếu đều và có trọng số
?Điểm cần phân lớp là Q = (1, 1).
- Tập học có A(1, 2) nhãn đỏ, B(3, 1) nhãn xanh, C(1, 4) nhãn xanh và D(5, 4) nhãn đỏ.
- Dùng k = 3 và khoảng cách Euclidean.
- Dự đoán theo phiếu đều và theo trọng số 1/d.
:Tính bốn khoảng cách tới điểm truy vấn
%knn
- Trừ Q rồi lấy căn tổng bình phương.
- Các khoảng cách tới A, B, C, D là √1 = 1, √4 = 2, √9 = 3, √(4² + 3²) = 5.
=d(Q,P)=\sqrt{(x_P-1)^2+(y_P-1)^2}
@Khoảng cách xếp tăng dần
|Điểm|Tọa độ|Nhãn|d
|A|(1, 2)|Đỏ|1
|B|(3, 1)|Xanh|2
|C|(1, 4)|Xanh|3
|D|(5, 4)|Đỏ|5
:Chọn ba điểm gần nhất và đếm phiếu
- Lấy ba điểm gần nhất A, B, C.
- Mỗi điểm một phiếu cho 1 đỏ và 2 xanh, nên dự đoán xanh.
:Tính tổng trọng số theo nhãn
- Đổi mỗi khoảng cách thành nghịch đảo.
- Đỏ được 1/1 = 1.
- Xanh được 1/2 + 1/3 = 5/6 ≈ 0,833.
=S_c=\sum_{i\in N_3(Q),\,y_i=c}\frac1{d_i}
!Phiếu đều chọn xanh. Phiếu theo khoảng cách chọn đỏ vì láng giềng gần nhất đóng góp nhiều hơn tổng hai láng giềng xanh.

#3:82–85|Bỏ phiếu với ba láng giềng
?Ba điểm gần nhất mang nhãn B, A, A với khoảng cách tương ứng 1, 3, 4.
- So sánh bỏ phiếu đều và trọng số nghịch đảo khoảng cách.
:Đếm phiếu đều
%vote
- A có 2 phiếu và B có 1.
- Dự đoán A.
:Đổi khoảng cách sang trọng số
- Với ~w=1/d~, ba phiếu có giá trị 1, 1/3 và 1/4.
:Cộng theo lớp
- A có 1/3 + 1/4 = 7/12.
- B có 1.
- So sánh 7/12 < 1.
!Dự đoán đổi từ A sang B vì láng giềng gần nhất có trọng số lớn hơn tổng hai phiếu còn lại.

#3:87–96|Cập nhật một mô hình logistic
?Một mẫu có x = (2, 1), nhãn y = 1.
- Hệ số ban đầu gồm chặn θ₀ = −1, θ₁ = 0,25 và θ₂ = 0,5.
- Dự đoán dương khi p ≥ 0,6.
- Tính xác suất trước và sau một bước gradient ascent với tốc độ học 0,1, không phạt.
:Dự đoán trước cập nhật
- Điểm tuyến tính cũ là −1 + 0,25 × 2 + 0,5 × 1 = 0.
- Sigmoid cho p = 1/(1 + e⁰) = 0,5, thấp hơn ngưỡng.
=p=\sigma(z)=\frac1{1+e^{-z}}
:Tính gradient của một mẫu
- Thêm đầu vào 1 cho hệ số chặn.
- Gradient log-likelihood là (y − p)(1, 2, 1) = 0,5 × (1, 2, 1) = (0,5; 1; 0,5).
=\nabla\ell=(y-p)(1,x_1,x_2)
:Cập nhật đồng thời ba hệ số
=\theta'=\theta+\alpha\nabla\ell
- Nhân gradient với 0,1 rồi cộng đồng thời vào ba hệ số.
- Thu được θ₀ = −0,95, θ₁ = 0,35 và θ₂ = 0,55.
@Các hệ số trước và sau một bước
|Hệ số|Cũ|Mức tăng|Mới
|~\theta_0~|−1|0,05|−0,95
|~\theta_1~|0,25|0,1|0,35
|~\theta_2~|0,5|0,05|0,55
:Tính lại xác suất và so với ngưỡng
- Tính lại z = −0,95 + 0,35 × 2 + 0,55 = 0,30.
- Xác suất mới là ~p'=\dfrac{1}{1+e^{-0{,}3}}\approx0{,}5744~.
%boundary
%log1
!Sau cập nhật, xác suất tăng từ 0,5 lên khoảng 0,5744. Cả hai lần mô hình vẫn dự đoán âm do chưa đạt ngưỡng 0,6.

#3:87–96|Cập nhật một hệ số logistic
?Hệ số chặn −2, hai hệ số 0,5 và 1.
- Với x = (4, 1), y = 1, tốc độ học 0,1 và không phạt, tính xác suất và cập nhật hệ số thứ nhất bằng gradient ascent.
:Tính điểm tuyến tính
- z = −2 + 0,5 × 4 + 1 × 1 = 1.
:Tính sigmoid
=p=\dfrac1{1+e^{-1}}\approx0{,}7311
%features
%log2
- Sai lệch y − p ≈ 0,2689.
:Thay vào công thức
=\theta'_1=\theta_1+\alpha(y-p)x_1
- Mức tăng bằng 0,1 × 0,2689 × 4 ≈ 0,1076.
!Xác suất ban đầu khoảng 73,11%. Hệ số mới bằng 0,5 + 0,1076 ≈ 0,6076.

#3:97–105|Từ ba logit đến xác suất và gradient
?Ba lớp A, B, C có logit (ln 2, ln 3, ln 5).
- Mẫu thật thuộc B và có đặc trưng xⱼ = 2.
- Tính softmax, lớp dự đoán, log-likelihood của mẫu và gradient theo hệ số j của từng lớp.
:Chuẩn hóa các logit bằng softmax
=p_c=\frac{e^{z_c}}{\sum_j e^{z_j}}
- Lấy hàm mũ của ba logit thu được 2, 3, 5.
- Tổng trọng số bằng 10, vì vậy xác suất A, B, C lần lượt là 0,2, 0,3, 0,5.
@Chuẩn hóa theo tổng trọng số
|Lớp|Logit|Số mũ|Xác suất
|A|ln 2|2|0,2
|B|ln 3|3|0,3
|C|ln 5|5|0,5
|Tổng|—|10|1
:Tính log-likelihood theo nhãn thật
- Xác suất lớn nhất thuộc C.
- Nhãn thật là B nên đóng góp vào log-likelihood bằng ln 0,3 ≈ −1,204.
=\ell=\ln P(B\mid x)=\ln\frac3{10}
:Tính đạo hàm theo từng lớp
- Vector chỉ báo lớp thật là (0, 1, 0).
- Trừ xác suất từng lớp rồi nhân với xⱼ = 2.
- Kết quả lần lượt là 2 × (−0,2), 2 × (1 − 0,3), 2 × (−0,5).
=\frac{\partial\ell}{\partial\theta_{cj}}=(\mathbf1[y=c]-p_c)x_j
!Mô hình chọn C và dự đoán sai. Gradient theo thứ tự A, B, C là (−0,4; 1,4; −1). Tổng ba thành phần bằng 0, khớp với tổng xác suất bằng 1.

#3:97–105|Chọn lớp bằng softmax
?Ba logit là (0, ln 2, ln 3).
- Hãy tính phân phối xác suất và chọn lớp.
:Đưa ra khỏi thang log
- ~e^0=1~, ~e^{\ln 2}=2~ và ~e^{\ln 3}=3~.
:Chuẩn hóa
=p_i=\frac{\exp(z_i)}{\sum_j\exp(z_j)}
- Tổng trọng số là 1 + 2 + 3 = 6.
- Chia từng trọng số cho 6 được 1/6, 2/6 và 3/6.
:Kiểm tra
- Tổng ba xác suất bằng 6/6 = 1.
- Trọng số lớn nhất là 3, tương ứng lớp thứ ba.
!Chọn lớp thứ ba với xác suất 1/2. Hai lớp còn lại có xác suất 1/6 và 1/3.

#3:107–123|Đánh giá bộ lọc thư rác
?Trong 200 thư, 50 thư thực sự là thư rác.
- Bộ lọc đánh dấu 60 thư, trong đó 45 thư là thư rác.
- Coi thư rác là lớp dương.
- Lập ma trận nhầm lẫn và tính accuracy, precision, recall, F₁.
:Đếm dương đúng và dương giả
- Có 45 thư rác bị phát hiện nên TP = 45.
- Trong 60 thư bị đánh dấu có FP = 60 − 45 = 15 thư thường.
:Hoàn thành ma trận nhầm lẫn
- Bỏ sót FN = 50 − 45 = 5 thư rác.
- Thư thường dự đoán đúng TN = 200 − 50 − 15 = 135.
- Theo thứ tự dương, âm ở cả hàng thật và cột dự đoán, hai hàng là (45, 5) và (15, 135).
@Ma trận nhầm lẫn theo nhãn thật và dự đoán
|Thực tế|Báo rác|Báo thường|Tổng
|Rác|45 (TP)|5 (FN)|50
|Thường|15 (FP)|135 (TN)|150
|Tổng|60|140|200
:Phân biệt ba mẫu số
=P=\frac{TP}{TP+FP},\quad R=\frac{TP}{TP+FN}
- Accuracy = (45 + 135)/200 = 90%.
- Precision = 45/60 = 75%.
- Recall = 45/50 = 90%.
:Tính F₁ và kiểm tra lại
- Dùng số đếm để tránh làm tròn.
- ~F_1=\dfrac{2TP}{2TP+FP+FN}~ nên F₁ = 90/(90 + 15 + 5) = 90/110 ≈ 0,818.
=F_1=\frac{2PR}{P+R}=\frac{2(0{,}75)(0{,}9)}{0{,}75+0{,}9}
!Bộ lọc đạt accuracy 90% và F₁ khoảng 81,8%. Nó phát hiện 90% thư rác, nhưng chỉ 75% số thư bị đánh dấu là thư rác thật.

#3:107–123|Đánh giá một lớp trong ma trận nhiều lớp
?Hàng thực tế A là (30, 5, 5), cột dự đoán A là (30, 10, 10).
- Tính recall, precision và F₁ của A.
:Lấy A làm lớp dương
- Ô chung cho TP = 30.
- Hai ô còn lại trong hàng cho FN = 5 + 5 = 10, trong cột cho FP = 10 + 10 = 20.
:Chọn đúng mẫu số
- Recall bằng 30/(30 + 10) = 0,75.
- Precision bằng 30/(30 + 20) = 0,60.
:Tính trung bình điều hòa
=F_1=\dfrac{2TP}{2TP+FP+FN}=\dfrac{60}{90}
!Recall 75%, precision 60% và F₁ xấp xỉ 66,67%.

#3:124–131|Dựng ROC từ điểm của bốn mẫu
?Bốn mẫu có điểm và nhãn thật lần lượt là (0,9 dương), (0,8 âm), (0,6 dương), (0,2 âm).
- Dự đoán dương khi điểm ≥ ngưỡng.
- Tính AUC bằng hình thang và xác định điểm trên đường precision–recall tại ngưỡng 0,6.
:Xác định hai trục và điểm bắt đầu
- Có 2 dương thật và 2 âm thật.
- FPR = FP/2, TPR = TP/2.
- Bắt đầu ở ngưỡng trên 0,9 nên chưa dự đoán dương mẫu nào, điểm ROC là (0; 0).
:Hạ ngưỡng theo thứ tự điểm giảm dần
- Hạ ngưỡng lần lượt tới 0,9 và 0,8, ta thêm một dương đúng rồi một dương giả.
- Các điểm là (0; 0,5) và (0,5; 0,5).
- Hạ tới 0,6 rồi 0,2 được (0,5; 1) và (1; 1).
@Các điểm ROC theo ngưỡng
|Ngưỡng|TP|FP|FPR|TPR
|> 0,9|0|0|0|0
|0,9|1|0|0|0,5
|0,8|1|1|0,5|0,5
|0,6|2|1|0,5|1
|0,2|2|2|1|1
%roc4
:Cộng diện tích các hình thang
- Hai đoạn đứng có chiều rộng 0.
- Hai đoạn ngang cho diện tích 0,5 × 0,5 = 0,25 và 0,5 × 1 = 0,5.
- Cộng được AUC = 0,75.
=\mathrm{AUC}=\sum_i (x_{i+1}-x_i)\frac{y_i+y_{i+1}}{2}
:Đọc precision và recall tại ngưỡng 0,6
- Ở ngưỡng 0,6 có TP = 2, FP = 1.
- Recall = 2/2 = 1 và precision = 2/3.
%pr1
!AUC bằng 0,75. Điểm trên đường precision–recall theo thứ tự (recall, precision) là (1; 2/3). Cùng ngưỡng đó, điểm ROC là (0,5; 1).

#3:124–131|Từ một ngưỡng đến diện tích ROC
?Có 100 mẫu dương và 400 mẫu âm, TP = 80 và FP = 40.
- Tìm điểm ROC, điểm PR và AUC nếu nối thẳng điểm ROC với hai đầu (0, 0), (1, 1).
:Hoàn thiện số đếm
- FN = 100 − 80 = 20 và TN = 400 − 40 = 360.
:Tính hai tọa độ
=FPR=\frac{FP}{FP+TN},\quad TPR=\frac{TP}{TP+FN}
- FPR = 40/400 = 0,1.
- TPR cũng là recall, bằng 80/100 = 0,8.
- Precision = 80/120 = 2/3.
%roc1
%pr0.8
:Cộng diện tích
=S_i=(x_{i+1}-x_i)\frac{y_{i+1}+y_i}{2}
- Tam giác bên trái có diện tích 0,1 × 0,8/2 = 0,04.
- Hình thang bên phải cho 0,9 × (0,8 + 1)/2 = 0,81.
!ROC có điểm (0,1; 0,8), PR có điểm (0,8; 2/3). Với giả thiết nối thẳng, AUC bằng 0,85.

#3:132–140|Chọn cấu hình mà vẫn giữ tập kiểm thử riêng
?Có 600 mẫu độc lập.
- Giữ riêng 20% làm kiểm thử cuối.
- Trên phần còn lại chạy 4-fold cho hai cấu hình A và B.
- Số lỗi của A theo fold là 10, 15, 11, 12, của B là 9, 12, 10, 9.
- Tính kích thước các tập, chọn cấu hình và đếm số lần huấn luyện kể cả lần học lại.
@Số lỗi trên từng fold
|Fold|Cấu hình A|Cấu hình B
|1|10|9
|2|15|12
|3|11|10
|4|12|9
:Tách riêng tập kiểm thử cuối
- Tập kiểm thử cuối có 600 × 20% = 120 mẫu.
- Còn 480 mẫu để chọn cấu hình.
- Chia đều thành 4 phần, mỗi phần có 120 mẫu.
:Chia bốn fold trên tập còn lại
- Mỗi lượt dùng 480 − 120 = 360 mẫu học và 120 mẫu xác thực.
- Mỗi mẫu trong 480 mẫu được xác thực đúng một lần cho mỗi cấu hình.
:So sánh tỷ lệ lỗi xác thực
=\mathrm{Err}_{CV}=\frac{\sum_i n_{{\rm sai},i}}{\sum_i n_i}
- A có 10 + 15 + 11 + 12 = 48 lỗi, tỷ lệ 48/480 = 10%.
- B có 9 + 12 + 10 + 9 = 40 lỗi, tỷ lệ 40/480 ≈ 8,33%.
!Chọn B, học lại trên cả 480 mẫu rồi mới đánh giá một lần trên 120 mẫu giữ riêng. Tổng số lần huấn luyện là 2 × 4 + 1 = 9. Mức 8,33% là lỗi xác thực.

#3:132–140|Đối chiếu 5-fold và bootstrap
?Có 500 quan sát.
- Tính số mẫu học và kiểm thử mỗi lượt 5-fold.
- Nếu bootstrap rút 500 lần có hoàn lại, ước tính số mẫu gốc phân biệt trong và ngoài túi.
:Chia fold
- Giữ 500/5 = 100 mẫu kiểm thử, dùng 500 − 100 = 400 mẫu để học.
- Luân phiên để mỗi mẫu được kiểm thử một lần.
:Tính xác suất vắng mặt
- Mỗi lần rút bỏ qua một mẫu cố định với xác suất 499/500.
- Sau 500 lần, xác suất mẫu đó vắng mặt là ~(499/500)^{500}\approx0{,}3675~.
:Đổi ra số lượng
- Số mẫu ngoài túi kỳ vọng là 500 × 0,3675 ≈ 184.
- Số mẫu gốc phân biệt được chọn xấp xỉ 500 − 184 = 316.
!Mỗi lượt 5-fold học 400, kiểm thử 100. Một mẫu bootstrap dài 500 chứa trung bình khoảng 316 quan sát gốc khác nhau.

#3:141–151|So sánh hai mô hình trên cùng mẫu và trên các lần chia
?Trên cùng 100 mẫu, có 20 mẫu chỉ A đúng và 4 mẫu chỉ B đúng.
- Trong một thí nghiệm riêng, hiệu tỷ lệ lỗi A trừ B trên 5 cặp là (−0,04; −0,02; −0,03; −0,05; −0,01).
- Dùng McNemar hiệu chỉnh và t ghép cặp hai phía ở mức 5% với ngưỡng tương ứng 3,841 và 2,776.
- Kết luận từng thí nghiệm.
:Kiểm định McNemar trên hai ô bất đồng
- Với McNemar chỉ giữ hai ô bất đồng.
- Tổng là 20 + 4 = 24.
- Hiệu tuyệt đối bằng 16.
- Hiệu chỉnh liên tục cho χ² = (16 − 1)²/24 = 225/24 = 9,375 > 3,841.
=\chi^2=\frac{(\lvert b-c\rvert-1)^2}{b+c}
:Tính trung bình và độ lệch của các cặp
- Ở thí nghiệm thứ hai, trung bình hiệu là −0,15/5 = −0,03.
- Trừ trung bình được (−0,01; 0,01; 0; −0,02; 0,02).
- Tổng bình phương độ lệch là 0,001.
@Độ lệch quanh hiệu trung bình
|Cặp|Hiệu lỗi|Độ lệch|Bình phương
|1|−0,04|−0,01|0,0001
|2|−0,02|0,01|0,0001
|3|−0,03|0|0
|4|−0,05|−0,02|0,0004
|5|−0,01|0,02|0,0004
|Tổng|−0,15|0|0,001
:Ước lượng sai số chuẩn và tính t
- Phương sai mẫu là 0,001/4 = 0,00025.
- Sai số chuẩn của trung bình là √(0,00025/5) ≈ 0,007071.
- Chia hiệu trung bình cho sai số chuẩn được t ≈ −4,243.
=t=\frac{\bar d}{s_d/\sqrt{k}}=\frac{-0{,}03}{\sqrt{0{,}00025/5}}
!Với 4 bậc tự do, trị tuyệt đối của t lớn hơn 2,776. Cả hai phép thử đều bác bỏ giả thuyết bằng nhau ở mức 5% theo các giả định của từng phép thử. A có nhiều mẫu đúng hơn ở thử nghiệm đầu và lỗi trung bình thấp hơn ở thử nghiệm sau.

#3:141–151|Ra quyết định trong hai kiểm định ghép cặp
?McNemar có hai ô bất đồng 18 và 6.
- Một phép thử t khác có 5 cặp, hiệu trung bình −0,03 và độ lệch chuẩn 0,02.
- Dùng ngưỡng 5% tương ứng 3,84 và 2,776.
:Tính McNemar hiệu chỉnh
=\chi^2=\dfrac{(18-6-1)^2}{18+6}=\dfrac{121}{24}\approx5{,}04
- Thống kê vượt 3,84.
:Tính t
- Sai số chuẩn bằng 0,02/√5.
- ~t=-0{,}03\sqrt5/0{,}02\approx-3{,}35~ với 5 − 1 = 4 bậc tự do.
:Kiểm định hai phía
- Lấy trị tuyệt đối của t được 3,35 > 2,776.
!Bác bỏ giả thuyết bằng nhau ở cả hai phép thử theo các giả định tương ứng.

#3:152–156|Tính kiểm định 5×2 CV từ đủ năm cặp
?Hiệu tỷ lệ lỗi A trừ B ở năm lần chia, mỗi lần đảo vai trò hai nửa, là (0,06; 0,04), (0,03; 0,01), (0,02; 0,04), (0,05; 0,03), (0,01; 0,03).
- Dùng 5×2 CV paired t-test hai phía, ngưỡng 2,571.
- Có bác bỏ H₀ không?
:Tính trung bình từng cặp
- Tính trung bình riêng từng cặp.
- Kết quả lần lượt là (0,05; 0,02; 0,03; 0,04; 0,02).
=\bar p_i=\frac{p_i^{(1)}+p_i^{(2)}}2
:Tính tổng bình phương độ lệch trong từng cặp
- Trong mỗi cặp, hai giá trị lệch trung bình ±0,01.
- Vì vậy mỗi cặp có tổng bình phương độ lệch 0,01² + 0,01² = 0,0002.
=s_i^2=\sum_{j=1}^2(p_i^{(j)}-\bar p_i)^2
@Tổng hợp năm lần chia
|Lần|Hiệu 1|Hiệu 2|Trung bình|~s_i^2~
|1|0,06|0,04|0,05|0,0002
|2|0,03|0,01|0,02|0,0002
|3|0,02|0,04|0,03|0,0002
|4|0,05|0,03|0,04|0,0002
|5|0,01|0,03|0,02|0,0002
:Gộp cả năm cặp để tính mẫu số
- Cộng năm giá trị được 5 × 0,0002 = 0,001.
- Mẫu số là √(0,001/5) = √0,0002 ≈ 0,014142.
:Tính thống kê kiểm định
- Dùng hiệu đầu của cặp thứ nhất làm tử số theo công thức 5×2 CV.
- Ta có t = 0,06/0,014142 ≈ 4,243.
=t=\frac{p_1^{(1)}}{\sqrt{\frac15\sum_i s_i^2}}=\frac{0{,}06}{\sqrt{0{,}0002}}
!Vì 4,243 > 2,571 nên bác bỏ H₀ ở mức 5%. Lưu ý tử số lấy 0,06, còn mẫu số sử dụng cả năm cặp.

#3:152–156|Áp dụng thống kê 5×2 CV
?Cặp hiệu đầu là (0,04; 0,02).
- Tổng năm phương sai theo cặp là 0,002.
- Tính t và so với ngưỡng hai phía 2,571.
:Kiểm tra cặp đầu
- Trung bình là (0,04 + 0,02)/2 = 0,03.
- Hai độ lệch ±0,01 cho tổng bình phương 0,0002.
:Gộp cả năm cặp
- Tổng 0,002 đã bao gồm cặp đầu.
- Mẫu số bằng √(0,002/5) = 0,02.
:Tính thống kê
- Chọn hiệu đầu tiên làm tử số.
=t=\dfrac{0{,}04}{0{,}02}=2
!Vì 2 < 2,571 nên chưa đủ bằng chứng bác bỏ giả thuyết bằng nhau ở mức 5%.

#4:4–11|Hai hồ sơ gần nhau theo độ dài hay theo hướng?
?Cho truy vấn x = (1, 2), hai ứng viên y = (3, 6) và z = (2, 2).
- Tính Manhattan, Euclidean, Hamming và cosine từ x tới mỗi ứng viên.
- Hãy chọn ứng viên gần nhất theo Euclidean và giống nhất theo cosine.
:Tìm độ lệch, Manhattan và Hamming
%distance
- Hiệu tuyệt đối giữa x và y là (2, 4), giữa x và z là (1, 0).
- Cộng từng dãy được Manhattan 6 và 1.
- Đếm vị trí khác nhau được Hamming 2 và 1.
:Tính khoảng cách Euclidean
- Euclidean là căn tổng bình phương độ lệch.
- Với y được √(4 + 16) = √20 ≈ 4,472, với z được √(1 + 0) = 1.
=d_2(x,y)=\sqrt{\sum_i(x_i-y_i)^2}
:Chuẩn hóa tích vô hướng
=\cos(x,y)=\frac{x^\top y}{\lVert x\rVert_2\lVert y\rVert_2}
- Tích vô hướng x với y bằng 3 + 12 = 15.
- Độ dài x là √5, y là √45 nên cosine bằng 15/√225 = 1.
- Với z, tích bằng 2 + 4 = 6, cosine bằng 6/√40 ≈ 0,949.
%cosine
@Đối chiếu các độ đo
|Độ đo|Ứng viên y|Ứng viên z
|Manhattan|6|1
|Euclidean|√20|1
|Hamming|2|1
|Cosine|1|0,949
!Euclidean chọn z vì 1 < √20. Cosine chọn y vì y = 3x nên cùng hướng hoàn toàn với x, dù độ dài gấp ba.

#4:4–11|Tính bốn độ đo trên cùng hai vector
?Cho x = (1, 3, 2, 2) và y = (3, 1, 2, 4).
- Tính Manhattan, Euclidean, Hamming và cosine.
:Lấy chênh lệch
%four
- Trị tuyệt đối từng hiệu là (2, 2, 0, 2).
- Có ba vị trí khác nhau nên Hamming = 3.
:Cộng độ lệch
- Manhattan = 2 + 2 + 0 + 2 = 6.
- Euclidean bằng ~\sqrt{4+4+0+4}=\sqrt{12}~.
:Tính cosine
=\cos(x,y)=\frac{x^\top y}{\lVert x\rVert\lVert y\rVert}
- Tích vô hướng bằng 3 + 3 + 4 + 8 = 18.
- Bình phương độ dài x và y là 18 và 30.
- Chia 18 cho √540 được khoảng 0,775.
!Ba khoảng cách lần lượt là 6, √12 và 3. Độ tương tự cosine xấp xỉ 0,775.

#4:13–16|So sánh hai phân phối lượt xem
?Ba chủ đề có tỷ lệ lượt xem thực tế P = (0,5; 0,25; 0,25) và dự báo Q = (0,25; 0,25; 0,5).
- Tính KL(P∥Q) theo bit.
- Nếu dự báo đổi thành Q′ = (0; 0,5; 0,5), kết quả có còn hữu hạn không?
:Tính tỷ số và logarit từng thành phần
- Với mỗi chủ đề tính tỷ số pᵢ/qᵢ.
- Ba tỷ số lần lượt bằng 2, 1 và 1/2.
- Lấy log₂ được 1, 0, −1.
:Tính đóng góp có trọng số
=D(P\Vert Q)=\sum_i p_i\log_2\frac{p_i}{q_i}
- Nhân từng log với xác suất thực tế tương ứng.
- Ba đóng góp là 0,5 × 1 = 0,5, 0,25 × 0 = 0 và 0,25 × (−1) = −0,25.
@Đóng góp của từng chủ đề
|Mục|P|Q|~\log_2(p/q)~|Đóng góp
|1|0,5|0,25|1|0,5
|2|0,25|0,25|0|0
|3|0,25|0,5|−1|−0,25
:Cộng các hạng và xét xác suất dự báo bằng 0
- Cộng được 0,5 + 0 − 0,25 = 0,25 bit.
- Với Q′, chủ đề đầu có xác suất thực tế 0,5 nhưng được gán xác suất 0.
- Khi xác suất dự báo tiến về 0, số hạng đầu tăng không giới hạn.
!KL(P∥Q) bằng 0,25 bit. KL(P∥Q′) bằng +∞ do dự báo loại bỏ một biến cố có xác suất thực tế dương.

#4:13–16|Đảo chiều phân kỳ KL
?Cho P = (1/2, 1/2) và Q = (1/4, 3/4).
- Tính KL theo hai chiều với log₂.
:Tính chiều P tới Q
- Các tỷ số là 2 và 2/3.
=D(P\Vert Q)=\frac12\log_2 2+\frac12\log_2(2/3)\approx0{,}208
:Đổi trọng số và tỷ số
- Các tỷ số đảo là 1/2 và 3/2.
=D(Q\Vert P)=\frac14\log_2(1/2)+\frac34\log_2(3/2)\approx0{,}189
:Đối chiếu
- Chênh lệch xấp xỉ 0,019 bit dù hai phân phối được giữ nguyên.
!KL theo hai chiều là 0,208 và 0,189 bit. Phép đo có hướng.

#4:18–24|Đo khoảng cách giữa hai hồ sơ hỗn hợp
?Hai khách có khu vực Bắc và Nam, mức hài lòng 2 và 4 trên thang thứ bậc từ 1 đến 5, số lần mua 6 và 10 trong miền [0, 20].
- Cột nghề nghiệp của khách thứ hai bị thiếu.
- Tính khoảng cách hỗn hợp với trọng số bằng nhau, bỏ cột không so sánh được.
@Giá trị hai hồ sơ
|Thuộc tính|Khách 1|Khách 2
|Khu vực|Bắc|Nam
|Hài lòng|2|4
|Lần mua|6|10
|Nghề nghiệp|Có ghi|Thiếu
:So sánh thuộc tính định danh
- Khu vực là biến định danh.
- Hai giá trị khác nhau nên khoảng cách bằng 1.
:Chuẩn hóa hạng trước khi lấy hiệu
- Đổi thứ hạng theo (r − 1)/(5 − 1).
- Hai mức thành 1/4 và 3/4.
- Khoảng cách là 3/4 − 1/4 = 1/2.
=z=\frac{r-1}{K-1}
:Chuẩn hóa cột số và loại cột thiếu
- Chuẩn hóa chênh lệch số lần mua theo độ rộng miền.
- Khoảng cách bằng (10 − 6)/(20 − 0) = 0,2.
- Cột nghề nghiệp thiếu ở một bên nên trọng số hiệu dụng là 0.
=d=\frac{\sum_j\delta_j d_j}{\sum_j\delta_j}=\frac{1+0{,}5+0{,}2}{3}
!Có 3 cột hợp lệ. Khoảng cách bằng (1 + 0,5 + 0,2)/3 = 17/30 ≈ 0,567. Chia cho 4 sẽ vô tình coi nghề nghiệp thiếu là một cột trùng khớp.

#4:18–24|Chuẩn hóa hạng và trộn cột định danh
?Hai cột thứ bậc có 3 và 5 mức.
- Hai quan sát là (1, 5) và (3, 3).
- Tính Manhattan và Euclidean sau chuẩn hóa.
- Thêm một cột định danh trùng nhau, tính khoảng cách hỗn hợp đều trọng số.
:Đổi hạng
- Áp dụng ~z=(r-1)/(K-1)~.
- Quan sát đầu thành (0; 1), quan sát sau thành (1; 0,5).
%rank
:Tính hai khoảng cách
- Độ lệch là 1 và 0,5.
- Manhattan bằng 1,5.
- Euclidean bằng √(1² + 0,5²) = √1,25.
:Thêm cột định danh
- Cột mới khớp nên khoảng cách bằng 0.
- Nó có dữ liệu nên vẫn tính vào mẫu số.
!Khoảng cách hỗn hợp bằng (1 + 0,5 + 0)/3 = 0,5.

#4:26–30|So sánh tên sản phẩm theo ký tự và theo tập
?Hai mã sản phẩm là “ABCA” và “ACBA”.
- Dùng tập ký tự phân biệt để tính Jaccard.
- Sau đó tính khoảng cách Levenshtein với chi phí chèn, xóa và thay đều bằng 1, không có phép đổi chỗ riêng.
:Tính Jaccard trên tập ký tự
=J(A,B)=\frac{\lvert A\cap B\rvert}{\lvert A\cup B\rvert}
- Bỏ ký tự lặp và thứ tự, cả hai tập đều là {A, B, C}.
- Giao và hợp đều có 3 phần tử.
- Độ tương tự Jaccard bằng 3/3 = 1, khoảng cách bằng 0.
:Dựng một chuỗi phép sửa hợp lệ
- Giữ thứ tự trong chuỗi.
- Thay ký tự thứ hai B thành C được “ACCA”.
- Tiếp tục thay ký tự thứ ba C thành B được “ACBA”.
- Tổng chi phí là 2.
:Chứng minh không thể sửa với chi phí nhỏ hơn
- Một lần chèn hoặc xóa sẽ làm lệch độ dài.
- Thay một ký tự chỉ sửa được một trong hai vị trí khác nhau.
- Vì thế không có cách đạt đích trong một phép.
!Khoảng cách Levenshtein tối thiểu bằng 2. Jaccard bằng 1 về độ tương tự vì biểu diễn theo tập đã bỏ qua thứ tự.

#4:26–30|So sánh tập và sửa chuỗi
?Cho A = {a, b, c}, B = {b, c, d}.
- Tìm khoảng cách Jaccard và chi phí đổi “cat” thành “cats” hoặc “cut” với chi phí đơn vị.
:Lập giao và hợp
=J(A,B)=\frac{\lvert A\cap B\rvert}{\lvert A\cup B\rvert}
- Giao là {b, c}, hợp là {a, b, c, d}.
- Độ tương tự Jaccard bằng 2/4 = 0,5.
:Đổi sang khoảng cách
- Lấy 1 − 0,5 = 0,5.
:Tìm phép sửa ngắn nhất
- Chèn s cuối “cat” cho “cats”.
- Thay a bằng u cho “cut”.
- Mỗi đích khác chuỗi đầu nên cần ít nhất một thao tác.
!Khoảng cách Jaccard là 0,5. Cả hai khoảng cách chỉnh sửa đều bằng 1.

#5:4–19, 21–31|So sánh mức tập trung trên lưới
?Dùng cùng một lưới 4 ô cho hai bộ dữ liệu.
- Số điểm của A theo ô là (6, 2, 0, 0), của B là (2, 2, 2, 2).
- Tính entropy theo bit và entropy chuẩn hóa.
- Bộ nào tập trung hơn trên lưới này?
@Số điểm theo ô
|Bộ|Ô 1|Ô 2|Ô 3|Ô 4
|A|6|2|0|0
|B|2|2|2|2
:Đổi số đếm thành xác suất ô
- Mỗi bộ có 8 điểm.
- Chia cho 8 được tỷ lệ của A là (0,75; 0,25; 0; 0), của B là bốn giá trị 0,25.
:Tính entropy của A
- Với A, ô trống đóng góp 0.
- Entropy bằng −0,75 log₂ 0,75 − 0,25 log₂ 0,25 ≈ 0,3113 + 0,5 = 0,8113 bit.
=H=-\sum_{i:p_i>0}p_i\log_2 p_i
:Tính entropy của B và chuẩn hóa hai bộ
=H_N=\frac{H}{\log_2 m}
- Với B, mỗi ô cho −0,25 log₂ 0,25 = 0,5 bit.
- Tổng bằng 2 bit.
- Cực đại cho 4 ô là log₂ 4 = 2.
- Chia từng entropy cho 2 được 0,4056 và 1.
!A tập trung hơn trên lưới đã chọn. B phân bố đều giữa các ô. Chỉ số này chưa xác định được số cụm vì còn phụ thuộc cách đặt lưới.

#5:4–19, 21–31|Chuẩn hóa entropy của bốn ô
?So sánh hai cách phân bổ (4, 4, 0, 0) và (2, 2, 2, 2).
- Tính entropy và tỷ lệ so với cực đại.
:Tính cực đại
- Bốn ô cho ~H_{\max}=\log_2 4=2~ bit.
:Xét cách đầu
=H=-\sum_{i:p_i>0}p_i\log_2 p_i
- Hai ô có tỷ lệ 1/2, hai ô trống đóng góp 0.
- Entropy = −2 × 0,5 × log₂ 0,5 = 1 bit.
:Xét cách sau
- Bốn ô có tỷ lệ 1/4.
- Entropy = −4 × 0,25 × log₂ 0,25 = 2 bit.
!Chia cho 2, entropy chuẩn hóa lần lượt là 0,5 và 1. Cách sau phân bố đều.

#5:32–36|Tính Hopkins từ tọa độ một chiều
?Tập thật D = {0, 1, 2, 9, 10}.
- Chọn hai điểm thật 1, 9 và hai điểm giả 4, 6 đã sinh trong miền dữ liệu.
- Dùng khoảng cách tuyệt đối và quy ước tổng khoảng cách của điểm giả ở tử số.
- Hãy tính và diễn giải Hopkins.
:Tìm láng giềng của từng điểm thật
- Loại chính điểm thật đang xét khỏi danh sách ứng viên.
- Điểm 1 cách 0 hoặc 2 một đơn vị.
- Điểm 9 gần 10 nhất, cũng cách 1.
- Tổng A = 1 + 1 = 2.
:Đo khoảng cách từ điểm giả tới tập thật
- Tìm láng giềng của từng điểm giả trong D.
- Điểm 4 gần 2 nhất, cách 2.
- Điểm 6 gần 9 nhất, cách 3.
%hopkins
- Tổng B = 2 + 3 = 5.
:Thay số vào công thức Hopkins
- Thay vào ~H=\dfrac{B}{A+B}=\dfrac{5}{2+5}~ được khoảng 0,714.
!Giá trị lớn hơn 0,5 theo quy ước này gợi ý xu hướng tụ cụm. Với hai điểm giả, nên lấy nhiều mẫu ngẫu nhiên để xem nhận định có ổn định không.

#5:32–36|Đo xu hướng tụ cụm
?Khoảng cách láng giềng gần nhất của ba điểm thật là 1, 1, 2, của ba điểm giả là 5, 6, 5.
- Tính Hopkins với tổng của điểm giả ở tử số.
:Gộp khoảng cách thật
- Bỏ chính điểm đang xét khi tìm láng giềng.
- Tổng A = 1 + 1 + 2 = 4.
:Gộp khoảng cách giả
- Khoảng cách của điểm giả được đo tới tập thật.
- Tổng B = 5 + 6 + 5 = 16.
:Tính tỷ số
=H=\dfrac{B}{A+B}=\dfrac{16}{20}=0{,}8
!Với quy ước này, H lớn hơn 0,5, gợi ý xu hướng tụ cụm. Nên lặp lấy mẫu để đánh giá độ ổn định.

#5:38–51|Chọn cặp hợp nhất theo từng phép nối
?Trên trục số có ba cụm A = {0, 4}, B = {5, 6}, C = {9}.
- Tính khoảng cách của từng cặp theo single, complete và average linkage.
- Mỗi cách sẽ hợp cặp nào trước?
:Lập các khoảng cách chéo
- Liệt kê các khoảng cách chéo.
- A với B có 5, 6, 1, 2.
- A với C có 9, 5.
- B với C có 4, 3.
:Chọn cặp bằng single linkage
- Single linkage lấy nhỏ nhất từng nhóm, lần lượt được 1, 5, 3.
- Khoảng cách nhỏ nhất là 1 nên ghép A với B.
%abc
:Chọn cặp bằng complete linkage
- Complete linkage lấy lớn nhất từng nhóm, được 6, 9, 4.
- Giá trị nhỏ nhất trong ba khoảng cách là 4 nên ghép B với C.
:So sánh trung bình và kiểm tra hòa
=D_{\rm avg}(A,B)=\frac{\sum_{a\in A,b\in B}d(a,b)}{n_A n_B}
- Average linkage cho A–B bằng (5 + 6 + 1 + 2)/4 = 3,5.
- A–C bằng (9 + 5)/2 = 7.
- B–C bằng (4 + 3)/2 = 3,5.
@Đối chiếu các phép nối
|Cặp|Single|Complete|Average
|A–B|1|6|3,5
|A–C|5|9|7
|B–C|3|4|3,5
!Single chọn A–B, complete chọn B–C. Average hòa giữa A–B và B–C ở 3,5. Cần quy tắc phá hòa nếu muốn kết quả duy nhất.

#5:38–51|Nối cụm và cập nhật khoảng cách
?Cho A = {1, 4}, B = {6, 10}.
- Tính ba phép nối.
- Trong lần hợp khác, hai cụm có 4 và 6 điểm, khoảng cách trung bình tới C bằng 3 và 8.
- Tìm khoảng cách mới.
- Cuối cùng, bắt đầu lại từ bốn điểm riêng lẻ 1, 4, 6, 10. Dựng cây single linkage và hạ dần đường cắt qua các mức 3,5, 2,5 và 1,5. Mỗi lần cắt cho những cụm nào?
:Lập khoảng cách chéo
- Từ 1 tới 6 và 10 là 5 và 9.
- Từ 4 tới 6 và 10 là 2 và 6.
:So sánh ba phép nối
- Single lấy min = 2.
- Complete lấy max = 9.
- Average lấy (5 + 9 + 2 + 6)/4 = 5,5.
%single
:Cập nhật khi hợp
=D(A\cup B,C)=\frac{n_AD(A,C)+n_BD(B,C)}{n_A+n_B}
- Hai cụm có số điểm khác nhau.
- Tính trung bình có trọng số (4 × 3 + 6 × 8)/(4 + 6) = 60/10.
:Dựng cây và tách lần đầu ở độ cao 3,5
- Bắt đầu lại từ bốn điểm. Ghép 4 và 6 ở khoảng cách 2. Ghép thêm 1 ở khoảng cách 4 − 1 = 3. Cuối cùng ghép 10 ở khoảng cách 10 − 6 = 4.
- Hạ đường cắt từ trên đỉnh xuống dưới mức 4. Đếm các nhánh mà đường nét đứt đi qua.
^cut3.5|Hai cụm {1, 4, 6} và {10}. Điểm 10 vừa tách khỏi nhóm còn lại.
:Hạ đường cắt xuống 2,5
- Liên kết ở mức 3 bị cắt. Cặp 4 và 6 vẫn nối với nhau ở mức 2.
^cut2.5|Ba cụm {1}, {4, 6} và {10}. Điểm 1 vừa tách ra.
:Hạ đường cắt xuống 1,5
- Đường cắt đã xuống thấp hơn liên kết cuối cùng ở mức 2.
^cut1.5|Bốn cụm {1}, {4}, {6} và {10}. Cặp 4 và 6 đã tách rời.
!Ba phép nối cho 2, 9 và 5,5. Ở lần hợp khác, khoảng cách tới C bằng 6. Ba lần cắt cho lần lượt 2, 3 và 4 cụm.

#5:53–66|Chạy K-means đến khi ổn định
?Cho các điểm 0, 2, 3, 9, 10 trên trục số và hai tâm ban đầu 0, 2.
- Dùng khoảng cách Euclidean, khi hòa giữ cụm cũ.
- Hãy lặp gán cụm và cập nhật tâm đến khi không điểm nào đổi cụm, sau đó tính SSQ.
:Gán lần đầu và cập nhật hai tâm
%init
- Biên ban đầu là (0 + 2)/2 = 1.
- Gán {0} vào cụm trái và {2, 3, 9, 10} vào cụm phải.
- Cập nhật hai tâm thành 0 và (2 + 3 + 9 + 10)/4 = 6.
=\mu_j=\frac{1}{n_j}\sum_{x\in C_j}x
%km1
:Xử lý điểm nằm trên biên
- Biên mới là 3.
- Điểm 3 cách đều hai tâm nên giữ cụm cũ theo đề bài.
- Khi đó hai cụm là {0, 2} và {3, 9, 10}.
- Tâm mới là 1 và 22/3.
%km2
:Gán lại và kiểm tra hội tụ
- Biên tiếp theo bằng (1 + 22/3)/2 = 25/6.
- Điểm 3 chuyển sang trái.
- Hai tâm thành (0 + 2 + 3)/3 = 5/3 và (9 + 10)/2 = 9,5.
- Biên mới là 67/12, nằm giữa 3 và 9 nên việc gán ổn định.
%km3
@Các cụm sau mỗi lượt gán
|Lượt|Cụm trái|Cụm phải|Tâm mới
|1|{0}|{2, 3, 9, 10}|0 và 6
|2|{0, 2}|{3, 9, 10}|1 và 22/3
|3|{0, 2, 3}|{9, 10}|5/3 và 9,5
:Tính SSQ theo từng cụm
- Cụm trái có SSQ = (25 + 1 + 16)/9 = 14/3.
- Cụm phải có SSQ = 0,5² + 0,5² = 1/2.
=J=\sum_j\sum_{x\in C_j}(x-\mu_j)^2=\frac{14}3+\frac12
!Hai cụm cuối là {0, 2, 3} và {9, 10}. Tổng SSQ = 14/3 + 1/2 = 31/6 ≈ 5,167. Điểm hòa cũng có thể được chuyển sang trái sớm hơn mà vẫn cho cùng kết quả cuối.

#5:53–66|Tính SSQ sau khi đổi tâm
?Dữ liệu 1, 2, 8, 11 có hai tâm ban đầu 1 và 8.
- Chạy K-means đến khi ổn định rồi tính SSQ.
:Gán cụm
- Biên là (1 + 8)/2 = 4,5.
- Hai cụm là {1, 2} và {8, 11}.
%centers
:Cập nhật tâm
- Tâm trái bằng (1 + 2)/2 = 1,5.
- Tâm phải bằng (8 + 11)/2 = 9,5.
- Biên mới bằng 5,5 nên không điểm nào chuyển cụm.
%centers2
:Tính SSQ
=SSQ=\sum_j\sum_{x\in C_j}(x-\mu_j)^2
- Tổng trong cụm trái bằng 0,5² + 0,5² = 0,5.
- Cụm phải bằng 1,5² + 1,5² = 4,5.
!Tâm cuối là 1,5 và 9,5. SSQ bằng 0,5 + 4,5 = 5.

#5:67–71|Phân biệt trung vị và medoid
?Một cụm gồm A(0, 0), B(2, 8), C(10, 2).
- Dùng khoảng cách Manhattan.
- Hãy tìm đại diện K-medians và medoid tối ưu.
- Nếu PAM đang dùng A làm medoid duy nhất thì nên đổi sang điểm nào?
:Tìm trung vị theo từng chiều
- Từng tọa độ có dãy đã sắp là (0, 2, 10) và (0, 2, 8).
- Lấy trung vị từng chiều được M(2, 2).
- Khoảng cách từ M tới A, B, C là 4, 6, 8 nên tổng bằng 18.
%median
:Tính khoảng cách giữa các cặp dữ liệu
=d_1(x,y)=\sum_j\lvert x_j-y_j\rvert
- Medoid phải thuộc dữ liệu.
- Tính giữa các cặp bằng tổng độ lệch tuyệt đối.
- D(A,B) = 2 + 8 = 10, D(A,C) = 10 + 2 = 12, D(B,C) = 8 + 6 = 14.
:Thử từng medoid và đánh giá phép đổi
- Chọn A cho chi phí 10 + 12 = 22.
- Chọn B cho 10 + 14 = 24.
- Chọn C cho 12 + 14 = 26.
!K-medians chọn (2, 2) với chi phí 18. A là medoid tối ưu với chi phí 22. Cả hai phép đổi trong PAM đều làm chi phí tăng nên giữ A.

#5:67–71|Tìm medoid khi có điểm rất xa
?Cho 1, 2, 100.
- Tìm mean, median và medoid với khoảng cách tuyệt đối.
:Tính trung tâm
- Trung bình là (1 + 2 + 100)/3 = 103/3 ≈ 34,33.
- Số giữa là 2.
%outlier
:Thử từng điểm
=m^*=\arg\min_{m\in D}\sum_{x\in D}\lvert x-m\rvert
- Tại 1, tổng khoảng cách bằng 1 + 99 = 100.
- Tại 2, tổng bằng 1 + 98 = 99.
- Tại 100, tổng bằng 99 + 98 = 197.
:Chọn chi phí nhỏ nhất
- 99 nhỏ hơn 100 và 197 nên chọn 2.
!Medoid và median đều bằng 2. Giá trị 100 kéo trung bình lên khoảng 34,33.

#5:73–85|Tính mật độ hỗn hợp và log-likelihood
?Mô hình Gaussian có hai thành phần trọng số 0,4 và 0,6.
- Tại x₁, hai mật độ thành phần là 0,3 và 0,1.
- Tại x₂, hai mật độ là 0,05 và 0,3.
- Giả sử hai quan sát độc lập.
- Tính mật độ, trách nhiệm thành phần 1 ở mỗi điểm và log-likelihood tự nhiên.
@Mật độ thành phần ở từng điểm
|Điểm|~f_1(x)~|~f_2(x)~
|~x_1~|0,3|0,1
|~x_2~|0,05|0,3
:Tính mật độ và trách nhiệm tại điểm thứ nhất
- Tại x₁, hai đóng góp là 0,4 × 0,3 = 0,12 và 0,6 × 0,1 = 0,06.
- Tổng mật độ p(x₁) = 0,18.
- Trách nhiệm thành phần 1 bằng 0,12/0,18 = 2/3.
=\gamma_{i1}=\frac{\pi_1f_1(x_i)}{\sum_j\pi_j f_j(x_i)}
:Lặp lại tại điểm thứ hai
- Tại x₂, hai đóng góp là 0,4 × 0,05 = 0,02 và 0,6 × 0,3 = 0,18.
- Tổng mật độ p(x₂) = 0,20.
- Trách nhiệm thành phần 1 bằng 0,02/0,20 = 0,1.
:Gộp hai quan sát độc lập
=\ell=\ln\prod_i p(x_i)=\sum_i\ln p(x_i)
- Hai quan sát độc lập cho likelihood bằng 0,18 × 0,20 = 0,036.
- Lấy ln được ln 0,18 + ln 0,20 = ln 0,036 ≈ −3,324.
!Log-likelihood xấp xỉ −3,324. Nếu gán theo trách nhiệm lớn nhất, x₁ thuộc thành phần 1 và x₂ thuộc thành phần 2 vì trách nhiệm tương ứng là 2/3 và 0,9.

#5:73–85|Tính trách nhiệm trong hỗn hợp hai Gaussian
?Trọng số hai thành phần là 0,6 và 0,4, mật độ tại x là 0,2 và 0,1.
- Tính mật độ hỗn hợp và hai trách nhiệm.
:Nhân trọng số
- Thành phần 1 cho 0,6 × 0,2 = 0,12.
- Thành phần 2 cho 0,4 × 0,1 = 0,04.
:Cộng mật độ
- p(x) = 0,12 + 0,04 = 0,16.
:Chuẩn hóa
=\gamma_j(x)=\frac{\pi_j f_j(x)}{\sum_k\pi_k f_k(x)}
- Hai trách nhiệm bằng 0,12/0,16 = 0,75 và 0,04/0,16 = 0,25.
!Mật độ hỗn hợp bằng 0,16. Tổng hai trách nhiệm bằng 1, thành phần đầu có trách nhiệm lớn hơn.

#5:86–102|Cập nhật một Gaussian hai chiều ở bước M
?Ba điểm (0, 0), (2, 0), (0, 2) có trách nhiệm đối với thành phần j lần lượt là 1, 0,5, 0,5.
- Tính trọng số trộn, vector trung bình và ma trận hiệp phương sai mới của j bằng EM.
:Tính cỡ hiệu dụng và trọng số trộn
- Cỡ hiệu dụng Nⱼ = 1 + 0,5 + 0,5 = 2.
- Chia cho 3 quan sát được trọng số trộn 2/3.
:Cập nhật trung bình và định tâm
=\mu_j=\frac{\sum_i\gamma_{ij}x_i}{N_j}
- Hoành độ trung bình bằng (1 × 0 + 0,5 × 2 + 0,5 × 0)/2 = 0,5.
- Tung độ trung bình cũng bằng 0,5.
%em
- Các vector lệch là (−0,5; −0,5), (1,5; −0,5), (−0,5; 1,5).
@Độ lệch từng chiều
|Điểm|Trách nhiệm|~d_x~|~d_y~
|(0, 0)|1|−0,5|−0,5
|(2, 0)|0,5|1,5|−0,5
|(0, 2)|0,5|−0,5|1,5
:Tính hai phần tử trên đường chéo
- Phương sai chiều x bằng (0,25 + 0,5 × 2,25 + 0,5 × 0,25)/2 = 0,75.
- Đổi vai trò hai trục cho phương sai chiều y bằng 0,75.
:Tính hai phần tử ngoài đường chéo
- Nhân hai độ lệch cùng điểm rồi lấy trung bình có trọng số.
- Hiệp phương sai bằng (0,25 − 0,5 × 0,75 − 0,5 × 0,75)/2 = −0,25.
=\Sigma_j=\begin{pmatrix}0{,}75&-0{,}25\\-0{,}25&0{,}75\end{pmatrix}
!Trọng số mới bằng 2/3, tâm là (0,5; 0,5). Ma trận hiệp phương sai có hai hàng (0,75; −0,25) và (−0,25; 0,75). Mẫu số của bước M là Nⱼ = 2.

#5:86–102|Tính bước M trong một chiều
?Hai điểm 0 và 4 có trách nhiệm đối với thành phần j là 0,75 và 0,25.
- Tìm trọng số trộn, tâm và phương sai mới.
:Tính số điểm hiệu dụng
- Nⱼ = 0,75 + 0,25 = 1.
- Trọng số trộn là Nⱼ/2 = 0,5.
:Tính trung bình có trọng số
=\mu_j=\frac{\sum_i\gamma_{ij}x_i}{N_j}
- (0,75 × 0 + 0,25 × 4)/1 = 1.
%weighted
:Tính phương sai quanh tâm mới
=\sigma_j^2=\frac{\sum_i\gamma_{ij}(x_i-\mu_j)^2}{N_j}
- Hai độ lệch là −1 và 3.
- Tổng có trọng số bằng 0,75 × 1 + 0,25 × 9 = 3.
- Chia cho Nⱼ = 1.
!Cập nhật thành trọng số 0,5, trung bình 1 và phương sai 3.

#5:104–112|Phân loại điểm lõi, biên và nhiễu
?Dữ liệu một chiều {0, 1, 2, 3, 7, 8, 9, 15}.
- Chạy DBSCAN với ε = 1, MinPts = 3, tính cả chính điểm đang xét.
- Xác định các loại điểm, các cụm và giải thích liệu 0 với 3 có liên thông mật độ không.
:Đếm láng giềng ở nhóm đầu
- Lân cận của 0, 1, 2, 3 lần lượt là {0, 1}, {0, 1, 2}, {1, 2, 3}, {2, 3}.
- Trong nhóm này 1 và 2 là lõi vì có đủ 3 điểm.
:Xét nhóm còn lại và điểm cô lập
- Lân cận của 7, 8, 9 lần lượt là {7, 8}, {7, 8, 9}, {8, 9}.
- Chỉ 8 là lõi.
- Điểm 15 chỉ có chính nó trong bán kính 1.
:Phân biệt điểm biên với nhiễu
- Các điểm 0, 3, 7, 9 thiếu láng giềng để làm lõi nhưng nằm sát lõi nên là biên.
- Điểm 15 không ở gần lõi nào nên là nhiễu.
@Phân loại theo số điểm trong lân cận
|Điểm|Số điểm|Loại
|0, 3, 7, 9|2|Biên
|1, 2, 8|3|Lõi
|15|1|Nhiễu
%db
:Kiểm tra liên thông mật độ
- Từ lõi 1 có thể tới 0 trực tiếp và tới 3 qua lõi 2.
- Vì cùng đạt được từ 1 nên 0 và 3 liên thông mật độ.
!Có hai cụm {0, 1, 2, 3} và {7, 8, 9}. Lõi là 1, 2, 8. Biên là 0, 3, 7, 9. Chỉ 15 là nhiễu.

#5:104–112|Tìm cụm theo mật độ
?Cho {0, 1, 2, 8}, ε = 1 và MinPts = 3, đếm cả điểm đang xét.
- Xác định lõi, biên và nhiễu.
:Đếm lân cận
=N_\varepsilon(x)=\{y\in D:d(x,y)\le\varepsilon\}
- Các tập lần lượt là {0, 1}, {0, 1, 2}, {1, 2}, {8}.
:Kiểm tra điều kiện lõi
- Chỉ điểm 1 có ít nhất 3 điểm trong lân cận.
:Mở rộng từ lõi
- 0 và 2 nằm trong bán kính 1 của lõi nhưng không đủ số điểm để làm lõi.
%dbsmall
- Điểm 8 ở ngoài vùng này.
!Một cụm {0, 1, 2} có lõi 1, biên 0 và 2. Điểm 8 là nhiễu.

#5:114–132|Đối chiếu điểm khuỷu với silhouette
?SSQ khi k = 1, 2, 3, 4 lần lượt là 240, 100, 46, 42.
- Với k = 3, điểm p cách hai điểm khác cùng cụm 4 và 6, cách các điểm cụm B là 2 và 4, cách các điểm cụm C là 1 và 9.
- Hãy chọn k theo elbow và nhận xét việc gán p.
:Tìm nơi SSQ bắt đầu giảm chậm
- Mức giảm SSQ lần lượt là 240 − 100 = 140, 100 − 46 = 54, 46 − 42 = 4.
- Sau k = 3, lợi ích thêm cụm giảm rõ rệt.
@Biến thiên SSQ
|k|SSQ|Mức giảm
|1|240|—
|2|100|140
|3|46|54
|4|42|4
%elbow
:Tính khoảng cách trong và ngoài cụm
- Độ xa trung bình trong cụm của p là a = (4 + 6)/2 = 5.
- Khoảng cách trung bình đến B là (2 + 4)/2 = 3, đến C là (1 + 9)/2 = 5.
- Lấy b = min(3, 5) = 3.
:Tính silhouette và xác định cụm gần nhất
- Silhouette của p là (b − a)/max(a, b) = (3 − 5)/5 = −0,4.
- Khoảng cách trung bình tới B nhỏ hơn tới cụm hiện tại.
=s(p)=\frac{b-a}{\max(a,b)}=\frac{3-5}{5}
!Điểm khuỷu gợi ý thử k = 3. Silhouette âm cho thấy nên xem lại việc gán p. Cần đánh giá thêm các điểm khác để so sánh chất lượng toàn bộ phân hoạch.

#5:114–132|Chọn cụm ngoài khi tính silhouette
?Một điểm có hai khoảng cách cùng cụm là 1, 3.
- Khoảng cách tới B là 4, 6 và tới C là 2, 10.
- Tính silhouette.
:Tính trung bình trong cụm
- a = (1 + 3)/2 = 2.
:Tính riêng từng cụm ngoài
- B cho (4 + 6)/2 = 5, C cho (2 + 10)/2 = 6.
- Lấy b = min(5, 6) = 5.
:Thay số
=s=\dfrac{b-a}{\max(a,b)}=\dfrac{5-2}{5}=0{,}6
!Điểm có silhouette 0,6. Giá trị b dựa trên trung bình của cả cụm B dù láng giềng ngoài gần nhất thuộc C.

#6:3–23|Tìm luật mạnh từ giỏ mua hàng
?Tám giỏ hàng lần lượt là AB, ABC, AC, AB, B, BC, ABC, A.
- Ký hiệu AB nghĩa là có cả A và B.
- Đặt minsup = 50% và minconf = 75%.
- Kiểm tra hai luật A → B và B → A.
:Đếm số giỏ chứa từng mục
- A xuất hiện ở các giỏ 1, 2, 3, 4, 7, 8 nên n(A) = 6.
- B xuất hiện ở 1, 2, 4, 5, 6, 7 nên n(B) = 6.
:Tính độ hỗ trợ chung
=s(A\to B)=s(B\to A)=\frac{n(AB)}{N}
- Các giỏ có cả A và B là 1, 2, 4, 7.
- Support của cả hai luật bằng 4/8 = 50%, vừa đạt minsup.
@Đếm trên tám giỏ
|Nhóm giỏ|Có B|Không B|Tổng
|Có A|4|2|6
|Không A|2|0|2
|Tổng|6|2|8
:Tính độ tin cậy theo từng chiều
=c(X\to Y)=\frac{n(X\cup Y)}{n(X)}
- Chiều A → B chia cho số giỏ có A, được 4/6 ≈ 66,67%.
- Chiều B → A chia cho số giỏ có B, cũng bằng 4/6.
!AB là tập phổ biến nhưng không luật nào trong hai chiều đủ mạnh vì cả hai confidence đều dưới 75%. Nếu giữ nguyên 6 giỏ tiền đề, cần ít nhất 5 giỏ chung để đạt ngưỡng này.

#6:3–23|Đảo chiều một luật kết hợp
?Trong 1.000 giỏ có 400 giỏ A, 600 giỏ B và 300 giỏ AB.
- Với minsup 25% và minconf 70%, luật nào mạnh?
:Tính support
=s(A\to B)=\frac{n(AB)}{N}
- Hai chiều cùng có 300/1.000 = 30%, đạt 25%.
:Xét A → B
=c(A\to B)=\frac{n(AB)}{n(A)}
- Trong 400 giỏ có A, 300 giỏ có thêm B.
- Confidence = 300/400 = 75%.
:Xét B → A
- Đổi mẫu số thành 600.
- Confidence = 300/600 = 50%.
!Chỉ A → B đồng thời đạt cả hai ngưỡng.

#6:25–41|Chạy Apriori và tỉa ứng viên
?Sáu giao dịch là ABC, AB, AC, ABC, AD, BD.
- Với minsup = 1/3, tìm mọi tập phổ biến khác rỗng bằng Apriori.
- Chỉ ra một bộ ba bị tỉa trước khi đếm.
:Đổi ngưỡng và đếm tập một mục
=n_{\min}=\lceil N\,s_{\min}\rceil
- Ngưỡng số đếm là 6 × 1/3 = 2.
- Đếm từng mục được A = 5, B = 4, C = 3, D = 2.
- Giữ cả bốn mục.
:Sinh và lọc các cặp
- Đếm sáu cặp.
- AB = 3, AC = 3, AD = 1, BC = 2, BD = 1, CD = 0.
- Chỉ AB, AC, BC đạt ngưỡng.
@Kiểm tra các cặp với ngưỡng 2
|Cặp|Số lần|Xử lý
|AB|3|Giữ
|AC|3|Giữ
|AD|1|Loại
|BC|2|Giữ
|BD|1|Loại
|CD|0|Loại
:Dùng tính chất Apriori để tỉa bộ ba
- ABC có đủ ba cặp phổ biến nên cần đếm.
- ABD chứa AD và BD không phổ biến nên loại trước khi đếm.
- ACD, BCD cũng chứa cặp không phổ biến.
:Đếm ứng viên còn lại và dừng
- ABC xuất hiện ở giao dịch 1 và 4 nên có số đếm 2.
- Không thể tạo bộ bốn vì thiếu các bộ ba phổ biến cần thiết.
!Có 8 tập phổ biến khác rỗng gồm A, B, C, D, AB, AC, BC và ABC. D đứng riêng đạt ngưỡng dù mọi cặp có D đều bị loại.

#6:25–41|Từ cặp phổ biến đến ứng viên bộ ba
?Cho năm giỏ ABC, AB, AC, BC, ABC với minsup = 60%.
- Tìm các tập phổ biến và xét ABC.
:Đổi ngưỡng
=n_{\min}=\left\lceil N\,s_{\min}\right\rceil
- Cần ít nhất 0,6 × 5 = 3 giỏ.
- A, B, C đều có 4 giỏ.
:Đếm cặp
- AB xuất hiện tại 1, 2, 5.
- AC tại 1, 3, 5 và BC tại 1, 4, 5.
- Mỗi cặp đều có 3 giỏ.
:Đếm bộ ba
- Mọi cặp con đều đạt nên ABC được xét.
- Chỉ giỏ 1 và 5 chứa ABC, support bằng 2/5 = 40%.
!Các tập phổ biến là A, B, C, AB, AC, BC. Bộ ba qua bước tỉa nhưng không đạt ngưỡng khi đếm.

#6:43–48|Liệt kê đủ các luật sinh từ ABC
?Tập ABC đã phổ biến với số đếm 18.
- Số đếm của A, B, C, AB, AC, BC lần lượt là 40, 36, 30, 24, 20, 25.
- Hãy sinh mọi luật có hợp hai vế bằng ABC và giữ những luật đạt minconf = 75%.
:Xác định số luật và tử số chung
- Mỗi mục chọn một trong hai vế.
- Loại hai cách cho tiền đề hoặc hậu đề rỗng, còn 2³ − 2 = 6 luật.
- Tử số confidence của cả sáu đều là 18.
=N_{\text{luật}}=2^k-2
:Xét ba tiền đề một mục
- Tiền đề một mục cho A → BC bằng 18/40 = 45%, B → AC bằng 18/36 = 50%, C → AB bằng 18/30 = 60%.
- Cả ba đều trượt.
:Xét ba tiền đề hai mục
- Tiền đề hai mục cho AB → C bằng 18/24 = 75%, AC → B bằng 18/20 = 90%, BC → A bằng 18/25 = 72%.
=c(T\to ABC\setminus T)=\frac{18}{n(T)}
@Các luật có cùng tập hợp hai vế ABC
|Luật|Tỷ số|Tin cậy|Đạt 75%
|A → BC|18/40|45%|Không
|B → AC|18/36|50%|Không
|C → AB|18/30|60%|Không
|AB → C|18/24|75%|Có
|AC → B|18/20|90%|Có
|BC → A|18/25|72%|Không
!Giữ AB → C và AC → B. Luật đầu đạt đúng ngưỡng nên vẫn được tính. AC → B có confidence cao nhất là 90%.

#6:43–48|Kiểm tra luật có hai tiền đề khác nhau
?ABC phổ biến, n(ABC) = 12, n(AB) = 15 và n(A) = 30.
- Có bao nhiêu luật từ ABC? So sánh AB → C và A → BC với minconf 70%.
:Đếm luật
=N_{\text{luật}}=2^k-2
- Chọn mỗi mục vào một trong hai vế rồi loại hai trường hợp có vế rỗng.
- Có 2³ − 2 = 6 luật.
:Tính AB → C
- Confidence = n(ABC)/n(AB) = 12/15 = 80%.
:Tính A → BC
- Confidence = n(ABC)/n(A) = 12/30 = 40%.
!Trong hai luật xét, chỉ AB → C đạt ngưỡng. Chưa đủ số đếm để kết luận cho bốn luật còn lại.

#6:50–66|Dựng cây FP và khai thác hậu tố C
?Cho năm giao dịch ABC, AC, AB, ABC, BC.
- Ngưỡng số đếm là 2.
- Sắp mục giảm dần theo tần số và theo thứ tự chữ cái nếu hòa.
- Dựng FP-Tree, lập cơ sở mẫu điều kiện của C và tìm mọi tập phổ biến chứa C.
:Sắp mục và chèn ABC
- A, B, C đều có số đếm 4, nên chọn thứ tự A trước B trước C.
^fp ABC|Giỏ 1 · Tạo đường ABC. Số bên cạnh mỗi chữ là số giỏ đi qua nút đó. Màu xanh đánh dấu đường vừa cập nhật.
:Chèn AC
^fp ABC AC|Giỏ 2 · Tăng A lên 2 rồi tạo C trực tiếp dưới A vì giỏ này không có B.
:Chèn AB
^fp ABC AC AB|Giỏ 3 · A tăng lên 3, B tăng lên 2. Dừng tại B nên số đếm của C giữ nguyên.
:Chèn lại ABC
^fp ABC AC AB ABC|Giỏ 4 · Cả ba nút trên đường ABC cùng tăng một đơn vị.
:Chèn BC
^fp ABC AC AB ABC BC|Giỏ 5 · Giỏ bắt đầu bằng B nên tạo đường BC mới ngay dưới gốc.
:Truy ngược các nút có hậu tố C
- Lần theo ba nút C về gốc và bỏ hậu tố C.
- Các đường tiền tố là AB trọng số 2, A trọng số 1 và B trọng số 1.
- Tổng trọng số bằng 4.
@Cơ sở mẫu điều kiện của C
|Đường đi|Tiền tố|Số đếm
|A → B → C|AB|2
|A → C|A|1
|B → C|B|1
:Dựng cây điều kiện và ghép hậu tố
- Trong cơ sở này A có 2 + 1 = 3, B có 2 + 1 = 3.
- Cây điều kiện có nhánh A(3) → B(2) và nhánh B(1) từ gốc.
^fp AB:2|Chèn tiền tố AB với trọng số 2 vào cây điều kiện của C.
^fp AB:2 A|Thêm tiền tố A với trọng số 1. Chỉ A tăng lên 3.
^fp AB:2 A B|Thêm tiền tố B với trọng số 1. Hai nút B có tổng số đếm 2 + 1 = 3.
- Cặp AB cùng xuất hiện trọng số 2.
!Ghép lại với C được C(4), AC(3), BC(3), ABC(2). Cả bốn đều đạt ngưỡng, kể cả ABC vừa đủ 2 lần.

#6:50–66|Chiếu FP-Tree theo A
?Cho các giỏ BEA, BE, BA theo thứ tự B trước E trước A.
- Minsup là 2 giỏ.
- Tìm các tập phổ biến chứa A.
:Chèn giỏ BEA
^fp BEA|Giỏ 1 · Tạo ba nút B, E, A. Mỗi nút có số đếm 1.
:Chèn giỏ BE
^fp BEA BE|Giỏ 2 · Đi theo tiền tố BE có sẵn. B và E tăng lên 2, A giữ nguyên.
:Chèn giỏ BA
^fp BEA BE BA|Giỏ 3 · B tăng lên 3. Tạo A trực tiếp dưới B vì giỏ này không đi qua E.
:Truy vết A
- Các tiền tố là BE trọng số 1 và B trọng số 1.
- Tổng hai trọng số bằng 2 nên A phổ biến.
:Lọc theo ngưỡng
- B xuất hiện trong cả hai tiền tố nên đủ 2.
- E chỉ có 1 nên bị loại.
- Cây điều kiện còn một nút B(2).
^fp B:2|Sau khi lọc E, cả hai tiền tố đều chỉ còn B. Gộp chúng thành một nút có số đếm 2.
!Các tập phổ biến chứa A là A và BA, cùng có số đếm 2.

#6:68–85|Đo sức liên hệ của hai sản phẩm
?Trong 200 giỏ, có 80 giỏ chứa trà, 100 giỏ chứa bánh và 60 giỏ chứa cả hai.
- Với luật trà → bánh, tính confidence, lift, leverage, Jaccard và conviction.
- So sánh số giỏ chung với trường hợp độc lập.
@Số giỏ hàng theo hai mặt hàng
|Nhóm|Có bánh|Không bánh|Tổng
|Có trà|60|20|80
|Không trà|40|80|120
|Tổng|100|100|200
:Tính xác suất và confidence
- Đặt a = 80/200 = 0,4, b = 100/200 = 0,5 và h = 60/200 = 0,3.
- Confidence c = h/a = 0,75.
:Tính lift và số giỏ kỳ vọng
=L=\frac{P(B\mid A)}{P(B)}=\frac{h}{ab}
- Tỷ lệ nền mua bánh là 0,5.
- Lift = c/b = 0,75/0,5 = 1,5.
- Khi độc lập, kỳ vọng có 200 × 0,4 × 0,5 = 40 giỏ chung.
:Đo chênh lệch và độ tương tự
={\rm lev}=h-ab,\qquad J=\frac{h}{a+b-h}
- Leverage = h − ab = 0,3 − 0,2 = 0,1.
- Xác suất mua ít nhất một món là a + b − h = 0,6 nên Jaccard = 0,3/0,6 = 0,5.
:Tính conviction
- Conviction so sánh xác suất không mua bánh chung với xác suất không mua bánh khi đã mua trà.
- Tính (1 − b)/(1 − c) = 0,5/0,25 = 2.
={\rm conv}=\frac{1-P(B)}{1-P(B\mid A)}=\frac{0{,}5}{0{,}25}
!Confidence 75%, lift 1,5, leverage 0,1, Jaccard 0,5 và conviction 2. Quan sát có 60 − 40 = 20 giỏ chung nhiều hơn mức kỳ vọng khi độc lập.

#6:68–85|Tính năm độ đo từ ba xác suất
?Cho P(A) = 0,4, P(B) = 0,6 và P(AB) = 0,3.
- Tính confidence, lift, leverage, Jaccard và conviction của A → B.
:Tính confidence và lift
=c=\frac{h}{a},\quad L=\frac{c}{b}
- Confidence = 0,3/0,4 = 0,75.
- Chia cho P(B) được lift = 0,75/0,6 = 1,25.
:Tính leverage và Jaccard
=\mathrm{lev}=h-ab,\quad J=\frac{h}{a+b-h}
- Leverage = 0,3 − 0,4 × 0,6 = 0,06.
- Xác suất hợp bằng 0,4 + 0,6 − 0,3 = 0,7 nên Jaccard = 0,3/0,7 ≈ 0,429.
:Tính conviction
=\mathrm{conv}=\frac{1-b}{1-c}
- Tỷ số (1 − 0,6)/(1 − 0,75) bằng 0,4/0,25 = 1,6.
!Luật có confidence 75%. Lift lớn hơn 1 và leverage dương cho thấy hai mục xuất hiện cùng nhau nhiều hơn mức độc lập.

#6:86–90|Rút gọn tập phổ biến và kiểm tra luật dư
?Toàn bộ tập phổ biến khác rỗng là A, B, C, D, AB, AC, BC, BD, ABC.
- Biết n(A) = 30, n(AB) = 15 và n(AC) = n(ABC) = 12.
- Tìm các tập cực đại và xét luật AB → C so với A → C theo tiêu chí cùng support, cùng hậu đề.
:Loại các tập có siêu tập phổ biến
- ABC không nằm trong tập phổ biến lớn hơn.
- BD cũng không có siêu tập phổ biến.
- AB, AC, BC đều nằm trong ABC.
- Mọi mục đơn đều thuộc ABC hoặc BD.
:So sánh tiền đề và support
- So hai luật có cùng hậu đề C.
- Tiền đề A là tập con thực sự của AB.
- Số đếm hỗ trợ của A → C là n(AC) = 12, của AB → C là n(ABC) = 12.
:Kiểm tra confidence sau khi rút gọn
- Tính riêng confidence để kiểm tra tác động của việc rút gọn.
- A → C có 12/30 = 40%, AB → C có 12/15 = 80%.
=c(AB\to C)-c(A\to C)=\frac{12}{15}-\frac{12}{30}
@So sánh trước và sau khi rút gọn
|Luật|Số giỏ chung|Số giỏ tiền đề|Tin cậy
|AB → C|12|15|80%
|A → C|12|30|40%
!Hai tập cực đại là ABC và BD. Theo tiêu chí support đã nêu, AB → C dư so với A → C. Nếu phải bảo toàn confidence thì việc bỏ điều kiện B làm thay đổi kết quả.

#6:86–90|Xét tính cực đại và dư thừa
?ABC phổ biến, mọi siêu tập thực sự của ABC đều dưới ngưỡng.
- Biết n(ABC) = n(AC) = 12.
- So sánh ABC và AB về tính cực đại, xét dư thừa của AB → C theo support.
:Kiểm tra ABC
- Theo giả thiết không có tập phổ biến lớn hơn chứa ABC.
- Do đó ABC cực đại.
:Kiểm tra AB
- AB là tập con của ABC nên cũng phổ biến.
- Chính ABC là siêu tập phổ biến khiến AB không cực đại.
:Đối chiếu hai luật
- A → C và AB → C có cùng hậu đề.
- Tiền đề thứ nhất là tập con của tiền đề thứ hai.
- Cả hai có số đếm hỗ trợ bằng 12.
!ABC cực đại, AB không cực đại. Luật AB → C dư theo tiêu chí cùng support. Hai confidence còn phụ thuộc số đếm A và AB.

#7:4–30|Chọn hai phim thỏa ràng buộc
?Người dùng đã xem phim B và chỉ muốn phim dài tối đa 100 phút.
- Bảng dưới đây cho điểm dự đoán và thời lượng từng phim.
- Hãy lập danh sách top 2.
@Các phim ứng viên
|Phim|Điểm|Phút|Đã xem
|A|4,2|90|Chưa
|B|4,9|80|Rồi
|C|3,8|95|Chưa
|D|4,6|110|Chưa
|E|4,0|100|Chưa
:Loại mục đã xem
- Loại B khỏi tập ứng viên vì đã xem, dù B có điểm dự đoán cao nhất là 4,9.
:Áp dụng điều kiện về thời lượng
- Kiểm tra thời lượng.
- D dài 110 phút nên bị loại.
- E dài đúng 100 phút vẫn thỏa điều kiện.
- Còn A, C, E.
:Xếp hạng các phim hợp lệ
- Sắp theo điểm giảm dần được A (4,2), E (4,0), C (3,8).
- Lấy hai vị trí đầu.
!Gợi ý A rồi E. Nếu chỉ lấy hai điểm cao nhất trước khi lọc, cả B và D đều bị loại và danh sách sẽ trống.

#7:4–30|Lọc phim trước khi chọn top 2
?Ba phim chưa xem có điểm dự đoán lần lượt là 4,2 điểm, 3,9 điểm và 4,7 điểm.
- Giả sử chúng dài 85, 80 và 95 phút.
- Hãy lập top 2 trước và sau khi yêu cầu phim dưới 90 phút.
:Xếp hạng ban đầu
- Điểm giảm dần 4,7 > 4,2 > 3,9 tương ứng phim 3, 1, 2.
- Hai vị trí đầu là 3 và 1.
:Kiểm tra ràng buộc
- Phim 3 dài 95 phút vượt giới hạn, còn phim 1 và 2 đều dưới 90 phút.
:Xếp lại ứng viên
- Giữ nguyên điểm hai phim còn lại.
- Vì 4,2 > 3,9 nên phim 1 đứng trước phim 2.
!Không giới hạn thời lượng chọn phim 3 rồi 1. Khi có giới hạn chọn 1 rồi 2.

#7:32–41|Đo độ thưa và mức tập trung đánh giá
?Một hệ có 5 người và 8 sản phẩm.
- Số lượt đánh giá theo từng sản phẩm là 5, 4, 2, 1, 1, 1, 0, 0.
- Mỗi cặp người và sản phẩm có tối đa một điểm.
- Tính mật độ, độ thưa, tỷ lệ lượt đánh giá thuộc hai mục đầu và số mục chưa có điểm.
:Tính số ô đã quan sát và còn trống
- Ma trận có 5 × 8 = 40 ô.
- Cộng số lượt quan sát được 5 + 4 + 2 + 1 + 1 + 1 = 14.
- Còn 40 − 14 = 26 ô trống.
:Đổi số ô thành tỷ lệ
- Mật độ là 14/40 = 35%.
- Độ thưa là 26/40 = 65%.
- Tổng hai tỷ lệ bằng 100%.
=\mathrm{sparsity}=1-\frac{\lvert\Omega\rvert}{mn}
:Đo tỷ trọng của nhóm phổ biến nhất
- Hai sản phẩm đầu có 5 + 4 = 9 lượt, chiếm 9/14 ≈ 64,29% tổng lượt dù chỉ chiếm 2/8 = 25% danh mục.
- Hai sản phẩm cuối có số đếm bằng 0.
!Ma trận thưa 65%. Đánh giá tập trung ở hai mục đầu và có hai mục chưa nhận đánh giá. Các ô trống biểu thị chưa biết sở thích nên phải phân biệt với điểm 0.

#7:32–41|Đếm ô thiếu trong ma trận rating
?Có 100 người và 50 mục.
- Chỉ 250 cặp có điểm thật.
- Tính mật độ và độ thưa.
:Tính số ô
- 100 × 50 = 5.000 cặp có thể nhận đánh giá.
:Đếm ô thiếu
- Lấy 5.000 − 250 = 4.750.
- Đây là ô chưa biết điểm.
:Chuẩn hóa
=\mathrm{sparsity}=1-\frac{\lvert\Omega\rvert}{mn}
- Mật độ bằng 250/5.000 = 0,05.
- Độ thưa bằng 4.750/5.000 = 0,95.
!Mật độ 5%, độ thưa 95%. Điền 0 hàng loạt sẽ biến 4.750 ô chưa biết thành tín hiệu giả.

#7:42–54|Từ Pearson của láng giềng đến điểm dự đoán
?Người dùng u có trung bình 3.
- Trên ba mục chung với v, độ lệch so với trung bình riêng của u là (1, 0, −1) và của v là (2, 0, −2).
- Tại mục cần dự đoán, v chấm 4, trung bình v là 3.
- Người thứ ba w có trọng số đã hiệu chỉnh 0,25 và độ lệch tại mục này là −1.
- Dùng β = 4 để giảm trọng số Pearson của v rồi dự đoán cho u.
:Tính Pearson trên các mục chung
- Tích vô hướng hai dãy độ lệch là 1 × 2 + 0 + (−1) × (−2) = 4.
- Độ dài tương ứng là √2 và √8.
- Pearson bằng 4/(√2 × √8) = 1.
=s_{uv}=\frac{\sum_j a_{uj}a_{vj}}{\sqrt{\sum_j a_{uj}^2\sum_j a_{vj}^2}}
:Hiệu chỉnh theo số mục cùng đánh giá
=w_{uv}=s_{uv}\frac{\min(m,\beta)}{\beta}
- Có 3 mục chung nên trọng số của v bằng 1 × min(3, 4)/4 = 0,75.
- Độ lệch của v tại mục cần dự đoán là 4 − 3 = 1.
:Tổng hợp độ lệch và cộng mức nền
=\hat r_{ui}=\mu_u+\frac{\sum_v w_{uv}(r_{vi}-\mu_v)}{\sum_v\lvert w_{uv}\rvert}
- Cộng đóng góp của v và w được 0,75 × 1 + 0,25 × (−1) = 0,5.
- Tổng trị tuyệt đối của trọng số là 0,75 + 0,25 = 1.
@Đóng góp từng láng giềng
|Người|Trọng số|Độ lệch|Tích
|v|0,75|1|0,75
|w|0,25|−1|−0,25
!Dự đoán bằng trung bình của u cộng hiệu chỉnh, tức 3 + 0,5/1 = 3,5 điểm. Trọng số của w đã được hiệu chỉnh nên chỉ dùng một lần.

#7:42–54|Giảm trọng số và dự đoán theo người dùng
?Tính trọng số khi s = 0,9, có 4 mục chung và β = 10.
- Ở tình huống dự đoán riêng, trung bình người dùng là 3, hai láng giềng có trọng số 0,6 và 0,4, độ lệch +2 và −1.
- Tìm điểm dự đoán.
:Giảm trọng số theo số mục chung
=w=s\frac{\min(m,\beta)}{\beta}
- Hệ số bằng min(4, 10)/10 = 0,4.
- Trọng số đã giảm bằng 0,9 × 0,4 = 0,36.
:Tính hiệu chỉnh ở tình huống thứ hai
=\Delta=\frac{\sum_v w_v(r_{vi}-\mu_v)}{\sum_v\lvert w_v\rvert}
- Tử số bằng 0,6 × 2 + 0,4 × (−1) = 0,8.
- Tổng trị tuyệt đối trọng số bằng 1.
:Đổi về thang điểm
- Cộng 0,8/1 vào trung bình người dùng 3.
!Trọng số ở tình huống đầu là 0,36. Tình huống thứ hai cho dự đoán 3,8 điểm.

#7:55–65|Tính adjusted cosine rồi dự đoán điểm
?Hai người cùng chấm mục i và j.
- Người thứ nhất có trung bình 3 và chấm (5, 4).
- Người thứ hai có trung bình 4 và chấm (3, 2).
- Với mục k đã biết độ tương tự s(i,k) = 0,4.
- Người dùng mới chấm j được 5 và k được 2.
- Dùng trung bình có trọng số trực tiếp để dự đoán i.
@Các mục cùng được chấm
|Người|Trung bình|Mục i|Mục j
|1|3|5|4
|2|4|3|2
:Trừ trung bình theo từng người
- Trừ trung bình riêng của từng người khỏi cả hai điểm.
- Hai hàng đã hiệu chỉnh là (2, 1) và (−1, −2).
- Cột i là (2, −1), cột j là (1, −2).
:Tính cosine của hai cột đã hiệu chỉnh
- Tích vô hướng của hai cột là 2 × 1 + (−1) × (−2) = 4.
- Mỗi cột có độ dài √5.
- Adjusted cosine bằng 4/(√5 × √5) = 0,8.
%adjusted
=s_{ij}=\frac{2\cdot1+(-1)(-2)}{\sqrt5\,\sqrt5}=\frac45
:Dự đoán bằng trọng số của từng mục
=\hat r_{ui}=\frac{\sum_j s_{ij}r_{uj}}{\sum_j\lvert s_{ij}\rvert}
- Dùng hai độ tương tự 0,8 và 0,4 làm trọng số của điểm 5 và 2.
- Tử số bằng 0,8 × 5 + 0,4 × 2 = 4,8.
- Mẫu số bằng 0,8 + 0,4 = 1,2.
!Độ tương tự i với j bằng 0,8. Điểm dự đoán cho i là 4,8/1,2 = 4. Phép trừ trung bình được thực hiện khi tính độ tương tự giữa các mục.

#7:55–65|Dự đoán bằng hai mục tương tự
?Hai mục có độ tương tự đã hiệu chỉnh 0,75 và 0,25 với mục đích.
- Người dùng chấm hai mục đó 5 và 3.
- Dùng trung bình có trọng số trực tiếp.
:Tính đóng góp
=\hat r_{ui}=\frac{\sum_j s_{ij}r_{uj}}{\sum_j\lvert s_{ij}\rvert}
- Hai tích là 0,75 × 5 = 3,75 và 0,25 × 3 = 0,75.
:Cộng trọng số
- Tử số bằng 3,75 + 0,75 = 4,5.
- Mẫu số là tổng trị tuyệt đối 0,75 + 0,25 = 1.
:Chia và kiểm tra
- 4,5/1 = 4,5 nằm giữa 3 và 5, gần 5 hơn do trọng số lớn hơn.
!Điểm dự đoán bằng 4,5.

#7:67–81|Chiếu một người dùng vào không gian rút gọn
?Ma trận R cỡ 4 × 3 có các giá trị kỳ dị 6, 4, 2.
- Giữ hai chiều với hai cột của V₂ lần lượt là (1/√2, 1/√2, 0) và (0, 0, 1).
- Chiếu một hồ sơ mới uᵀ = (4, 2, 3) và tính bình phương sai số Frobenius khi rút gọn R.
:Kiểm tra kích thước các ma trận
- R có ba cột mục nên V₂ có 3 hàng và 2 cột.
- Hồ sơ mới là hàng 1 × 3.
- Nhân uᵀV₂ cho một hàng 1 × 2.
:Chiếu lên từng vector kỳ dị phải
- Chiều thứ nhất bằng 4/√2 + 2/√2 + 3 × 0 = 6/√2 = 3√2.
- Chiều thứ hai bằng 4 × 0 + 2 × 0 + 3 × 1 = 3.
=u^\top V_2=(4,2,3)\begin{pmatrix}1/\sqrt2&0\\1/\sqrt2&0\\0&1\end{pmatrix}
:Tính sai số do bỏ chiều thứ ba
- Hai giá trị kỳ dị được giữ là 6 và 4.
- Giá trị bị bỏ là 2.
- Bình phương chuẩn Frobenius của phần bị bỏ bằng tổng bình phương các giá trị bị bỏ, tức 2² = 4.
=\lVert R-R_2\rVert_F^2=\sum_{j>2}\sigma_j^2
!Hồ sơ sau chiếu là (3√2, 3). Sai số bình phương của phép xấp xỉ toàn ma trận R là 4. Chuẩn Frobenius của sai số là √4 = 2.

#7:67–81|Kiểm tra kích thước SVD và sai số
?R cỡ 500 × 200, giữ 12 chiều.
- Tìm kích thước phép chiếu một hàng người dùng.
- Với một ma trận khác có giá trị kỳ dị 5, 3, 1, tính sai số Frobenius bình phương khi giữ hai chiều.
:Xác định cơ sở
- 200 cột mục cho V có 200 hàng.
- Giữ 12 vector nên V rút gọn cỡ 200 × 12.
:Nhân ma trận
=z_u^\top=u^\top V_d
- Hàng người dùng cỡ 1 × 200 nhân với 200 × 12, cho hàng 1 × 12.
:Xét ma trận thứ hai
=\lVert R-R_d\rVert_F^2=\sum_{i>d}\sigma_i^2
- Giữ 5 và 3 nghĩa là chỉ bỏ 1.
- Sai số bình phương là tổng bình phương các giá trị bị bỏ, bằng 1².
!Vector chiếu có 12 tọa độ. Ma trận thứ hai có sai số Frobenius bình phương bằng 1.

#7:83–91|Đi từ A đến D trong hai bước
?Đồ thị có hướng chỉ có các cạnh A → B trọng số 3, A → C trọng số 1, B → D trọng số 2, B → C trọng số 2 và C → D trọng số 1.
- Tính xác suất đi từ A tới D đúng hai bước theo trọng số.
- Tính thêm đóng góp độ dài 2 cho Katz trên đồ thị bỏ trọng số với β = 0,2.
:Chuẩn hóa trọng số cạnh đi ra
=P_{ij}=\frac{w_{ij}}{\sum_k w_{ik}}
- Chuẩn hóa các cạnh ra khỏi A.
- Xác suất đến B là 3/4 và đến C là 1/4.
- Từ B, xác suất đến D bằng 2/(2 + 2) = 1/2.
- Từ C chỉ có thể đến D nên xác suất bằng 1.
:Cộng xác suất của hai đường đi
- Hai đường thỏa điều kiện là A → B → D và A → C → D.
- Xác suất tương ứng bằng 3/4 × 1/2 = 3/8 và 1/4 × 1 = 2/8.
- Cộng được 5/8.
=P^{(2)}_{AD}=P_{AB}P_{BD}+P_{AC}P_{CD}
@Xác suất của hai lộ trình
|Lộ trình|Bước 1|Bước 2|Tích
|A → B → D|3/4|1/2|3/8
|A → C → D|1/4|1|1/4
:Tính riêng phần Katz ở độ dài hai
- Katz trong bài dùng ma trận kề nhị phân.
- Mỗi đường dài 2 đóng góp β² = 0,2² = 0,04.
- Có hai đường nên đóng góp bằng 2 × 0,04 = 0,08.
=K^{(2)}_{AD}=\beta^2(A^2)_{AD}
!Xác suất đến D đúng hai bước là 5/8 = 62,5%. Phần điểm Katz cho độ dài 2 là 0,08, được tính bằng số đường đi và hệ số suy giảm.

#7:83–91|So sánh xác suất chuyển hai chiều
?A nối B trọng số 3 và C trọng số 1.
- Từ B có tổng trọng số đi ra 6, cạnh về A trọng số 3.
- Tính hai xác suất chuyển và phần Katz của hai đường dài 2 với β = 0,1 trên đồ thị không trọng số.
:Chuẩn hóa tại A
=P_{ij}=\frac{w_{ij}}{\sum_k w_{ik}}
- Tổng trọng số bằng 3 + 1 = 4.
- Xác suất từ A sang B bằng 3/4.
:Chuẩn hóa tại B
- Cạnh ngược có trọng số 3 nhưng tổng đi ra bằng 6 nên xác suất về A bằng 3/6 = 1/2.
:Tính phần Katz
- Mỗi đường dài 2 đóng góp 0,1² = 0,01.
- Hai đường cho 2 × 0,01 = 0,02.
!Xác suất chuyển là 0,75 và 0,5 theo hai chiều. Phần điểm Katz bằng 0,02.

#7:93–113|Chọn mức điểm bằng Bayes
?Mục cần dự đoán chỉ có hai mức điểm 2 và 5, với prior 0,4 và 0,6.
- Người dùng đã thích cả phim A và B.
- Nếu mức điểm là 2 thì xác suất thích từng phim lần lượt là 0,3 và 0,5.
- Nếu mức điểm là 5 thì hai xác suất là 0,8 và 0,5.
- Giả sử độc lập có điều kiện.
- Tính dự đoán MAP và kỳ vọng.
@Xác suất theo từng mức điểm
|Mức|Prior|Thích A|Thích B
|2|0,4|0,3|0,5
|5|0,6|0,8|0,5
:Tính điểm Bayes cho hai mức rating
=s_v=P(v)P(A\mid v)P(B\mid v)
- Với mức 2, nhân prior và hai xác suất thành phần được s₂ = 0,4 × 0,3 × 0,5 = 0,06.
- Với mức 5, s₅ = 0,6 × 0,8 × 0,5 = 0,24.
:Chuẩn hóa điểm thành xác suất
- Tổng điểm chưa chuẩn hóa là 0,06 + 0,24 = 0,30.
- Xác suất hậu nghiệm lần lượt bằng 0,06/0,30 = 0,2 và 0,24/0,30 = 0,8.
:So sánh MAP và kỳ vọng
- MAP chọn mức có xác suất lớn nhất nên chọn 5.
- Kỳ vọng lấy trung bình có trọng số của cả hai mức, được 2 × 0,2 + 5 × 0,8 = 4,4.
=E[R\mid A,B]=\frac{2s_2+5s_5}{s_2+s_5}
!Nếu đầu ra bắt buộc thuộc hai mức đã cho, dự đoán MAP là 5. Nếu cần điểm trung bình dự đoán trên thang liên tục, dùng 4,4.

#7:93–113|Đổi điểm Bayes thành rating
?Hai mức 3 và 5 có điểm chưa chuẩn hóa 0,06 và 0,14.
- Tính xác suất, MAP và kỳ vọng.
:Chuẩn hóa
- Tổng bằng 0,06 + 0,14 = 0,20.
- Hai xác suất là 0,06/0,20 = 0,3 và 0,14/0,20 = 0,7.
:Chọn mức có xác suất lớn nhất
- 0,7 > 0,3 nên MAP chọn 5.
:Tính trung bình hậu nghiệm
=\hat r=\sum_v vP(R=v\mid x)
- 3 × 0,3 + 5 × 0,7 = 0,9 + 3,5 = 4,4.
!Dự đoán MAP là 5, kỳ vọng bằng 4,4.

#7:115–132|Tính mất mát và gradient trên các ô đã biết
?Một người có vector p = (1, 2).
- Ba mục A, B, C có vector lần lượt (1, 1), (2, 0), (0, 1).
- Điểm thật chỉ biết ở A là 4 và C là 1.
- Mô hình không bias, không phạt.
- Tính ba dự đoán, nửa tổng sai số bình phương trên ô đã biết và gradient theo p.
:Dự đoán điểm bằng tích vô hướng
%items
- Lấy tích vô hướng.
- A có 1 × 1 + 2 × 1 = 3, B có 1 × 2 + 2 × 0 = 2, C có 1 × 0 + 2 × 1 = 2.
:Lấy sai số trên các ô có nhãn
- Sai số thật trừ dự đoán ở A là 4 − 3 = 1 và ở C là 1 − 2 = −1.
- Ô B chưa biết điểm nên không tạo sai số trong hàm mục tiêu.
@Phân biệt điểm thiếu và sai số bằng 0
|Mục|Thật|Dự đoán|Sai số
|A|4|3|1
|B|Chưa có|2|—
|C|1|2|−1
:Lập hàm mất mát trên tập quan sát
- Mất mát J = (1² + (−1)²)/2 = 1.
- Đạo hàm theo p bằng tổng của từng vector mục nhân với âm sai số tương ứng.
=J=\frac12\sum_{i\in\Omega_u}(r_{ui}-p^\top q_i)^2
:Tính gradient theo vector người dùng
=\nabla_pJ=-\sum_{i\in\Omega_u} e_{ui}q_i
- Tính −1 × (1, 1) − (−1) × (0, 1) = (−1, −1) + (0, 1) = (−1, 0).
!Ba điểm dự đoán là (3, 2, 2). Mất mát J = 1 và gradient bằng (−1, 0). Điểm dự đoán cho B vẫn dùng được khi gợi ý dù ô này không tham gia tính J.

#7:115–132|Tính đóng góp của một ô đã biết
?Cho p = (1, 2), q = (3; 0,5), điểm thật 5.
- Tính dự đoán, sai số và đóng góp vào nửa tổng bình phương sai số.
- Ô bên cạnh chưa được chấm.
:Tính tích vô hướng
=p^\top q=1\times3+2\times0{,}5=4
%factors
:Tìm sai số
- Điểm thật trừ dự đoán bằng 5 − 4 = 1.
:Đưa vào hàm mục tiêu
=J_{ui}=\frac12 e^2=\frac12\times1^2=0{,}5
- Ô thiếu bị loại khỏi tập quan sát.
!Dự đoán 4, sai số 1, đóng góp 0,5. Ô chưa chấm không tham gia tổng.

#7:133–141|Cập nhật SGD có bias và hệ số phạt
?Mô hình một chiều có μ = 3, bᵤ = 0,2, bᵢ = −0,2, p = 1, q = 1 và điểm thật 5.
- Dùng α = 0,1 và λ = 0,2, phạt cả bias lẫn vector ẩn.
- Giữ μ cố định, cập nhật đồng thời bằng tham số cũ.
- Tìm tham số mới và dự đoán sau cập nhật.
:Tính dự đoán cũ và sai số
=\hat r=\mu+b_u+b_i+pq
- Dự đoán cũ là 3 + 0,2 − 0,2 + 1 × 1 = 4.
- Sai số e = 5 − 4 = 1.
:Cập nhật đồng thời hai hệ số ẩn
- Dùng ~p'=p+\alpha(eq-\lambda p)~ được p′ = 1 + 0,1 × (1 × 1 − 0,2 × 1) = 1,08.
- Đổi vai trò p, q và dùng p cũ bằng 1 nên q′ cũng bằng 1,08.
:Cập nhật hai độ lệch có phạt
=b'=b+\alpha(e-\lambda b)
- Bias người dùng mới bằng 0,2 + 0,1 × (1 − 0,2 × 0,2) = 0,296.
- Bias mục mới bằng −0,2 + 0,1 × (1 − 0,2 × (−0,2)) = −0,096.
@Kiểm tra biến cập nhật
|Tham số|Cũ|Thay đổi|Mới
|p|1|0,08|1,08
|q|1|0,08|1,08
|~b_u~|0,2|0,096|0,296
|~b_i~|−0,2|0,104|−0,096
:Dự đoán lại và kiểm tra sai số
- Thay đồng thời các giá trị mới vào mô hình.
- Điểm dự đoán bằng 3 + 0,296 − 0,096 + 1,08² = 3,2 + 1,1664 = 4,3664.
!Sau một bước, hai hệ số ẩn đều bằng 1,08, hai bias là 0,296 và −0,096. Sai số trên mẫu giảm từ 1 xuống 5 − 4,3664 = 0,6336.

#7:133–141|Cập nhật đồng thời hai vector ẩn
?Cho p = (1, 2), q = (3; 0,5), e = 1, α = λ = 0,1.
- Mô hình không bias.
- Cập nhật đồng thời p và q bằng SGD.
:Tính hướng cho p
- Dùng ~eq-\lambda p~ được (3 − 0,1; 0,5 − 0,2) = (2,9; 0,3).
- Nhân 0,1 rồi cộng p cũ được (1,29; 2,03).
:Tính hướng cho q
- Dùng p cũ để tính ~ep-\lambda q~ = (1 − 0,3; 2 − 0,05) = (0,7; 1,95).
:Cập nhật q
- Tọa độ thứ nhất là 3 + 0,1 × 0,7 = 3,07.
- Tọa độ sau là 0,5 + 0,1 × 1,95 = 0,695.
%update
!Hai vector mới là (1,29; 2,03) và (3,07; 0,695). Cả hai được tính từ cùng bộ tham số ban đầu.

#7:143–159|Xếp hạng hai mục bằng mô hình lai
?Hồ sơ nội dung người dùng p = (3, 4).
- Hai mục A và B có vector (1, 0) và (0, 1).
- Điểm lọc cộng tác CF tương ứng là 0,9 và 0,5.
- Tính cosine nội dung, sau đó trộn theo trọng số CF bằng 0,6.
- Nếu chỉ dùng nội dung thì thứ tự thay đổi thế nào?
:Tính độ dài và tích vô hướng
- Độ dài p bằng √(3² + 4²) = 5.
- Hai vector mục đều có độ dài 1.
- Tích vô hướng với p lần lượt là 3 và 4.
:Xếp hạng theo nội dung
%profile
=s_{\rm CB}(u,i)=\frac{p^\top x_i}{\lVert p\rVert\lVert x_i\rVert}
- Điểm nội dung của A bằng 3/(5 × 1) = 0,6, của B bằng 4/(5 × 1) = 0,8.
- Chỉ dùng nội dung thì B đứng trước.
:Kết hợp điểm và xếp lại thứ tự
- Phần trọng số nội dung còn lại là 1 − 0,6 = 0,4.
- Điểm lai A = 0,6 × 0,9 + 0,4 × 0,6 = 0,78.
- Điểm lai B = 0,6 × 0,5 + 0,4 × 0,8 = 0,62.
=s=w\,s_{\rm CF}+(1-w)s_{\rm CB}
@Điểm của từng mô hình
|Mục|Nội dung|CF|Lai
|A|0,6|0,9|0,78
|B|0,8|0,5|0,62
!Mô hình lai xếp A trước B với chênh lệch 0,16. Thứ tự đảo so với dùng riêng nội dung vì A có lợi thế lớn ở điểm CF.

#7:143–159|Trộn hai nguồn điểm
?Điểm CF là 0,8, điểm nội dung 0,5 trên cùng thang.
- Trọng số CF bằng 0,6.
- Tính điểm lai và nêu phương án khi mục mới chưa có tín hiệu cộng tác.
:Tìm trọng số còn lại
- Tổng trọng số bằng 1 nên trọng số nội dung là 1 − 0,6 = 0,4.
:Tính hai đóng góp
=s=w\,s_{\rm CF}+(1-w)s_{\rm CB}
- CF cho 0,6 × 0,8 = 0,48.
- Nội dung cho 0,4 × 0,5 = 0,20.
:Xử lý trường hợp thiếu
- Nếu chưa có điểm CF, có thể chuyển hẳn sang mô hình nội dung với trọng số 1.
!Có đủ hai nguồn thì điểm bằng 0,48 + 0,20 = 0,68. Khi chuyển sang nội dung riêng, điểm là 0,5.

#7:161–182|So sánh hai phiên bản gợi ý
?Danh mục gồm 8 sản phẩm.
- Trên hai người dùng kiểm thử, bản A trả về {1, 2, 3} và {1, 2, 4}, bản B trả về {1, 3, 5} và {2, 6, 7}.
- Khi thử trực tuyến, A có 160 lượt nhấp trên 4.000 lượt hiển thị, B có 225 trên 5.000.
- Tính độ bao phủ danh mục và mức tăng CTR tương đối của B.
@Kết quả thử trực tuyến
|Bản|Lượt nhấp|Hiển thị
|A|160|4.000
|B|225|5.000
:Tính độ bao phủ từ hợp danh sách
- Lấy hợp hai danh sách của A được {1, 2, 3, 4}, gồm 4 mục.
- B có hợp {1, 2, 3, 5, 6, 7}, gồm 6 mục.
- Độ bao phủ tương ứng là 4/8 = 50% và 6/8 = 75%.
:Tính CTR riêng cho từng phiên bản
- Chia lượt nhấp cho lượt hiển thị của từng bản.
- CTR của A là 160/4.000 = 4%, của B là 225/5.000 = 4,5%.
:Phân biệt tăng tuyệt đối và tăng tương đối
=g=\frac{CTR_B-CTR_A}{CTR_A}
- Chênh lệch tuyệt đối là 4,5% − 4% = 0,5 điểm phần trăm.
- Tính tương đối so với A được (0,045 − 0,04)/0,04 = 0,125.
!B có độ bao phủ cao hơn 25 điểm phần trăm trên hai người dùng, CTR quan sát tăng tương đối 12,5%. Các số này chưa cho biết chênh lệch có ý nghĩa thống kê hay không.

#7:161–182|Tính coverage và CTR
?Hai danh sách là {A, B, C} và {B, C, D} trong kho 10 mục.
- Có 80 lượt nhấp trên 2.000 lượt hiển thị.
- Tính độ bao phủ và tỷ lệ nhấp.
:Loại mục trùng
- Có 6 lượt gợi ý nhưng hợp hai danh sách là {A, B, C, D}, chỉ 4 mục phân biệt.
:Tính độ bao phủ
=\mathrm{coverage}=\frac{\lvert\bigcup_u L_u\rvert}{\lvert I\rvert}
- Lấy số mục phân biệt chia kích thước kho, được 4/10 = 40%.
:Tính CTR
=CTR=\frac{N_{\rm click}}{N_{\rm impression}}
- Chia số lượt nhấp cho lượt hiển thị, được 80/2.000 = 4%.
!Coverage bằng 40% và CTR bằng 4%. Hai độ đo có đơn vị đếm khác nhau.

#7:183–188|So sánh mô hình có một lỗi lớn với nhiều lỗi nhỏ
?Trên thang 1 đến 5, bốn điểm thật là (5, 4, 2, 1).
- Mô hình A dự đoán (5, 4, 2, 5), mô hình B dự đoán (4, 3, 3, 2).
- Tính MAE, RMSE và hai phiên bản chuẩn hóa theo độ rộng thang.
- Chọn mô hình nếu cần hạn chế lỗi lớn.
@So sánh trên cùng bốn quan sát
|Mẫu|Điểm thật|A|B
|1|5|5|4
|2|4|4|3
|3|2|2|3
|4|1|5|2
:Tính sai số và MAE từng mô hình
- Lấy điểm thật trừ dự đoán.
- Sai số A là (0, 0, 0, −4), của B là (1, 1, −1, −1).
- Cả hai có tổng trị tuyệt đối 4 nên MAE = 4/4 = 1.
=\mathrm{MAE}=\frac1n\sum_i\lvert e_i\rvert
:Bình phương sai số rồi tính RMSE
- Tổng bình phương của A là 16, của B là 1 + 1 + 1 + 1 = 4.
- Lấy căn của trung bình được RMSE của A bằng √(16/4) = 2 và của B bằng √(4/4) = 1.
=\mathrm{RMSE}=\sqrt{\frac1n\sum_i e_i^2}
:Chuẩn hóa theo độ rộng thang điểm
- Thang điểm rộng 5 − 1 = 4.
- NMAE của mỗi mô hình là 1/4 = 0,25.
- NRMSE của A bằng 2/4 = 0,5, của B bằng 1/4 = 0,25.
!Chọn B nếu muốn hạn chế lỗi lớn. MAE hai mô hình bằng nhau, còn RMSE của A gấp đôi B do một lần lệch tới 4 điểm.

#7:183–188|Tính bốn độ đo sai số
?Bốn sai số là (0, −2, 2, 0), thang điểm từ 1 đến 5.
- Tìm MAE, RMSE, NMAE và NRMSE.
:Lấy trị tuyệt đối
=\mathrm{MAE}=\frac{1}{n}\sum_i\lvert e_i\rvert
- Tổng bằng 0 + 2 + 2 + 0 = 4.
- Chia cho 4 mẫu được MAE = 1.
:Lấy bình phương
=\mathrm{RMSE}=\sqrt{\frac{1}{n}\sum_i e_i^2}
- Tổng bằng 0 + 4 + 4 + 0 = 8.
- RMSE bằng √(8/4) = √2.
:Chuẩn hóa
- Độ rộng thang là 5 − 1 = 4.
- Lấy 1/4 = 0,25 và √2/4 ≈ 0,354.
!MAE bằng 1, RMSE xấp xỉ 1,414. NMAE bằng 0,25 và NRMSE xấp xỉ 0,354.

#7:189–192|Đối chiếu hai bảng xếp hạng năm mục
?Thứ tự thật là A, B, C, D, E.
- Thứ tự dự đoán là C, A, B, E, D.
- Không có hạng trùng.
- Tính Spearman và Kendall τ-a, ghi rõ các cặp bị đảo.
:Đưa hai thứ tự về cùng danh sách mục
- Viết hạng dự đoán theo thứ tự A, B, C, D, E được (2, 3, 1, 5, 4).
- Lấy hạng thật trừ hạng dự đoán được (−1, −1, 2, −1, 1).
@Ghép hạng theo mã mục
|Mục|Thật|Dự đoán|~d_i~|~d_i^2~
|A|1|2|−1|1
|B|2|3|−1|1
|C|3|1|2|4
|D|4|5|−1|1
|E|5|4|1|1
%fiveRanks
:Tính Spearman từ chênh lệch hạng
- Tổng bình phương độ lệch là 1 + 1 + 4 + 1 + 1 = 8.
- Spearman bằng 1 − (6 × 8)/(5 × (5² − 1)) = 1 − 48/120 = 0,6.
=\rho_s=1-\frac{6\sum_i d_i^2}{n(n^2-1)}
:Đếm cặp đảo và tính Kendall
- Có 5 × 4/2 = 10 cặp.
- C vượt qua A và B nên đảo hai cặp A–C, B–C.
- E vượt D nên đảo thêm D–E.
- Có 3 cặp nghịch và 10 − 3 = 7 cặp thuận.
=\tau_a=\frac{C-D}{n(n-1)/2}=\frac{7-3}{10}
!Kendall τ-a bằng (7 − 3)/10 = 0,4. Spearman bằng 0,6. Hai hệ số khác nhau vì một bên dùng độ lệch hạng, một bên đếm thứ tự từng cặp.

#7:189–192|Xếp hạng khi chỉ một cặp đảo
?Thứ tự thật A, B, C, D và dự đoán A, C, B, D.
- Không có đồng hạng.
- Tính Kendall τ-a và Spearman.
:Đếm cặp
%fourRanks
- Có 4 × 3/2 = 6 cặp.
- Chỉ B với C đổi thứ tự nên D = 1 và C = 5.
:Tính Kendall
=\tau_a=(5-1)/6=2/3
:Tính Spearman
- Hiệu hạng là 0, −1, 1, 0.
- Tổng bình phương bằng 2 nên ~\rho_s=1-\dfrac{6\times2}{4(4^2-1)}=0{,}8~.
!Kendall xấp xỉ 0,667. Spearman bằng 0,8.

#7:193–199|Chấm utility và độ chính xác của top 4
?Danh sách gợi ý của một người dùng là A, B, C, D theo thứ tự hạng 1 đến 4.
- Điểm thật lần lượt là 5, 2, 4, 5.
- Tập mục liên quan toàn bộ là {A, C, D, E, F}.
- Với mốc trung tính 3 và α = 1, tính R-score cho top 4, precision@4 và recall@4.
- Nếu đổi B với D thì đại lượng nào thay đổi?
:Tính phần điểm vượt mốc và hệ số giảm
- Lấy phần vượt mốc 3 và chặn dưới ở 0.
- Bốn giá trị là 2, 0, 1, 2.
- Với α = 1, trọng số theo hạng lần lượt bằng 1, 1/2, 1/4, 1/8.
=F_v=\max(r_v-C,0)\,2^{-(v-1)/\alpha}
:Cộng utility của từng vị trí
- Utility của từng vị trí là 2 × 1 = 2, 0 × 1/2 = 0, 1 × 1/4 = 0,25 và 2 × 1/8 = 0,25.
- Tổng R-score bằng 2,5.
@Đóng góp trước khi đổi thứ tự
|Hạng|Mục|Điểm|Trọng số|Utility
|1|A|5|1|2
|2|B|2|1/2|0
|3|C|4|1/4|0,25
|4|D|5|1/8|0,25
:Tính precision và recall trong top 4
- Có 3 mục liên quan trong danh sách là A, C, D.
- Precision@4 = 3/4 = 0,75.
- Recall@4 = 3/5 = 0,6.
=P_{4}=\frac{\lvert L\cap G\rvert}{4},\quad R_{\rm recall}=\frac{\lvert L\cap G\rvert}{\lvert G\rvert}
:Đổi thứ tự và tính lại R-score
- Đổi B và D cho thứ tự A, D, C, B.
- R-score mới là 2 × 1 + 2 × 1/2 + 1 × 1/4 + 0 × 1/8 = 3,25.
!Đưa D lên cao làm R-score tăng từ 2,5 lên 3,25. Precision@4 vẫn là 75% và recall@4 vẫn là 60% vì danh sách giữ nguyên bốn mục.

#7:193–199|Đo utility và chất lượng top 5
?Một mục ở hạng 4 có rating 5, mốc trung tính 3 và α = 3.
- Trong top 5 có 3 mục phù hợp trên tổng số 12 mục phù hợp.
- Tính utility của mục trên, precision và recall.
:Tính phần vượt mốc
- Giá trị hữu ích trước giảm theo hạng bằng max(5 − 3, 0) = 2.
:Giảm theo hạng
=F_v=\max(r_v-C,0)\,2^{-(v-1)/\alpha}
- Số chu kỳ bằng (4 − 1)/3 = 1.
- Nhân với ~2^{-1}=1/2~ được utility = 1.
:Tính hai tỷ lệ
- Precision@5 chia cho độ dài danh sách, bằng 3/5 = 0,6.
- Recall@5 chia cho tổng số mục phù hợp, bằng 3/12 = 0,25.
!Mục ở hạng 4 đóng góp 1 đơn vị utility. Top 5 đạt precision 60% và recall 25%.
`))
