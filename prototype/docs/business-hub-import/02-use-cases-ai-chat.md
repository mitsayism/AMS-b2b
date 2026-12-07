## UC-50 · Tạo vụ việc qua AI Chat

- **Mục tiêu:** Tạo trực tiếp một vụ việc mới từ nội dung trao đổi và video trong Chat.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** AI Chat; dịch vụ tra cứu hợp đồng; kho video; hệ thống quản lý vụ việc.
- **Stakeholders & lợi ích:** Nhân viên cần nhập nhanh; khách hàng cần dữ liệu chính xác; reviewer cần truy vết nguồn và người xác nhận.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal.
- **Precondition:** Nhân viên đã đăng nhập và chưa tạo vụ việc từ yêu cầu hiện tại.
- **Trigger:** Nhân viên yêu cầu tạo vụ việc hoặc chọn chip thao tác `Tạo vụ việc`.
- **Đảm bảo tối thiểu:** Không có vụ việc mới khi người dùng hủy, dữ liệu chưa đủ, video chưa sẵn sàng hoặc lưu thất bại.
- **Đảm bảo khi thành công:** Một vụ việc được tạo trực tiếp với mã tự sinh, dữ liệu đã xác nhận, ít nhất một video sẵn sàng và lịch sử nguồn nhập.
- **Main flow:**
  1. Nhân viên mô tả yêu cầu tạo vụ việc bằng ngôn ngữ tự nhiên và đính kèm video nếu có.
  2. AI xác định mục tiêu thao tác, hỏi lần lượt các thông tin còn thiếu hoặc chưa rõ và nhận câu trả lời của nhân viên qua Chat.
  3. Hệ thống tra cứu mã hợp đồng, tự điền biển số và tên khách hàng, đồng thời kiểm tra dữ liệu bắt buộc và trạng thái video.
  4. Trong lúc video tải hoặc xử lý, AI tạo tóm tắt riêng từng video và tóm tắt tổng hợp từ các video đã sẵn sàng.
  5. AI chỉ tạo biểu mẫu xác nhận sau khi đã xác định được yêu cầu và đủ dữ liệu bắt buộc; biểu mẫu phân biệt dữ liệu người dùng nhập, dữ liệu tự điền và nội dung AI đề xuất.
  6. Nhân viên kiểm tra biểu mẫu xác nhận chỉ đọc. Nếu muốn thay đổi, nhân viên nhập yêu cầu sửa trong Chat; AI hỏi bổ sung khi cần và tạo biểu mẫu xác nhận mới, biểu mẫu cũ không còn hiệu lực.
  7. Hệ thống hiển thị cảnh báo vụ việc nghi trùng trên biểu mẫu mới nhất nếu có.
  8. Nhân viên bấm `Xác nhận tạo` trên biểu mẫu mới nhất.
  9. Hệ thống kiểm tra lại dữ liệu, tạo vụ việc, ghi nhật ký và đồng bộ màn hình vụ việc.
- **Alternative flow:**
  - 3a. AI không tạo được tóm tắt → nhân viên nhập tóm tắt thủ công → tiếp tục bước 4.
  - 2a. Nhân viên trả lời `Để xử lý sau` cho dữ liệu tùy chọn → AI giữ trường trống và tiếp tục hỏi các dữ liệu bắt buộc.
  - 6a. Nhân viên không chấp nhận cảnh báo trùng → hủy bản nháp → kết thúc không thành công.
  - 8a. Nhân viên yêu cầu hủy qua Chat → không tạo vụ việc → kết thúc không thành công.
- **Exception flow:**
  - 3a. Mã hợp đồng không tìm thấy → AI yêu cầu kiểm tra hoặc nhập lại, chưa tạo biểu mẫu xác nhận.
  - 4a. Chưa có video `Sẵn sàng` → AI thông báo dữ liệu còn thiếu và tiếp tục chờ hoặc hỏi người dùng xử lý.
  - 9a. Dữ liệu thay đổi hoặc lưu lỗi → giữ biểu mẫu chưa áp dụng, không tạo vụ việc và cho thử lại.
- **Postcondition:** Vụ việc mới tồn tại và màn hình chính hiển thị cùng dữ liệu đã xác nhận; hoặc không có thay đổi.
- **Business rules:** BR-22; BR-25; BR-26; BR-29; BR-57; BR-58; BR-63; BR-64; BR-66; BR-227; BR-228; BR-230; BR-231; BR-232; BR-233; BR-234; BR-235; BR-236; BR-237; BR-238; BR-239; BR-240; BR-241; BR-242; BR-243; BR-284.
- **NFR:** Hiển thị tiến trình video và AI; lưu nguồn dữ liệu, biểu mẫu đã xác nhận, người xác nhận và thời điểm.
- **Open issues:** Phạm vi thời gian dùng để xác định vụ việc nghi trùng chưa được phê duyệt.
- **Traceability:** IA `Tương tác với AI Chat / Yêu cầu và thực hiện thao tác nghiệp vụ`; Flow `flow-ai-chat-actions`; màn `SCR-CASE-DETAIL`; related UC `UC-02; UC-23; UC-29`.

## UC-51 · Sửa thông tin vụ việc qua AI Chat

- **Mục tiêu:** Cập nhật các trường được phép của vụ việc đang xử lý qua Chat.
- **Primary actor:** Nhân viên bảo hiểm phụ trách.
- **Secondary actor:** AI Chat; dịch vụ tra cứu hợp đồng; hệ thống quản lý vụ việc.
- **Stakeholders & lợi ích:** Nhân viên cần sửa nhanh; reviewer cần giá trị trước/sau và ảnh hưởng đến kết quả AI.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal.
- **Precondition:** Vụ việc tồn tại, chưa kết thúc hoặc khóa và người dùng được phép sửa.
- **Trigger:** Nhân viên yêu cầu sửa thông tin hoặc chọn chip thao tác sửa.
- **Đảm bảo tối thiểu:** Dữ liệu đã lưu giữ nguyên nếu bản nháp bị hủy, lỗi hoặc đã cũ.
- **Đảm bảo khi thành công:** Chỉ các trường có trong biểu mẫu xác nhận mới nhất được cập nhật; lịch sử giữ giá trị trước/sau.
- **Main flow:**
  1. Nhân viên mô tả thông tin cần sửa bằng Chat.
  2. AI xác định vụ việc, trường cần sửa và giá trị mong muốn; AI tiếp tục hỏi cho đến khi đối tượng và nội dung thay đổi được xác định rõ.
  3. Nếu đổi mã hợp đồng, hệ thống tra cứu lại biển số và tên khách hàng; hai trường tự điền không được sửa độc lập.
  4. AI tạo biểu mẫu xác nhận chỉ đọc, hiển thị giá trị hiện tại và giá trị mới của từng trường.
  5. Nếu muốn thay đổi nội dung, nhân viên nhập prompt sửa trong Chat; AI hỏi bổ sung nếu cần và tạo biểu mẫu xác nhận mới, biểu mẫu cũ không còn hiệu lực.
  6. Nhân viên bấm `Xác nhận cập nhật` trên biểu mẫu mới nhất.
  7. Hệ thống kiểm tra lại phiên bản, lưu các trường được xác nhận, ghi nhật ký và đồng bộ màn hình vụ việc.
  8. Nếu tóm tắt diễn biến thay đổi, AI hỏi riêng `Chạy lại phân tích` hoặc `Để sau`; phiên phân tích không tự chạy.
- **Alternative flow:**
  - 1a. Yêu cầu thay video → chuyển UC-29/UC-03 → kết thúc UC này.
  - 5a. Nhân viên yêu cầu bỏ một trường khỏi thay đổi → AI tạo biểu mẫu mới không chứa trường đó.
  - 6a. Nhân viên yêu cầu hủy qua Chat → giữ dữ liệu cũ → kết thúc không thành công.
  - 8a. Nhân viên chọn chạy lại → chuyển UC-06, UC-41 hoặc UC-42 theo bước bị ảnh hưởng.
- **Exception flow:**
  - 2a. Vụ việc đã kết thúc/khóa hoặc trường không được sửa → từ chối thao tác, không tạo biểu mẫu có thể xác nhận.
  - 3a. Mã hợp đồng mới không tra cứu được → không cho xác nhận thay đổi mã hợp đồng.
  - 7a. Phiên bản đã thay đổi hoặc lưu lỗi → không ghi đè; AI tạo lại biểu mẫu xác nhận từ dữ liệu hiện tại.
- **Postcondition:** Vụ việc và màn hình chính có phiên thông tin mới hoặc giữ nguyên.
- **Business rules:** BR-221; BR-222; BR-223; BR-227; BR-228; BR-229; BR-230; BR-231; BR-232; BR-233; BR-234; BR-235; BR-236; BR-237; BR-238; BR-239; BR-244; BR-245; BR-246; BR-284.
- **NFR:** Ghi người sửa, thời điểm, giá trị trước/sau và lựa chọn chạy lại AI.
- **Open issues:** Ảnh hưởng của thay đổi thời gian, địa điểm và mã hợp đồng đến dữ liệu export sẽ rà khi nghiệp vụ export được chốt.
- **Traceability:** IA `Tương tác với AI Chat / Yêu cầu và thực hiện thao tác nghiệp vụ`; Flow `flow-ai-chat-actions`; màn `SCR-CASE-DETAIL`; related UC `UC-03; UC-06; UC-23; UC-46`.

## UC-52 · Chọn hoặc đổi chart qua AI Chat

- **Mục tiêu:** Chọn một chart KNIA hoặc đổi chart đang áp dụng sau khi xem đề xuất trong Chat.
- **Primary actor:** Nhân viên bảo hiểm phụ trách.
- **Secondary actor:** AI Chat; thư viện KNIA.
- **Stakeholders & lợi ích:** Nhân viên cần chọn đúng chart; reviewer cần truy vết lựa chọn và ảnh hưởng downstream.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal.
- **Precondition:** Vụ việc đang xử lý và thư viện KNIA khả dụng.
- **Trigger:** Nhân viên yêu cầu tìm, chọn hoặc đổi chart.
- **Đảm bảo tối thiểu:** Chart hiện hành và dữ liệu phụ thuộc giữ nguyên khi chưa xác nhận hoặc lưu lỗi.
- **Đảm bảo khi thành công:** Đúng một chart KNIA được áp dụng; chart và dữ liệu phụ thuộc cũ vẫn truy xuất được.
- **Main flow:**
  1. Nhân viên mô tả tình huống, nhập mã chart hoặc chọn chip thao tác.
  2. AI hỏi làm rõ tình huống hoặc chart cần chọn; khi có nhiều kết quả KNIA khớp, AI yêu cầu người dùng chọn hoặc mô tả thêm cho đến khi xác định được một chart đích.
  3. AI tạo biểu mẫu xác nhận chỉ đọc. Lần chọn đầu hiển thị chart, điều kiện, nguồn và tỷ lệ cơ sở; lần đổi chart hiển thị chart/tỷ lệ trước–sau và ảnh hưởng đến evidence, yếu tố và tỷ lệ.
  4. Nếu muốn đổi lựa chọn, nhân viên nhập prompt sửa trong Chat; AI tiếp tục làm rõ và tạo biểu mẫu mới, biểu mẫu cũ không còn hiệu lực.
  5. Nhân viên bấm `Xác nhận chọn chart` hoặc `Xác nhận đổi chart` trên biểu mẫu mới nhất.
  6. Hệ thống kiểm tra lại chart và phiên vụ việc, áp dụng chart, giữ lịch sử cũ và tạo phạm vi downstream mới.
  7. Màn hình chart/evidence bên ngoài Chat đồng bộ với lựa chọn đã xác nhận.
- **Alternative flow:**
  - 1a. Chart người dùng yêu cầu không thuộc ứng viên AI nhưng tồn tại trong KNIA → hiển thị như chart bình thường → tiếp tục bước 3.
  - 5a. Nhân viên yêu cầu hủy qua Chat → giữ chart cũ → kết thúc không thành công.
- **Exception flow:**
  - 2a. Không tìm thấy chart trong KNIA → yêu cầu kiểm tra mã hoặc tìm lại; AI không tạo chart mới.
  - 6a. Chart, KNIA hoặc vụ việc đã thay đổi hoặc lưu lỗi → không áp dụng; AI tạo lại biểu mẫu từ dữ liệu hiện tại.
- **Postcondition:** Có một chart đang áp dụng và màn hình chính dùng cùng chart; hoặc không thay đổi.
- **Business rules:** BR-11; BR-30; BR-31; BR-43; BR-80; BR-85; BR-86; BR-87; BR-88; BR-89; BR-205; BR-206; BR-207; BR-208; BR-209; BR-210; BR-211; BR-227; BR-228; BR-229; BR-230; BR-231; BR-232; BR-233; BR-234; BR-235; BR-236; BR-237; BR-238; BR-239; BR-247; BR-248; BR-249; BR-284.
- **NFR:** Lưu mã, phiên bản, nguồn KNIA, biểu mẫu xác nhận và người thao tác.
- **Open issues:** Chưa chốt có cho bỏ chart hiện hành mà chưa chọn chart thay thế hay không.
- **Traceability:** IA `Tương tác với AI Chat / Yêu cầu và thực hiện thao tác nghiệp vụ`; Flow `flow-ai-chat-actions`; màn `SCR-CASE-DETAIL`; related UC `UC-07; UC-08; UC-23; UC-39; UC-40`.

## UC-53 · Quản lý evidence qua AI Chat

- **Mục tiêu:** Thêm, sửa, loại trừ hoặc khôi phục một hoặc nhiều evidence của chart hiện hành qua Chat.
- **Primary actor:** Nhân viên bảo hiểm phụ trách.
- **Secondary actor:** AI Chat; kho video/evidence.
- **Stakeholders & lợi ích:** Nhân viên cần evidence đúng; reviewer cần nguồn, phiên bản và lịch sử trạng thái.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal.
- **Precondition:** Vụ việc đang xử lý, có chart hiện hành và video liên quan.
- **Trigger:** Nhân viên mô tả một hoặc nhiều evidence hoặc yêu cầu sửa/loại trừ/khôi phục evidence.
- **Đảm bảo tối thiểu:** Evidence hiện hành không bị ghi đè hoặc xóa cứng khi chưa xác nhận hay lưu lỗi.
- **Đảm bảo khi thành công:** Danh sách evidence mới, phiên sửa hoặc trạng thái mới được lưu và đồng bộ ngoài Chat.
- **Main flow:**
  1. Nhân viên mô tả tự nhiên một hoặc nhiều thao tác và evidence, ví dụ các tình tiết và giây xảy ra.
  2. AI xác định danh sách thao tác và evidence đích; nếu có nhiều kết quả khớp, AI hỏi người dùng chọn hoặc mô tả thêm cho từng evidence.
  3. AI điền nguồn, lập luận, `range`, `moment`, keyframe và độ tin cậy từ dữ liệu xác định được; AI tiếp tục hỏi trong Chat đối với các trường bắt buộc chưa xác định.
  4. AI tạo biểu mẫu xác nhận evidence chỉ đọc, cho phép xem video tại mốc và mở rộng timeline để kiểm tra nhưng không sửa trực tiếp dữ liệu.
  5. Nếu muốn thay đổi lập luận, nguồn, `range`, `moment` hoặc thao tác của một hay nhiều evidence, nhân viên nhập prompt sửa trong Chat; AI hỏi bổ sung khi cần và tạo biểu mẫu mới, biểu mẫu cũ không còn hiệu lực.
  6. Nhân viên bấm nút xác nhận thao tác thêm, cập nhật, loại trừ hoặc khôi phục cho danh sách evidence trên biểu mẫu mới nhất.
  7. Hệ thống kiểm tra nguồn, mốc, phiên chart và dữ liệu bắt buộc, lưu thay đổi, giữ lịch sử và đồng bộ màn evidence.
- **Alternative flow:**
  - 3a. AI không tính được độ tin cậy → hiển thị `Không xác định` → tiếp tục bước 4.
  - 5a. Nhân viên yêu cầu đổi nguồn camera qua Chat → hệ thống đánh giá lại `range`, `moment`, keyframe và độ tin cậy → tạo biểu mẫu mới.
  - 6a. Loại trừ một hoặc nhiều evidence → chỉ đổi trạng thái sử dụng, giữ nội dung và lịch sử của từng evidence.
  - 6b. Khôi phục evidence → đưa evidence lại vào bộ đang sử dụng sau xác nhận.
  - 6c. Nhân viên yêu cầu hủy qua Chat → giữ evidence hiện hành → kết thúc không thành công.
- **Exception flow:**
  - 3b. Không xác định được nguồn, lập luận, `range` hoặc `moment` → không cho xác nhận, hỏi người dùng bổ sung.
  - 7a. Evidence thuộc phiên chart cũ, dữ liệu đổi hoặc lưu lỗi → không áp dụng; AI tạo lại biểu mẫu xác nhận.
- **Postcondition:** Bộ evidence hiện hành thay đổi có lịch sử hoặc giữ nguyên.
- **Business rules:** BR-32; BR-42; BR-72; BR-97; BR-98; BR-99; BR-100; BR-101; BR-102; BR-226; BR-227; BR-228; BR-229; BR-230; BR-231; BR-232; BR-233; BR-234; BR-235; BR-236; BR-237; BR-238; BR-239; BR-250; BR-251; BR-252; BR-253; BR-254; BR-255; BR-284; BR-286.
- **NFR:** Biểu mẫu thu gọn phải xem nhanh; phần mở rộng phải cho kiểm tra video/mốc mà không mất ngữ cảnh Chat.
- **Open issues:** Không có.
- **Traceability:** IA `Tương tác với AI Chat / Yêu cầu và thực hiện thao tác nghiệp vụ`; Flow `flow-ai-chat-actions`; màn `SCR-CASE-DETAIL`; related UC `UC-09; UC-23; UC-37; UC-41`.

## UC-54 · Quản lý yếu tố điều chỉnh qua AI Chat

- **Mục tiêu:** Thêm, sửa, đồng thuận, loại trừ hoặc khôi phục một hoặc nhiều yếu tố điều chỉnh qua Chat.
- **Primary actor:** Nhân viên bảo hiểm phụ trách.
- **Secondary actor:** AI Chat; thư viện KNIA; hệ thống tính tỷ lệ.
- **Stakeholders & lợi ích:** Nhân viên cần yếu tố có căn cứ; reviewer cần tác động `%p` và lịch sử quyết định.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal.
- **Precondition:** Vụ việc đang xử lý, có chart và bộ evidence hiện hành.
- **Trigger:** Nhân viên mô tả thao tác cho một hoặc nhiều yếu tố hoặc chọn chip thao tác.
- **Đảm bảo tối thiểu:** Bộ yếu tố và tỷ lệ hiện hành giữ nguyên khi chưa xác nhận hoặc lưu lỗi.
- **Đảm bảo khi thành công:** Danh sách yếu tố có phiên/trạng thái mới; tỷ lệ được tính lại từ các yếu tố chuyển sang `Agreed`.
- **Main flow:**
  1. Nhân viên mô tả một hoặc nhiều yếu tố, bên ảnh hưởng, thao tác hoặc kết quả mong muốn bằng Chat.
  2. AI tìm danh sách yếu tố và mức `%p` trong KNIA cùng evidence liên quan; AI hỏi người dùng cho đến khi xác định rõ từng yếu tố, bên ảnh hưởng, thao tác và dữ liệu bắt buộc.
  3. AI tạo một biểu mẫu xác nhận tổng hợp chỉ đọc gồm danh sách yếu tố, điều kiện KNIA, căn cứ, điểm quy về khách hàng, trạng thái trước/sau và tác động tỷ lệ trước/sau; biểu mẫu chỉ có một hành động xác nhận cho toàn bộ danh sách.
  4. Nếu muốn sửa yếu tố, trạng thái, căn cứ hoặc thao tác của một hay nhiều yếu tố, nhân viên nhập prompt sửa trong Chat; AI hỏi bổ sung nếu cần và tạo biểu mẫu mới, biểu mẫu cũ không còn hiệu lực.
  5. Nhân viên bấm nút xác nhận duy nhất trên biểu mẫu mới nhất để áp dụng toàn bộ danh sách thao tác `Thêm ở Pending`, `Thêm và đồng thuận`, `Đồng thuận`, `Loại trừ` hoặc `Khôi phục`.
  6. Hệ thống kiểm tra phiên chart/evidence và rule KNIA, lưu trạng thái/phiên mới, tính lại tỷ lệ nếu cần và đồng bộ lane/tỷ lệ ngoài Chat.
- **Alternative flow:**
  - 2a. Không có yếu tố KNIA phù hợp → báo không tìm thấy, cho bổ sung lập luận/evidence hoặc tìm lại; không tạo yếu tố/điểm mới.
  - 2a. Nhân viên yêu cầu `Đồng thuận tất cả` → AI tạo biểu mẫu tổng hợp các yếu tố `Pending` và yêu cầu xác nhận hàng loạt.
  - 2b. Nhân viên nhập câu lệnh xử lý nhiều yếu tố → AI làm rõ phạm vi rồi tạo biểu mẫu tổng hợp; câu lệnh không tự áp dụng.
  - 5a. Khôi phục yếu tố `Excluded` → biểu mẫu xác nhận phải nêu trạng thái đích là `Pending` hoặc `Agreed`.
  - 5b. Nhân viên yêu cầu hủy qua Chat → giữ bộ yếu tố và tỷ lệ cũ.
- **Exception flow:**
  - 2b. Mức `%p` không thuộc KNIA hoặc thiếu căn cứ bắt buộc → không cho xác nhận.
  - 6a. Phiên chart/evidence thay đổi, thiếu quyền hoặc lưu lỗi → không áp dụng; AI tạo lại biểu mẫu xác nhận.
- **Postcondition:** Bộ yếu tố và tỷ lệ hiện hành được cập nhật có lịch sử hoặc giữ nguyên.
- **Business rules:** BR-13; BR-14; BR-15; BR-16; BR-17; BR-18; BR-19; BR-20; BR-21; BR-116; BR-201; BR-202; BR-203; BR-204; BR-217; BR-218; BR-219; BR-220; BR-227; BR-228; BR-229; BR-230; BR-231; BR-232; BR-233; BR-234; BR-235; BR-236; BR-237; BR-238; BR-239; BR-256; BR-257; BR-258; BR-259; BR-260; BR-261; BR-262; BR-282; BR-284; BR-287; BR-288.
- **NFR:** Lưu nguồn KNIA, evidence, người xác nhận, thời điểm, giá trị trước/sau và quan hệ phiên bản.
- **Open issues:** Chưa chốt `Đồng thuận tất cả` là giao dịch toàn bộ hay áp dụng phần hợp lệ khi có yếu tố không đủ điều kiện.
- **Traceability:** IA `Tương tác với AI Chat / Yêu cầu và thực hiện thao tác nghiệp vụ`; Flow `flow-ai-chat-actions`; màn `SCR-CASE-DETAIL`; related UC `UC-14; UC-23; UC-38; UC-42`.


## UC-56 · Dùng gợi ý nhanh theo ngữ cảnh

- **Mục tiêu:** Khởi tạo nhanh câu hỏi hoặc thao tác AI phù hợp với màn hình và bước xử lý hiện tại.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** AI Chat; dữ liệu ngữ cảnh của màn hình.
- **Stakeholders & lợi ích:** Nhân viên cần biết có thể hỏi hoặc làm gì tiếp; doanh nghiệp cần tránh gợi ý thao tác sai trạng thái.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** Subfunction.
- **Precondition:** AI Chat khả dụng và người dùng đang ở một màn hình có ngữ cảnh nghiệp vụ.
- **Trigger:** Hệ thống hiển thị chip gợi ý hoặc người dùng đổi màn/bước xử lý.
- **Đảm bảo tối thiểu:** Bấm chip không tự thay đổi dữ liệu nghiệp vụ.
- **Đảm bảo khi thành công:** Câu hỏi được gửi hoặc UC thao tác tương ứng được khởi tạo đúng ngữ cảnh.
- **Main flow:**
  1. Hệ thống xác định màn hình, bước, trạng thái vụ việc và dữ liệu còn thiếu.
  2. Hệ thống hiển thị chip câu hỏi và chip thao tác hợp lệ theo ngữ cảnh.
  3. Nhân viên chọn một chip.
  4. Nếu là chip câu hỏi, hệ thống gửi câu hỏi tới UC-23; nếu là chip thao tác, hệ thống mở UC tương ứng để AI làm rõ yêu cầu và thu thập dữ liệu còn thiếu trước khi tạo biểu mẫu xác nhận.
  5. Sau khi người dùng đổi màn/bước hoặc xác nhận thay đổi, hệ thống tính lại danh sách gợi ý.
- **Alternative flow:** 3a. Nhân viên không dùng chip → nhập câu hỏi/yêu cầu tự nhiên → chuyển UC phù hợp.
- **Exception flow:** 1a. Không có gợi ý hợp lệ → không hiển thị chip thao tác; người dùng vẫn được nhập Chat tự nhiên.
- **Postcondition:** Một câu hỏi hoặc UC thao tác được khởi tạo; dữ liệu chưa thay đổi nếu chưa xác nhận.
- **Business rules:** BR-227; BR-237; BR-238; BR-275; BR-283.
- **NFR:** Chip câu hỏi và chip thao tác phải phân biệt được bằng nhãn/biểu tượng, không chỉ bằng màu.
- **Open issues:** Không có.
- **Traceability:** IA `Tương tác với AI Chat / Yêu cầu và thực hiện thao tác nghiệp vụ`; Flow `flow-ai-chat-actions`; màn `SCR-CASE-DETAIL`; related UC `UC-23; UC-50–UC-54`.
