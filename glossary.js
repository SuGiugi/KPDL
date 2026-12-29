// Tên đầy đủ và nghĩa theo cách dùng trong bài giảng.
const glossary = new Map(`
KPDL|Khai phá dữ liệu|Tên viết tắt của môn học (Data Mining).
KDD|Knowledge Discovery in Databases|Khám phá tri thức trong cơ sở dữ liệu.
CRISP-DM|Cross-Industry Standard Process for Data Mining|Quy trình chuẩn liên ngành cho khai phá dữ liệu.
IID|Independent and Identically Distributed|Các quan sát độc lập và có cùng phân phối.
IQR|Interquartile Range|Khoảng tứ phân vị, bằng Q₃ − Q₁.
cov|Covariance|Hiệp phương sai.
df|Degrees of Freedom|Số bậc tự do trong kiểm định thống kê.
GPS|Global Positioning System|Hệ thống định vị toàn cầu.
TF-IDF|Term Frequency – Inverse Document Frequency|Tần suất từ trong tài liệu nhân với tần suất tài liệu nghịch đảo.
TF|Term Frequency|Tần suất xuất hiện của từ trong một tài liệu.
DF|Document Frequency|Số tài liệu chứa một từ, ký hiệu dfₜ trong công thức TF-IDF.
IDF|Inverse Document Frequency|Tần suất tài liệu nghịch đảo, thường tính bằng log(N/dfₜ).
LSA|Latent Semantic Analysis|Phân tích ngữ nghĩa tiềm ẩn.
SAX|Symbolic Aggregate Approximation|Xấp xỉ chuỗi thời gian bằng cách tổng hợp theo cửa sổ rồi mã hóa thành ký hiệu.
PCA|Principal Component Analysis|Phân tích thành phần chính.
EVR|Explained Variance Ratio|Tỷ lệ phương sai được giải thích bởi các thành phần đã chọn.
ID3|Iterative Dichotomiser 3|Thuật toán xây dựng cây quyết định dùng độ lợi thông tin.
C4.5|C4.5|Tên phiên bản thuật toán cây quyết định cải tiến từ ID3, dùng tỷ số độ lợi.
CART|Classification and Regression Trees|Cây phân lớp và hồi quy.
GR|Gain Ratio|Tỷ số độ lợi.
SplitInfo|Split Information|Thông tin phân tách theo tỷ lệ mẫu ở các nhánh.
k-NN|k-Nearest Neighbors|Phương pháp k láng giềng gần nhất.
GD|Gradient Descent|Phương pháp hạ gradient.
SGD|Stochastic Gradient Descent|Phương pháp hạ gradient ngẫu nhiên.
L-BFGS|Limited-memory Broyden–Fletcher–Goldfarb–Shanno|Thuật toán tối ưu tựa Newton tiết kiệm bộ nhớ.
Acc|Accuracy|Tỷ lệ dự đoán đúng.
Err|Error Rate|Tỷ lệ dự đoán sai.
TP|True Positive|Dương tính thật. Mẫu dương được dự đoán dương.
TN|True Negative|Âm tính thật. Mẫu âm được dự đoán âm.
FP|False Positive|Dương tính giả. Mẫu âm bị dự đoán dương.
FN|False Negative|Âm tính giả. Mẫu dương bị dự đoán âm.
TPR|True Positive Rate|Tỷ lệ dương tính thật, còn gọi là recall hoặc độ nhạy.
FPR|False Positive Rate|Tỷ lệ dương tính giả trong số các mẫu âm thực tế.
F₁|F1-score|Điểm F với β = 1, bằng trung bình điều hòa của precision và recall.
F₂|F2-score|Điểm F với β = 2, ưu tiên recall hơn precision.
Fβ|F-beta score|Điểm F có tham số β điều chỉnh mức ưu tiên cho recall.
ROC|Receiver Operating Characteristic|Đường cong biểu diễn TPR theo FPR khi thay đổi ngưỡng.
AUC|Area Under the Curve|Diện tích dưới đường cong. Trong phần ROC, đây là diện tích dưới đường ROC.
PR|Precision–Recall|Đường cong biểu diễn độ chính xác của các dự đoán dương theo độ bao phủ mẫu dương.
CV|Cross-Validation|Kiểm định chéo.
KL|Kullback–Leibler Divergence|Phân kỳ Kullback–Leibler giữa hai phân phối xác suất.
SSQ|Sum of Squared Distances|Tổng bình phương khoảng cách từ các điểm đến tâm cụm tương ứng.
PAM|Partitioning Around Medoids|Phân hoạch quanh các điểm đại diện thuộc tập dữ liệu.
GMM|Gaussian Mixture Model|Mô hình hỗn hợp Gaussian.
EM|Expectation–Maximization|Thuật toán lặp giữa bước kỳ vọng và bước cực đại hóa.
E-step|Expectation Step|Bước kỳ vọng của thuật toán EM.
M-step|Maximization Step|Bước cực đại hóa của thuật toán EM.
DBSCAN|Density-Based Spatial Clustering of Applications with Noise|Phân cụm không gian dựa trên mật độ, có xét nhiễu.
MinPts|Minimum Points|Số điểm tối thiểu trong lân cận để một điểm là điểm lõi.
sup|Support|Độ hỗ trợ, có thể biểu diễn bằng số giao dịch hoặc tỷ lệ giao dịch.
conf|Confidence|Độ tin cậy của luật kết hợp.
minsup|Minimum Support|Ngưỡng độ hỗ trợ tối thiểu.
minconf|Minimum Confidence|Ngưỡng độ tin cậy tối thiểu.
FP-Tree|Frequent Pattern Tree|Cây mẫu phổ biến. FP ở đây là Frequent Pattern.
FP-Growth|Frequent Pattern Growth|Thuật toán khai phá bằng cách mở rộng mẫu phổ biến.
lev|Leverage|Chênh lệch giữa xác suất đồng xuất hiện và mức kỳ vọng khi độc lập.
conv|Conviction|Độ thuyết phục của luật kết hợp.
CF|Collaborative Filtering|Lọc cộng tác.
CB|Content-Based|Dựa trên nội dung của mục được gợi ý.
SVD|Singular Value Decomposition|Phân rã giá trị kỳ dị.
MAP|Maximum A Posteriori|Chọn lớp hoặc giá trị có xác suất hậu nghiệm lớn nhất.
MF|Matrix Factorization|Phân rã ma trận thành các nhân tử.
CTR|Click-Through Rate|Tỷ lệ lượt nhấp trên số lượt hiển thị.
MAE|Mean Absolute Error|Sai số tuyệt đối trung bình.
RMSE|Root Mean Squared Error|Căn bậc hai của trung bình bình phương sai số.
NMAE|Normalized Mean Absolute Error|Sai số tuyệt đối trung bình đã chuẩn hóa.
NRMSE|Normalized Root Mean Squared Error|Căn bậc hai của trung bình bình phương sai số đã chuẩn hóa.
PDF|Portable Document Format|Định dạng tài liệu di động, dùng cho tệp đề mẫu và bản in.
`.trim().split('\n').map(row=>{
  const [key,name,meaning]=row.split('|')
  return [key,{name,meaning}]
}))

// Ghép cụm dài trước để tách FP-Tree khỏi FP, TF-IDF khỏi TF.
const termNames=[...glossary.keys()].sort((a,b)=>b.length-a.length)
const termPattern=new RegExp('(?<![\\p{L}\\p{N}])('+termNames.map(key=>key.replaceAll('.','\\.')).join('|')+'|Minsup|Minconf|Conf)(?![\\p{L}\\p{N}])','gu')
function findTerms(text){
  return [...new Set((text.match(termPattern)||[]).map(key=>glossary.has(key)?key:key.toLowerCase()))]
}

// Chỉ khai báo các ký hiệu trong công thức và minh họa theo ngữ cảnh.
// Ví dụ, df trong thống kê khác df_t trong TF-IDF. PR trong F-score là tích P và R.
const extraTerms={
  '0:4–7, 16–21':['KPDL'],
  '1:78–85, 98, 101–103':['cov'],
  '2:38–51, 60':['TF','DF','IDF'],
  '2:62–75':['EVR'],
  '3:107–123':['Acc','Err','Fβ'],
  '3:132–140':['CV'],
  '3:141–151':['df'],
  '6:68–85':['lev','conv','conf'],
  '7:115–132':['MF'],
  '7:143–159':['CB','TF','DF','IDF']
}
function articleTerms(i,[pages,title,tip,body,,example],exercise){
  return [...new Set([...findTerms([title,tip,body,example,exercise].join(' ')),...(extraTerms[i+':'+pages]||[])])]
}
function termText(key){
  const {name,meaning}=glossary.get(key)
  return [key,name,meaning].join(' ')
}
function termList(keys){
  return '<dl class="terms">'+keys.map(key=>{
    const {name,meaning}=glossary.get(key)
    return `<div><dt>${key}</dt><dd>${name===key?'':'<b>'+name+'</b>'}<span>${meaning}</span></dd></div>`
  }).join('')+'</dl>'
}
function termBox(keys,open=false){
  if(!keys.length)return ''
  return `<details class="termBox" ${open?'open':''}><summary>Từ viết tắt · ${keys.length}</summary>${termList(keys)}</details>`
}
