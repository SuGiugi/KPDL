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

// Mỗi dòng giải nghĩa các khối công thức của một mục theo thứ tự trong notes.js.
const formulaMeanings=new Map(`
1:50–58|Trung bình cho biết mức đại diện khi mỗi quan sát đóng góp như nhau. Với trung bình có trọng số, quan sát có trọng số lớn ảnh hưởng nhiều hơn.|Midrange là điểm giữa giá trị nhỏ nhất và lớn nhất nên rất nhạy với các giá trị cực đoan.
1:60–75, 100|IQR đo độ trải rộng của 50% dữ liệu ở giữa. Các điểm ngoài hai ngưỡng L và U cần được kiểm tra vì có thể là ngoại lệ.|Phương sai tổng thể đo độ lệch bình phương trung bình quanh giá trị trung bình. Giá trị càng lớn, dữ liệu càng phân tán.|Phương sai mẫu dùng mẫu số n − 1 để ước lượng phương sai tổng thể. Lấy căn giúp đọc độ phân tán theo đơn vị gốc.
1:78–85, 98, 101–103|Dấu của hiệp phương sai cho biết hai biến có xu hướng tăng cùng chiều hay ngược chiều. Pearson chuẩn hóa mức liên hệ tuyến tính về khoảng từ −1 đến 1.|Trị tuyệt đối của r càng gần 1 thì liên hệ tuyến tính càng mạnh. Ma trận S tập hợp phương sai trên đường chéo và hiệp phương sai giữa các cặp biến ở ngoài đường chéo.
1:87–88|Spearman đo mức độ hai biến cùng tăng hoặc biến này tăng khi biến kia giảm dựa trên thứ hạng.|Khi không có đồng hạng, tổng bình phương chênh lệch hạng càng lớn thì hệ số Spearman càng thấp.
1:90–96, 104|Tần số kỳ vọng cho biết số quan sát dự kiến ở mỗi ô nếu hai biến độc lập. Giá trị χ² càng lớn thì bảng quan sát càng lệch khỏi giả thuyết đó.|Bậc tự do cho biết còn bao nhiêu ô có thể thay đổi độc lập khi tổng hàng và tổng cột đã cố định. Dùng số này để tra ngưỡng kiểm định.
2:38–51, 60|Chia khoảng dữ liệu thành k phần rộng bằng nhau. Mỗi mốc tiếp theo cách mốc trước một khoảng w.|Các mốc liên tiếp có cùng tỷ số, phù hợp khi giá trị dương trải qua nhiều bậc độ lớn.|TF-IDF cho điểm cao với từ xuất hiện nhiều trong tài liệu đang xét nhưng hiếm trong toàn bộ kho tài liệu.
2:52–59|Đưa giá trị về thang mới từ a đến b mà vẫn giữ vị trí tương đối của nó giữa hai cực trị.|Điểm z cho biết giá trị cao hay thấp hơn trung bình bao nhiêu độ lệch chuẩn. Chuẩn hóa thập phân đưa độ lớn của mọi giá trị xuống dưới 1.
2:62–75|Các vectơ riêng của ma trận hiệp phương sai xác định hướng của các thành phần chính. Trị riêng cho biết phương sai theo từng hướng.|Z là tọa độ dữ liệu trên k trục đã chọn. EVR cho biết tỷ lệ phương sai ban đầu còn được giữ lại.
2:77–100|Lấy mẫu phân tầng phân bổ số mẫu theo quy mô từng tầng. Lấy mẫu hệ thống chọn các vị trí cách nhau k phần tử từ điểm bắt đầu r.
3:4–23|Bayes cho biết xác suất một mẫu thuộc lớp c sau khi quan sát dữ kiện x. Trong bài lọc thư, ta cần biết thư có khả năng là thư rác đến mức nào khi thấy một từ cụ thể.
3:25–51|Entropy đo độ lẫn lộn của các nhãn. Nút thuần có entropy bằng 0. Trọng số mỗi nhánh là tỷ lệ mẫu đi vào nhánh đó.|Information gain đo số bit bất định giảm được sau khi tách. ID3 ưu tiên thuộc tính có mức giảm lớn nhất.
3:52–61|SplitInfo đo mức phân tán của mẫu giữa các nhánh. Gain ratio dùng mức này để điều chỉnh lợi thế của thuộc tính tạo nhiều nhánh.|Gini là xác suất hai lần lấy mẫu độc lập theo phân bố nhãn cho hai nhãn khác nhau. Độ giảm Gini càng lớn thì phép tách càng cải thiện độ thuần.
3:63–80|Độ phủ cho biết luật áp dụng được cho bao nhiêu phần trăm dữ liệu. Độ chính xác cho biết trong số đó có bao nhiêu phần trăm được dự đoán đúng.
3:82–85|Mỗi láng giềng bỏ phiếu cho lớp của mình theo trọng số. Lớp có tổng trọng số cao nhất là dự đoán cho điểm mới.
3:87–96|Hàm sigmoid chuyển điểm tuyến tính z thành xác suất của lớp dương. Khi z bằng 0, xác suất là 50%.|Log-likelihood đo mức mô hình ủng hộ các nhãn thực tế. Trên cùng tập dữ liệu, giá trị càng cao thì mô hình càng khớp nhãn.|Mỗi lần cập nhật điều chỉnh hệ số theo sai lệch dự đoán, đồng thời kéo hệ số về 0 để hạn chế quá khớp.
3:97–105|Softmax biến các điểm số thành xác suất có tổng bằng 1. Log-likelihood cộng log xác suất mà mô hình gán cho các lớp đúng.|Gradient cho biết nên điều chỉnh trọng số của lớp c theo hướng nào để tăng log-likelihood.
3:107–123|Accuracy là tỷ lệ dự đoán đúng trên toàn bộ mẫu. Error là phần còn lại bị dự đoán sai.|Precision trả lời “Trong số dự đoán dương, bao nhiêu là đúng?”. Recall trả lời “Trong số mẫu dương thật, tìm được bao nhiêu?”.|F₁ cân bằng precision và recall. Khi β lớn hơn 1, điểm số ưu tiên recall hơn. Khi β nhỏ hơn 1, điểm số ưu tiên precision hơn.|Macro cho mỗi lớp trọng số ngang nhau. Micro gộp số đếm trước khi tính nên các lớp có nhiều dự đoán dương ảnh hưởng lớn hơn.
3:124–131|FPR cho biết tỷ lệ mẫu âm thật bị báo nhầm là dương ở ngưỡng đang xét.|Diện tích dưới đường ROC đo khả năng xếp mẫu dương cao hơn mẫu âm qua nhiều ngưỡng. Mức 0,5 tương ứng với xếp hạng ngẫu nhiên về trung bình.
3:132–140|Khi lấy n lần có hoàn lại từ n mẫu, với n lớn, mỗi mẫu có khoảng 36,8% khả năng không xuất hiện trong tập vừa rút.
3:141–151|Kiểm định McNemar so sánh hai hướng bất đồng để xem một mô hình có thường đúng khi mô hình kia sai hơn chiều ngược lại hay không.|Thống kê t ghép cặp đo chênh lệch trung bình giữa hai mô hình theo đơn vị sai số chuẩn. Trị tuyệt đối càng lớn thì chênh lệch càng nổi bật so với biến động giữa các cặp.
3:152–156|Trong mỗi lần chia đôi dữ liệu, hai lượt đổi vai trò tập học và tập thử cho biết mức chênh lệch trung bình và độ dao động của nó.|Kiểm định 5×2 dùng biến động từ cả năm lần chia để đánh giá chênh lệch quan sát ở lượt đầu tiên.
4:4–11|Minkowski đo độ xa dựa trên độ lệch từng tọa độ. Hamming đếm số vị trí khác nhau.|Cosine đo độ giống về hướng. Hai vectơ cùng hướng có độ tương đồng 1 và khoảng cách cosine bằng 0.
4:13–16|Phân kỳ KL đo mức thông tin mất thêm khi dùng Q để mô tả dữ liệu từ P. M là phân phối trộn đều hai phân phối.|Biểu thức đầu so cả hai phân phối với phân phối chung. Biểu thức sau lấy trung bình độ lệch trực tiếp theo hai chiều. Cả hai đều đối xứng.
4:18–24|Khoảng cách định danh là tỷ lệ thuộc tính khác nhau. Với thuộc tính có thứ tự, hạng được đưa về thang từ 0 đến 1.|Khoảng cách hỗn hợp lấy trung bình các độ lệch thành phần có thể so sánh được giữa hai đối tượng.
4:26–30|Khoảng cách Jaccard đo tỷ lệ phần tử chỉ thuộc một trong hai tập trên toàn bộ hợp của chúng.|Mỗi ô cho biết số lần chèn, xóa hoặc thay ký tự ít nhất để biến tiền tố này thành tiền tố kia.
5:4–19, 21–31|Entropy cho biết dữ liệu phân bố đều đến đâu giữa các ô. Giá trị chuẩn hóa gần 1 khi các ô có tỷ lệ gần bằng nhau và gần 0 khi dữ liệu tập trung vào một ô.
5:32–36|So sánh khoảng cách từ một điểm dữ liệu đến láng giềng gần nhất với khoảng cách từ một điểm ngẫu nhiên đến dữ liệu.|Theo quy ước này, Hopkins gần 1 gợi ý dữ liệu có cụm, gần 0,5 gợi ý phân bố ngẫu nhiên và gần 0 gợi ý các điểm cách đều.
5:38–51|Average linkage đo độ xa giữa hai cụm bằng khoảng cách trung bình của mọi cặp điểm thuộc hai cụm khác nhau.|Sau khi gộp hai cụm, khoảng cách đến cụm thứ ba là trung bình có trọng số theo số điểm của hai cụm cũ.|Bán kính đo khoảng cách xa nhất từ tâm đến một điểm. Đường kính đo khoảng cách lớn nhất giữa hai điểm trong cụm.
5:53–66|Tổng bình phương khoảng cách đến tâm đo độ chặt của các cụm. Với cùng dữ liệu và số cụm, giá trị nhỏ hơn nghĩa là các điểm gần tâm hơn theo tiêu chí này.|K-means luân phiên gán mỗi điểm cho tâm gần nhất và dời tâm đến trung bình của các điểm vừa nhận.
5:67–71|K-medoids chọn các điểm đại diện có thật trong dữ liệu sao cho tổng khoảng cách từ mỗi điểm đến đại diện gần nhất là nhỏ nhất.|K-medians giảm tổng khoảng cách Manhattan trong cụm bằng cách chọn trung vị theo từng tọa độ.
5:73–85|Mật độ tại một điểm là tổng đóng góp của các thành phần Gaussian, mỗi thành phần được cân theo tỷ lệ xuất hiện của nó.|Log-likelihood đo mức phù hợp của toàn mô hình. Giá trị γ cho biết xác suất điểm i thuộc thành phần j sau khi quan sát điểm đó.
5:86–102|Mật độ chuẩn đa biến cho biết dữ liệu tập trung đến mức nào quanh một vị trí, có xét độ phân tán và tương quan giữa các chiều.|Mỗi điểm đóng góp theo xác suất thuộc cụm. Tổng các đóng góp xác định quy mô hiệu dụng, tỷ trọng và tâm mới của cụm.|Ma trận hiệp phương sai cập nhật cho biết cụm trải rộng bao nhiêu theo từng chiều và các chiều biến thiên cùng nhau ra sao.
5:104–112|Lân cận của x gồm tất cả điểm cách x không quá bán kính đã chọn, kể cả chính x.|Điểm lõi nằm trong vùng đủ đông để DBSCAN có thể mở rộng cụm từ đó.
5:114–132|So sánh khoảng cách trung bình từ một điểm đến các điểm cùng cụm với khoảng cách trung bình đến cụm khác gần nhất.|Silhouette gần 1 cho thấy điểm hợp với cụm hiện tại, gần 0 cho thấy điểm ở ranh giới, còn giá trị âm gợi ý nên xem lại cách gán cụm.
6:3–23|Số đếm cho biết có bao nhiêu giao dịch chứa đủ X. Support biểu diễn con số đó dưới dạng tỷ lệ trên toàn bộ giao dịch.|Support đo tỷ lệ giỏ có cả X và Y. Confidence đo tỷ lệ có Y trong riêng các giỏ đã có X.
6:25–41|Thêm mục vào một tập chỉ có thể giữ nguyên hoặc giảm support. Vì thế có thể loại mọi tập chứa một tập chưa đạt số giao dịch tối thiểu.
6:43–48|Confidence cho biết trong các giỏ chứa vế trái, bao nhiêu phần trăm chứa thêm toàn bộ phần còn lại của tập F.|Công thức đầu đếm cách chia một tập cố định thành hai vế khác rỗng. Công thức sau đếm mọi luật có hai vế rời nhau từ d mục.
6:68–85|Lift cho biết hai mục xuất hiện cùng nhau gấp bao nhiêu lần mức kỳ vọng nếu độc lập. Leverage đo chênh lệch tuyệt đối so với mức đó.|Jaccard đo mức trùng nhau giữa hai nhóm giao dịch. Conviction so sánh tỷ lệ vi phạm luật nếu độc lập với tỷ lệ vi phạm quan sát được.
7:4–30|Danh sách gợi ý gồm k mục có điểm dự đoán cao nhất trong số các mục người dùng chưa tương tác.
7:32–41|Mật độ là tỷ lệ ô đã có đánh giá. Độ thưa là tỷ lệ ô còn trống trong ma trận người dùng và sản phẩm.
7:42–54|Lấy điểm trừ mức chấm trung bình giúp nhận ra người dùng thích một mục hơn hay kém mức thường lệ. Tập J chứa các mục cả hai cùng chấm.|Hai người càng hay thích và không thích cùng các mục thì độ tương đồng càng cao. Trọng số giảm khi họ có quá ít mục chung.|Dự đoán bắt đầu từ mức chấm trung bình của người cần gợi ý rồi điều chỉnh theo độ lệch điểm của những người tương tự.|Chuẩn hóa theo độ lệch chuẩn giúp so sánh người chấm điểm rất sát nhau với người thường dùng cả thang điểm.
7:55–65|Độ tương đồng cao khi những người cùng đánh giá hai mục có xu hướng chấm cả hai cao hơn hoặc thấp hơn mức thường lệ của họ.|Ước lượng điểm cho mục mới từ điểm người dùng từng chấm cho các mục liên quan, với trọng số theo độ tương đồng.
7:67–81|Phân rã ma trận đánh giá thành các thành phần rồi giữ d thành phần có giá trị kỳ dị lớn nhất để xấp xỉ dữ liệu.|Mỗi người dùng và mỗi mục được biểu diễn bằng d tọa độ, nên hai ma trận có cùng số cột.|Phép chiếu chuyển hồ sơ đánh giá của người dùng hoặc mục sang hệ tọa độ rút gọn.|Tổng bình phương các giá trị kỳ dị bị bỏ cho biết sai số bình phương khi tái tạo toàn bộ ma trận.
7:83–91|Điểm Katz cộng đóng góp của các đường đi cho phép lặp đỉnh. Hệ số β điều khiển mức ảnh hưởng của độ dài đường đi.|Giới hạn của β bảo đảm chuỗi Katz hội tụ. Chuẩn hóa trọng số cạnh đi ra cho biết xác suất chuyển từ nút i sang nút j.
7:93–113|Điểm của mỗi mức đánh giá kết hợp tần suất ban đầu của mức đó với bằng chứng từ các mục người dùng đã chấm.|MAP chọn mức điểm có xác suất cao nhất. Kỳ vọng lấy trung bình theo xác suất nên có thể cho điểm nằm giữa hai mức.
7:115–132|Tích vô hướng giữa hai vectơ ẩn dự đoán điểm người dùng sẽ chấm. Sai số dương cho biết mô hình dự đoán thấp hơn điểm thật.|Hàm mất mát cộng sai số bình phương trên các ô đã biết. Gradient chỉ ra cách sai số thay đổi khi chỉnh vectơ người dùng.
7:133–141|Điểm dự đoán gồm mức trung bình chung, xu hướng chấm của người dùng, độ lệch riêng của mục và mức phù hợp giữa hai bên.|Hàm mục tiêu cân bằng việc dự đoán sát điểm thật với việc giữ các tham số ở độ lớn vừa phải.|Vectơ người dùng được điều chỉnh theo sai số và đặc trưng của mục, đồng thời được kéo nhẹ về 0 để hạn chế quá khớp.|Vectơ mục và các độ lệch được cập nhật để sửa dự đoán. Khi dự đoán thấp, thành phần sai số sẽ đẩy các độ lệch lên.
7:143–159|Cosine đo độ phù hợp giữa hồ sơ sở thích và nội dung mục. Điểm lai dùng trọng số w để cân bằng gợi ý cộng tác với gợi ý theo nội dung.
7:161–182|Độ phủ cho biết bao nhiêu phần danh mục từng được gợi ý. CTR cho biết bao nhiêu phần trăm lượt hiển thị dẫn đến lượt nhấp.
7:183–188|MAE cho biết trung bình dự đoán lệch bao nhiêu điểm. RMSE nhạy hơn với những lần dự đoán sai nhiều. Cả hai càng nhỏ càng tốt.|Chia sai số cho độ rộng thang điểm giúp so sánh sai số tương đối giữa các hệ thống dùng thang điểm khác nhau.
7:189–192|Spearman so sánh thứ hạng của từng mục. Kendall so sánh thứ tự của từng cặp mục. Hệ số gần 1 cho biết thứ tự dự đoán rất sát thứ tự thật.
7:193–199|Một gợi ý có ích khi điểm thật vượt mức trung tính. Cùng một mục, cứ lùi α vị trí thì giá trị đóng góp giảm một nửa.|Cộng giá trị các mục trong k vị trí đầu để đo lợi ích cho từng người, sau đó cộng qua người dùng để đánh giá toàn hệ thống.|Precision tại k đo tỷ lệ mục phù hợp trong k gợi ý đầu. Recall tại k đo tỷ lệ mục phù hợp đã tìm được trên tổng số mục phù hợp.
`.trim().split('\n').map(row=>{
  const [key,...lines]=row.split('|')
  return [key,lines]
}))

// Một dòng cho mỗi khối công thức, theo thứ tự hiển thị trong từng bài.
const formulaRanges=new Map(String.raw`
#1:50–58
[x nhỏ nhất, x lớn nhất]|Hai trung bình đều nằm giữa hai cực trị nếu trọng số không âm và tổng trọng số dương. Trọng số bằng 0 loại ảnh hưởng của điểm đó.
[x nhỏ nhất, x lớn nhất]|Midrange cách đều hai cực trị. Nếu chúng trùng nhau, mọi giá trị đều bằng midrange.
#1:60–75, 100
IQR ≥ 0 · L ≤ U|IQR bằng 0 khi hai tứ phân vị trùng nhau. Điểm bằng đúng L hoặc U vẫn nằm trong hàng rào.
σ² ≥ 0|Bằng 0 khi mọi giá trị giống nhau. Không có cận trên chung nếu chưa giới hạn thang đo.
s², s ≥ 0|Cần ít nhất 2 quan sát. s bằng 0 khi mẫu không biến thiên. s tăng gấp đôi thì phương sai tăng gấp bốn.
#1:78–85, 98, 101–103
cov ∈ ℝ · r ∈ [−1, 1]|Âm là ngược chiều, dương là cùng chiều. r bằng 0 chỉ cho biết không có tương quan tuyến tính. Nếu một biến là hằng số thì r không xác định.
−1 ≤ r ≤ 1|−1 và 1 biểu thị quan hệ tuyến tính hoàn hảo. Ví dụ, r = −0,9 cho thấy liên hệ tuyến tính mạnh hơn r = 0,3 nhưng ngược chiều. Ngưỡng yếu, vừa, mạnh tùy lĩnh vực. Các phần tử đường chéo của S không âm, các phần tử khác có thể âm hoặc dương.
#1:87–88
−1 ≤ ρₛ ≤ 1|−1 là thứ tự đảo ngược, 0 là không tương quan hạng, 1 là cùng thứ tự. Cả hai dãy hạng phải có biến thiên.
−1 ≤ ρₛ ≤ 1|Chênh lệch hạng đều bằng 0 cho hệ số 1. Có đồng hạng thì chuyển sang tính Pearson trên hạng trung bình.
#1:90–96, 104
0 ≤ Eᵢⱼ ≤ N · χ² ≥ 0|χ² bằng 0 khi mọi ô khớp kỳ vọng. Chỉ tính trên các ô có kỳ vọng dương. Với mức ý nghĩa α đã chọn, bác bỏ giả thuyết độc lập khi p ≤ α.
df ≥ 1 với r, c ≥ 2|Bảng 2 × 2 có 1 bậc tự do. Ở mức 5%, ngưỡng χ² xấp xỉ 3,841 khi df = 1 và 5,991 khi df = 2.
#2:38–51, 60
w ≥ 0 · a ≤ tᵢ ≤ b|Với k khoảng, mốc đầu là a và mốc cuối là b. Khi a = b, các mốc trùng nhau.
0 < a ≤ tᵢ ≤ b|Tỷ số giữa hai mốc liên tiếp bằng 1 khi a = b và lớn hơn 1 khi b > a. Không dùng mốc đầu bằng 0.
TF-IDF ≥ 0|Với công thức này, từ xuất hiện ở mọi tài liệu hoặc vắng trong tài liệu đang xét có điểm 0. Cận trên phụ thuộc cách tính TF và kích thước kho.
#2:52–59
a ≤ x̂ ≤ b|Nếu m ≤ x ≤ M và m < M, hai cực trị lần lượt thành a và b. Dữ liệu mới ngoài khoảng gốc có thể vượt thang này.
z ∈ ℝ · −1 < x′ < 1|Khi s > 0, z = 0 là đúng trung bình, z = −2 là thấp hơn 2 độ lệch chuẩn, z = 2 là cao hơn 2 độ lệch chuẩn.
#2:62–75
λᵢ ≥ 0|Trị riêng 0 nghĩa là không có biến thiên theo hướng đó. Trị riêng lớn nhất ứng với trục chính thứ nhất.
Z có tọa độ thực · EVR ∈ [0, 1]|Khi tổng phương sai dương, 0,9 là giữ 90% và bỏ 10% phương sai. Mức 1 là giữ toàn bộ phương sai.
#2:77–100
0 ≤ nₕ ≤ Nₕ · k ≥ 1|Khi lấy n mẫu không hoàn lại từ N phần tử, tổng phân bổ sau làm tròn phải là n. Với k = 1, chọn các phần tử liên tiếp.
#3:4–23
~0 \le P(c\mid x) \le 1~|Cần ~P(x)>0~. Mức 0 loại trừ lớp theo mô hình, mức 1 là chắc chắn. Với hai lớp và chi phí sai bằng nhau, 0,5 là điểm hòa.
0 ≤ ~s_{\mathrm{Spam}}~ ≤ 0,3|Trong ví dụ, 0,3 là tỷ lệ toàn bộ thư rác. Điểm đạt 0,3 nếu mọi thư rác đều chứa cụm từ.
0 ≤ ~s_{\mathrm{Ham}}~ ≤ 0,7|Điểm 0 nghĩa là không có thư thường chứa cụm từ. Điểm 0,7 nghĩa là mọi thư thường đều chứa cụm từ.
0% đến 100%|80% vượt mốc 50% nên chọn thư rác khi hai loại sai có cùng chi phí.
0% đến 100%|20% là phần xác suất còn lại sau khi trừ 80% từ 100% vì chỉ có hai lớp.
0 ≤ ~s_c~ ≤ P(c) với dữ liệu rời rạc|Một thừa số bằng 0 làm điểm bằng 0. Điểm dùng mật độ liên tục có thể vượt 1. Muốn có xác suất, chia cho tổng điểm dương.
log s ≤ 0 khi 0 < s ≤ 1|Điểm 1 cho log bằng 0. Điểm tiến về 0 thì log tiến về −∞. Khi so sánh, −2 cao hơn −5.
0 < P < 1 nếu K ≥ 2 và α > 0|Khi chưa có mẫu nào trong lớp, các mức đều nhận 1/K. Khi α rất lớn, xác suất tiến gần 1/K.
~0 < f \le 1/(\sigma_c\sqrt{2\pi})~|Đạt cực đại tại trung bình và tiến về 0 ở hai đuôi. Mật độ có thể vượt 1, còn diện tích dưới cả đường cong luôn bằng 1.
#3:25–51
0 ≤ H ≤ log₂ C · 0 ≤ wⱼ ≤ 1|Với C lớp, entropy lớn nhất khi các lớp đều nhau. Với hai lớp, 0 bit là thuần và 1 bit là chia đều 50/50. Tổng trọng số bằng 1.
0 ≤ Gain ≤ H(D)|0 nghĩa là phép tách không giảm bất định. Gain bằng entropy cha khi mọi nhánh con đều thuần.
#3:52–61
0 ≤ SplitInfo ≤ log₂ m · GR ∈ [0, 1]|Với m nhánh, chia đều cho SplitInfo lớn nhất. Khi SplitInfo bằng 0, GR không xác định. GR bằng 1 khi nhãn xác định hoàn toàn nhánh đi.
0 ≤ ΔG ≤ G ≤ 1 − 1/C|Với hai lớp, Gini bằng 0 ở nút thuần và 0,5 ở nút cân bằng. ΔG bằng 0 khi độ thuần không cải thiện.
#3:63–80
Độ phủ và độ chính xác ∈ [0, 1]|Độ phủ 1 nghĩa là luật áp dụng cho mọi mẫu. Độ chính xác 1 nghĩa là mọi dự đoán của luật đều đúng. Khi độ phủ bằng 0, độ chính xác không xác định.
#3:82–85
0 đến k phiếu nếu bầu đều|Với trọng số không âm, mỗi lớp nhận từ 0 đến tổng trọng số. Nếu hai lớp cùng cao nhất, cần quy tắc phá hòa. Kết quả cuối là nhãn lớp.
#3:87–96
z ∈ ℝ · 0 < p < 1|z âm cho p dưới 0,5 và z dương cho p trên 0,5. Nếu đề cho ngưỡng khác 0,5, hãy so sánh p với ngưỡng đó.
ℓ ≤ 0|Cận trên 0 ứng với xác suất 1 cho mọi nhãn đúng. Nếu xác suất của một nhãn đúng tiến về 0 thì ℓ tiến về −∞.
θⱼ ∈ ℝ · α > 0 · λ ≥ 0|Với các biến khác cố định, hệ số dương làm xác suất tăng khi đặc trưng tăng, hệ số âm làm giảm. λ bằng 0 bỏ phần phạt.
#3:97–105
0 < ~p_{ic}~ < 1 · ℓ ≤ 0|Với C ≥ 2 lớp và điểm hữu hạn, xác suất cộng lại bằng 1. Khi điểm các lớp bằng nhau, mỗi lớp nhận 1/C.
Mỗi thành phần gradient ∈ ℝ|Dấu dương gợi ý tăng hệ số khi tối đa hóa ℓ, dấu âm gợi ý giảm. Gradient bằng 0 là điểm dừng.
#3:107–123
Acc, Err ∈ [0, 1]|Hai tỷ lệ có tổng bằng 1. Acc = 1 là đúng hết, Acc = 0 là sai hết. Acc = 0,5 nghĩa là đúng một nửa.
P, R ∈ [0, 1]|P = 1 khi không có dương giả, R = 1 khi không bỏ sót dương thật, nếu mẫu số dương. Mẫu số bằng 0 cần quy ước xử lý riêng.
0 ≤ Fβ ≤ 1 với β > 0|Điểm 1 đòi hỏi cả P và R bằng 1. Khi không có dương đúng nhưng có dương giả hoặc âm giả, F₁ bằng 0.
Macro, micro ∈ [0, 1]|Nếu micro cao hơn macro, các lớp có nhiều dự đoán dương đang kéo kết quả chung lên. Hai giá trị bằng nhau chưa chứng minh mọi lớp tốt như nhau.
#3:124–131
0 ≤ FPR ≤ 1|Khi có mẫu âm, 0 nghĩa là không báo nhầm mẫu âm nào, 1 nghĩa là báo nhầm tất cả. Trên ROC, ưu tiên FPR thấp khi TPR như nhau.
0 ≤ AUC ≤ 1|1 là xếp hạng hoàn hảo, 0,5 ngang mức ngẫu nhiên, dưới 0,5 là kém hơn mức đó. Mức 0 là đảo ngược hoàn toàn.
#3:132–140
0 ≤ P(out) < 1/e|Với n = 1, xác suất bằng 0. Khi n tăng, tỷ lệ bị bỏ ngoài tiến tới 36,8% và tỷ lệ xuất hiện ít nhất một lần tiến tới 63,2%.
#3:141–151
χ² ≥ 0 · df = 1|Với b + c > 0 và đủ nhiều cặp bất đồng, ở mức 5% ngưỡng xấp xỉ 3,841. Giá trị 5,04 vượt ngưỡng nên bác bỏ giả thuyết hai tỷ lệ lỗi bằng nhau.
t ∈ ℝ khi ~s_d~ > 0|Dấu t theo thứ tự lấy hiệu. Với df = 4, kiểm định hai phía ở mức 5% có ngưỡng ±2,776. Giá trị −3,35 nằm ngoài khoảng này nên bác bỏ giả thuyết hiệu trung bình bằng 0.
#3:152–156
−1 ≤ ~\bar p_i~ ≤ 1 · 0 ≤ sᵢ² ≤ 2|Khi so hiệu hai tỷ lệ lỗi, trung bình 0 là hai hiệu triệt tiêu nhau, còn sᵢ² = 0 nghĩa là hai lượt có cùng hiệu.
t ∈ ℝ nếu mẫu số dương|Với 5 bậc tự do, kiểm định hai phía ở mức 5% có ngưỡng ±2,571. Giá trị 2 chưa đủ để bác bỏ giả thuyết hai mô hình có cùng tỷ lệ lỗi.
#4:4–11
dₚ ≥ 0 · 0 ≤ ~d_H~ ≤ m|Với p ≥ 1, khoảng cách 0 nghĩa là hai vectơ trùng nhau. Hamming bằng m khi cả m vị trí đều khác nhau.
cos ∈ [−1, 1] · ~d_{\cos}~ ∈ [0, 2]|Với hai vectơ khác 0, cosine bằng 1 khi cùng hướng, 0 khi vuông góc và −1 khi ngược hướng. Khoảng cách tương ứng là 0, 1 và 2.
#4:13–16
KL ≥ 0|Bằng 0 khi hai phân phối trùng nhau. Nếu P gán xác suất dương cho biến cố mà Q gán 0, phân kỳ bằng +∞.
Tổng qua M ∈ [0, 2] bit · Trung bình hai chiều ≥ 0|Với log₂, tổng ở công thức đầu bằng 2 khi hai phân phối có miền hỗ trợ rời nhau. Trung bình ở công thức sau có thể vô hạn. Cả hai bằng 0 khi P = Q.
#4:18–24
0 ≤ ~d_{\mathrm{nom}}~, z ≤ 1|Khoảng cách 0 là khớp hết, 1 là khác hết. Khi có ít nhất hai hạng, hạng thấp nhất thành 0 và cao nhất thành 1.
0 ≤ ~d_{\mathrm{mix}}~ ≤ 1 nếu từng độ lệch thuộc [0, 1]|0 là giống nhau trên mọi thuộc tính được xét, 1 là khác tối đa. Nếu không có thuộc tính nào so sánh được, mẫu số bằng 0.
#4:26–30
0 ≤ ~d_J~ ≤ 1|Khi hợp khác rỗng, 0 là hai tập giống nhau, 1 là hai tập rời nhau. Hai tập đều rỗng cần quy ước riêng.
~\lvert i-j\rvert~ ≤ Dᵢⱼ ≤ max(i, j)|Khoảng cách là số nguyên. 0 là hai tiền tố trùng nhau. Nếu một tiền tố rỗng, cần đúng số phép bằng độ dài tiền tố kia.
#5:4–19, 21–31
0 ≤ H ≤ log₂ m · 0 ≤ ~H_N~ ≤ 1|Với m > 1 ô, tập trung toàn bộ vào một ô cho 0. Phân bố đều cho 1 sau chuẩn hóa. Mức 0,5 là một nửa entropy tối đa.
#5:32–36
aᵢ, bᵢ ≥ 0|aᵢ bằng 0 nếu có điểm khác trùng tọa độ. bᵢ bằng 0 nếu điểm giả trùng điểm thật. Cận trên phụ thuộc miền dữ liệu.
0 ≤ H ≤ 1 nếu mẫu số dương|Mốc 0,5 tương ứng hai tổng khoảng cách bằng nhau. Giá trị 0,714 trong ví dụ nghiêng về xu hướng có cụm. Cần lặp lấy mẫu trước khi kết luận.
#5:38–51
Khoảng cách nhỏ nhất ≤ D ≤ khoảng cách lớn nhất|Average linkage nằm giữa single và complete linkage của cùng cặp cụm. Khoảng cách bằng 0 nếu mọi cặp chéo đều có khoảng cách 0.
D mới nằm giữa hai khoảng cách cũ|Hai cụm có cùng số điểm cho trung bình cộng. Cụm lớn hơn kéo kết quả về gần khoảng cách của nó.
r ≥ 0 · Δ ≥ 0|Cụm một điểm có cả hai bằng 0. Với khoảng cách thỏa bất đẳng thức tam giác, đường kính không vượt quá hai lần bán kính.
#5:53–66
J ≥ 0|J bằng 0 khi mọi điểm trùng tâm của mình. Tăng số cụm có thể làm J giảm nên chỉ số này một mình chưa đủ để chọn k.
1 ≤ cᵢ ≤ k · μⱼ là vectơ thực|Chỉ số cụm chỉ là nhãn. Mỗi tọa độ tâm nằm giữa cực tiểu và cực đại tương ứng trong cụm. Cụm rỗng cần gán lại tâm.
#5:67–71
J ≥ 0 · 1 ≤ k ≤ n|Giá trị 0 nghĩa là mỗi điểm cách đại diện gần nhất bằng 0. Chọn toàn bộ n điểm làm đại diện luôn đạt mức này.
J ≥ 0|0 nghĩa là mọi điểm trùng trung vị của cụm mình. Với số điểm chẵn, nhiều vị trí giữa hai giá trị giữa có thể cùng cho chi phí nhỏ nhất.
#5:73–85
0 ≤ πⱼ ≤ 1 · p(x) > 0|Trọng số 0 loại đóng góp của thành phần, 1 cho toàn bộ trọng số vào thành phần đó. Mật độ Gaussian có thể lớn hơn 1.
ℓ ∈ ℝ · 0 ≤ γᵢⱼ ≤ 1|Tổng γ của mỗi điểm bằng 1. Gần 1 là gần như thuộc hẳn một cụm. Hai cụm cùng 0,5 là phân vân ngang nhau. Log mật độ có thể dương.
#5:86–102
Mật độ dương khi Σ xác định dương|Mật độ lớn nhất ở tâm và tiến về 0 khi ra xa. Nếu ma trận suy biến thì không thể dùng trực tiếp công thức nghịch đảo này.
0 ≤ Nⱼ ≤ n · 0 ≤ πⱼ ≤ 1|Nⱼ có thể là số không nguyên. Khi Nⱼ dương, tâm nằm trong bao lồi của dữ liệu. Nếu Nⱼ bằng 0, công thức cập nhật tâm không xác định.
Trị riêng của Σⱼ ≥ 0|Đường chéo là phương sai không âm. Phần tử ngoài đường chéo có thể âm. Có trị riêng bằng 0 nghĩa là cụm không trải rộng theo hướng tương ứng.
#5:104–112
1 đến n điểm với ε ≥ 0 và x thuộc tập dữ liệu|Ở ε = 0 chỉ các điểm trùng vị trí được tính. Tăng ε chỉ có thể giữ nguyên hoặc tăng số láng giềng.
Điểm lõi hoặc không phải điểm lõi|Đúng bằng MinPts đã đủ là lõi. Dưới ngưỡng, điểm vẫn có thể là điểm biên nếu nằm trong lân cận của một điểm lõi.
#5:114–132
aᵢ, bᵢ ≥ 0|aᵢ nhỏ hơn bᵢ là gần cụm hiện tại hơn. Bằng nhau là ở thế cân bằng. Cần ít nhất hai cụm để xác định bᵢ.
−1 ≤ sᵢ, s̄ ≤ 1|Gần 1 là tách tốt, gần 0 là cụm chồng lấn, gần −1 là có thể gán sai cụm. Điểm nằm một mình trong cụm thường được quy ước có điểm số 0.
#6:3–23
0 ≤ n(X) ≤ N · 0 ≤ s(X) ≤ 1|Support 0 nghĩa là không có giỏ nào chứa đủ X, 1 nghĩa là mọi giỏ đều chứa X. Mức 0,3 tương ứng 30% số giỏ.
0 ≤ support ≤ confidence ≤ 1|Nếu X xuất hiện, confidence 1 nghĩa là mọi giỏ chứa X đều có Y. Mức 0 nghĩa là không có lần nào đi cùng. Nếu X chưa từng xuất hiện thì confidence không xác định.
#6:25–41
0 ≤ s(Y) ≤ s(X) ≤ 1|Số đếm tối thiểu từ 0 đến N với ngưỡng từ 0 đến 1. Đạt đúng ngưỡng vẫn là phổ biến. Ví dụ 30% của 7 giỏ cần ít nhất 3 giỏ.
#6:43–48
0 ≤ c ≤ 1 khi n(A) > 0|Bằng 1 nếu mọi giỏ có A đều chứa đủ F. Bằng 0 nếu không giỏ nào chứa đủ F. Luật đạt yêu cầu khi c bằng hoặc vượt ngưỡng đề cho.
Số luật là số nguyên không âm|Ít hơn 2 mục thì không tạo được luật có hai vế khác rỗng. Một tập 3 mục sinh 6 luật, còn toàn bộ kho 3 mục có thể tạo 12 luật.
#6:68–85
Lift ≥ 0 · −0,25 ≤ leverage ≤ 0,25|Khi a, b dương, lift bằng 1 và leverage bằng 0 ứng với độc lập. Lift trên 1 đi cùng leverage dương, dưới 1 đi cùng leverage âm. Lift bằng 2 nghĩa là cùng xuất hiện gấp đôi kỳ vọng.
0 ≤ J ≤ 1 · conviction ≥ 0|J bằng 0 khi không giao nhau và bằng 1 khi hai nhóm trùng nhau, nếu hợp khác rỗng. Với b < 1, conviction bằng 1 khi độc lập, lớn hơn 1 khi luật ít bị vi phạm hơn kỳ vọng và tiến tới +∞ khi c tiến tới 1.
#7:4–30
0 đến k mục|Đủ k mục nếu còn ít nhất k ứng viên. Với k = 1, chỉ giữ mục có điểm cao nhất. Nếu nhiều mục bằng điểm ở ranh giới thì cần quy tắc phá hòa.
#7:32–41
Mật độ và độ thưa ∈ [0, 1]|Hai tỷ lệ có tổng bằng 1. Độ thưa 0 là đã chấm hết, 1 là chưa có đánh giá nào. Độ thưa 0,95 nghĩa là chỉ 5% số ô có điểm.
#7:42–54
Điểm nhỏ nhất − μᵤ ≤ aᵤⱼ ≤ điểm lớn nhất − μᵤ|Âm là dưới mức thường chấm, 0 là đúng mức, dương là cao hơn. Số mục chung có thể bằng 0, khi đó không đủ dữ liệu để tính tương đồng trực tiếp.
−1 ≤ sᵤᵥ, wᵤᵥ ≤ 1|−1 là trái chiều, 0 là vuông góc, 1 là cùng chiều khi hai vectơ đều khác 0. Đủ β mục chung thì trọng số bằng độ tương đồng ban đầu.
Dự đoán có thể vượt thang điểm|Mức điều chỉnh bằng 0 cho dự đoán đúng bằng trung bình cá nhân. Nếu mọi trọng số bằng 0, cần dùng một dự đoán thay thế.
Dự đoán chuẩn hóa có thể vượt thang điểm|Độ lệch chuẩn hóa bằng 1 đưa dự đoán lên một độ lệch chuẩn của người dùng so với trung bình. Không chia cho độ lệch chuẩn bằng 0.
#7:55–65
−1 ≤ sᵢⱼ ≤ 1|1 là hai vectơ đã hiệu chỉnh cùng hướng, −1 là ngược hướng, 0 là vuông góc. Nếu một vectơ có độ dài 0 thì hệ số không xác định.
Trong thang gốc nếu trọng số không âm và tổng dương|Với điểm từ 1 đến 5, trọng số dương cho kết quả từ 1 đến 5. Trọng số âm có thể kéo dự đoán ra ngoài thang. Tổng trị tuyệt đối bằng 0 thì không tính được.
#7:67–81
σⱼ ≥ 0 · 1 ≤ d ≤ min(m, n)|Giá trị kỳ dị 0 không đóng góp vào phép tái tạo. Giữ đủ số thành phần khác 0 sẽ khôi phục chính xác ma trận.
m × d và n × d|d = 1 cho một tọa độ mỗi đối tượng. d càng nhỏ thì biểu diễn càng gọn, nhưng có thể mất thông tin.
Mỗi tọa độ ∈ ℝ|0 là không có thành phần theo trục đó. Hai dấu trái nhau biểu thị hai hướng đối nhau theo cùng trục. Dấu riêng lẻ không cho biết thích hay ghét.
Sai số bình phương ≥ 0|0 là tái tạo chính xác. Tăng d thêm 1 làm sai số giảm đúng bằng bình phương giá trị kỳ dị tiếp theo.
#7:83–91
Kᵢⱼ ≥ 0 với trọng số cạnh không âm|Khi β dương và chuỗi hội tụ, 0 nghĩa là không có đường đi trọng số dương từ i đến j. Điểm Katz có thể lớn hơn 1.
β > 0, βρ(A) < 1 · 0 ≤ Pᵢⱼ ≤ 1|Với trọng số không âm và tổng đi ra dương, mỗi hàng xác suất cộng lại bằng 1. Mức 0 là không thể chuyển trực tiếp, 1 là chắc chắn chuyển đến nút đó.
#7:93–113
0 ≤ sᵥ ≤ P(rᵤᵢ = v)|Điểm 0 xảy ra khi một thừa số bằng 0. Tổng điểm chưa chắc bằng 1. Nếu mọi điểm đều bằng 0 thì cần làm trơn hoặc dùng cách dự đoán khác.
MAP thuộc tập mức điểm · Kỳ vọng nằm giữa hai cực trị|Trên thang 1 đến 5 với tổng điểm dương, MAP chọn một trong năm mức. Kỳ vọng có thể bằng 3,6 nhưng không thể lớn hơn 5.
#7:115–132
Điểm dự đoán và sai số ∈ ℝ|Sai số 0 là khớp hoàn toàn. Sai số −1 là dự đoán cao hơn thực tế 1 điểm. Tích vô hướng có thể vượt giới hạn thang điểm.
J ≥ 0 · Các thành phần gradient ∈ ℝ|J bằng 0 khi mọi ô quan sát đều được dự đoán đúng. Gradient bằng 0 chỉ cho biết đang ở điểm dừng.
#7:133–141
Điểm dự đoán ∈ ℝ|Nếu mọi độ lệch và tích vô hướng đều bằng 0 thì dự đoán bằng trung bình chung. Kết quả có thể vượt thang đánh giá.
Jᵤᵢ ≥ 0 khi λ ≥ 0|λ bằng 0 chỉ xét sai số. Khi λ dương, dự đoán đúng vẫn có thể cho chi phí dương do phần phạt tham số.
Tọa độ mới ∈ ℝ · α > 0|Khi sai số bằng 0, tọa độ cũ được nhân với 1 − αλ. Nếu 0 < αλ < 1, độ lớn giảm mà dấu giữ nguyên.
Tọa độ và độ lệch mới ∈ ℝ|Khi e = λb, độ lệch b giữ nguyên. Nếu e lớn hơn λb thì b tăng, nếu nhỏ hơn thì b giảm với bước học dương.
#7:143–159
−1 ≤ cosine ≤ 1 · 0 ≤ w ≤ 1|Với hai vectơ khác 0, cosine càng gần 1 thì hướng càng giống nhau. w = 0 chỉ dùng nội dung, 0,5 chia đều, 1 chỉ dùng cộng tác. Điểm lai nằm giữa hai điểm thành phần.
#7:161–182
0% đến 100%|Độ phủ 100% nghĩa là mỗi mục được gợi ý ít nhất một lần. Nếu mỗi lượt hiển thị ghi nhận tối đa một lượt nhấp, CTR 5% là 5 lượt nhấp trên 100 lượt hiển thị.
#7:183–188
0 ≤ MAE ≤ RMSE|0 là dự đoán đúng hết. Nếu cả điểm thật và dự đoán cùng thuộc thang 1 đến 5, hai sai số tối đa là 4. Nếu dự đoán không bị giới hạn thì không có cận trên chung.
0 ≤ NMAE ≤ NRMSE|Khi điểm thật và dự đoán cùng nằm trong thang gốc có độ rộng dương, hai chỉ số tối đa là 1. Mức 0,25 tương ứng 25% độ rộng thang. Dự đoán vượt thang có thể làm chỉ số vượt 1.
#7:189–192
−1 ≤ ρ, τ ≤ 1|Với thứ hạng không trùng, 1 là trùng khớp hoàn toàn, −1 là đảo ngược, 0 là không có tương quan theo thước đo đang xét. Khi đồng hạng cần chọn cách xử lý phù hợp.
#7:193–199
0 ≤ F ≤ max(điểm cao nhất − Cᵤ, 0)|Với α dương, mục dưới hoặc bằng mức trung tính nhận 0. Hạng 1 giữ toàn bộ phần vượt mốc. Hạng 1 + α giữ một nửa.
Rᵤ và R ≥ 0|0 nghĩa là không có mục nào trong phần được xét vượt mức trung tính. Tổng có thể lớn hơn 1 và phụ thuộc số người, số mục và thang điểm.
0 ≤ P@k, Recall@k ≤ 1|Với k dương và tập liên quan khác rỗng, precision bằng 1 khi cả k mục đều phù hợp. Recall bằng 1 khi tìm đủ mọi mục phù hợp. Cả hai bằng 0 khi không có mục đúng.
`.trim().slice(1).split('\n#').map(section=>{
  const [key,...rows]=section.split('\n')
  return [key,rows.map(row=>row.split('|'))]
}))

function formulaText(key){
  const guide=guides.get(key)
  if(!guide)return ''
  return [...formulaMeanings.get(key),...formulaRanges.get(key).flat(),guide.context,...guide.items,guide.question,guide.answer].join(' ').replace(/~[^~]+~/g,' ')
}

function displayFormula(tex,meaning,range){
  return '<div class="formula">'+katex.renderToString(tex,{displayMode:true,throwOnError:false})+'</div>'+
    (meaning?'<p class="meaning">'+inlineMath(meaning)+'</p>':'')+
    (range?'<p class="formulaRange"><b>'+inlineMath(range[0])+'</b>'+inlineMath(range[1])+'</p>':'')
}

function formulaLesson(key,formula){
  const parts=formula.split('~')
  const guide=guides.get(key)
  if(!guide)return parts.map(f=>displayFormula(f)).join('')
  const bayes=key==='3:4–23'
  const heading=bayes?'1. Công thức Bayes':'Công thức và cách áp dụng'
  const equations=bayes?[parts[0].split(',\\quad')[0]]:parts
  const meanings=formulaMeanings.get(key)
  const ranges=formulaRanges.get(key)
  const definitions=guide.items.map(item=>{
    const i=item.indexOf(':')
    return '<li><strong>'+inlineMath(item.slice(0,i))+'</strong> — '+inlineMath(item.slice(i+1))+'</li>'
  }).join('')
  return '<section class="formulaGuide"><h3>'+heading+'</h3>'+
    equations.map((f,i)=>displayFormula(f,meanings[i],ranges[i])).join('')+'<p>'+inlineMath(guide.context)+'</p>'+
    '<ul>'+definitions+'</ul><h4>'+inlineMath(guide.question)+'</h4><p>'+inlineMath(guide.answer)+'</p>'+
    (bayes?bayesDetails(parts,ranges):'')+'</section>'
}

function bayesDetails([,score,laplace,gaussian],ranges){
  const p=text=>'<p>'+inlineMath(text)+'</p>'
  return [
    displayFormula('s_{\\mathrm{Spam}}=0{,}3\\times\\frac{20}{30}=0{,}20','Trong toàn bộ hộp thư, 20% số thư vừa là thư rác vừa chứa cụm “miễn phí”.',ranges[1]),
    displayFormula('s_{\\mathrm{Ham}}=0{,}7\\times\\frac{5}{70}=0{,}05','Trong toàn bộ hộp thư, 5% số thư vừa là thư thường vừa chứa cụm “miễn phí”.',ranges[2]),
    p('Vì ~0{,}20>0{,}05~, ta chọn lớp thư rác nếu hai loại sai lầm có chi phí bằng nhau. Để biết xác suất cụ thể, chia mỗi điểm cho tổng ~0{,}20+0{,}05=0{,}25~.'),
    displayFormula('P(\\mathrm{Spam}\\mid x)=\\frac{0{,}20}{0{,}25}=80\\%','Trong 25 thư có cụm “miễn phí”, 20 thư là thư rác.',ranges[3]),
    displayFormula('P(\\mathrm{Ham}\\mid x)=\\frac{0{,}05}{0{,}25}=20\\%','Trong cùng 25 thư có cụm “miễn phí”, 5 thư là thư thường.',ranges[4]),
    '<h3>2. Vì sao gọi là “Naive” và khi nào nên cộng log?</h3>',
    p('“Naive” (ngây thơ) chỉ giả định các đặc trưng ~x_j~ độc lập với nhau khi đã biết lớp ~c~. Ta nhân các xác suất có điều kiện rồi chọn lớp ~\\hat c~ có điểm cao nhất.'),
    displayFormula(score,'Điểm mỗi lớp kết hợp tỷ lệ ban đầu của lớp với bằng chứng từ từng đặc trưng. Lớp có điểm cao nhất là dự đoán của mô hình.',ranges[5]),
    p('Giả sử thư còn chứa liên kết và 60% thư rác có liên kết. Theo giả định trên, điểm thư rác trở thành ~0{,}20\\times0{,}6=0{,}12~. Muốn phân lớp lại, ta cũng phải cập nhật điểm thư thường.'),
    displayFormula('\\log s_c=\\log P(c)+\\sum_j\\log P(x_j\\mid c)','Cộng log thay cho nhân các xác suất rất nhỏ giúp giữ nguyên thứ tự các lớp và hạn chế lỗi làm tròn về 0.',ranges[6]),
    p('Nếu một xác suất bằng 0, ta không thể lấy log trực tiếp. Với thuộc tính phân loại, có thể xử lý bằng cách làm trơn như sau.'),
    '<h3>3. Làm trơn khi chưa gặp một giá trị</h3>',
    displayFormula(laplace,'Làm trơn với α dương dành một phần xác suất cho cả giá trị chưa từng xuất hiện trong lớp, tránh làm điểm của cả lớp bằng 0.',ranges[7]),
    p('Trong ~n_c~ thư thuộc lớp ~c~, có ~n_{jvc}~ thư mà thuộc tính ~X_j~ nhận giá trị ~v~. Nếu có ~K~ giá trị khả dĩ, ta cộng ~\\alpha~ vào từng số đếm, nên tổng tăng ~K\\alpha~.'),
    p('Ví dụ, một loại tệp đính kèm chưa từng xuất hiện trong 10 thư rác. Với 4 loại tệp và làm trơn Laplace (~\\alpha=1~), xác suất ước lượng là ~\\frac{0+1}{10+4}=\\frac{1}{14}~.'),
    '<h3>4. Xử lý đặc trưng liên tục bằng phân phối chuẩn</h3>',
    displayFormula(gaussian,'Mật độ cho biết các giá trị tập trung đến mức nào quanh x trong lớp c. Mật độ đạt đỉnh tại trung bình của lớp.',ranges[8]),
    p('Ở đây ~x~ là một số đo, chẳng hạn dung lượng thư. Trong mỗi lớp, ~\\mu_c~ là trung bình và ~\\sigma_c>0~ là độ lệch chuẩn. Hàm ~f~ cho mật độ tại giá trị đang xét.'),
    p('Nếu thư rác có dung lượng trung bình 50 kilobyte và độ lệch chuẩn 10 kilobyte, tại ~x=50~ số mũ bằng 0. Mật độ là ~1/(10\\sqrt{2\\pi})\\approx0{,}0399~ trên mỗi kilobyte. Muốn tính xác suất cho một khoảng, ta lấy diện tích dưới đường cong trên khoảng đó.')
  ].join('')
}
