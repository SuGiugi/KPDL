// Số câu gốc trong questions.js, đếm từ 1.
const solutions=new Map(readWork(String.raw`
#1
:Xác định thứ tự sáu pha
- Xác định bài toán, tìm hiểu rồi chuẩn bị dữ liệu, lập mô hình, đánh giá và cuối cùng triển khai.
- Có thể quay lại các pha trước.
:Kiểm tra các cặp dễ đảo
- Cần hiểu dữ liệu trước khi chuẩn bị và chuẩn bị trước khi xây mô hình.
- Đánh giá mục tiêu kinh doanh diễn ra trước quyết định triển khai.
- Loại mọi thứ tự đảo một trong các cặp này.

#2
:Nhận diện mục đích vẽ biểu đồ
- Quan sát xu hướng trên scatter plot là khám phá dữ liệu.
- Verify Data Quality tập trung tìm lỗi và đánh giá chất lượng.
:Đối chiếu bốn tác vụ
- Đề chỉ yêu cầu xem quan hệ giữa hai thuộc tính.
- Chưa tạo cột mới hay đổi định dạng dữ liệu nên loại Construct Data và Format Data.

#3
:Gán hạng từng biến
- Xếp hạng tăng dần từng cột.
- X đã tăng nên có hạng (1, 2, 3, 4).
- Y có hạng (1, 3, 2, 4).
:Tính độ lệch hạng
- Trung bình mỗi dãy hạng là 10/4 = 2,5.
- Trừ trung bình được hai dãy độ lệch (−1,5; −0,5; 0,5; 1,5) và (−1,5; 0,5; −0,5; 1,5).
@Bảng hạng và độ lệch
|X|Y|~R_X~|~R_Y~|~d_X~|~d_Y~
|1|10|1|1|−1,5|−1,5
|2|30|2|3|−0,5|0,5
|3|20|3|2|0,5|−0,5
|4|40|4|4|1,5|1,5
:Tổng hợp các tích và bình phương
- Nhân từng cặp độ lệch rồi cộng được 2,25 − 0,25 − 0,25 + 2,25 = 4.
- Tổng bình phương độ lệch của mỗi dãy là 2,25 + 0,25 + 0,25 + 2,25 = 5.
:Tính Spearman
=\rho_s=\frac{\sum d_Xd_Y}{\sqrt{\sum d_X^2\sum d_Y^2}}
- Áp dụng Pearson cho hai dãy hạng.
=\rho_s=\dfrac{4}{\sqrt{5\cdot5}}=\dfrac45=0{,}8
%order

#4
:Xác định tính chất của thang khoảng
- Thang khoảng có bước đo bằng nhau, gốc quy ước.
- Chẳng hạn 20°C không có nghĩa là nóng gấp đôi 10°C.
:Kiểm tra tác động của gốc đo
- Đổi sang °F thì 20°C thành 68°F, 10°C thành 50°F.
- Tỷ số đổi từ 2 thành 1,36.
- Do đó 0 là gốc quy ước và tỷ số không bất biến khi đổi gốc.

#5
:Tìm bước nhảy
- Lấy phần nguyên của tỷ số kích thước quần thể và mẫu.
=k=\lfloor157/15\rfloor=10
:Lập công thức vị trí
- Vị trí đầu là 7.
- Muốn lấy phần tử thứ i chỉ cần nhảy i − 1 lần, nên ~a_i=7+10(i-1)~.
:Kiểm tra các chỉ số giữa
- Cộng liên tiếp 10 được 7, 17, 27, 37.
- Lần thứ 10 ở 7 + 9 × 10 = 97.
- Vị trí 107 thuộc lần thứ 11.
:Xác định vị trí cuối
- Lần cuối là lần 15, ở 7 + 14 × 10 = 147.

#6
:Chọn công thức z-score
- Dùng ~z=(x-\bar x)/s~.
- Thay trung bình 80 và độ lệch chuẩn 15 được ~z=(x-80)/15~.
:Xét điểm 50 và 110
- Với 50 và 110, độ lệch lần lượt là −30 và 30.
- Chia cho 15 được −2 và 2.
:Kiểm tra điểm 65 và 95
- Với 65 và 95, độ lệch lần lượt là −15 và 15.
- Chia cho 15 được −1 và 1.
- Cả hai giá trị này chỉ cách trung bình một độ lệch chuẩn.
@Đối chiếu các mức chuẩn hóa
|x|~x-80~|z
|50|−30|−2
|65|−15|−1
|95|15|1
|110|30|2

#7
:Lập công thức điểm Bayes
- Tính điểm Bayes chưa chuẩn hóa theo ~s_c=P(c)P(x\mid c)~.
- Phải tính cả xác suất tiên nghiệm.
:Nhân prior với likelihood
- Lớp A có điểm 0,3 × 0,8 = 0,24.
- Lớp B có điểm 0,7 × 0,4 = 0,28.
@Điểm trước chuẩn hóa
|Lớp|Prior|Likelihood|Tích
|A|0,3|0,8|0,24
|B|0,7|0,4|0,28
:So sánh và chuẩn hóa
- So sánh 0,28 > 0,24 nên dự đoán lớp B.
- Nếu chuẩn hóa, xác suất của B là 0,28/(0,24 + 0,28) ≈ 53,85%.

#8
:Lập công thức entropy
- Dùng log cơ số 2 vì đơn vị là bit.
=H=-\sum_i p_i\log_2 p_i
:Tính từng đóng góp
- Tính riêng hai phần.
- ~-0{,}9\log_2 0{,}9\approx0{,}1368~ và ~-0{,}1\log_2 0{,}1\approx0{,}3322~.
- Cộng lại được 0,469 bit.
:Tính chỉ số Gini
- Gini dùng bình phương xác suất.
- ~G=1-\sum_i p_i^2~ nên G = 1 − 0,81 − 0,01 = 0,18.
- Tích 0,9 × 0,1 mới chỉ bằng một nửa Gini.

#9
:Lập điểm tuyến tính
- Tính điểm tuyến tính theo ~z=\theta_0+\theta_1x_1+\theta_2x_2~.
- Hệ số chặn được cộng một lần.
:Thay hệ số và đầu vào
- Thay số được z = −2 + 0,5 × 4 + 1 × 1 = −2 + 2 + 1 = 1.
:Đổi điểm sang xác suất
- Áp dụng sigmoid.
=p=\dfrac{1}{1+e^{-1}}\approx0{,}7311
- Xác suất còn lại 1 − p ≈ 0,2689 thuộc lớp âm.
%features
%log2

#10
:Xác định TP, FN và FP
- Coi A là lớp dương.
- Ô giao hàng A và cột A cho TP = 30.
- Từ phần còn lại của hàng suy ra FN = 5 + 5 = 10, từ cột suy ra FP = 10 + 10 = 20.
:Tính recall từ hàng thật
- Recall dùng số mẫu thực tế thuộc A làm mẫu số.
=R=\dfrac{TP}{TP+FN}=\dfrac{30}{40}=75\%
:Tính precision từ cột dự đoán
- Precision dùng số mẫu được dự đoán là A.
=P=\dfrac{TP}{TP+FP}=\dfrac{30}{50}=60\%

#11
:Khôi phục hai ô còn thiếu
- Tách mẫu theo nhãn thật.
- Có 100 mẫu dương nên FN = 100 − 80 = 20.
- Có 400 mẫu âm nên TN = 400 − 40 = 360.
@Số đếm từ dữ liệu kiểm thử
|Thật|Dự đoán dương|Dự đoán âm|Tổng
|Dương|80|20|100
|Âm|40|360|400
|Tổng|120|380|500
:Tính hoành độ ROC
- Trục hoành ROC là ~FPR=\dfrac{FP}{FP+TN}~.
- Thay số được 40/(40 + 360) = 0,1.
:Tính tung độ và ghi tọa độ
- Trục tung là ~TPR=\dfrac{TP}{TP+FN}~.
- Thay số được 80/(80 + 20) = 0,8.
- Điểm ROC theo thứ tự hai trục là (0,1; 0,8).
%rocPoint

#12
:Gộp phương sai năm lần chia
- Trong kiểm định 5×2 CV, lấy hiệu lỗi đầu tiên 0,04 làm tử số.
- Lấy tổng năm phương sai chia 5 được 0,002/5 = 0,0004.
:Tính t từ hiệu đầu tiên
=t=\frac{p_1^{(1)}}{\sqrt{\sum_i s_i^2/5}}
- Lấy căn để có mẫu số ~\sqrt{0{,}0004}=0{,}02~.
- Suy ra t = 0,04/0,02 = 2.
:Đối chiếu ngưỡng hai phía
- Kiểm định hai phía so sánh trị tuyệt đối.
- ~\lvert t\rvert=2<2{,}571~ nên chưa đủ bằng chứng bác bỏ H₀ ở mức 0,05.

#13
:Lập dãy chênh lệch
- Lấy trị tuyệt đối của hiệu từng cặp tọa độ.
- Dãy độ lệch là (2, 2, 0, 2).
@Chênh lệch từng chiều
|Chiều|x|y|Độ lệch|Bình phương
|1|1|3|2|4
|2|3|1|2|4
|3|2|2|0|0
|4|2|4|2|4
:Đếm vị trí khác nhau
- Hamming đếm các vị trí khác nhau.
- Vị trí 1, 2 và 4 có độ lệch khác 0 nên kết quả là 3.
:Tính Manhattan
- Manhattan cộng độ lệch, được 2 + 2 + 0 + 2 = 6.
:Tính Euclidean
- Euclidean lấy căn tổng bình phương.
=d_2=\sqrt{2^2+2^2+0^2+2^2}=\sqrt{12}
%four

#14
:Tìm mẫu số cho mỗi hạng
- Dùng ~z=(r-1)/(K-1)~.
- Với hai cột có 3 và 5 mức, mẫu số lần lượt là 2 và 4.
:Chuẩn hóa từng quan sát
- Đổi x thành ((1 − 1)/2; (5 − 1)/4) = (0; 1).
- Đổi y thành ((3 − 1)/2; (3 − 1)/4) = (1; 0,5).
:Tính Manhattan
- Hai độ lệch tuyệt đối là 1 và 0,5.
- Manhattan = 1 + 0,5 = 1,5.
:Tính Euclidean
- Euclidean = ~\sqrt{1^2+0{,}5^2}=\sqrt{1{,}25}~.
- Giá trị Manhattan bằng 4 chỉ xuất hiện nếu bỏ qua bước chuẩn hóa.
%rank

#15
:Xác định hai nguồn điểm
- So sánh khoảng cách từ điểm thật và điểm giả đến điểm thật gần nhất.
- Loại chính điểm đang xét khi tìm láng giềng của điểm thật.
:Kiểm tra điều kiện tính khoảng cách
- Sinh điểm giả đều trên miền dữ liệu rồi tìm láng giềng của cả hai nhóm trong tập thật.
- Quy trình này có thể tiến hành trước khi phân cụm nên không cần dựng centroid.

#16
:Xác định trọng số từng cụm
- Cụm mới có 4 + 6 = 10 điểm.
- Mỗi điểm được ghép cặp với cùng số điểm ở C₃ nên hai nhóm đóng góp theo tỷ lệ 4/10 và 6/10.
:Cộng các đóng góp
- Tính tổng có trọng số trước khi chia.
- Nhóm C₁ đóng góp 4 × 3 = 12, nhóm C₂ đóng góp 6 × 8 = 48.
:Tính liên kết trung bình
=D=\frac{n_1D_1+n_2D_2}{n_1+n_2}
- Average linkage mới bằng (12 + 48)/10 = 6.
- Lấy (3 + 8)/2 = 5,5 sẽ coi hai cụm có cùng kích thước.

#17
:Kiểm tra ngưỡng support
=s(A\to B)=\frac{n(AB)}{N}
- Support của cả hai chiều bằng tỷ lệ giao dịch chứa đồng thời A và B.
- Tính 300/1.000 = 30%, đạt minsup 25%.
@Đếm giỏ theo A và B
|Nhóm|Có B|Không B|Tổng
|Có A|300|100|400
|Không A|300|300|600
|Tổng|600|400|1.000
:Tính confidence A → B
=c(A\to B)=\frac{n(AB)}{n(A)}
- Chiều A → B có tiền đề A, nên confidence = 300/400 = 75%, đạt minconf 70%.
:Kiểm tra chiều B → A
- Chiều B → A có tiền đề B, nên confidence = 300/600 = 50%, dưới 70%.
- Hai chiều cùng đạt support nhưng chỉ chiều A → B đạt confidence.

#18
:Sắp theo số đếm
- Xếp các mục theo support giảm dần được B(35), E(30), D(25), A(20), C(15).
:Tìm cặp sai thứ tự
- Đối chiếu dãy D, B, A với các số 25, 35, 20.
- Có bước tăng từ 25 lên 35 nên phải loại dãy này.
:Đối chiếu các dãy còn lại
- Các dãy còn lại cho 30 > 20 > 15, 35 > 30 > 25 và 25 > 20 > 15.
- Cả ba đều giảm dần.
- Câu mẫu được làm rõ vì PDF thiếu phần đầu của các lựa chọn.

#19
:Xác định kích thước đầu vào
- Người dùng đã đánh giá n mục nên ~u^\top~ có kích thước ~1\times n~.
- Cần kết quả là một hàng gồm d tọa độ.
:Chọn cơ sở chiếu
- Các cột của V là các trục kỳ dị phải trong không gian n mục.
- Lấy tích vô hướng của hàng người dùng với từng cột đó.
:Kiểm tra phép nhân
- Ghép d tích lại thành ~z^\top=u^\top V~.
- Kiểm tra kích thước ~ (1\times n)(n\times d)=1\times d~.

#20
:Xác định ý nghĩa của đuôi dài
- Đuôi dài mô tả tần suất tương tác.
- Mục ít lượt đánh giá vẫn có thể rất phù hợp với một nhóm nhỏ.
:Phân biệt mức độ phổ biến và mức độ yêu thích
- Một sản phẩm chỉ nhận hai đánh giá 5 sao vẫn ít được đánh giá.
- Tần suất thấp không suy ra điểm thấp, cũng không đủ để kết luận loại sản phẩm sẽ tăng lợi nhuận.

#21
:Xác định mục đích của tiêu chí doanh thu
- Tiêu chí nghiệp vụ được xác định khi làm rõ mục tiêu kinh doanh, trước khi chọn mô hình.
:Chọn thời điểm đặt mục tiêu
- Nhóm phải biết mức tăng doanh thu mong muốn trước khi chọn dữ liệu, huấn luyện hay đưa mô hình vào vận hành.
- Vì vậy chọn pha đầu tiên.

#22
:Xét kiểu biến cần dự đoán
- Biến đích liên tục dẫn đến hồi quy.
- Chỉ khi chia tiền thành các nhóm nhãn mới trở thành phân lớp.
:Loại các nhiệm vụ khác
- Bài yêu cầu một số tiền cụ thể cho từng khách.
- Phân cụm tìm nhóm, luật kết hợp tìm đồng xuất hiện và phân lớp trả về nhãn rời rạc.

#23
:Tìm công việc sau khi mô hình đã sẵn sàng
- Triển khai cần cách đưa kết quả vào sử dụng, theo dõi và bảo trì sau bàn giao.
:Phân biệt với chuẩn bị và mô hình hóa
- PCA biến đổi biểu diễn dữ liệu trước khi học.
- Ước lượng tham số là công việc huấn luyện.
- Cả hai đều khác việc tổ chức vận hành sau bàn giao.

#24
:Tìm biến đích đã biết trong tập học
- Email có nhãn là phân lớp, giá đã biết là đích hồi quy.
- Hai bài còn lại khám phá cấu trúc.
:Đối chiếu bài toán không giám sát
- Tìm tập hàng thường mua cùng chỉ cần các giỏ giao dịch.
- Gom nhóm khách theo hành vi cũng chưa cho nhãn nhóm thật.
- Hai trường hợp này không học từ đích đã biết.

#25
:Sắp dãy tăng dần
- Sắp tăng dần được 3, 5, 7, 7, 10, 90.
:Tìm hai vị trí giữa
- Có n = 6 giá trị.
- Hai vị trí giữa là n/2 = 3 và n/2 + 1 = 4.
:Lấy trung bình hai số
=\mathrm{median}=\frac{x_{(n/2)}+x_{(n/2+1)}}2
- Cả hai giá trị đều là 7 nên trung vị = (7 + 7)/2 = 7.

#26
:Chọn trung bình có trọng số
- Trung bình có trọng số là ~\bar x_w=\dfrac{\sum w_ix_i}{\sum w_i}~.
:Tính tử và mẫu
- Tổng điểm có trọng số bằng 2 × 8 + 1 × 5 = 21.
- Tổng trọng số bằng 2 + 1 = 3.
:Chia và kiểm tra
- Chia 21 cho 3 được 7.
- Điểm 8 có trọng số lớn hơn nên kết quả gần 8 hơn 5.

#27
:Tìm tỷ lệ cột
- Dưới giả thuyết độc lập, tỷ lệ thuộc cột thứ hai là 50/200 = 0,25.
:Áp dụng giả thuyết độc lập
- Hàng thứ nhất có 80 quan sát.
- Áp dụng cùng tỷ lệ 0,25 cho hàng này.
:Tính kỳ vọng ô
- Tần số kỳ vọng của ô (1, 2) là ~E_{12}=\dfrac{80\cdot50}{200}=20~.

#28
:Tính trung bình
- Tính trung bình ~\bar x=(2+4+6)/3=4~.
:Cộng bình phương độ lệch
- Lấy từng giá trị trừ 4 rồi bình phương.
- Tổng là (−2)² + 0² + 2² = 8.
:Chia cho số bậc tự do
- Đề yêu cầu phương sai mẫu hiệu chỉnh nên chia cho n − 1 = 2.
- Kết quả ~s^2=8/2=4~.
- Lấy căn mới cho độ lệch chuẩn 2.

#29
:Tính IQR
- Khoảng tứ phân vị là IQR = Q₃ − Q₁ = 18 − 10 = 8.
:Xác định hai hàng rào
=L=Q_1-1{,}5\,IQR,\qquad U=Q_3+1{,}5\,IQR
- Tính 1,5 × IQR = 12.
- Hàng rào dưới là 10 − 12 = −2, hàng rào trên là 18 + 12 = 30.
:Phân loại điểm sát biên
- Chỉ điểm nhỏ hơn −2 hoặc lớn hơn 30 mới bị gắn cờ.
- Điểm 31 vượt rào, còn 30 nằm đúng trên rào.

#30
:Xét gốc 0 của đại lượng
- Khối lượng và thời lượng có gốc 0 tuyệt đối nên so sánh tỷ số có nghĩa.
:Kiểm tra trường hợp gốc quy ước
- 0°C không biểu thị mất hoàn toàn nhiệt năng.
- Mốc năm dương lịch cũng được quy ước.
- Có thể lấy hiệu hai năm để được thời lượng, nhưng không lấy tỷ số hai mốc năm làm tỷ số thời lượng.

#31
:Định tâm hai biến
- Từ ~Y=7-2X~ suy ra ~Y-\bar Y=-2(X-\bar X)~.
- Do đó hiệp phương sai bằng −2 lần phương sai X và mang dấu âm.
:Chuẩn hóa hiệp phương sai
- Độ lệch chuẩn của Y bằng 2 lần độ lệch chuẩn của X.
- Pearson là ~r=\dfrac{-2s_X^2}{s_X(2s_X)}=-1~.
:Xét thứ hạng và sự phụ thuộc
- Hàm giảm nghiêm ngặt nên thứ tự hạng đảo ngược hoàn toàn.
- Spearman cũng bằng −1.
- Với phương sai X dương, hai biến không độc lập.
%inverse

#32
:Xác định kích thước bảng
- Bảng có r = 3 hàng và c = 4 cột.
- Giữ cố định các tổng biên khi kiểm định độc lập.
:Tính số bậc tự do
- Bậc tự do là ~df=(r-1)(c-1)~.
- Thay vào được (3 − 1)(4 − 1) = 6.
:Diễn giải kiểm định
- H₀ giả định độc lập.
- Thống kê χ² cộng các bình phương sai lệch chia cho kỳ vọng, nên giá trị lớn là bằng chứng chống H₀.

#33
:Xét cấu trúc cần bảo toàn
- Thứ tự có ý nghĩa với chuỗi.
- Đồ thị giữ quan hệ, còn quỹ đạo là dữ liệu không gian – thời gian.
:Thử đảo chuỗi
- Chuỗi AB khi đảo thành BA đã khác chuỗi ban đầu.
- Chỉ cần phản ví dụ này để loại khẳng định đảo thứ tự luôn giữ nguyên dữ liệu.

#34
:So sánh ba độ đo trung tâm
- Có thể có nhiều giá trị cùng tần số lớn nhất.
- Mean dùng độ lớn mọi quan sát, median dựa trên vị trí giữa.
:Kiểm tra tính duy nhất của mode
- Trong dãy 1, 1, 3, 3, cả 1 và 3 đều đạt tần số lớn nhất là 2.
- Dãy có hai mode nên phát biểu luôn duy nhất sai.

#35
:Đổi về tỷ lệ trong miền gốc
- Đưa x về tỷ lệ trong miền gốc.
=u=\dfrac{x-\min}{\max-\min}=\dfrac{35-20}{80-20}=0{,}25
:Co giãn theo miền mới
- Miền đích có độ rộng 1 − (−1) = 2.
- Khoảng cách từ cận dưới mới là 0,25 × 2 = 0,5.
:Cộng cận dưới
- Cộng cận dưới −1 để được x′ = −1 + 0,5 = −0,5.

#36
:Viết điều kiện cực trị
- Cần tìm số nguyên j nhỏ nhất thỏa ~980/10^j<1~, tức ~10^j>980~.
:Kiểm tra hai chữ số
- Thử j = 2 được 980/100 = 9,8, vẫn lớn hơn 1.
:Tìm số mũ nhỏ nhất
- Thử j = 3 được 980/1.000 = 0,98.
- Đây là lần đầu thỏa điều kiện nên chọn 3.

#37
:Xác định hai biên
- Hai biên của bin là 3 và 9.
- Mỗi điểm được thay bằng biên gần nó hơn.
:So sánh độ gần
=d_L=\lvert x-L\rvert,\qquad d_U=\lvert x-U\rvert
- Số 4 cách hai biên lần lượt 1 và 5 nên chọn 3.
- Số 8 cách hai biên lần lượt 5 và 1 nên chọn 9.
:Ghép dãy sau làm trơn
- Giữ nguyên hai biên rồi ghép lại theo thứ tự ban đầu, được (3, 3, 9, 9).

#38
:Tính tổng phương sai
- Tổng phương sai bằng tổng trị riêng 6 + 3 + 1 = 10.
:Chọn hai trục chính
- Hai thành phần đầu ứng với hai trị riêng lớn nhất, giữ 6 + 3 = 9 đơn vị phương sai.
:Tính tỷ lệ giữ lại
=\mathrm{EVR}_k=\frac{\sum_{i=1}^k\lambda_i}{\sum_i\lambda_i}
- Tỷ lệ giải thích là 9/10 × 100% = 90%.

#39
:Xác định đại lượng được chia đều
- Equi-log đều trên trục log.
- Số điểm và độ rộng là hai tiêu chí khác nhau.
:Đối chiếu ba quy tắc
- Equi-width giữ độ rộng, equi-depth giữ gần bằng nhau về số mẫu.
- Trên thang log, các mốc 1, 10, 100 có chung tỷ số 10 nhưng hiệu là 9 và 90.

#40
:Nhận diện mục tiêu tích hợp
- Cần đồng nhất thực thể và quy ước giá trị trước khi gộp các bảng.
:Tách thao tác trên một nguồn và chọn mô hình
- Chuẩn hóa nhiệt độ về z-score là biến đổi một cột.
- Chọn k là chọn tham số thuật toán.
- Khi ghép nguồn cần xác định đúng đối tượng và thống nhất cách ghi dữ liệu.

#41
:Xét một lần rút
- Trong mỗi lần rút có hoàn lại, xác suất không rút trúng một phần tử cố định là ~1-1/n~.
:Gộp n lần có hoàn lại
- Sau n lần rút độc lập, xác suất phần tử ấy vẫn vắng mặt là ~(1-1/n)^n~.
:Diễn giải khả năng bỏ sót
- Với n > 1, xác suất trên dương.
- Một mẫu bootstrap có thể bỏ sót phần tử và chứa nhiều bản sao của phần tử khác.

#42
:Xác định số chiều biểu diễn
- PCA giảm số trục và chọn thuộc tính giảm số cột.
- Lấy mẫu hàng giảm số đối tượng.
:Theo dõi kích thước ma trận
- Từ bảng 100 hàng, 20 cột, lấy 10% số hàng còn 10 × 20.
- Mỗi đối tượng vẫn có 20 chiều.
- Chỉ các cách làm giảm số cột biểu diễn đáp ứng yêu cầu.

#43
:Xét nguyên nhân và kiểu giá trị thiếu
- Cần phân biệt thiếu với giá trị thực bằng 0.
- Chỉ ước lượng tham số điền từ phần huấn luyện.
:Kiểm tra giả định điền 0
- Một khách chưa khai thu nhập có thể có thu nhập dương.
- Điền 0 cho mọi trường hợp sẽ tự tạo số đo và có thể làm giảm trung bình của cột.

#44
:Kiểm tra cơ chế chọn người
- Thuận tiện, hạn ngạch phi ngẫu nhiên và giới thiệu dây chuyền không bảo đảm xác suất chọn đã biết.
:Phân biệt với lấy mẫu ngẫu nhiên đơn
- Với mẫu ngẫu nhiên đơn không hoàn lại cỡ n từ N người, mỗi người có xác suất được chọn n/N.
- Đây là phương pháp xác suất nên loại khỏi nhóm đang hỏi.

#45
:Tính xác suất từng lớp
- Ba lớp đồng xác suất nên mỗi lớp có ~p_i=1/3~.
:Thay vào entropy
- Entropy theo bit là ~H=-\sum_i p_i\log_2 p_i~.
- Ba số hạng bằng nhau nên ~H=-3\cdot\dfrac13\log_2\dfrac13~.
:Rút gọn logarit
- Rút gọn được ~H=\log_2 3\approx1{,}585~ bit.

#46
:Tính trọng số nhánh
^entropy|Hai nhánh có trọng số 30% và 70%. H là entropy tính theo bit.
- Tổng hai nút là 100 mẫu.
- Trọng số mỗi nút bằng số mẫu của nó chia tổng, được 0,3 và 0,7.
:Tính entropy sau tách
- Entropy sau tách là 0,3 × 0 + 0,7 × 0,8 = 0,56 bit.
:Tính information gain
=G=H(D)-\sum_j w_jH(D_j)
- Information gain bằng entropy cha trừ entropy sau tách.
- Kết quả 1 − 0,56 = 0,44 bit.

#47
:Chọn công thức Laplace
- Với Laplace cộng 1, dùng ~P(a\mid C)=\dfrac{n_{a,C}+1}{n_C+K}~ với K là số mức.
:Tăng số đếm từng mức
- Giá trị a chưa xuất hiện nên tử số là 0 + 1 = 1.
- Cộng 1 cho cả bốn mức nên mẫu số là 10 + 4 = 14.
:Tính xác suất đã làm trơn
- Xác suất sau làm trơn là 1/14 ≈ 0,0714.

#48
:Chọn đúng k láng giềng
- Danh sách đã tăng dần theo khoảng cách.
- Với k = 3 chỉ lấy ba nhãn đầu B, A, A.
:Đếm phiếu theo lớp
- Mỗi láng giềng có một phiếu.
- A nhận 2 phiếu, B nhận 1 phiếu.
:Chọn lớp đa số
- Vì 2 > 1 nên dự đoán lớp A.
- Hai nhãn B cuối nằm ngoài nhóm bỏ phiếu.

#49
:Lập công thức F₁
- F₁ là trung bình điều hòa của precision P và recall R.
- Dùng ~F_1=\dfrac{2PR}{P+R}~.
:Tính tử và mẫu
- Tử số bằng 2 × 0,8 × 0,5 = 0,8.
- Mẫu số bằng 0,8 + 0,5 = 1,3.
:Đối chiếu trung bình cộng
- Chia 0,8 cho 1,3 được 8/13 ≈ 0,6154.
- Giá trị 0,65 là trung bình cộng.

#50
:Chọn hàm sigmoid
- Chuyển điểm tuyến tính thành xác suất theo sigmoid ~p=1/(1+e^{-z})~.
:Tính mẫu số
- Thay z = 0 được ~e^{-0}=1~ nên mẫu số bằng 1 + 1 = 2.
:Tính xác suất lớp dương
- Xác suất dương là 1/2 = 0,5.

#51
:Chọn mẫu số của luật
- Độ chính xác của luật bằng số mẫu được luật dự đoán đúng chia số mẫu thỏa tiền đề.
:Tính tỷ lệ dự đoán đúng
=\mathrm{accuracy}=\frac{n_{\text{đúng}}}{n_{\text{phủ}}}=\frac{20}{25}
- Có 25 mẫu được phủ, trong đó 20 mẫu đúng.
- Tính 20/25 = 0,8.
:Phân biệt với độ phủ
- Đổi sang phần trăm được 80%.
- Phép chia 25/100 chỉ cho độ phủ 25%.

#52
:Lấy hàm mũ từng logit
- Lấy mũ từng logit được ~e^0=1~, ~e^0=1~ và ~e^{\ln 2}=2~.
:Tính hằng số chuẩn hóa
- Cộng ba trọng số để chuẩn hóa, được 1 + 1 + 2 = 4.
:Tính xác suất lớp thứ ba
=p_3=\frac{e^{z_3}}{\sum_j e^{z_j}}
- Chia trọng số thứ ba cho tổng.
- Xác suất lớp thứ ba bằng 2/4 = 1/2.

#53
:Xét loại dữ liệu và cách tính điểm
- Log tăng đơn điệu và tránh tích quá nhỏ.
- Thuộc tính số có thể dùng mật độ Gaussian.
:Kiểm tra vai trò prior
- Hai lớp có cùng likelihood nhưng prior 0,8 và 0,2 sẽ có điểm chênh nhau bốn lần.
- Bỏ prior sẽ tạo hòa sai.
- Mật độ Gaussian cho thấy thuộc tính liên tục cũng dùng được.

#54
:Đọc cấu trúc từ gốc đến lá
- Nút trong kiểm tra điều kiện.
- Ghép các điều kiện dọc đường đi thành tiền đề và dùng nhãn lá làm kết luận.
:Xét tác động của độ sâu
- Nút trong dùng để rẽ nhánh theo giá trị thuộc tính.
- Cây quá sâu có thể ghi nhớ cả nhiễu của tập học, vì vậy tăng độ sâu chưa bảo đảm dự đoán tốt hơn trên dữ liệu mới.

#55
:Chọn hai ô bất đồng
- Dùng hai ô bất đồng b = 18 và c = 6.
- Tổng là 24 và trị tuyệt đối của hiệu là 12.
:Hiệu chỉnh liên tục
- Hiệu chỉnh liên tục bằng cách trừ 1 trước khi bình phương.
=\chi^2=\dfrac{(12-1)^2}{24}=\dfrac{121}{24}\approx5{,}04
:Đối chiếu ngưỡng kiểm định
- So sánh 5,04 > 3,84 nên bác bỏ H₀.
- Nếu bỏ hiệu chỉnh mới thu được 12²/24 = 6.

#56
:Xác định vai trò từng fold
- Các fold rời nhau lần lượt giữ vai trò kiểm thử.
- Stratified giúp duy trì gần đúng tỷ lệ nhãn.
:Đếm số lần một mẫu được giữ lại
- Trong k lượt, mỗi mẫu nằm trong fold kiểm thử đúng một lượt và được dùng học ở k − 1 lượt.
- Nếu số mẫu một lớp không chia hết cho k, tỷ lệ lớp khó bằng nhau tuyệt đối.

#57
:Xác định dự đoán âm
- Số mẫu âm là 1.000 − 10 = 990.
- Dự đoán âm cho mọi mẫu nên TN = 990 và FN = 10.
:Tính recall lớp dương
- Không có dự đoán dương nên TP = FP = 0.
- Recall dương bằng 0/(0 + 10) = 0.
:Đánh giá accuracy
=\mathrm{accuracy}=\frac{TP+TN}{N}
- Accuracy = (TP + TN)/N = 990/1.000 = 99%.
- Mô hình vẫn bỏ sót cả 10 mẫu dương.

#58
:Xác định mẫu số của gain ratio
- Split information đo entropy của tỷ lệ kích thước nhánh.
- Nó phạt các phép tách phân mảnh mạnh.
:So sánh với gain và Gini
- Gain ratio lấy gain chia SplitInfo khi SplitInfo dương.
- Nếu gain = 0,3 và SplitInfo = 0,5 thì tỷ số bằng 0,6.
- Gini lại dùng bình phương tỷ lệ nhãn.

#59
:Khôi phục ô còn thiếu
- Bốn ô phải cộng lại bằng 200.
- Suy ra FN = 200 − 60 − 100 − 20 = 20.
@Số đếm của bộ phân lớp
|Nhãn thật|Dự đoán dương|Dự đoán âm
|Dương|60|20
|Âm|20|100
:Tính accuracy
- Accuracy = (60 + 100)/200 = 80%.
:Tính precision và recall
=P=\frac{TP}{TP+FP},\quad R=\frac{TP}{TP+FN}
- Precision = TP/(TP + FP) = 60/80 = 75%.
- Recall = TP/(TP + FN) = 60/80 = 75%.
- Hai tỷ lệ bằng nhau vì FP = FN.

#60
:Xét quan hệ giữa log-odds và điểm tuyến tính
- log(p/(1 − p)) = θᵀx.
- Có thể đổi ngưỡng theo chi phí sai lầm.
:Kiểm tra miền giá trị và ngưỡng
- Sigmoid 1/(1 + exp(−z)) có giá trị nằm giữa 0 và 1 khi z hữu hạn.
- Có thể hạ ngưỡng nếu chi phí bỏ sót cao, nên 0,5 chỉ là một lựa chọn.

#61
:Biến đổi công thức Gini
- Hai lớp có xác suất p và 1 − p.
- Khai triển ~G=1-p^2-(1-p)^2=2p(1-p)~.
:Xét nút thuần
- Nút thuần có p bằng 0 hoặc 1 nên G = 0.
:Xác định cực đại
- Viết lại ~G=0{,}5-2(p-0{,}5)^2~.
- Số bị trừ nhỏ nhất bằng 0 tại p = 0,5.
- Gini cực đại bằng 0,5.

#62
:Xác định hai trục và ý nghĩa AUC
- ROC vẽ TPR theo FPR.
- Xếp tất cả mẫu dương cao hơn mẫu âm cho AUC 1.
:Phân biệt ROC với đường PR
- Trên ROC, tung độ là TP/(TP + FN).
- Precision lại bằng TP/(TP + FP) và được dùng làm tung độ trên đường precision–recall.
%perfect

#63
:Xét quy tắc chọn láng giềng
- k-NN lưu mẫu, tính khoảng cách và bỏ phiếu.
- Cột có biên độ lớn dễ chi phối khoảng cách.
:Kiểm tra yêu cầu về phân phối
- Ta có thể tính khoảng cách Euclidean tới các mẫu, sắp tăng và đếm phiếu của k mẫu đầu mà không cần ước lượng mật độ Gaussian.

#64
:Tính xác suất ngoài túi
- Một phần tử cụ thể bị bỏ qua trong mỗi lần rút với xác suất 1 − 1/n.
- Rút n lần có hoàn lại nên xác suất vắng mặt là ~(1-1/n)^n~.
:Lấy giới hạn khi n lớn
- Khi n lớn, giá trị này tiến tới ~e^{-1}\approx0{,}3679~, tức khoảng 36,8%.
:Tính tỷ lệ được phủ
- Lấy phần bù được 1 − 0,3679 ≈ 63,2% phần tử gốc được phủ theo kỳ vọng.
- Do có hoàn lại, bản ghi có thể lặp.

#65
:Tính trung bình theo lớp
=R_{\rm macro}=\frac{1}{K}\sum_{c=1}^K R_c
- Với macro recall, tính recall từng lớp rồi lấy trung bình đều.
- Lớp nhỏ và lớp lớn có cùng trọng số.
:Gộp số đếm
=P_{\rm micro}=\frac{\sum_c TP_c}{\sum_c (TP_c+FP_c)}
- Với micro precision, cộng TP của mọi lớp để được số dự đoán đúng.
- Cộng TP + FP trên mọi lớp để được số dự đoán.
:Liên hệ với accuracy
- Mỗi mẫu nhận một nhãn nên tổng số dự đoán bằng N.
- Micro precision bằng số đúng chia N, tức accuracy.
- Macro recall có thể khác vì không dùng trọng số theo số mẫu.

#66
:Xác định cách học một dãy luật
- Bắt đầu từ luật rộng, thêm điều kiện, giữ luật tốt và học tiếp trên các mẫu dương còn lại.
:Kiểm tra phạm vi mỗi luật
- Nếu luật đầu phủ 6 trong 10 mẫu dương thì có thể học luật tiếp theo cho 4 mẫu dương còn lại.
- Đòi mỗi luật phủ toàn bộ dữ liệu sẽ làm mất ý nghĩa của việc học tuần tự.

#67
:Tìm giao và hợp
- Lấy giao hai tập được {b, c}, có 2 phần tử.
- Lấy hợp được {a, b, c, d}, có 4 phần tử.
:Tính độ tương tự
- Độ tương tự Jaccard bằng số phần tử giao chia số phần tử hợp, tức 2/4 = 1/2.
:Đổi sang khoảng cách
- Đề hỏi khoảng cách, cần lấy ~d_J=1-J=1-1/2=1/2~.

#68
:Đối chiếu ký tự
- So sánh từng vị trí trong “cat” và “cut”.
- Ký tự đầu c và cuối t đã khớp.
:Dựng phép sửa
- Thay a bằng u ở vị trí thứ hai, tốn 1 đơn vị.
- Ta đã thu được “cut”.
:Chứng minh tối ưu
- Hai chuỗi khác nhau nên phải có ít nhất một thao tác.
- Một lần thay đã đủ, do đó khoảng cách tối thiểu là 1.

#69
:Tính tích và độ dài
- Tính tích vô hướng 1 × 2 + 2 × 4 = 10.
- Tích độ dài là ~\sqrt5\sqrt{20}=10~.
:Tính cosine
- Cosine similarity = 10/10 = 1.
- Cosine distance = 1 − 1 = 0.
:Đối chiếu khoảng cách
- Hai độ lệch tuyệt đối là 1 và 2.
- Euclidean bằng ~\sqrt{1^2+2^2}=\sqrt5~, Manhattan bằng 1 + 2 = 3.
%parallel

#70
:Xét thứ tự hai phân phối
- KL là kỳ vọng log tỷ số xác suất dưới phân phối thứ nhất.
- Đổi thứ tự có thể cho kết quả khác và không có cận trên cố định.
:Dựng phản ví dụ cho cận trên
- Với P = (0,5; 0,5), Q = (0,99; 0,01), KL theo bit bằng 0,5 log₂(0,5/0,99) + 0,5 log₂(0,5/0,01) ≈ 2,33.
- Đảo chiều cho khoảng 0,92 bit.
- Cả hai phân phối đều dương.

#71
:Xác định đại diện cụm
- K-means cập nhật centroid bằng trung bình các điểm vừa được gán vào cụm.
:Cộng tọa độ
- Cụm có 3 điểm và tổng tọa độ là 1 + 4 + 10 = 15.
:Tính tâm mới
=\mu_C=\frac{1}{\lvert C\rvert}\sum_{x\in C} x
- Tâm mới bằng 15/3 = 5.
- Giá trị 4 là trung vị.
%qmean

#72
:Tính khoảng cách từ 1
- Liệt kê các cặp gồm một điểm ở mỗi cụm.
- Từ 1 tới 6 và 10 có khoảng cách 5 và 9.
:Tính khoảng cách từ 4
- Từ 4 tới 6 và 10 có khoảng cách 2 và 6.
@Khoảng cách chéo
|Điểm|6|10
|1|5|9
|4|2|6
:Lấy khoảng cách nhỏ nhất
- Single linkage lấy nhỏ nhất trong cả bốn khoảng cách.
=\min(5,9,2,6)=2
%single

#73
:Chọn công thức silhouette
- Dùng công thức ~s(i)=\dfrac{b(i)-a(i)}{\max(a(i),b(i))}~.
:Tính tử số và mẫu số
- Hiệu khoảng cách là 5 − 2 = 3.
- Mẫu số là max(2, 5) = 5.
:Xét dấu chỉ số
- Tính 3/5 = 0,6.
- Dấu dương phù hợp vì điểm gần cụm của mình hơn.

#74
:Xác định quy ước Hopkins
- Ký hiệu A là tổng khoảng cách của điểm thật, B của điểm giả.
- Theo quy ước trong đề, ~H=B/(A+B)~.
:Cộng hai nhóm khoảng cách
- Có A = 12 và B = 48 nên mẫu số bằng 12 + 48 = 60.
:Tính tỷ số
- Hopkins = 48/60 = 0,8.
- Đổi nhầm tử số thành 12 sẽ cho 0,2.

#75
:Chi phí một lần so sánh
- Tính khoảng cách giữa một điểm và một tâm cần xét d tọa độ, tốn O(d).
:Chi phí mỗi vòng lặp
- Mỗi vòng so n điểm với k tâm, tốn O(nkd).
- Cập nhật tâm bằng cách cộng tọa độ tốn O(nd).
:Tổng chi phí qua t vòng
=O(t(nkd+nd))=O(tnkd)
- Chi phí gán cụm chi phối mỗi vòng.
- Nhân với t vòng lặp được O(tnkd).

#76
:Tính khoảng cách từ 2
- Trên trục số, khoảng cách giữa hai điểm là trị tuyệt đối của hiệu.
- Từ 2 tới 9 và 12 được 7 và 10.
:Tính khoảng cách từ 6
- Từ 6 tới 9 và 12 được 3 và 6.
@Khoảng cách chéo
|Điểm|9|12
|2|7|10
|6|3|6
:Chọn khoảng cách lớn nhất
- Complete linkage chọn cặp chéo xa nhất.
=\max(7,10,3,6)=10
%complete

#77
:Đếm cả điểm đang xét
- Lân cận của p đã tính cả p nên giữ số đếm là 3.
:Kiểm tra điều kiện lõi
=\lvert N_\varepsilon(p)\rvert\ge\mathrm{MinPts}
- So với MinPts = 4, ta có 3 < 4.
- Vì vậy p không đủ điều kiện làm lõi.
:Phân biệt biên và nhiễu
- Một điểm chưa đủ mật độ nhưng nằm trong lân cận của lõi là điểm biên.
- Chỉ khi cũng không được lõi nào bao phủ thì p mới là nhiễu.

#78
:Tính tâm
- Tâm cụm là trung bình (1 + 3 + 5)/3 = 3.
:Bình phương độ lệch
- Lấy mỗi điểm trừ tâm, được −2, 0 và 2.
- Bình phương cho 4, 0 và 4.
:Cộng SSQ
=SSQ=\sum_{x\in C}(x-\mu_C)^2
- SSQ là tổng các bình phương nên bằng 4 + 0 + 4 = 8.
- Không chia tiếp cho số điểm.
%mean

#79
:Xác định hàm mục tiêu của PAM
- PAM thử đổi điểm đại diện để giảm tổng độ bất tương đồng tới medoid gần nhất.
:Kiểm tra đại diện và số cụm
- Medoid được chọn trong tập dữ liệu.
- Trung bình của hai điểm 1 và 4 là 2,5, không thuộc tập nên không thể làm medoid.
- Số k được chọn theo bài toán.

#80
:Xác định ý nghĩa xác suất của trách nhiệm
- Trách nhiệm là xác suất hậu nghiệm cho từng thành phần.
- Các trọng số trộn cộng lại bằng 1.
:Phân biệt bước E và phép gán cứng
- Một điểm có thể thuộc hai thành phần với trách nhiệm 0,7 và 0,3.
- Bước E giữ cả hai trọng số.
- Các trọng số trộn trên toàn mô hình phải tạo thành phân phối xác suất.

#81
:Kiểm tra mục tiêu qua mỗi vòng
- Vòng gán và cập nhật giảm hoặc giữ nguyên SSQ nhưng có thể dừng tại nghiệm cục bộ.
:Phân biệt hội tụ và tối ưu toàn cục
- Điểm được gán theo khoảng cách tới tâm, không cần nhãn thật.
- Hai khởi tạo có thể dừng ở hai phân hoạch khác nhau dù mỗi lần cập nhật đều không tăng SSQ.

#82
:Xác định hướng xây cây phân cấp
- Agglomerative đi từ dưới lên.
- Divisive mới chia từ trên xuống.
:Kiểm tra trạng thái khởi đầu
- Với n điểm, cách tích tụ bắt đầu từ n cụm đơn.
- Mỗi lần ghép hai cụm theo độ gần làm số cụm giảm một.
- Không cần nhãn lớp để thực hiện.

#83
:Xác định thế nào là cụm tốt
- Mục tiêu là các điểm gần nhau trong cụm và xa cụm khác.
- Hai chỉ số thể hiện hai hướng đánh giá ngược nhau.
:Đối chiếu dấu của silhouette
- Nếu khoảng cách nội cụm a nhỏ hơn khoảng cách trung bình tới cụm ngoài gần nhất b thì (b − a)/max(a, b) dương.
- Giá trị gần −1 báo hiệu gán cụm kém.

#84
:Đặt tỷ lệ mỗi ô
- Công thức entropy theo ô là ~H=-\sum_i p_i\log_2p_i~.
- Cả bốn ô có cùng xác suất 1/4.
:Tính entropy theo bit
- Mỗi ô đóng góp ~-\dfrac14\log_2\dfrac14=\dfrac12~ bit.
- Tổng H = 4 × 0,5 = 2 bit.
:Chuẩn hóa entropy
- Entropy cực đại bằng log₂ 4 = 2.
- Chuẩn hóa được 2/2 = 1, ứng với phân bố đều.

#85
:Xác định tiêu chí mật độ cục bộ
- ε và MinPts định nghĩa mật độ cục bộ.
- Một ngưỡng chung có thể không hợp với mật độ quá khác nhau.
:Thử hai vùng có mật độ chênh lệch
- Bán kính nhỏ có thể khiến vùng thưa bị xem là nhiễu.
- Bán kính lớn để giữ vùng thưa lại có thể nối các cụm dày.
- Một cặp tham số không bảo đảm tốt cho mọi mật độ.

#86
:Tính trung bình nội cụm
- Bỏ chính điểm đang xét rồi tính trung bình khoảng cách tới các điểm khác cùng cụm để được a.
:Chọn cụm ngoài gần nhất
- Tính riêng trung bình khoảng cách tới từng cụm khác.
- Lấy số nhỏ nhất trong các trung bình này để được b.
:Xét dấu silhouette
=s=\frac{b-a}{\max(a,b)}
- Với a > b, tử b − a âm và mẫu max(a, b) dương nên silhouette âm.

#87
:Cộng mật độ có trọng số
- Hai tích trọng số với mật độ đã được cho sẵn.
- Cộng lại để được mật độ hỗn hợp 0,12 + 0,08 = 0,20.
:Tính trách nhiệm
=\gamma_j(x)=\frac{\pi_j f_j(x)}{\sum_k\pi_k f_k(x)}
- Chia từng tích cho tổng.
- Trách nhiệm thứ nhất là 0,12/0,20 = 0,6 và thứ hai là 0,08/0,20 = 0,4.
:Kiểm tra và gán cụm
- Kiểm tra 0,6 + 0,4 = 1.
- Gán theo MAP chọn thành phần 1 vì 0,6 > 0,4.

#88
:Đối chiếu đại diện của từng phương pháp
- K-means dùng bình phương Euclidean.
- Trung vị và medoid thường ít chịu tác động của giá trị cực đoan.
:Kiểm tra hàm mục tiêu
- Với 1, 2, 100, trung bình là 34,33 trong khi trung vị là 2.
- Tổng độ lệch tuyệt đối đạt nhỏ nhất ở trung vị, còn K-means cập nhật bằng trung bình để giảm tổng bình phương.

#89
:Xét hai vế của luật
- Mỗi mục có hai khả năng, hoặc ở tiền đề hoặc ở hậu đề.
- Khi chọn xong một vế, vế còn lại được xác định.
:Đếm cách phân chia
- Bốn mục cho ~2^4=16~ cách phân vế.
:Loại các vế rỗng
- Loại một cách có tiền đề rỗng và một cách có hậu đề rỗng.
- Số luật còn lại bằng 16 − 2 = 14.

#90
:Tính confidence
- Tính confidence chiều A → B bằng số hóa đơn chứa cả hai chia số hóa đơn có A, được 30/50 = 0,6.
:Tính tỷ lệ nền
- Xác suất nền của B bằng 80/200 = 0,4.
:Tính và diễn giải lift
=L(A\to B)=\frac{P(B\mid A)}{P(B)}
- Lift = confidence/P(B) = 0,6/0,4 = 1,5.
- Trong nhóm mua A, tỷ lệ mua B gấp 1,5 lần tỷ lệ chung.

#91
:Xác định lựa chọn cho một mục
- Mỗi mục có hai khả năng, được chọn hoặc bị bỏ qua.
:Đếm mọi tập con
- Với 5 mục độc lập về lựa chọn, số tập con là ~2^5=32~.
:Loại tập rỗng
- Loại trường hợp bỏ qua cả 5 mục, được 32 − 1 = 31 tập khác rỗng.

#92
:Xác định hai xác suất cần so sánh
- Leverage đo chênh lệch giữa xác suất đồng xuất hiện thực tế và mức kỳ vọng khi độc lập.
:Tính kỳ vọng độc lập
- Mức kỳ vọng bằng P(X) × P(Y) = 0,4 × 0,5 = 0,2.
:Tính leverage
=\mathrm{lev}(X,Y)=P(XY)-P(X)P(Y)
- Lấy P(XY) trừ mức kỳ vọng, được 0,3 − 0,2 = 0,1.
- Kết quả dương vì X và Y cùng xuất hiện nhiều hơn mức độc lập.

#93
:Áp dụng tính chất Apriori
=AB\subseteq S\ \Longrightarrow\ s(S)\le s(AB)
- Apriori cho biết nếu AB không phổ biến thì mọi tập chứa cả A và B đều không phổ biến.
:Tìm tập chứa AB
- ABC và ABDE cùng chứa AB.
- Số giỏ chứa từng tập này không thể lớn hơn số giỏ chứa AB.
:Xét tập không chứa đủ AB
- A thiếu B và BC thiếu A.
- Việc AB không phổ biến chưa đủ để kết luận về hai tập này.

#94
:Ký hiệu xác suất chung
- Đặt a = P(X), b = P(Y) và h = P(XY).
- Support hai chiều đều bằng h.
:Đổi chiều confidence
- Confidence X → Y là h/a, còn chiều ngược là h/b.
- Hai mẫu số có thể khác nhau.
:So sánh lift
=L(X\to Y)=\frac{P(XY)}{P(X)P(Y)}
- Lift cả hai chiều bằng h/(ab).
- Khi độc lập, h = ab nên lift bằng 1.

#95
:Xác định cách FP-Growth khai thác mẫu
- FP-Tree nén đường đi chung.
- Chiếu theo hậu tố, cộng đếm và khai thác đệ quy.
:Kiểm tra vai trò của số đếm
- Các đường chung được nén kèm số đếm và dùng khi dựng cây điều kiện.
- Nhờ đó có thể khai thác theo hậu tố mà không phải liệt kê sẵn mọi tập con.

#96
:Áp dụng định nghĩa cực đại
- Tính cực đại xét quan hệ bao hàm.
- Tập con thực sự có ít nhất một siêu tập phổ biến.
:Kiểm tra bằng một ví dụ
- Nếu AB phổ biến và không còn siêu tập phổ biến, AB cực đại.
- A có thể xuất hiện nhiều hơn AB nhưng vẫn không cực đại vì nằm trong AB.

#97
:Đổi số đếm thành xác suất
- Chia các số đếm cho 100 được P(A) = 0,5, P(B) = 0,4 và support AB = 0,2.
:Tính confidence và lift
=c=\frac{P(AB)}{P(A)},\qquad L=\frac{c}{P(B)}
- Confidence A → B = 20/50 = 0,4.
- Chia tiếp cho P(B) được lift = 0,4/0,4 = 1.
:Kiểm tra leverage
- Leverage = 0,2 − 0,5 × 0,4 = 0.
- Đây là trường hợp đồng xuất hiện đúng bằng mức độc lập.

#98
:Đổi ngưỡng thành số giỏ
=n_{\min}=\left\lceil N\,s_{\min}\right\rceil
- Đổi minsup thành số giỏ tối thiểu, được 30% × 10 = 3.
- ABC đạt đúng 3 giỏ nên phổ biến.
:Suy ra support các tập con
- Mỗi giỏ chứa ABC cũng chứa AB, AC và BC.
- Do đó mỗi cặp xuất hiện ít nhất 3 lần.
:Xét giới hạn cho siêu tập
- Muốn có ABCD thì giỏ còn phải chứa D.
- Chưa biết có bao nhiêu giỏ thỏa điều kiện này.

#99
:Tìm xác suất hợp và Jaccard
=J=\frac{h}{a+b-h}
- Đặt a = 0,5, b = 0,4, h = 0,3.
- Xác suất có ít nhất một mục là a + b − h = 0,6.
- Jaccard = h/0,6 = 0,5.
:Tính confidence
- Confidence X → Y = h/a = 0,3/0,5 = 0,6.
:Tính lift
- Lift = confidence/b = 0,6/0,4 = 1,5.
:Tính conviction
=\mathrm{conv}(X\to Y)=\frac{1-P(Y)}{1-P(Y\mid X)}
- Conviction = (1 − b)/(1 − confidence) = 0,6/0,4 = 1,5.
- Hai độ đo cuối bằng nhau trong bộ số liệu này.

#100
:Xác định thứ tự công việc của Apriori
- Apriori tạo, tỉa và đếm ứng viên theo tầng.
- Minconf dùng ở giai đoạn sinh luật.
:Chọn ngưỡng đúng giai đoạn
- Trước khi lập luật chưa có tiền đề để tính confidence.
- Dùng support để tìm tập phổ biến rồi mới chọn hai vế và kiểm tra minconf.

#101
:Bình phương sai số
- RMSE lấy căn của trung bình bình phương sai số.
- Bình phương từng lỗi được (−1)² = 1 và 3² = 9.
:Tính trung bình
- Tính trung bình (1 + 9)/2 = 5.
:Lấy căn và so với MAE
- Lấy căn sau khi chia được ~\sqrt5\approx2{,}236~.
- Giá trị 2 là MAE của cùng bộ lỗi.

#102
:Xác định kích thước R
- Hàng của R là người dùng, cột là mục.
- R có kích thước 500 × 200.
:Ghép chiều hai thừa số
- Mỗi người dùng có 12 tọa độ nên U là 500 × 12.
- Để tích ~UV^\top~ có 200 cột, ~V^\top~ phải là 12 × 200.
:Tìm kích thước V
- Đảo hàng và cột khi chuyển vị lại.
- V có 200 hàng và 12 cột.

#103
:Lập hệ số giảm
- Hệ số giảm trọng số là ~\min(m,\beta)/\beta~, với m là số mục cùng đánh giá.
:Thay số mục chung
- Thay m = 4, β = 10 được min(4, 10)/10 = 0,4.
:Điều chỉnh trọng số
- Nhân độ tương tự ban đầu với hệ số đó, được 0,9 × 0,4 = 0,36.

#104
:Xác định mức nền
=\hat r_{ui}=\mu_u+\frac{\sum_v w_v(r_{vi}-\mu_v)}{\sum_v\lvert w_v\rvert}
- Dự đoán bằng trung bình người dùng cộng trung bình có trọng số của các độ lệch.
- Hai độ lệch đã được cho nên không trừ trung bình thêm lần nữa.
:Cộng đóng góp láng giềng
- Tổng có trọng số bằng 0,6 × 2 + 0,4 × (−1) = 1,2 − 0,4 = 0,8.
- Tổng trị tuyệt đối trọng số là 1.
:Đổi về thang điểm
- Phần hiệu chỉnh bằng 0,8/1 = 0,8.
- Cộng mức nền 3 được dự đoán 3,8.

#105
:Tính phần vượt mốc
- Chỉ giữ phần điểm vượt mốc trung tính.
=\max(5-3,0)=2
:Xác định hệ số theo hạng
- Số chu kỳ giảm một nửa là (hạng − 1)/α = (4 − 1)/3 = 1.
- Trọng số hạng bằng ~2^{-1}=1/2~.
:Tính utility
- Nhân hai thành phần được utility = 2 × 1/2 = 1.

#106
:Đếm mục phù hợp
- Trong top 5 có 3 mục phù hợp.
- Đây là tử số chung của precision và recall.
:Chọn mẫu số recall
- Recall dùng tổng số mục phù hợp làm mẫu số, tức 12.
:Đối chiếu precision
=\mathrm{Recall}@k=\frac{\lvert L_k\cap G\rvert}{\lvert G\rvert}
- Recall@5 = 3/12 = 0,25.
- Nếu chia cho 5 sẽ ra precision@5 = 0,6.

#107
:Tính số ô
- Tổng số ô bằng số người dùng nhân số mục, được 100 × 50 = 5.000.
:Đếm ô thiếu
- Trừ 250 ô đã biết điểm, còn 5.000 − 250 = 4.750 ô trống.
:Tính độ thưa
=\mathrm{sparsity}=1-\frac{\lvert\Omega\rvert}{mn}
- Độ thưa bằng 4.750/5.000 = 0,95 = 95%.
- Tỷ lệ đã biết điểm là 5%.

#108
:Lập tích vô hướng
- MF không bias dự đoán bằng tích vô hướng ~\hat r=u^\top v=\sum_j u_jv_j~.
:Nhân theo từng chiều
- Ghép các tọa độ cùng chỉ số.
- Hai tích lần lượt là 1 × 3 = 3 và 2 × 0,5 = 1.
:Cộng thành dự đoán
- Cộng lại được rating dự đoán 3 + 1 = 4.
%factors

#109
:Xác định nguồn phản hồi
- Thời lượng và nhấp chuột là dấu vết hành vi.
- Chấm sao hoặc trả lời trực tiếp là explicit.
:Phân biệt hành vi với đánh giá trực tiếp
- Nhấp hoặc thời gian xem chỉ gợi ý sở thích.
- Chấm 4 sao hay trả lời “không thích” đã cung cấp đánh giá trực tiếp, do đó thuộc phản hồi tường minh.

#110
:Xác định hai đối tượng cần so sánh
- So hồ sơ của một người với đặc trưng mục nên có thể xử lý mục mới nhưng dễ lặp lại nội dung tương tự.
:Kiểm tra dữ liệu cần có
- Nếu biết người dùng thích phim khoa học, có thể đối chiếu với thể loại phim mới ngay cả khi chưa ai chấm.
- Vẫn cần đặc trưng mô tả phim để thực hiện phép so sánh.

#111
:Xác định cơ sở tìm láng giềng
- User-based CF dựa vào hành vi chung.
- Trừ trung bình giúp hiệu chỉnh người cho điểm cao hoặc thấp.
:Xét vai trò mô tả và ô trống
- Hai người chấm chung nhiều mục có thể được so sánh qua các điểm đó mà không cần mô tả văn bản.
- Ô trống có thể do người dùng chưa thấy mục nên không kết luận là ghét.

#112
:Xác định tập ô tham gia huấn luyện
- Tổng lỗi trên Ω bỏ qua ô thiếu.
- Regularization phạt độ lớn tham số để giảm quá khớp.
:Tách lỗi khớp dữ liệu và phần phạt
- Gán 0 cho ô trống sẽ đưa thêm mục tiêu giả vào tổng lỗi.
- Khi tăng regularization, mô hình có thể chấp nhận lỗi khớp tập học lớn hơn để giảm độ lớn tham số.

#113
:Phân biệt chức năng các tập dữ liệu
- Validation để chọn tham số, test để báo cáo cuối.
- RMSE đo sai số giá trị.
:Đối chiếu loại sai số
- Một mô hình dự đoán mọi điểm cao hơn đúng 1 vẫn giữ nguyên thứ tự nhưng có RMSE bằng 1.
- Dùng tập test chọn tham số cũng làm mất vai trò đánh giá độc lập.

#114
:Tìm nguyên nhân cold-start
- Không có dữ liệu chung khiến độ tương tự khó ước lượng.
- Có thể hỏi sở thích hoặc dùng nội dung.
:Xét giới hạn của cách tăng k
- Một người chưa chấm mục nào không có cặp điểm chung với người khác.
- Tăng k không tạo thêm thông tin sở thích, nên cần nguồn thông tin ban đầu khác.

#115
:Tách phần nền
- Tách phần nền ~\mu+b_u+b_i~ thành trung bình chung, độ lệch riêng của người dùng và độ lệch riêng của mục.
:Tính tương tác ẩn
- Tính phần tương tác bằng tích vô hướng ~p_u^\top q_i~ của hai vector ẩn.
:Ghép công thức dự đoán
- Cộng phần nền với phần tương tác để được dự đoán.
- Công thức không yêu cầu phép đo chỉnh sửa chuỗi.

#116
:Xác định mục tiêu ngoài dự đoán rating
- Diversity, coverage và serendipity đo các khía cạnh khác nhau của chất lượng danh sách.
:Loại điều kiện không đo chất lượng
- Có thể đánh giá độ đa dạng, độ phủ và khả năng tìm được mục hữu ích bất ngờ.
- Số người dùng và số sản phẩm thường khác nhau, nên ma trận chữ nhật vẫn dùng được.

#117
:Tính MAE
- Lấy trị tuyệt đối được 0, 2, 2, 0.
- MAE = (0 + 2 + 2 + 0)/4 = 1.
:Tính RMSE
- Bình phương được 0, 4, 4, 0.
- RMSE = ~\sqrt{(0+4+4+0)/4}=\sqrt2~.
:Chuẩn hóa theo độ rộng thang
- Độ rộng thang điểm là 5 − 1 = 4.
- Chia từng độ đo cho 4 được NMAE = 0,25 và NRMSE = ~\sqrt2/4~.

#118
:Xác định thành phần được giữ trong SVD
- Giữ d bộ ba kỳ dị đầu, bỏ phần còn lại.
- Hàng người dùng nhân V_d cho tọa độ thấp chiều.
:Kiểm tra số chiều sau cắt
- Nếu có 5 giá trị kỳ dị khác 0 và d = 2, chỉ giữ hai giá trị lớn nhất cùng các vector tương ứng.
- Ba thành phần còn lại bị bỏ khỏi phép xấp xỉ.

#119
:Nhận diện cách kết hợp mô hình
- Một hệ lai kết hợp kết quả hoặc cách hoạt động của nhiều phương pháp gợi ý.
:Kiểm tra trường hợp chỉ có một mô hình
- Có thể cộng điểm theo trọng số, chọn mô hình theo điều kiện hoặc cho mô hình sau xử lý kết quả mô hình trước.
- Dùng duy nhất một luật cố định không tạo sự kết hợp.

#120
:Gán điểm từng loại cặp
- Theo Kendall τ-a, cặp thuận đóng góp +1, cặp nghịch −1, cặp hòa 0.
:Tính hiệu thuận và nghịch
- Tổng đóng góp là 4 × 1 + 1 × (−1) + 1 × 0 = 3.
:Chuẩn hóa trên mọi cặp
=\tau_a=\frac{C-D}{n(n-1)/2}
- Mẫu số vẫn gồm cả cặp hòa nên bằng 4 + 1 + 1 = 6.
- Tính τ = 3/6 = 0,5.

#121
:Xác định quyết định nhóm đang đưa ra
- Ở Evaluation, nhóm rà soát kết quả theo tiêu chí nghiệp vụ và chọn bước tiếp theo.
- Deployment bắt đầu khi đưa kết quả vào sử dụng.
:Định vị trong chu trình
- Nhóm đã huấn luyện xong nhưng chưa đưa mô hình vào hoạt động.
- Đối chiếu mức giảm chi phí để quyết định có triển khai thuộc giai đoạn đánh giá.

#122
:Xác định hai nhiệm vụ xây dựng mô hình
- Khi xây dựng mô hình, nhóm chọn kỹ thuật và thiết kế phép thử để so sánh các cấu hình.
:Phân loại các việc còn lại
- Ghép hai bảng khách hàng tạo đầu vào cho mô hình.
- Lập kế hoạch bảo trì liên quan đến giai đoạn vận hành.
- Cả hai đều nằm ngoài pha xây dựng mô hình.

#123
:Tìm hai cực trị
- Sắp tăng dần được 3, 5, 7, 7, 7, 12, 18.
- Hai đầu mút là 3 và 18.
:Tính midrange
=\mathrm{midrange}=\frac{x_{\min}+x_{\max}}{2}
- Midrange là trung bình cộng của hai đầu mút nên bằng (3 + 18)/2 = 21/2 = 10,5.
:Đối chiếu range và median
- Phân biệt với khoảng biến thiên 18 − 3 = 15 và trung vị là số thứ tư, bằng 7.

#124
:Tính trung bình hai cột
- Tính trung bình từng biến.
- X có (1 + 2 + 3)/3 = 2, Y có (4 + 1 + 7)/3 = 4.
:Cộng tích độ lệch
- Trừ trung bình rồi nhân các độ lệch cùng vị trí.
- Tổng là (−1) × 0 + 0 × (−3) + 1 × 3 = 3.
@Tích theo từng cặp
|X|Y|~d_X~|~d_Y~|Tích
|1|4|−1|0|0
|2|1|0|−3|0
|3|7|1|3|3
:Tính hiệp phương sai mẫu
- Có 3 cặp nên mẫu số là n − 1 = 2.
- Hiệp phương sai mẫu bằng 3/2 = 1,5.
%cov

#125
:Xử lý đồng hạng
- Sắp dãy thành (10, 10, 30, 40).
- Hai số 10 chiếm hạng 1 và 2 nên mỗi số nhận (1 + 2)/2 = 1,5.
:Khôi phục thứ tự ban đầu
- Giữ nguyên hạng 3 của 30 và hạng 4 của 40.
- Khôi phục thứ tự ban đầu được (1,5; 3; 1,5; 4).
:Kiểm tra tổng hạng
=\sum_{i=1}^nR_i=\frac{n(n+1)}{2}
- Cộng các hạng để kiểm tra.
- 1,5 + 3 + 1,5 + 4 = 10, đúng bằng 1 + 2 + 3 + 4.

#126
:Cộng tổng biên
- Cộng theo hàng được 40 và 60, theo cột được 50 và 50.
- Tổng chung là 100.
@Tần số quan sát
|Nhóm|Cột 1|Cột 2|Tổng
|Hàng 1|30|10|40
|Hàng 2|20|40|60
|Tổng|50|50|100
:Tính kỳ vọng từng ô
=E_{ij}=\frac{R_iC_j}{N}
- Kỳ vọng mỗi ô bằng tổng hàng nhân tổng cột chia tổng chung.
- Hàng đầu có hai ô cùng bằng 40 × 50/100 = 20, hàng sau cùng bằng 60 × 50/100 = 30.
@Tần số kỳ vọng dưới giả thuyết độc lập
|Nhóm|Cột 1|Cột 2
|Hàng 1|40 × 50/100 = 20|40 × 50/100 = 20
|Hàng 2|60 × 50/100 = 30|60 × 50/100 = 30
:Tính đóng góp ô đầu
- Ô đầu đóng góp ~\dfrac{(O-E)^2}{E}=\dfrac{(30-20)^2}{20}=5~ vào χ².
:Tính bậc tự do
- Bảng có 2 hàng và 2 cột nên bậc tự do là (2 − 1)(2 − 1) = 1.

#127
:Tính trung bình và độ lệch
- Trung bình là (2 + 4 + 4 + 6)/4 = 4.
- Trừ 4 khỏi từng số được −2, 0, 0, 2.
:Tính phương sai
=\sigma^2=\frac1n\sum_i(x_i-\bar x)^2
- Tổng bình phương độ lệch là 4 + 0 + 0 + 4 = 8.
- Chia cho n = 4 được phương sai 2.
:Tìm độ lệch chuẩn và range
- Độ lệch chuẩn là căn của phương sai, bằng √2.
- Khoảng biến thiên bằng 6 − 2 = 4.

#128
:Xác định nguyên tắc phân tầng
=n_h=n\frac{N_h}{N}
- Lấy mẫu tỷ lệ nghĩa là mỗi tầng giữ nguyên tỷ trọng trong mẫu.
:Tính tỷ lệ tầng thứ hai
- Tầng thứ hai chiếm 420/1.200 = 0,35 = 35% quần thể.
:Phân bổ cỡ mẫu
- Nhân tỷ trọng với cỡ mẫu mới.
- 0,35 × 100 = 35 sinh viên.

#129
:Đổi thang log thành tỷ số
- Hai mốc cách đều trên thang log có cùng hiệu log, tức cùng tỷ số r trên thang gốc.
:Giải phương trình cho r
- Đi từ 2 đến 162 qua 4 khoảng nên ~2r^4=162~.
- Suy ra ~r=\sqrt[4]{81}=3~.
:Kiểm tra các mốc
- Mốc đầu sau 2 là 2 × 3 = 6.
- Nhân tiếp với 3 thu được 18, 54, 162, khớp cận trên.

#130
:Lập phép biến đổi
- Độ rộng miền gốc là 15 − (−5) = 20.
- Chuẩn hóa về [0, 1] theo ~x'=\dfrac{x-(-5)}{20}~.
:Kiểm tra hai giá trị đầu
- Với x = −5 và 0, kết quả lần lượt là 0/20 = 0 và 5/20 = 0,25.
:Kiểm tra hai giá trị còn lại
- Với x = 5 và 15, kết quả là 10/20 = 0,5 và 20/20 = 1.

#131
:Lần theo nguồn của tham số và nhãn
- Tính trung bình toàn bộ đã sử dụng phân bố của tập kiểm thử.
- Chọn biến bằng nhãn kiểm thử còn dùng cả đáp án.
- Các tham số biến đổi phải được học trong tập huấn luyện.
:Phân biệt học phép biến đổi và áp dụng
- PCA và trung vị chỉ học trên tập huấn luyện có thể được áp dụng nguyên trạng cho tập kiểm thử.
- Việc sử dụng tham số đã cố định khác với tính lại chúng trên cả hai tập.

#132
:Chia cửa sổ
- Ghép hai số liên tiếp, không dùng lại phần tử.
- Ba cửa sổ là (2, 6), (1, 3) và (8, 10).
:Tính ba trung bình
=\bar x_j=\frac{x_{2j-1}+x_{2j}}2
- Lấy trung bình từng cặp được 8/2 = 4, 4/2 = 2 và 18/2 = 9.
:Áp dụng bảng mã
- Vì 3 ≤ 4 < 7 nên 4 thành b.
- Tương tự 2 < 3 thành a, 9 ≥ 7 thành c.
- Chuỗi bac có 3 ký hiệu, dài bằng 3/6 = 1/2 ban đầu.

#133
:Tính điểm lớp A
- Nhân xác suất tiên nghiệm của từng lớp với các xác suất đặc trưng.
- Điểm lớp A là 0,4 × 0,5 × 0,6 = 0,12.
:Tính điểm lớp B và tổng
- Lớp B có điểm 0,6 × 0,2 × 0,5 = 0,06.
- Tổng hai điểm là 0,18.
:Chuẩn hóa điểm A
- Chuẩn hóa điểm A để ra hậu nghiệm.
=P(A\mid x)=\dfrac{0{,}12}{0{,}18}=\dfrac23

#134
:Tính tỷ trọng từng nhánh
^ratio|Tổng số mẫu ở ba nhánh là 4 + 2 + 2 = 8.
- Tính tỷ lệ theo kích thước nhánh.
- 4/8 = 1/2, hai nhánh còn lại đều có 2/8 = 1/4.
:Tính đóng góp từng nhánh
- Mỗi nhánh đóng góp ~-p\log_2 p~.
- Với p = 1/2 ta có −0,5 × (−1) = 0,5.
- Với p = 1/4 ta có −0,25 × (−2) = 0,5.
:Cộng SplitInfo
- Cộng đủ ba nhánh được SplitInfo = 0,5 + 0,5 + 0,5 = 1,5 bit.

#135
:Đổi khoảng cách thành trọng số
- Đổi khoảng cách d thành trọng số 1/d.
- Ba trọng số là 1, 1/2 và 1/4.
:Cộng phiếu theo lớp
=S_c=\sum_{i:y_i=c}\frac1{d_i}
- Cộng theo nhãn.
- A có một phiếu trọng số 1.
- B có hai phiếu với tổng 1/2 + 1/4 = 0,75.
:Chọn trọng số lớn nhất
- Vì 1 > 0,75 nên dự đoán A.
- Đếm số phiếu đơn thuần sẽ bỏ qua khoảng cách.
%voteq

#136
:Tính sai lệch xác suất
- Tính phần chênh giữa nhãn và xác suất.
- y − p = 1 − 0,25 = 0,75.
:Tính gradient một mẫu
- Đạo hàm theo hệ số j của log-likelihood là (y − p)xⱼ = 0,75 × 2 = 1,5.
:Cập nhật hệ số
- Gradient ascent cộng bước cập nhật.
- ~\theta'_j=\theta_j+\eta (y-p)x_j~ nên hệ số mới là 0,4 + 0,1 × 1,5 = 0,55.

#137
:Tính Gini cha
^ten|Nút trái thuần dương. Nút phải còn 1 mẫu dương và 5 mẫu âm.
- Dùng ~G=1-\sum_c p_c^2~.
- Nút cha có Gini bằng 1 − (5/10)² − (5/10)² = 1/2.
:Tính Gini hai lá
- Nút đầu thuần nên Gini bằng 0.
- Nút sau có Gini bằng 1 − (1/6)² − (5/6)² = 10/36.
@Gini từng nút
|Nút|Dương|Âm|Gini
|Cha|5|5|1/2
|Con 1|4|0|0
|Con 2|1|5|10/36
:Lấy trung bình có trọng số
- Lấy trung bình theo kích thước nút.
- Gini sau tách là (4/10) × 0 + (6/10) × (10/36) = 1/6.
:Tính độ giảm
- Độ giảm bằng Gini cha trừ Gini sau tách, tức 1/2 − 1/6 = 1/3.

#138
:Chọn công thức F theo β
- Đặt P = precision = 0,5 và R = recall = 1.
- Dùng ~F_\beta=\dfrac{(1+\beta^2)PR}{\beta^2P+R}~.
:Thay β bằng 1
- Với β = 1, ta có F₁ = (2 × 0,5 × 1)/(0,5 + 1) = 1/1,5 = 2/3.
:Thay β bằng 2
- Với β = 2, phải thay β² = 4.
- F₂ = (5 × 0,5 × 1)/(4 × 0,5 + 1) = 2,5/3 = 5/6.

#139
:Chia miền dưới đường cong
=S_i=(x_{i+1}-x_i)\frac{y_i+y_{i+1}}2
- Chia diện tích dưới đường ROC tại hoành độ 0,2.
- Mỗi phần bằng chiều rộng nhân trung bình hai độ cao.
:Tính diện tích hai phần
- Phần đầu có diện tích 0,2 × (0 + 0,8)/2 = 0,08.
- Phần sau có diện tích (1 − 0,2) × (0,8 + 1)/2 = 0,72.
:Tính AUC và độ đặc hiệu
- Cộng được AUC = 0,08 + 0,72 = 0,8.
- Tại điểm gãy, FPR = 0,2 nên độ đặc hiệu bằng 1 − 0,2 = 0,8.
%roc2

#140
:Xác định luật khớp
- Cả R₁ và R₂ đều khớp, do đó không dùng lớp mặc định.
:So sánh độ dài
- Nếu ưu tiên tiền đề dài nhất, so sánh 3 > 2.
- R₂ thắng và dự đoán B.
:Xét thứ tự danh sách
- Nếu xét thứ tự danh sách, dừng ngay ở luật khớp đầu tiên R₁ nên dự đoán A.

#141
:Chia các fold
- Chia 120 mẫu thành 6 phần bằng nhau.
- Mỗi phần có 120/6 = 20 mẫu.
:Tính cỡ tập học
=n_{\rm train}=n-\frac nk
- Mỗi lượt giữ lại 1 phần để kiểm thử, dùng 120 − 20 = 100 mẫu để học.
:Đếm lượt huấn luyện
- Luân phiên qua 6 phần cần 6 lần huấn luyện.
- Mỗi mẫu kiểm thử đúng 1 lần và tham gia học 6 − 1 = 5 lần.

#142
:Tính recall từng lớp
- Recall từng lớp bằng số dự đoán đúng chia tổng hàng thực tế.
- Lớp A có 72/(72 + 8) = 0,9.
- Lớp B có 8/(12 + 8) = 0,4.
@Ma trận nhầm lẫn
|Thật|Dự đoán A|Dự đoán B|Tổng
|A|72|8|80
|B|12|8|20
|Tổng|84|16|100
:Tính macro recall
=R_{\rm macro}=\frac{1}{K}\sum_{c=1}^K R_c
- Macro recall cho mỗi lớp trọng số bằng nhau, được (0,9 + 0,4)/2 = 0,65.
:Tính micro recall
=R_{\rm micro}=\frac{\sum_c TP_c}{\sum_c(TP_c+FN_c)}
- Micro recall gộp số đếm trước khi chia, được (72 + 8)/(80 + 20) = 0,8.

#143
:Tính trung bình cặp đầu
- Trung bình cặp đầu bằng (0,06 + 0,02)/2 = 0,04.
- Hai độ lệch là 0,02 và −0,02.
:Tính phương sai cặp đầu
- Có 2 giá trị nên chia tổng bình phương độ lệch cho 2 − 1 = 1.
- Phương sai cặp đầu là 0,02² + (−0,02)² = 0,0008.
:Gộp đủ năm cặp
- Mẫu số của kiểm định 5×2 CV dùng cả 5 cặp, bằng ~\sqrt{0{,}002/5}=0{,}02~.
:Tính t và so ngưỡng
- Tử số là hiệu đầu tiên.
- Do t = 0,06/0,02 = 3 và trị tuyệt đối của t vượt 2,571 nên bác bỏ H₀.

#144
:Xử lý cột định danh
- Cột định danh có hai giá trị khác nhau nên khoảng cách thành phần bằng 1.
:Chuẩn hóa cột số
- Chuẩn hóa chênh lệch ở cột số theo độ rộng miền.
- 10/(40 − 0) = 0,25.
:Loại cột thiếu và lấy trung bình
=d_{\rm mix}=\frac{\sum_j\delta_jd_j}{\sum_j\delta_j}
- Bỏ cột thiếu ở cả tử và mẫu.
- Trung bình hai khoảng cách còn lại bằng (1 + 0,25)/2 = 0,625.

#145
:Xét chiều P tới Q
- Ở chiều P∥Q, lấy tổng các hạng ~p_i\log_2(p_i/q_i)~.
- Vị trí thứ hai có p₂ = 0 nên đóng góp 0.
:Cộng đóng góp hữu hạn
- Vị trí đầu cho 1 × log₂(1/0,5) = log₂ 2 = 1.
- Vậy KL(P∥Q) = 1 bit.
:Đảo chiều và kiểm tra mẫu số
- Đảo chiều, tại vị trí thứ hai q₂ = 0,5 > 0 nhưng p₂ = 0.
- Hạng 0,5 × log₂(0,5/0) tiến tới +∞ nên KL(Q∥P) vô hạn.

#146
:Tìm biên ban đầu
- Trên trục số, điểm cách đều hai tâm ban đầu là (0 + 10)/2 = 5.
:Gán điểm theo biên
- Các điểm 1, 2, 4 gần tâm 0 hơn.
- Các điểm 8, 12 gần tâm 10 hơn.
:Cập nhật tâm
=\mu_j=\frac1{n_j}\sum_{x\in C_j}x
- Cập nhật bằng trung bình từng nhóm.
- Hai tâm mới là (1 + 2 + 4)/3 = 7/3 và (8 + 12)/2 = 10.
%qkm

#147
:Tính tâm A
- Centroid linkage đo khoảng cách giữa hai trọng tâm.
- Tâm A là (0 + 10)/2 = 5.
:Tính tâm B
- Tương tự, tâm B là (4 + 6)/2 = 5.
:Đo khoảng cách giữa tâm
- Trên trục số lấy trị tuyệt đối của hiệu hai tâm.
- Kết quả là ~\lvert5-5\rvert=0~ dù hai cụm không có điểm chung.
%qsame

#148
:Chọn nguyên tắc K-medians
- K-medians tối thiểu hóa tổng khoảng cách Manhattan bằng cách lấy trung vị theo từng tọa độ.
:Lấy trung vị từng cột
=m_j=\operatorname{median}_i x_{ij}
- Sắp hoành độ được 0, 2, 10.
- Số giữa là 2.
- Sắp tung độ được 0, 2, 8.
- Số giữa cũng là 2.
:Ghép hai tọa độ
- Ghép hai trung vị được (2, 2).
- Đại diện này có thể nằm ngoài tập điểm đầu vào.
%median

#149
:Đếm cụm ban đầu
- Lúc đầu mỗi điểm tạo thành một cụm, tổng cộng 25 cụm.
:Xét mức giảm mỗi bước
- Ghép hai cụm thành một làm số cụm giảm 2 − 1 = 1.
- Sau t bước còn 25 − t cụm.
:Giải phương trình số cụm
=t=k_{\text{đầu}}-k_{\text{cuối}}
- Giải 25 − t = 4 được t = 25 − 4 = 21 bước.

#150
:Liệt kê lân cận
=N_\varepsilon(x)=\{y:\lvert y-x\rvert\le\varepsilon\}
- Đếm cả điểm đang xét trong bán kính 1.
- Lân cận của 0, 1 và 2 lần lượt là {0, 1}, {0, 1, 2} và {1, 2}.
:Tìm lõi và biên
- Chỉ điểm 1 đạt MinPts = 3 nên là lõi.
- Điểm 0 và 2 đều nằm trong lân cận lõi nhưng chỉ có 2 láng giềng tính cả chính nó, nên là điểm biên.
:Kiểm tra điểm nhiễu
- Lân cận của 4 và 8 chỉ chứa chính điểm đó.
- Cả hai đều ở ngoài lân cận lõi nên là nhiễu.
@Vai trò từng điểm
|Điểm|Số láng giềng kể cả chính nó|Loại
|1|3|Lõi
|0, 2|2|Biên
|4, 8|1|Nhiễu
%dbquiz

#151
:Tính khoảng cách nội cụm
- Khoảng cách trung bình đến các điểm khác cùng cụm là a = (2 + 4)/2 = 3.
:So sánh hai cụm ngoài
- Tính riêng cho từng cụm ngoài.
- B cho (1 + 9)/2 = 5 và C cho (4 + 4)/2 = 4.
- Lấy b = min(5, 4) = 4.
:Tính silhouette
- Tính silhouette theo ~s=\dfrac{b-a}{\max(a,b)}=\dfrac{4-3}{4}=0{,}25~.

#152
:Tính cỡ hiệu dụng và trọng số
- Tổng trách nhiệm là 0,5 + 1 + 0,5 = 2.
- Chia cho số quan sát được trọng số trộn 2/3.
:Cập nhật trung bình
=\mu_j=\frac{\sum_i \gamma_{ij}x_i}{\sum_i\gamma_{ij}}
- Trung bình có trọng số là (0,5 × 0 + 1 × 4 + 0,5 × 8)/2 = 4.
:Cập nhật phương sai
=\sigma_j^2=\frac{\sum_i\gamma_{ij}(x_i-\mu_j)^2}{\sum_i\gamma_{ij}}
- Bình phương độ lệch quanh 4 được 16, 0, 16.
- Phương sai mới bằng (0,5 × 16 + 1 × 0 + 0,5 × 16)/2 = 8.
%weighted3

#153
:Tính xác suất các ô
- Tổng điểm là 8 + 4 + 4 + 0 = 16.
- Chia từng số đếm cho 16 được 1/2, 1/4, 1/4 và 0.
:Tính entropy
- Tính ~-p\log_2p~ cho từng ô.
- Ô đầu cho 0,5 × 1, hai ô giữa mỗi ô cho 0,25 × 2, ô trống cho 0.
- Tổng entropy là 1,5 bit.
:Chia cho entropy cực đại
- Cực đại trên 4 ô là log₂ 4 = 2 bit.
- Entropy chuẩn hóa bằng 1,5/2 = 0,75.

#154
:Tìm tâm K-means
- K-means lấy trung bình (0 + 1 + 2 + 9)/4 = 3.
- Để tìm medoid, thử từng điểm trong tập và cộng khoảng cách tuyệt đối.
:Thử đại diện 0 và 1
=J(m)=\sum_i\lvert x_i-m\rvert
- Tại 0 có 1 + 2 + 9 = 12.
- Tại 1 có 1 + 1 + 8 = 10.
:So với 2 và 9
- Tại 2 có 2 + 1 + 7 = 10.
- Tại 9 có 9 + 8 + 7 = 24.
- Tổng nhỏ nhất là 10, đạt ở cả 1 và 2.
%qout

#155
:Viết điều kiện phổ biến
- Gọi c là số giao dịch chứa tập mục.
- Điều kiện phổ biến là c/37 ≥ 0,2.
:Đổi phần trăm sang số giỏ
- Nhân hai vế với 37 được c ≥ 7,4.
:Làm tròn lên và kiểm tra
=n_{\min}=\lceil N\,s_{\min}\rceil
- Số đếm phải nguyên.
- 7/37 ≈ 18,9% chưa đủ, còn 8/37 ≈ 21,6% đạt ngưỡng.
- Vậy cần ít nhất 8 giao dịch.

#156
:Liệt kê các bộ ba
=\binom{4}{3}=\frac{4!}{3!\,1!}=4
- Liệt kê các bộ ba có thể có từ bốn mục.
- Ta được ABC, ABD, ACD, BCD.
:Tỉa theo cặp thiếu
- Apriori yêu cầu mọi cặp trong bộ ba đều phổ biến.
- BD vắng trong danh sách nên loại ABD và BCD.
:Kiểm tra và đếm ứng viên
- ABC có đủ AB, AC, BC.
- ACD có đủ AC, AD, CD.
- Còn đúng 2 ứng viên.

#157
:Xác định quy tắc đếm trên một đường
^fp A:3 AB:2 ABC:3|Đọc từ gốc xuống. Cả 3 giao dịch đến C đều đi qua A và B.
=n(S)=\min_{v\in S}n(v)
- Trên một đường duy nhất, số đếm của một tổ hợp bằng số nhỏ nhất trong các nút được chọn vì mọi giao dịch đi đến nút sau đều qua nút trước.
:Tính support các cặp
- Với các cặp, sup(AB) = min(8, 5) = 5, sup(AC) = min(8, 3) = 3 và sup(BC) = min(5, 3) = 3.
:Tính support bộ ba
- Với cả bộ ba, sup(ABC) = min(8, 5, 3) = 3.

#158
:Tính các xác suất
- Chia số đếm cho 500.
- P(A) = 0,4, P(B) = 0,8 và P(AB) = 0,32.
:Tính confidence và lift
=c=\frac{P(AB)}{P(A)},\qquad L=\frac{c}{P(B)}
- Confidence của A → B bằng 160/200 = 0,8 = 80%.
- Lift bằng confidence chia P(B), tức 0,8/0,8 = 1.
:Đối chiếu leverage
- Leverage bằng P(AB) − P(A)P(B) = 0,32 − 0,4 × 0,8 = 0.
- Tỷ lệ có B trong nhóm mua A bằng đúng tỷ lệ nền.

#159
:Chọn tử và mẫu
=c(T\to ABC\setminus T)=\frac{n(ABC)}{n(T)}
- Cả ba luật yêu cầu đủ A, B, C nên đều có số đếm hỗ trợ 24.
- Confidence dùng số đếm tiền đề ở mẫu số.
:Xét hai tiền đề đầu
- Với AB → C, chia 24/30 = 80%.
- Với AC → B, chia 24/40 = 60%.
:Tính luật còn lại
- Với BC → A, chia 24/48 = 50%.
- Tiền đề xuất hiện càng nhiều trong khi tử số giữ nguyên, confidence càng thấp.
@Độ tin cậy từng chiều
|Luật|Tử số|Mẫu số|Confidence
|AB → C|24|30|80%
|AC → B|24|40|60%
|BC → A|24|48|50%

#160
:Xác định quan hệ tiền đề
- A là tập con thực sự của AB.
- Cùng kết luận C nên A → C là luật tổng quát hơn.
:So sánh support
- Hai luật có số đếm hỗ trợ đều bằng 12.
- Theo tiêu chí support của bài, luật cụ thể AB → C dư thừa.
:Kiểm tra confidence
=c(X\to Y)=\frac{n(X\cup Y)}{n(X)}
- Chia cho số đếm tiền đề để tính confidence.
- A → C có 12/40 = 30%, AB → C có 12/20 = 60%.

#161
:Xác định công thức chuyển
=P_{ik}=\frac{w_{ik}}{\sum_j w_{ij}}
- Xác suất chuyển bằng trọng số của cạnh cần xét chia tổng trọng số đi ra từ i.
:Cộng trọng số cạnh ra
- Từ i có ba cạnh, tổng là 6 + 3 + 1 = 10.
:Chuẩn hóa cạnh cần tìm
- Cạnh tới k có trọng số 3 nên xác suất là 3/10 = 0,3.

#162
:Nhân từng điểm với trọng số
=\hat r_{ui}=\frac{\sum_j s_{ij}r_{uj}}{\sum_j\lvert s_{ij}\rvert}
- Nhân từng rating với độ tương tự tương ứng.
- Hai tích là 0,8 × 3 = 2,4 và 0,2 × 5 = 1.
:Tính tổng ở hai vế
- Cộng hai tích được 3,4.
- Tổng trị tuyệt đối của hai trọng số là 0,8 + 0,2 = 1.
:Tính điểm dự đoán
- Lấy tổng có trọng số chia cho tổng trị tuyệt đối trọng số.
- Dự đoán là 3,4/1 = 3,4.

#163
:Xác định kích thước cơ sở
- Ma trận R có 80 hàng người dùng và 150 cột mục.
- Giữ 6 chiều nên U có kích thước 80 × 6, V có kích thước 150 × 6.
:Chuyển vị vector mục
- Vector cột i có cỡ 80 × 1.
- Chuyển vị thành iᵀ có cỡ 1 × 80.
:Kiểm tra phép chiếu
=z_i^\top=i^\top U_d
- Chiếu lên các cột của U bằng iᵀU.
- Phép nhân (1 × 80)(80 × 6) khớp ở chiều 80 và cho hàng 1 × 6.

#164
:Tính đóng góp CF
- Tính đóng góp của lọc cộng tác.
- Trọng số 0,7 nhân điểm 0,4 bằng 0,28.
:Tính đóng góp nội dung
- Tính đóng góp theo nội dung.
- Trọng số 0,3 nhân điểm 0,9 bằng 0,27.
:Cộng điểm lai
=s=w\,s_{\rm CF}+(1-w)s_{\rm CB}
- Hai trọng số đã có tổng 1.
- Điểm lai bằng 0,28 + 0,27 = 0,55.

#165
:Chuẩn hóa hậu nghiệm
- Cộng điểm chưa chuẩn hóa được 0,1 + 0,3 + 0,1 = 0,5.
- Chia từng điểm cho 0,5 được 0,2, 0,6 và 0,2.
:Chọn MAP
- MAP chọn mức có xác suất lớn nhất.
- Mức 4 có xác suất 0,6 nên được chọn.
:Tính kỳ vọng
- Kỳ vọng dùng cả ba mức.
- ~E[R]=\sum_r rP(R=r)~ nên kết quả là 2 × 0,2 + 4 × 0,6 + 5 × 0,2 = 3,8.

#166
:Đếm kết quả phù hợp
- Ở mỗi mốc k, đếm số mục phù hợp trong k vị trí đầu.
- Tại 5 có 3 mục, tại 10 có 4 mục.
:Tính precision từng mốc
=\mathrm{Precision}@k=\frac{\lvert L_k\cap G\rvert}{k}
- Precision@k chia số đếm cho k.
- Ta có 3/5 = 0,6 và 4/10 = 0,4.
:Tính recall từng mốc
=\mathrm{Recall}@k=\frac{\lvert L_k\cap G\rvert}{\lvert G\rvert}
- Recall@k chia cho tổng số mục phù hợp là 8.
- Ta có 3/8 = 0,375 và 4/8 = 0,5.
@So sánh hai độ đo
|k|Phù hợp|Precision|Recall
|5|3|3/5|3/8
|10|4|4/10|4/8

#167
:So sánh MAE
- MAE là trung bình trị tuyệt đối sai số.
- A có (0 + 0 + 0 + 4)/4 = 1, B có (1 + 1 + 1 + 1)/4 = 1.
:Tính trung bình bình phương lỗi
=\mathrm{RMSE}=\sqrt{\frac1n\sum_i e_i^2}
- Với RMSE, bình phương từng sai số rồi lấy trung bình.
- A cho 16/4 = 4, B cho 4/4 = 1.
:So sánh RMSE
- Lấy căn được RMSE của A là 2, của B là 1.
- Sai số lớn ở mẫu cuối khiến RMSE của A gấp đôi B.

#168
:Cộng các thành phần nền
- Cộng trung bình chung với hai độ lệch.
- Mức nền bằng 3 + 0,2 − 0,4 = 2,8.
:Thêm tích vô hướng
- Cộng tích vô hướng để dự đoán.
- ~\hat r_{ui}=\mu+b_u+b_i+p_u^Tq_i~ nên kết quả là 2,8 + 0,7 = 3,5.
:Tính sai số và bình phương
- Sai số bằng rating thật trừ dự đoán, tức 4 − 3,5 = 0,5.
- Bình phương được 0,5² = 0,25.

#169
:Đếm lượt gợi ý
- Đếm cả lặp có 3 danh sách × 2 mục = 6 lượt gợi ý.
:Loại trùng
- Lấy hợp {A, B} ∪ {B, C} ∪ {A, C} = {A, B, C}.
- Chỉ có 3 mục phân biệt.
:Tính độ bao phủ
=\mathrm{coverage}=\frac{\lvert\bigcup_u L_u\rvert}{\lvert I\rvert}
- Độ bao phủ danh mục dùng số mục phân biệt chia cho kích thước danh mục, tức 3/12 = 25%.

#170
:Tìm phần vượt mốc
- Lấy phần rating vượt mốc trung tính.
- max(5 − 3, 0) = 2.
:Tính utility đầu danh sách
- Áp dụng ~U(v)=2\cdot 2^{-(v-1)/2}~.
- Ở hạng 1 số mũ là 0, nên U(1) = 2 × 1 = 2.
:Đối chiếu hạng 3 và 5
- Hạng 3 và 5 có số mũ lần lượt −1 và −2.
- Do đó U(3) = 2/2 = 1 và U(5) = 2/4 = 0,5.
- Cứ giảm 2 hạng thì utility còn một nửa.

#171
:Xác định câu hỏi nghiệp vụ
- Tỷ lệ đã ghi nhận là kết quả mô tả.
- Câu hỏi vì sao tỷ lệ thay đổi thuộc phân tích chẩn đoán.
:Loại các mục tiêu khác
- Nhóm đã biết tỷ lệ tăng nên không cần chỉ mô tả lại.
- Đề chưa yêu cầu dự đoán tháng tới hay chọn hành động.
- Nhiệm vụ là tìm yếu tố giải thích.

#172
:Nhận diện tình huống cần quay lại pha trước
- CRISP-DM cho phép quay lại các pha trước.
- Lỗi mã hóa cần điều chỉnh dữ liệu và mục tiêu không đo được cần được thống nhất lại với bên nghiệp vụ.
:Kiểm tra tính lặp
- Khi dữ liệu còn thiếu, nhóm có thể thu thập thêm sau lần học đầu.
- Mục tiêu nghiệp vụ phải được rà soát trước khi quyết định triển khai.

#173
:Tách thành phần tịnh tiến
- Với Y = a + bX, hằng số a chỉ tịnh tiến dữ liệu.
- Khi trừ trung bình, phần này triệt tiêu.
:Áp dụng quy tắc đổi thang
- Độ lệch chuẩn biến đổi theo ~\sigma_Y=\lvert b\rvert\sigma_X~ vì phương sai được nhân với b².
:Thay hệ số
- Thay b = −2 và σₓ = 3 được 2 × 3 = 6.

#174
:Khôi phục tổng cũ
- Khôi phục tổng từ trung bình cũ.
- Tám quan sát có tổng 8 × 15 = 120.
:Sửa giá trị nhập nhầm
=\bar x'=\frac{n\bar x-x_{\rm sai}+x_{\text{đúng}}}{n}
- Bỏ giá trị nhập nhầm rồi cộng lại giá trị thật.
- Tổng đúng bằng 120 − 29 + 13 = 104.
:Tính lại trung bình
- Số quan sát vẫn bằng 8.
- Trung bình sau sửa là 104/8 = 13.

#175
:Xét liên hệ hàm số
- Bình phương lần lượt −2, −1, 0, 1, 2 được 4, 1, 0, 1, 4.
- Do Y = X² và Y thay đổi theo X, hai biến phụ thuộc.
:Định tâm hai biến
- Trung bình X là 0, trung bình Y là 10/5 = 2.
- Dãy độ lệch của Y là (2, −1, −2, −1, 2).
:Tính hiệp phương sai
- Nhân với độ lệch X theo từng cặp rồi cộng được −4 + 1 + 0 − 1 + 4 = 0.
- Hiệp phương sai bằng 0.
@Tích các độ lệch
|X|Y|~Y-2~|~X(Y-2)~
|−2|4|2|−4
|−1|1|−1|1
|0|0|−2|0
|1|1|−1|−1
|2|4|2|4
:Diễn giải Pearson
- Cả hai độ lệch chuẩn đều dương nên Pearson bằng 0 chia cho một số dương, tức 0.
- Quan hệ bình phương ở đây là phi tuyến.
%square

#176
:Kiểm tra độc lập và cùng phân phối
- Sự phụ thuộc theo thời gian vẫn tồn tại sau khi đổi thứ tự.
- Chế độ vận hành khác nhau cũng có thể làm mất điều kiện cùng phân phối.
:Đánh giá tác dụng của xáo trộn
- Đổi vị trí hai phép đo gần nhau trong bảng không thay đổi quan hệ giữa các giá trị đã đo.
- Cần kiểm tra phụ thuộc theo thời gian và các chế độ vận hành riêng.

#177
:Tìm IQR và range
- Đọc Q₁ = 8, Q₃ = 16.
- Khoảng tứ phân vị IQR = 16 − 8 = 8.
- Khoảng biến thiên là 31 − 1 = 30.
:Tính hai hàng rào
=L=Q_1-1{,}5\,IQR,\qquad U=Q_3+1{,}5\,IQR
- Tính 1,5 × IQR = 12.
- Hàng rào dưới là 8 − 12 = −4, hàng rào trên là 16 + 12 = 28.
:Phân biệt râu và ngoại lệ
- Vì 31 > 28 nên 31 là ngoại lệ.
- Râu trên dừng ở quan sát lớn nhất không vượt 28.
- Dữ kiện chưa cho biết quan sát đó có bằng 28 hay không.

#178
:Đếm số chiều
- Mỗi mức nghề nghiệp tương ứng với một cột.
- Giữ đủ 4 mức nên vector có 4 phần tử.
:Gán cờ nhị phân
- Mỗi người chỉ có 1 nghề nên chỉ một cột nhận 1.
- Số cột còn lại bằng 4 − 1 = 3 và đều nhận 0.
:Kiểm tra một trường hợp
- Chẳng hạn, bản ghi thuộc nghề thứ hai được mã hóa thành (0, 1, 0, 0).

#179
:Đếm tần suất từ
- Theo quy ước tần suất thô, từ xuất hiện 3 lần cho TF = 3.
:Tính IDF
=IDF=\log_{10}\frac{N}{DF}
- Có N = 100 tài liệu và DF = 10 tài liệu chứa từ.
- IDF = log₁₀(100/10) = log₁₀ 10 = 1.
:Nhân TF với IDF
- Nhân hai thành phần được TF-IDF = 3 × 1 = 3.

#180
:Kiểm tra sự tập trung của ô thiếu
- Sự tập trung giá trị thiếu vào một nhóm là dấu hiệu cần kiểm tra.
- Xóa cả 20 hàng có thể làm sai phân bố, còn chưa cung cấp thu nhập chưa đủ căn cứ để gán bằng 0.
:Đánh giá tác động trước khi xóa
- 20/100 = 20% số hồ sơ bị thiếu và đều thuộc một nhóm.
- Xóa chúng làm nhóm đó mất 20 quan sát trong khi các nhóm khác không mất ai.
- Nên kiểm tra nguyên nhân và tỷ trọng trước và sau xử lý.

#181
:Tìm dãy chỉ số
=a_i=r+(i-1)k
- Với điểm đầu 4 và bước nhảy 10, vị trí thứ i là 4 + 10(i − 1).
- Ba vị trí đầu là 4, 14, 24.
:Kiểm tra tính chu kỳ
- Chia các vị trí này cho 10 đều dư 4.
- Mỗi khối 10 phần tử lặp cùng thứ tự nên chỉ lấy đúng loại hàng thứ tư.
:Đánh giá đổi điểm đầu
- Đổi điểm đầu thành 7 cho 7, 17, 27, vẫn cùng loại thứ bảy.
- Có thể trộn danh sách trước khi lấy mẫu để giảm ảnh hưởng của chu kỳ.

#182
:Tính tổng trị riêng
- Tổng phương sai bằng tổng trị riêng 5 + 3 + 2 + 0 = 10.
:Cộng tỷ lệ tích lũy
=\mathrm{EVR}_k=\frac{\sum_{i=1}^k\lambda_i}{\sum_i\lambda_i}
- Tỷ lệ tích lũy sau một thành phần là 5/10 = 50%, sau hai là (5 + 3)/10 = 80%, sau ba là (5 + 3 + 2)/10 = 100%.
:Chọn số thành phần
- Vì 80% < 90% nên cần ít nhất 3 thành phần.
- Trị riêng thứ tư bằng 0 nên bỏ trục này không mất phương sai trên tập đã cho.

#183
:Tính gain
- Tính gain bằng entropy cha trừ entropy có trọng số sau tách.
- A có 0,9 − 0,5 = 0,4.
- B có 0,9 − 0,6 = 0,3.
:Chuẩn hóa theo SplitInfo
=GR=\frac{\mathrm{Gain}}{\mathrm{SplitInfo}}
- Lấy gain chia SplitInfo.
- Tỷ số của A là 0,4/1 = 0,4, của B là 0,3/0,5 = 0,6.
:Chọn phép tách
- Vì 0,6 > 0,4 nên chọn B theo gain ratio dù A có gain lớn hơn.

#184
:Viết khoảng cách Euclidean
- Gọi Δⱼ là chênh lệch ở chiều j.
- Khoảng cách Euclidean là ~d=\sqrt{\sum_j\Delta_j^2}~.
:Biến đổi từng tọa độ
- Nhân mọi tọa độ của cả truy vấn và mẫu với 3 thì mỗi chênh lệch thành 3Δⱼ.
- Tổng bình phương mới bằng 9d².
:Kiểm tra thứ tự
- Lấy căn được d′ = 3d.
- Tất cả khoảng cách cùng nhân với số dương 3 nên mọi thứ tự và cặp hòa được giữ nguyên.

#185
:Viết phương trình log-odds
- Theo định nghĩa log-odds, ~\ln\dfrac{p}{1-p}=\ln 4~.
:Khử logarit
- Lấy hàm mũ hai vế được p/(1 − p) = 4.
- Nhân với 1 − p được p = 4 − 4p.
:Giải tìm xác suất
- Chuyển vế thành 5p = 4.
- Chia cho 5 được p = 0,8 = 80%.

#186
:Chọn số mẫu kiểm thử
- Leave-one-out giữ đúng 1 mẫu làm kiểm thử trong mỗi lượt.
:Tính số mẫu học
=n_{\rm train}=N-1
- Mỗi lượt dùng 15 − 1 = 14 mẫu còn lại để học.
:Đếm lượt huấn luyện
- Lần lượt chọn từng mẫu trong 15 mẫu làm kiểm thử nên phải huấn luyện 15 lần, mỗi lần trên 14 mẫu.

#187
:Lập ma trận nhầm lẫn
- Trong 25 dự đoán dương có 15 đúng nên TP = 15 và FP = 25 − 15 = 10.
- Từ tổng thật suy ra FN = 20 − 15 = 5 và TN = 80 − 10 = 70.
@Ma trận nhầm lẫn
|Thật|Dự đoán dương|Dự đoán âm|Tổng
|Dương|15|5|20
|Âm|10|70|80
|Tổng|25|75|100
:Tính precision và recall
=P=\frac{TP}{TP+FP},\quad R=\frac{TP}{TP+FN}
- Precision chia cho số dự đoán dương, được 15/25 = 60%.
- Recall chia cho số dương thật, được 15/20 = 75%.
:Tính FPR và accuracy
- FPR = FP/(FP + TN) = 10/80 = 12,5%.
- Accuracy = (TP + TN)/100 = (15 + 70)/100 = 85%.

#188
:Tịnh tiến toàn bộ logit
- Cộng 10 vào (−2, 0, 1) được (8, 10, 11).
- Mỗi số mũ mới là ~e^{z_i+10}=e^{10}e^{z_i}~.
:Rút gọn softmax
- Softmax lấy từng số mũ chia tổng các số mũ.
- Hệ số e¹⁰ xuất hiện ở cả tử và mẫu nên triệt tiêu.
:Kiểm tra thứ tự xác suất
- Mọi xác suất giữ nguyên và tổng vẫn là 1.
- Logit thứ ba lớn nhất nên xác suất lớp thứ ba vẫn cao nhất.

#189
:Tính tổng hiệu
- Cộng bốn hiệu lỗi A trừ B được −0,02 − 0,04 + 0 − 0,02 = −0,08.
:Xác định mô hình có lỗi thấp hơn
=\bar d=\frac1k\sum_{i=1}^k (e_{A,i}-e_{B,i})
- Chia cho 4 được hiệu trung bình −0,02.
- Dấu âm cho biết A có lỗi trung bình thấp hơn B.
:Tính bậc tự do
- Kiểm định t ghép cặp xét 4 hiệu tương ứng với 4 cặp nên có 4 − 1 = 3 bậc tự do.

#190
:Tính độ phủ trước và sau
=\mathrm{coverage}=\frac{n_A}{n},\quad\mathrm{accuracy}=\frac{n_{A,c}}{n_A}
- Độ phủ dùng tổng số mẫu ở mẫu số.
- Trước khi thêm điều kiện có 40/200 = 20%, sau đó còn 20/200 = 10%.
:So sánh độ chính xác
- Độ chính xác của luật dùng số mẫu thỏa tiền đề ở mẫu số, tăng từ 30/40 = 75% lên 18/20 = 90%.
:Kiểm tra số mẫu đúng
- Số mẫu đúng giảm 30 − 18 = 12.
- Tỷ lệ 18/200 = 9% chỉ tính các mẫu vừa thỏa tiền đề vừa dự đoán đúng.

#191
:Tính accuracy hai mô hình
- A đúng trên 65 + 16 = 81 mẫu, B đúng trên 65 + 4 = 69 mẫu.
- Chia cho 100 được accuracy 81% và 69%.
:Tách hai ô bất đồng
- McNemar chỉ dùng hai ô bất đồng b = 16, c = 4.
- Tổng là 20, độ chênh tuyệt đối là 12.
@Các tình huống đúng và sai
|Mô hình A|B đúng|B sai|Tổng
|A đúng|65|16|81
|A sai|4|15|19
|Tổng|69|31|100
:Tính McNemar hiệu chỉnh
- Hiệu chỉnh liên tục bằng cách trừ 1 trước khi bình phương.
- ~\chi^2=\dfrac{(\lvert b-c\rvert-1)^2}{b+c}~ nên kết quả là (12 − 1)²/20 = 121/20 = 6,05.

#192
:Xác định dự đoán mới
- Hạ ngưỡng từ 0,8 xuống 0,5 giữ nguyên mọi dự đoán dương cũ và thêm các mẫu có điểm trong [0,5; 0,8).
- Số dự đoán dương không giảm.
:Kiểm tra TPR và FPR
=TPR=\frac{TP}{TP+FN},\quad FPR=\frac{FP}{FP+TN}
- TP và FP chỉ có thể tăng hoặc giữ nguyên.
- TPR = TP/số dương thật và FPR = FP/số âm thật có mẫu số cố định nên đều không giảm.
:Tìm phản ví dụ cho precision
- Precision = TP/(TP + FP) có mẫu số thay đổi.
- Ví dụ nếu đang đúng 4/5 dự đoán dương và thêm 3 dương giả, precision giảm từ 80% xuống 4/8 = 50%.

#193
:Điều chỉnh mẫu số
=P(v\mid C)=\frac{n_{v,C}+1}{n_C+K}
- Có 3 mức nên Laplace cộng 1 làm mẫu số tăng từ 6 lên 6 + 3 = 9.
:Tăng số đếm từng mức
- Tăng từng số đếm thêm 1.
- Ba mức a, b, c có số đếm mới lần lượt là 5, 3 và 1.
:Chuẩn hóa và kiểm tra
- Chia cho 9 được P(a∣C) = 5/9, P(b∣C) = 3/9 = 1/3 và P(c∣C) = 1/9.
- Tổng là 9/9 = 1.

#194
:Tính độ lệch tuyệt đối
- Tính trị tuyệt đối của hiệu từng tọa độ, được 2 và 3.
:Cộng lũy thừa bậc ba
- Với Minkowski bậc 3, nâng mỗi độ lệch lên lũy thừa 3 rồi cộng.
- Ta được 2³ + 3³ = 8 + 27 = 35.
:Lấy căn tương ứng
- Lấy căn bậc 3 để thu được ~d_3=\sqrt[3]{35}\approx3{,}27~.
%minkowski

#195
:Đếm vị trí khác nhau
- Hai vector khác nhau ở vị trí 2 và 3 nên Hamming bằng 2.
- Manhattan bằng tổng độ lệch tuyệt đối 0 + 1 + 1 + 0 + 0 = 2.
:Tính giao và hợp
- Các vị trí có giá trị 1 là {1, 3} và {1, 2}.
- Giao có 1 phần tử, hợp có 3 phần tử.
- Hai vị trí cùng 0 không thuộc hợp.
:Tính Jaccard và khoảng cách
=d_J=1-\frac{\lvert X\cap Y\rvert}{\lvert X\cup Y\rvert}
- Độ tương tự Jaccard là 1/3.
- Khoảng cách Jaccard bằng 1 − 1/3 = 2/3.
%binary

#196
:Chọn khoảng cách tới tâm gần nhất
=x^*=\arg\max_x\min_{c\in C}d(x,c)
- Với mỗi ứng viên x, lấy khoảng cách nhỏ hơn trong hai khoảng đến tâm 0 và tâm 12.
:Tính cho từng ứng viên
- Điểm 2 có min(2, 10) = 2.
- Điểm 5 có min(5, 7) = 5.
- Điểm 9 có min(9, 3) = 3.
:Chọn khoảng cách lớn nhất
- Chọn giá trị lớn nhất trong các khoảng cách vừa tính.
- max(2, 5, 3) = 5 nên chọn điểm 5.
%qfar

#197
:Xác định quy tắc hợp nhất
- Ban đầu 6 điểm tạo thành 6 cụm đơn.
- Mỗi lần ghép hai cụm làm số cụm giảm 1.
:Đếm lần ghép dưới đường cắt
- Dưới đường cắt ở 5 chỉ có các lần ghép tại 1, 2, 4.
- Hai lần ở 7 và 9 nằm trên đường cắt.
:Tính số cụm còn lại
- Sau 3 lần ghép còn 6 − 3 = 3 cụm.

#198
:Tính Intra
- Trung bình khoảng cách cùng cụm là Intra = (1 + 2 + 3)/3 = 2.
:Tính Inter
- Trung bình khoảng cách khác cụm là Inter = (6 + 10)/2 = 8.
:Lấy tỷ số
=Q=\frac{\mathrm{Intra}}{\mathrm{Inter}}
- Chia hai trung bình theo thứ tự đề yêu cầu, Intra/Inter = 2/8 = 0,25.

#199
:Tính đóng góp từng thành phần
- Nhân trọng số trộn với mật độ tại x của từng thành phần.
- Thành phần đầu cho 0,25 × 0,6 = 0,15, thành phần sau cho 0,75 × 0,2 = 0,15.
:Tính mật độ tổng
- Mật độ hỗn hợp tại x là tổng hai tích, bằng 0,15 + 0,15 = 0,30.
:Chuẩn hóa trách nhiệm
=\gamma_1(x)=\frac{\pi_1 f_1(x)}{\sum_j\pi_j f_j(x)}
- Trách nhiệm của thành phần đầu bằng phần đóng góp của nó chia mật độ hỗn hợp.
- Ta được 0,15/0,30 = 0,5.

#200
:Tính tâm trung bình
- Tâm trung bình là (0 + 2 + 10)/3 = 4.
:Tính bán kính
=r=\max_{x\in C}\lvert x-\mu\rvert
- Khoảng cách tuyệt đối từ 0, 2, 10 đến tâm 4 lần lượt là 4, 2, 6.
- Bán kính là max(4, 2, 6) = 6.
:Tính đường kính
=\Delta=\max_{x,y\in C}\lvert x-y\rvert
- Đường kính lấy khoảng cách lớn nhất giữa hai điểm trong cụm.
- Trên trục số, lấy hai đầu mút được 10 − 0 = 10.
%qfour

#201
:Lấy mẫu điểm thật
- Lấy mẫu các điểm thật.
- Với mỗi điểm thật, tìm điểm thật khác gần nhất để tránh khoảng cách tự thân bằng 0.
- Gọi tổng các khoảng cách là W.
:Sinh và đo điểm giả
- Sinh cùng số điểm giả theo phân phối đều trên miền từng chiều.
- Với mỗi điểm giả, tìm điểm gần nhất trong tập thật.
- Gọi tổng khoảng cách là U.
:Ghép công thức Hopkins
- Theo quy ước của đề, tính ~H=\dfrac{U}{U+W}~.
- Cả hai nhóm đều dùng tập thật làm tập tham chiếu.

#202
:Cập nhật hai tâm
- Tâm mới của hai cụm là (0 + 2)/2 = 1 và (6 + 8)/2 = 7.
:Đánh giá SSQ
=SSQ=\sum_j\sum_{x\in C_j}(x-\mu_j)^2
- Mỗi điểm cách tâm cụm mình 1 đơn vị.
- SSQ bằng tổng bình phương khoảng cách, tức 1² + 1² + 1² + 1² = 4.
:Kiểm tra hội tụ
- Biên phân chia là (1 + 7)/2 = 4.
- Hai điểm 0, 2 vẫn bên trái và 6, 8 bên phải nên không điểm nào đổi cụm.
%qtwo

#203
:Kiểm tra mật độ
=\lvert N_\varepsilon(p)\rvert\ge\mathrm{MinPts}>\lvert N_\varepsilon(q)\rvert
- Kiểm tra điều kiện điểm lõi.
- Lân cận p có ít nhất MinPts điểm, còn q là điểm biên nên có ít hơn MinPts.
:Xét từng chiều đạt trực tiếp
- Do q nằm trong bán kính ε của lõi p nên có thể đi trực tiếp từ p đến q theo mật độ.
- Chiều ngược lại đòi hỏi q là lõi nên không hợp lệ.
:Tìm điểm xuất phát chung
- Chọn p làm điểm xuất phát chung.
- Từ p đạt được chính p và đạt được q nên p và q liên thông mật độ.

#204
:Tính hai lần giảm đầu
=\Delta_k=SSQ(k)-SSQ(k+1)
- Lấy SSQ cũ trừ SSQ mới sau mỗi lần tăng k.
- Hai lần đầu giảm 500 − 260 = 240 và 260 − 120 = 140.
:Xác định điểm khuỷu
- Hai lần tiếp theo giảm 120 − 110 = 10 và 110 − 105 = 5.
- Mức cải thiện giảm mạnh sau k = 3 nên đây là điểm khuỷu.
:So với SSQ nhỏ nhất
- Nếu chỉ tìm SSQ thấp nhất, giá trị nhỏ nhất là 105 tại k = 5.
- Quy tắc khuỷu còn xét mức cải thiện khi tăng k.
%elbow5

#205
:Đặt điều kiện đếm
- Tập AB xuất hiện khi giao dịch chứa đồng thời A và B, kể cả khi có thêm mục C.
:Tìm các giỏ thỏa mãn
- Trong 6 giao dịch, các vị trí 1, 2, 5, 6 thỏa điều kiện.
- Số đếm là 4.
:Tính support tương đối
=s(AB)=\frac{n(AB)}N
- Độ hỗ trợ tương đối bằng số đếm chia tổng giao dịch, tức 4/6 = 2/3 ≈ 66,67%.

#206
:Chọn tiền tố
^fp ABX:3 ACX:2 BX|Hai đường có B dẫn đến các nút X với số đếm 3 và 1.
- Đã cố định hậu tố X nên để đếm BX cần tìm mọi đường tiền tố có B.
:Lấy số đếm tại hậu tố
- Đường AB chứa B và đóng góp 3.
- Đường AC không có B nên đóng góp 0.
- Đường B đóng góp 1.
:Cộng số lần xuất hiện
- Cộng số đếm tại các nút X tương ứng được 3 + 0 + 1 = 4 giao dịch chứa BX.

#207
:Giữ nguyên tập hợp hai vế
=c(T\to F\setminus T)=\frac{n(F)}{n(T)}
- Với tiền đề T và hợp hai vế cố định F, confidence bằng sup(F)/sup(T).
- Đề cho sup(F)/sup(ABC) < minconf.
:So sánh mẫu số
- Mọi giao dịch chứa ABC đều chứa AB và A.
- Vì vậy sup(A) ≥ sup(AB) ≥ sup(ABC).
:Suy ra giới hạn confidence
- Giữ tử số và tăng mẫu số chỉ làm tỷ số giảm hoặc giữ nguyên.
- AB → CD và A → BCD đều trượt ngưỡng.
- Không suy ra điều tương tự cho ABD hay BCD.

#208
:Đổi tần số thành xác suất
- Chia số đếm cho 1.000 được P(A) = 0,5, P(B) = 0,4 và P(AB) = 0,1.
:Tính confidence và lift
=L=\frac{P(B\mid A)}{P(B)}
- Confidence của A → B bằng 100/500 = 0,2.
- Lift bằng 0,2/0,4 = 0,5.
:Đối chiếu kỳ vọng độc lập
- Nếu độc lập, kỳ vọng có 1.000 × 0,5 × 0,4 = 200 giỏ chung.
- Thực tế chỉ có 100.
- Leverage = 0,1 − 0,5 × 0,4 = −0,1.

#209
:Kiểm tra tập lớn nhất
- Một tập phổ biến là cực đại khi không có tập phổ biến lớn hơn chứa nó.
- ABC là bộ ba duy nhất và không có bộ bốn, nên ABC cực đại.
:Xét tập hai mục
- Loại AB, AC, BC vì đều nằm trong ABC.
- Cặp AD không nằm trong ABC hay bộ lớn hơn nào nên cũng cực đại.
:Đếm tập cực đại
- Mỗi tập đơn đều thuộc ABC hoặc AD.
- Kết quả còn đúng 2 tập cực đại là ABC và AD.

#210
:Tính xác suất hợp và Jaccard
- Trừ phần giao bị đếm hai lần.
- P(A ∪ B) = 0,3 + 0,5 − 0,2 = 0,6.
- Jaccard bằng xác suất giao chia xác suất hợp, tức 0,2/0,6 = 1/3.
:Tính confidence hai chiều
- Chia xác suất giao cho xác suất tiền đề.
- Confidence của A → B là 0,2/0,3 = 2/3, của B → A là 0,2/0,5 = 0,4.
:Tính conviction
- Conviction của A → B bằng ~\dfrac{1-P(B)}{1-P(B\mid A)}~.
- Thay số được (1 − 0,5)/(1 − 2/3) = 1,5.

#211
:Tính các tích có dấu
- Nhân trọng số với độ lệch của từng láng giềng.
- Hai tích là 0,6 × 1 = 0,6 và (−0,4) × (−1) = 0,4.
:Lấy trị tuyệt đối ở mẫu số
=\Delta=\frac{\sum_v w_v(r_{vi}-\mu_v)}{\sum_v\lvert w_v\rvert}
- Chia tổng hai tích cho tổng trị tuyệt đối trọng số.
- Độ hiệu chỉnh bằng (0,6 + 0,4)/(0,6 + 0,4) = 1.
:Cộng trung bình người dùng
- Cộng vào trung bình của người dùng u được 4 + 1 = 5.

#212
:Chọn các chiều giữ lại
- Xếp các giá trị kỳ dị theo thứ tự giảm dần 9, 4, 3.
- Giữ hai giá trị đầu nên chỉ bỏ giá trị 3.
:Áp dụng công thức sai số
- Bình phương chuẩn Frobenius của phần sai số bằng ~\sum_{j>k}\sigma_j^2~ với k là số chiều giữ lại.
:Thay giá trị kỳ dị bị bỏ
- Với k = 2, tổng chỉ có một hạng là 3² = 9.
- Đề hỏi bình phương chuẩn nên dừng ở 9.

#213
:Nhận diện quy tắc chuyển mô hình
- Hệ thống chọn một trong hai mô hình theo điều kiện về số tương tác.
- Không có bước cộng điểm hay chuyển ứng viên giữa hai mô hình.
:Kiểm tra hai phía của ngưỡng
- Với 4 tương tác hệ dùng nội dung, với 5 tương tác chuyển sang CF.
- Tại mỗi thời điểm chỉ một mô hình tạo danh sách, nên đây là switching hybrid.

#214
:Tính phần đường dài hai
=K_\ell=n_\ell\beta^\ell
- Mỗi đường đi độ dài ℓ đóng góp β mũ ℓ.
- Với 2 đường dài 2, phần đóng góp bằng 2 × 0,1² = 0,02.
:Tính phần đường dài ba
- Với 3 đường dài 3, phần đóng góp bằng 3 × 0,1³ = 0,003.
:Cộng hai đóng góp
- Chỉ cộng hai độ dài được yêu cầu.
- Tổng là 0,02 + 0,003 = 0,023.

#215
:Tính tích vô hướng
- Hai cột đã trừ trung bình người dùng.
- Tích vô hướng bằng 1 × (−2) + 0 × 0 + (−1) × 2 = −4.
:Tính hai độ dài
- Độ dài cột thứ nhất là √(1 + 0 + 1) = √2, cột thứ hai là √(4 + 0 + 4) = √8.
- Tích độ dài bằng √16 = 4.
:Tính adjusted cosine
=\mathrm{sim}(x,y)=\frac{x^\top y}{\lVert x\rVert\lVert y\rVert}
- Adjusted cosine bằng tích vô hướng chia tích độ dài, tức −4/4 = −1.
- Hai vector ngược hướng.
%opposite

#216
:Tính CTR mỗi nhóm
- CTR bằng số lượt nhấp chia số lượt hiển thị.
- Nhóm A có 120/3.000 = 4%, nhóm B có 150/3.000 = 5%.
:Tìm chênh lệch tuyệt đối
- Lấy 5% trừ 4% được chênh lệch tuyệt đối 1 điểm phần trăm.
:Tính mức tăng tương đối
=g=\frac{CTR_B-CTR_A}{CTR_A}
- Mức tăng tương đối lấy nhóm A làm gốc.
- Tính (0,05 − 0,04)/0,04 = 0,25 = 25%.

#217
:Tính tổng z có trọng số
- Tính tổng z-score có trọng số.
- 0,8 × 1 + 0,2 × (−0,5) = 0,8 − 0,1 = 0,7.
:Chuẩn hóa tổng trọng số
- Tổng trị tuyệt đối trọng số là 0,8 + 0,2 = 1 nên giá trị chuẩn hóa dự đoán bằng 0,7/1 = 0,7.
:Đổi về thang ban đầu
- Đổi về thang điểm của người dùng theo ~\hat r=\mu+\sigma\hat z~.
- Thay số được 3 + 1,5 × 0,7 = 3 + 1,05 = 4,05.

#218
:Tính dự đoán và sai số cũ
- Tính dự đoán cũ pq = 2 × 1 = 2.
- Sai số e = 3 − 2 = 1.
:Cập nhật p bằng q cũ
- Vì λ = 0 nên cập nhật ~p'=p+\alpha e q~.
- Thay số được 2 + 0,1 × 1 × 1 = 2,1.
:Cập nhật q bằng p cũ
- Dùng p cũ trong ~q'=q+\alpha e p~.
- Kết quả là 1 + 0,1 × 1 × 2 = 1,2.
- Dùng nhầm p mới sẽ ra 1,21.

#219
:Đếm cặp đảo
- Có 4 × 3/2 = 6 cặp.
- So sánh hai thứ tự thấy A với B và C với D đổi chỗ, tức 2 cặp nghịch và 6 − 2 = 4 cặp thuận.
:Tính Kendall
- Kendall τ-a bằng số cặp thuận trừ số cặp nghịch rồi chia tổng cặp, được (4 − 2)/6 = 1/3.
:Lập chênh lệch hạng
- Theo thứ tự A, B, C, D, hạng dự đoán là (2, 1, 4, 3).
- Hạng thật trừ hạng dự đoán là (−1, 1, −1, 1).
- Tổng bình phương bằng 4.
@Đối chiếu theo mã mục
|Mục|Hạng thật|Hạng dự đoán|~d_i~|~d_i^2~
|A|1|2|−1|1
|B|2|1|1|1
|C|3|4|−1|1
|D|4|3|1|1
:Tính Spearman
- Không có hạng trùng nên dùng ~\rho_s=1-\dfrac{6\sum d_i^2}{n(n^2-1)}~.
- Thay n = 4 được 1 − (6 × 4)/(4 × 15) = 0,6.
%twoSwaps

#220
:Xác định thời điểm chốt dữ liệu
- Tách theo thời gian mô phỏng thông tin thật sự có khi ra quyết định.
- Tính hồ sơ từ cả tháng cần dự báo sẽ đưa hành vi tương lai vào đầu vào.
:Kiểm tra từng nguồn thông tin
- Dùng giai đoạn trước tháng 12 để chọn tham số, tính đặc trưng tới mốc dự báo và giữ giao dịch tháng 12 để kiểm thử.
- Hồ sơ tính đến hết tháng 12 sẽ chứa thông tin tương lai.

#221
:Xác định đơn vị quan sát
- Một lượt mượn là một giao dịch, mỗi mã sách là một mục.
:Đối chiếu với mục tiêu
- Cần tìm các mục thường xuất hiện cùng nhau. Không có nhãn độc giả hay đại lượng tương lai cần dự báo.

#222
:Làm rõ giá trị kinh doanh
- Chi phí can thiệp và tiêu chí thành công giúp đánh giá việc dự báo có đáng thực hiện hay không.
:Phân biệt với thao tác kỹ thuật
- Mã hóa khu vực thuộc chuẩn bị dữ liệu. Huấn luyện cây thuộc xây dựng mô hình.

#223
:Khôi phục tổng điểm
- Hai lớp có tổng điểm lần lượt là 12 × 7 = 84 và 18 × 8,5 = 153.
:Chia cho tổng số sinh viên
- Trung bình chung là (84 + 153)/30 = 7,9. Lấy trung bình đều hai lớp sẽ bỏ qua chênh lệch sĩ số.

#224
:Tính tỷ lệ cột
- Cột thứ ba chiếm 80/200 = 0,4 tổng số quan sát.
:Tính phần đóng góp của ô
- Tần số kỳ vọng là 45 × 0,4 = 18. Đóng góp của ô là (24 − 18)²/18 = 36/18 = 2.

#225
:Kiểm tra vị trí và tần số
- Giá trị thứ ba vẫn là 2. Số 2 cũng vẫn là giá trị duy nhất xuất hiện hai lần.
:Kiểm tra các đại lượng phụ thuộc cực đại
- Trung bình tăng 50/5 = 10. Khoảng biến thiên tăng từ 9 lên 59.

#226
:Đọc đường chéo và ngoài đường chéo
- Hai phương sai là 9 và 4, nên độ lệch chuẩn là 3 và 2. Hai ô ngoài đường chéo cùng bằng −3.
:Chuẩn hóa hiệp phương sai
- Hệ số Pearson là −3/(3 × 2) = −0,5.

#227
:Gán hạng sau khi sắp xếp
- Số 3 đứng đầu, hai số 8 chia nhau hạng 2 và 3 nên cùng nhận 2,5. Số 12 nhận hạng 4.
:Trả hạng về đúng vị trí
- Dãy hạng là (2,5; 1; 2,5; 4), tổng bằng 10. Khi có đồng hạng, tính Spearman bằng Pearson trên các hạng.

#228
:Tìm tỷ số giữa hai mốc
- Tỷ số hai đầu là 162/2 = 81. Căn bậc bốn của 81 bằng 3.
:Đi từ cận dưới
- Mốc đầu là 2 × 3 = 6. Mốc thứ hai là 6 × 3 = 18.

#229
:Kiểm tra điều kiện nghiêm ngặt
- Trị tuyệt đối lớn nhất là 100. Chia cho 100 vẫn cho trị tuyệt đối bằng 1 ở đầu âm.
:Dùng cùng thang chia cho cả cột
- Cần j = 3. Khi đó 42/1.000 = 0,042.

#230
:Chuẩn hóa theo độ lệch chuẩn
- Z-score là (68 − 40)/8 = 3,5.
:Đổi thang theo hai cực trị
- Kết quả là (68 − 20)/(60 − 20) = 1,2. Cắt ngưỡng là một thao tác riêng.

#231
:Tìm tỷ lệ lấy mẫu
- Tổng thể có 1.000 người. Tỷ lệ lấy mẫu chung là 60/1.000 = 6%.
:Phân bổ theo kích thước tầng
- Nhân từng kích thước với 6% được 9, 15 và 36 người. Tổng bằng 60.

#232
:Tính tích vô hướng
- Với điểm (x, y), phép chiếu lên v cho 0 × x + 1 × y = y. Ba giá trị là 4, 1 và −5.
:Kiểm tra trung bình và kích thước
- Tổng là 0 nên trung bình bằng 0. Ba điểm trên một trục tạo ma trận 3 × 1.

#233
:Tính xác suất đồng thời
- Thư rác chứa T chiếm 0,2 × 0,6 = 0,12. Thư thường chứa T chiếm 0,8 × 0,05 = 0,04.
:Điều kiện hóa theo T
- Tổng tỷ lệ có T là 0,16. Trong nhóm đó, tỷ lệ thư rác bằng 0,12/0,16 = 75%.

#234
:Tính Gini trước và sau tách
- Gini cha là 1 − 0,6² − 0,4² = 0,48. Nút thuần có Gini bằng 0. Nút còn lại có 40 dương và 40 âm nên Gini bằng 0,5.
:Áp dụng trọng số kích thước
- Gini sau tách là 0,2 × 0 + 0,8 × 0,5 = 0,4. Mức giảm bằng 0,48 − 0,4 = 0,08.

#235
:Tính gradient theo hệ số
- Đạo hàm cho một mẫu là (y − p)x = (0 − 0,8) × 3 = −2,4.
:Cập nhật theo chiều tăng
- Hệ số mới là 0,5 + 0,1 × (−2,4) = 0,26.

#236
:Tính ba diện tích hình thang
- Đoạn đầu cho 0,2 × 0,7/2 = 0,07. Đoạn giữa cho 0,4 × 1,6/2 = 0,32. Đoạn cuối cho 0,4 × 1,9/2 = 0,38.
:Cộng trên toàn miền FPR
- AUC bằng 0,07 + 0,32 + 0,38 = 0,77.

#237
:Tính thông tin của phép chia
- Mỗi nhánh có 20/80 = 0,25 số mẫu. Bốn nhánh đều nhau cho SplitInfo bằng log₂ 4 = 2 bit.
:Chuẩn hóa gain
- Gain ratio bằng 0,5/2 = 0,25.

#238
:Đếm số phiếu
- B nhận 2 phiếu và A nhận 1 phiếu nên B thắng khi trọng số bằng nhau.
:Tính lại với trọng số 1/d
- A nhận 1 điểm. B nhận 1/2 + 1/4 = 0,75 điểm nên A thắng.

#239
:Xét sự kiện vắng mặt
- Mỗi lượt bỏ qua quan sát với xác suất 3/4. Cả bốn lượt bỏ qua có xác suất (3/4)⁴ = 81/256.
:Phân biệt kỳ vọng và xác suất
- Số lần xuất hiện kỳ vọng là 4 × 1/4 = 1. Xác suất xuất hiện ít nhất một lần chỉ là 175/256.

#240
:Tính riêng từng lớp
- Precision của A là 8/10 = 0,8 và của B là 45/90 = 0,5.
:So sánh hai cách gộp
- Macro bằng (0,8 + 0,5)/2 = 0,65. Micro bằng (8 + 45)/(10 + 90) = 0,53.

#241
:Chọn đúng mẫu số
- Precision bằng 24/30, recall bằng 24/40 và độ đặc hiệu bằng 54/60.
:Tính trung bình điều hòa
- F1 bằng 48/(48 + 6 + 16) = 48/70 ≈ 0,686. Giá trị 0,7 là trung bình cộng của precision và recall.

#242
:Chuẩn hóa ba điểm
- Lấy mũ được 2, 3, 5 với tổng 10. Ba xác suất là 0,2, 0,3 và 0,5 nên lớp thứ ba thắng.
:Dùng nhãn thật
- Log hợp lý lấy log xác suất lớp thứ hai là ln 0,3. Đạo hàm theo logit lớp thật bằng 1 − 0,3 = 0,7.

#243
:Tính biến thiên lần đầu
- Trung bình là (0,06 + 0,02)/2 = 0,04. Tổng bình phương hai độ lệch bằng 2 × 0,02² = 0,0008.
:Lấy căn trước khi chia
- Mẫu số là căn bậc hai của 0,0045/5, tức 0,03. Do đó t = 0,06/0,03 = 2.

#244
:Tìm cách biến đổi
- Chèn y ở đầu để được yabc rồi thay c bằng d. Tổng chi phí là 2.
:Loại khả năng chỉ cần một bước
- Độ dài tăng 1 nên nếu chỉ dùng một bước thì phải chèn. Chèn không thể làm mất chữ c, vì vậy cần ít nhất hai bước.

#245
:Loại thuộc tính không so sánh được
- Trọng số 0 loại thuộc tính cuối khỏi cả tử và mẫu. Tổng trọng số còn lại bằng 1 + 3 = 4.
:Tính trung bình có trọng số
- Tử số bằng 1 × 0,2 + 3 × 0,8 = 2,6. Kết quả là 2,6/4 = 0,65.

#246
:Đếm trọng số theo số điểm
- Mỗi điểm trong A và B đều được ghép với cùng số điểm của C. Vì vậy hai khoảng cách có trọng số theo tỷ lệ 2 và 3.
:Tính khoảng cách sau gộp
- Kết quả là (2 × 8 + 3 × 3)/(2 + 3) = 25/5 = 5.

#247
:Lập các lân cận đóng
- Điểm 0 có hai điểm trong lân cận. Điểm 1 có ba điểm 0, 1, 2. Điểm 2 có hai điểm. Điểm 5 chỉ có chính nó.
:Áp dụng ngưỡng
- Chỉ điểm 1 đạt ngưỡng ít nhất ba điểm.

#248
:Tách khoảng cách trong và ngoài cụm
- Trong cụm có a = (3 + 5)/2 = 4. Cụm khác gần nhất cho b = min(2, 6) = 2.
:Chuẩn hóa chênh lệch
- Silhouette là (b − a)/max(a, b) = (2 − 4)/4 = −0,5.

#249
:Tính số mẫu hiệu dụng
- Tổng xác suất hậu nghiệm bằng 0,25 + 0,5 + 0,75 = 1,5.
:Tính trung bình có trọng số
- Tử số là 0 × 0,25 + 4 × 0,5 + 8 × 0,75 = 8. Trung bình mới bằng 8/1,5 = 16/3.

#250
:Tính xác suất từng ô
- Hai ô có xác suất 0,5 và hai ô có xác suất 0. Ô rỗng đóng góp 0. Hai ô còn lại cùng đóng góp 0,5 bit.
:Chuẩn hóa theo số ô
- Entropy là 1 bit. Cực đại bằng log₂ 4 = 2 bit nên entropy chuẩn hóa là 1/2.

#251
:Tìm cặp xa nhất
- Ba cạnh có độ dài 3, 4 và 5 theo định lý Pythagore. Đường kính là 5.
:So sánh ba ứng viên
- Tổng khoảng cách lần lượt là 7, 8 và 9. Điểm (0, 0) đạt giá trị nhỏ nhất là 7.

#252
:Chọn các cặp liên cụm
- Chỉ hai khoảng cách 6 và 5 nối cụm mới với C. Khoảng cách 2 nằm trong cụm mới.
:Áp dụng từng quy tắc
- Single lấy nhỏ nhất là 5, complete lấy lớn nhất là 6 và average bằng (6 + 5)/2 = 5,5.

#253
:Tính tâm và sai số
- Trung bình hai cụm là 2 và 10. Cụm đầu đóng góp 4 + 0 + 4 = 8, cụm sau đóng góp 0.
:Kiểm tra bước gán
- Ranh giới giữa hai tâm là 6. Các điểm 0, 2, 4 đều bên trái và 10 bên phải nên không điểm nào đổi cụm.

#254
:Dùng tổng xác suất hậu nghiệm trên mỗi mẫu
- Thành phần thứ hai nhận 0,1, 0,3, 0,7 và 0,9. Ở mẫu thứ ba, 0,7 lớn hơn 0,3.
:Cộng theo từng thành phần
- Mỗi thành phần có số mẫu hiệu dụng bằng 2 nên trọng số mới đều bằng 2/4 = 0,5.

#255
:Đổi tỷ lệ sang số đếm
- Ngưỡng theo số đếm là 37 × 0,15 = 5,55.
:Chọn số nguyên thỏa điều kiện
- Cần làm tròn lên thành 6. Với 5 giao dịch, tỷ lệ chỉ khoảng 13,51%.

#256
:Đếm luật dùng đúng hai mục
- Có 3 cách chọn một cặp và 2 hướng cho mỗi cặp, được 6 luật.
:Đếm luật dùng cả ba mục
- Chọn một tập con khác rỗng và khác toàn tập làm vế trái có 2³ − 2 = 6 cách. Tổng hai nhóm là 12.

#257
:Giao các tập mã giao dịch
- AB xuất hiện ở 2, 4, 6. AC và ABC đều chỉ xuất hiện ở 2, 4 nên không đạt ngưỡng 3.
:Điều kiện hóa theo AB
- Trong ba giao dịch chứa AB có hai giao dịch chứa thêm C. Confidence là 2/3 dù ABC chưa phổ biến.

#258
:Tính các tỷ lệ
- Trà chiếm 0,4, bánh chiếm 0,25, cả hai chiếm 0,1. Confidence của bánh → trà là 20/50 = 0,4.
:Đối chiếu với mức độc lập
- Tích 0,4 × 0,25 bằng 0,1. Lift bằng 0,1/0,1 = 1 và leverage bằng 0,1 − 0,1 = 0.

#259
:Đếm các tập liên quan
- ABC và C đều xuất hiện 2 lần. B và AB đều xuất hiện 3 lần.
:Xét tập cha thực sự
- ABC phổ biến và không có tập lớn hơn. AB đóng vì thêm C làm giảm số đếm. B không đóng vì thêm A vẫn giữ số đếm 3.

#260
:Kiểm tra mọi tập con hai mục
- ABC có AB, AC, BC. ACD có AC, AD, CD. Cả hai qua bước tỉa. ABD thiếu BD nên bị loại.
:Phân biệt ứng viên với tập phổ biến
- Các cặp có thể đạt ngưỡng ở những giao dịch khác nhau. Vẫn cần đếm số lần xuất hiện của ABC.

#261
:Lọc ứng viên trước khi xếp hạng
- Mục A đã xem nên không tham gia danh sách dù có điểm cao nhất.
:Sắp xếp phần còn lại
- Thứ tự là C với 4,8, D với 4,5 rồi B với 4,2. Hai vị trí đầu là C và D.

#262
:Cộng điểm theo trọng số
- Tử số là 0,2 × 5 + 0,6 × 2 = 2,2.
:Chuẩn hóa theo trọng số
- Tổng trị tuyệt đối trọng số là 0,8. Dự đoán bằng 2,2/0,8 = 2,75.

#263
:Chuẩn hóa thành xác suất
- Tổng điểm số là 10 nên xác suất ba mức là 0,2, 0,3 và 0,5.
:Tính trung bình có trọng số
- Kỳ vọng bằng 1 × 0,2 + 3 × 0,3 + 5 × 0,5 = 3,6. Chọn mức có xác suất lớn nhất sẽ cho 5.

#264
:Tính phần điểm vượt ngưỡng
- Lợi ích trước khi giảm theo hạng là 5 − 2 = 3.
:Đếm số lần giảm một nửa
- Từ hạng 1 xuống hạng 5 là 4 bậc, tương ứng hai lần giảm một nửa. Đóng góp là 3/4 = 0,75.

#265
:Đếm ô thay vì đếm sự kiện
- Có 40 × 25 = 1.000 ô. Số ô đã biết là 120 − 20 = 100.
:Tính hai tỷ lệ
- Mật độ là 100/1.000 = 10%. Còn 900 ô trống nên độ thưa là 90%.

#266
:Áp dụng giới hạn trên số mục chung
- Với 4 mục, hệ số là 4/10 = 0,4. Với 20 mục, hệ số bị chặn ở 10/10 = 1.
:Nhân với độ tương tự
- Trọng số hiện tại là 0,75 × 0,4 = 0,3. Khi có 20 mục chung và Pearson giữ nguyên, trọng số là 0,75.

#267
:Chia cho tổng trọng số đi ra
- Tổng là 10. Xác suất đến B, C và D lần lượt bằng 0,2, 0,3 và 0,5.
:Gộp hai đích khác nhau
- Trong một bước chỉ đến một đích. Xác suất đến B hoặc C bằng 0,2 + 0,3 = 0,5.

#268
:Lấy hợp để tính độ phủ
- Hai danh sách chứa bốn mục khác nhau A, B, C, D. Độ phủ bằng 4/8 = 50%.
:Lấy giao để đánh giá cá nhân
- Người thứ nhất nhận đúng A và C. Chia 2 cho 3 gợi ý được precision, chia 2 cho 4 mục liên quan được recall.

#269
:Tính hai thành phần
- Mức nền là 3 + 0,4 − 0,2 = 3,2. Tích vô hướng bằng 1 × 0,5 + 2 × (−0,1) = 0,3.
:Cộng và đối chiếu điểm thật
- Dự đoán bằng 3,2 + 0,3 = 3,5. Sai số bằng 4 − 3,5 = 0,5.

#270
:Tính hai loại sai số
- Tổng trị tuyệt đối là 4, tổng bình phương là 6. MAE bằng 4/4 = 1 và RMSE bằng √(6/4) = √1,5.
:Chia cho độ rộng thang đo
- Độ rộng là 5 − 1 = 4. Hai sai số chuẩn hóa là 1/4 và √1,5 chia cho 4.
`).map(item=>[Number(item.key)-1,item]))
