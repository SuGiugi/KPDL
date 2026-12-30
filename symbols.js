// Mỗi dòng tương ứng một mục trong namedFormulas, theo khóa chương và trang slide.
const formulaSymbols=new Map(String.raw`
#1:50–58
~x_i~ là giá trị thứ ~i~ trong ~n~ quan sát. ~w_i~ là trọng số của giá trị đó. ~\bar x~ là trung bình cộng, ~\bar x_w~ là trung bình có trọng số. ~\sum_i~ cộng trên mọi quan sát.
~x_{\min}~ và ~x_{\max}~ là giá trị nhỏ nhất và lớn nhất. Midrange là trung bình của hai giá trị này.
#1:60–75, 100
~Q_1,Q_3~ là phân vị 25% và 75%. ~\mathrm{IQR}~ là khoảng tứ phân vị. ~L,U~ là ngưỡng dưới và trên để phát hiện ngoại lệ theo quy tắc 1,5 lần IQR.
~\sigma^2~ là phương sai tổng thể. ~n~ là số phần tử, ~x_i~ là giá trị thứ ~i~, ~\bar x~ là trung bình. ~\sum x_i^2~ cộng các bình phương, còn ~\bar x^2~ là bình phương trung bình.
~x_i~ là quan sát thứ ~i~, ~\bar x~ là trung bình của ~n~ quan sát. ~n-1~ là số bậc tự do. ~s^2~ là phương sai mẫu hiệu chỉnh, ~s~ là độ lệch chuẩn mẫu.
#1:78–85, 98, 101–103
~X,Y~ là hai biến có ~n~ cặp quan sát. ~d_{x_i}=x_i-\bar x~, ~d_{y_i}=y_i-\bar y~ là độ lệch so với trung bình. ~\mathrm{cov}_s~ là hiệp phương sai mẫu, ~s_x,s_y~ là độ lệch chuẩn mẫu và ~r~ là hệ số Pearson.
~r~ đo tương quan Pearson giữa hai biến có độ lệch ~d_{x_i}=x_i-\bar x~, ~d_{y_i}=y_i-\bar y~. ~X_c~ là ma trận ~n~ hàng đã trừ trung bình từng cột. ~\top~ chỉ chuyển vị, ~S~ là ma trận hiệp phương sai mẫu.
#1:87–88
~R_X,R_Y~ là hai dãy hạng của cùng các đối tượng. ~r~ tính Pearson trên hai dãy hạng để được hệ số Spearman ~\rho_s~. Các giá trị bằng nhau nhận hạng trung bình.
~n~ là số đối tượng, ~d_i~ là hiệu hai hạng của đối tượng ~i~. Công thức tính ~\rho_s~ này áp dụng khi không có đồng hạng.
#1:90–96, 104
~R_i,C_j~ là tổng hàng ~i~ và cột ~j~, ~N~ là tổng số quan sát. ~O_{ij},E_{ij}~ là tần số thực tế và kỳ vọng khi độc lập. ~\chi^2~ cộng đóng góp của mọi ô.
~df~ là số bậc tự do. ~r,c~ là số hàng và số cột của bảng chéo, bỏ hàng và cột tổng.
#2:38–51, 60
~a,b~ là hai đầu miền giá trị. ~k~ là số khoảng, ~w~ là độ rộng mỗi khoảng. ~t_i~ là mốc thứ ~i~, với ~i=0,\ldots,k~.
~a,b~ là cận dưới và trên dương. ~k~ là số khoảng. ~t_i~ là mốc thứ ~i~ từ 0 đến ~k~. Hai mốc liên tiếp có tỷ số ~(b/a)^{1/k}~.
~t~ là từ, ~d~ là văn bản. ~\mathrm{tf}(t,d)~ là tần số từ trong văn bản. ~N~ là số văn bản, ~df_t~ là số văn bản chứa từ. ~\log(N/df_t)~ là trọng số IDF.
#2:52–59
~x~ là giá trị gốc trong miền ~[m,M]~. ~a,b~ là cận mới. ~\hat x~ là giá trị sau đổi thang đo. Cần ~M>m~.
~x~ là giá trị gốc, ~\bar x,s~ là trung bình và độ lệch chuẩn. ~z~ đo độ lệch theo đơn vị ~s~. Với phép dịch dấu phẩy, ~j~ là số nguyên không âm nhỏ nhất để mọi giá trị mới ~x'~ có trị tuyệt đối dưới 1.
#2:62–75
~X_c~ là dữ liệu ~n~ hàng đã trừ trung bình từng cột. ~\top~ chỉ chuyển vị. ~S~ là ma trận hiệp phương sai mẫu, ~v_i~ là vector riêng và ~\lambda_i~ là trị riêng tương ứng.
~X_c~ là dữ liệu đã trừ trung bình. ~V_k~ chứa ~k~ trục chính đầu tiên, ~Z~ là tọa độ sau chiếu. ~\lambda_i~ là các trị riêng xếp giảm dần trên ~d~ chiều. ~\mathrm{EVR}_k~ là tỷ lệ phương sai giữ lại.
#2:77–100
~N,n~ là cỡ tổng thể và cỡ mẫu. ~N_h,n_h~ là hai cỡ tương ứng ở tầng ~h~. Khi lấy mẫu hệ thống, ~k~ là bước nhảy làm tròn xuống, ~r~ là vị trí bắt đầu, ~i_j~ là vị trí lần lấy thứ ~j~.
#3:4–23
~c~ là lớp đang xét, ~x~ là dữ kiện. ~P(c)~ là xác suất tiên nghiệm, ~P(x\mid c)~ là khả năng quan sát ~x~ trong lớp ~c~. Mẫu số cộng trên mọi lớp ~k~ để chuẩn hóa thành xác suất hậu nghiệm ~P(c\mid x)~.
~n_c~ là số mẫu huấn luyện thuộc lớp ~c~, ~n~ là tổng số mẫu huấn luyện. Tỷ lệ này ước lượng xác suất lớp ~P(c)~ trước khi biết đặc trưng.
~P(c)~ là xác suất lớp, ~x_j~ là đặc trưng thứ ~j~. ~\prod_j~ nhân các xác suất có điều kiện ~P(x_j\mid c)~. ~s_c~ là điểm của lớp, ~\hat c~ là lớp có điểm cao nhất.
~s_c~ là điểm lớp ~c~, ~P(c)~ là xác suất tiên nghiệm. ~\sum_j~ cộng log xác suất của từng đặc trưng ~x_j~ khi biết lớp. Dùng cùng cơ số log cho mọi lớp.
~X_j~ là thuộc tính thứ ~j~, ~v~ là giá trị đang xét. Trong ~n_c~ mẫu lớp ~c~ có ~n_{jvc}~ mẫu nhận giá trị ~v~. ~K~ là số giá trị khả dĩ, ~\alpha~ là lượng cộng vào mỗi số đếm.
~x~ là giá trị quan sát. ~\mu_c,\sigma_c~ là trung bình và độ lệch chuẩn trong lớp ~c~. ~f(x\mid c)~ là mật độ chuẩn tại ~x~, ~\exp(t)=e^t~ và ~\pi\approx3{,}1416~.
#3:25–51
~D~ là tập ~n~ mẫu tại nút. ~p_c~ là tỷ lệ lớp ~c~. ~H(D)~ là entropy tính bằng bit vì dùng ~\log_2~. ~n_j,w_j~ là số mẫu và tỷ trọng của nhánh ~j~.
~A~ là thuộc tính dùng để chia nút ~D~. ~D_j~ là tập con ở nhánh ~j~, ~w_j~ là tỷ trọng của nhánh. Gain là mức giảm entropy ~H~ sau khi chia.
#3:52–61
~w_j~ là tỷ lệ mẫu vào nhánh ~j~. SplitInfo là entropy của các tỷ lệ nhánh. Gain là mức giảm entropy lớp. ~GR~ là tỷ số giữa hai đại lượng khi SplitInfo dương.
~p_c~ là tỷ lệ lớp ~c~ tại nút ~D~. ~G~ đo độ hỗn tạp Gini. ~D_j,w_j~ là tập mẫu và tỷ trọng của nhánh ~j~. ~\Delta G~ là mức giảm Gini.
#3:63–80
~A\to c~ dự đoán lớp ~c~ khi thỏa điều kiện ~A~. Trong ~n~ mẫu có ~n_A~ mẫu thỏa điều kiện, trong đó ~n_{A,c}~ mẫu đúng lớp. Coverage đo độ phủ, accuracy đo tỷ lệ đúng trong phần được phủ.
#3:82–85
~N_k(x)~ gồm ~k~ láng giềng gần nhất của ~x~. ~w_i,y_i~ là trọng số và nhãn của láng giềng ~i~. ~\mathbf1[y_i=c]~ bằng 1 khi nhãn trùng lớp ~c~, còn lại bằng 0. ~\arg\max~ chọn lớp ~\hat c~ có tổng phiếu lớn nhất.
#3:87–96
~\theta_0~ là hệ số chặn, ~\theta_j~ là hệ số của đặc trưng ~x_j~. ~z~ là điểm tuyến tính. Hàm sigmoid ~\sigma~ chuyển ~z~ thành xác suất lớp dương ~p~. ~e~ là cơ số log tự nhiên.
~i~ là chỉ số mẫu, ~y_i~ là nhãn 0 hoặc 1, ~p_i~ là xác suất dự đoán lớp 1. ~\ln~ là log tự nhiên. ~\ell~ cộng log xác suất của các nhãn thật.
~\theta_j~ là hệ số cần cập nhật, ~\alpha~ là tốc độ học, ~\lambda~ là hệ số phạt. ~x_{ij}~ là đặc trưng ~j~ của mẫu ~i~, ~y_i~ là nhãn thật, ~p_i~ là xác suất dự đoán lớp 1. ~\gets~ chỉ phép gán giá trị mới.
#3:97–105
~x_i~ là vector đặc trưng, ~\theta_c^\top x_i~ là tích vô hướng với trọng số lớp ~c~. ~\exp~ lấy mũ cơ số ~e~. Mẫu số cộng trên mọi lớp ~k~. ~p_{ic}~ là xác suất lớp ~c~, ~\ell~ cộng log xác suất của nhãn thật ~y_i~.
~\nabla_{\theta_c}\ell~ là gradient của log hợp lý theo trọng số lớp ~c~. ~\mathbf1[y_i=c]~ bằng 1 nếu nhãn thật của mẫu ~i~ là ~c~, bằng 0 nếu khác. ~p_{ic}~ là xác suất dự đoán, ~x_i~ là vector đặc trưng.
#3:107–123
~N~ là tổng số mẫu. ~TP,TN~ là số mẫu dương và âm được phân loại đúng. ~Acc~ là tỷ lệ đúng, ~Err~ là tỷ lệ sai.
~TP~ là số dương thật được phát hiện, ~FP~ là số báo động nhầm, ~FN~ là số dương bị bỏ sót. ~P~ là precision, ~R~ hay ~TPR~ là recall.
~P,R~ là precision và recall. ~\beta~ điều chỉnh trọng số của recall trong ~F_\beta~. ~F_1~ dùng ~\beta=1~. ~TP,FP,FN~ lần lượt đếm dương đúng, dương giả và âm giả.
~C~ là số lớp. ~P_c~ là precision của lớp ~c~, ~TP_c,FP_c~ là số dự đoán vào lớp đó đúng và sai. Macro lấy trung bình các lớp, micro gộp số đếm trước khi chia.
#3:124–131
~FP~ là số mẫu âm bị báo dương, ~TN~ là số mẫu âm nhận đúng. ~FPR~ là tỷ lệ báo dương nhầm trên toàn bộ mẫu âm. Specificity là tỷ lệ nhận đúng mẫu âm.
~(x_i,y_i)~ là điểm ROC thứ ~i~ với hoành độ FPR và tung độ TPR, xếp theo FPR tăng dần. ~x_{i+1}-x_i~ là chiều rộng hình thang. AUC cộng diện tích các hình thang.
#3:132–140
~n~ là số mẫu gốc và số lượt rút có hoàn lại. ~1-1/n~ là xác suất bỏ qua một mẫu cụ thể trong một lượt. ~P(\mathrm{out})~ là xác suất mẫu đó vắng cả ~n~ lượt, tiến tới ~1/e~ khi ~n~ tăng.
#3:141–151
~b~ đếm mẫu chỉ mô hình thứ nhất đúng, ~c~ đếm mẫu chỉ mô hình thứ hai đúng. ~\chi^2~ là thống kê McNemar có hiệu chỉnh liên tục, ~df~ là số bậc tự do.
~k~ là số cặp, ~d_i~ là hiệu của cặp thứ ~i~, ~\bar d~ là hiệu trung bình. ~s_d^2,s_d~ là phương sai mẫu và độ lệch chuẩn của các hiệu. ~t~ là thống kê kiểm định, ~df~ là số bậc tự do.
#3:152–156
~p_i^{(j)}~ là hiệu tỷ lệ lỗi của hai mô hình ở lần chia ~i~, lượt ~j~. Hai lượt đổi vai trò tập học và kiểm thử. ~\bar p_i~ là hiệu trung bình, ~s_i^2~ là tổng bình phương độ lệch của hai lượt.
~p_1^{(1)}~ là hiệu tỷ lệ lỗi ở lượt đầu của lần chia đầu tiên. ~s_i^2~ đo biến thiên giữa hai lượt của lần chia ~i~. ~t~ dùng căn của trung bình năm giá trị này làm mẫu số.
#4:4–11
~x_i,y_i~ là hai tọa độ cùng vị trí. ~p~ là bậc của khoảng cách Minkowski ~d_p~, với ~p=1~ cho Manhattan và ~p=2~ cho Euclidean. Khoảng cách Hamming ~d_H~ cộng 1 cho mỗi vị trí khác nhau.
~x^\top y~ là tích vô hướng. ~\Vert x\Vert_2,\Vert y\Vert_2~ là độ dài Euclidean của hai vector khác 0. ~\mathrm{cos}~ đo độ tương tự về hướng, ~d_{\cos}~ là khoảng cách cosine.
#4:13–16
~P,Q~ là hai phân phối, ~p_i,q_i~ là xác suất của cùng biến cố ~i~. ~D(P\Vert Q)~ là phân kỳ KL theo chiều từ ~P~ đến ~Q~. ~M~ là phân phối trung bình theo từng biến cố.
~D~ là phân kỳ KL, ~M=(P+Q)/2~ là phân phối trung bình. Biểu thức đầu cộng hai phân kỳ tới ~M~. Biểu thức sau lấy trung bình hai chiều giữa ~P~ và ~Q~.
#4:18–24
~m~ là số thuộc tính định danh so sánh được, ~s~ là số thuộc tính trùng nhau. ~d_{\rm nom}~ là tỷ lệ khác nhau. Với thuộc tính thứ bậc, ~r~ là hạng từ 1 đến ~K~, ~z~ là hạng sau chuẩn hóa.
~d_k~ là độ khác biệt ở thuộc tính ~k~. ~\delta_k~ là trọng số, bằng 0 nếu bỏ qua thuộc tính đó. ~d_{\rm mix}~ là trung bình có trọng số khi tổng trọng số dương.
#4:26–30
~A,B~ là hai tập hợp. ~\vert A\cap B\vert~ đếm phần tử chung, ~\vert A\cup B\vert~ đếm phần tử thuộc ít nhất một tập. ~d_J~ là khoảng cách Jaccard khi hợp khác rỗng.
~D_{ij}~ là chi phí đổi ~i~ ký tự đầu của chuỗi ~x~ thành ~j~ ký tự đầu của ~y~. Ba dòng xét xóa, chèn và thay hoặc giữ ký tự. ~\mathbf1[x_i\ne y_j]~ bằng 1 khi hai ký tự khác nhau. ~\min~ chọn chi phí thấp nhất.
#5:4–19, 21–31
~m~ là số ô, ~n~ là tổng số điểm. Ô ~i~ có ~n_i~ điểm và tỷ lệ ~p_i~. ~H~ là entropy tính bằng bit, ~\log_2 m~ là entropy cực đại và ~H_N~ là entropy chuẩn hóa khi ~m>1~.
#5:32–36
~D~ là tập dữ liệu, ~d~ là hàm khoảng cách. ~a_i~ đo từ điểm thật ~x_i~ đến điểm thật khác gần nhất. ~b_i~ đo từ điểm ngẫu nhiên ~y_i~ đến điểm thật gần nhất.
~a_i~ là khoảng cách láng giềng gần nhất của điểm thật, ~b_i~ là khoảng cách từ điểm ngẫu nhiên đến dữ liệu. ~H~ là thống kê Hopkins, lấy tổng các ~b_i~ chia cho tổng cả hai nhóm.
#5:38–51
~A,B~ là hai cụm có ~n_A,n_B~ điểm. ~d(x,y)~ là khoảng cách giữa một điểm mỗi cụm. ~D_{\rm avg}~ lấy trung bình trên ~n_A n_B~ cặp.
~A\cup B~ là cụm sau gộp, ~C~ là cụm còn lại. ~D(A,C),D(B,C)~ là khoảng cách trung bình trước gộp. ~n_A,n_B~ là số điểm dùng làm trọng số.
~C~ là cụm có tâm ~\mu_C~. Bán kính ~r(C)~ lấy khoảng cách ~d~ lớn nhất từ điểm ~x~ đến tâm. Đường kính ~\Delta(C)~ lấy khoảng cách lớn nhất giữa hai điểm ~x,y~ trong cụm.
#5:53–66
~k~ là số cụm, ~C_j~ là cụm thứ ~j~ có tâm ~\mu_j~. ~\Vert x-\mu_j\Vert_2^2~ là bình phương khoảng cách Euclidean từ điểm ~x~ đến tâm. ~J~ cộng sai số của mọi điểm.
~c_i~ là nhãn cụm của điểm ~x_i~. ~\arg\min_j~ chọn chỉ số tâm ~\mu_j~ gần nhất theo khoảng cách Euclidean. ~n_j~ là số điểm trong ~C_j~ dùng để tính lại tâm.
#5:67–71
~D~ là tập dữ liệu, ~M~ là tập đại diện lấy từ ~D~. Với mỗi điểm ~x_i~, chọn khoảng cách ~d~ nhỏ nhất đến một đại diện ~m~. ~J_{\rm medoid}~ là tổng các khoảng cách đó.
~C_j~ là cụm thứ ~j~, ~m_j~ là vector trung vị theo từng tọa độ. ~\Vert x-m_j\Vert_1~ là khoảng cách Manhattan. ~J_{\rm median}~ cộng khoảng cách của mọi điểm đến trung vị cụm.
#5:73–85
~p(x)~ là mật độ hỗn hợp tại ~x~. Mỗi thành phần trong ~k~ phân phối chuẩn ~\mathcal N~ có trọng số ~\pi_j~, trung bình ~\mu_j~ và phương sai ~\sigma_j^2~. Các trọng số không âm có tổng bằng 1.
~\ell~ là tổng log mật độ hỗn hợp ~p~ tại các mẫu ~x_i~. ~\pi_j,f_j~ là trọng số và mật độ thành phần ~j~. ~\gamma_{ij}~ là xác suất mẫu ~i~ thuộc thành phần ~j~ sau khi chuẩn hóa trên mọi thành phần ~l~.
#5:86–102
~x,\mu~ là vector quan sát và trung bình trên ~d~ chiều. ~\Sigma~ là ma trận hiệp phương sai, ~\Sigma^{-1}~ là nghịch đảo, ~\det\Sigma~ là định thức. ~\top~ chỉ chuyển vị và ~\exp~ lấy mũ cơ số ~e~.
~\gamma_{ij}~ là xác suất mẫu ~x_i~ thuộc thành phần ~j~. ~N_j~ là số mẫu hiệu dụng của thành phần đó trong ~n~ mẫu. ~\pi_j~ là trọng số mới, ~\mu_j~ là trung bình có trọng số mới.
~\Sigma_j~ là ma trận hiệp phương sai của thành phần ~j~. ~x_i-\mu_j~ là độ lệch so với tâm, nhân với chuyển vị của nó tạo ma trận. ~\gamma_{ij}~ là trọng số mẫu và ~N_j~ là tổng trọng số.
#5:104–112
~D~ là tập dữ liệu, ~x~ là điểm đang xét, ~\varepsilon~ là bán kính. ~N_\varepsilon(x)~ gồm mọi điểm ~y~ có khoảng cách ~d(x,y)~ không vượt bán kính, kể cả ~x~.
~\vert N_\varepsilon(x)\vert~ đếm số điểm trong bán kính ~\varepsilon~ kể cả ~x~. MinPts là số điểm tối thiểu. ~\mathrm{core}(x)~ nghĩa là ~x~ là điểm lõi, ~\iff~ nghĩa là khi và chỉ khi.
#5:114–132
~C_i~ là cụm chứa điểm ~i~, ~d(i,j)~ là khoảng cách đến điểm ~j~. ~a_i~ là khoảng cách trung bình trong cụm, loại chính ~i~. ~b_i~ là trung bình nhỏ nhất trong các cụm khác ~C~. ~\vert C\vert~ là số điểm của cụm.
~a_i~ đo độ xa trung bình trong cụm, ~b_i~ đo độ xa trung bình đến cụm khác gần nhất. ~s_i~ là silhouette của điểm ~i~, ~\bar s~ là trung bình trên ~n~ điểm. Điểm ở cụm chỉ có một phần tử nhận ~s_i=0~ theo quy ước.
#6:3–23
~D~ gồm ~N~ giao dịch. Với mỗi giao dịch ~T~, chỉ báo ~\mathbf1[X\subseteq T]~ bằng 1 nếu ~T~ chứa toàn bộ tập mục ~X~, bằng 0 nếu không. ~n(X)~ là số giao dịch chứa ~X~, ~s(X)~ là độ hỗ trợ.
~X,Y~ là vế trái và phải của luật. ~s(X\cup Y)~ là tỷ lệ giao dịch chứa cả hai vế, cũng là độ hỗ trợ của luật. ~c~ là độ tin cậy, tính trên các giao dịch chứa ~X~.
#6:25–41
~X\subseteq Y~ nghĩa là mọi mục trong ~X~ đều thuộc ~Y~. ~s~ là độ hỗ trợ. Với ~N~ giao dịch và ngưỡng tỷ lệ ~s_{\min}~, ~n_{\min}~ là số giao dịch tối thiểu, làm tròn lên bằng ~\lceil\cdot\rceil~.
#6:43–48
~F~ là tập mục thường xuyên, ~A~ là vế trái, ~F\setminus A~ gồm các mục còn lại. ~n(F),n(A)~ đếm giao dịch chứa từng tập. ~c~ là độ tin cậy của luật.
~k~ là số mục trong một tập cố định, ~N_{\rm rules}~ đếm cách chia tập đó thành hai vế khác rỗng. ~d~ là số mục toàn miền, ~N_{\rm all}~ đếm mọi luật có hai vế rời nhau và khác rỗng.
#6:68–85
Với luật ~X\to Y~, ~a=P(X)~, ~b=P(Y)~, ~h=P(X\cap Y)~ là xác suất cùng xuất hiện, ~c=h/a~ là độ tin cậy. Lift ~L~ so tỷ số, leverage ~\mathrm{lev}~ đo chênh lệch so với mức độc lập ~ab~.
~a,b~ là xác suất xuất hiện vế trái và phải, ~h~ là xác suất có cả hai, ~c=h/a~ là độ tin cậy. Jaccard ~J~ chia phần giao cho hợp. Conviction so xác suất thiếu vế phải chung ~1-b~ với xác suất thiếu khi có vế trái ~1-c~.
#7:4–30
~u~ là người dùng, ~I_u~ là tập mục đã tương tác. ~\hat r_{ui}~ là điểm dự đoán cho mục ~i~. TopK trả về ~k~ mục ngoài ~I_u~ có điểm cao nhất.
#7:32–41
~m,n~ là số người dùng và số mục. ~\Omega~ là tập ô đã có đánh giá, ~\vert\Omega\vert~ là số ô đó. Density là tỷ lệ ô đã biết, sparsity là tỷ lệ ô còn thiếu.
#7:42–54
~r_{uj}~ là điểm người dùng ~u~ cho mục ~j~, ~\mu_u~ là điểm trung bình của người đó, ~a_{uj}~ là độ lệch. ~J~ là giao của hai tập mục ~I_u,I_v~ mà ~u,v~ đã đánh giá.
~a_{uj},a_{vj}~ là độ lệch điểm của ~u,v~ so với trung bình riêng trên mục ~j~. ~J~ là tập mục chung. ~s_{uv}~ là độ tương tự, ~w_{uv}~ là trọng số sau khi giảm ảnh hưởng nếu số mục chung ~\vert J\vert~ dưới ngưỡng ~\beta~.
~\hat r_{ui}~ là điểm dự đoán cho người dùng ~u~ và mục ~i~. ~N~ gồm các láng giềng ~v~ đã chấm ~i~. ~w_{uv}~ là trọng số, ~r_{vi}~ là điểm thật, ~\mu_u,\mu_v~ là trung bình riêng. Mẫu số cộng trị tuyệt đối các trọng số.
~\hat r^{(z)}_{ui}~ là dự đoán theo điểm chuẩn hóa. ~\mu_u,\sigma_u~ là trung bình và độ lệch chuẩn của ~u~. Với láng giềng ~v\in N~, ~a_{vi}~ là độ lệch điểm mục ~i~, ~\sigma_v~ là độ lệch chuẩn và ~w_{uv}~ là trọng số.
#7:55–65
~U~ gồm người dùng đã chấm cả hai mục ~i,j~. ~a_{ui},a_{uj}~ là điểm sau khi trừ trung bình của người dùng ~u~. ~s_{ij}~ là cosine hiệu chỉnh giữa hai mục.
~N_i(u)~ gồm các mục ~j~ gần mục ~i~ mà người dùng ~u~ đã chấm. ~s_{ij}~ là độ tương tự, ~r_{uj}~ là điểm đã cho. ~\hat r_{ui}~ là dự đoán sau khi chia cho tổng trị tuyệt đối trọng số.
#7:67–81
~R~ là ma trận đánh giá. ~U,V~ chứa các vector kỳ dị trái và phải. ~\Sigma~ chứa giá trị kỳ dị trên đường chéo, ~\top~ chỉ chuyển vị. ~R_d~ giữ ~d~ thành phần lớn nhất qua ~U_d,\Sigma_d,V_d~.
~m,n~ là số người dùng và số mục. ~d~ là số chiều giữ lại. ~U_d~ có ~m~ hàng, ~V_d~ có ~n~ hàng, mỗi ma trận có ~d~ cột. ~\mathbb R~ chỉ các phần tử là số thực.
~u^\top~ là hàng đánh giá của người dùng, ~i~ là cột đánh giá của mục. ~\top~ chỉ chuyển vị. Chiếu qua các trục ~V_d,U_d~ cho tọa độ ~z_u,z_i~ trong không gian ~d~ chiều.
~R~ là ma trận gốc, ~R_d~ là xấp xỉ hạng ~d~. ~\Vert\cdot\Vert_F^2~ cộng bình phương mọi phần tử. ~\sigma_j~ là giá trị kỳ dị thứ ~j~, với ~j>d~ là các thành phần bỏ đi.
#7:83–91
~K~ là ma trận Katz, ~A~ là ma trận kề, ~\ell~ là độ dài bước đi và ~\beta~ là hệ số suy giảm mỗi bước. ~I~ là ma trận đơn vị, ~{}^{-1}~ chỉ nghịch đảo. Trừ ~I~ để bỏ bước đi độ dài 0.
~\rho(A)~ là bán kính phổ của ma trận kề, dùng để giới hạn hệ số suy giảm ~\beta~. ~w_{ij}~ là trọng số từ đỉnh ~i~ đến ~j~. ~P_{ij}~ là xác suất chuyển sau khi chia cho tổng trọng số đi ra tới các đỉnh ~k~.
#7:93–113
~v~ là mức điểm ứng viên cho mục ~i~ của người dùng ~u~. ~P(r_{ui}=v)~ là xác suất tiên nghiệm. ~\prod~ nhân các xác suất quan sát điểm ~r_{uj}~ trên từng mục ~j\in I_u~ khi giả sử điểm ~v~, cho điểm số ~s_v~.
~v~ là mức đánh giá có thể có, ~s_v~ là điểm số chưa chuẩn hóa của mức đó. ~\hat r^{MAP}~ chọn mức có điểm số lớn nhất. ~\hat r^E~ lấy trung bình các mức với trọng số ~s_v~.
#7:115–132
~P,Q~ là ma trận nhân tố người dùng và mục. ~p_u,q_i~ là vector tương ứng, ~\top~ chỉ chuyển vị. ~\hat R~ là ma trận dự đoán, ~\hat r_{ui}~ là điểm dự đoán. ~e_{ui}~ bằng điểm thật ~r_{ui}~ trừ dự đoán.
~J~ là nửa tổng bình phương sai số ~e_{ui}~ trên tập đánh giá đã biết ~\Omega~. ~\nabla_{p_u}J~ là gradient theo vector người dùng ~p_u~. ~I_u~ là tập mục đã chấm, ~q_i~ là vector mục ~i~.
#7:133–141
~\hat r_{ui}~ là điểm dự đoán. ~\mu~ là trung bình toàn bộ đánh giá, ~b_u,b_i~ là độ lệch riêng của người dùng và mục. ~p_u^\top q_i~ là tích vô hướng của hai vector nhân tố ẩn.
~J_{ui}~ là mất mát cho một đánh giá, ~e~ là điểm thật trừ dự đoán. ~\lambda~ điều chỉnh mức phạt trên bình phương độ dài hai vector ~p_u,q_i~ và bình phương hai độ lệch ~b_u,b_i~.
~p_u,p_u'~ là vector người dùng trước và sau cập nhật. ~q_i~ là vector mục, ~e~ là sai số thực trừ dự đoán, ~\alpha~ là tốc độ học và ~\lambda~ là hệ số phạt.
~q_i,p_u~ là vector mục và người dùng trước cập nhật. ~b~ là độ lệch của người dùng hoặc mục. Dấu phẩy trên chỉ giá trị mới. ~e~ là sai số thực trừ dự đoán, ~\alpha~ là tốc độ học và ~\lambda~ là hệ số phạt.
#7:143–159
~p_u,x_i~ là hồ sơ người dùng và vector nội dung mục. ~s(u,i)~ là tích vô hướng chia cho tích độ dài. ~s_{\rm mix}~ kết hợp điểm lọc cộng tác ~s_{\rm CF}~ và điểm nội dung ~s_{\rm CB}~ với trọng số ~w~ và ~1-w~.
#7:161–182
~L_u~ là danh sách gợi ý cho ~u~, ~\bigcup_u L_u~ gom các mục khác nhau đã gợi ý. ~I~ là toàn bộ danh mục. Coverage đo tỷ lệ mục đã xuất hiện. CTR chia số lượt nhấp ~N_{\rm click}~ cho số lượt hiển thị ~N_{\rm impression}~.
#7:183–188
~E~ là tập cặp người dùng và mục để đánh giá, ~\vert E\vert~ là số cặp. ~e_{ui}~ là sai số của cặp ~(u,i)~. MAE lấy trung bình trị tuyệt đối sai số. RMSE lấy căn của trung bình bình phương sai số.
~r_{\min},r_{\max}~ là điểm thấp nhất và cao nhất của thang đo. Chia sai số tuyệt đối trung bình MAE và căn sai số bình phương trung bình RMSE cho độ rộng thang đo để được NMAE và NRMSE.
#7:189–192
~R_{\rm true},R_{\rm pred}~ là hạng thật và hạng dự đoán của ~n~ mục cho người dùng ~u~. ~r~ tính Pearson trên hạng để được Spearman ~\rho_u~. Kendall ~\tau_u~ dùng số cặp thuận ~C~ và nghịch ~D~ trên tổng số cặp khi không đồng hạng.
#7:193–199
~F(u,j)~ là lợi ích của mục ~j~ cho người dùng ~u~. ~r_{uj}~ là điểm thật, ~C_u~ là ngưỡng trung tính. ~\max~ giữ phần vượt ngưỡng. ~v_j~ là vị trí từ 1, ~\alpha~ là số bậc khiến trọng số giảm một nửa.
~R_u@k~ cộng lợi ích ~F(u,j)~ của các mục ~j~ có vị trí ~v_j~ trong ~k~ hạng đầu. ~R_u~ là điểm của người dùng ~u~ ở phạm vi đang xét, ~R~ là tổng điểm qua mọi người dùng.
~L~ là danh sách ~k~ mục được gợi ý, ~G~ là tập mục liên quan. ~\vert L\cap G\vert~ đếm số gợi ý đúng. Precision chia cho số gợi ý ~k~, recall chia cho số mục liên quan ~\vert G\vert~.
`.trim().slice(1).split('\n#').map(section=>{
  const [key,...rows]=section.split('\n')
  return [key,rows]
}))

// Ghép trước khi lọc để mỗi biểu thức luôn giữ đúng chú thích trong cả hai trang.
const symbolsByTex=new Map()
notes.forEach((chapter,j)=>chapter.forEach(([pages,,,,formula])=>{
  if(!formula)return
  const key=j+':'+pages
  namedFormulas(key,formula).forEach(([tex],i)=>symbolsByTex.set(tex,formulaSymbols.get(key)?.[i]))
}))
