# Business Rules AMS B2B

| ID | Tên ngắn | Phát biểu | Loại | Mức thực thi | Dùng ở | Trạng thái |
|---|---|---|---|---|---|---|
| BR-11 | AI không tự chọn tình huống KNIA | AI chỉ được đề xuất tình huống KNIA; tình huống áp dụng phải do nhân viên phụ trách xác nhận. | Ràng buộc | Chặn | UC-05, UC-07, UC-39, UC-40 | Đã duyệt |
| BR-12 | AI không chốt tỷ lệ lỗi | Tỷ lệ lỗi cuối phải do nhân viên phụ trách xác nhận; AI không được xác nhận thay người dùng. | Ràng buộc | Chặn | UC-05, UC-14 | Đã duyệt |
| BR-13 | Quy đổi điểm về phía khách hàng | Điểm điều chỉnh quy về phía khách hàng được tính bằng điểm phía khách hàng trừ điểm phía đối phương; điểm dương làm tăng và điểm âm làm giảm tỷ lệ lỗi khách hàng. | Tính toán | Ghi nhận | UC-14, UC-38, UC-42 | Đã duyệt |
| BR-14 | Mức cao nhất trong nhóm loại trừ | Mức tác động của các yếu tố cùng bên và cùng nhóm loại trừ được tính bằng mức lớn nhất sau khi quy đổi về phía khách hàng. | Tính toán | Ghi nhận | UC-14, UC-38, UC-42 | Đã duyệt |
| BR-15 | Không cộng chồng yếu tố chung | Mức tác động của lỗi đáng kể và lỗi nghiêm trọng cùng một bên được tính bằng mức lớn hơn, không cộng chồng hai loại. | Tính toán | Ghi nhận | UC-14, UC-38, UC-42 | Đã duyệt |
| BR-16 | Tỷ lệ trong khoảng 0–100 | Tỷ lệ lỗi khách hàng sau điều chỉnh phải được làm tròn và nằm trong khoảng từ 0 đến 100. | Tính toán | Ghi nhận | UC-14, UC-38, UC-42 | Đã duyệt |
| BR-17 | Yếu tố Đồng thuận được tính | Tỷ lệ lỗi hiện tại chỉ được tính từ các yếu tố ở trạng thái `Đồng thuận`. | Tính toán | Ghi nhận | UC-14, UC-38, UC-42 | Đã duyệt |
| BR-18 | Yếu tố Loại trừ không được tính | Yếu tố ở trạng thái `Loại trừ` không được tính vào tỷ lệ lỗi hiện tại hoặc khoảng dự kiến. | Tính toán | Ghi nhận | UC-14, UC-38 | Đã duyệt |
| BR-19 | Hai bên cộng đủ 100% | Tổng tỷ lệ lỗi của khách hàng và đối phương phải bằng 100%. | Tính toán | Chặn | UC-14 | Nháp |
| BR-20 | Căn cứ của yếu tố điều chỉnh | Yếu tố điều chỉnh chỉ được áp dụng khi có căn cứ từ bằng chứng, dữ liệu KNIA hoặc căn cứ thủ công do người dùng xác nhận. | Ràng buộc | Cảnh báo | UC-14, UC-38, UC-42 | Nháp |
| BR-21 | Mức điều chỉnh theo KNIA | Mức điều chỉnh do người dùng nhập phải thuộc các mức `%p` đã được KNIA quy định. | Ràng buộc | Chặn | UC-38 | Đã duyệt |
| BR-22 | Mã hợp đồng bắt buộc | Vụ việc phải có mã hợp đồng trước khi được tạo. | Ràng buộc | Chặn | UC-02 | Nháp |
| BR-23 | Biển số bắt buộc | Vụ việc phải có biển số xe trước khi được tạo. | Ràng buộc | Chặn | UC-02 | Nháp |
| BR-24 | Khách hàng bắt buộc | Vụ việc phải có tên khách hàng trước khi được tạo. | Ràng buộc | Chặn | UC-02 | Nháp |
| BR-25 | Video tối thiểu của vụ việc | Vụ việc chỉ được tạo hoặc phân tích khi có ít nhất một video ở trạng thái `Sẵn sàng`. | Ràng buộc | Chặn | UC-02, UC-03, UC-05 | Nháp |
| BR-26 | Giới hạn nguồn và video | Một vụ việc không được có quá bốn nguồn camera và mỗi nguồn không được có quá một video. | Ràng buộc | Chặn | UC-02, UC-04 | Đã duyệt |
| BR-27 | Không xóa video cuối | Nhân viên không được xóa nguồn video cuối cùng của vụ việc. | Ràng buộc | Chặn | UC-03 | Nháp |
| BR-28 | Xác nhận video từ AI Chat | Video tải qua AI Chat chỉ được đưa vào vụ việc sau khi tệp đạt điều kiện và người dùng xác nhận. | Ràng buộc | Chặn | UC-29 | Nháp |
| BR-29 | Tự động điền theo mã hợp đồng | Biển số xe và tên khách hàng chỉ được tự động điền khi mã hợp đồng khớp một bản ghi tra cứu. | Định nghĩa | Ghi nhận | UC-02 | Chưa chốt quyền sửa |
| BR-30 | Xác nhận tình huống trước bằng chứng | Bằng chứng chỉ được dùng để tính tỷ lệ hoặc lập báo cáo sau khi nhân viên xác nhận tình huống KNIA áp dụng. | Ràng buộc | Chặn | UC-07, UC-39, UC-40 | Nháp |
| BR-31 | Phạm vi dữ liệu khi đổi tình huống | Bằng chứng và yếu tố của tình huống KNIA cũ không được tự động chuyển sang tình huống KNIA mới. | Ràng buộc | Cảnh báo | UC-07, UC-40, UC-41, UC-42 | Chưa chốt cách chuyển phiên |
| BR-32 | Lưu bằng chứng bị loại trừ | Bằng chứng bị loại trừ phải được giữ trong lịch sử và không được dùng cho tỷ lệ hoặc báo cáo hiện hành. | Ràng buộc | Ghi nhận | UC-09, UC-37, UC-41 | Nháp |
| BR-33 | Dữ liệu bằng chứng thủ công | Bằng chứng thủ công phải có tiêu đề, lập luận, khoảng thời gian hoặc mốc thời gian; ảnh chụp phải được tạo từ mốc thời gian đã chọn. | Ràng buộc | Chặn | UC-37 | Nháp |
| BR-34 | Giữ phiên phân tích trước | Mỗi lần phân tích lại phải tạo một phiên mới và không được ghi đè phiên trước. | Ràng buộc | Ghi nhận | UC-06, UC-41, UC-42 | Nháp |
| BR-35 | So sánh không đổi tình huống | Kết quả so sánh không được tự thay đổi tình huống KNIA đang áp dụng. | Ràng buộc | Chặn | UC-39 | Nháp |
| BR-42 | Bằng chứng tối thiểu trước xác nhận | Tỷ lệ lỗi chỉ được xác nhận khi còn ít nhất một bằng chứng ở trạng thái được chọn. | Ràng buộc | Chặn | UC-09, UC-14, UC-37, UC-41 | Đã duyệt |
| BR-43 | Phiên bằng chứng khi đổi tình huống | Việc đổi tình huống KNIA phải tạo một phiên bằng chứng mới và giữ nguyên phiên bằng chứng trước. | Ràng buộc | Ghi nhận | UC-07, UC-40, UC-41 | Đã duyệt |
| BR-36 | Chỉ vụ việc đóng được lưu trữ | Vụ việc chỉ được lưu trữ khi đã ở trạng thái đóng hoặc kết thúc. | Ràng buộc | Chặn | UC-36 | Nháp |
| BR-37 | Mở lại phải có lý do | Vụ việc được mở lại phải có lý do được ghi nhận. | Ràng buộc | Chặn | UC-17, UC-24 | Nháp |
| BR-38 | Nhật ký không được sửa | Nhật ký hoạt động phải giữ nguyên sau khi ghi và không được sửa hoặc xóa bởi người dùng. | Ràng buộc | Chặn | UC-18 | Nháp |
| BR-39 | Báo cáo giữ phiên bản | Phiên bản báo cáo mới không được ghi đè phiên bản trước. | Ràng buộc | Ghi nhận | UC-13, UC-25, UC-35 | Nháp |
| BR-40 | PDF từ báo cáo xác nhận | Báo cáo chỉ được xuất PDF sau khi nội dung báo cáo được xác nhận. | Ràng buộc | Chặn | UC-28 | Chưa chốt trạng thái xác nhận |
| BR-41 | Ngôn ngữ được lưu | Lựa chọn ngôn ngữ giao diện phải được lưu và áp dụng cho lần truy cập sau. | Ràng buộc | Ghi nhận | UC-33 | Nháp |
| BR-44 | Chỉ xem vụ việc phụ trách | Nhân viên chỉ được xem các vụ việc do chính nhân viên đó phụ trách. | Ràng buộc | Chặn | UC-01, UC-34 | Nháp |
| BR-45 | Chuẩn hóa từ khóa tìm kiếm | Từ khóa tìm kiếm vụ việc phải được chuẩn hóa để không phân biệt chữ hoa, chữ thường và dấu tiếng Việt. | Ràng buộc | Ghi nhận | UC-01 | Nháp |
| BR-46 | Khớp một trong các từ khóa | Kết quả tìm kiếm phải gồm các vụ việc khớp ít nhất một từ khóa được nhập. | Ràng buộc | Ghi nhận | UC-01 | Nháp |
| BR-47 | Lọc đúng trạng thái | Danh sách chỉ được hiển thị vụ việc có trạng thái trùng với trạng thái được chọn. | Ràng buộc | Ghi nhận | UC-01 | Nháp |
| BR-48 | Tách hồ sơ lưu trữ | Vụ việc đã lưu trữ không được xuất hiện trong danh sách vụ việc thông thường. | Ràng buộc | Chặn | UC-01, UC-24, UC-36 | Nháp |
| BR-49 | Chờ phân tích | Trạng thái `Queued` là vụ việc chưa được phân tích hoặc phiên phân tích đã dừng. | Định nghĩa | Ghi nhận | UC-01, UC-34 | Nháp |
| BR-50 | Đang phân tích | Trạng thái `Analysing` là vụ việc đang được AI phân tích video hoặc bằng chứng theo tình huống KNIA. | Định nghĩa | Ghi nhận | UC-01, UC-34 | Nháp |
| BR-51 | Cần bổ sung dữ liệu | Trạng thái `Needs input` là vụ việc cần nhân viên bổ sung dữ liệu hoặc thông tin bối cảnh trước khi tiếp tục phân tích. | Định nghĩa | Ghi nhận | UC-01, UC-34 | Nháp |
| BR-52 | Trạng thái Chờ chọn tình huống | Trạng thái `Select scenario` là trạng thái vụ việc đã có kết quả phân tích và đang chờ nhân viên chọn tình huống KNIA. | Định nghĩa | Ghi nhận | UC-01, UC-34 | Nháp |
| BR-53 | Trạng thái Đối chiếu bằng chứng | Trạng thái `Validate evidence` là trạng thái vụ việc đã chọn tình huống KNIA và đang chờ nhân viên kiểm tra bằng chứng. | Định nghĩa | Ghi nhận | UC-01, UC-34 | Nháp |
| BR-54 | Đang thương lượng | Trạng thái `Negotiating` là vụ việc đã có kết quả bằng chứng và đang được xem xét, điều chỉnh hoặc thương lượng tỷ lệ lỗi. | Định nghĩa | Ghi nhận | UC-01, UC-34 | Nháp |
| BR-55 | Đã thống nhất | Trạng thái `Settled` là vụ việc đã được các bên xác nhận tỷ lệ lỗi. | Định nghĩa | Ghi nhận | UC-01, UC-34 | Nháp |
| BR-56 | Đã kết thúc | Trạng thái `Closed` là vụ việc đã được đóng, kể cả khi các bên chưa thống nhất tỷ lệ lỗi. | Định nghĩa | Ghi nhận | UC-01, UC-34 | Nháp |
| BR-57 | Thời điểm tai nạn bắt buộc | Vụ việc phải có thời điểm tai nạn trước khi được tạo. | Ràng buộc | Chặn | UC-02 | Nháp |
| BR-58 | Địa điểm tai nạn bắt buộc | Vụ việc phải có địa điểm tai nạn trước khi được tạo. | Ràng buộc | Chặn | UC-02 | Nháp |
| BR-59 | Trạng thái ban đầu của vụ việc | Vụ việc mới tạo phải bắt đầu ở trạng thái `Queued`. | Định nghĩa | Ghi nhận | UC-02 | Nháp |
| BR-60 | Video MP4 hoặc MOV | Video chỉ được chuyển sang trạng thái `Sẵn sàng` khi có định dạng MP4 hoặc MOV. | Ràng buộc | Chặn | UC-02 | Nháp |
| BR-61 | Giới hạn thời lượng video | Video không được dài quá 180 giây. | Ràng buộc | Chặn | UC-02 | Nháp |
| BR-62 | Giới hạn dung lượng video | Video không được lớn hơn 200 MB. | Ràng buộc | Chặn | UC-02 | Nháp |
| BR-63 | Không sửa dữ liệu tự động điền | Nhân viên không được sửa biển số và tên khách hàng được điền tự động từ mã hợp đồng. | Ràng buộc | Chặn | UC-02 | Nháp |
| BR-64 | Mã hợp đồng không tìm thấy | Vụ việc không được tạo khi mã hợp đồng không tìm thấy trong dữ liệu tra cứu. | Ràng buộc | Chặn | UC-02 | Nháp |
| BR-65 | Cảnh báo video trùng | Video trùng được tiếp nhận sau khi người dùng xác nhận cảnh báo trùng tệp. | Ràng buộc | Cảnh báo | UC-02 | Nháp |
| BR-66 | Một video mỗi nguồn | Mỗi nguồn camera chỉ được gắn một video trong cùng một vụ việc. | Ràng buộc | Chặn | UC-02, UC-04 | Nháp |
| BR-67 | Không sửa video khi khóa | Nhân viên không được thêm, thay hoặc xóa video khi vụ việc đã bị khóa. | Ràng buộc | Chặn | UC-03 | Nháp |
| BR-68 | Xác nhận phân tích lại sau đổi video | Thay đổi video phải đánh dấu kết quả liên quan cần phân tích lại; phiên phân tích lại chỉ được tạo sau khi người dùng xác nhận. | Ràng buộc | Chặn | UC-03, UC-41 | Nháp |
| BR-69 | Đổi nhãn không chạy lại AI | Thay đổi tên hoặc nhãn nguồn video không được làm phát sinh phiên phân tích lại. | Ràng buộc | Ghi nhận | UC-03 | Nháp |
| BR-70 | Giữ lịch sử video | Xóa video khỏi nguồn hiện tại không được xóa tệp hoặc lịch sử phân tích cũ. | Ràng buộc | Ghi nhận | UC-03, UC-18, UC-35 | Nháp |
| BR-71 | Timeline theo mốc va chạm | Các nguồn video của cùng vụ việc phải được đối chiếu trên một timeline chung lấy mốc va chạm do AI xác định làm điểm tham chiếu. | Tính toán | Ghi nhận | UC-04 | Nháp; sai số đồng bộ cần bổ sung |
| BR-72 | Hệ quy chiếu thời gian bằng chứng | Khoảng thời gian của bằng chứng phải dùng cùng hệ quy chiếu với dòng thời gian chung của vụ việc. | Tính toán | Ghi nhận | UC-04, UC-09 | Nháp |
| BR-73 | Không ép cùng thời lượng | Các nguồn video không bắt buộc có cùng thời lượng. | Ràng buộc | Ghi nhận | UC-04 | Nháp |
| BR-74 | Nguồn video thiếu dữ liệu | Nguồn video không có dữ liệu tại khoảng thời gian đang xem không được chặn việc đối chiếu các nguồn còn lại. | Ràng buộc | Ghi nhận | UC-04 | Nháp |
| BR-75 | Khả năng truy xuất kết quả AI | Mỗi kết quả AI phải truy xuất được về nguồn video, khoảng thời gian, mốc thời gian hoặc dữ liệu phân tích tương ứng. | Ràng buộc | Ghi nhận | UC-05, UC-47 | Nháp |
| BR-76 | Không suy luận khi thiếu dữ liệu | AI không được tự tạo kết luận cho tình tiết không có dữ liệu hoặc không thể xác định từ video. | Ràng buộc | Chặn | UC-05, UC-47 | Nháp |
| BR-77 | Giữ kết quả khi AI lỗi | Kết quả phân tích hiện hành không được ghi đè khi phiên AI mới lỗi hoặc hết thời gian xử lý. | Ràng buộc | Ghi nhận | UC-05, UC-06, UC-41, UC-42 | Nháp |
| BR-78 | Phiên phân tích bất biến | Mỗi phiên phân tích phải giữ mô hình AI, thời điểm, trạng thái và kết quả tại thời điểm chạy. | Ràng buộc | Ghi nhận | UC-05, UC-06, UC-35 | Nháp |
| BR-79 | Thiếu dữ liệu chuyển trạng thái | Vụ việc phải chuyển sang `Needs input` khi AI không đủ dữ liệu để xác định một tình tiết bắt buộc. | Ràng buộc | Ghi nhận | UC-05, UC-06 | Nháp |
| BR-80 | Toàn bộ tình huống ứng viên | Danh sách ứng viên phải gồm toàn bộ tình huống KNIA do AI trả về trong phiên phân tích hiện tại. | Ràng buộc | Ghi nhận | UC-05, UC-39 | Nháp |
| BR-81 | Số lần phân tích lại | Nhân viên được yêu cầu phân tích lại không giới hạn số lần khi vụ việc chưa kết thúc hoặc bị khóa. | Ràng buộc | Ghi nhận | UC-06, UC-41, UC-42 | Nháp |
| BR-82 | Trạng thái sau chạy lại bước 1 | Vụ việc phải trở về trạng thái chưa chọn tình huống khi chạy lại bước tạo ứng viên tình huống KNIA. | Ràng buộc | Ghi nhận | UC-06 | Nháp |
| BR-84 | Chọn thủ công sau phân tích lại | Nhân viên được chọn thủ công một tình huống KNIA khi kết quả phân tích lại không đáp ứng nhu cầu xử lý. | Ràng buộc | Ghi nhận | UC-06, UC-40 | Nháp |
| BR-85 | Nguồn KNIA của tình huống | Tình huống được áp dụng phải tồn tại trong thư viện KNIA đang có hiệu lực. | Ràng buộc | Chặn | UC-07, UC-40 | Nháp; nguồn có thể mở rộng sau |
| BR-86 | Một tình huống KNIA đang áp dụng | Một vụ việc chỉ được có một tình huống KNIA đang áp dụng tại một thời điểm. | Ràng buộc | Chặn | UC-07, UC-14 | Nháp |
| BR-87 | Thông tin nguồn của tình huống | Tình huống KNIA được chọn phải giữ mã, phiên bản và nguồn KNIA để truy xuất lại sau này. | Ràng buộc | Ghi nhận | UC-07, UC-08, UC-35 | Nháp |
| BR-88 | Phạm vi bằng chứng ứng viên | Bằng chứng của tình huống ứng viên chỉ được dùng để hỗ trợ lựa chọn ban đầu, không được dùng thay bằng chứng chi tiết. | Định nghĩa | Ghi nhận | UC-05, UC-07, UC-39 | Nháp |
| BR-89 | Dữ liệu khi đổi tình huống | Tình huống KNIA cũ phải được giữ trong lịch sử và dữ liệu downstream phải được tạo theo tình huống KNIA mới. | Ràng buộc | Ghi nhận | UC-07, UC-09, UC-14, UC-41, UC-42 | Nháp |
| BR-90 | Bằng chứng theo tình huống đã chọn | Bằng chứng chi tiết phải được tạo theo tình huống KNIA đã chọn trước khi dùng để đối chiếu hoặc tính tỷ lệ. | Ràng buộc | Ghi nhận | UC-09, UC-14, UC-41 | Nháp |
| BR-91 | Dữ liệu KNIA chỉ đọc | Dữ liệu gốc KNIA không được sửa trong AMS B2B. | Ràng buộc | Chặn | UC-08 | Nháp |
| BR-92 | Giữ dữ liệu tình huống KNIA gốc | Mã, tên, điều kiện, vai trò, tỷ lệ cơ sở và yếu tố của tình huống KNIA phải được giữ nguyên theo nguồn KNIA. | Ràng buộc | Ghi nhận | UC-08 | Nháp |
| BR-93 | Tỷ lệ cơ sở từ KNIA | Tỷ lệ lỗi cơ sở của tình huống KNIA phải được lấy từ dữ liệu KNIA tương ứng. | Ràng buộc | Ghi nhận | UC-08, UC-14 | Nháp |
| BR-94 | Phân biệt KNIA và đề xuất AI | Dữ liệu gốc KNIA và kết quả đề xuất của AI phải được nhận diện là hai nguồn khác nhau. | Ràng buộc | Ghi nhận | UC-05, UC-07, UC-08, UC-47 | Nháp |
| BR-95 | Đối chiếu vai trò hai xe | Vai trò A/B trong tình huống KNIA phải được đối chiếu với khách hàng và đối phương trước khi dùng tỷ lệ cơ sở. | Ràng buộc | Chặn | UC-07, UC-08, UC-14 | Nháp |
| BR-96 | Hiển thị KNIA mới nhất | Dữ liệu gốc của tình huống phải dùng phiên bản KNIA mới nhất đang được công bố. | Ràng buộc | Ghi nhận | UC-08 | Nháp |
| BR-97 | Bằng chứng theo tình huống áp dụng | Bằng chứng chi tiết phải thuộc tình huống KNIA đang áp dụng. | Ràng buộc | Ghi nhận | UC-09, UC-41 | Nháp |
| BR-98 | Căn cứ tối thiểu của bằng chứng | Bằng chứng chỉ được sử dụng khi có lập luận và có khoảng thời gian, mốc thời gian hoặc ảnh chụp làm căn cứ. | Ràng buộc | Chặn | UC-09, UC-41 | Nháp |
| BR-102 | Ảnh chụp theo mốc bằng chứng | Ảnh chụp mốc thời gian của bằng chứng phải được tạo tại mốc thời gian đã chọn từ video. | Định nghĩa | Ghi nhận | UC-09, UC-37, UC-41 | Nháp |
| BR-99 | Khôi phục bằng chứng | Bằng chứng đã loại trừ phải được khôi phục về bộ bằng chứng đang sử dụng khi người dùng xác nhận khôi phục. | Ràng buộc | Ghi nhận | UC-09 | Nháp |
| BR-100 | Loại trừ không xóa dữ liệu | Loại trừ bằng chứng chỉ thay đổi trạng thái sử dụng; không xóa nội dung, ảnh chụp mốc thời gian, video hoặc lịch sử. | Ràng buộc | Ghi nhận | UC-09 | Nháp |
| BR-101 | Không chốt khi thiếu bằng chứng | Vụ việc được tiếp tục khi tất cả bằng chứng bị loại trừ nhưng không được xác nhận tỷ lệ nếu chưa có bằng chứng được chọn. | Ràng buộc | Chặn | UC-09, UC-14 | Nháp |
| BR-226 | Cấu trúc bằng chứng chi tiết | Bằng chứng chi tiết phải phân biệt lập luận, đoạn video, mốc thời gian, độ tự tin và ảnh chụp mốc thời gian; ảnh chụp mốc thời gian là hình đại diện cho mốc thời gian được chọn. | Định nghĩa | Ghi nhận | UC-09, UC-37, UC-41, UC-53 | Nháp |
| BR-103 | Quyết định chỉ tham khảo | Quyết định tranh chấp tham khảo không được tự thay đổi tình huống KNIA, bằng chứng hoặc tỷ lệ lỗi của vụ việc hiện tại. | Ràng buộc | Chặn | UC-10 | Nháp |
| BR-104 | Giữ nguồn quyết định | Mỗi quyết định tham khảo phải giữ mã, năm, cơ quan, nội dung và nguồn trích dẫn. | Ràng buộc | Ghi nhận | UC-10 | Nháp |
| BR-105 | Trạng thái quyết định chưa hoàn tất | Quyết định tranh chấp chưa có kết quả cuối không được dùng như một quyết định đã chốt. | Ràng buộc | Ghi nhận | UC-10 | Nháp |
| BR-106 | Nhãn tác động tham khảo | Nhãn `Có lợi`, `Trung lập` hoặc `Bất lợi` do AI đề xuất chỉ có giá trị tham khảo và không phải kết luận tỷ lệ của vụ việc hiện tại. | Định nghĩa | Ghi nhận | UC-10 | Nháp |
| BR-107 | Điểm tương đồng chưa có ngưỡng | Điểm tương đồng do AI tính chỉ có giá trị tham khảo và không được dùng làm ngưỡng loại khi chưa được phê duyệt. | Tính toán | Ghi nhận | UC-10 | Nháp |
| BR-108 | Không có quyết định tham khảo | Danh sách quyết định tham khảo phải ở trạng thái không có kết quả khi không tìm thấy quyết định đáp ứng điều kiện. | Ràng buộc | Ghi nhận | UC-10 | Nháp |
| BR-109 | Phạm vi án lệ tham khảo | Án lệ tham khảo phải liên quan đến tình huống KNIA đang áp dụng hoặc tình huống có diễn biến tương ứng. | Ràng buộc | Ghi nhận | UC-11 | Nháp |
| BR-110 | Giữ thông tin án lệ | Án lệ phải giữ số hiệu, tên tòa, ngày, tình huống, phán quyết và nội dung trích dẫn. | Ràng buộc | Ghi nhận | UC-11 | Nháp |
| BR-111 | Án lệ chỉ tham khảo | Án lệ không được tự thay đổi tình huống KNIA, bằng chứng hoặc tỷ lệ lỗi của vụ việc hiện tại. | Ràng buộc | Chặn | UC-11 | Nháp |
| BR-112 | Tìm án lệ theo nguồn | Án lệ phải hỗ trợ tìm theo từ khóa hoặc số hiệu mà không làm thay đổi tình huống KNIA đang chọn. | Ràng buộc | Ghi nhận | UC-11 | Nháp |
| BR-113 | Nguồn và ngày cập nhật án lệ | Án lệ phải hiển thị nguồn và ngày cập nhật dữ liệu. | Ràng buộc | Ghi nhận | UC-11 | Nháp |
| BR-114 | Mở bản gốc án lệ | Án lệ phải cung cấp liên kết để mở bản gốc khi nguồn bản gốc có sẵn. | Ràng buộc | Ghi nhận | UC-11 | Nháp |
| BR-115 | Án lệ do AI đánh giá liên quan | Án lệ không gắn trực tiếp với tình huống KNIA vẫn được đưa vào danh sách tham khảo khi AI xác định có liên quan. | Ràng buộc | Ghi nhận | UC-11 | Nháp |
| BR-116 | Trạng thái ban đầu của yếu tố | Yếu tố điều chỉnh mới phải bắt đầu ở trạng thái `Chờ xử lý` và chưa được tính vào tỷ lệ hiện tại. | Ràng buộc | Ghi nhận | UC-14, UC-38, UC-42 | Nháp |
| BR-118 | Giữ tỷ lệ khi tính toán lỗi | Tỷ lệ hiện hành không được ghi đè khi phép tính tỷ lệ hoặc dữ liệu đầu vào bị lỗi. | Ràng buộc | Ghi nhận | UC-14 | Nháp |
| BR-125 | Quyền đóng và mở lại | Chỉ nhân viên xử lý hoặc điều tra viên phụ trách được đóng hoặc mở lại vụ việc. | Ràng buộc | Chặn | UC-17, UC-24, UC-36 | Nháp |
| BR-126 | Đóng phải có lý do | Vụ việc chỉ được chuyển sang `Closed` khi người dùng nhập lý do và ghi chú đóng. | Ràng buộc | Chặn | UC-17 | Nháp |
| BR-127 | Vụ việc đã đóng chỉ đọc | Dữ liệu nghiệp vụ của vụ việc ở trạng thái `Closed` không được sửa. | Ràng buộc | Chặn | UC-17, UC-24 | Nháp |
| BR-128 | Trạng thái sau khi mở lại | Vụ việc được mở lại phải trở về trạng thái xử lý ngay trước thời điểm đóng. | Ràng buộc | Ghi nhận | UC-17, UC-24 | Nháp |
| BR-129 | Đóng chưa hoàn tất cần xác nhận | Vụ việc còn bước chưa hoàn tất chỉ được đóng sau khi nhân viên xử lý hoặc điều tra viên phụ trách xác nhận cảnh báo. | Ràng buộc | Chặn | UC-17 | Nháp |
| BR-130 | Nhật ký đóng và mở lại | Mỗi lần đóng hoặc mở lại phải lưu người thao tác, thời điểm, lý do và trạng thái trước/sau. | Ràng buộc | Ghi nhận | UC-17, UC-18, UC-24 | Nháp |
| BR-131 | Thời hạn mở lại vụ việc | Vụ việc đã đóng được mở lại không giới hạn thời gian khi người thao tác có quyền. | Ràng buộc | Ghi nhận | UC-17, UC-24 | Nháp |
| BR-132 | Nhật ký lưu không giới hạn | Nhật ký hoạt động phải được lưu không giới hạn thời gian. | Ràng buộc | Ghi nhận | UC-18 | Nháp |
| BR-133 | Quyền xem nhật ký | Chỉ nhân viên xử lý, điều tra viên phụ trách và quản lý được xem nhật ký của vụ việc trong phạm vi quyền. | Ràng buộc | Chặn | UC-18 | Nháp |
| BR-134 | Nhật ký chỉ xem | Nhật ký hoạt động hiện chỉ được xem trong hệ thống và không được xuất thành tệp. | Ràng buộc | Chặn | UC-18 | Nháp |
| BR-135 | Nhật ký có tác nhân và thời điểm | Mỗi sự kiện phải lưu người thực hiện hoặc tác nhân hệ thống và thời điểm xảy ra. | Ràng buộc | Ghi nhận | UC-18 | Nháp |
| BR-136 | Nhật ký giữ dữ liệu trước sau | Sự kiện thay đổi dữ liệu phải lưu giá trị trước và sau khi thay đổi. | Ràng buộc | Ghi nhận | UC-18 | Nháp |
| BR-137 | Nhật ký liên kết phiên | Sự kiện phân tích, báo cáo, tỷ lệ và bằng chứng phải liên kết được tới phiên hoặc dữ liệu liên quan liên quan. | Ràng buộc | Ghi nhận | UC-18 | Nháp |
| BR-138 | Kết quả nhật ký rỗng | Nhật ký phải trả về tập kết quả rỗng khi không có sự kiện khớp bộ lọc. | Ràng buộc | Ghi nhận | UC-18 | Nháp |
| BR-153 | Đăng nhập bằng email | Người dùng phải đăng nhập bằng email và mật khẩu. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-154 | Tài khoản còn hiệu lực | Người dùng chỉ được đăng nhập khi tài khoản tồn tại và còn hiệu lực. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-155 | Sai xác thực không tạo phiên | Thông tin xác thực sai không được tạo phiên đăng nhập. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-156 | Khóa sau năm lần sai | Tài khoản phải bị khóa trong 1 giờ sau 5 lần đăng nhập sai liên tiếp. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-157 | Phiên theo trình duyệt | Phiên đăng nhập phải tồn tại theo phiên trình duyệt và kết thúc khi phiên trình duyệt kết thúc. | Định nghĩa | Ghi nhận | UC-22 | Nháp |
| BR-158 | Che nội dung mật khẩu | Mật khẩu không được hiển thị dưới dạng văn bản rõ trên giao diện. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-159 | Đổi mật khẩu cần xác minh | Người dùng phải xác minh mật khẩu hiện tại trước khi lưu mật khẩu mới. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-160 | Mật khẩu mới khác lịch sử | Mật khẩu mới phải khác hai mật khẩu gần nhất của cùng tài khoản. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-161 | Hủy phiên khi đăng xuất | Phiên đăng nhập hiện tại phải bị hủy khi người dùng đăng xuất. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-162 | Phạm vi quyền hiện tại | Mọi tài khoản hiện được sử dụng toàn bộ chức năng đã triển khai, không phân biệt vai trò. | Ràng buộc | Ghi nhận | UC-22 | Nháp |
| BR-163 | Mật khẩu tối thiểu 8 ký tự | Mật khẩu phải có ít nhất 8 ký tự. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-164 | Mật khẩu đủ nhóm ký tự | Mật khẩu phải chứa ít nhất một chữ hoa, một chữ thường, một chữ số và một ký tự đặc biệt. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-165 | Tập ký tự mật khẩu | Mật khẩu không được chứa khoảng trắng hoặc ký tự Unicode ngoài tập ký tự được hệ thống cho phép. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-166 | Không đổi mật khẩu định kỳ | Người dùng không bị yêu cầu đổi mật khẩu định kỳ khi chưa có dấu hiệu mật khẩu bị lộ hoặc bị xâm phạm. | Ràng buộc | Ghi nhận | UC-22 | Nháp |
| BR-167 | Thông báo lỗi xác thực chung | Thông báo lỗi xác thực phải dùng nội dung chung và không được tiết lộ email có tồn tại trong hệ thống hay không. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-168 | Chat theo vụ việc hiện tại | AI Chat chỉ được sử dụng dữ liệu thuộc vụ việc và phiên phân tích hiện tại. | Ràng buộc | Chặn | UC-23, UC-48 | Nháp |
| BR-169 | Căn cứ của câu trả lời AI | Câu trả lời AI phải nêu căn cứ liên quan hoặc chỉ rõ khi chưa đủ dữ liệu để kết luận. | Ràng buộc | Ghi nhận | UC-23 | Nháp |
| BR-170 | Chat không tự thay đổi dữ liệu | AI Chat không được tự thay đổi tình huống KNIA, bằng chứng, yếu tố hoặc tỷ lệ nếu chưa có hành động xác nhận phù hợp của người dùng. | Ràng buộc | Chặn | UC-23 | Nháp |
| BR-171 | Xác nhận thay đổi từ AI Chat | Thay đổi tình huống KNIA hoặc bằng chứng từ AI Chat chỉ được áp dụng sau khi người dùng xác nhận rõ ràng. | Ràng buộc | Chặn | UC-23 | Nháp |
| BR-172 | Lưu lịch sử chat không giới hạn | Câu hỏi và câu trả lời AI phải được lưu không giới hạn cùng vụ việc, người gửi và thời điểm. | Ràng buộc | Ghi nhận | UC-23, UC-48 | Nháp |
| BR-173 | Giữ câu hỏi khi AI lỗi | Câu hỏi người dùng phải được giữ lại và không tạo thay đổi nghiệp vụ khi AI không phản hồi. | Ràng buộc | Ghi nhận | UC-23 | Nháp |
| BR-174 | Dùng mô hình AI mặc định | AI Chat phải sử dụng mô hình AI mặc định được cấu hình cho hệ thống. | Định nghĩa | Ghi nhận | UC-23, UC-48 | Nháp |
| BR-176 | Chat ngoài phạm vi vụ việc | Câu hỏi không liên quan đến vụ việc hiện tại không được dùng dữ liệu của vụ việc khác để trả lời. | Ràng buộc | Chặn | UC-23 | Nháp |
| BR-177 | Điều kiện vào kho lưu trữ | Kho lưu trữ chỉ được hiển thị vụ việc ở trạng thái `Closed`. | Ràng buộc | Chặn | UC-24, UC-36 | Nháp |
| BR-178 | Hồ sơ kho chỉ đọc | Người dùng chỉ được xem dữ liệu trong hồ sơ lưu trữ khi chưa mở lại. | Ràng buộc | Chặn | UC-24 | Nháp |
| BR-179 | Mở lại chuyển khỏi kho | Vụ việc được mở lại phải được đưa ra khỏi kho và quay về danh sách xử lý. | Ràng buộc | Ghi nhận | UC-24 | Nháp |
| BR-180 | Lưu lý do mở lại | Lý do mở lại phải được lưu cùng người thao tác, thời điểm và trạng thái trước/sau. | Ràng buộc | Ghi nhận | UC-17, UC-24 | Nháp |
| BR-181 | Quyền xem kho | Chỉ nhân viên xử lý, điều tra viên phụ trách và quản lý được xem vụ việc trong kho lưu trữ. | Ràng buộc | Chặn | UC-24 | Nháp |
| BR-182 | Lưu trữ không giới hạn | Vụ việc đã lưu trữ phải được giữ không giới hạn thời gian. | Ràng buộc | Ghi nhận | UC-24, UC-36 | Nháp |
| BR-183 | Quyền mở lại kho | Chỉ nhân viên xử lý hoặc điều tra viên phụ trách được mở lại vụ việc trong kho. | Ràng buộc | Chặn | UC-24 | Nháp |
| BR-184 | Vụ việc nhận video từ AI Chat | Video tải qua AI Chat phải được gắn vào đúng vụ việc mà cuộc chat đang mở. | Ràng buộc | Chặn | UC-29 | Nháp |
| BR-185 | Trạng thái video từ AI Chat | Video tải qua AI Chat phải ở trạng thái chờ cho đến khi người dùng xác nhận sử dụng. | Ràng buộc | Ghi nhận | UC-29 | Nháp |
| BR-186 | Video chưa chạy AI | Video đã tải nhưng chưa được người dùng xác nhận chạy phân tích không được đưa vào phiên AI. | Ràng buộc | Chặn | UC-29 | Nháp |
| BR-187 | Tệp lỗi không vào nguồn | Tệp không đạt điều kiện video không được thêm vào nguồn vụ việc. | Ràng buộc | Chặn | UC-29 | Nháp |
| BR-188 | Nguồn camera của video AI Chat | Người dùng phải chọn nguồn camera cho video được tải qua AI Chat. | Ràng buộc | Chặn | UC-29 | Nháp |
| BR-189 | Ngôn ngữ được hỗ trợ | Giao diện phải hỗ trợ tiếng Việt, tiếng Anh và tiếng Hàn. | Ràng buộc | Ghi nhận | UC-33 | Nháp |
| BR-190 | Phạm vi áp dụng ngôn ngữ | Ngôn ngữ được chọn phải áp dụng cho toàn bộ nội dung giao diện có bản dịch tương ứng. | Ràng buộc | Ghi nhận | UC-33 | Nháp |
| BR-191 | Giữ dữ liệu khi đổi ngôn ngữ | Đổi ngôn ngữ không được làm mất màn hình, dữ liệu đang nhập hoặc trạng thái xử lý. | Ràng buộc | Chặn | UC-33 | Nháp |
| BR-192 | Ngôn ngữ khi thiếu bản dịch | Nội dung chưa có bản dịch phải dùng ngôn ngữ mặc định và được ghi nhận là thiếu bản dịch. | Ràng buộc | Ghi nhận | UC-33 | Nháp |
| BR-193 | Ngôn ngữ khi tải bản dịch lỗi | Ngôn ngữ đang sử dụng phải được giữ nguyên khi gói bản dịch mới không tải được. | Ràng buộc | Ghi nhận | UC-33 | Nháp |
| BR-194 | Ngôn ngữ mặc định theo cấu hình | Ngôn ngữ mặc định của giao diện phải được lấy từ cấu hình hệ thống. | Ràng buộc | Ghi nhận | UC-33 | Nháp |
| BR-195 | Mặc định tiếng Hàn | Ngôn ngữ mặc định hiện tại của hệ thống phải là tiếng Hàn. | Định nghĩa | Ghi nhận | UC-33 | Nháp |
| BR-196 | Tổng quan chỉ xem | Trang tổng quan không được tự thay đổi dữ liệu nghiệp vụ khi người dùng xem hoặc điều hướng. | Ràng buộc | Chặn | UC-34 | Nháp |
| BR-197 | Giá trị khi thiếu dữ liệu | Thuộc tính chưa có dữ liệu phải có giá trị biểu diễn rõ ràng và không được làm ẩn vụ việc. | Ràng buộc | Ghi nhận | UC-34 | Nháp |
| BR-198 | Tổng quan dùng trạng thái hiện tại | Trạng thái và bước hiện tại trên tổng quan phải phản ánh trạng thái mới nhất của vụ việc. | Ràng buộc | Ghi nhận | UC-34 | Nháp |
| BR-199 | Phiên bản báo cáo hiện hành | Tổng quan vụ việc phải dùng phiên bản báo cáo hiện hành khi vụ việc đã có báo cáo. | Ràng buộc | Ghi nhận | UC-34 | Nháp |
| BR-200 | Quyền xem tổng quan | Chỉ nhân viên xử lý, điều tra viên phụ trách và quản lý được xem tổng quan vụ việc. | Ràng buộc | Chặn | UC-34 | Nháp |
| BR-201 | Yếu tố thủ công có bên ảnh hưởng | Yếu tố thủ công phải xác định bên chịu ảnh hưởng là khách hàng hoặc đối phương. | Ràng buộc | Chặn | UC-38 | Nháp |
| BR-202 | Yếu tố thủ công có mô tả | Yếu tố thủ công phải có tên và mô tả tình tiết. | Ràng buộc | Chặn | UC-38 | Nháp |
| BR-203 | Yếu tố thủ công lưu người tạo | Yếu tố thủ công phải lưu người tạo và thời điểm tạo. | Ràng buộc | Ghi nhận | UC-38, UC-18 | Nháp |
| BR-204 | Nguồn KNIA của yếu tố thủ công | Yếu tố thủ công phải gắn với tình huống KNIA đang áp dụng và nguồn KNIA tương ứng. | Ràng buộc | Chặn | UC-38 | Nháp |
| BR-205 | Phạm vi so sánh ứng viên | Phạm vi so sánh phải gồm toàn bộ tình huống KNIA ứng viên của phiên phân tích hiện tại. | Ràng buộc | Ghi nhận | UC-39 | Nháp |
| BR-206 | Nguồn KNIA của tình huống thủ công | Tình huống KNIA được thêm thủ công phải tồn tại trong thư viện KNIA đang được sử dụng. | Ràng buộc | Chặn | UC-40 | Nháp |
| BR-207 | Gắn nhãn Manual | Tình huống KNIA được người dùng thêm thủ công phải được đánh dấu nguồn `Manual`. | Định nghĩa | Ghi nhận | UC-40 | Nháp |
| BR-208 | Không tạo tình huống KNIA trùng | Tình huống KNIA đã có trong vụ việc không được tạo bản ghi trùng khi người dùng áp dụng lại. | Ràng buộc | Chặn | UC-40 | Nháp |
| BR-209 | Xác nhận tình huống thủ công | Tình huống KNIA thủ công chỉ trở thành tình huống KNIA áp dụng sau khi người dùng xác nhận lựa chọn. | Ràng buộc | Chặn | UC-40 | Nháp |
| BR-210 | Dữ liệu sau đổi tình huống thủ công | Bằng chứng và yếu tố điều chỉnh phải được tạo theo tình huống KNIA thủ công mới; dữ liệu của tình huống trước phải được giữ trong lịch sử. | Ràng buộc | Ghi nhận | UC-40, UC-41, UC-42 | Nháp |
| BR-211 | Thời điểm thêm tình huống thủ công | Người dùng được thêm tình huống KNIA thủ công tại bất kỳ thời điểm nào khi vụ việc chưa kết thúc hoặc bị khóa. | Ràng buộc | Ghi nhận | UC-40 | Nháp |
| BR-212 | Không chạy trùng phân tích bằng chứng | Một vụ việc và tình huống KNIA không được có đồng thời hai phiên phân tích bằng chứng đang chạy. | Ràng buộc | Chặn | UC-41 | Nháp |
| BR-213 | Thông tin phiên phân tích bằng chứng | Phiên phân tích bằng chứng phải lưu thời điểm, trạng thái, dữ liệu đầu vào và kết quả. | Ràng buộc | Ghi nhận | UC-41 | Nháp |
| BR-214 | Đầu vào phân tích bằng chứng | Phân tích bằng chứng phải dùng tình huống KNIA đang áp dụng cùng video, khoảng thời gian, mốc thời gian và ảnh chụp hiện có. | Ràng buộc | Ghi nhận | UC-41 | Nháp |
| BR-215 | Trạng thái khi phân tích hết hạn | Phiên phân tích bằng chứng phải giữ trạng thái đang chạy và cho phép thử lại khi hết thời gian xử lý. | Ràng buộc | Ghi nhận | UC-41 | Nháp |
| BR-216 | Không chạy trùng phân tích yếu tố | Một vụ việc và tình huống KNIA không được có đồng thời hai phiên phân tích yếu tố đang chạy. | Ràng buộc | Chặn | UC-42 | Nháp |
| BR-217 | Bằng chứng đầu vào bước 3 | Phân tích yếu tố điều chỉnh chỉ được dùng bằng chứng đang ở trạng thái được chọn. | Ràng buộc | Chặn | UC-42 | Nháp |
| BR-218 | Tình huống đầu vào bước 3 | Phân tích yếu tố điều chỉnh phải dùng tình huống KNIA đang áp dụng và các quy tắc KNIA tương ứng. | Ràng buộc | Ghi nhận | UC-42 | Nháp |
| BR-219 | Thông tin phiên phân tích yếu tố | Phiên phân tích yếu tố phải lưu thời điểm, trạng thái, bằng chứng đầu vào, quy tắc nguồn và kết quả. | Ràng buộc | Ghi nhận | UC-42 | Nháp |
| BR-220 | Trạng thái yếu tố mới | Yếu tố do AI tạo phải bắt đầu ở trạng thái `Pending` và không được tính vào tỷ lệ trước khi chuyển sang `Agreed`. | Ràng buộc | Chặn | UC-42, UC-14 | Nháp |
| BR-221 | Chỉ sửa hồ sơ chưa kết thúc | Thông tin vụ việc chỉ được sửa khi vụ việc chưa ở trạng thái kết thúc hoặc khóa. | Ràng buộc | Chặn | UC-46 | Nháp |
| BR-222 | Thông tin không yêu cầu chạy lại | Thay đổi mã hợp đồng, thời điểm hoặc địa điểm tai nạn không được tự động yêu cầu chạy lại AI; mã vụ việc không được sửa. | Ràng buộc | Ghi nhận | UC-46 | Nháp; khi có tính năng export phải rà ảnh hưởng dữ liệu xuất |
| BR-223 | Phân tích lại sau đổi dữ liệu | Thay đổi video hoặc tóm tắt diễn biến phải đánh dấu kết quả liên quan cần phân tích lại; AI chỉ chạy lại sau khi người dùng xác nhận riêng. | Ràng buộc | Chặn | UC-03, UC-46 | Nháp |
| BR-224 | Phân tích AI theo từng bước | Mỗi bước phân tích AI chỉ được dùng kết quả đã cố định của bước trước và không được tự chạy lại bước trước. | Ràng buộc | Chặn | UC-41, UC-42 | Nháp |
| BR-225 | Đầu vào khi chạy lại phân tích AI | Phiên phân tích mới phải dùng kết quả đã cố định của bước trước và dữ liệu hiện có của bước được chạy lại; hệ thống chỉ phân tích lại bước hiện tại, không chạy lại bước trước và phải giữ nguyên các phiên cũ. | Ràng buộc | Ghi nhận | UC-06, UC-41, UC-42 | Nháp |

## Business Rules cho thao tác qua AI Chat

| ID | Tên ngắn | Phát biểu | Loại | Mức thực thi | Dùng ở | Trạng thái |
|---|---|---|---|---|---|---|
| BR-227 | Loại yêu cầu AI Chat | Yêu cầu AI Chat phải được phân loại thành câu hỏi/giải thích, thao tác dữ liệu hoặc yêu cầu chạy lại AI trước khi xử lý. | Ràng buộc | Chặn | UC-23, UC-29, UC-48, UC-50–UC-54, UC-56 | Nháp |
| BR-228 | Xác nhận thao tác AI Chat | Thao tác làm thay đổi dữ liệu nghiệp vụ chỉ được áp dụng sau khi người dùng xác nhận trên bản nháp mới nhất. | Ràng buộc | Chặn | UC-29, UC-50–UC-54 | Nháp |
| BR-229 | AI không tự quyết định | AI chỉ được trích xuất, đề xuất, xếp hạng hoặc giải thích; quyết định nghiệp vụ phải do người dùng có thẩm quyền xác nhận. | Ràng buộc | Chặn | UC-05, UC-07, UC-14, UC-23, UC-29, UC-39, UC-41, UC-42, UC-48, UC-50–UC-54, UC-56 | Nháp |
| BR-230 | Giữ dữ liệu khi AI Chat lỗi | Dữ liệu đã lưu phải giữ nguyên và bản nháp không được áp dụng khi AI Chat lỗi, hết thời gian xử lý hoặc lưu thất bại. | Ràng buộc | Chặn | UC-23, UC-29, UC-50–UC-54 | Nháp |
| BR-231 | Đồng bộ dữ liệu sau xác nhận | Dữ liệu ngoài AI Chat phải phản ánh cùng phiên và trạng thái vừa được xác nhận sau khi thao tác lưu thành công. | Ràng buộc | Ghi nhận | UC-29, UC-50–UC-54 | Nháp |
| BR-232 | Biểu mẫu xác nhận AI Chat | Mỗi yêu cầu thao tác qua AI Chat phải tạo một biểu mẫu xác nhận tách biệt với dữ liệu đã lưu và có trạng thái chưa xác nhận. | Định nghĩa | Ghi nhận | UC-29, UC-50–UC-54 | Nháp |
| BR-233 | Phiên bản biểu mẫu xác nhận | Yêu cầu sửa qua Chat phải tạo biểu mẫu xác nhận mới; biểu mẫu cũ phải chuyển sang trạng thái đã thay thế và không được xác nhận lại. | Ràng buộc | Chặn | UC-29, UC-50–UC-54 | Nháp |
| BR-234 | Xác nhận trên biểu mẫu mới nhất | Nội dung trả lời trong Chat không được coi là xác nhận áp dụng; người dùng phải thực hiện hành động xác nhận trên biểu mẫu mới nhất. | Ràng buộc | Chặn | UC-29, UC-50–UC-54 | Nháp |
| BR-235 | Làm rõ trước biểu mẫu xác nhận | AI phải tiếp tục hỏi cho đến khi xác định được mục tiêu thao tác, đối tượng, dữ liệu bắt buộc và lựa chọn cần thực hiện trước khi tạo biểu mẫu xác nhận. | Ràng buộc | Chặn | UC-23, UC-29, UC-50–UC-54 | Nháp |
| BR-236 | Lựa chọn trả lời của AI | Câu hỏi làm rõ của AI phải kèm lựa chọn phù hợp với dữ liệu và trạng thái hiện tại, lựa chọn nhập câu trả lời khác và lựa chọn để xử lý sau khi nghiệp vụ cho phép. | Ràng buộc | Ghi nhận | UC-23, UC-29, UC-50–UC-54 | Nháp |
| BR-237 | Loại gợi ý nhanh | Gợi ý câu hỏi chỉ được gửi yêu cầu hỏi đáp; gợi ý thao tác chỉ được khởi tạo bản nháp chưa áp dụng. | Ràng buộc | Chặn | UC-23, UC-50–UC-54 | Nháp |
| BR-238 | Gợi ý nhanh theo ngữ cảnh | Gợi ý nhanh phải phù hợp với màn hình, bước xử lý, trạng thái vụ việc và dữ liệu còn thiếu. | Ràng buộc | Chặn | UC-23, UC-50–UC-54 | Nháp |
| BR-239 | Cùng phiên dữ liệu AI | Kết quả trong AI Chat và khu vực nghiệp vụ phải dùng cùng phiên dữ liệu, dù cách trình bày khác nhau. | Ràng buộc | Ghi nhận | UC-05, UC-21, UC-23, UC-29, UC-39, UC-41, UC-42, UC-48, UC-50–UC-54, UC-56 | Nháp |
| BR-240 | Điều kiện tạo vụ việc qua Chat | Vụ việc qua AI Chat chỉ được tạo sau khi người dùng xác nhận bản nháp có đủ dữ liệu bắt buộc. | Ràng buộc | Chặn | UC-02, UC-50 | Nháp |
| BR-241 | Tóm tắt video khi tạo vụ việc | Mỗi video sẵn sàng phải có tóm tắt riêng và tóm tắt vụ việc phải được tổng hợp từ các tóm tắt video. | Tính toán | Ghi nhận | UC-02, UC-50 | Nháp |
| BR-242 | Tóm tắt thủ công khi AI lỗi | Vụ việc vẫn được tạo khi AI không sinh được tóm tắt nếu dữ liệu bắt buộc đã đủ và người dùng cung cấp tóm tắt thủ công. | Ràng buộc | Cảnh báo | UC-02, UC-50 | Nháp |
| BR-243 | Cảnh báo vụ việc nghi trùng | Vụ việc nghi trùng chỉ được tạo sau khi người dùng xác nhận cảnh báo trùng. | Ràng buộc | Cảnh báo | UC-02, UC-50 | Nháp; phạm vi thời gian nghi trùng chưa chốt |
| BR-244 | Giá trị trước và sau khi sửa | Bản nháp sửa dữ liệu phải nêu giá trị trước và sau của từng trường thay đổi. | Ràng buộc | Chặn | UC-46, UC-51 | Nháp |
| BR-245 | Dữ liệu phụ thuộc mã hợp đồng | Biển số xe và tên khách hàng phải được tra cứu lại cùng mã hợp đồng mới và không được sửa độc lập. | Ràng buộc | Chặn | UC-46, UC-51 | Nháp |
| BR-246 | Phân tích lại sau sửa tóm tắt | Thay đổi tóm tắt diễn biến phải đánh dấu kết quả liên quan cần phân tích lại; phiên chạy lại phải được xác nhận riêng. | Ràng buộc | Chặn | UC-46, UC-51 | Nháp |
| BR-247 | Bản nháp chọn tình huống lần đầu | Bản nháp chọn tình huống lần đầu chỉ được nêu tình huống sắp áp dụng, không so sánh với tình huống trước. | Ràng buộc | Ghi nhận | UC-07, UC-52 | Nháp |
| BR-248 | Tác động của việc đổi tình huống | Bản nháp đổi tình huống phải nêu tỷ lệ cơ sở trước và sau, dữ liệu được giữ và dữ liệu phải tạo hoặc đánh giá lại. | Ràng buộc | Cảnh báo | UC-07, UC-40, UC-52 | Nháp |
| BR-249 | Tình huống yêu cầu phải thuộc KNIA | Tình huống do người dùng yêu cầu chỉ được áp dụng khi tồn tại trong KNIA; AI không được tạo tình huống thay thế. | Ràng buộc | Chặn | UC-07, UC-40, UC-52 | Nháp |
| BR-250 | Chọn bằng chứng khi có nhiều kết quả | Người dùng phải chọn đúng một bằng chứng khi yêu cầu sửa hoặc loại trừ khớp nhiều bằng chứng. | Ràng buộc | Chặn | UC-53 | Nháp |
| BR-251 | Dữ liệu bắt buộc của bằng chứng | Bằng chứng chỉ được xác nhận khi có nguồn camera, lập luận, `range` và `moment`; `keyframe` phải được tạo từ `moment`. | Ràng buộc | Chặn | UC-09, UC-37, UC-53 | Nháp |
| BR-252 | Độ tin cậy của bằng chứng | Độ tin cậy của bằng chứng là giá trị tham khảo do AI tính, không được người dùng sửa và được ghi là `Không xác định` khi không tính được. | Định nghĩa | Ghi nhận | UC-09, UC-37, UC-53 | Nháp |
| BR-253 | Bằng chứng từ yêu cầu tự nhiên | AI chỉ được điền các thuộc tính bằng chứng xác định được từ yêu cầu và dữ liệu vụ việc; thuộc tính chưa xác định phải do người dùng bổ sung. | Ràng buộc | Chặn | UC-37, UC-53 | Nháp |
| BR-254 | Đánh giá lại khi đổi nguồn | Khoảng thời gian, mốc thời gian, ảnh chụp và độ tin cậy của bằng chứng phải được đánh giá lại trước khi xác nhận nguồn camera mới. | Ràng buộc | Chặn | UC-53 | Nháp |
| BR-255 | Lịch sử bằng chứng bị loại trừ | Bằng chứng bị loại trừ qua AI Chat phải giữ nội dung và lịch sử, đồng thời không được dùng trong tỷ lệ hiện hành. | Ràng buộc | Ghi nhận | UC-09, UC-37, UC-53 | Nháp |
| BR-256 | Chọn yếu tố khi có nhiều kết quả | Người dùng phải chọn yếu tố đích khi yêu cầu AI Chat khớp nhiều yếu tố KNIA. | Ràng buộc | Chặn | UC-38, UC-54 | Nháp |
| BR-257 | Tên và mức yếu tố theo KNIA | Yếu tố tạo hoặc sửa qua AI Chat phải dùng tên và mức điểm phần trăm có trong KNIA. | Ràng buộc | Chặn | UC-38, UC-42, UC-54 | Nháp |
| BR-258 | Trạng thái khi thêm yếu tố | Yếu tố mới qua AI Chat chỉ được lưu ở `Pending` hoặc `Agreed` theo lựa chọn xác nhận của người dùng. | Ràng buộc | Chặn | UC-38, UC-54 | Nháp |
| BR-259 | Đồng thuận hàng loạt yếu tố | Mỗi yếu tố trong thao tác đồng thuận hàng loạt phải có căn cứ và đáp ứng điều kiện áp dụng. | Ràng buộc | Chặn | UC-42, UC-54 | Nháp |
| BR-260 | Phiên bản khi sửa yếu tố | Thay đổi lập luận hoặc bằng chứng phải tạo phiên bản yếu tố mới; thay đổi loại KNIA hoặc mức điểm phải giữ quan hệ thay thế với phiên bản cũ. | Ràng buộc | Ghi nhận | UC-38, UC-54 | Nháp |
| BR-261 | Khôi phục yếu tố bị loại trừ | Yếu tố `Excluded` chỉ được khôi phục về `Pending` hoặc `Agreed` sau khi người dùng xác nhận và phải giữ lịch sử loại trừ. | Ràng buộc | Chặn | UC-38, UC-54 | Nháp |
| BR-262 | Dữ liệu tác động của yếu tố | Bản nháp yếu tố phải nêu mức điểm quy về khách hàng, căn cứ, trạng thái và tác động tỷ lệ trước và sau. | Ràng buộc | Ghi nhận | UC-14, UC-38, UC-42, UC-54 | Nháp |
| BR-268 | Vùng tạm của video AI Chat | Video tải qua AI Chat phải ở vùng tạm và chưa được gắn vào vụ việc trước khi người dùng xác nhận. | Ràng buộc | Chặn | UC-29 | Nháp |
| BR-269 | Phân tích video trong vùng tạm | Kết quả phân tích video tạm không được làm thay đổi phiên phân tích hiện hành trước khi video được xác nhận. | Ràng buộc | Ghi nhận | UC-29 | Nháp |
| BR-270 | Thay video qua AI Chat | Video mới chỉ được thay video hiện tại sau khi người dùng xác nhận; video cũ và lịch sử phải được giữ. | Ràng buộc | Chặn | UC-03, UC-29 | Nháp |
| BR-271 | Chạy lại sau thay video | Thêm hoặc thay video không được tự chạy lại AI; phiên chạy lại phải được xác nhận riêng và chỉ dùng video đã gắn vào vụ việc. | Ràng buộc | Chặn | UC-03, UC-29, UC-41 | Nháp |
| BR-272 | Phiên mới khi chạy lại phân tích AI | Mỗi lần chạy lại phân tích AI tại một bước phải tạo phiên mới cho đúng bước đó và không được ghi đè phiên hiện hành khi phiên mới lỗi. | Ràng buộc | Ghi nhận | UC-06, UC-41, UC-42 | Nháp |
| BR-273 | Ứng viên cùng phiên phân tích | Phạm vi so sánh tình huống ứng viên chỉ được gồm các ứng viên thuộc cùng phiên phân tích hiện tại. | Ràng buộc | Chặn | UC-39 | Nháp |
| BR-274 | So sánh phiên chỉ để tham khảo | Kết quả so sánh phiên chỉ được dùng để xem khác biệt và không được tự thay đổi phiên hiện hành. | Ràng buộc | Chặn | UC-21 | Nháp |
| BR-275 | Hỏi đáp AI Chat không sửa dữ liệu | Yêu cầu hỏi đáp hoặc giải thích không được tạo bản nháp thay đổi dữ liệu khi người dùng không yêu cầu thao tác. | Ràng buộc | Chặn | UC-23 | Nháp |
| BR-276 | Phạm vi kết luận của AI Chat | Kết luận của AI Chat chỉ được dựa trên căn cứ đã truy xuất và phải nêu rõ dữ liệu còn thiếu. | Ràng buộc | Ghi nhận | UC-23 | Nháp |
| BR-277 | Lịch sử AI Chat bất biến | Tin nhắn và bản nháp đã áp dụng, hủy hoặc thay thế phải giữ nguyên nội dung tại thời điểm phát sinh. | Ràng buộc | Ghi nhận | UC-48 | Nháp |
| BR-278 | Lập luận chi tiết ngoài AI Chat | Lập luận phân tích chi tiết chỉ được xem ngoài AI Chat và không được sửa qua AI Chat. | Ràng buộc | Ghi nhận | UC-23, UC-47 | Nháp |
| BR-279 | Thành phần kết quả phân tích AI | Kết quả phân tích AI phải phân biệt tóm tắt từng nguồn, tóm tắt chung, tình tiết, mốc va chạm, tình huống ứng viên, mức phù hợp, căn cứ và dữ liệu chưa xác định. | Định nghĩa | Ghi nhận | UC-05 | Nháp |
| BR-280 | Kích hoạt danh sách ứng viên mới | Danh sách ứng viên mới chỉ được trở thành hiện hành khi phiên chạy lại thành công. | Ràng buộc | Chặn | UC-06 | Nháp |
| BR-281 | Trạng thái bằng chứng chạy lại | Bằng chứng từ phiên chạy lại phải bắt đầu ở phạm vi ứng viên và chỉ trở thành hiện hành sau khi người dùng xác nhận. | Ràng buộc | Chặn | UC-41 | Nháp |
| BR-282 | Trạng thái yếu tố chạy lại | Yếu tố từ phiên chạy lại phải bắt đầu ở `Pending` và không được tự thay đổi trạng thái yếu tố hiện hành. | Ràng buộc | Chặn | UC-42 | Nháp |
| BR-283 | Làm mới gợi ý nhanh | Gợi ý nhanh phải được tính lại sau khi người dùng đổi màn hình, bước xử lý hoặc xác nhận thay đổi nghiệp vụ. | Ràng buộc | Ghi nhận | UC-56 | Nháp |
| BR-284 | Biểu mẫu xác nhận chỉ đọc | Biểu mẫu xác nhận do AI tạo chỉ được dùng để xem nội dung và thực hiện hành động xác nhận; mọi yêu cầu thay đổi phải được nhập trong AI Chat để tạo biểu mẫu xác nhận mới. | Ràng buộc | Chặn | UC-29, UC-50–UC-54 | Nháp |
| BR-285 | Xử lý nhiều video qua Chat | Một yêu cầu xử lý video qua AI Chat là tập hợp một hoặc nhiều thao tác thêm, thay hoặc xóa video; mỗi thao tác phải xác định video, nguồn camera và loại thay đổi. | Định nghĩa | Ghi nhận | UC-29 | Nháp |
| BR-286 | Xử lý nhiều evidence qua Chat | Một yêu cầu xử lý evidence qua AI Chat là tập hợp một hoặc nhiều thao tác thêm, sửa, loại trừ hoặc khôi phục evidence; mỗi thao tác phải xác định evidence và loại thay đổi. | Định nghĩa | Ghi nhận | UC-53 | Nháp |
| BR-287 | Xử lý nhiều yếu tố qua Chat | Một yêu cầu xử lý yếu tố qua AI Chat là tập hợp một hoặc nhiều thao tác thêm, sửa, đồng thuận, loại trừ hoặc khôi phục yếu tố; mỗi thao tác phải xác định yếu tố và loại thay đổi. | Định nghĩa | Ghi nhận | UC-54 | Nháp |
| BR-288 | Xác nhận chung danh sách yếu tố | Danh sách yếu tố trong cùng một yêu cầu AI Chat phải được xác nhận bằng một hành động chung trên biểu mẫu mới nhất; thay đổi bất kỳ yếu tố nào phải tạo biểu mẫu mới trước khi xác nhận. | Ràng buộc | Chặn | UC-54 | Nháp |

## Open questions

1. Chủ sở hữu và nguồn phê duyệt chính thức cho từng rule mới là ai.
2. Yếu tố thủ công có được chuyển ngược từ `Đồng thuận` về `Chờ xử lý` không.
3. Điều kiện chính xác để một báo cáo được xem là “đã xác nhận”.
4. Quyền thêm yếu tố, xác nhận tỷ lệ, đóng/mở và lưu trữ vụ việc.
5. Rule hết hiệu lực có được giữ chip lịch sử trong UC hay tự gỡ liên kết.
6. Khi dữ liệu gốc tình huống tai nạn không tải được do mã không tồn tại, phiên bản chưa đồng bộ, dữ liệu lỗi/thiếu hoặc kho tạm thời không truy cập được, hệ thống xử lý thế nào: chặn chọn, cho xem bản đã lưu, hay yêu cầu chọn tình huống tai nạn khác.
7. `UC-12 · Tạo báo cáo nội bộ` cần bổ sung nghiệp vụ sau; chưa tạo BR chính thức cho UC này.
8. `UC-13 · Tạo phiên bản báo cáo mới` cần bổ sung nghiệp vụ sau; chỉ giữ `BR-39` ở mức candidate, chưa duyệt.
9. `UC-20 · Quản lý quy tắc AI` cần bổ sung nghiệp vụ sau; chưa tạo BR chính thức cho UC này.
10. `UC-21 · So sánh kết quả phân tích` đã được phân biệt với `UC-39`: UC-21 so sánh các phiên AI, còn UC-39 chỉ so sánh ứng viên của phiên hiện tại; nội dung UC-21 vẫn cần reverse update sau khi hoàn tất catalog BR.
11. `UC-25 · Xem lịch sử báo cáo và thông báo` cần bổ sung nghiệp vụ sau; chưa tạo BR chính thức.
12. `UC-28 · Tải báo cáo PDF` cần bổ sung nghiệp vụ sau; chỉ giữ `BR-40` ở mức candidate, chưa duyệt.

## Confirmed decisions recorded

- UC-04 đồng bộ theo mốc va chạm do AI xác định; chưa đặt ngưỡng sai số.
- UC-05 không khóa tình huống tai nạn đề xuất vì thiếu liên kết; bằng chứng sơ bộ và bằng chứng chi tiết vẫn phân biệt theo bước.
- - UC-46 chỉ sửa khi vụ việc chưa kết thúc; mã hợp đồng không tự chạy lại AI; mã vụ việc tự sinh không sửa; sửa video/tóm tắt diễn biến cần người dùng chủ động chạy lại.
- UC-47 chỉ xem các bước lập luận phân tích, không yêu cầu liên kết truy ngược.
- UC-22 dùng email + mật khẩu; không bổ sung SSO.
- Các UC thao tác qua AI Chat dùng bản nháp có phiên bản, hỏi lại khi thiếu dữ liệu và chỉ áp dụng sau hành động xác nhận trên card mới nhất.
- Chip câu hỏi gửi câu hỏi ngay; chip thao tác chỉ khởi tạo bản nháp. Sau khi lưu thành công, dữ liệu ngoài Chat phải đồng bộ với dữ liệu đã xác nhận.
