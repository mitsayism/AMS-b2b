# Business Rules AMS B2B

| ID | Tên ngắn | Phát biểu | Loại | Mức thực thi | Dùng ở | Trạng thái |
|---|---|---|---|---|---|---|
| BR-11 | AI không tự chọn tình huống tai nạn | AI chỉ được đề xuất tình huống tai nạn; tình huống tai nạn áp dụng phải do nhân viên xác nhận. | Ràng buộc | Chặn | UC-05, UC-07, UC-39, UC-40 | Đã duyệt |
| BR-12 | AI không chốt tỷ lệ lỗi | Tỷ lệ lỗi cuối cùng phải do nhân viên xử lý xác nhận; AI không được tự kết luận tỷ lệ cuối. | Ràng buộc | Chặn | UC-05, UC-14 | Đã duyệt |
| BR-13 | Điểm quy về lỗi khách hàng | Điểm điều chỉnh trên UI phải được quy đổi thành tác động lên tỷ lệ lỗi của khách hàng; dấu dương làm tăng và dấu âm làm giảm tỷ lệ lỗi khách hàng. | Tính toán | Ghi nhận | UC-14, UC-38, UC-42 | Đã duyệt |
| BR-14 | Nhóm chỉ lấy mức lớn nhất | Các yếu tố cùng bên và cùng nhóm loại trừ chỉ được tính một lần bằng mức tác động lớn nhất sau khi quy đổi. | Tính toán | Ghi nhận | UC-14, UC-38, UC-42 | Đã duyệt |
| BR-15 | Yếu tố chung không cộng chồng | Yếu tố chung được tính riêng cho từng bên; các lý do lỗi đáng kể được cộng trong giới hạn đã duyệt, lý do lỗi nghiêm trọng chỉ lấy mức lớn nhất, và hai loại không cộng chồng. | Tính toán | Ghi nhận | UC-14, UC-38, UC-42 | Đã duyệt |
| BR-16 | Tỷ lệ trong khoảng 0–100 | Tỷ lệ lỗi khách hàng sau điều chỉnh phải được làm tròn và nằm trong khoảng từ 0 đến 100. | Tính toán | Ghi nhận | UC-14, UC-38, UC-42 | Đã duyệt |
| BR-17 | Chỉ Đồng thuận tác động tỷ lệ | Chỉ yếu tố ở trạng thái `Đồng thuận` được tính vào tỷ lệ lỗi hiện tại. | Tính toán | Ghi nhận | UC-14, UC-38, UC-42 | Đã duyệt |
| BR-18 | Loại trừ không tác động tỷ lệ | Yếu tố ở trạng thái `Loại trừ` không được làm thay đổi tỷ lệ lỗi hiện tại hoặc khoảng dự kiến. | Tính toán | Ghi nhận | UC-14, UC-38 | Đã duyệt |
| BR-19 | Hai bên cộng đủ 100% | Tổng tỷ lệ lỗi của khách hàng và đối phương phải bằng 100%. | Tính toán | Chặn | UC-14 | Nháp |
| BR-20 | Yếu tố phải có căn cứ | Yếu tố điều chỉnh chỉ được đưa vào danh sách áp dụng khi có căn cứ từ bằng chứng, dữ liệu KNIA hoặc người dùng xác nhận căn cứ thủ công. | Ràng buộc | Cảnh báo | UC-14, UC-38, UC-42 | Nháp |
| BR-21 | Điểm thủ công thuộc KNIA | Mức điều chỉnh do người dùng nhập phải thuộc các mức `%p` đã được KNIA quy định. | Ràng buộc | Chặn | UC-38 | Đã duyệt |
| BR-22 | Mã hợp đồng bắt buộc | Vụ việc phải có mã hợp đồng trước khi được tạo. | Ràng buộc | Chặn | UC-02 | Nháp |
| BR-23 | Biển số bắt buộc | Vụ việc phải có biển số xe trước khi được tạo. | Ràng buộc | Chặn | UC-02 | Nháp |
| BR-24 | Khách hàng bắt buộc | Vụ việc phải có tên khách hàng trước khi được tạo. | Ràng buộc | Chặn | UC-02 | Nháp |
| BR-25 | Có video sẵn sàng | Vụ việc chỉ được tạo hoặc phân tích nếu có ít nhất một video ở trạng thái `Sẵn sàng`. | Ràng buộc | Chặn | UC-02, UC-03, UC-05 | Nháp |
| BR-26 | Tối đa bốn nguồn video | Một vụ việc không được có quá bốn nguồn video và tổng số video không được vượt quá bốn. | Ràng buộc | Chặn | UC-02, UC-04 | Đã duyệt |
| BR-27 | Không xóa video cuối | Nhân viên không được xóa nguồn video cuối cùng của vụ việc. | Ràng buộc | Chặn | UC-03 | Nháp |
| BR-28 | Video qua chat phải xác nhận | Video được tải qua AI Chat chỉ được đưa vào phiên phân tích sau khi tệp được kiểm tra và người dùng xác nhận. | Ràng buộc | Chặn | UC-29 | Nháp |
| BR-29 | tự động điền theo mã hợp đồng | Biển số và tên khách hàng được điền theo mã hợp đồng chỉ khi tra cứu mã hợp đồng trả về bản ghi phù hợp. | Định nghĩa | Ghi nhận | UC-02 | Chưa chốt quyền sửa |
| BR-30 | Chọn tình huống tai nạn trước bằng chứng | Tình huống phải được nhân viên xác nhận trước khi bằng chứng của tình huống được dùng để tính và lập báo cáo. | Ràng buộc | Chặn | UC-07, UC-39, UC-40 | Nháp |
| BR-31 | Đổi tình huống tai nạn tạo phạm vi mới | Khi tình huống tai nạn áp dụng thay đổi, bằng chứng và yếu tố gắn với tình huống tai nạn cũ không được tự động coi là bằng chứng hoặc yếu tố của tình huống tai nạn mới. | Ràng buộc | Cảnh báo | UC-07, UC-40, UC-41, UC-42 | Chưa chốt cách chuyển phiên |
| BR-32 | bằng chứng loại trừ không bị xóa | bằng chứng ở trạng thái loại trừ phải được giữ trong lịch sử và không được dùng vào tỷ lệ hoặc báo cáo hiện tại. | Ràng buộc | Ghi nhận | UC-09, UC-37, UC-41 | Nháp |
| BR-33 | bằng chứng thủ công có mốc | bằng chứng thủ công phải có tiêu đề, mô tả và đoạn video hoặc mốc thời gian; ảnh chụp mốc thời gian được tạo từ mốc thời gian người dùng chọn. | Ràng buộc | Chặn | UC-37 | Nháp |
| BR-34 | Phiên mới giữ phiên cũ | Mỗi lần phân tích lại phải tạo phiên mới; phiên trước không bị ghi đè và vẫn truy xuất được. | Ràng buộc | Ghi nhận | UC-06, UC-41, UC-42 | Nháp |
| BR-35 | So sánh không tự chọn tình huống tai nạn | Việc so sánh tình huống tai nạn đề xuất không được tự thay đổi tình huống tai nạn áp dụng; tình huống tai nạn chỉ thay đổi sau khi nhân viên xác nhận. | Ràng buộc | Chặn | UC-39 | Nháp |
| BR-42 | bằng chứng được chọn trước khi chốt | Vụ việc phải còn ít nhất một bằng chứng ở trạng thái được chọn trước khi tỷ lệ lỗi được xác nhận. | Ràng buộc | Chặn | UC-09, UC-14, UC-37, UC-41 | Đã duyệt |
| BR-43 | Đổi tình huống tai nạn tạo phiên bằng chứng | Khi tình huống tai nạn áp dụng thay đổi, hệ thống phải tạo phiên bằng chứng mới và giữ nguyên phiên bằng chứng trước. | Ràng buộc | Ghi nhận | UC-07, UC-40, UC-41 | Đã duyệt |
| BR-36 | Chỉ vụ việc đóng được lưu trữ | Vụ việc chỉ được lưu trữ khi đã ở trạng thái đóng hoặc kết thúc. | Ràng buộc | Chặn | UC-36 | Nháp |
| BR-37 | Mở lại phải có lý do | Vụ việc được mở lại phải có lý do được ghi nhận. | Ràng buộc | Chặn | UC-17, UC-24 | Nháp |
| BR-38 | Nhật ký không được sửa | Nhật ký hoạt động phải giữ nguyên sau khi ghi và không được sửa hoặc xóa bởi người dùng. | Ràng buộc | Chặn | UC-18 | Nháp |
| BR-39 | Báo cáo giữ phiên bản | Phiên bản báo cáo mới không được ghi đè phiên bản trước. | Ràng buộc | Ghi nhận | UC-13, UC-25, UC-35 | Nháp |
| BR-40 | PDF từ báo cáo xác nhận | Báo cáo chỉ được xuất PDF sau khi nội dung báo cáo được xác nhận. | Ràng buộc | Chặn | UC-28 | Chưa chốt trạng thái xác nhận |
| BR-41 | Ngôn ngữ được lưu | Lựa chọn ngôn ngữ giao diện phải được lưu và áp dụng cho lần truy cập sau. | Ràng buộc | Ghi nhận | UC-33 | Nháp |
| BR-44 | Chỉ xem vụ việc phụ trách | Nhân viên chỉ được xem các vụ việc do chính nhân viên đó phụ trách. | Ràng buộc | Chặn | UC-01, UC-34 | Nháp |
| BR-45 | Chuẩn hóa tìm kiếm | Từ khóa tìm kiếm vụ việc phải được chuẩn hóa để không phân biệt chữ hoa, chữ thường và dấu tiếng Việt. | Ràng buộc | Ghi nhận | UC-01 | Nháp |
| BR-46 | Khớp bất kỳ từ khóa | Danh sách phải hiển thị vụ việc khớp ít nhất một trong các từ khóa được nhập. | Ràng buộc | Ghi nhận | UC-01 | Nháp |
| BR-47 | Lọc đúng trạng thái | Danh sách chỉ được hiển thị vụ việc có trạng thái trùng với trạng thái được chọn. | Ràng buộc | Ghi nhận | UC-01 | Nháp |
| BR-48 | Tách hồ sơ lưu trữ | Vụ việc đã lưu trữ không được xuất hiện trong danh sách vụ việc thông thường. | Ràng buộc | Chặn | UC-01, UC-24, UC-36 | Nháp |
| BR-49 | Chờ phân tích | Trạng thái `Queued` là vụ việc chưa được phân tích hoặc phiên phân tích đã dừng. | Định nghĩa | Ghi nhận | UC-01, UC-34 | Nháp |
| BR-50 | Đang phân tích | Trạng thái `Analysing` là vụ việc đang được AI phân tích video hoặc bằng chứng theo tình huống tai nạn. | Định nghĩa | Ghi nhận | UC-01, UC-34 | Nháp |
| BR-51 | Cần bổ sung dữ liệu | Trạng thái `Needs input` là vụ việc cần nhân viên bổ sung dữ liệu hoặc thông tin bối cảnh trước khi tiếp tục phân tích. | Định nghĩa | Ghi nhận | UC-01, UC-34 | Nháp |
| BR-52 | Chờ chọn tình huống | Trạng thái `Select tình huống tai nạn` là vụ việc đã có kết quả phân tích và đang chờ nhân viên chọn tình huống phù hợp. | Định nghĩa | Ghi nhận | UC-01, UC-34 | Nháp |
| BR-53 | Đối chiếu bằng chứng | Trạng thái `Validate bằng chứng` là vụ việc đã chọn tình huống và đang chờ nhân viên kiểm tra bằng chứng. | Định nghĩa | Ghi nhận | UC-01, UC-34 | Nháp |
| BR-54 | Đang thương lượng | Trạng thái `Negotiating` là vụ việc đã có kết quả bằng chứng và đang được xem xét, điều chỉnh hoặc thương lượng tỷ lệ lỗi. | Định nghĩa | Ghi nhận | UC-01, UC-34 | Nháp |
| BR-55 | Đã thống nhất | Trạng thái `Settled` là vụ việc đã được các bên xác nhận tỷ lệ lỗi. | Định nghĩa | Ghi nhận | UC-01, UC-34 | Nháp |
| BR-56 | Đã kết thúc | Trạng thái `Closed` là vụ việc đã được đóng, kể cả khi các bên chưa thống nhất tỷ lệ lỗi. | Định nghĩa | Ghi nhận | UC-01, UC-34 | Nháp |
| BR-57 | Thời điểm tai nạn bắt buộc | Vụ việc phải có thời điểm tai nạn trước khi được tạo. | Ràng buộc | Chặn | UC-02 | Nháp |
| BR-58 | Địa điểm tai nạn bắt buộc | Vụ việc phải có địa điểm tai nạn trước khi được tạo. | Ràng buộc | Chặn | UC-02 | Nháp |
| BR-59 | Vụ việc mới ở Queued | Vụ việc mới tạo phải bắt đầu ở trạng thái `Queued`. | Định nghĩa | Ghi nhận | UC-02 | Nháp |
| BR-60 | Video MP4 hoặc MOV | Video chỉ được chuyển sang trạng thái `Sẵn sàng` khi có định dạng MP4 hoặc MOV. | Ràng buộc | Chặn | UC-02 | Nháp |
| BR-61 | Giới hạn thời lượng video | Video không được dài quá 180 giây. | Ràng buộc | Chặn | UC-02 | Nháp |
| BR-62 | Giới hạn dung lượng video | Video không được lớn hơn 200 MB. | Ràng buộc | Chặn | UC-02 | Nháp |
| BR-63 | Không sửa dữ liệu tự động điền | Nhân viên không được sửa biển số và tên khách hàng được điền tự động từ mã hợp đồng. | Ràng buộc | Chặn | UC-02 | Nháp |
| BR-64 | Mã hợp đồng không tìm thấy | Vụ việc không được tạo khi mã hợp đồng không tìm thấy trong dữ liệu tra cứu. | Ràng buộc | Chặn | UC-02 | Nháp |
| BR-65 | Video trùng cảnh báo | Hệ thống phải cho phép tải lại cùng một video nhưng phải cảnh báo người dùng về tệp trùng. | Ràng buộc | Cảnh báo | UC-02 | Nháp |
| BR-66 | Một video mỗi nguồn | Mỗi nguồn camera chỉ được gắn một video trong cùng một vụ việc. | Ràng buộc | Chặn | UC-02, UC-04 | Nháp |
| BR-67 | Không sửa video khi khóa | Nhân viên không được thêm, thay hoặc xóa video khi vụ việc đã bị khóa. | Ràng buộc | Chặn | UC-03 | Nháp |
| BR-68 | Thay đổi video cần xác nhận lại | Thêm, thay hoặc xóa video phải đánh dấu kết quả phân tích liên quan cần phân tích lại; phân tích lại chỉ được chạy sau khi nhân viên xác nhận. | Ràng buộc | Chặn | UC-03, UC-41 | Nháp |
| BR-69 | Đổi nhãn không phân tích lại | Chỉ thay đổi tên hoặc nhãn nguồn video không được làm phát sinh phân tích lại. | Ràng buộc | Ghi nhận | UC-03 | Nháp |
| BR-70 | Giữ lịch sử video | Xóa video khỏi nguồn hiện tại không được xóa file hoặc lịch sử phân tích cũ. | Ràng buộc | Ghi nhận | UC-03, UC-18, UC-35 | Nháp |
| BR-71 | Timeline theo mốc va chạm | Các nguồn video của cùng vụ việc phải được đối chiếu trên một timeline chung lấy mốc va chạm do AI xác định làm điểm tham chiếu. | Tính toán | Ghi nhận | UC-04 | Nháp; sai số đồng bộ cần bổ sung |
| BR-72 | đoạn video bằng chứng chung | Khoảng thời gian của bằng chứng phải dùng cùng hệ quy chiếu thời gian với timeline chung của vụ việc. | Tính toán | Ghi nhận | UC-04, UC-09 | Nháp |
| BR-73 | Không ép cùng thời lượng | Các nguồn video không bắt buộc có cùng thời lượng. | Ràng buộc | Ghi nhận | UC-04 | Nháp |
| BR-74 | Nguồn thiếu dữ liệu | Nguồn video không có dữ liệu tại khoảng thời gian đang xem phải vẫn được giữ trong vùng hiển thị và không được chặn đối chiếu các nguồn còn lại. | Ràng buộc | Ghi nhận | UC-04 | Nháp |
| BR-75 | Kết quả AI có căn cứ | Mỗi nhận định, mốc thời gian, đoạn video, ảnh chụp mốc thời gian và tình huống tai nạn đề xuất phải truy được về dữ liệu phân tích tương ứng. | Ràng buộc | Ghi nhận | UC-05, UC-47 | Nháp |
| BR-76 | Không suy luận khi thiếu dữ liệu | AI không được tự tạo kết luận cho tình tiết không có dữ liệu hoặc không thể xác định từ video. | Ràng buộc | Chặn | UC-05, UC-47 | Nháp |
| BR-77 | Lỗi AI giữ kết quả cũ | Khi AI lỗi hoặc timeout, kết quả phân tích trước không được bị ghi đè. | Ràng buộc | Ghi nhận | UC-05, UC-06, UC-41, UC-42 | Nháp |
| BR-78 | Phiên phân tích bất biến | Mỗi phiên phân tích phải giữ model, thời điểm, trạng thái và kết quả tại thời điểm chạy. | Ràng buộc | Ghi nhận | UC-05, UC-06, UC-35 | Nháp |
| BR-79 | độ tin cậy thấp cần bổ sung | Khi AI không đủ dữ liệu để xác định một tình tiết quan trọng, vụ việc phải chuyển sang `Needs input`. | Ràng buộc | Ghi nhận | UC-05, UC-06 | Nháp |
| BR-80 | Hiển thị toàn bộ ứng viên | Tất cả tình huống tai nạn đề xuất do AI trả về phải được hiển thị và vẫn có thể được nhân viên chọn. | Ràng buộc | Ghi nhận | UC-05, UC-39 | Nháp |
| BR-81 | Phân tích lại không giới hạn | Nhân viên được phép yêu cầu phân tích lại nhiều lần khi vụ việc còn trong phạm vi xử lý. | Ràng buộc | Ghi nhận | UC-06, UC-41, UC-42 | Nháp |
| BR-82 | Chạy lại bước chọn tình huống | Khi phân tích lại ở bước tạo tình huống tai nạn đề xuất, vụ việc phải quay về trạng thái chưa chọn tình huống tai nạn và kết quả mới chỉ tạo danh sách ứng viên mới. | Ràng buộc | Ghi nhận | UC-06 | Nháp |
| BR-84 | Chọn tình huống tai nạn thủ công sau phân tích lại | Nhân viên được chọn tình huống tai nạn thủ công nếu kết quả phân tích lại không có tình huống tai nạn phù hợp. | Ràng buộc | Ghi nhận | UC-06, UC-40 | Nháp |
| BR-85 | tình huống tai nạn từ KNIA | tình huống tai nạn được chọn phải tồn tại trong thư viện KNIA được hệ thống sử dụng. | Ràng buộc | Chặn | UC-07, UC-40 | Nháp; nguồn có thể mở rộng sau |
| BR-86 | Một tình huống tai nạn đang áp dụng | Một vụ việc chỉ được có một tình huống tai nạn đang áp dụng tại một thời điểm. | Ràng buộc | Chặn | UC-07, UC-14 | Nháp |
| BR-87 | Giữ nguồn tình huống tai nạn | tình huống tai nạn được chọn phải giữ mã, phiên bản và nguồn KNIA để truy xuất lại sau này. | Ràng buộc | Ghi nhận | UC-07, UC-08, UC-35 | Nháp |
| BR-88 | bằng chứng ứng viên là sơ bộ | bằng chứng hiển thị cùng tình huống tai nạn đề xuất chỉ dùng để hỗ trợ lựa chọn ban đầu và không thay thế bằng chứng chi tiết sau khi tình huống tai nạn được chọn. | Định nghĩa | Ghi nhận | UC-05, UC-07, UC-39 | Nháp |
| BR-89 | Đổi tình huống tai nạn tạo downstream mới | Khi nhân viên đổi tình huống tai nạn, tình huống tai nạn cũ phải được giữ trong lịch sử và bằng chứng/yếu tố mới phải được tạo theo tình huống tai nạn mới. | Ràng buộc | Ghi nhận | UC-07, UC-09, UC-14, UC-41, UC-42 | Nháp |
| BR-90 | bằng chứng chi tiết sau khi chọn tình huống tai nạn | bằng chứng chi tiết phải được phân tích lại theo tình huống tai nạn đã chọn và là nguồn dùng cho đối chiếu, điều chỉnh yếu tố và tỷ lệ. | Ràng buộc | Ghi nhận | UC-09, UC-14, UC-41 | Nháp |
| BR-91 | tình huống tai nạn chỉ đọc | Dữ liệu gốc của tình huống tai nạn KNIA không được sửa trong Business Hub. | Ràng buộc | Chặn | UC-08 | Nháp |
| BR-92 | Giữ dữ liệu tình huống tai nạn gốc | Mã, tên, điều kiện, vai trò, tỷ lệ cơ sở và yếu tố của tình huống tai nạn phải được giữ nguyên theo nguồn KNIA. | Ràng buộc | Ghi nhận | UC-08 | Nháp |
| BR-93 | Tỷ lệ cơ sở từ KNIA | Tỷ lệ lỗi cơ sở của tình huống tai nạn phải được lấy từ dữ liệu KNIA tương ứng. | Ràng buộc | Ghi nhận | UC-08, UC-14 | Nháp |
| BR-94 | Phân biệt nguồn tình huống tai nạn | Dữ liệu gốc KNIA và đề xuất do AI tạo phải được phân biệt rõ. | Ràng buộc | Ghi nhận | UC-05, UC-07, UC-08, UC-47 | Nháp |
| BR-95 | Đối chiếu vai trò hai xe | Vai trò A/B trong tình huống tai nạn phải được đối chiếu với khách hàng và đối phương trước khi dùng tỷ lệ cơ sở. | Ràng buộc | Chặn | UC-07, UC-08, UC-14 | Nháp |
| BR-96 | Hiển thị KNIA mới nhất | Khi xem dữ liệu gốc tình huống tai nạn, hệ thống phải hiển thị phiên bản KNIA mới nhất đang được công bố. | Ràng buộc | Ghi nhận | UC-08 | Nháp |
| BR-97 | bằng chứng thuộc tình huống tai nạn đã chọn | bằng chứng chi tiết phải được tạo và đánh giá theo tình huống tai nạn đang được áp dụng. | Ràng buộc | Ghi nhận | UC-09, UC-41 | Nháp |
| BR-98 | bằng chứng phải có mốc căn cứ | bằng chứng chỉ được hiển thị khi có lập luận và ít nhất một đoạn video, mốc thời gian hoặc ảnh chụp mốc thời gian làm căn cứ; không bắt buộc liên kết video trực tiếp. | Ràng buộc | Chặn | UC-09, UC-41 | Nháp |
| BR-102 | ảnh chụp mốc thời gian gắn với mốc thời gian | ảnh chụp mốc thời gian của bằng chứng phải là hình ảnh tại mốc thời gian được chọn từ video khi bằng chứng được tạo. | Định nghĩa | Ghi nhận | UC-09, UC-37, UC-41 | Nháp |
| BR-99 | Khôi phục bằng chứng | bằng chứng đã loại trừ phải có thể được khôi phục và đưa lại vào bộ bằng chứng đang sử dụng. | Ràng buộc | Ghi nhận | UC-09 | Nháp |
| BR-100 | Loại trừ không xóa dữ liệu | Loại trừ bằng chứng chỉ thay đổi trạng thái sử dụng; không xóa nội dung, ảnh chụp mốc thời gian, video hoặc lịch sử. | Ràng buộc | Ghi nhận | UC-09 | Nháp |
| BR-101 | Không chốt khi thiếu bằng chứng | Vụ việc được phép tiếp tục khi tất cả bằng chứng bị loại trừ nhưng không được xác nhận tỷ lệ nếu chưa có bằng chứng được chọn. | Ràng buộc | Chặn | UC-09, UC-14 | Nháp |
| BR-226 | Cấu trúc bằng chứng chi tiết | bằng chứng chi tiết phải phân biệt lập luận, đoạn video, mốc thời gian, độ tự tin và ảnh chụp mốc thời gian; ảnh chụp mốc thời gian là hình đại diện cho mốc thời gian được chọn. | Định nghĩa | Ghi nhận | UC-09, UC-37, UC-41, UC-53 | Nháp |
| BR-103 | Quyết định chỉ tham khảo | Quyết định tranh chấp tham khảo không được tự thay đổi tình huống tai nạn, bằng chứng hoặc tỷ lệ lỗi của vụ việc hiện tại. | Ràng buộc | Chặn | UC-10 | Nháp |
| BR-104 | Giữ nguồn quyết định | Mỗi quyết định tham khảo phải giữ mã, năm, cơ quan, nội dung và nguồn trích dẫn. | Ràng buộc | Ghi nhận | UC-10 | Nháp |
| BR-105 | Chưa có quyết định cuối | Quyết định chưa có kết quả cuối phải được hiển thị ở trạng thái chưa quyết định và không được dùng như kết quả đã chốt. | Ràng buộc | Ghi nhận | UC-10 | Nháp |
| BR-106 | Nhãn tác động tham khảo | Nhãn `Có lợi`, `Trung lập` hoặc `Bất lợi` do AI đề xuất chỉ có giá trị tham khảo và không phải kết luận tỷ lệ của vụ việc hiện tại. | Định nghĩa | Ghi nhận | UC-10 | Nháp |
| BR-107 | Điểm tương đồng không có ngưỡng | Hệ thống chỉ hiển thị điểm tương đồng do AI tính và không loại quyết định tham khảo theo ngưỡng cắt chưa được phê duyệt. | Tính toán | Ghi nhận | UC-10 | Nháp |
| BR-108 | Trạng thái rỗng quyết định | Khi không có quyết định tranh chấp phù hợp, hệ thống phải hiển thị trạng thái rỗng thay vì tạo kết luận thay thế. | Ràng buộc | Ghi nhận | UC-10 | Nháp |
| BR-109 | Án lệ gắn với tình huống tai nạn | Án lệ hiển thị phải được liên kết với tình huống tai nạn đang được chọn hoặc tình huống tương ứng. | Ràng buộc | Ghi nhận | UC-11 | Nháp |
| BR-110 | Giữ thông tin án lệ | Án lệ phải giữ số hiệu, tên tòa, ngày, tình huống, phán quyết và nội dung trích dẫn. | Ràng buộc | Ghi nhận | UC-11 | Nháp |
| BR-111 | Án lệ chỉ tham khảo | Án lệ không được tự thay đổi tình huống tai nạn, bằng chứng hoặc tỷ lệ lỗi của vụ việc hiện tại. | Ràng buộc | Chặn | UC-11 | Nháp |
| BR-112 | Tìm án lệ theo nguồn | Án lệ phải hỗ trợ tìm theo từ khóa hoặc số hiệu mà không làm thay đổi tình huống tai nạn đang chọn. | Ràng buộc | Ghi nhận | UC-11 | Nháp |
| BR-113 | Nguồn và ngày cập nhật án lệ | Án lệ phải hiển thị nguồn và ngày cập nhật dữ liệu. | Ràng buộc | Ghi nhận | UC-11 | Nháp |
| BR-114 | Mở bản gốc án lệ | Án lệ phải cung cấp liên kết để mở bản gốc khi nguồn bản gốc có sẵn. | Ràng buộc | Ghi nhận | UC-11 | Nháp |
| BR-115 | Án lệ liên quan do AI tìm | Án lệ không có liên kết tình huống tai nạn trực tiếp vẫn được hiển thị khi AI đánh giá là liên quan. | Ràng buộc | Ghi nhận | UC-11 | Nháp |
| BR-116 | Yếu tố mới ở Chờ xử lý | Yếu tố điều chỉnh mới phải bắt đầu ở trạng thái `Chờ xử lý` và chưa được tính vào tỷ lệ hiện tại. | Ràng buộc | Ghi nhận | UC-14, UC-38, UC-42 | Nháp |
| BR-117 | Chênh lệch tỷ lệ cần lý do | Tỷ lệ chốt khác tỷ lệ tính toán phải có lý do được ghi nhận trước khi xác nhận. | Ràng buộc | Chặn | UC-14 | Nháp |
| BR-118 | Lỗi tính tỷ lệ giữ kết quả cũ | Khi phép tính tỷ lệ lỗi hoặc dữ liệu không đọc được, tỷ lệ trước đó không được bị ghi đè. | Ràng buộc | Ghi nhận | UC-14 | Nháp |
| BR-119 | nhân viên xử lý được quyền chốt | Chỉ nhân viên xử lý hoặc điều tra viên phụ trách mới được xác nhận tỷ lệ lỗi cuối. | Ràng buộc | Chặn | UC-14 | Nháp |
| BR-120 | Tỷ lệ chốt bất biến | Tỷ lệ đã chốt không được sửa trực tiếp; thay đổi phải tạo phiên bản hoặc sự kiện điều chỉnh mới. | Ràng buộc | Chặn | UC-14 | Cần chốt |
| BR-121 | Xác nhận trước khi export | Tỷ lệ lỗi cuối phải được xác nhận bằng một hành động rõ ràng của người dùng trước khi vụ việc được chuyển sang bước export; hành động này có thể thực hiện trong popup điều chỉnh hoặc card xác nhận của AI Chat. | Ràng buộc | Chặn | UC-14, UC-28, UC-55 | Nháp |
| BR-122 | Nội dung xác nhận tỷ lệ | Bề mặt xác nhận tỷ lệ phải hiển thị tình huống tai nạn đang sử dụng, tỷ lệ cơ sở, các yếu tố cộng/trừ, kết quả tính và tỷ lệ lỗi cuối sẽ áp dụng. | Ràng buộc | Ghi nhận | UC-14, UC-55 | Nháp |
| BR-123 | Sửa tỷ lệ trước xác nhận | nhân viên xử lý hoặc điều tra viên phụ trách được sửa tỷ lệ lỗi cuối trước khi xác nhận; trong Chat, yêu cầu sửa phải tạo card xác nhận mới. | Ràng buộc | Ghi nhận | UC-14, UC-55 | Nháp |
| BR-124 | Lưu snapshot tỷ lệ xác nhận | Khi tỷ lệ được xác nhận, hệ thống phải lưu tình huống tai nạn, tỷ lệ cơ sở, các yếu tố cộng/trừ, kết quả tính, tỷ lệ cuối, người xác nhận và thời điểm. | Ràng buộc | Ghi nhận | UC-14, UC-18, UC-25, UC-55 | Nháp |
| BR-125 | nhân viên xử lý được đóng vụ việc | Chỉ nhân viên xử lý hoặc điều tra viên phụ trách được đóng hoặc mở lại vụ việc. | Ràng buộc | Chặn | UC-17, UC-24, UC-36 | Nháp |
| BR-126 | Đóng phải có lý do | Vụ việc chỉ được chuyển sang `Closed` khi người dùng nhập lý do và ghi chú đóng. | Ràng buộc | Chặn | UC-17 | Nháp |
| BR-127 | Vụ việc đóng chỉ đọc | Vụ việc ở trạng thái `Closed` không được phép chỉnh sửa dữ liệu nghiệp vụ. | Ràng buộc | Chặn | UC-17, UC-24 | Nháp |
| BR-128 | Mở lại khôi phục trạng thái | Khi mở lại, vụ việc phải quay về trạng thái xử lý ngay trước thời điểm đóng. | Ràng buộc | Ghi nhận | UC-17, UC-24 | Nháp |
| BR-129 | Đóng chưa hoàn tất cần xác nhận | Vụ việc còn bước chưa hoàn tất chỉ được đóng sau khi nhân viên xử lý hoặc điều tra viên phụ trách xác nhận cảnh báo. | Ràng buộc | Chặn | UC-17 | Nháp |
| BR-130 | Đóng mở lại ghi nhật ký | Mỗi lần đóng hoặc mở lại phải lưu người thao tác, thời điểm, lý do và trạng thái trước/sau. | Ràng buộc | Ghi nhận | UC-17, UC-18, UC-24 | Nháp |
| BR-131 | Mở lại không giới hạn thời gian | Vụ việc đã đóng được phép mở lại không giới hạn thời gian nếu người thao tác có quyền. | Ràng buộc | Ghi nhận | UC-17, UC-24 | Nháp |
| BR-132 | Nhật ký lưu không giới hạn | Nhật ký hoạt động phải được lưu không giới hạn thời gian. | Ràng buộc | Ghi nhận | UC-18 | Nháp |
| BR-133 | Quyền xem nhật ký | Chỉ nhân viên xử lý, điều tra viên phụ trách và quản lý được xem nhật ký của vụ việc trong phạm vi quyền. | Ràng buộc | Chặn | UC-18 | Nháp |
| BR-134 | Nhật ký chỉ xem | Nhật ký hoạt động hiện chỉ được xem trong hệ thống và không được xuất thành file. | Ràng buộc | Chặn | UC-18 | Nháp |
| BR-135 | Nhật ký có tác nhân và thời điểm | Mỗi sự kiện phải lưu người thực hiện hoặc tác nhân hệ thống và thời điểm xảy ra. | Ràng buộc | Ghi nhận | UC-18 | Nháp |
| BR-136 | Nhật ký giữ dữ liệu trước sau | Sự kiện thay đổi dữ liệu phải lưu giá trị trước và sau khi thay đổi. | Ràng buộc | Ghi nhận | UC-18 | Nháp |
| BR-137 | Nhật ký liên kết phiên | Sự kiện phân tích, báo cáo, tỷ lệ và bằng chứng phải liên kết được tới phiên hoặc artefact liên quan. | Ràng buộc | Ghi nhận | UC-18 | Nháp |
| BR-138 | Nhật ký rỗng | Khi bộ lọc không có bản ghi, hệ thống phải hiển thị trạng thái rỗng và không thay đổi dữ liệu. | Ràng buộc | Ghi nhận | UC-18 | Nháp |
| BR-153 | Đăng nhập bằng email | Người dùng phải đăng nhập bằng email và mật khẩu. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-154 | Tài khoản còn hiệu lực | Người dùng chỉ được đăng nhập khi tài khoản tồn tại và còn hiệu lực. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-155 | Sai xác thực không tạo phiên | Thông tin xác thực sai không được tạo phiên đăng nhập. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-156 | Khóa sau năm lần sai | Tài khoản phải bị khóa trong 1 giờ sau 5 lần đăng nhập sai liên tiếp. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-157 | Phiên theo trình duyệt | Phiên đăng nhập phải tồn tại theo phiên trình duyệt và kết thúc khi phiên trình duyệt kết thúc. | Định nghĩa | Ghi nhận | UC-22 | Nháp |
| BR-158 | Mật khẩu không hiển thị rõ | Mật khẩu không được hiển thị dưới dạng văn bản rõ trên giao diện. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-159 | Đổi mật khẩu cần xác minh | Người dùng phải xác minh mật khẩu hiện tại trước khi lưu mật khẩu mới. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-160 | Mật khẩu mới khác lịch sử | Mật khẩu mới phải khác hai mật khẩu gần nhất của cùng tài khoản. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-161 | Đăng xuất hủy phiên | Khi người dùng đăng xuất, phiên đăng nhập hiện tại phải bị hủy. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-162 | Quyền hiện tại không giới hạn vai trò | Trong phạm vi hiện tại, mọi user được sử dụng toàn bộ chức năng đã được triển khai. | Ràng buộc | Ghi nhận | UC-22 | Nháp |
| BR-163 | Mật khẩu tối thiểu 8 ký tự | Mật khẩu phải có ít nhất 8 ký tự. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-164 | Mật khẩu đủ nhóm ký tự | Mật khẩu phải chứa ít nhất một chữ hoa, một chữ thường, một chữ số và một ký tự đặc biệt. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-165 | Mật khẩu không khoảng trắng Unicode | Mật khẩu không được chứa khoảng trắng hoặc ký tự Unicode ngoài tập ký tự được hệ thống cho phép. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-166 | Không đổi mật khẩu định kỳ | Người dùng không bị yêu cầu đổi mật khẩu định kỳ khi chưa có dấu hiệu mật khẩu bị lộ hoặc bị xâm phạm. | Ràng buộc | Ghi nhận | UC-22 | Nháp |
| BR-167 | Thông báo đăng nhập chung | Thông báo lỗi xác thực phải dùng nội dung chung và không được tiết lộ email có tồn tại trong hệ thống hay không. | Ràng buộc | Chặn | UC-22 | Nháp |
| BR-168 | Chat theo vụ việc hiện tại | AI Chat chỉ được sử dụng dữ liệu thuộc vụ việc và phiên phân tích hiện tại. | Ràng buộc | Chặn | UC-23 | Nháp |
| BR-169 | AI nêu căn cứ hoặc thiếu dữ liệu | Câu trả lời AI phải nêu căn cứ liên quan hoặc chỉ rõ khi chưa đủ dữ liệu để kết luận. | Ràng buộc | Ghi nhận | UC-23 | Nháp |
| BR-170 | Chat không tự thay đổi dữ liệu | AI Chat không được tự thay đổi tình huống tai nạn, bằng chứng, yếu tố hoặc tỷ lệ nếu chưa có hành động xác nhận phù hợp của người dùng. | Ràng buộc | Chặn | UC-23 | Nháp |
| BR-171 | Áp dụng tình huống tai nạn/bằng chứng cần xác nhận | Yêu cầu áp dụng tình huống tai nạn hoặc bằng chứng từ AI Chat phải được người dùng xác nhận bằng hành động rõ ràng trước khi làm thay đổi vụ việc. | Ràng buộc | Chặn | UC-23 | Nháp |
| BR-172 | Lưu lịch sử chat không giới hạn | Câu hỏi và câu trả lời AI phải được lưu không giới hạn cùng vụ việc, người gửi và thời điểm. | Ràng buộc | Ghi nhận | UC-23, UC-48 | Nháp |
| BR-173 | Lỗi chat giữ câu hỏi | Khi AI không phản hồi, câu hỏi người dùng phải được giữ lại và không tạo thay đổi nghiệp vụ. | Ràng buộc | Ghi nhận | UC-23 | Nháp |
| BR-174 | Dùng model mặc định | AI Chat phải sử dụng model mặc định được cấu hình cho hệ thống. | Định nghĩa | Ghi nhận | UC-23 | Nháp |
| BR-175 | Người dùng chốt tỷ lệ qua Chat | AI Chat không được tự xác nhận tỷ lệ lỗi cuối; tỷ lệ chỉ được chốt khi người dùng có thẩm quyền bấm hành động xác nhận trên card Chat. | Ràng buộc | Chặn | UC-23, UC-14, UC-55 | Nháp |
| BR-176 | Chat ngoài phạm vi vụ việc | Câu hỏi không liên quan đến vụ việc hiện tại không được dùng dữ liệu của vụ việc khác để trả lời. | Ràng buộc | Chặn | UC-23 | Nháp |
| BR-177 | Kho chỉ chứa vụ việc kết thúc | Kho lưu trữ chỉ được hiển thị vụ việc ở trạng thái `Closed`. | Ràng buộc | Chặn | UC-24, UC-36 | Nháp |
| BR-178 | Hồ sơ kho chỉ đọc | Người dùng chỉ được xem dữ liệu trong hồ sơ lưu trữ khi chưa mở lại. | Ràng buộc | Chặn | UC-24 | Nháp |
| BR-179 | Mở lại chuyển khỏi kho | Vụ việc được mở lại phải được đưa ra khỏi kho và quay về danh sách xử lý. | Ràng buộc | Ghi nhận | UC-24 | Nháp |
| BR-180 | Lưu lý do mở lại | Lý do mở lại phải được lưu cùng người thao tác, thời điểm và trạng thái trước/sau. | Ràng buộc | Ghi nhận | UC-17, UC-24 | Nháp |
| BR-181 | Quyền xem kho | Chỉ nhân viên xử lý, điều tra viên phụ trách và quản lý được xem vụ việc trong kho lưu trữ. | Ràng buộc | Chặn | UC-24 | Nháp |
| BR-182 | Lưu trữ không giới hạn | Vụ việc đã lưu trữ phải được giữ không giới hạn thời gian. | Ràng buộc | Ghi nhận | UC-24, UC-36 | Nháp |
| BR-183 | Quyền mở lại kho | Chỉ nhân viên xử lý hoặc điều tra viên phụ trách được mở lại vụ việc trong kho. | Ràng buộc | Chặn | UC-24 | Nháp |
| BR-184 | Video chat gắn đúng vụ việc | Video tải qua AI Chat phải được gắn vào đúng vụ việc mà cuộc chat đang mở. | Ràng buộc | Chặn | UC-29 | Nháp |
| BR-185 | Video chờ xác nhận | Video tải qua AI Chat phải ở trạng thái chờ cho đến khi người dùng xác nhận sử dụng. | Ràng buộc | Ghi nhận | UC-29 | Nháp |
| BR-186 | Video chưa chạy AI | Video đã tải nhưng chưa được người dùng xác nhận chạy phân tích không được đưa vào phiên AI. | Ràng buộc | Chặn | UC-29 | Nháp |
| BR-187 | File lỗi không vào nguồn | File không đạt điều kiện video không được thêm vào nguồn vụ việc. | Ràng buộc | Chặn | UC-29 | Nháp |
| BR-188 | Chọn nguồn khi tải qua Chat | Người dùng phải chọn nguồn camera cho video được tải qua AI Chat. | Ràng buộc | Chặn | UC-29 | Nháp |
| BR-189 | Ngôn ngữ được hỗ trợ | Giao diện phải hỗ trợ tiếng Việt, tiếng Anh và tiếng Hàn. | Ràng buộc | Ghi nhận | UC-33 | Nháp |
| BR-190 | Ngôn ngữ áp dụng toàn giao diện | Khi người dùng đổi ngôn ngữ, toàn bộ text giao diện phải dùng ngôn ngữ đã chọn. | Ràng buộc | Ghi nhận | UC-33 | Nháp |
| BR-191 | Giữ dữ liệu khi đổi ngôn ngữ | Đổi ngôn ngữ không được làm mất màn hình, dữ liệu đang nhập hoặc trạng thái xử lý. | Ràng buộc | Chặn | UC-33 | Nháp |
| BR-192 | Thiếu bản dịch dùng mặc định | Khi một nội dung chưa có bản dịch, hệ thống phải dùng ngôn ngữ mặc định và ghi nhận mục cần bổ sung. | Ràng buộc | Ghi nhận | UC-33 | Nháp |
| BR-193 | Lỗi tải gói dịch giữ ngôn ngữ | Khi không tải được gói dịch mới, hệ thống phải giữ ngôn ngữ đang sử dụng. | Ràng buộc | Ghi nhận | UC-33 | Nháp |
| BR-194 | Ngôn ngữ mặc định theo cấu hình | Ngôn ngữ mặc định của giao diện phải được lấy từ cấu hình hệ thống. | Ràng buộc | Ghi nhận | UC-33 | Nháp |
| BR-195 | Mặc định tiếng Hàn | Ngôn ngữ mặc định hiện tại của hệ thống phải là tiếng Hàn. | Định nghĩa | Ghi nhận | UC-33 | Nháp |
| BR-196 | Tổng quan chỉ xem | Trang tổng quan không được tự thay đổi dữ liệu nghiệp vụ khi người dùng xem hoặc điều hướng. | Ràng buộc | Chặn | UC-34 | Nháp |
| BR-197 | Thiếu dữ liệu hiển thị rõ | Trường chưa có dữ liệu phải hiển thị `—` hoặc trạng thái tương ứng và không được làm ẩn cả vụ việc. | Ràng buộc | Ghi nhận | UC-34 | Nháp |
| BR-198 | Tổng quan dùng trạng thái hiện tại | Trạng thái và bước hiện tại trên tổng quan phải phản ánh trạng thái mới nhất của vụ việc. | Ràng buộc | Ghi nhận | UC-34 | Nháp |
| BR-199 | Hiển thị phiên bản hiện hành | Nếu vụ việc có báo cáo, tổng quan phải hiển thị phiên bản báo cáo hiện hành. | Ràng buộc | Ghi nhận | UC-34 | Nháp |
| BR-200 | Quyền xem tổng quan | Chỉ nhân viên xử lý, điều tra viên phụ trách và quản lý được xem tổng quan vụ việc. | Ràng buộc | Chặn | UC-34 | Nháp |
| BR-201 | Yếu tố thủ công có bên ảnh hưởng | Yếu tố thủ công phải xác định bên chịu ảnh hưởng là khách hàng hoặc đối phương. | Ràng buộc | Chặn | UC-38 | Nháp |
| BR-202 | Yếu tố thủ công có mô tả | Yếu tố thủ công phải có tên và mô tả tình tiết. | Ràng buộc | Chặn | UC-38 | Nháp |
| BR-203 | Yếu tố thủ công lưu người tạo | Yếu tố thủ công phải lưu người tạo và thời điểm tạo. | Ràng buộc | Ghi nhận | UC-38, UC-18 | Nháp |
| BR-204 | Yếu tố thủ công theo tình huống tai nạn | Yếu tố thủ công phải gắn với tình huống tai nạn đang áp dụng và nguồn KNIA tương ứng. | Ràng buộc | Chặn | UC-38 | Nháp |
| BR-205 | So sánh toàn bộ ứng viên | Khi người dùng mở chế độ so sánh, hệ thống phải đưa toàn bộ tình huống tai nạn đề xuất do AI trả về vào cùng phạm vi so sánh, không đặt giới hạn số lượng riêng. | Ràng buộc | Ghi nhận | UC-39 | Nháp |
| BR-206 | tình huống tai nạn thủ công từ KNIA | tình huống tai nạn được thêm thủ công phải tồn tại trong thư viện KNIA đang được sử dụng. | Ràng buộc | Chặn | UC-40 | Nháp |
| BR-207 | Gắn nhãn Manual | tình huống tai nạn được người dùng thêm thủ công phải được đánh dấu nguồn `Manual`. | Định nghĩa | Ghi nhận | UC-40 | Nháp |
| BR-208 | Không tạo tình huống tai nạn trùng | tình huống tai nạn đã có trong vụ việc không được tạo bản ghi trùng khi người dùng áp dụng lại. | Ràng buộc | Chặn | UC-40 | Nháp |
| BR-209 | Áp dụng tình huống tai nạn cần xác nhận | tình huống tai nạn thủ công chỉ trở thành tình huống tai nạn áp dụng sau khi người dùng xác nhận lựa chọn. | Ràng buộc | Chặn | UC-40 | Nháp |
| BR-210 | tình huống tai nạn thủ công tạo downstream mới | Khi áp dụng tình huống tai nạn thủ công, bằng chứng và yếu tố phải được tạo hoặc phân tích theo tình huống tai nạn đó; dữ liệu tình huống tai nạn trước được giữ lịch sử. | Ràng buộc | Ghi nhận | UC-40, UC-41, UC-42 | Nháp |
| BR-211 | thêm tình huống tai nạn thủ công bất kỳ lúc nào | Người dùng được phép thêm tình huống tai nạn thủ công tại bất kỳ thời điểm nào trong phạm vi xử lý vụ việc, không phụ thuộc việc AI đã trả kết quả hay chưa. | Ràng buộc | Ghi nhận | UC-40 | Nháp |
| BR-212 | Không chạy trùng lập luận phân tích | Khi đang có job lập luận phân tích bước 2 chạy, hệ thống không được tạo thêm job lập luận phân tích trùng cho cùng vụ việc và tình huống tai nạn. | Ràng buộc | Chặn | UC-41 | Nháp |
| BR-213 | Phiên lập luận phân tích có metadata | Phiên lập luận phân tích bước 2 phải lưu thời điểm, trạng thái, nguồn dữ liệu và kết quả mới. | Ràng buộc | Ghi nhận | UC-41 | Nháp |
| BR-214 | lập luận phân tích theo tình huống tai nạn hiện tại | lập luận phân tích bước 2 phải phân tích theo tình huống tai nạn đang áp dụng và các đoạn video/mốc thời gian/ảnh chụp mốc thời gian hiện có. | Ràng buộc | Ghi nhận | UC-41 | Nháp |
| BR-215 | Timeout lập luận phân tích giữ trạng thái | Khi lập luận phân tích bước 2 timeout, phiên phải giữ trạng thái đang chạy và cho phép người dùng thử lại. | Ràng buộc | Ghi nhận | UC-41 | Nháp |
| BR-216 | Không chạy trùng lập luận phân tích bước 3 | Khi đang có job lập luận phân tích bước 3 chạy, hệ thống không được tạo thêm job lập luận phân tích trùng cho cùng vụ việc và tình huống tai nạn. | Ràng buộc | Chặn | UC-42 | Nháp |
| BR-217 | lập luận phân tích bước 3 theo bằng chứng chọn | lập luận phân tích bước 3 chỉ được dùng các bằng chứng đang ở trạng thái được chọn. | Ràng buộc | Chặn | UC-42 | Nháp |
| BR-218 | lập luận phân tích bước 3 theo tình huống tai nạn hiện tại | lập luận phân tích bước 3 phải phân tích theo tình huống tai nạn đang áp dụng và các rule KNIA tương ứng. | Ràng buộc | Ghi nhận | UC-42 | Nháp |
| BR-219 | Phiên lập luận phân tích bước 3 có metadata | Phiên lập luận phân tích bước 3 phải lưu thời điểm, trạng thái, bằng chứng đầu vào, rule nguồn và kết quả mới. | Ràng buộc | Ghi nhận | UC-42 | Nháp |
| BR-220 | Yếu tố mới Chờ xử lý sau lập luận phân tích | Yếu tố mới do lập luận phân tích bước 3 tạo phải bắt đầu ở `Chờ xử lý` và không ảnh hưởng tỷ lệ cho đến khi được `Đồng thuận`. | Ràng buộc | Chặn | UC-42, UC-14 | Nháp |
| BR-221 | Chỉ sửa hồ sơ chưa kết thúc | Thông tin vụ việc chỉ được sửa khi vụ việc chưa ở trạng thái kết thúc hoặc khóa. | Ràng buộc | Chặn | UC-46 | Nháp |
| BR-222 | Sửa thông tin không chạy lại AI | Thay đổi thời gian tai nạn, địa điểm tai nạn hoặc mã hợp đồng không được tự động yêu cầu chạy lại AI; mã vụ việc do hệ thống tự sinh không được sửa. | Ràng buộc | Ghi nhận | UC-46 | Nháp; khi có tính năng export phải rà ảnh hưởng dữ liệu xuất |
| BR-223 | Sửa video hoặc tóm tắt diễn biến cần chạy lại | Thay đổi video hoặc tóm tắt diễn biến phải đánh dấu kết quả AI cần phân tích lại; người dùng phải chủ động xác nhận chạy lại, hệ thống không tự chạy. | Ràng buộc | Chặn | UC-03, UC-46 | Nháp |
| BR-224 | lập luận phân tích theo từng bước | Mỗi bước lập luận phân tích chỉ được dùng đầu vào và kết quả đã cố định của bước trước; chạy lập luận phân tích bước hiện tại không được tự chạy lại các bước trước. | Ràng buộc | Chặn | UC-41, UC-42 | Nháp |
| BR-225 | Chạy lại giữ kết quả bước trước | Khi chạy lại một bước lập luận phân tích, hệ thống phải tạo phiên mới cho bước đó, giữ nguyên kết quả các bước trước và dùng chúng làm đầu vào cho phiên mới. | Ràng buộc | Ghi nhận | UC-06, UC-41, UC-42 | Nháp |

## Business Rules cho thao tác qua AI Chat

| ID | Tên ngắn | Phát biểu | Loại | Mức thực thi | Dùng ở | Trạng thái |
|---|---|---|---|---|---|---|
| BR-227 | Phân loại yêu cầu Chat | Yêu cầu AI Chat phải được phân loại thành câu hỏi/giải thích, thao tác dữ liệu hoặc yêu cầu chạy lại AI trước khi xử lý. | Ràng buộc | Chặn | UC-23, UC-29, UC-50–UC-55 | Nháp |
| BR-228 | Xác nhận thao tác Chat | Thao tác làm thay đổi dữ liệu nghiệp vụ chỉ được áp dụng sau khi người dùng xác nhận trên bản nháp mới nhất. | Ràng buộc | Chặn | UC-29, UC-50–UC-55 | Nháp |
| BR-229 | AI không tự quyết định | AI chỉ được trích xuất, đề xuất, xếp hạng hoặc giải thích; AI không được tự chọn chart, đồng thuận yếu tố, loại trừ dữ liệu hoặc chốt tỷ lệ thay người dùng. | Ràng buộc | Chặn | UC-05, UC-07, UC-14, UC-23, UC-39, UC-41, UC-42, UC-50–UC-55 | Nháp |
| BR-230 | Lỗi Chat giữ dữ liệu cũ | Khi AI Chat lỗi, timeout hoặc lưu thất bại, dữ liệu đã lưu trước đó phải giữ nguyên và bản nháp không được chuyển thành đã áp dụng. | Ràng buộc | Chặn | UC-23, UC-29, UC-50–UC-55 | Nháp |
| BR-231 | Đồng bộ sau xác nhận Chat | Sau khi thao tác Chat lưu thành công, dữ liệu đang hiển thị ngoài Chat phải phản ánh cùng dữ liệu, phiên và trạng thái vừa được xác nhận. | Ràng buộc | Ghi nhận | UC-29, UC-50–UC-55 | Nháp |
| BR-232 | Bản nháp thao tác Chat | Mỗi yêu cầu thao tác Chat phải tạo một bản nháp tách biệt với dữ liệu đã lưu và có trạng thái chưa xác nhận. | Định nghĩa | Ghi nhận | UC-29, UC-50–UC-55 | Nháp |
| BR-233 | Card mới thay card cũ | Khi người dùng yêu cầu sửa bản nháp, AI phải tạo phiên bản card mới; card cũ phải chuyển sang trạng thái đã thay thế và không được xác nhận lại. | Ràng buộc | Chặn | UC-50–UC-55 | Nháp |
| BR-234 | Văn bản không tự xác nhận | Câu trả lời bằng văn bản của người dùng không được coi là xác nhận áp dụng; người dùng phải thực hiện hành động xác nhận rõ ràng trên card mới nhất. | Ràng buộc | Chặn | UC-29, UC-50–UC-55 | Nháp |
| BR-235 | Hỏi lại khi thiếu dữ liệu | AI phải hỏi lại khi thiếu dữ liệu bắt buộc, yêu cầu còn mơ hồ hoặc có nhiều đối tượng cùng khớp trước khi tạo bản nháp có thể áp dụng. | Ràng buộc | Chặn | UC-23, UC-29, UC-50–UC-55 | Nháp |
| BR-236 | Gợi ý trả lời hợp lệ | Câu hỏi của AI phải kèm lựa chọn phù hợp với dữ liệu và trạng thái hiện tại, lựa chọn nhập câu trả lời khác và lựa chọn để xử lý sau khi nghiệp vụ cho phép. | Ràng buộc | Ghi nhận | UC-23, UC-29, UC-50–UC-55 | Nháp |
| BR-237 | Hai loại chip gợi ý | Chip câu hỏi chỉ được gửi yêu cầu hỏi/giải thích; chip thao tác chỉ được khởi tạo bản nháp và không được tự áp dụng thay đổi. | Ràng buộc | Chặn | UC-23, UC-50–UC-55 | Nháp |
| BR-238 | Chip theo ngữ cảnh | Gợi ý nhanh phải phù hợp với màn hình, bước xử lý, trạng thái vụ việc và dữ liệu còn thiếu; thao tác không hợp lệ ở trạng thái hiện tại không được gợi ý. | Ràng buộc | Chặn | UC-23, UC-50–UC-55 | Nháp |
| BR-239 | Kết quả Chat và màn chính | Kết quả AI trong Chat và màn hình nghiệp vụ phải dùng cùng phiên dữ liệu; hai nơi được dùng format hiển thị khác nhau và Chat phải cho phép mở kết quả chi tiết ngoài Chat. | Ràng buộc | Ghi nhận | UC-05, UC-21, UC-23, UC-39, UC-41, UC-42 | Nháp |
| BR-240 | Tạo vụ việc trực tiếp qua Chat | Vụ việc chỉ được tạo trực tiếp sau khi người dùng xác nhận tạo trên bản nháp Chat và toàn bộ dữ liệu bắt buộc của UC-02 đã hợp lệ. | Ràng buộc | Chặn | UC-02, UC-50 | Nháp |
| BR-241 | Tóm tắt theo từng video | Khi tạo vụ việc qua Chat, mỗi video sẵn sàng phải có tóm tắt riêng và tóm tắt vụ việc phải được tổng hợp từ các tóm tắt video đó. | Tính toán | Ghi nhận | UC-02, UC-50 | Nháp |
| BR-242 | AI lỗi không chặn summary | Việc AI không tạo được tóm tắt không được chặn tạo vụ việc nếu dữ liệu bắt buộc và ít nhất một video hợp lệ đã đủ; người dùng được nhập tóm tắt thủ công. | Ràng buộc | Cảnh báo | UC-02, UC-50 | Nháp |
| BR-243 | Cảnh báo vụ việc nghi trùng | Vụ việc có cùng mã hợp đồng và thời điểm tai nạn trong phạm vi nghi trùng phải được cảnh báo; người dùng được tiếp tục tạo sau khi xác nhận cảnh báo. | Ràng buộc | Cảnh báo | UC-02, UC-50 | Nháp; phạm vi thời gian nghi trùng chưa chốt |
| BR-244 | Sửa trường theo card | Mỗi trường được sửa qua Chat phải thể hiện giá trị trước và sau; chỉ các trường còn lại trong bản nháp mới được cập nhật khi người dùng xác nhận. | Ràng buộc | Chặn | UC-46, UC-51 | Nháp |
| BR-245 | Đổi hợp đồng cập nhật phụ thuộc | Khi mã hợp đồng thay đổi, biển số và tên khách hàng phải được tra cứu lại và xác nhận cùng thay đổi mã hợp đồng; hai trường tự điền không được sửa độc lập. | Ràng buộc | Chặn | UC-46, UC-51 | Nháp |
| BR-246 | Sửa summary chạy lại riêng | Khi summary diễn biến thay đổi qua Chat, kết quả AI liên quan phải được đánh dấu cần phân tích lại; việc chạy lại chỉ xảy ra sau một xác nhận riêng. | Ràng buộc | Chặn | UC-46, UC-51 | Nháp |
| BR-247 | Chọn chart lần đầu | Khi vụ việc chưa có chart áp dụng, bản nháp chọn chart chỉ được thể hiện chart sắp áp dụng và không được tạo so sánh chart trước/sau. | Ràng buộc | Ghi nhận | UC-07, UC-52 | Nháp |
| BR-248 | Đổi chart nêu tác động | Khi đổi chart đang áp dụng, bản nháp phải nêu chart và tỷ lệ cơ sở trước/sau, việc giữ lịch sử cũ và phạm vi evidence/yếu tố cần tạo hoặc rà lại. | Ràng buộc | Cảnh báo | UC-07, UC-40, UC-52 | Nháp |
| BR-249 | Chart phải có trong KNIA | Chart do người dùng yêu cầu chỉ được áp dụng khi tồn tại trong KNIA; AI không được tự tạo chart mới khi không tìm thấy. | Ràng buộc | Chặn | UC-07, UC-40, UC-52 | Nháp |
| BR-250 | Nhiều evidence khớp | Khi yêu cầu khớp nhiều evidence, người dùng phải chọn đúng một evidence trước khi tạo bản nháp sửa hoặc loại trừ. | Ràng buộc | Chặn | UC-53 | Nháp |
| BR-251 | Trường bắt buộc evidence | Evidence chỉ được xác nhận khi có nguồn camera, lập luận, `range` và `moment`; keyframe phải được tạo từ `moment`. | Ràng buộc | Chặn | UC-09, UC-37, UC-53 | Nháp |
| BR-252 | Độ tin cậy evidence | Độ tin cậy của evidence là giá trị AI tính chỉ để tham khảo và người dùng không được sửa; giá trị không tính được phải là `Không xác định` và không chặn lưu evidence. | Định nghĩa | Ghi nhận | UC-09, UC-37, UC-53 | Nháp |
| BR-253 | Evidence từ yêu cầu tự nhiên | AI chỉ được tự điền các trường evidence xác định được từ yêu cầu và dữ liệu vụ việc; trường không xác định phải để người dùng bổ sung và không được suy đoán. | Ràng buộc | Chặn | UC-37, UC-53 | Nháp |
| BR-254 | Đổi nguồn evidence | Khi nguồn camera của evidence thay đổi, `range`, `moment`, keyframe và độ tin cậy phải được đánh giá lại theo nguồn mới trước khi xác nhận. | Ràng buộc | Chặn | UC-53 | Nháp |
| BR-255 | Loại trừ evidence giữ lịch sử | Loại trừ evidence qua Chat chỉ được đổi trạng thái sử dụng; nội dung, file và lịch sử phải được giữ và evidence loại trừ không được dùng vào tỷ lệ hiện hành. | Ràng buộc | Ghi nhận | UC-09, UC-37, UC-53 | Nháp |
| BR-256 | Nhiều yếu tố khớp | Khi yêu cầu Chat khớp nhiều yếu tố KNIA, người dùng phải chọn yếu tố đích; AI không được tự chọn thay người dùng. | Ràng buộc | Chặn | UC-38, UC-54 | Nháp |
| BR-257 | Điểm yếu tố từ KNIA | Yếu tố tạo hoặc sửa qua Chat phải dùng tên và mức `%p` có trong KNIA; AI không được tạo tên yếu tố hoặc mức `%p` mới. | Ràng buộc | Chặn | UC-38, UC-42, UC-54 | Nháp |
| BR-258 | Hai cách thêm yếu tố | Yếu tố mới qua Chat phải cho phép xác nhận lưu ở `Pending` hoặc xác nhận lưu ở `Agreed`; AI không được tự chọn trạng thái `Agreed`. | Ràng buộc | Chặn | UC-38, UC-54 | Nháp |
| BR-259 | Đồng thuận tất cả yếu tố | Người dùng được đồng thuận tất cả yếu tố `Pending` bằng một hành động xác nhận hàng loạt; mỗi yếu tố vẫn phải thỏa điều kiện áp dụng và có căn cứ. | Ràng buộc | Chặn | UC-42, UC-54 | Nháp |
| BR-260 | Sửa yếu tố tạo phiên bản | Thay đổi lập luận hoặc evidence phải tạo phiên bản mới của cùng yếu tố; đổi yếu tố KNIA hoặc mức `%p` phải tạo quan hệ thay thế và giữ phiên bản cũ. | Ràng buộc | Ghi nhận | UC-38, UC-54 | Nháp |
| BR-261 | Khôi phục yếu tố loại trừ | Yếu tố `Excluded` chỉ được khôi phục về `Pending` hoặc `Agreed` sau khi người dùng xác nhận lựa chọn; lịch sử loại trừ phải được giữ. | Ràng buộc | Chặn | UC-38, UC-54 | Nháp |
| BR-262 | Tác động của yếu tố | Bản nháp yếu tố phải thể hiện mức `%p` quy về khách hàng, evidence/căn cứ, trạng thái trước/sau và tác động tỷ lệ trước/sau trước khi xác nhận. | Ràng buộc | Ghi nhận | UC-14, UC-38, UC-42, UC-54 | Nháp |
| BR-263 | Tỷ lệ đối phương tự cân bằng | Khi người dùng nhập tỷ lệ cuối phía khách hàng qua Chat, tỷ lệ phía đối phương phải được tính để tổng hai bên bằng 100%. | Tính toán | Chặn | UC-14, UC-55 | Nháp |
| BR-264 | Kết quả và tỷ lệ áp dụng | Card tỷ lệ phải phân biệt `Kết quả tính từ yếu tố` và `Tỷ lệ cuối sẽ áp dụng`; bản nháp đầu tiên phải dùng kết quả tính làm tỷ lệ sẽ áp dụng. | Định nghĩa | Ghi nhận | UC-14, UC-55 | Nháp |
| BR-265 | Lý do tỷ lệ chênh lệch | Khi `Tỷ lệ cuối sẽ áp dụng` khác `Kết quả tính từ yếu tố`, người dùng phải cung cấp lý do trước khi xác nhận tỷ lệ cuối. | Ràng buộc | Chặn | UC-14, UC-55 | Nháp |
| BR-266 | Chốt tỷ lệ qua card Chat | Người dùng có thẩm quyền phải xác nhận tỷ lệ cuối trên card Chat; sau xác nhận tỷ lệ được áp dụng ngay và không cần popup thứ hai. | Ràng buộc | Chặn | UC-14, UC-55 | Nháp |
| BR-267 | Snapshot tỷ lệ Chat | Khi tỷ lệ cuối được xác nhận qua Chat, snapshot phải giữ chart, tỷ lệ cơ sở, các yếu tố, kết quả tính, tỷ lệ cuối, lý do chênh lệch, người xác nhận và thời điểm. | Ràng buộc | Ghi nhận | UC-14, UC-55 | Nháp |
| BR-268 | Video Chat ở vùng tạm | Video tải qua Chat phải nằm ở vùng tạm và chưa được gắn vào nguồn vụ việc cho đến khi người dùng xác nhận thêm video. | Ràng buộc | Chặn | UC-29 | Nháp |
| BR-269 | Phân tích video tạm | AI được kiểm tra và tạo tóm tắt video ở vùng tạm trước xác nhận; kết quả tạm không được làm thay đổi phân tích hiện hành. | Ràng buộc | Ghi nhận | UC-29 | Nháp |
| BR-270 | Thay video qua Chat | Khi nguồn camera đã có video, bản nháp phải phân biệt video hiện tại và video mới; video mới chỉ được gắn sau xác nhận và video cũ cùng lịch sử phải được giữ. | Ràng buộc | Chặn | UC-03, UC-29 | Nháp |
| BR-271 | Chạy lại video là bước riêng | Thêm hoặc thay video qua Chat không được tự chạy lại AI; chạy lại là hành động xác nhận riêng và chỉ dùng video đã gắn vào vụ việc. | Ràng buộc | Chặn | UC-03, UC-29, UC-41 | Nháp |
| BR-272 | Chạy lại tạo phiên mới | Chạy lại một bước AI phải tạo phiên mới cho đúng bước đó, giữ kết quả các bước trước và không ghi đè phiên hiện hành nếu phiên mới lỗi. | Ràng buộc | Ghi nhận | UC-06, UC-41, UC-42 | Nháp |
| BR-273 | Ứng viên chart theo phiên | So sánh chart ứng viên chỉ được dùng toàn bộ ứng viên thuộc cùng phiên phân tích hiện tại và không được trộn ứng viên từ các phiên khác. | Ràng buộc | Chặn | UC-39 | Nháp |
| BR-274 | So sánh phiên chỉ đọc | So sánh kết quả giữa các phiên AI chỉ được dùng để xem và giải thích khác biệt; kết quả so sánh không được tự áp dụng một phiên vào vụ việc. | Ràng buộc | Chặn | UC-21 | Nháp |
| BR-275 | Chat hỏi đáp chỉ đọc | Câu hỏi hoặc yêu cầu giải thích trong Chat không được tạo bản nháp hay thay đổi dữ liệu khi người dùng không yêu cầu thao tác. | Ràng buộc | Chặn | UC-23 | Nháp |
| BR-276 | Căn cứ câu trả lời Chat | Câu trả lời AI phải phân biệt nội dung trả lời, căn cứ và dữ liệu còn thiếu; AI chỉ được kết luận trong phạm vi căn cứ đã truy xuất. | Ràng buộc | Ghi nhận | UC-23 | Nháp |
| BR-277 | Lịch sử Chat theo thời điểm | Tin nhắn, context và card đã áp dụng, hủy hoặc thay thế phải giữ nội dung tại thời điểm phát sinh; yêu cầu mới phải dùng dữ liệu vụ việc hiện tại. | Ràng buộc | Ghi nhận | UC-48 | Nháp |
| BR-278 | Reasoning ngoài Chat | Reasoning chi tiết phải được xem ở khu vực reasoning ngoài Chat; Chat chỉ được dẫn tới phiên tương ứng và không được sửa reasoning. | Ràng buộc | Ghi nhận | UC-23, UC-47 | Nháp |
| BR-279 | Nội dung kết quả phân tích AI | Kết quả phân tích video phải phân biệt tóm tắt từng nguồn, tóm tắt chung, tình tiết nhận diện, mốc va chạm, chart ứng viên, mức phù hợp, căn cứ và dữ liệu chưa xác định. | Định nghĩa | Ghi nhận | UC-05 | Nháp |
| BR-280 | Phiên chart mới chỉ thay khi thành công | Danh sách chart ứng viên của phiên chạy lại chỉ được trở thành danh sách hiện hành khi phiên mới thành công; phiên lỗi không được thay thế danh sách hiện hành cũ. | Ràng buộc | Chặn | UC-06 | Nháp |
| BR-281 | Evidence chạy lại là ứng viên | Evidence do phiên chạy lại bước 2 tạo phải ở phạm vi ứng viên; evidence hiện hành chỉ thay đổi sau khi người dùng chọn, loại trừ hoặc xác nhận kết quả mới. | Ràng buộc | Chặn | UC-41 | Nháp |
| BR-282 | Yếu tố chạy lại là Pending | Yếu tố do phiên chạy lại bước 3 tạo phải bắt đầu ở `Pending`; trạng thái của yếu tố hiện hành không được AI tự thay đổi. | Ràng buộc | Chặn | UC-42 | Nháp |
| BR-283 | Gợi ý nhanh được làm mới | Gợi ý nhanh phải được tính lại khi người dùng đổi màn hình, đổi bước xử lý hoặc xác nhận một thay đổi nghiệp vụ. | Ràng buộc | Ghi nhận | UC-56 | Nháp |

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
- UC-14 cần xác nhận tỷ lệ trước `Export`; luồng thao tác thủ công dùng popup, còn AI Chat dùng card xác nhận và không mở popup thứ hai.
- UC-46 chỉ sửa khi vụ việc chưa kết thúc; mã hợp đồng không tự chạy lại AI; mã vụ việc tự sinh không sửa; sửa video/tóm tắt diễn biến cần người dùng chủ động chạy lại.
- UC-47 chỉ xem các bước lập luận phân tích, không yêu cầu liên kết truy ngược.
- UC-22 dùng email + mật khẩu; không bổ sung SSO.
- Các UC thao tác qua AI Chat dùng bản nháp có phiên bản, hỏi lại khi thiếu dữ liệu và chỉ áp dụng sau hành động xác nhận trên card mới nhất.
- Chip câu hỏi gửi câu hỏi ngay; chip thao tác chỉ khởi tạo bản nháp. Sau khi lưu thành công, dữ liệu ngoài Chat phải đồng bộ với dữ liệu đã xác nhận.
