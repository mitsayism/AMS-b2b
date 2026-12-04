# AMS B2B · Use Case Catalog (Cockburn Fully Dressed)

## Phạm vi tài liệu

Tài liệu mô tả các mục tiêu nghiệp vụ của hệ thống AMS B2B. Danh sách này loại bỏ các chức năng kỹ thuật nội bộ như bounding box và object tracking. Business Hub, Flow Editor, IA, CR và design comments là công cụ quản trị tài liệu, không phải Use Case của AMS B2B.

## Nguyên tắc phạm vi

- AI chỉ phân tích, đề xuất, xếp hạng, giải thích hoặc soạn nháp; nhân viên xác nhận, chọn, sửa, chốt hoặc gửi.
- Mỗi Use Case mô tả một mục tiêu người dùng; các thao tác nhỏ được giữ trong luồng của mục tiêu đó.
- UC-15, UC-26, UC-27, UC-30, UC-31, UC-32, UC-43, UC-44, UC-45 và UC-49 đã loại khỏi catalog hoạt động.
- UC-14 hấp thụ mục tiêu của UC-15: điều chỉnh, thương lượng và chốt tỷ lệ lỗi.
- Summary là field trong UC-02; keyframe/moment là phần của UC-37, không tạo Use Case riêng.
- UC-50–UC-56 là các Use Case thao tác và gợi ý nhanh qua AI Chat, được mô tả đầy đủ trong `docs/business-hub-import/02-use-cases-ai-chat.md`; UC-23 tiếp tục là hỏi đáp thuần, không thay đổi dữ liệu.

## Danh mục

### UC-01 · Xem và lọc danh sách vụ việc

**Module:** Quản lý vụ việc

- **Mục tiêu:** Nhân viên tìm đúng hồ sơ cần xử lý.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** Hệ thống quản lý vụ việc.
- **Stakeholders & lợi ích:** Nhân viên cần danh sách cập nhật; quản lý cần theo dõi tiến độ.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Nhân viên đã đăng nhập.
- **Trigger:** Nhân viên mở màn hình danh sách vụ việc.
- **Main flow:**
  1. Hệ thống tải danh sách vụ việc.
  2. Nhân viên nhập từ khóa hoặc chọn trạng thái.
  3. Hệ thống lọc và hiển thị kết quả.
  4. Nhân viên chọn một vụ việc.
  5. Hệ thống mở chi tiết vụ việc.
- **Alternative flow:** 2a. Nhân viên bấm làm mới → hệ thống tải dữ liệu mới nhất → quay lại bước 1.
- **Exception flow:** 3a. Không có kết quả → hiển thị trạng thái rỗng và cho xóa bộ lọc.
- **Postcondition:** Hồ sơ được chọn và mở đúng trạng thái.
- **Business rules:** Tìm theo mã hồ sơ, tên khách hàng, biển số hoặc tên vụ việc.
- **NFR:** Kết quả lọc phải phản hồi trong thời gian ngắn; không lộ hồ sơ ngoài quyền truy cập.
- **Open issues:** Chưa chốt phân quyền theo đơn vị.
- **Traceability:** SCR-CASE-LIST

---

### UC-02 · Tạo vụ việc và tải video

**Module:** Quản lý vụ việc

- **Mục tiêu:** Tạo hồ sơ mới có đủ dữ liệu tối thiểu để phân tích.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** Hệ thống lưu trữ tệp; AI phân tích.
- **Stakeholders & lợi ích:** Khách hàng cần hồ sơ chính xác; nhân viên cần video hợp lệ.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Nhân viên có thông tin vụ việc hoặc video.
- **Trigger:** Nhân viên bấm tạo vụ việc mới.
- **Main flow:**
  1. Hệ thống hiển thị biểu mẫu.
  2. Nhân viên nhập policy number và thông tin vụ việc.
  3. Nhân viên bấm Verify; hệ thống tra cứu và autofill customer và license plate nếu có kết quả.
  4. Nhân viên kiểm tra hoặc bổ sung summary field và chọn ít nhất một nguồn video.
  5. Hệ thống kiểm tra tệp.
  6. Nhân viên bấm tạo hồ sơ.
  7. Hệ thống lưu hồ sơ và chuyển sang chờ phân tích.
- **Alternative flow:** 3a. Nhân viên thêm nhiều nguồn → hệ thống lưu từng nguồn theo nhãn camera → tiếp tục bước 4.
- **Exception flow:** Policy number không tìm thấy hoặc Verify lỗi → báo lỗi, giữ dữ liệu đã nhập và cho user nhập lại hoặc tiếp tục theo dữ liệu được phép. File lỗi bị từ chối riêng; không tạo hồ sơ nếu không có video hợp lệ.
- **Postcondition:** Hồ sơ được tạo với dữ liệu tối thiểu, video hợp lệ và summary field có thể được AI điền hoặc user chỉnh sửa.
- **Business rules:** User nhập policy number và có thể bấm Verify để tra cứu; nếu tra cứu thành công, hệ thống autofill customer và license plate. Vẫn bắt buộc có mã hợp đồng, biển số, tên khách hàng và ít nhất một video hợp lệ.
- **NFR:** Tệp phải được lưu ổn định; lỗi tải hoặc lỗi tra cứu không làm mất thông tin đã nhập.
- **Open issues:** Chưa chốt định dạng tệp ngoài prototype.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---

### UC-03 · Quản lý nguồn video

**Module:** Quản lý vụ việc

- **Mục tiêu:** Bổ sung, thay hoặc xóa video của vụ việc.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** Kho lưu trữ tệp; AI phân tích.
- **Stakeholders & lợi ích:** Nhân viên cần nguồn đúng; AI cần dữ liệu mới nhất.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Hồ sơ đã tồn tại.
- **Trigger:** Nhân viên mở khu vực nguồn video.
- **Main flow:**
  1. Hệ thống hiển thị các nguồn hiện có.
  2. Nhân viên chọn thêm, thay hoặc xóa nguồn.
  3. Hệ thống kiểm tra video mới nếu có.
  4. Hệ thống lưu thay đổi.
  5. Hệ thống đánh dấu kết quả liên quan cần phân tích lại nếu cần.
- **Alternative flow:** 2a. Nhân viên chỉ đổi tên/nhãn nguồn → hệ thống cập nhật metadata, không chạy lại AI.
- **Exception flow:** Video không hợp lệ bị từ chối; khi thêm/thay/xóa làm thay đổi nguồn dữ liệu, hệ thống đánh dấu cần phân tích lại và chỉ chạy sau khi user xác nhận.
- **Postcondition:** Danh sách nguồn được cập nhật; lịch sử phân tích cũ được giữ.
- **Business rules:** Có thể thêm, thay hoặc xóa video khi hồ sơ chưa khóa; không được xóa video cuối cùng.
- **NFR:** Thay đổi nguồn phải ghi nhật ký.
- **Open issues:** Chưa chốt có cho phép thay video sau khi đóng hồ sơ hay không.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---

### UC-04 · Xem và đối chiếu video

**Module:** Đối chiếu bằng chứng

- **Mục tiêu:** Nhân viên kiểm tra diễn biến giữa một hoặc nhiều nguồn.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** Trình phát video.
- **Stakeholders & lợi ích:** Nhân viên cần đối chiếu thời điểm; khách hàng cần kết luận có căn cứ.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Hồ sơ có ít nhất một video.
- **Trigger:** Nhân viên mở chế độ xem video.
- **Main flow:**
  1. Hệ thống hiển thị chế độ một video hoặc lưới bốn video.
  2. Nhân viên phát, dừng, tua hoặc chọn nguồn.
  3. Hệ thống đồng bộ mốc thời gian giữa các nguồn.
  4. Nhân viên chọn keyframe hoặc mốc va chạm.
  5. Hệ thống đưa video tới đúng thời điểm và hiển thị overlay nếu có.
- **Alternative flow:** 1a. Chỉ có một nguồn → hệ thống giữ chế độ một video.
- **Exception flow:** Nguồn không có dữ liệu trong range vẫn giữ ô video và hiển thị `Không có dữ liệu`.
- **Postcondition:** Nhân viên xem được đoạn video cần đối chiếu.
- **Business rules:** Bốn video được căn theo mốc tai nạn và dùng một timeline chung; evidence dùng range chung. Bấm range tới mốc bắt đầu; bấm keyframe mở popup độc lập.
- **NFR:** Hỗ trợ chuyển 1 video/lưới 4 video; không ép các video có cùng thời lượng.
- **Open issues:** Chưa chốt sai số đồng bộ chấp nhận được.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---

### UC-05 · Chạy AI phân tích video

**Module:** Phân tích và chọn chart

- **Mục tiêu:** Tạo một phiên kết quả gồm mô tả sự kiện, mốc/keyframe và toàn bộ chart ứng viên từ video.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** Hệ thống AI; kho video.
- **Stakeholders & lợi ích:** Nhân viên cần đề xuất nhanh; Reviewer cần dữ liệu truy vết.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Một phiên phân tích mới được lưu, hiển thị trong Chat ở dạng tóm tắt và ngoài Chat theo format chi tiết của màn hình.
- **Precondition:** Có video hợp lệ.
- **Trigger:** Nhân viên bắt đầu phân tích.
- **Main flow:**
  1. Hệ thống đọc tất cả video sẵn sàng của vụ việc.
  2. AI tạo tóm tắt từng nguồn, tóm tắt chung, tình tiết nhận diện, mốc va chạm, range/moment và keyframe.
  3. AI đối chiếu tình tiết với KNIA và tạo danh sách toàn bộ chart ứng viên cùng mức phù hợp và căn cứ.
  4. Hệ thống lưu phiên, model, đầu vào, dữ liệu chưa xác định và kết quả.
  5. Chat hiển thị bản tóm tắt và liên kết `Xem kết quả chi tiết`; màn hình ngoài Chat hiển thị format chi tiết của phiên đó.
  6. Nhân viên chuyển sang chọn/so sánh chart hoặc bổ sung dữ liệu còn thiếu.
- **Alternative flow:**
  - 2a. AI thiếu dữ liệu → Chat hỏi dữ liệu cụ thể, kèm lựa chọn hợp lệ, nhập câu trả lời khác và `Để xử lý sau`; phần đã xác định vẫn được lưu.
  - 6a. Nhân viên bổ sung dữ liệu → chuyển UC-06 để tạo phiên mới; không sửa âm thầm phiên hiện tại.
- **Exception flow:**
  - 1a. Không còn video sẵn sàng → không chạy và yêu cầu bổ sung video.
  - 2b. AI lỗi, timeout hoặc output không hợp lệ → giữ phiên hiện hành cũ, báo trạng thái và cho thử lại.
- **Postcondition:** Có phiên phân tích hiện hành mới hoặc phiên cũ vẫn giữ nguyên khi chạy lỗi.
- **Business rules:** BR-11; BR-25; BR-34; BR-75; BR-76; BR-77; BR-78; BR-79; BR-80; BR-229; BR-239; BR-279.
- **NFR:** Lưu phiên, model, thời điểm, đầu vào, trạng thái, căn cứ và dữ liệu chưa xác định.
- **Open issues:** Chưa đặt ngưỡng lọc chart ứng viên; hiện hiển thị toàn bộ ứng viên AI trả về.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---

### UC-06 · Phân tích lại hoặc gỡ lỗi AI

**Module:** Phân tích và chọn chart

- **Mục tiêu:** Khắc phục kết quả thiếu, sai hoặc bị dừng.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** AI Agent; kho video.
- **Stakeholders & lợi ích:** Nhân viên cần kết quả có thể dùng; Reviewer cần lịch sử lỗi.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Có phiên phân tích lỗi, thiếu hoặc nhân viên yêu cầu chạy lại.
- **Trigger:** Nhân viên chọn phân tích lại hoặc hỏi AI.
- **Main flow:**
  1. Hệ thống hiển thị bước cần chạy lại, lý do dừng hoặc dữ liệu chưa chắc chắn.
  2. Nhân viên nhập context, range/moment, chọn gợi ý trả lời hoặc chạy lại bằng dữ liệu hiện có.
  3. Hệ thống kiểm tra dữ kiện bổ sung và yêu cầu nhân viên xác nhận chạy lại đúng bước.
  4. AI tạo phiên mới chỉ cho bước đã chọn, dùng kết quả đã cố định của bước trước làm đầu vào.
  5. Khi phiên thành công, hệ thống lưu phiên mới và chuyển danh sách chart ứng viên mới thành hiện hành; phiên cũ vẫn có trong lịch sử.
  6. Chat và màn hình chính cùng hiển thị phiên hiện hành mới.
- **Alternative flow:**
  - 2a. Nhân viên không bổ sung dữ kiện → xác nhận chạy lại bằng dữ liệu hiện có → tiếp tục bước 4.
  - 5a. Kết quả chưa phù hợp → người dùng tiếp tục đánh giá hoặc chọn chart KNIA thủ công.
- **Exception flow:**
  - 4a. Đã có job cùng bước đang chạy → không tạo job trùng.
  - 4b. AI lỗi/timeout → giữ phiên và danh sách chart hiện hành cũ, cho thử lại.
- **Postcondition:** Một phiên bước hiện tại mới trở thành hiện hành sau khi thành công; hoặc dữ liệu hiện hành giữ nguyên.
- **Business rules:** BR-34; BR-77; BR-78; BR-81; BR-82; BR-224; BR-225; BR-272; BR-280.
- **NFR:** Hiển thị tiến trình và cho phép hủy tác vụ đang chạy.
- **Open issues:** Không có giới hạn số lần chạy lại; timeout kỹ thuật của job chưa chốt.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---

### UC-07 · Xem và chọn chart KNIA

**Module:** Phân tích và chọn chart

- **Mục tiêu:** Chọn chart phù hợp nhất để làm căn cứ xử lý.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** AI; thư viện chart KNIA.
- **Stakeholders & lợi ích:** Nhân viên cần quyết định có căn cứ; Reviewer cần chart được chọn đúng.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Có chart ứng viên hoặc thư viện chart.
- **Trigger:** Nhân viên mở danh sách chart.
- **Main flow:**
  1. Hệ thống hiển thị các chart ứng viên.
  2. Nhân viên xem mức phù hợp, tỷ lệ cơ sở và lý do.
  3. Nhân viên mở chi tiết chart.
  4. Nhân viên chọn chart.
  5. Hệ thống chuyển sang khu vực chứng cứ của chart.
- **Alternative flow:** 1a. Nhân viên tìm chart thủ công → lọc theo mã/tình huống → chọn chart.
- **Exception flow:** Không có chart AI phù hợp thì chuyển sang tìm/chọn chart thủ công.
- **Postcondition:** Một chart được chọn để tiếp tục xử lý.
- **Business rules:** User bắt buộc chọn chart trước khi sang evidence; có thể dùng AI đề xuất hoặc tự tìm/chọn chart. Đổi chart làm các bước sau chạy lại.
- **NFR:** Hiển thị rõ nguồn chart và phiên bản.
- **Open issues:** Chưa chốt quyền sửa chart gốc KNIA.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

- **AI Chat entry point:** Luồng Chat được mô tả riêng tại UC-52 trong [gói import UC AI Chat](docs/business-hub-import/02-use-cases-ai-chat.md); UC này giữ các điều kiện nghiệp vụ đích.

---

### UC-08 · Xem dữ liệu gốc chart

**Module:** Phân tích và chọn chart

- **Mục tiêu:** Hiểu đầy đủ căn cứ của chart trước khi chọn.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** Thư viện KNIA.
- **Stakeholders & lợi ích:** Nhân viên cần thông tin chính xác; Reviewer cần bảo toàn bản gốc.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Có chart được mở.
- **Trigger:** Nhân viên bấm xem chi tiết chart.
- **Main flow:**
  1. Hệ thống hiển thị mã và tên tình huống.
  2. Hệ thống hiển thị điều kiện áp dụng và vai trò hai xe.
  3. Hệ thống hiển thị tỷ lệ lỗi cơ sở.
  4. Hệ thống hiển thị yếu tố tăng/giảm và mô phỏng liên quan.
  5. Nhân viên quay lại danh sách hoặc chọn chart.
- **Alternative flow:** 4a. Có tài liệu tham khảo → nhân viên mở án lệ/quyết định liên quan.
- **Exception flow:** Không tải được dữ liệu chart thì báo lỗi và giữ chart đã chọn; user vẫn có thể tiếp tục theo hướng chọn thủ công.
- **Postcondition:** Nhân viên có đủ dữ liệu để quyết định chọn chart.
- **Business rules:** Chỉ xem, không sửa. Hiển thị mã/tên, mô tả tình huống, điều kiện áp dụng, tỷ lệ lỗi cơ sở, video mô phỏng có thể tua và map đối tượng chart với phương tiện thực tế.
- **NFR:** Phân biệt rõ dữ liệu gốc và dữ liệu đề xuất.
- **Open issues:** Chưa chốt phiên bản KNIA hiển thị mặc định.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---

### UC-09 · Xem và loại trừ bằng chứng theo chart

**Module:** Đối chiếu bằng chứng

- **Mục tiêu:** Kiểm tra bằng chứng và loại các mục không phù hợp.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** AI; trình phát video.
- **Stakeholders & lợi ích:** Nhân viên cần bộ chứng cứ gọn; quản lý cần căn cứ truy vết.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Đã chọn chart xem thử.
- **Trigger:** Nhân viên mở bảng bằng chứng.
- **Main flow:**
  1. Hệ thống hiển thị các card bằng chứng theo chart.
  2. Nhân viên xem tình tiết, thời gian, độ tin tưởng và nhận định.
  3. Nhân viên mở rộng card để xem keyframe và căn cứ.
  4. Nhân viên bấm mốc để đối chiếu video.
  5. Nhân viên loại trừ hoặc khôi phục bằng chứng.
- **Alternative flow:** 2a. Nhân viên hover highlight trong mô tả → hệ thống đưa video tới mốc tương ứng.
- **Exception flow:** Evidence chưa đủ hoặc bị bỏ chọn hết vẫn cho chuyển bước nhưng hiển thị cảnh báo.
- **Postcondition:** Bộ bằng chứng có trạng thái sử dụng/loại trừ rõ ràng.
- **Business rules:** Evidence card hiển thị tình tiết, độ tin cậy, nhận định, căn cứ, range và keyframe. Bỏ chọn chỉ đưa evidence xuống dưới, không xóa dữ liệu gốc.
- **NFR:** Không cắt ảnh keyframe trong vùng mở rộng; danh sách có scroll riêng.
- **Open issues:** Chưa chốt có bắt buộc lý do khi loại trừ hay không.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

- **AI Chat entry point:** Luồng Chat được mô tả riêng tại UC-53 trong [gói import UC AI Chat](docs/business-hub-import/02-use-cases-ai-chat.md); UC này giữ các điều kiện nghiệp vụ đích.

---

### UC-10 · Xem quyết định tranh chấp tham khảo

**Module:** Đối chiếu bằng chứng

- **Mục tiêu:** Tham khảo các vụ đã được giải quyết tương tự.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** Kho quyết định đã giải quyết; AI tìm tương đồng.
- **Stakeholders & lợi ích:** Nhân viên cần cơ sở thương lượng; quản lý cần thống nhất cách xử lý.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Có chart và tình huống vụ việc.
- **Trigger:** Nhân viên mở khu quyết định tham khảo.
- **Main flow:**
  1. Hệ thống lọc các vụ đã giải quyết theo chart.
  2. AI xếp hạng mức tương đồng.
  3. Hệ thống hiển thị mã, năm, tình huống và kết quả.
  4. Nhân viên mở chi tiết vụ tham khảo.
  5. Nhân viên dùng thông tin làm căn cứ trao đổi.
- **Alternative flow:** 1a. Nhân viên lọc thủ công theo năm, chart hoặc tỷ lệ.
- **Exception flow:** Không có vụ tương tự → hiển thị trạng thái rỗng.
- **Postcondition:** Quyết định tham khảo được xem hoặc ghi nhận trạng thái chưa quyết định.
- **Business rules:** Chỉ tham khảo, không tự thay đổi chart hoặc tỷ lệ. Nếu chưa có quyết định cuối, hiển thị `Chưa quyết định · Cần xem thêm`.
- **NFR:** Hiển thị điểm tương đồng, nhãn Có lợi/Trung lập/Bất lợi, tóm tắt, trích dẫn quyết định và link/mã nguồn.
- **Open issues:** Chưa chốt tiêu chí tính tương đồng.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---

### UC-11 · Xem án lệ tham khảo

**Module:** Đối chiếu bằng chứng

- **Mục tiêu:** Xem án lệ liên quan đến chart đang chọn.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** Kho án lệ KNIA.
- **Stakeholders & lợi ích:** Nhân viên cần căn cứ pháp lý/nghiệp vụ; Reviewer cần liên kết chart–án lệ.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Có chart đang chọn.
- **Trigger:** Nhân viên mở mục án lệ.
- **Main flow:**
  1. Hệ thống tải án lệ liên kết với chart.
  2. Nhân viên lọc hoặc chọn một án lệ.
  3. Hệ thống hiển thị số hiệu, tòa, ngày và tình huống.
  4. Hệ thống hiển thị phán quyết và giá trị đối chiếu.
  5. Nhân viên quay lại chứng cứ hoặc thương lượng.
- **Alternative flow:** 2a. Nhân viên tìm theo từ khóa hoặc số hiệu.
- **Exception flow:** Không có án lệ phù hợp thì hiển thị trạng thái rỗng và vẫn cho tiếp tục.
- **Postcondition:** Án lệ được ghi nhận là tài liệu tham khảo.
- **Business rules:** Chỉ tham khảo, không tự thay đổi chart hoặc tỷ lệ. Án lệ có `cite` gồm tên tòa, ngày, số vụ/bản án và `text` là tóm tắt/đoạn trích.
- **NFR:** Hiển thị nguồn và ngày cập nhật.
- **Open issues:** Chưa chốt quyền tải bản gốc.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---

### UC-12 · Tạo báo cáo nội bộ

**Module:** Báo cáo và thông báo

- **Mục tiêu:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Primary actor:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Secondary actor:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Stakeholders & lợi ích:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Phạm vi:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Mức:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Precondition:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Trigger:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Đảm bảo tối thiểu:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Đảm bảo khi thành công:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Main flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Alternative flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Exception flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Postcondition:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Business rules:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **NFR:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Open issues:** Cần bổ sung và phê duyệt nghiệp vụ.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub
---

### UC-13 · Tạo phiên bản báo cáo mới

**Module:** Báo cáo và thông báo

- **Mục tiêu:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Primary actor:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Secondary actor:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Stakeholders & lợi ích:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Phạm vi:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Mức:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Precondition:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Trigger:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Đảm bảo tối thiểu:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Đảm bảo khi thành công:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Main flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Alternative flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Exception flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Postcondition:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Business rules:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **NFR:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Open issues:** Cần bổ sung và phê duyệt nghiệp vụ.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub
---

### UC-14 · Điều chỉnh và chốt tỷ lệ lỗi

**Module:** Điều chỉnh và thương lượng

- **Mục tiêu:** Đánh giá, thương lượng và chốt tỷ lệ lỗi cuối dựa trên các yếu tố đã được xử lý.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** Bảo hiểm đối phương hoặc người có thẩm quyền chốt; AI hỗ trợ lập luận.
- **Stakeholders & lợi ích:** Hai bên cần tỷ lệ có căn cứ; khách hàng cần kết quả rõ ràng; doanh nghiệp cần truy vết quyết định.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Đã chọn chart, có evidence và bộ yếu tố điều chỉnh.
- **Trigger:** Nhân viên mở màn hình điều chỉnh và thương lượng tỷ lệ lỗi.
- **Main flow:**
  1. Hệ thống hiển thị tỷ lệ cơ sở, các yếu tố và lane trạng thái.
  2. Nhân viên mở từng yếu tố để xem lập luận và căn cứ.
  3. Nhân viên kéo yếu tố sang `Đang thương lượng`, `Đồng thuận` hoặc `Không áp dụng`.
  4. Hệ thống tính lại tỷ lệ dự kiến từ các yếu tố `Đồng thuận`.
  5. Nhân viên trao đổi, cập nhật lập luận và điều chỉnh trạng thái nếu cần.
  6. Nhân viên kiểm tra tỷ lệ dự kiến và nhập tỷ lệ chốt nếu khác dự kiến.
  7. Hệ thống kiểm tra dữ liệu bắt buộc và yêu cầu xác nhận.
  8. Nhân viên xác nhận tỷ lệ lỗi cuối.
  9. Hệ thống lưu tỷ lệ chốt, trạng thái yếu tố, phiên bản và nhật ký.
- **Alternative flow:** 3a. Nhân viên chuyển yếu tố về `Không áp dụng` → yếu tố bị loại khỏi phép tính.
- **Alternative flow:** 6a. Tỷ lệ chốt trùng tỷ lệ dự kiến → nhân viên chỉ cần xác nhận.
- **Exception flow:** Nếu phép tính lỗi hoặc dữ liệu không đọc được: báo lỗi, giữ tỷ lệ trước đó, cho thử lại.
- **Exception flow:** 7a. Thiếu lý do khi thay đổi tỷ lệ → không cho chốt.
- **Postcondition:** Tỷ lệ lỗi cuối và trạng thái các yếu tố được lưu; hoặc tỷ lệ vẫn ở trạng thái dự kiến.
- **Business rules:** BR-13; BR-14; BR-15; BR-16; BR-17; BR-18; BR-19; BR-20; BR-21; BR-42; BR-116; BR-117; BR-118; BR-119; BR-121; BR-122; BR-123; BR-124; BR-175; BR-263; BR-264; BR-265; BR-266; BR-267. Luồng thủ công dùng popup; luồng AI Chat xác nhận tỷ lệ cuối trực tiếp trên card và không mở popup thứ hai.
- **NFR:** Lưu lịch sử kéo lane, người thao tác, thời điểm và tỷ lệ trước/sau.
- **Open issues:** Chưa chốt actor có quyền chốt thay điều tra viên và cơ chế xác nhận từ đối phương.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

- **AI Chat entry point:** Luồng Chat được mô tả riêng tại UC-55 / UC-54 trong [gói import UC AI Chat](docs/business-hub-import/02-use-cases-ai-chat.md); UC này giữ các điều kiện nghiệp vụ đích.

---

### UC-16 · Soạn và gửi thông báo khách hàng

**Module:** Báo cáo và thông báo

- **Mục tiêu:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Primary actor:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Secondary actor:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Stakeholders & lợi ích:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Phạm vi:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Mức:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Precondition:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Trigger:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Đảm bảo tối thiểu:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Đảm bảo khi thành công:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Main flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Alternative flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Exception flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Postcondition:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Business rules:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **NFR:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Open issues:** Cần bổ sung và phê duyệt nghiệp vụ.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub
---

### UC-17 · Đóng và mở lại vụ việc

**Module:** Quản lý vụ việc

- **Mục tiêu:** Quản lý vòng đời hồ sơ sau khi xử lý.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** Hệ thống lưu trữ và nhật ký.
- **Stakeholders & lợi ích:** Quản lý cần hồ sơ kết thúc rõ; nhân viên cần mở lại khi có thông tin mới.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Hồ sơ tồn tại.
- **Trigger:** Nhân viên chọn đóng hoặc mở lại.
- **Main flow:**
  1. Nhân viên bấm đóng hồ sơ.
  2. Hệ thống yêu cầu lý do và ghi chú.
  3. Nhân viên xác nhận.
  4. Hệ thống chuyển hồ sơ sang đã kết thúc và chỉ đọc.
  5. Khi cần, nhân viên chọn mở lại.
  6. Hệ thống khôi phục trạng thái xử lý và ghi nhật ký.
- **Alternative flow:** 1a. Nhân viên hủy đóng → hồ sơ giữ trạng thái hiện tại.
- **Exception flow:** Thiếu lý do khi mở lại thì không cho thực hiện.
- **Postcondition:** Hồ sơ ở trạng thái kết thúc hoặc được mở lại.
- **Business rules:** Có thể đóng dù còn bước chưa hoàn tất nhưng phải cảnh báo và yêu cầu user xác nhận. Mở lại bắt buộc nhập lý do và quay về trạng thái trước khi đóng.
- **NFR:** Trạng thái phải nhất quán giữa danh sách, lưu trữ và chi tiết.
- **Open issues:** Chưa chốt thời hạn cho phép mở lại.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---

### UC-18 · Xem nhật ký hoạt động

**Module:** Theo dõi và chất lượng

- **Mục tiêu:** Đối soát toàn bộ thao tác và sự kiện của hồ sơ.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** Hệ thống nhật ký.
- **Stakeholders & lợi ích:** Quản lý cần truy vết; nhân viên cần kiểm tra lịch sử xử lý.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Có hồ sơ hoặc phạm vi nhật ký được phép xem.
- **Trigger:** Nhân viên mở nhật ký hoạt động.
- **Main flow:**
  1. Hệ thống hiển thị dòng thời gian.
  2. Nhân viên lọc theo loại hoạt động hoặc thời gian.
  3. Hệ thống hiển thị actor, thời gian và nội dung.
  4. Nhân viên mở chi tiết một sự kiện.
  5. Hệ thống cho liên kết tới phiên phân tích/báo cáo liên quan.
- **Alternative flow:** 2a. Nhân viên đổi vụ việc → nhật ký chuyển sang vụ việc mới.
- **Exception flow:** Không có bản ghi phù hợp → hiển thị trạng thái rỗng.
- **Postcondition:** Lịch sử được xem mà không thay đổi dữ liệu gốc.
- **Business rules:** Nhật ký chỉ xem, không sửa/xóa.
- **NFR:** Có bộ lọc theo vụ việc, loại sự kiện, người thực hiện và khoảng thời gian; ghi các sự kiện job phân tích, video/evidence, dữ kiện, chart, AI Chat, yếu tố, báo cáo/thông báo, đóng/mở lại và đăng nhập.
- **Open issues:** Chưa chốt thời gian lưu nhật ký.
- **Traceability:** SCR-ACTIVITY-LOG

---

### UC-19 · Theo dõi chất lượng phân tích

**Module:** Theo dõi và chất lượng

- **Mục tiêu:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Primary actor:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Secondary actor:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Stakeholders & lợi ích:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Phạm vi:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Mức:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Precondition:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Trigger:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Đảm bảo tối thiểu:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Đảm bảo khi thành công:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Main flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Alternative flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Exception flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Postcondition:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Business rules:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **NFR:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Open issues:** Cần bổ sung và phê duyệt nghiệp vụ.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub
---

### UC-20 · Quản lý quy tắc AI

**Module:** Theo dõi và chất lượng

- **Mục tiêu:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Primary actor:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Secondary actor:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Stakeholders & lợi ích:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Phạm vi:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Mức:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Precondition:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Trigger:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Đảm bảo tối thiểu:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Đảm bảo khi thành công:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Main flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Alternative flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Exception flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Postcondition:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Business rules:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **NFR:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Open issues:** Cần bổ sung và phê duyệt nghiệp vụ.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub
---

### UC-21 · So sánh kết quả phân tích

**Module:** Theo dõi và chất lượng

- **Mục tiêu:** So sánh kết quả giữa các phiên AI của cùng một vụ việc để nhận biết khác biệt trước khi tiếp tục xử lý.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** Hệ thống lưu phiên AI; AI giải thích khác biệt.
- **Stakeholders & lợi ích:** Nhân viên cần kiểm tra tác động của chạy lại; reviewer cần truy vết phiên hiện hành.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal.
- **Precondition:** Vụ việc có ít nhất hai phiên phân tích hoặc phiên kết quả để đối chiếu.
- **Trigger:** Nhân viên mở chức năng so sánh kết quả phân tích.
- **Đảm bảo tối thiểu:** Không phiên nào bị đổi trạng thái hoặc áp dụng chỉ vì được đưa vào so sánh.
- **Đảm bảo khi thành công:** Bảng so sánh cho biết phiên hiện hành và các khác biệt giữa các phiên.
- **Main flow:**
  1. Hệ thống hiển thị các phiên phân tích của cùng vụ việc.
  2. Nhân viên chọn các phiên cần so sánh.
  3. Hệ thống so sánh đầu vào, model, tình tiết, chart ứng viên, evidence, yếu tố và tỷ lệ nếu có.
  4. AI giải thích khác biệt khi có căn cứ; dữ liệu không xác định được phải ghi rõ.
  5. Nhân viên mở kết quả chi tiết ngoài Chat nếu bắt đầu từ Chat.
- **Alternative flow:** 2a. Chỉ có một phiên → hiển thị trạng thái chưa đủ dữ liệu và không tạo kết luận thay thế.
- **Exception flow:** Phiên thiếu dữ liệu → giữ phần có thể so sánh và đánh dấu phần thiếu; không suy đoán.
- **Postcondition:** Kết quả so sánh được xem; phiên hiện hành không đổi.
- **Business rules:** BR-78; BR-239; BR-274; BR-276.
- **NFR:** Giữ thứ tự tiêu chí giữa các phiên và hiển thị rõ phiên hiện hành.
- **Open issues:** Chưa chốt số phiên tối đa trong một lần so sánh.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub
---

### UC-22 · Đăng nhập và quản lý tài khoản

**Module:** Tài khoản và truy cập

- **Mục tiêu:** Cho phép người dùng truy cập hệ thống và quản lý thông tin cá nhân.
- **Primary actor:** Người dùng AMS B2B.
- **Secondary actor:** Dịch vụ xác thực.
- **Stakeholders & lợi ích:** Người dùng cần truy cập an toàn; doanh nghiệp cần kiểm soát phiên đăng nhập.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Tài khoản đã được tạo và còn hiệu lực.
- **Trigger:** Người dùng mở AMS B2B hoặc chọn menu tài khoản.
- **Main flow:**
  1. Hệ thống hiển thị màn hình đăng nhập.
  2. Người dùng nhập thông tin xác thực.
  3. Hệ thống kiểm tra thông tin.
  4. Hệ thống mở danh sách vụ việc.
  5. Người dùng có thể xem thông tin tài khoản hoặc đổi mật khẩu.
  6. Người dùng chọn đăng xuất khi kết thúc.
- **Alternative flow:** 2a. Người dùng chọn đổi mật khẩu → hệ thống xác minh mật khẩu cũ → lưu mật khẩu mới.
- **Exception flow:** Sai thông tin hoặc hết phiên thì báo lỗi và yêu cầu đăng nhập lại.
- **Postcondition:** Phiên hợp lệ được tạo hoặc bị hủy; thay đổi tài khoản được lưu nếu có.
- **Business rules:** Tạm thời mọi user được dùng toàn bộ chức năng hiện có; chưa áp dụng phân quyền admin.
- **NFR:** Mật khẩu không hiển thị dạng rõ; phiên hết hạn phải yêu cầu đăng nhập lại.
- **Open issues:** Chưa chốt SSO và chính sách thời hạn mật khẩu.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---

### UC-23 · Hỏi đáp với AI Chat

**Module:** Phân tích và chọn chart

- **Mục tiêu:** Nhận câu trả lời, giải thích hoặc so sánh bằng lời về vụ việc hiện tại.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** AI Chat; dữ liệu vụ việc và phiên phân tích.
- **Stakeholders & lợi ích:** Nhân viên cần giải thích nhanh; Reviewer cần lịch sử câu hỏi và căn cứ trả lời.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại hoặc chưa xác nhận không thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Câu hỏi và câu trả lời được lưu cùng vụ việc, thời điểm và căn cứ nếu có.
- **Precondition:** Người dùng đã mở một vụ việc; có thể chưa có kết quả AI.
- **Trigger:** Người dùng gửi câu hỏi về vụ việc qua AI Chat.
- **Main flow:**
  1. Hệ thống mở AI Chat theo vụ việc hiện tại và ngữ cảnh được phép.
  2. Nhân viên nhập câu hỏi hoặc chọn chip câu hỏi/thao tác theo ngữ cảnh.
  3. Hệ thống phân loại yêu cầu; câu hỏi được gửi ngay, còn thao tác được chuyển sang UC tương ứng và tạo bản nháp.
  4. AI trả lời theo cấu trúc trả lời, căn cứ và dữ liệu còn thiếu; kết quả chi tiết được dẫn tới màn hình ngoài Chat.
  5. Nếu thiếu dữ liệu, AI hỏi cụ thể và kèm lựa chọn hợp lệ, nhập câu trả lời khác hoặc `Để xử lý sau`.
  6. Hệ thống lưu câu hỏi, câu trả lời và context tại thời điểm phát sinh; không thay đổi dữ liệu nếu chưa có xác nhận thao tác.
- **Alternative flow:**
  - 2a. Nhân viên hỏi về mốc video → AI liên kết câu trả lời với mốc/keyframe nếu có.
  - 3a. Câu hỏi thiếu dữ kiện → AI nêu dữ kiện cần bổ sung rồi kết thúc; không suy đoán.
  - 2b. Nội dung là yêu cầu tạo/sửa/loại trừ dữ liệu → chuyển sang UC thao tác qua AI Chat tương ứng trong tài liệu dự thảo UC-50–55; không xử lý như câu hỏi thuần.
- **Exception flow:**
  - 3b. AI timeout hoặc không khả dụng → giữ câu hỏi, báo lỗi và cho thử lại; không thay đổi dữ liệu.
- **Postcondition:** Câu hỏi/trả lời được lưu; dữ liệu nghiệp vụ không thay đổi.
- **Business rules:** BR-168; BR-169; BR-172; BR-173; BR-174; BR-176; BR-227; BR-228; BR-230; BR-234; BR-235; BR-236; BR-237; BR-238; BR-239; BR-275; BR-276; BR-278. Yêu cầu thao tác có bản nháp và xác nhận thuộc UC riêng.
- **NFR:** Phân biệt câu hỏi người dùng, câu trả lời AI và dữ liệu nguồn.
- **Open issues:** Chưa chốt quyền xem lịch sử chat giữa các vai trò.
- **Traceability:** IA `Hỏi đáp với AI theo vụ việc`; màn `SCR-CASE-DETAIL`. Flow hiện có đang gộp hai nhánh và cần rà sau khi duyệt UC-50–55.

---

### UC-24 · Xem và mở lại vụ việc trong kho lưu trữ

**Module:** Quản lý vụ việc

- **Mục tiêu:** Tìm hồ sơ đã kết thúc và mở lại khi cần xử lý tiếp.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** Hệ thống lưu trữ và nhật ký.
- **Stakeholders & lợi ích:** Nhân viên cần truy cập hồ sơ cũ; quản lý cần bảo toàn lịch sử kết thúc.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Có hồ sơ ở trạng thái `Đã kết thúc`.
- **Trigger:** Nhân viên mở khu lưu trữ.
- **Main flow:**
  1. Hệ thống hiển thị danh sách hồ sơ đã kết thúc.
  2. Nhân viên tìm hoặc lọc hồ sơ.
  3. Hệ thống mở hồ sơ ở chế độ chỉ đọc.
  4. Nhân viên chọn mở lại và nhập lý do.
  5. Hệ thống xác nhận và chuyển hồ sơ về trạng thái xử lý.
  6. Hệ thống ghi sự kiện mở lại vào nhật ký.
- **Alternative flow:** 3a. Nhân viên chỉ xem hồ sơ → quay lại danh sách mà không thay đổi trạng thái.
- **Exception flow:** Thiếu lý do hoặc không có quyền thì không cho mở lại.
- **Postcondition:** Hồ sơ vẫn đóng hoặc được mở lại với lý do và người thao tác.
- **Business rules:** Hồ sơ trong kho chỉ xem; mở lại bắt buộc nhập lý do và quay về trạng thái trước khi lưu trữ/đóng.
- **NFR:** Danh sách kho lưu trữ phải giữ bộ lọc và trạng thái khi quay lại.
- **Open issues:** Chưa chốt thời hạn lưu trữ và quyền mở lại theo đơn vị.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---

### UC-25 · Xem lịch sử báo cáo và thông báo

**Module:** Báo cáo và thông báo

- **Mục tiêu:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Primary actor:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Secondary actor:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Stakeholders & lợi ích:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Phạm vi:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Mức:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Precondition:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Trigger:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Đảm bảo tối thiểu:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Đảm bảo khi thành công:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Main flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Alternative flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Exception flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Postcondition:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Business rules:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **NFR:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Open issues:** Cần bổ sung và phê duyệt nghiệp vụ.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub
---


---

### UC-28 · Tải báo cáo PDF

**Module:** Báo cáo và thông báo

- **Mục tiêu:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Primary actor:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Secondary actor:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Stakeholders & lợi ích:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Phạm vi:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Mức:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Precondition:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Trigger:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Đảm bảo tối thiểu:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Đảm bảo khi thành công:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Main flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Alternative flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Exception flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Postcondition:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Business rules:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **NFR:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Open issues:** Cần bổ sung và phê duyệt nghiệp vụ.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub
---

### UC-29 · Tải video qua AI Chat

**Module:** Phân tích và chọn chart

- **Mục tiêu:** Bổ sung video trực tiếp trong cuộc trao đổi với AI.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** AI Chat; kho video.
- **Stakeholders & lợi ích:** Nhân viên giảm thao tác chuyển màn; AI nhận được nguồn bổ sung.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Chat đang gắn với một vụ việc.
- **Trigger:** Nhân viên đính kèm video trong chat.
- **Main flow:**
  1. Nhân viên đính kèm video và chọn hoặc mô tả nguồn camera.
  2. Hệ thống tải video vào vùng tạm, kiểm tra định dạng, thời lượng, dung lượng và giới hạn nguồn.
  3. AI được phân tích video tạm để tạo trạng thái/tóm tắt; kết quả này chưa thay đổi vụ việc.
  4. Chat tạo card video tạm gồm tệp, nguồn, trạng thái kiểm tra và tóm tắt AI.
  5. Nhân viên xác nhận thêm video trên card mới nhất.
  6. Hệ thống gắn video vào nguồn vụ việc, ghi lịch sử và đồng bộ màn hình video.
  7. Chat hỏi riêng `Chạy lại phân tích` hoặc `Để sau`.
- **Alternative flow:**
  - 1a. Người dùng chưa chọn nguồn → Chat hỏi nguồn và gợi ý các nguồn hợp lệ → quay lại bước 2.
  - 2a. Nguồn đã có video → card chuyển thành thay video, hiển thị video hiện tại và video mới → tiếp tục bước 5.
  - 5a. Nhân viên hủy bản nháp → bỏ video tạm, giữ vụ việc hiện tại.
  - 7a. Nhân viên xác nhận chạy lại → chuyển UC-06/UC-41/UC-42 theo bước bị ảnh hưởng.
- **Exception flow:**
  - 2b. File không hợp lệ hoặc vượt giới hạn → từ chối riêng file, không gắn vào nguồn.
  - 6a. Dữ liệu thay đổi hoặc lưu lỗi → giữ video hiện tại, không báo thêm/thay thành công.
- **Postcondition:** Video được gắn/thay sau xác nhận hoặc vụ việc giữ nguyên.
- **Business rules:** BR-25; BR-26; BR-28; BR-60; BR-61; BR-62; BR-63; BR-64; BR-65; BR-66; BR-67; BR-68; BR-69; BR-70; BR-227; BR-228; BR-230; BR-231; BR-232; BR-233; BR-234; BR-235; BR-236; BR-268; BR-269; BR-270; BR-271.
- **NFR:** Hiển thị tiến trình tải.
- **Open issues:** Chưa chốt số tệp có thể đính kèm trong một tin nhắn; tổng vụ việc vẫn tối đa bốn video và mỗi nguồn một video.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---


---


---

### UC-33 · Đổi ngôn ngữ giao diện

**Module:** Tài khoản và truy cập

- **Mục tiêu:** Hiển thị giao diện bằng tiếng Việt, tiếng Anh hoặc tiếng Hàn.
- **Primary actor:** Người dùng.
- **Secondary actor:** Kho bản dịch giao diện.
- **Stakeholders & lợi ích:** Người dùng cần thao tác theo ngôn ngữ quen thuộc; doanh nghiệp cần demo đa ngôn ngữ.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Người dùng đang ở trong hệ thống.
- **Trigger:** Người dùng chọn ngôn ngữ.
- **Main flow:** 1. Người dùng mở bộ chọn ngôn ngữ. 2. Chọn Việt/English/한국어. 3. Hệ thống đổi nhãn và nội dung giao diện. 4. Hệ thống lưu lựa chọn cho lần truy cập sau.
- **Alternative flow:** Không có bản dịch một nội dung → dùng ngôn ngữ mặc định và đánh dấu nội bộ để bổ sung.
- **Exception flow:** Không tải được gói dịch → giữ ngôn ngữ hiện tại.
- **Postcondition:** Giao diện hiển thị theo ngôn ngữ đã chọn.
- **Business rules:** Hỗ trợ Việt/Anh/Hàn; đổi ngôn ngữ áp dụng cho toàn bộ text và được lưu cho lần truy cập sau.
- **NFR:** Đổi ngôn ngữ không làm mất màn hình hoặc dữ liệu đang nhập.
- **Open issues:** Chưa chốt ngôn ngữ mặc định theo tài khoản hay trình duyệt.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---

### UC-34 · Xem tổng quan vụ việc

**Module:** Quản lý vụ việc

- **Mục tiêu:** Nắm nhanh trạng thái và dữ liệu chính trước khi tiếp tục xử lý.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** Hệ thống quản lý vụ việc.
- **Stakeholders & lợi ích:** Nhân viên cần biết việc đang ở đâu; quản lý cần theo dõi tiến độ.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Hồ sơ đã được mở.
- **Trigger:** Nhân viên mở trang tổng quan vụ việc.
- **Main flow:** 1. Hệ thống hiển thị mã vụ việc, khách hàng và video. 2. Hệ thống hiển thị bước hiện tại và trạng thái. 3. Hệ thống hiển thị chart, tỷ lệ và phiên bản báo cáo hiện hành nếu có. 4. Nhân viên chọn khu vực cần tiếp tục.
- **Alternative flow:** Hồ sơ chưa có kết quả → hệ thống hiển thị trạng thái chờ và hành động khả dụng.
- **Exception flow:** Phần dữ liệu chưa có không làm ẩn cả dòng vụ việc.
- **Postcondition:** Nhân viên được điều hướng tới đúng bước mà không thay đổi dữ liệu.
- **Business rules:** Danh sách xem nhanh gồm hình video, mã vụ việc, trạng thái, tình huống và tỷ lệ lỗi; bấm dòng mở chi tiết. Dữ liệu chưa có hiển thị `—` hoặc trạng thái tương ứng.
- **NFR:** Thông tin quan trọng phải nhìn thấy ngay, không cần mở nhiều panel.
- **Open issues:** Chưa chốt KPI hiển thị trên tổng quan.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---

### UC-35 · Xem lịch sử các lần phân tích

**Module:** Theo dõi và chất lượng

- **Mục tiêu:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Primary actor:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Secondary actor:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Stakeholders & lợi ích:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Phạm vi:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Mức:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Precondition:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Trigger:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Đảm bảo tối thiểu:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Đảm bảo khi thành công:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Main flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Alternative flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Exception flow:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Postcondition:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Business rules:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **NFR:** Chưa quyết định nghiệp vụ, cần bổ sung sau.
- **Open issues:** Cần bổ sung và phê duyệt nghiệp vụ.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub
---

### UC-36 · Lưu trữ và khôi phục vụ việc

**Module:** Quản lý vụ việc

- **Mục tiêu:** Đưa vụ việc ra khỏi danh sách chính và khôi phục khi cần.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** Hệ thống lưu trữ.
- **Stakeholders & lợi ích:** Nhân viên cần danh sách gọn; quản lý cần giữ dữ liệu cũ.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Vụ việc tồn tại và chưa bị khóa bởi chính sách lưu trữ.
- **Trigger:** Nhân viên chọn `Archive` hoặc `Restore`.
- **Main flow:** 1. Nhân viên chọn lưu trữ. 2. Hệ thống xác nhận. 3. Hệ thống gắn trạng thái lưu trữ và ẩn khỏi danh sách chính. 4. Nhân viên mở kho lưu trữ. 5. Nhân viên chọn khôi phục. 6. Hệ thống đưa vụ việc về danh sách chính và ghi nhật ký.
- **Alternative flow:** Nhân viên chỉ xem hồ sơ trong kho → không thay đổi trạng thái.
- **Exception flow:** Vụ việc chưa kết thúc thì không cho lưu trữ.
- **Postcondition:** Hồ sơ ở kho lưu trữ hoặc trở lại danh sách chính.
- **Business rules:** Chỉ vụ việc đã đóng/kết thúc mới được lưu trữ; lưu trữ không xóa dữ liệu và khôi phục giữ nguyên trạng thái trước đó.
- **NFR:** Bộ lọc tìm kiếm và trạng thái danh sách phải cập nhật ngay.
- **Open issues:** Chưa chốt có cho lưu trữ hồ sơ đang thương lượng hay không.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---

### UC-37 · Thêm bằng chứng thủ công

**Module:** Đối chiếu bằng chứng

- **Mục tiêu:** Tạo và quản lý bằng chứng thủ công gắn với evidence range.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** Trình phát video; hệ thống lưu bằng chứng.
- **Stakeholders & lợi ích:** Nhân viên cần ghi nhận quan sát thực tế; Reviewer cần phân biệt bằng chứng thủ công.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Chart đã được chọn và hồ sơ chưa đóng.
- **Trigger:** Nhân viên bấm `Add evidence`.
- **Main flow:** 1. User nhập title và mô tả. 2. User chọn range thời gian và khoảnh khắc. 3. Hệ thống tạo evidence ở trạng thái đã chọn. 4. User có thể sửa hoặc xóa evidence trước khi chốt. 5. Keyframe/moment được mở popup độc lập khi user bấm vào.
- **Alternative flow:** Nhân viên dùng playhead hiện tại → hệ thống điền sẵn thời gian/camera.
- **Exception flow:** Thiếu tiêu đề hoặc mốc không hợp lệ → không lưu.
- **Postcondition:** Bằng chứng thủ công được thêm vào bộ chứng cứ của chart.
- **Business rules:** Evidence thủ công gồm title, mô tả, range thời gian và khoảnh khắc; mặc định ở trạng thái được chọn; dữ liệu gốc được giữ khi user sửa/xóa.
- **NFR:** Bằng chứng phải hiển thị rõ trạng thái `Manual` và liên kết tới video.
- **Open issues:** Chưa chốt có cần người khác xác nhận bằng chứng thủ công hay không.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

- **AI Chat entry point:** Luồng Chat được mô tả riêng tại UC-53 trong [gói import UC AI Chat](docs/business-hub-import/02-use-cases-ai-chat.md); UC này giữ các điều kiện nghiệp vụ đích.

---

### UC-38 · Thêm yếu tố điều chỉnh thủ công

**Module:** Điều chỉnh và thương lượng

- **Mục tiêu:** Ghi nhận yếu tố tăng/giảm cần đưa vào thương lượng khi AI chưa đề xuất.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** Recognition criteria book/KNIA.
- **Stakeholders & lợi ích:** Nhân viên cần xử lý tình tiết phát sinh; doanh nghiệp cần tỷ lệ có căn cứ.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Vụ việc đã vào màn hình thương lượng và chưa đóng.
- **Trigger:** Nhân viên bấm `Add modifier`.
- **Main flow:** 1. Hệ thống hiển thị bên ảnh hưởng và mức điều chỉnh. 2. Nhân viên chọn bên, nhập yếu tố và căn cứ. 3. Hệ thống kiểm tra mức điều chỉnh có trong KNIA. 4. Hệ thống thêm card ở lane `Đang thương lượng`. 5. Hệ thống ghi nhật ký.
- **Alternative flow:** Nhân viên hủy biểu mẫu → không tạo card.
- **Exception flow:** Mức điều chỉnh không có trong KNIA hoặc thiếu mô tả → không cho lưu.
- **Postcondition:** Yếu tố mới tồn tại ở trạng thái chưa đồng thuận và chưa ảnh hưởng tỷ lệ.
- **Business rules:** Yếu tố gồm lỗi do ai, tỷ lệ tăng/giảm, lý do và chi tiết. Mặc định ở `Đang thương lượng`; chỉ `Đồng thuận` mới tính vào tỷ lệ.
- **NFR:** Card phải hiển thị nguồn, bên ảnh hưởng và người tạo.
- **Open issues:** Chưa chốt có cho phép thêm yếu tố phía khách hàng hay chỉ phía đối phương.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

- **AI Chat entry point:** Luồng Chat được mô tả riêng tại UC-54 trong [gói import UC AI Chat](docs/business-hub-import/02-use-cases-ai-chat.md); UC này giữ các điều kiện nghiệp vụ đích.

---

### UC-39 · So sánh chart ứng viên

**Module:** Phân tích và chọn chart

- **Mục tiêu:** So sánh nhiều chart trước khi chọn một chart.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** AI; thư viện chart KNIA.
- **Stakeholders & lợi ích:** Nhân viên cần chọn đúng chart; Reviewer cần thấy lý do lựa chọn.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Phiên phân tích hiện tại có ít nhất hai chart ứng viên hoặc chart được tìm thủ công trong cùng phạm vi so sánh.
- **Trigger:** Nhân viên bấm `Compare`.
- **Main flow:** 1. Hệ thống hiển thị các chart cạnh nhau. 2. Hệ thống so sánh tình huống, điều kiện, mức phù hợp và tỷ lệ cơ sở. 3. Nhân viên mở dữ liệu gốc từng chart. 4. Nhân viên chọn một chart. 5. Hệ thống chuyển chart đã chọn sang bước chứng cứ.
- **Alternative flow:** Nhân viên bỏ so sánh → quay lại danh sách chart.
- **Exception flow:** Không có chart phù hợp thì chuyển sang UC-40 tìm scenario thủ công.
- **Postcondition:** Một chart được chọn hoặc không có thay đổi.
- **Business rules:** BR-11; BR-35; BR-80; BR-205; BR-229; BR-273. So sánh chỉ dùng ứng viên của phiên hiện tại; AI không tự chọn chart.
- **NFR:** Bảng so sánh phải giữ cùng thứ tự tiêu chí giữa các chart.
- **Open issues:** Không đặt giới hạn riêng; đưa toàn bộ ứng viên AI trả về của phiên hiện tại vào phạm vi so sánh.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---

### UC-40 · Thêm scenario thủ công

**Module:** Phân tích và chọn chart

- **Mục tiêu:** Gắn một scenario KNIA thủ công khi AI không tìm được match đủ tốt.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** Thư viện KNIA; AI Agent.
- **Stakeholders & lợi ích:** Nhân viên cần tiếp tục xử lý; Reviewer cần biết chart được gắn thủ công.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Hồ sơ có video và không có chart AI đạt ngưỡng hoặc nhân viên cần kiểm tra chart khác.
- **Trigger:** Nhân viên chọn `Add scenario`.
- **Main flow:** 1. Hệ thống mở thư viện scenario. 2. Nhân viên tìm theo mã, tên hoặc loại tình huống. 3. Hệ thống hiển thị điều kiện và tỷ lệ cơ sở. 4. Nhân viên chọn scenario. 5. Hệ thống gắn scenario vào danh sách và đánh dấu `Manual`.
- **Alternative flow:** Nhân viên chọn scenario đã có → hệ thống đưa scenario đó lên đầu, không tạo bản trùng.
- **Exception flow:** Không có kết quả thì cho đổi từ khóa/bộ lọc và thử lại.
- **Postcondition:** Scenario thủ công sẵn sàng để xem xét; chưa tự chốt chart hay tỷ lệ.
- **Business rules:** Tìm theo mã, từ khóa, loại đường hoặc loại va chạm. Kết quả gồm hình ảnh, tên, mô tả tình huống và tỷ lệ lỗi cơ sở. User áp dụng scenario rồi chuyển sang evidence.
- **NFR:** Hiển thị rõ nguồn `Manual` và mã KNIA.
- **Open issues:** Chưa chốt có cho phép thêm scenario khi AI đã có match trên 20% hay không.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---

### UC-41 · Chạy lại AI reasoning bước 2

**Module:** Đối chiếu bằng chứng

- **Mục tiêu:** Tái kiểm tra evidence và điều kiện KNIA của scenario đã chọn.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** AI reasoning; video/evidence store.
- **Stakeholders & lợi ích:** Nhân viên cần bộ evidence mới nhất; Reviewer cần lịch sử reasoning.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Đã chọn scenario và có video hợp lệ.
- **Trigger:** Nhân viên bấm replay reasoning ở bước Evidence.
- **Main flow:**
  1. Nhân viên xác nhận chạy lại bước evidence theo chart hiện hành.
  2. Hệ thống dùng kết quả cố định của bước trước và các video/context hiện hành làm đầu vào.
  3. AI tạo một phiên evidence ứng viên mới cùng lập luận, nguồn, range, moment, keyframe và độ tin cậy.
  4. Chat hiển thị tóm tắt và card xử lý evidence; màn hình evidence ngoài Chat hiển thị format chi tiết của cùng phiên.
  5. Nhân viên chọn, loại trừ, sửa hoặc để xử lý sau từng evidence ứng viên.
  6. Sau xác nhận, hệ thống cập nhật bộ evidence hiện hành, giữ phiên cũ và đồng bộ màn hình.
- **Alternative flow:** Đang có job chạy → hệ thống không tạo job trùng.
- **Exception flow:** AI lỗi thì giữ evidence cũ và cho chạy lại.
- **Postcondition:** Phiên evidence mới được lưu; evidence hiện hành chỉ đổi theo quyết định đã xác nhận và phiên cũ vẫn truy xuất được.
- **Business rules:** BR-34; BR-42; BR-77; BR-97; BR-98; BR-99; BR-100; BR-101; BR-102; BR-212; BR-213; BR-214; BR-215; BR-224; BR-225; BR-239; BR-250; BR-251; BR-252; BR-253; BR-254; BR-255; BR-272; BR-281.
- **NFR:** Phải hiển thị thời điểm, trạng thái và nguồn phiên mới.
- **Open issues:** Chưa chốt thời gian timeout của job.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---

### UC-42 · Chạy lại AI reasoning bước 3

**Module:** Điều chỉnh và thương lượng

- **Mục tiêu:** Tái tính các yếu tố điều chỉnh và lập luận thương lượng.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** AI reasoning; evidence và KNIA rule store.
- **Stakeholders & lợi ích:** Nhân viên cần danh sách yếu tố cập nhật; Reviewer cần biết nguồn đề xuất.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Có scenario, evidence và báo cáo nguồn.
- **Trigger:** Nhân viên bấm replay reasoning ở bước Thương lượng.
- **Main flow:**
  1. Nhân viên xác nhận chạy lại bước yếu tố theo chart và evidence hiện hành.
  2. Hệ thống lấy đúng evidence đang được chọn và các rule KNIA tương ứng.
  3. AI tạo phiên yếu tố ứng viên mới; mỗi yếu tố bắt đầu ở `Pending`, có căn cứ, điểm quy về khách hàng và quan hệ với yếu tố hiện hành.
  4. Chat hiển thị card từng yếu tố và hành động `Đồng thuận`, `Loại trừ`, `Để xử lý sau`, `Yêu cầu AI sửa` và `Đồng thuận tất cả`; màn hình ngoài Chat hiển thị cùng phiên theo format lane hiện có.
  5. Nhân viên xử lý từng card, dùng câu lệnh tự nhiên hoặc xác nhận card tổng hợp.
  6. Hệ thống cập nhật trạng thái/tỷ lệ theo các quyết định đã xác nhận, giữ phiên cũ và đồng bộ màn hình.
- **Alternative flow:** Không có evidence được chọn → hệ thống yêu cầu chọn evidence trước khi chạy.
- **Exception flow:** AI lỗi thì giữ yếu tố và tỷ lệ trước đó, cho chạy lại.
- **Postcondition:** Phiên yếu tố mới được lưu; tỷ lệ chỉ đổi theo yếu tố đã được người dùng xác nhận `Agreed`.
- **Business rules:** BR-13; BR-14; BR-15; BR-16; BR-17; BR-18; BR-19; BR-20; BR-21; BR-77; BR-216; BR-217; BR-218; BR-219; BR-220; BR-224; BR-225; BR-239; BR-256; BR-257; BR-258; BR-259; BR-260; BR-261; BR-262; BR-272; BR-282.
- **NFR:** Lập luận mỗi card phải truy về evidence/rule nguồn.
- **Open issues:** Chưa chốt có cho phép chạy lại sau khi đã xác nhận tỷ lệ cuối hay không.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

- **AI Chat entry point:** Luồng Chat được mô tả riêng tại UC-54 (nhánh yêu cầu chạy lại; thực hiện theo UC-42) trong [gói import UC AI Chat](docs/business-hub-import/02-use-cases-ai-chat.md); UC này giữ các điều kiện nghiệp vụ đích.

---


---

### UC-46 · Cập nhật thông tin vụ việc

**Module:** Quản lý vụ việc

- **Mục tiêu:** Cập nhật thông tin hồ sơ khi vụ việc chưa bị khóa.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** Hệ thống quản lý vụ việc; AI phân tích.
- **Stakeholders & lợi ích:** Nhân viên cần dữ liệu chính xác; Reviewer cần truy vết thay đổi; khách hàng cần kết quả dựa trên thông tin đúng.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Hồ sơ tồn tại và chưa bị khóa bởi trạng thái phát hành hoặc đóng vụ việc.
- **Trigger:** Nhân viên chọn sửa thông tin vụ việc.
- **Main flow:**
  1. Hệ thống hiển thị thông tin hiện tại.
  2. Nhân viên sửa các trường được phép.
  3. Hệ thống kiểm tra định dạng và dữ liệu bắt buộc.
  4. Nhân viên lưu thay đổi.
  5. Hệ thống ghi nhật ký và đánh dấu kết quả liên quan cần xem xét lại.
- **Alternative flow:** 2a. Nhân viên hủy sửa → giữ nguyên dữ liệu hiện tại.
- **Alternative flow:** 5a. Chỉ sửa thời gian, địa điểm hoặc mã hợp đồng → không hỏi chạy lại AI.
- **Exception flow:** 5b. Sửa summary hoặc video → hỏi riêng `Chạy lại phân tích` hoặc `Để sau`; chỉ chạy khi người dùng xác nhận.
- **Postcondition:** Thông tin hồ sơ được cập nhật hoặc giữ nguyên.
- **Business rules:** BR-221; BR-222; BR-223; BR-244; BR-245; BR-246. Được sửa thời gian, địa điểm, mã hợp đồng và summary khi vụ việc chưa kết thúc; mã vụ việc tự sinh không sửa; biển số và tên khách hàng chỉ đổi theo tra cứu mã hợp đồng; video thuộc UC-03/UC-29.
- **NFR:** Không làm mất dữ liệu cũ; lưu người sửa, thời điểm và giá trị trước/sau.
- **Open issues:** Chưa chốt trường nào được sửa sau khi đã chốt tỷ lệ.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---

### UC-47 · Xem reasoning và điều kiện áp dụng

**Module:** Phân tích và chọn chart

- **Mục tiêu:** Xem các bước AI reasoning để hiểu cách hệ thống đi tới kết quả.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** AI reasoning; thư viện KNIA; kho video/evidence.
- **Stakeholders & lợi ích:** Nhân viên cần hiểu căn cứ; Reviewer cần kiểm tra tính nhất quán; khách hàng cần quyết định có thể giải thích.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Nhân viên xem được reasoning dạng text và điều kiện KNIA mà không làm thay đổi kết quả AI.
- **Precondition:** Có kết quả AI hoặc chart ứng viên.
- **Trigger:** Nhân viên mở reasoning hoặc chi tiết điều kiện của một chart.
- **Main flow:**
  1. Hệ thống hiển thị dạng text các tình tiết AI đã nhận diện.
  2. Hệ thống phân biệt dữ kiện AI nhận diện, dữ kiện người dùng bổ sung và dữ liệu KNIA.
  3. Hệ thống hiển thị reasoning, điều kiện KNIA đã khớp/chưa khớp, mức tin cậy và điểm chưa chắc chắn.
  4. Hệ thống hiển thị tỷ lệ lỗi cơ sở của chart.
  5. Nhân viên dùng nội dung để hỗ trợ quyết định chọn chart; reasoning không được sửa.
- **Alternative flow:** 3a. Một dữ kiện không xác định được → hiển thị `Không xác định` trong phần text; không khóa hoặc ngăn xem/chọn chart ứng viên.
- **Exception flow:** Reasoning không khả dụng thì báo trạng thái lỗi và giữ kết quả AI.
- **Postcondition:** Nhân viên có đủ căn cứ để chọn hoặc loại chart; AI không tự chốt lựa chọn.
- **Business rules:** BR-75; BR-76; BR-94; BR-278. Reasoning nằm ngoài AI Chat, chỉ hiển thị text, không hiển thị evidence/keyframe và người dùng không sửa reasoning.
- **NFR:** Rationale phải phân biệt rõ AI nhận diện, dữ kiện người dùng bổ sung và dữ liệu KNIA.
- **Open issues:** Chưa chốt cách hiển thị phiên bản model và ngưỡng tin cậy.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---

### UC-48 · Xem lịch sử AI Chat

**Module:** Phân tích và chọn chart

- **Mục tiêu:** Xem lại các trao đổi AI và context đã dùng trong vụ việc.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** AI Chat; hệ thống lưu lịch sử.
- **Stakeholders & lợi ích:** Nhân viên cần tiếp tục trao đổi; Reviewer cần truy vết; kiểm toán cần biết AI đã được hỏi và trả lời gì.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal
- **Đảm bảo tối thiểu:** Dữ liệu và phiên bản trước được giữ; thao tác thất bại không tự thay đổi quyết định nghiệp vụ.
- **Đảm bảo khi thành công:** Kết quả do người dùng xác nhận được lưu cùng người thao tác, thời điểm và căn cứ.
- **Precondition:** Vụ việc có ít nhất một phiên chat hoặc phiên phân tích liên quan.
- **Trigger:** Nhân viên mở lịch sử AI Chat.
- **Main flow:**
  1. Hệ thống hiển thị các phiên chat theo thời gian.
  2. Nhân viên chọn một phiên.
  3. Hệ thống hiển thị câu hỏi, câu trả lời, context và trạng thái card `Đã áp dụng`, `Đã hủy` hoặc `Đã thay thế` tại thời điểm phát sinh.
  4. Nhân viên mở mốc video hoặc evidence được dẫn chiếu nếu có; card cũ không thể xác nhận lại.
- **Alternative flow:** 2a. Nhân viên tiếp tục từ phiên cũ → hệ thống giữ nội dung/context cũ để xem nhưng dùng dữ liệu vụ việc hiện tại cho câu hỏi hoặc thao tác mới.
- **Exception flow:** Phiên cũ thiếu nguồn thì vẫn hiển thị nội dung đã lưu và cảnh báo không thể truy ngược.
- **Postcondition:** Lịch sử được xem; không tự thay đổi chart, evidence hoặc tỷ lệ.
- **Business rules:** BR-172; BR-233; BR-234; BR-277. Hiển thị toàn bộ câu hỏi, câu trả lời, context và trạng thái card; thao tác mới phải dùng dữ liệu vụ việc hiện tại.
- **NFR:** Phân biệt rõ câu hỏi người dùng, câu trả lời AI và dữ liệu nguồn.
- **Open issues:** Lịch sử Chat được lưu không giới hạn; quyền xem giữa các đơn vị chưa chốt.
- **Traceability:** TBD — cần hoàn tất liên kết Flow/IA/Prototype trong Business Hub

---


---

## Các mục đã loại khỏi phạm vi

- `UC-15 · Xác nhận tỷ lệ chốt`: đã gộp vào UC-14.
- `UC-26 · Hoàn tác thao tác vụ việc`: không có trong scope đã chốt.
- `UC-27 · Xóa vụ việc`: đã loại khỏi danh sách.
- `UC-30 · Tra cứu nguồn KNIA từ chart`: là chức năng con của UC-40.
- `UC-31 · Xem bounding box và object tracking`: chức năng kỹ thuật nội bộ AI/video pipeline.
- `UC-32 · Xác nhận tiếp tục khi thiếu video`: chỉ cần ít nhất một video; không tạo UC riêng.
- `UC-43 · Thêm vụ đã giải quyết làm tài liệu tham khảo`: không có trong scope đã chốt.
- `UC-44 · Tra cứu hợp đồng khi tạo vụ việc`: không có trong scope đã chốt.
- `UC-45 · Xác nhận summary và nộp hồ sơ phân tích`: summary là field trong UC-02, không có bước xác nhận riêng.
- `UC-49 · Quản lý keyframe thủ công`: gộp vào UC-37 vì keyframe/moment chỉ được thao tác khi thêm/sửa evidence.
