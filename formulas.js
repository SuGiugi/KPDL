// Khóa chương và trang slide. Mỗi dòng gồm bối cảnh, các ký hiệu, câu hỏi và lời giải thích.
const guides=new Map(String.raw`
1:50–58|Một lớp có ba điểm 6, 8, 10. Bài cuối có trọng số gấp đôi.|Quan sát ~x_i~:Điểm thứ i. Có ~n=3~ điểm, nên trung bình thường là 24/3 = 8.|Trọng số ~w_i~:Mức đóng góp của từng điểm. Với (1, 1, 2), tổng trọng số bằng 4, điểm có trọng số là (6 + 8 + 20)/4 = 8,5.|Hai cực trị:Midrange chỉ dùng 6 và 10, nên bằng 8.|Vì sao phải chia cho tổng trọng số?|Điểm cuối góp hai lần. Tổng 34 tương ứng bốn phần điểm, dù chỉ có ba bài.
1:60–75, 100|Xét thời gian chờ 2, 4, 4, 5, 6, 7, 21 phút.|Tứ phân vị ~Q_1,Q_3~:Bỏ số giữa khi chia đôi, lấy trung vị từng nửa được 4 và 7. Khoảng giữa là IQR = 3.|Hàng rào ~L,U~:Hai mốc −0,5 và 11,5 dùng để phát hiện ngoại lệ. Điểm 21 nằm ngoài hàng rào.|Phương sai ~\sigma^2,s^2~:Tổng bình phương độ lệch quanh trung bình 7 là 244. Chia cho 7 khi mô tả cả dãy, chia cho 6 khi ước lượng phương sai tổng thể theo mẫu hiệu chỉnh.|Vì sao lấy căn phương sai?|Phương sai mang đơn vị phút bình phương. Độ lệch chuẩn ~\sqrt{244/7}\approx5{,}90~ trở lại đơn vị phút.
1:78–85, 98, 101–103|Ba người học 1, 2, 3 giờ và đạt điểm 6, 4, 2.|Độ lệch ~d_x,d_y~:Trừ trung bình từng cột được (−1, 0, 1) và (2, 0, −2).|Hiệp phương sai mẫu:Tổng tích độ lệch bằng −4. Chia cho ~n-1=2~ được −2.|Pearson ~r~:Chia hiệp phương sai cho tích hai độ lệch chuẩn ~s_xs_y=1\times2~ được −1.|Ma trận ~S~:Mỗi cột của ~X_c~ đã được trừ trung bình. Đường chéo S chứa phương sai, các ô khác chứa hiệp phương sai.|Vì sao chuẩn hóa?|Đổi giờ sang phút làm hiệp phương sai tăng 60 lần về độ lớn. Pearson vẫn bằng −1 vì độ lệch chuẩn của cột giờ cũng tăng 60 lần.
1:87–88|Hai giám khảo xếp bốn bài theo hai dãy hạng (1, 2, 3, 4) và (1, 3, 2, 4).|Hạng ~R_X,R_Y~:Mỗi vị trí phải chỉ cùng một bài ở cả hai dãy.|Hiệu ~d_i~:Lấy hạng thứ nhất trừ hạng thứ hai. Tổng bình phương hiệu là 0 + 1 + 1 + 0 = 2.|Cỡ mẫu ~n~:Có bốn bài, nên ~\rho_s=1-12/60=0{,}8~.|Khi hai bài bằng điểm thì sao?|Lấy trung bình các hạng bị trùng, rồi tính Pearson trên hai dãy hạng. Công thức hiệu hạng rút gọn giả định không có đồng hạng.
1:90–96, 104|Trong 800 sinh viên có 230 người học Toán và 445 người thích chơi game.|Quan sát ~O_{ij}~:Số người thực đếm tại giao của hàng i và cột j. Ô Toán và thích game có 130 người.|Kỳ vọng ~E_{ij}~:Nếu độc lập, lấy tổng hàng ~R_i~ nhân tỷ lệ cột ~C_j/N~. Ô này có kỳ vọng ~230\times445/800=127{,}9375~.|Đóng góp vào ~\chi^2~:Bình phương chênh lệch rồi chia kỳ vọng. Ô đầu đóng góp khoảng 0,033.|Bậc tự do ~df~:Ba hàng ngành và hai cột sở thích cho (3 − 1)(2 − 1) = 2. Bỏ hàng và cột tổng khi đếm.|Vì sao phải cộng cả sáu ô?|Kiểm định đánh giá toàn bảng. Một ô có thể gần kỳ vọng trong khi các ô khác lệch xa. Tổng 178,11 vượt ngưỡng 5,991 ở mức 5%.
2:38–51, 60|Xét việc chia nhóm giá hàng và tạo đặc trưng từ mô tả sản phẩm.|Mốc ~t_i~:Chia miền từ a đến b thành k khoảng. Với giá từ 1 tới 1.000, ba khoảng đều rộng có ~w=333~, mốc đầu là 334.|Chia theo log:Khi a dương, các mốc có cùng tỷ số. Ví dụ này cho 1, 10, 100, 1.000.|TF và IDF:TF đếm số lần từ t xuất hiện trong văn bản d. Nếu t xuất hiện 3 lần và chỉ có 10 trong N = 100 văn bản chứa t thì TF-IDF dùng log cơ số 10 bằng ~3\log_{10}(100/10)=3~.|Vì sao dùng số văn bản chứa từ?|Một từ xuất hiện ở mọi văn bản có ~df_t=N~, nên log của tỷ số bằng 0. Từ đó ít giúp phân biệt sản phẩm.
2:52–59|Một cột có các giá trị 10, 20, 30, 40. Xét riêng x = 30.|Min–max:~m,M~ là cận gốc 10 và 40. Với cận mới ~a=0,b=1~, giá trị mới là 20/30 = 2/3.|Z-score:~\bar x~ là trung bình, s là độ lệch chuẩn được chọn. Nếu chia phương sai cho n, ta có ~z=(30-25)/\sqrt{125}\approx0{,}447~.|Dịch dấu phẩy ~j~:Chọn số nguyên không âm nhỏ nhất để mọi trị tuyệt đối sau chia nhỏ hơn 1. Với cực trị 40, chọn j = 2, đưa 30 về 0,3.|Dùng tham số nào cho mẫu mới?|Giữ tham số học từ tập huấn luyện. Giá trị 50 sẽ thành 4/3 theo min–max trên, có thể vượt 1.
2:62–75|Ba cột dữ liệu cho các trị riêng 6, 3, 1. Mục tiêu là giữ 85% phương sai.|Ma trận ~X_c,S~:Trừ trung bình từng cột của n hàng, lấy tích chuyển vị rồi chia cho n − 1 để có hiệp phương sai mẫu.|Trục ~v_i~ và trị riêng ~\lambda_i~:Vector riêng đơn vị cho hướng chiếu, trị riêng cho phương sai trên hướng đó.|Phép chiếu ~Z~:Ghép k trục đầu thành ~V_k~. Nhân bảng n × 3 với ma trận 3 × 2 sẽ còn n hàng và 2 cột.|Chọn k thế nào?|Chia tổng k trị riêng lớn nhất cho tổng cả d trị riêng. Một trục giữ 60%, hai trục giữ 90%, nên k nhỏ nhất là 2.
2:77–100|So sánh lấy mẫu phân tầng và chọn cách đều trong danh sách.|Cỡ mẫu ~n_h~:Tầng h có ~N_h~ trong N người. Nếu tầng chiếm 40% và cần n = 50 người thì lấy 20 người ở tầng đó.|Bước nhảy ~k~:Với 157 người và 15 vị trí cần lấy, phần nguyên của 157/15 là 10.|Vị trí ~i_j~:Từ điểm đầu r = 7, vị trí thứ 3 là 7 + 2 × 10 = 27.|Vì sao chỉ cộng j − 1 bước?|Điểm xuất phát đã là phần tử thứ nhất. Cộng đủ j bước sẽ đi quá một vị trí lấy mẫu.
3:25–51|Nút D có 4 mẫu dương và 4 mẫu âm. Thuộc tính A tách ra hai nhánh có 2 và 6 mẫu.|Entropy ~H(D)~:~p_c~ là tỷ lệ lớp c. Hai lớp cân bằng cho entropy 1 bit. Nút thuần có entropy 0.|Trọng số ~w_j~:Nhánh ~D_j~ có ~n_j~ trên n mẫu. Hai trọng số là 1/4 và 3/4.|Information gain:Nếu nhánh đầu thuần và nhánh sau có entropy 0,9183 thì mức giảm là ~1-0{,}75\times0{,}9183\approx0{,}3113~ bit.|Vì sao phải nhân trọng số?|Một mẫu ngẫu nhiên có xác suất rơi vào nhánh lớn gấp ba lần nhánh nhỏ. Lấy trung bình đều sẽ đánh giá quá cao tác động của nhánh nhỏ.
3:52–61|Một nút có 6 dương, 2 âm và tách thành hai nhánh bằng nhau.|SplitInfo:~w_j~ là tỷ lệ kích thước nhánh. Hai nhánh cùng 1/2 cho SplitInfo bằng 1 bit.|Gain ratio ~GR~:Chia gain cho SplitInfo dương. Nếu gain là 0,3113 bit thì GR bằng 0,3113.|Gini ~G~:~p_c~ là tỷ lệ nhãn. Gini cha là ~1-0{,}75^2-0{,}25^2=0{,}375~. Nếu hai con có Gini 0 và 0,5 thì ~\Delta G=0{,}125~.|Hai loại tỷ lệ khác nhau thế nào?|SplitInfo nhìn số mẫu đi vào từng nhánh. Gini nhìn nhãn bên trong từng nút. Hai nhánh bằng nhau vẫn có thể khác độ thuần.
3:63–80|Luật dự đoán giao trễ nếu đơn ở xa. Có 48 trong 120 đơn đi xa, 36 đơn trong số đó trễ.|Độ phủ:~n_A~ là số đơn thỏa điều kiện A. Chia cho tổng n được 48/120 = 40%.|Độ chính xác luật:~n_{A,c}~ đếm đơn vừa thỏa A vừa có nhãn c. Tỷ lệ đúng là 36/48 = 75%.|Vì sao không chia 36 cho 120?|36/120 đếm phần toàn bộ đơn vừa được áp dụng luật vừa đúng. Độ chính xác có điều kiện chỉ xét 48 đơn mà luật đưa ra dự đoán.
3:82–85|Điểm x có ba láng giềng đỏ, xanh, xanh ở khoảng cách 1, 2, 3.|Tập ~N_k(x)~:Chọn k điểm gần nhất. Ở đây k = 3.|Chỉ báo ~\mathbf1[y_i=c]~:Nhận 1 nếu nhãn điểm i là lớp c, bằng 0 ở lớp khác.|Trọng số ~w_i~:Phiếu đều cho xanh thắng 2–1. Dùng 1/d thì đỏ có 1 điểm, xanh có 1/2 + 1/3 = 5/6.|Hàm arg max trả về gì?|Hàm trả về lớp có tổng phiếu cao nhất. Với phiếu nghịch đảo khoảng cách, lớp dự đoán là đỏ.
3:87–96|Mô hình dự đoán khách mua hàng, nhãn thật y = 1. Điểm tuyến tính ban đầu z = 0.|Điểm ~z~ và xác suất ~p~:Cộng hệ số chặn và các tích giữa hệ số với đầu vào. Sigmoid biến 0 thành 0,5.|Log-likelihood ~\ell~:Mẫu dương đóng góp ln p, mẫu âm đóng góp ln(1 − p). Mẫu này cho ln 0,5 ≈ −0,693.|Cập nhật ~\theta_j~:Với đặc trưng ~x_{ij}=2~, tốc độ ~\alpha=0{,}1~ và phạt ~\lambda=0~, hệ số tăng 0,1 × (1 − 0,5) × 2 = 0,1.|Vì sao dùng y − p?|Khi dự đoán thấp hơn nhãn thật, hiệu dương làm tăng hệ số của đặc trưng dương. Thành phần phạt kéo hệ số về gần 0.
3:97–105|Ba lớp có logit 0, ln 2 và ln 3. Lớp thật là lớp thứ hai.|Logit ~\theta_c^\top x_i~:Điểm của lớp c trên mẫu i. Lấy mũ cho 1, 2 và 3.|Xác suất ~p_{ic}~:Chia từng số cho tổng 6 được 1/6, 1/3 và 1/2. Mẫu đóng góp ln(1/3) vào log-likelihood.|Gradient:Chỉ báo lớp thật trừ xác suất dự đoán cho ba hệ số −1/6, 2/3 và −1/2. Nhân từng hệ số với vector đầu vào.|Vì sao trừ logit lớn nhất trước khi lấy mũ?|Mọi số mũ cùng nhân một hằng số dương nên tỷ lệ giữ nguyên. Cách tính này giúp tránh tràn số.
3:107–123|Bộ lọc đánh dấu 60 trong 200 thư. Có 50 thư rác thật và 45 thư rác bị phát hiện.|Đếm theo nhãn:TP = 45, FP = 15, FN = 5 và TN = 135. Accuracy = 180/200 = 90%, tỷ lệ lỗi là 10%.|Precision và recall:Precision hỏi trong số bị đánh dấu có bao nhiêu thư rác, được 45/60 = 75%. Recall hỏi phát hiện bao nhiêu thư rác thật, được 45/50 = 90%.|Điểm ~F_\beta~:β lớn hơn 1 ưu tiên recall. Khi β = 1, F₁ bằng 90/110 ≈ 81,82%.|Khi nào dùng macro hoặc micro?|Macro cho mỗi lớp trong C lớp cùng trọng số. Micro gộp số đếm trước khi chia, nên lớp có nhiều dự đoán ảnh hưởng nhiều hơn.
3:124–131|Ở một ngưỡng, mô hình nhận đúng 80 trong 100 mẫu dương và báo nhầm 40 trong 400 mẫu âm.|Hoành độ ~x_i~:FPR dùng các mẫu âm thật làm mẫu số. Giá trị là 40/400 = 0,1, độ đặc hiệu là 0,9.|Tung độ ~y_i~:TPR bằng 80/100 = 0,8. Điểm ROC là (0,1; 0,8).|Diện tích AUC:Nối thẳng từ gốc qua điểm này tới (1, 1). Hai hình thang có diện tích 0,04 và 0,81, tổng là 0,85.|Tại sao phải biết các ngưỡng khác?|Một điểm chưa xác định cả đường cong. Kết quả 0,85 dựa trên giả thiết nối thẳng đã nêu.
3:132–140|Lấy mẫu bootstrap từ 500 quan sát, rút 500 lần độc lập có hoàn lại.|Một lần rút:Một quan sát cụ thể có xác suất được chọn 1/n. Xác suất bị bỏ qua là 499/500.|Sau n lần:Nhân các xác suất bỏ qua được ~{(499/500)}^{500}\approx0{,}3675~.|Vì sao vẫn có mẫu ngoài túi khi rút đủ 500 lần?|Một quan sát có thể được rút nhiều lần. Kỳ vọng có khoảng 500 × 0,3675 ≈ 184 quan sát gốc chưa được chọn.
3:141–151|Hai mô hình cùng được chấm trên một tập kiểm thử, sau đó được so sánh riêng trên nhiều lần chia.|McNemar:~b,c~ là hai số đếm chỉ một mô hình đúng. Với 18 và 6, thống kê hiệu chỉnh bằng 121/24 ≈ 5,04 với 1 bậc tự do.|Kiểm định t:~d_i~ là hiệu lỗi trong cặp i. Với k = 5, hiệu trung bình −0,03 và độ lệch chuẩn 0,02, t ≈ −3,35 với 4 bậc tự do.|Chọn công thức nào?|Dùng McNemar khi có dự đoán đúng sai ghép trên từng mẫu. Dùng t ghép cặp khi có các hiệu số theo cặp và giả định của phép thử phù hợp.
3:152–156|Mỗi lần chia có hai lượt hoán đổi tập học và kiểm thử. Lần đầu có hai hiệu lỗi 0,04 và 0,02.|Trung bình ~\bar p_i~:Tính riêng theo lần chia i, ở đây bằng 0,03.|Biến thiên ~s_i^2~:Hai độ lệch là ±0,01, nên tổng bình phương là 0,0002.|Thống kê t:Nếu tổng năm giá trị là 0,002 thì mẫu số bằng 0,02. Tử số lấy hiệu đầu tiên 0,04, do đó t = 2.|Vì sao không lấy trung bình cả mười hiệu?|Công thức 5×2 CV trong bài giảng dùng hiệu đầu tiên để kiểm định và cả năm cặp để ước lượng độ biến thiên. Thay tử số sẽ làm thay đổi phép thử.
4:4–11|Hai hồ sơ có vector (1, 2) và (3, 6).|Minkowski ~d_p~:Độ lệch là 2 và 4. Chọn p = 1 được Manhattan 6, p = 2 được Euclidean √20.|Hamming ~d_H~:Chỉ báo đếm số vị trí khác nhau, ở đây là 2.|Cosine:Tích vô hướng là 15, tích hai độ dài cũng bằng 15. Cosine bằng 1, khoảng cách cosine bằng 0.|Tại sao hai vector khác nhau lại có cosine bằng 1?|Vector sau gấp ba vector trước nên cùng hướng. Cosine bỏ qua độ dài và cần cả hai vector khác 0.
4:13–16|So sánh tỷ lệ thực P = (0,5; 0,5) với dự báo Q = (0,25; 0,75).|Xác suất ~p_i,q_i~:Cùng chỉ một biến cố i. Hai tỷ số là 2 và 2/3.|Trọng số ~p_i~:Nhân log₂ từng tỷ số với tỷ lệ thực rồi cộng, được khoảng 0,208 bit.|Phân phối giữa M:Trung bình theo từng vị trí cho (0,375; 0,625). Có thể dùng M làm mốc chung để so cả hai phân phối.|Vì sao đảo chiều cho kết quả khác?|Đảo P và Q thay đổi cả tỷ số lẫn trọng số. Chiều ngược cho 0,189 bit. Hai cách kết hợp ở dòng cuối đối xứng khi hoán đổi P và Q.
4:18–24|So sánh hai khách khác khu vực, hài lòng mức 2 và 4 trên thang 5 mức, còn cột nghề bị thiếu.|Định danh:Trong m cột định danh so sánh được, s là số cột giống nhau. Khác khu vực đóng góp 1.|Thứ bậc:Đổi hạng r trong K mức sang đoạn từ 0 đến 1. Hai mức thành 0,25 và 0,75, lệch 0,5.|Trọng số ~\delta_k~:Đặt bằng 0 cho cột thiếu, bằng 1 cho hai cột còn lại. Khoảng cách chung bằng (1 + 0,5)/2 = 0,75.|Vì sao loại cột thiếu khỏi mẫu số?|Chia cho 3 sẽ coi nghề nghiệp là một điểm trùng khớp dù chưa biết dữ liệu. Nếu mọi cột đều thiếu thì tỷ số không xác định.
4:26–30|So sánh hai mã AB và BA theo tập ký tự và theo thứ tự ký tự.|Jaccard:Cả giao và hợp đều có hai phần tử nên khoảng cách bằng 1 − 2/2 = 0.|Ô ~D_{ij}~:Chi phí tối thiểu đổi i ký tự đầu của chuỗi gốc thành j ký tự đầu của chuỗi đích. Khởi tạo ~D_{i0}=i~ và ~D_{0j}=j~.|Ba nhánh của min:Xóa, chèn hoặc giữ/thay ký tự cuối. Thay A thành B rồi B thành A tốn 2, nên ~D_{22}=2~.|Chọn độ đo nào khi thứ tự quan trọng?|Dùng khoảng cách chỉnh sửa. Jaccard trên tập ký tự đã bỏ mất thông tin thứ tự và số lần lặp.
5:4–19, 21–31|Bốn ô lưới chứa 4, 4, 0, 0 điểm.|Tỷ lệ ~p_i~:Chia số điểm ô i cho tổng n = 8, được 1/2, 1/2, 0, 0.|Entropy H:Mỗi ô có dữ liệu đóng góp 0,5 bit. Ô trống đóng góp 0 theo quy ước. Tổng là 1 bit.|Chuẩn hóa ~H_N~:Với m = 4 ô, cực đại là log₂ 4 = 2 bit. Tỷ lệ là 1/2.|Vì sao đếm cả ô trống khi tính m?|Mốc so sánh là phân bố đều trên toàn bộ lưới. Loại ô trống sẽ thay đổi mốc đó.
5:32–36|Tập thật D gồm 0, 1, 2, 9, 10. Chọn điểm thật 1, 9 và điểm giả 4, 6.|Khoảng cách ~a_i~:Từ mỗi điểm thật tới điểm thật khác gần nhất, thu được 1 và 1.|Khoảng cách ~b_i~:Từ mỗi điểm giả tới tập thật, thu được 2 và 3.|Hopkins H:Đặt tổng khoảng cách giả ở tử số cho ~H=5/(5+2)\approx0{,}714~.|Vì sao loại chính điểm thật đang xét?|Nếu giữ nó, khoảng cách nhỏ nhất sẽ luôn bằng 0, làm H bị đẩy lên 1 khi tổng khoảng cách giả dương.
5:38–51|Hai cụm A = {1, 4} và B = {6, 10} có bốn khoảng cách chéo 5, 9, 2, 6.|Average linkage:~n_A n_B=4~ là số cặp chéo. Tổng 22 chia 4 được 5,5.|Cập nhật sau hợp:Mỗi khoảng cách trung bình tới C được nhân với số điểm của cụm tương ứng. Cụm đông hơn có trọng số lớn hơn.|Bán kính và đường kính:Với A, tâm ~\mu_A=2{,}5~. Điểm xa tâm nhất cách 1,5, hai đầu cách nhau 3.|Vì sao không lấy trung bình đều sau khi hợp?|Mỗi điểm trong A và B đều ghép với cùng số điểm ở C. Vì thế số cặp do từng cụm đóng góp tỷ lệ với kích thước cụm.
5:53–66|Cụm có ba điểm 1, 3, 5 trên trục số.|Nhãn ~c_i~:Chọn chỉ số tâm gần điểm i nhất trong k tâm.|Tâm ~\mu_j~:Với ~n_j=3~, trung bình của cụm là 3.|Mục tiêu J:Độ lệch −2, 0, 2 cho tổng bình phương 4 + 0 + 4 = 8.|Vì sao cập nhật bằng trung bình?|Trung bình làm nhỏ nhất tổng bình phương khoảng cách khi giữ nguyên nhóm. Nếu chọn tâm 2, tổng thành 1 + 1 + 9 = 11.
5:67–71|Xét một cụm gồm 1, 2, 100 trên trục số.|Medoid ~m\in M~:Đại diện được chọn từ tập D. Thử 1, 2, 100 cho tổng khoảng cách lần lượt 100, 99, 197.|Median ~m_j~:Lấy trung vị theo từng chiều để tối thiểu hóa tổng khoảng cách Manhattan. Ở đây trung vị cũng bằng 2.|Hai cách có luôn cho cùng đại diện?|Trong nhiều chiều, ghép các trung vị có thể tạo một điểm chưa từng quan sát. Medoid bắt buộc thuộc tập dữ liệu.
5:73–85|Hai Gaussian có trọng số 0,6 và 0,4, mật độ tại x là 0,2 và 0,1.|Thành phần j:Hàm ~f_j~ là mật độ Gaussian có tâm ~\mu_j~ và phương sai ~\sigma_j^2~. Trọng số trộn ~\pi_j~ cộng lại bằng 1.|Mật độ hỗn hợp:Tại x, hai đóng góp là 0,12 và 0,04 nên p(x) = 0,16.|Trách nhiệm ~\gamma_{ij}~:Chuẩn hóa từng đóng góp cho 0,75 và 0,25. Điểm này đóng góp ln 0,16 vào log-likelihood.|Tại sao chia cho mật độ tổng?|Mẫu số gom mọi cách sinh ra cùng điểm x. Chia cho tổng biến các đóng góp thành xác suất thành phần khi đã quan sát x.
5:86–102|Trong bước M, hai điểm 0 và 4 có trách nhiệm 0,75 và 0,25 với thành phần j.|Gaussian d chiều:~\mu~ là tâm, ~\Sigma~ là ma trận hiệp phương sai. Ma trận nghịch đảo điều chỉnh khoảng cách theo độ phân tán từng hướng.|Cỡ hiệu dụng ~N_j~:Cộng các trách nhiệm được 1. Chia cho n = 2 cho trọng số trộn 0,5.|Tâm và hiệp phương sai:Tâm mới bằng 0,75 × 0 + 0,25 × 4 = 1. Trong một chiều, hiệp phương sai là phương sai 0,75 × 1 + 0,25 × 9 = 3.|Tại sao chia cho cỡ hiệu dụng?|Mỗi điểm chỉ đóng góp một phần theo xác suất thuộc thành phần. Tổng các phần này mới là trọng lượng dùng để tính trung bình.
5:104–112|Dữ liệu gồm 0, 1, 2, 8. Chọn ε = 1 và MinPts = 3.|Bán kính ~\varepsilon~:Một điểm cách x đúng 1 vẫn thuộc lân cận.|Lân cận ~N_\varepsilon(x)~:Lân cận của 1 gồm 0, 1, 2. Đề này tính cả chính điểm đang xét.|Ngưỡng MinPts:Điểm 1 có đủ ba điểm nên là lõi. Điểm 8 đứng riêng nên là nhiễu.|Vì sao 0 và 2 không phải nhiễu?|Mỗi điểm chỉ có hai phần tử trong lân cận, nhưng cả hai đều chạm lõi 1 nên là điểm biên.
5:114–132|Một điểm cách hai điểm cùng cụm 1 và 3. Khoảng cách tới hai cụm ngoài là (4, 6) và (2, 10).|Độ xa nội cụm ~a_i~:Bỏ chính điểm i, lấy trung bình (1 + 3)/2 = 2.|Độ xa ngoài cụm ~b_i~:Hai trung bình là 5 và 6. Chọn giá trị nhỏ hơn là 5.|Silhouette ~s_i~:Lấy (5 − 2)/5 = 0,6. Trung bình các điểm cho ~\bar s~ của phân hoạch.|Vì sao không chọn b bằng 2?|Khoảng cách 2 chỉ ứng với một láng giềng. Độ đo so sánh độ gần trung bình với toàn cụm.
6:3–23|Trong 100 giỏ, 40 giỏ có A, 60 có B và 30 có cả hai.|Số đếm ~n(X)~:Mỗi giỏ T chứa đủ tập X đóng góp 1, kể cả khi còn có mục khác.|Support ~s~:Dùng toàn bộ N giỏ làm mẫu số. Cả hai chiều đều có support 30/100 = 30%.|Confidence ~c~:Dùng số giỏ chứa tiền đề. Chiều A → B có 30/40 = 75%, chiều ngược có 30/60 = 50%.|Khi nào luật đủ mạnh?|Phải đạt cả hai ngưỡng. Với minsup 25% và minconf 70%, chỉ chiều A → B được giữ.
6:25–41|Có 37 giao dịch, minsup 20%. Cặp AB xuất hiện 7 lần.|Ngưỡng đếm ~n_{\min}~:Nhân 37 với 0,2 được 7,4, làm tròn lên 8 giỏ.|Quan hệ ~X\subseteq Y~:Mọi giỏ chứa ABC đều chứa AB. Vì thế ABC xuất hiện tối đa 7 lần.|Tại sao có thể tỉa ABC trước khi đếm?|Ngay cả cận trên 7 cũng không đủ ngưỡng 8. Ngược lại, nếu mọi cặp con đều phổ biến thì vẫn phải đếm bộ ba.
6:43–48|Cho tập phổ biến F = ABC xuất hiện 12 lần, AB xuất hiện 15 lần.|Tiền đề A trong công thức:Đây là ký hiệu cho một tập con khác rỗng của F. Chọn AB làm tiền đề thì phần còn lại là C, confidence = 12/15 = 80%.|Số luật từ một tập k mục:Mỗi mục vào một trong hai vế. Trừ hai cách có một vế rỗng, k = 3 cho 6 luật.|Vì sao số luật trên toàn danh mục lại lớn hơn?|Với d mục, mỗi mục còn có thể vắng mặt. Loại các trường hợp vế rỗng và cộng lại trường hợp cả hai rỗng bị trừ hai lần. Với d = 3 có 27 − 16 + 1 = 12 luật.
6:68–85|Gọi a = 0,4 là xác suất mua trà, b = 0,6 là xác suất mua bánh, h = 0,3 là xác suất mua cả hai.|Confidence và lift:~c=h/a=0{,}75~. So với tỷ lệ nền b, lift bằng 0,75/0,6 = 1,25.|Leverage:Chênh lệch với giả định độc lập là 0,3 − 0,4 × 0,6 = 0,06.|Jaccard:Chia xác suất giao cho xác suất hợp, được 0,3/0,7 ≈ 0,429.|Conviction:So sánh tỷ lệ không mua bánh chung và khi có trà, được 0,4/0,25 = 1,6.|Vì sao confidence cao chưa đủ?|Nếu 75% mọi khách đã mua bánh thì confidence 75% chỉ bằng mức nền. Lift khi đó bằng 1.
7:4–30|Ba phim A, B, C được dự đoán 4,2 điểm, 4,9 điểm và 3,8 điểm. Người dùng đã xem B.|Lịch sử ~I_u~:Tập mục người u đã xem, ở đây chỉ có B.|Điểm ~\hat r_{ui}~:Ước lượng mức thích mục i của người u. Trong các phim còn lại A có điểm cao nhất.|Top k trả về gì?|Kết quả là danh sách mã mục theo thứ tự điểm. Với k = 2 ta được A rồi C. Lọc lịch sử trước khi chọn để có đủ hai mục.
7:32–41|Có 100 người dùng và 50 phim, chỉ 250 lượt chấm điểm.|Kích thước ~m,n~:Ma trận có m hàng người và n cột phim, tổng 5.000 ô.|Tập ~\Omega~:Các cặp đã chấm điểm. Mật độ là 250/5.000 = 5%, độ thưa là 95%.|Vì sao không điền mọi ô trống bằng 0?|4.750 ô trống chưa biểu thị ý kiến. Điền 0 sẽ biến thiếu dữ liệu thành tín hiệu người dùng chấm điểm thấp.
7:42–54|Hai người u và v chấm chung bốn phim. Pearson trên các điểm đã trừ trung bình bằng 0,9.|Độ lệch ~a_{uj}~:Lấy điểm phim j trừ trung bình riêng của u. Tập J chỉ gồm các phim cả hai đã chấm.|Trọng số ~w_{uv}~:Với ngưỡng β = 10, giảm tương quan theo số phim chung, được 0,9 × 4/10 = 0,36.|Dự đoán:Trên tập láng giềng N, cộng độ lệch có trọng số rồi chia tổng trị tuyệt đối trọng số. Nếu trung bình u là 3 và hiệu chỉnh là 0,8, dự đoán là 3,8.|Khi nào dùng z-score?|Nếu người dùng có độ phân tán điểm khác nhau, chia độ lệch từng người cho độ lệch chuẩn riêng rồi nhân lại với ~\sigma_u~. Cần xử lý riêng trường hợp mẫu số bằng 0.
7:55–65|Hai phim có cột điểm đã hiệu chỉnh (2, −1) và (1, −2) từ hai người cùng đánh giá.|Tập U và độ lệch:U chứa người đã chấm cả hai phim. Mỗi ~a_{ui}~ lấy điểm của người u cho phim i trừ trung bình riêng của u.|Adjusted cosine ~s_{ij}~:Tích hai cột bằng 4, tích độ dài bằng 5. Độ tương tự là 0,8.|Tập ~N_i(u)~:Các phim gần i mà u đã chấm. Nếu trọng số là 0,8 và 0,4, điểm là 5 và 2, dự đoán bằng 4,8/1,2 = 4.|Vì sao trừ trung bình theo người?|Người dễ tính có thể cho mọi phim điểm cao. Trừ mức nền giúp so sánh hai phim theo mức yêu thích tương đối.
7:67–81|Ma trận R có 500 người và 200 mục. Giữ d = 12 chiều.|Các thừa số:U chứa các hướng bên người dùng, V chứa các hướng bên mục. Đường chéo Σ chứa các giá trị kỳ dị xếp giảm dần.|Kích thước:~U_d~ có 500 × 12 phần tử, ~V_d~ có 200 × 12 phần tử. Hàng người dùng nhân ~V_d~ cho hàng 1 × 12.|Sai số xấp xỉ:Tổng bình phương giá trị kỳ dị bị bỏ bằng bình phương chuẩn Frobenius của phần sai số.|Vì sao dùng V khi chiếu người dùng?|Một hàng người dùng có 200 tọa độ ứng với 200 mục, khớp với 200 hàng của V. Cột mục có 500 tọa độ nên dùng U.
7:83–91|Từ A có cạnh tới B trọng số 3 và tới C trọng số 1.|Xác suất ~P_{ij}~:Chia trọng số cạnh cho tổng đi ra. Từ A tới B có xác suất 3/4.|Katz:Trong công thức K, A là ma trận kề. Trên đồ thị không trọng số, phần tử của ~A^\ell~ đếm đường đi dài ℓ cho phép lặp đỉnh.|Hệ số β:Hai đường dài 2 với β = 0,1 đóng góp 2 × 0,1² = 0,02. Điều kiện ~\beta\rho(A)<1~ dùng bán kính phổ để bảo đảm hội tụ.|Hai con số khác nhau thế nào?|Xác suất chuyển mô tả một bước ngẫu nhiên. Katz cộng đóng góp của nhiều độ dài nên không phải xác suất.
7:93–113|Mục i có thể nhận điểm 3 hoặc 5. Sau khi tính theo lịch sử người dùng, hai điểm Bayes là 0,06 và 0,14.|Điểm ~s_v~:Nhân prior của mức v với các xác suất quan sát điểm cũ trên tập ~I_u~, với giả định độc lập có điều kiện.|MAP:Chọn mức có điểm lớn nhất, ở đây là 5.|Kỳ vọng:Chia hai điểm cho tổng 0,20 được 0,3 và 0,7. Trung bình có trọng số bằng 3 × 0,3 + 5 × 0,7 = 4,4.|Nên trả về 5 hay 4,4?|Nếu cần chọn nhãn có khả năng nhất, dùng MAP. Nếu cần dự đoán số để giảm sai số bình phương kỳ vọng, dùng trung bình hậu nghiệm.
7:115–132|Người dùng có vector (1, 2), mục có vector (3; 0,5), điểm thật là 5.|Vector ẩn ~p_u,q_i~:Hai hàng tương ứng của P và Q. Tích vô hướng là 1 × 3 + 2 × 0,5 = 4.|Sai số ~e_{ui}~:Điểm thật trừ dự đoán bằng 1. Ô này đóng góp 1²/2 = 0,5 vào J.|Gradient:Trên các mục đã chấm ~I_u~, mỗi mục đóng góp ~-e_{ui}q_i~. Riêng mục này đóng góp (−3; −0,5).|Vì sao chỉ cộng trên Ω?|Chỉ những ô có điểm thật mới xác định được sai số. Mô hình vẫn có thể dự đoán các ô còn thiếu.
7:133–141|Mô hình một chiều có trung bình 3, bias người dùng 0,2, bias mục −0,2 và p = q = 1. Điểm thật là 5.|Mức nền:~\mu+b_u+b_i=3~. Cộng tương tác 1 cho dự đoán 4, nên e = 1.|Hệ số phạt λ:Trong hàm mất mát, λ điều khiển phần phạt độ lớn tham số. Với λ = 0,2, hướng cập nhật p là 1 × 1 − 0,2 × 1 = 0,8.|Tốc độ học α:Chọn 0,1 thì p mới là 1,08. Cùng cách đó q mới là 1,08. Mỗi bias b tăng thêm ~\alpha(e-\lambda b)~.|Vì sao phải giữ p cũ?|Cập nhật đồng thời tính mọi gradient tại cùng một bộ tham số. Dùng p mới cho q sẽ đổi kết quả.
7:143–159|Hồ sơ sở thích là (3, 4), vector phim là (1, 0), điểm cộng tác bằng 0,9.|Nội dung ~s_{\rm CB}~:Cosine của hồ sơ với phim là 3/(5 × 1) = 0,6.|Trọng số w:Cho lọc cộng tác 60% và nội dung 40%. Điểm lai là 0,6 × 0,9 + 0,4 × 0,6 = 0,78.|Vì sao cần cùng thang điểm?|Nếu một nguồn chấm trên 5 và nguồn kia trên 1, nguồn đầu có thể chi phối dù trọng số bằng nhau. Hãy chuẩn hóa trước khi trộn.
7:161–182|Hai người nhận danh sách ABC và BCD từ kho 10 mục. Có 80 lượt nhấp trong 2.000 lượt hiển thị.|Danh sách ~L_u~:Hợp hai danh sách là A, B, C, D. Chia 4 mục phân biệt cho 10 mục trong I được coverage 40%.|CTR:Chia tổng lượt nhấp cho tổng lượt hiển thị, 80/2.000 = 4%.|Vì sao không dùng 6 làm tử số độ phủ?|B và C đều xuất hiện hai lần. Coverage đo số mục phân biệt được giới thiệu, còn CTR đo phản ứng trên mỗi lượt hiển thị.
7:183–188|Bốn lỗi dự đoán trên tập E là 0, −2, 2, 0. Thang điểm từ 1 đến 5.|MAE:Lấy trị tuyệt đối rồi tính trung bình, được 4/4 = 1.|RMSE:Bình phương từng lỗi rồi lấy căn trung bình, được ~\sqrt{8/4}=\sqrt2~.|Chuẩn hóa:Độ rộng thang bằng 5 − 1 = 4, nên NMAE = 0,25 và NRMSE ≈ 0,354.|Vì sao RMSE lớn hơn MAE trong ví dụ này?|Bình phương khiến hai lỗi lớn ảnh hưởng mạnh hơn. Hai độ đo bằng nhau nếu mọi lỗi có cùng trị tuyệt đối.
7:189–192|Thứ tự thật ABCD, thứ tự dự đoán ACBD.|Spearman:Lập hai dãy hạng theo cùng mã mục. B và C đổi một bậc, tổng bình phương lệch hạng bằng 2, cho hệ số 0,8.|Kendall τ-a:Có n = 4 mục nên có 6 cặp. C = 5 cặp thuận, D = 1 cặp nghịch, tỷ số là 4/6.|Vì sao hai hệ số khác nhau?|Spearman đo tương quan của thứ hạng, còn Kendall đếm cặp thuận và nghịch. Nếu có đồng hạng, dùng hạng trung bình khi tính Spearman.
7:193–199|Một phim có điểm thật 5, mốc trung tính 3 và hạng 4. Danh sách top 5 chứa 3 trong tổng 12 mục phù hợp.|Utility:Phần vượt mốc là 2. Với α = 3, hạng 4 có trọng số 1/2, nên phim đóng góp 1.|R-score:~R_u~ cộng utility các mục của người u, rồi R cộng qua người dùng.|Top k:L là danh sách gợi ý, G là tập liên quan. Precision = 3/5 = 60%, recall = 3/12 = 25%.|Điều gì thay đổi khi đưa phim lên đầu?|Utility của phim tăng từ 1 lên 2. Nếu chỉ hoán đổi trong top 5, precision và recall tại mốc 5 giữ nguyên.
3:4–23|Một hộp thư có 100 email, gồm 30 thư rác (Spam) và 70 thư thường (Ham). Gọi ~x~ là sự kiện thư chứa cụm “miễn phí” và ~c~ là lớp cần xét.|Prior ~P(c)~ (xác suất tiên nghiệm):Trước khi đọc thư, ta ước lượng ~P(c)\approx n_c/n~ bằng số thư thuộc lớp đó chia cho tổng số thư. Ta có ~P(\mathrm{Spam})=0{,}3~ và ~P(\mathrm{Ham})=0{,}7~.|Likelihood ~P(x\mid c)~ (khả năng quan sát dữ kiện khi biết lớp):Có 20 trong 30 thư rác và 5 trong 70 thư thường chứa “miễn phí”. Do đó ~P(x\mid\mathrm{Spam})=\frac{20}{30}~ và ~P(x\mid\mathrm{Ham})=\frac{5}{70}~.|Posterior ~P(c\mid x)~ (xác suất hậu nghiệm):Khi đã thấy “miễn phí”, ta chỉ xét 25 thư chứa cụm này. Trong số đó, 20 thư là thư rác.|Evidence ~P(x)~ (xác suất của dữ kiện):Cộng đóng góp của từng lớp ~k~ để tính xác suất gặp “miễn phí” trong một thư bất kỳ. Ở đây ~P(x)=\frac{25}{100}=0{,}25~.|Vì sao chỉ cần so sánh Prior × Likelihood khi chọn lớp?|Với cùng một email, cả hai lớp đều có mẫu số ~P(x)>0~ như nhau. Chia hai điểm dưới đây cho cùng một số dương sẽ giữ nguyên thứ tự của chúng.
`.trim().split('\n').map(row=>{
  const [key,context,...items]=row.split('|')
  const answer=items.pop(),question=items.pop()
  return [key,{context,items,question,answer}]
}))

// Mỗi khối theo thứ tự công thức trong bài. Các cột là tên, diễn giải và lưu ý tùy chọn.
const formulaNotes=new Map(String.raw`
#1:50–58
Trung bình cộng và trung bình có trọng số|Trung bình cộng coi mỗi điểm quan trọng như nhau. Nếu bài cuối có trọng số 2, hãy tính điểm đó hai lần rồi chia cho tổng trọng số. Với trọng số không âm và tổng dương, cả hai kết quả đều nằm giữa ~x_{\min}~ và ~x_{\max}~.
Trung điểm của hai cực trị (Midrange)|Lấy điểm nằm chính giữa giá trị nhỏ nhất và lớn nhất. Chẳng hạn, nếu hai đầu là 6 và 10 thì kết quả luôn là 8, dù các điểm còn lại tập trung gần 6 hay gần 10.
#1:60–75, 100
Khoảng tứ phân vị và ngưỡng phát hiện ngoại lệ|IQR cho biết 50% số liệu ở giữa trải rộng bao nhiêu. Đại lượng này không âm và bằng 0 khi ~Q_1=Q_3~. Chỉ đánh dấu điểm cần kiểm tra khi ~x<L~ hoặc ~x>U~. Điểm nằm đúng trên ngưỡng vẫn ở trong khoảng.
Phương sai tổng thể ~\sigma^2~|Lấy độ lệch của từng điểm so với trung bình, bình phương rồi tính trung bình. Nhờ bình phương, các độ lệch trái dấu không triệt tiêu nhau. ~\sigma^2=0~ khi mọi điểm giống nhau. Trên cùng thang đo, phương sai càng lớn thì dữ liệu càng phân tán.
Phương sai mẫu và độ lệch chuẩn|Với ~n\ge2~, chia cho ~n-1~ để ước lượng phương sai tổng thể từ mẫu độc lập cùng phân phối. Cả ~s^2~ và ~s~ đều không âm. Lấy căn giúp đọc kết quả theo đơn vị ban đầu, chẳng hạn từ 25 phút bình phương thành 5 phút.
#1:78–85, 98, 101–103
Hiệp phương sai và tương quan Pearson|Hiệp phương sai có thể nhận mọi giá trị thực. Dấu dương cho biết hai biến thường tăng cùng nhau, dấu âm cho biết chúng thường biến đổi ngược chiều. Pearson đưa kết quả về ~[-1,1]~. Nếu một biến không đổi thì không tính được ~r~.
Độ mạnh của liên hệ tuyến tính và ma trận hiệp phương sai|~r=-0{,}9~ biểu thị liên hệ tuyến tính mạnh hơn ~r=0{,}3~ nhưng ngược chiều. Hai đầu ~\pm1~ là liên hệ tuyến tính hoàn hảo. Khi ~r=0~, hai biến vẫn có thể liên hệ phi tuyến. Trên ma trận ~S~, đường chéo chứa phương sai không âm, các ô còn lại chứa hiệp phương sai.
#1:87–88
Tương quan hạng Spearman|Đổi hai dãy số thành thứ hạng rồi so sánh. Hệ số nằm trong ~[-1,1]~. Cùng thứ tự cho 1, thứ tự đảo ngược cho −1, không tương quan hạng cho 0. Mỗi dãy phải có ít nhất hai hạng khác nhau.
Spearman khi không có đồng hạng|~d_i~ là số bậc mà đối tượng thứ i lệch giữa hai bảng xếp hạng. Nếu mọi ~d_i=0~ thì ~\rho_s=1~. Tổng bình phương chênh lệch càng lớn thì hệ số càng giảm, thấp nhất là −1. Khi có đồng hạng, dùng Pearson trên hạng trung bình.
#1:90–96, 104
Tần số kỳ vọng và kiểm định ~\chi^2~|Nếu hai biến độc lập, mỗi ô dự kiến có ~0\le E_{ij}\le N~ quan sát. Với các kỳ vọng dương, ~\chi^2~ bằng 0 khi mọi ô khớp kỳ vọng và tăng khi chênh lệch lớn hơn. Bác bỏ giả thuyết độc lập khi giá trị p không vượt mức ý nghĩa ~\alpha~ đã chọn.
Bậc tự do của bảng chéo|Khi đã biết tổng từng hàng và cột, chỉ còn ~df~ ô có thể thay đổi độc lập. Với ít nhất hai hàng và hai cột, ~df\ge1~. Ở mức 5%, ngưỡng kiểm định xấp xỉ 3,841 nếu ~df=1~ và 5,991 nếu ~df=2~.
#2:38–51, 60
Chia khoảng có độ rộng bằng nhau|Chia đoạn từ a đến b thành k phần, mỗi phần rộng ~w\ge0~. Mốc đầu là a, mốc cuối là b. Chẳng hạn chia đoạn từ 0 đến 30 thành ba phần thì các mốc là 0, 10, 20, 30.
Chia khoảng theo thang logarit|Mỗi mốc bằng mốc trước nhân với cùng một hệ số. Ví dụ, 1, 10, 100, 1.000 tăng gấp 10 ở mỗi bước. Các mốc thỏa ~0<a\le t_i\le b~, nên cách này dùng cho dữ liệu dương.
Trọng số của từ trong tài liệu (TF-IDF)|Một từ được điểm cao khi xuất hiện nhiều trong tài liệu đang đọc nhưng hiếm trong cả kho. Với công thức này, điểm không âm và bằng 0 nếu từ vắng trong tài liệu hoặc có mặt ở mọi tài liệu. Cận trên phụ thuộc cách tính TF và kích thước kho.
#2:52–59
Đưa dữ liệu về thang mới (Min–max)|Giữ nguyên vị trí tương đối của x trên thang đo. Khi ~m<M~, giá trị nhỏ nhất m thành a, lớn nhất M thành b và điểm giữa thành trung điểm của ~[a,b]~. Dữ liệu mới vượt hai cực trị cũ có thể nằm ngoài khoảng này.
Điểm chuẩn z và chuẩn hóa thập phân|Khi ~s>0~, z có thể âm, dương hoặc bằng 0. ~z=-2~ là thấp hơn trung bình hai độ lệch chuẩn, ~z=0~ là đúng trung bình. Với cách dịch dấu thập phân, chọn j để mọi giá trị mới nằm trong ~(-1,1)~.
#2:62–75
Tìm hướng biến thiên chính bằng PCA|Vectơ riêng ~v_i~ cho biết hướng nhìn dữ liệu, trị riêng ~\lambda_i\ge0~ cho biết dữ liệu trải rộng bao nhiêu theo hướng đó. Trục đầu tiên giữ phương sai lớn nhất. Trị riêng bằng 0 nghĩa là mọi điểm có cùng tọa độ trên trục đó.
Chiếu dữ liệu và đo phần phương sai giữ lại|Mỗi hàng của ~Z~ là tọa độ mới của một điểm trên k trục đã chọn. Khi tổng phương sai dương, ~\mathrm{EVR}_k\in[0,1]~. Ví dụ, 0,9 nghĩa là giữ được 90% phương sai và bỏ 10%.
#2:77–100
Lấy mẫu phân tầng và lấy mẫu hệ thống|Khi chia theo tầng, tầng chiếm 30% tổng thể sẽ nhận khoảng 30% số mẫu. Cần ~0\le n_h\le N_h~ và tổng các phần sau làm tròn bằng n. Khi lấy mẫu hệ thống, bắt đầu ở r rồi cứ k vị trí chọn một phần tử. ~k=1~ là lấy liên tiếp.
#3:4–23
Xác suất của lớp sau khi biết dữ kiện|Bayes cập nhật xác suất của lớp c khi quan sát x. Với ~P(x)>0~, kết quả nằm trong ~[0,1]~. Mức 0 loại trừ lớp đó theo mô hình, mức 1 là chắc chắn. Với hai lớp và chi phí sai bằng nhau, 0,5 là điểm hòa.
Tỷ lệ thư vừa là Spam vừa chứa “miễn phí”|Trong 100 thư có 20 thư thỏa cả hai điều kiện. Tỷ lệ này nằm từ 0 đến 0,3 vì chỉ có 30 thư rác trong toàn bộ hộp thư.
Tỷ lệ thư vừa là Ham vừa chứa “miễn phí”|Trong 100 thư có 5 thư thường chứa cụm từ này. Tỷ lệ nằm từ 0 đến 0,7 và chỉ đạt 0,7 nếu cả 70 thư thường đều chứa cụm từ.
Xác suất là thư rác khi đã thấy cụm từ|Lúc này chỉ xét 25 thư có cụm từ. Có 20 thư rác nên xác suất là 80%, vượt mốc 50% khi hai loại sai có cùng chi phí.
Xác suất là thư thường khi đã thấy cụm từ|5 trong 25 thư là thư thường. Vì chỉ có hai lớp, hai xác suất đều nằm trong khoảng 0% đến 100% và cộng lại đúng 100%.
Chọn lớp bằng điểm Naive Bayes|Nhân xác suất ban đầu của lớp với khả năng gặp từng đặc trưng trong lớp đó rồi chọn điểm lớn nhất. Với dữ liệu rời rạc, ~0\le s_c\le P(c)~. Nếu dùng mật độ liên tục, điểm có thể vượt 1. Muốn đổi sang xác suất, chia cho tổng điểm dương.
Cộng log để so sánh các lớp|Nhân nhiều xác suất nhỏ có thể làm máy tính làm tròn tích về 0. Cộng log giữ nguyên thứ tự các lớp. Khi ~0<s_c\le1~, log không dương nên −2 vẫn thắng −5. Điểm càng gần 0 thì log càng tiến về ~-\infty~.
Làm trơn xác suất bằng cách cộng ~\alpha~|Cộng một lượng nhỏ vào mỗi số đếm để một giá trị chưa gặp không làm cả tích bằng 0. Với ~K\ge2~ và ~\alpha>0~, xác suất nằm trong ~(0,1)~. Nếu chưa có mẫu nào trong lớp, mỗi mức nhận ~1/K~.
Mật độ của đặc trưng theo phân phối chuẩn|Giá trị càng gần trung bình lớp, mật độ càng cao. Đỉnh ở ~x=\mu_c~ có độ cao ~1/(\sigma_c\sqrt{2\pi})~. Mật độ luôn dương, có thể vượt 1 và tiến về 0 ở hai đuôi. Diện tích dưới cả đường cong bằng 1.
#3:25–51
Độ bất định của nhãn (Entropy)|Entropy đo mức khó đoán nhãn trước khi tách nút. Với C lớp, ~0\le H\le\log_2 C~. Nếu có hai lớp, nút thuần cho 0 bit và nút chia đều 50/50 cho 1 bit. Mỗi nhánh chiếm tỷ lệ ~w_j~ số mẫu, tổng các tỷ lệ bằng 1.
Mức giảm bất định sau khi tách (Information Gain)|Lấy entropy ban đầu trừ phần bất định còn lại ở các nhánh con. ~0\le\mathrm{Gain}\le H(D)~. Gain bằng 0 khi tách xong vẫn khó đoán như cũ và đạt mức cao nhất khi mọi nhánh đều thuần. ID3 chọn thuộc tính có gain lớn nhất.
#3:52–61
Độ phân tán giữa các nhánh và Gain Ratio|SplitInfo đo cách chia số mẫu, chưa xét nhãn. Với m nhánh, giá trị từ 0 đến ~\log_2 m~, lớn nhất khi các nhánh bằng nhau. Chia gain cho SplitInfo dương đưa tỷ số về ~[0,1]~ để so sánh các phép tách. Không chia khi SplitInfo bằng 0.
Độ hỗn tạp Gini và mức giảm Gini|Gini là xác suất hai lần rút độc lập theo tỷ lệ nhãn cho hai nhãn khác nhau. Với C lớp, ~0\le\Delta G\le G\le1-1/C~. Hai lớp chia đều cho Gini 0,5, nút thuần cho 0. Mức giảm càng lớn thì phép tách càng làm các nút con thuần hơn.
#3:63–80
Độ phủ và độ chính xác của luật|Trong 100 đơn, nếu luật áp dụng được cho 20 đơn và đoán đúng 18 đơn thì độ phủ là 20%, độ chính xác là 90%. Cả hai nằm trong ~[0,1]~ khi có mẫu phù hợp. Nếu không đơn nào thỏa điều kiện, độ chính xác của luật chưa xác định.
#3:82–85
Bỏ phiếu theo k láng giềng gần nhất|Mỗi láng giềng cộng một phiếu cho lớp của mình. Với phiếu đều, một lớp nhận từ 0 đến k phiếu. Với trọng số không âm, điểm tối đa là tổng trọng số. Hàm ~\arg\max~ trả về nhãn thắng cuộc. Nếu hòa, cần quy tắc chọn lớp.
#3:87–96
Điểm tuyến tính và hàm Sigmoid|Cộng hệ số chặn ~\theta_0~ với đóng góp của từng đặc trưng để được điểm ~z~. Hàm sigmoid đưa mọi ~z\in(-\infty,+\infty)~ về xác suất ~p\in(0,1)~ của lớp 1. Khi ~z=0~, ~p=0{,}5~ (50%). Điểm âm cho xác suất dưới 50%, điểm dương cho xác suất trên 50%.
Hàm Log-likelihood ~(\ell)~|Đo mức mô hình ủng hộ nhãn thật ~y_i\in\{0,1\}~. Nếu nhãn là 1, ta lấy ~\ln p_i~. Nếu nhãn là 0, ta lấy ~\ln(1-p_i)~. Trên cùng tập dữ liệu, ~\ell~ càng gần 0 thì mô hình càng khớp với nhãn thật. Ví dụ, −2 tốt hơn −5.
Quy tắc cập nhật tham số (Gradient Ascent có điều chuẩn ~L_2~)|Mỗi bước điều chỉnh ~\theta_j~ theo sai lệch ~y_i-p_i~ và giá trị đặc trưng ~x_{ij}~. Hệ số ~\alpha>0~ quyết định độ lớn bước cập nhật. Thành phần ~-\lambda\theta_j~ kéo hệ số về gần 0 để hạn chế quá khớp. Khi ~\lambda=0~, phần phạt biến mất.|Điều chuẩn ~L_2~ thường bỏ qua hệ số chặn ~\theta_0~.
#3:97–105
Xác suất nhiều lớp với Softmax|Softmax biến điểm của các lớp thành xác suất cộng lại bằng 1. Với ít nhất hai lớp và các điểm hữu hạn, ~0<p_{ic}<1~. Ba lớp bằng điểm thì mỗi lớp nhận ~1/3~. Tổng log xác suất của các nhãn đúng càng gần 0 thì mô hình càng khớp dữ liệu.
Gradient của từng lớp|Với lớp đúng, phần sai lệch là ~1-p_{ic}~. Với lớp khác, phần này là ~-p_{ic}~. Sau khi nhân với đặc trưng và cộng qua các mẫu, mỗi thành phần gradient có thể âm, dương hoặc bằng 0. Khi tối đa hóa ~\ell~, dấu dương chỉ hướng tăng hệ số, dấu âm chỉ hướng giảm.
#3:107–123
Tỷ lệ đúng và tỷ lệ sai|Nếu dự đoán đúng 84 trong 100 mẫu thì accuracy bằng 84% và error bằng 16%. Cả hai nằm trong ~[0,1]~ và cộng lại bằng 1. Accuracy bằng 1 nghĩa là đúng hết.
Độ chính xác của dự đoán dương và độ thu hồi (Precision, Recall)|Precision xét các mẫu được dự đoán dương. Recall xét các mẫu dương thật. Nếu báo 10 ca, đúng 8 trong tổng số 16 ca thật thì ~P=80\%~ và ~R=50\%~. Cả hai nằm trong ~[0,1]~ khi mẫu số dương. Mẫu số bằng 0 cần quy ước riêng.
Điểm cân bằng ~F_\beta~ và ~F_1~|~F_1~ coi precision và recall quan trọng như nhau. Chọn ~\beta>1~ để ưu tiên tìm đủ mẫu dương, ~0<\beta<1~ để ưu tiên báo đúng. Điểm từ 0 đến 1, đạt 1 khi cả hai tỷ lệ đều bằng 1. Nếu không báo đúng ca nào và có lỗi thì điểm bằng 0.
Trung bình theo lớp (Macro) và theo số đếm (Micro)|Macro tính riêng từng lớp rồi lấy trung bình, nên lớp nhỏ và lớn có tiếng nói ngang nhau. Micro gộp số đếm trước khi chia, nên lớp có nhiều dự đoán dương ảnh hưởng mạnh hơn. Cả hai từ 0 đến 1. Micro cao nhưng macro thấp là dấu hiệu nên kiểm tra từng lớp.
#3:124–131
Tỷ lệ báo động giả (FPR)|Trong các mẫu âm thật, bao nhiêu mẫu bị báo nhầm là dương? Khi có mẫu âm, FPR nằm trong ~[0,1]~. Mức 0 là không báo nhầm, mức 1 là báo nhầm tất cả. Với cùng tỷ lệ phát hiện đúng, FPR thấp hơn là tốt hơn.
Diện tích dưới đường ROC (AUC)|Cộng diện tích các hình thang để đánh giá khả năng xếp mẫu dương cao hơn mẫu âm qua nhiều ngưỡng. AUC từ 0 đến 1. Mức 1 là hoàn hảo, 0,5 ngang xếp ngẫu nhiên, dưới 0,5 kém hơn ngẫu nhiên và 0 là đảo ngược hoàn toàn.
#3:132–140
Xác suất một mẫu nằm ngoài tập bootstrap|Mỗi lần rút có xác suất ~1-1/n~ bỏ qua một mẫu cụ thể. Rút n lần có hoàn lại thì xác suất bỏ qua mẫu đó cả n lần nằm trong ~[0,1/e)~. Khi n lớn, khoảng 36,8% mẫu gốc vắng mặt và 63,2% xuất hiện ít nhất một lần.
#3:141–151
Kiểm định McNemar có hiệu chỉnh liên tục|Chỉ đếm các trường hợp một mô hình đúng và mô hình kia sai. Khi có đủ cặp bất đồng, so ~\chi^2\ge0~ với ngưỡng 3,841 ở mức 5% với 1 bậc tự do. Trong ví dụ, ~5{,}04>3{,}841~ nên bác bỏ giả thuyết hai tỷ lệ lỗi bằng nhau. Cần ~b+c>0~.
Kiểm định t ghép cặp|Chia chênh lệch trung bình cho sai số chuẩn để xem chênh lệch lớn bao nhiêu so với dao động giữa các cặp. Khi ~s_d>0~, t có thể nhận mọi giá trị thực. Với 4 bậc tự do, kiểm định hai phía ở mức 5% bác bỏ giả thuyết hiệu trung bình bằng 0 khi ~\lvert t\rvert>2{,}776~. Giá trị −3,35 thỏa điều kiện đó.
#3:152–156
Độ biến thiên khi đổi vai trò hai nửa dữ liệu|Ở mỗi lần chia, so sánh hiệu tỷ lệ lỗi trước và sau khi đổi tập học với tập thử. Trung bình ~\bar p_i~ nằm trong ~[-1,1]~, còn ~s_i^2~ từ 0 đến 2. Hai lượt cho cùng hiệu thì ~s_i^2=0~, dù hiệu đó có thể khác 0.
Kiểm định chéo ~5\times2~|So chênh lệch ở lượt đầu với độ dao động ước lượng từ cả năm lần chia. Khi mẫu số dương, t có thể âm hoặc dương hay bằng 0. Với 5 bậc tự do và kiểm định hai phía ở mức 5%, cần ~\lvert t\rvert>2{,}571~ để bác bỏ giả thuyết hai mô hình có cùng tỷ lệ lỗi. Ví dụ ~t=2~ chưa đủ.
#4:4–11
Khoảng cách Minkowski và Hamming|Minkowski đo độ lệch giữa các tọa độ. Chọn ~p=1~ cho Manhattan, ~p=2~ cho Euclidean. Khoảng cách không âm và bằng 0 khi hai vectơ trùng nhau. Hamming chỉ đếm số vị trí khác nhau, nên với m vị trí kết quả là số nguyên từ 0 đến m.
Độ tương đồng và khoảng cách cosine|Với hai vectơ khác 0, cosine đo hướng và nằm trong ~[-1,1]~. Cùng hướng cho 1, vuông góc cho 0, ngược hướng cho −1. Lấy 1 trừ cosine thì khoảng cách tương ứng là 0, 1 và 2.
#4:13–16
Độ lệch giữa hai phân phối (KL)|KL đo lượng thông tin phải dùng thêm khi lấy Q mô tả dữ liệu thực sự tuân theo P. Giá trị không âm, bằng 0 khi hai phân phối trùng nhau. Nếu P cho một biến cố xác suất dương mà Q cho 0, độ lệch là ~+\infty~.
Hai cách so sánh phân phối đối xứng|Cách đầu so cả hai với phân phối chung M. Với log cơ số 2, tổng này từ 0 đến 2 bit, đạt 2 khi hai phân phối không có kết quả khả dĩ chung. Cách sau lấy trung bình KL hai chiều, có thể tăng vô hạn. Cả hai bằng 0 khi P trùng Q.
#4:18–24
Khoảng cách định danh và chuẩn hóa thứ hạng|Với thuộc tính định danh, khác 2 trong 5 vị trí cho khoảng cách 0,4. Với thuộc tính thứ tự có ~K>1~ mức, hạng đầu thành 0 và hạng cuối thành 1. Cả hai phép tính đều đưa kết quả về ~[0,1]~.
Khoảng cách cho dữ liệu hỗn hợp|Chỉ lấy trung bình các thuộc tính có thể so sánh. Nếu từng độ lệch nằm trong ~[0,1]~, kết quả cũng vậy. Mức 0 là khớp hết, mức 1 là khác tối đa. Nếu không so được thuộc tính nào thì mẫu số bằng 0 và khoảng cách chưa xác định.
#4:26–30
Khoảng cách Jaccard|Trong các phần tử có mặt ở ít nhất một tập, tính tỷ lệ chỉ có mặt ở một tập. Khoảng cách từ 0 đến 1. Hai tập giống nhau cho 0, hai tập rời nhau cho 1. Nếu cả hai rỗng, cần quy ước riêng.
Khoảng cách chỉnh sửa chuỗi (Levenshtein)|Mỗi ô lưu số lần chèn, xóa hoặc thay ký tự ít nhất để biến i ký tự đầu của chuỗi này thành j ký tự đầu của chuỗi kia. Số phép nằm từ ~\lvert i-j\rvert~ đến ~\max(i,j)~. Hai tiền tố trùng nhau cần 0 phép.
#5:4–19, 21–31
Entropy phân bố điểm trên lưới|Nếu toàn bộ điểm dồn vào một ô, entropy bằng 0. Nếu chia đều cho m ô, entropy đạt tối đa ~\log_2 m~. Với ~m>1~, chia cho mức tối đa đưa kết quả về ~[0,1]~, giúp so sánh các lưới khác kích thước.
#5:32–36
Khoảng cách láng giềng của điểm thật và điểm ngẫu nhiên|~a_i~ đo từ điểm thật đến điểm thật khác gần nhất. ~b_i~ đo từ điểm ngẫu nhiên đến dữ liệu thật. Cả hai không âm và có thể bằng 0 khi trùng vị trí. Nếu dữ liệu tụ thành cụm, điểm thật thường gần nhau hơn điểm ngẫu nhiên gần dữ liệu.
Chỉ số Hopkins|Với tổng khoảng cách dương, chỉ số nằm trong ~[0,1]~. Theo cách đặt ~b_i~ ở tử số, gần 0 gợi ý các điểm cách đều, gần 0,5 gợi ý ngẫu nhiên, gần 1 gợi ý có cụm. Ví dụ 0,714 nghiêng về có cụm, nhưng nên lấy mẫu nhiều lần trước khi kết luận.
#5:38–51
Khoảng cách trung bình giữa hai cụm (Average linkage)|Ghép từng điểm bên A với từng điểm bên B rồi lấy trung bình tất cả khoảng cách. Kết quả nằm giữa khoảng cách cặp gần nhất và cặp xa nhất, tức giữa single linkage và complete linkage.
Cập nhật khoảng cách sau khi gộp cụm|Khoảng cách mới tới C nằm giữa hai khoảng cách cũ. Nếu A có nhiều điểm hơn B thì kết quả gần khoảng cách từ A tới C hơn. Khi hai cụm bằng số điểm, chỉ cần lấy trung bình cộng.
Bán kính và đường kính cụm|Bán kính đo từ tâm đến điểm xa nhất. Đường kính đo giữa hai điểm xa nhau nhất. Cả hai không âm và bằng 0 với cụm một điểm. Nếu khoảng cách thỏa bất đẳng thức tam giác thì ~\Delta\le2r~.
#5:53–66
Hàm mục tiêu của K-means|Bình phương khoảng cách của mỗi điểm đến tâm cụm rồi cộng lại. ~J\ge0~, bằng 0 khi mọi điểm trùng tâm của mình. Với cùng dữ liệu và số cụm, J nhỏ hơn nghĩa là các điểm tập trung gần tâm hơn theo tiêu chí này.
Gán cụm và cập nhật tâm|Chọn tâm gần nhất cho từng điểm, sau đó lấy trung bình các điểm trong mỗi cụm để dời tâm. ~c_i~ là nhãn từ 1 đến k. Từng tọa độ tâm nằm giữa hai cực trị của cụm. Nếu cụm rỗng, phải chọn lại tâm.
#5:67–71
Chọn điểm đại diện thật với K-medoids|Chọn k điểm có sẵn trong n điểm dữ liệu, với ~1\le k\le n~. Mỗi điểm chỉ trả chi phí bằng khoảng cách đến đại diện gần nhất. Tổng chi phí không âm và bằng 0 nếu chọn mọi điểm làm đại diện.
Chọn trung vị với K-medians|Để giảm tổng khoảng cách Manhattan, lấy trung vị riêng trên mỗi tọa độ. Chi phí không âm, bằng 0 khi mọi điểm trùng tâm cụm mình. Với số điểm chẵn, nhiều vị trí giữa hai giá trị giữa có thể cho cùng chi phí nhỏ nhất.
#5:73–85
Mật độ của mô hình hỗn hợp Gaussian|Mỗi thành phần đóng góp mật độ theo tỷ trọng ~\pi_j\in[0,1]~. Tỷ trọng 0 nghĩa là bỏ qua thành phần đó, tỷ trọng 1 nghĩa là chỉ dùng nó. Tổng tỷ trọng bằng 1 nhưng mật độ tại một điểm có thể lớn hơn 1.
Độ khớp của mô hình và xác suất thuộc cụm|~\ell~ cộng log mật độ trên cả tập, có thể âm hoặc dương. Với cùng dữ liệu, giá trị lớn hơn cho thấy mô hình khớp hơn. ~\gamma_{ij}\in[0,1]~ đo khả năng điểm i thuộc cụm j. Tổng trên các cụm bằng 1, nên hai cụm cùng 0,5 là ngang nhau.
#5:86–102
Mật độ chuẩn nhiều chiều|Mật độ cho biết các điểm tập trung đến đâu quanh x khi xét đồng thời nhiều đặc trưng. Với ~\Sigma~ xác định dương, mật độ dương, cao nhất tại tâm và tiến về 0 khi ra xa. Nếu ~\Sigma~ suy biến, công thức nghịch đảo này không dùng trực tiếp được.
Cập nhật quy mô, tỷ trọng và tâm cụm|Một điểm có xác suất thuộc cụm là 0,7 đóng góp 0,7 vào số điểm hiệu dụng. Vì thế ~0\le N_j\le n~ và ~0\le\pi_j\le1~. Điểm có xác suất cao kéo tâm về phía mình nhiều hơn. Khi ~N_j=0~, không tính được tâm bằng công thức này.
Cập nhật ma trận hiệp phương sai|Đo mức các điểm trải rộng quanh tâm mới, mỗi điểm đóng góp theo xác suất thuộc cụm. Đường chéo chứa phương sai không âm. Các ô còn lại có thể âm hoặc dương. Trị riêng bằng 0 nghĩa là cụm không trải rộng theo hướng đó.
#5:104–112
Lân cận bán kính ~\varepsilon~|Vẽ một vùng bán kính ~\varepsilon~ quanh x và đếm cả những điểm trên biên. Nếu x thuộc tập n điểm và ~\varepsilon\ge0~, vùng này chứa từ 1 đến n điểm vì luôn tính cả x. Tăng bán kính không làm mất láng giềng.
Điều kiện để trở thành điểm lõi DBSCAN|Chỉ cần số điểm trong vùng đạt đúng MinPts là x đã có thể mở rộng cụm. Nếu ít hơn, x vẫn có thể là điểm biên khi nằm trong vùng của một điểm lõi. Nếu cũng không thuộc vùng nào như vậy thì x là nhiễu.
#5:114–132
Độ gần với cụm hiện tại và cụm khác gần nhất|~a_i~ là khoảng cách trung bình đến các điểm cùng cụm, ~b_i~ là mức trung bình nhỏ nhất khi so với từng cụm khác. Cả hai không âm. Khi ~a_i<b_i~, điểm gần cụm của mình hơn. Cần ít nhất hai cụm để tính ~b_i~.
Điểm Silhouette của từng điểm và toàn bộ dữ liệu|Điểm số nằm trong ~[-1,1]~. Gần 1 nghĩa là điểm ở gần nhóm mình và xa nhóm khác. Gần 0 là ở ranh giới, gần −1 gợi ý gán nhầm cụm. Điểm đứng một mình trong cụm thường được gán 0. Lấy trung bình để đánh giá toàn bộ cách phân cụm.
#6:3–23
Số đếm và độ hỗ trợ (Support)|Đếm số giỏ chứa đủ các món trong X rồi chia cho tổng số giỏ N. Số đếm từ 0 đến N, support từ 0 đến 1. Ví dụ, 30 trong 100 giỏ có cả bánh và sữa thì support của cặp này là 30%.
Độ hỗ trợ và độ tin cậy của luật (Confidence)|Support chia cho tất cả giỏ. Confidence chỉ chia cho giỏ có X. Nếu 30 trong 100 giỏ có cả hai món và 50 giỏ có X thì support là 30% còn confidence là 60%. Khi X xuất hiện, ~0\le s\le c\le1~. Nếu X chưa từng xuất hiện thì c chưa xác định.
#6:25–41
Tính chất Apriori và số giao dịch tối thiểu|Thêm một món vào X chỉ có thể làm số giỏ thỏa điều kiện giữ nguyên hoặc giảm, nên ~0\le s(Y)\le s(X)\le1~. Nếu X không đủ phổ biến, bỏ luôn mọi tập chứa X. Ngưỡng 30% của 7 giỏ cần ít nhất 3 giỏ vì phải làm tròn lên.
#6:43–48
Độ tin cậy của luật sinh từ tập phổ biến|Trong các giỏ có A, tính tỷ lệ chứa thêm phần còn lại của F. Khi ~n(A)>0~, kết quả từ 0 đến 1. Mức 1 nghĩa là giỏ có A luôn chứa đủ F. Luật vừa bằng ngưỡng tin cậy vẫn được giữ.
Số luật từ một tập và từ toàn bộ danh mục|Công thức đầu đếm cách chia một tập cố định thành hai vế khác rỗng. Công thức sau cho phép bỏ bớt món. Vì vậy một tập 3 món sinh 6 luật, còn danh mục 3 món có thể tạo 12 luật. Ít hơn 2 món thì số luật bằng 0.
#6:68–85
Mức liên hệ tương đối và tuyệt đối (Lift, Leverage)|Lift so số lần đi cùng với mức kỳ vọng nếu hai món độc lập. Với hai món đều có xuất hiện, lift không âm. Mức 1 là độc lập, trên 1 là đi cùng nhiều hơn dự kiến, dưới 1 là ít hơn. Leverage đo phần chênh lệch bằng phép trừ, nằm trong ~[-0{,}25;0{,}25]~ và bằng 0 khi độc lập.
Độ trùng nhau và mức vi phạm luật (Jaccard, Conviction)|Jaccard từ 0 đến 1 khi hợp khác rỗng. Mức 0 là hai nhóm giỏ rời nhau, 1 là trùng nhau. Conviction so tỷ lệ vi phạm dự kiến với thực tế. Khi ~b<1~, mức 1 ứng với độc lập, trên 1 nghĩa là luật ít bị vi phạm hơn dự kiến. Khi c tiến tới 1, conviction tiến tới vô hạn.
#7:4–30
Chọn k mục để gợi ý (Top-K)|Bỏ các mục người dùng đã xem, xếp phần còn lại theo điểm dự đoán và lấy tối đa k mục đầu. Nếu còn 3 ứng viên mà ~k=5~, chỉ gợi ý được 3. Khi nhiều mục bằng điểm ở vị trí cuối, cần quy tắc phá hòa.
#7:32–41
Mật độ và độ thưa của ma trận đánh giá|Mật độ là phần ô đã có điểm, độ thưa là phần ô còn trống. Cả hai từ 0 đến 1 và cộng lại bằng 1. Nếu độ thưa bằng 0,95 thì cứ 100 ô chỉ có 5 ô có điểm.
#7:42–54
Độ lệch so với thói quen chấm và các mục chung|Lấy điểm đã chấm trừ trung bình của người dùng. Kết quả nằm từ ~r_{\min}-\mu_u~ đến ~r_{\max}-\mu_u~. Dương là thích hơn thường lệ, âm là kém hơn. Nếu hai người không có mục chung trong J thì chưa thể so họ trực tiếp theo cách này.
Độ giống nhau giữa hai người và trọng số tin cậy|Cả độ tương đồng và trọng số nằm trong ~[-1,1]~ khi hai vectơ khác 0. Gần 1 là sở thích cùng chiều, gần −1 là trái chiều. Nếu chỉ cùng chấm 2 mục trong khi ~\beta=10~, ta chỉ giữ 20% trọng số. Từ 10 mục chung trở lên thì giữ nguyên.
Dự đoán từ người dùng tương tự|Bắt đầu từ mức chấm trung bình của người cần gợi ý rồi cộng phần điều chỉnh từ láng giềng. Nếu mức nền là 3,5 và điều chỉnh là 0,5 thì dự đoán là 4. Kết quả có thể vượt thang điểm. Khi mọi trọng số bằng 0, cần dùng cách dự đoán khác.
Dự đoán sau khi chuẩn hóa theo độ lệch chuẩn|Cách này tính đến việc có người chỉ chấm quanh 3 điểm, người khác lại dùng cả thang 1 đến 5. Mức điều chỉnh chuẩn hóa bằng 1 đẩy dự đoán lên một độ lệch chuẩn của người nhận. Điểm có thể vượt thang gốc. Không chia cho độ lệch chuẩn bằng 0.
#7:55–65
Độ tương đồng giữa hai mục (Adjusted cosine)|Trừ điểm trung bình của từng người trước khi so hai mục. Khi hai vectơ đều khác 0, kết quả từ −1 đến 1. Gần 1 nghĩa là người dùng thường cùng thích hoặc cùng không thích hai mục. Gần −1 nghĩa là họ thường thích mục này nhưng không thích mục kia.
Dự đoán từ các mục tương tự|Điểm của mục càng giống với mục cần dự đoán thì càng có ảnh hưởng. Nếu các trọng số không âm và có tổng dương, dự đoán nằm trong thang điểm gốc. Trọng số âm có thể đưa điểm ra ngoài thang. Nếu tất cả bằng 0, không tính được trung bình này.
#7:67–81
Phân rã giá trị kỳ dị và xấp xỉ hạng d (SVD)|Tách ma trận đánh giá thành các thành phần rồi giữ d thành phần quan trọng nhất. Các giá trị kỳ dị không âm. Một giá trị bằng 0 không đóng góp vào phép tái tạo. Giữ đủ các thành phần khác 0 sẽ khôi phục chính xác ma trận.
Kích thước hai ma trận sau khi rút gọn|Mỗi người và mỗi mục được mô tả bằng d số, nên hai ma trận đều có d cột. Với ~1\le d\le\min(m,n)~, d càng nhỏ thì biểu diễn càng gọn nhưng có thể mất nhiều thông tin hơn.
Đưa người dùng và mục vào không gian rút gọn|Phép chiếu biến một hồ sơ đánh giá dài thành d tọa độ thực. Tọa độ 0 nghĩa là hồ sơ không có thành phần theo trục đó. Dấu âm hay dương chỉ hướng theo trục, tự nó chưa nói lên thích hay ghét.
Sai số tái tạo sau khi bỏ bớt thành phần|Cộng bình phương các giá trị kỳ dị bị bỏ để biết lượng sai số còn lại. Tổng này không âm và bằng 0 khi tái tạo chính xác. Nếu giữ thêm một thành phần có giá trị kỳ dị 3, sai số bình phương giảm 9.
#7:83–91
Điểm liên kết Katz|Cộng đóng góp của các đường đi giữa hai nút, kể cả đường đi lặp đỉnh. Mỗi bước thêm vào nhân trọng số với ~\beta~. Với cạnh không âm và chuỗi hội tụ, điểm từ 0 trở lên và có thể vượt 1. Điểm 0 nghĩa là không có đường đi mang trọng số dương.
Điều kiện hội tụ và xác suất chuyển nút|Chọn ~\beta>0~ sao cho ~\beta\rho(A)<1~ để tổng Katz hội tụ. Khi chọn một cạnh đi ra theo trọng số không âm có tổng dương, ~P_{ij}\in[0,1]~. Tổng xác suất trên mỗi hàng bằng 1. Cạnh trọng số 3 trong tổng 4 cho xác suất 75%.
#7:93–113
Điểm Bayes cho từng mức đánh giá|Với mỗi mức v, bắt đầu từ xác suất ban đầu rồi nhân thêm bằng chứng từ các mục đã chấm. Điểm nằm từ 0 đến ~P(r_{ui}=v)~. Chỉ một thừa số bằng 0 cũng làm điểm bằng 0. Nếu mọi điểm đều bằng 0, cần làm trơn hoặc đổi cách dự đoán.
Dự đoán theo mức có khả năng nhất (MAP) và kỳ vọng|MAP chọn mức có điểm cao nhất. Kỳ vọng lấy trung bình các mức theo xác suất. Trên thang 1 đến 5 với tổng điểm dương, MAP chọn một trong năm mức, còn kỳ vọng có thể bằng 3,6 nhưng luôn nằm trong ~[1,5]~.
#7:115–132
Dự đoán và sai số khi phân rã ma trận|Tích vô hướng đo mức phù hợp giữa đặc trưng ẩn của người dùng và mục. Điểm dự đoán có thể vượt thang đánh giá. Sai số bằng điểm thật trừ dự đoán, nên ~e=0~ là khớp, ~e=1~ là dự đoán thấp 1 điểm và ~e=-1~ là cao 1 điểm.
Hàm mất mát và gradient của vectơ người dùng|Chỉ cộng sai số trên các ô có điểm thật. ~J\ge0~ và bằng 0 khi mọi ô đó đều được dự đoán đúng. Mỗi thành phần gradient có thể âm hoặc dương. Muốn giảm J, ta điều chỉnh theo hướng ngược gradient. Gradient bằng 0 cho biết đang ở điểm dừng.
#7:133–141
Dự đoán có tính đến thiên lệch chấm điểm|Bắt đầu từ điểm trung bình chung, điều chỉnh theo thói quen của người dùng, mức điểm riêng của mục và mức hợp sở thích. Khi các phần điều chỉnh đều bằng 0, dự đoán bằng ~\mu~. Tổng có thể vượt thang gốc.
Sai số có điều chuẩn|Hàm mục tiêu phạt cả dự đoán sai lẫn tham số có độ lớn quá cao. Với ~\lambda\ge0~, chi phí không âm. Khi ~\lambda=0~, ta chỉ xét sai số. Khi ~\lambda>0~, dự đoán đúng vẫn có thể chịu phần phạt.
Cập nhật vectơ người dùng|Sai số e điều chỉnh sở thích ước lượng theo vectơ của mục. Từng tọa độ có thể nhận giá trị thực. Khi dự đoán đã đúng, vectơ cũ được nhân với ~1-\alpha\lambda~. Nếu ~0<\alpha\lambda<1~, mỗi tọa độ co về 0 mà không đổi dấu.
Cập nhật vectơ mục và độ lệch|Vectơ mục được sửa theo sai số và đặc trưng của người dùng. Với ~\alpha>0~, độ lệch b tăng nếu ~e>\lambda b~, giảm nếu ~e<\lambda b~ và giữ nguyên khi hai vế bằng nhau. Các tham số có thể âm hoặc dương.
#7:143–159
Gợi ý theo nội dung và kết hợp hai nguồn điểm|Với hai vectơ khác 0, cosine nằm trong ~[-1,1]~. Càng gần 1, nội dung càng hợp hồ sơ sở thích. Điểm lai nằm giữa hai điểm thành phần khi ~0\le w\le1~. Mức 0 chỉ dùng nội dung, 0,5 chia đều, 1 chỉ dùng lọc cộng tác.
#7:161–182
Độ phủ danh mục và tỷ lệ nhấp (CTR)|Độ phủ 100% nghĩa là mọi mục từng được gợi ý ít nhất một lần. Nếu mỗi lượt hiển thị ghi nhận tối đa một lượt nhấp, cả hai tỷ lệ đều từ 0% đến 100%. CTR 5% tương ứng 5 lượt nhấp trên 100 lượt hiển thị.
#7:183–188
Sai số tuyệt đối trung bình và căn sai số bình phương trung bình|MAE cho biết trung bình dự đoán lệch bao nhiêu điểm. RMSE nhạy hơn với lỗi lớn. Luôn có ~0\le\mathrm{MAE}\le\mathrm{RMSE}~. Trên thang 1 đến 5, nếu cả điểm thật và dự đoán đều trong thang thì sai số tối đa là 4. Mức 0 là dự đoán đúng hết.
Sai số chuẩn hóa theo độ rộng thang điểm|Chia sai số cho độ rộng thang giúp so các hệ dùng thang điểm khác nhau. Nếu điểm thật và dự đoán đều trong thang có độ rộng dương thì ~0\le\mathrm{NMAE}\le\mathrm{NRMSE}\le1~. Giá trị 0,25 nghĩa là sai số bằng 25% độ rộng thang. Dự đoán vượt thang có thể làm chỉ số vượt 1.
#7:189–192
So sánh thứ hạng bằng Spearman và Kendall|Spearman so thứ hạng của mỗi mục, Kendall xét từng cặp có giữ đúng thứ tự hay không. Cả hai nằm trong ~[-1,1]~. Khi không đồng hạng, 1 là khớp hoàn toàn, −1 là đảo ngược, 0 là không tương quan theo thước đo đang xét. Cần xử lý riêng các hạng bằng nhau.
#7:193–199
Lợi ích của một gợi ý theo vị trí|Mục có điểm không vượt ngưỡng ~C_u~ nhận lợi ích 0. Hạng đầu giữ trọn phần vượt ngưỡng, tối đa là ~\max(r_{\max}-C_u,0)~. Với ~\alpha>0~, cứ lùi thêm ~\alpha~ vị trí thì lợi ích giảm một nửa.
Tổng lợi ích của danh sách gợi ý|Cộng lợi ích k mục đầu cho từng người rồi cộng qua người dùng. Tổng không âm, bằng 0 nếu không mục nào vượt mốc trung tính. Tổng có thể lớn hơn 1 và phụ thuộc số người, độ dài danh sách và thang điểm.
Precision và Recall tại k|Trong k gợi ý đầu, precision đo phần gợi ý đúng, recall đo tỷ lệ mục phù hợp đã tìm được. Với k dương và tập liên quan khác rỗng, cả hai từ 0 đến 1. Nếu 3 trong 5 gợi ý đúng và có 12 mục phù hợp thì precision là 60% còn recall là 25%.
`.trim().slice(1).split('\n#').map(section=>{
  const [key,...rows]=section.split('\n')
  return [key,rows.map(row=>row.split('|'))]
}))

function formulaText(key){
  const guide=guides.get(key)
  if(!guide)return ''
  return [...formulaNotes.get(key).flat(),guide.context,...guide.items,guide.question,guide.answer]
    .join(' ').replace(/~[^~]+~/g,' ')
}

const bayesLog='\\log s_c=\\log P(c)+\\sum_j\\log P(x_j\\mid c)'

// Bốn phép thế số trong ví dụ email không phải công thức tổng quát.
function namedFormulas(key,formula){
  const parts=formula.split('~'),labels=formulaNotes.get(key)
  if(key==='3:4–23'){
    const [posterior,prior]=parts[0].split(/,\\quad\s*/)
    return [[posterior,labels[0][0]],[prior,'Ước lượng xác suất tiên nghiệm'],
      [parts[1],labels[5][0]],[bayesLog,labels[6][0]],[parts[2],labels[7][0]],[parts[3],labels[8][0]]]
  }
  return parts.map((tex,i)=>[tex,labels[i][0]])
}

function displayFormula(tex,[title,meaning,note]=[]){
  // Cho phép xuống dòng giữa các công thức đi cùng nhau trên màn hình hẹp.
  const terms=tex.split(/,\\qq?uad\s*/)
  const equation='<div class="formula">'+terms.map((term,i)=>
    katex.renderToString(term+(i<terms.length-1?',':''),{displayMode:true,throwOnError:false})
  ).join('')+'</div>'
  const symbols=symbolsByTex.get(tex)
  const annotated=equation+(symbols?'<p class="symbolNote"><b>Ký hiệu</b> '+inlineMath(symbols)+'</p>':'')
  if(!title)return annotated
  return '<li class="formulaItem"><strong>'+inlineMath(title)+'</strong>'+annotated+
    '<p class="meaning">'+inlineMath(meaning)+(note?' <em>('+inlineMath(note)+')</em>':'')+'</p></li>'
}

function formulaLesson(key,formula){
  const parts=formula.split('~')
  const guide=guides.get(key)
  if(!guide)return parts.map(f=>displayFormula(f)).join('')
  const bayes=key==='3:4–23'
  const equations=bayes?[parts[0].split(',\\quad')[0]]:parts
  const explanations=formulaNotes.get(key)
  const definitions=guide.items.map(item=>{
    const i=item.indexOf(':')
    return '<li><strong>'+inlineMath(item.slice(0,i))+'</strong> — '+inlineMath(item.slice(i+1))+'</li>'
  }).join('')
  return '<section class="formulaGuide">'+(bayes?'<h3>1. Công thức Bayes</h3>':'')+
    '<ul class="formulaList">'+equations.map((f,i)=>displayFormula(f,explanations[i])).join('')+'</ul>'+
    '<p>'+inlineMath(guide.context)+'</p>'+coordinates.lesson(key)+'<ul>'+definitions+'</ul>'+
    '<h4>'+inlineMath(guide.question)+'</h4><p>'+inlineMath(guide.answer)+'</p>'+
    (bayes?bayesDetails(parts,explanations):'')+'</section>'
}

function bayesDetails([,score,laplace,gaussian],explanations){
  const p=text=>'<p>'+inlineMath(text)+'</p>'
  return [
    '<ul class="formulaList">',
    displayFormula('s_{\\mathrm{Spam}}=0{,}3\\times\\frac{20}{30}=0{,}20',explanations[1]),
    displayFormula('s_{\\mathrm{Ham}}=0{,}7\\times\\frac{5}{70}=0{,}05',explanations[2]),
    '</ul>',
    p('Vì ~0{,}20>0{,}05~, ta chọn lớp thư rác nếu hai loại sai lầm có chi phí bằng nhau. Để biết xác suất cụ thể, chia mỗi điểm cho tổng ~0{,}20+0{,}05=0{,}25~.'),
    '<ul class="formulaList">',
    displayFormula('P(\\mathrm{Spam}\\mid x)=\\frac{0{,}20}{0{,}25}=80\\%',explanations[3]),
    displayFormula('P(\\mathrm{Ham}\\mid x)=\\frac{0{,}05}{0{,}25}=20\\%',explanations[4]),
    '</ul>',
    '<h3>2. Vì sao gọi là “Naive” và khi nào nên cộng log?</h3>',
    p('“Naive” (ngây thơ) chỉ giả định các đặc trưng ~x_j~ độc lập với nhau khi đã biết lớp ~c~. Ta nhân các xác suất có điều kiện rồi chọn lớp ~\\hat c~ có điểm cao nhất.'),
    '<ul class="formulaList">',
    displayFormula(score,explanations[5]),
    '</ul>',
    p('Giả sử thư còn chứa liên kết và 60% thư rác có liên kết. Theo giả định trên, điểm thư rác trở thành ~0{,}20\\times0{,}6=0{,}12~. Muốn phân lớp lại, ta cũng phải cập nhật điểm thư thường.'),
    '<ul class="formulaList">',
    displayFormula(bayesLog,explanations[6]),
    '</ul>',
    p('Nếu một xác suất bằng 0, ta không thể lấy log trực tiếp. Với thuộc tính phân loại, có thể xử lý bằng cách làm trơn như sau.'),
    '<h3>3. Làm trơn khi chưa gặp một giá trị</h3>',
    '<ul class="formulaList">',
    displayFormula(laplace,explanations[7]),
    '</ul>',
    p('Trong ~n_c~ thư thuộc lớp ~c~, có ~n_{jvc}~ thư mà thuộc tính ~X_j~ nhận giá trị ~v~. Nếu có ~K~ giá trị khả dĩ, ta cộng ~\\alpha~ vào từng số đếm, nên tổng tăng ~K\\alpha~.'),
    p('Ví dụ, một loại tệp đính kèm chưa từng xuất hiện trong 10 thư rác. Với 4 loại tệp và làm trơn Laplace (~\\alpha=1~), xác suất ước lượng là ~\\frac{0+1}{10+4}=\\frac{1}{14}~.'),
    '<h3>4. Xử lý đặc trưng liên tục bằng phân phối chuẩn</h3>',
    '<ul class="formulaList">',
    displayFormula(gaussian,explanations[8]),
    '</ul>',
    p('Ở đây ~x~ là một số đo, chẳng hạn dung lượng thư. Trong mỗi lớp, ~\\mu_c~ là trung bình và ~\\sigma_c>0~ là độ lệch chuẩn. Hàm ~f~ cho mật độ tại giá trị đang xét.'),
    p('Nếu thư rác có dung lượng trung bình 50 kilobyte và độ lệch chuẩn 10 kilobyte, tại ~x=50~ số mũ bằng 0. Mật độ là ~1/(10\\sqrt{2\\pi})\\approx0{,}0399~ trên mỗi kilobyte. Muốn tính xác suất cho một khoảng, ta lấy diện tích dưới đường cong trên khoảng đó.')
  ].join('')
}
