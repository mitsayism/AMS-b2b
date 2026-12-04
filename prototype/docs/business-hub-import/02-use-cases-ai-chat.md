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
  1. Nhân viên mô tả vụ việc tự nhiên, nhập trực tiếp trên card hoặc đính kèm video.
  2. Hệ thống tra cứu mã hợp đồng, tự điền biển số và tên khách hàng, kiểm tra trường bắt buộc và trạng thái video.
  3. Trong lúc video tải/xử lý, AI tạo tóm tắt riêng từng video và tóm tắt tổng hợp từ các video đã sẵn sàng.
  4. AI tạo card bản nháp, phân biệt dữ liệu người dùng nhập, dữ liệu tự điền và nội dung AI đề xuất; trường thiếu được hỏi lại kèm gợi ý trả lời.
  5. Nhân viên sửa bằng card hoặc Chat; mỗi lần sửa tạo card mới và card cũ không còn xác nhận được.
  6. Hệ thống cảnh báo vụ việc nghi trùng nếu có và yêu cầu xác nhận tiếp tục.
  7. Nhân viên bấm `Xác nhận tạo` trên card mới nhất.
  8. Hệ thống kiểm tra lại dữ liệu, tạo vụ việc trực tiếp, ghi nhật ký và đồng bộ màn hình vụ việc.
- **Alternative flow:**
  - 3a. AI không tạo được tóm tắt → nhân viên nhập tóm tắt thủ công → tiếp tục bước 4.
  - 4a. Nhân viên chọn `Để xử lý sau` cho dữ liệu tùy chọn → card giữ trường trống → tiếp tục bước 5.
  - 6a. Nhân viên không chấp nhận cảnh báo trùng → hủy bản nháp → kết thúc không thành công.
  - 7a. Nhân viên hủy bản nháp → không tạo vụ việc → kết thúc không thành công.
- **Exception flow:**
  - 2a. Mã hợp đồng không tìm thấy hoặc dữ liệu bắt buộc thiếu → hỏi lại, không cho xác nhận, quay lại bước 1.
  - 3b. Chưa có video `Sẵn sàng` → giữ card ở trạng thái chưa thể xác nhận, quay lại bước 1.
  - 8a. Dữ liệu thay đổi hoặc lưu lỗi → giữ bản nháp, không tạo vụ việc và cho thử lại.
- **Postcondition:** Vụ việc mới tồn tại và màn hình chính hiển thị cùng dữ liệu đã xác nhận; hoặc không có thay đổi.
- **Business rules:** BR-22; BR-25; BR-26; BR-29; BR-57; BR-58; BR-63; BR-64; BR-66; BR-227; BR-228; BR-230; BR-231; BR-232; BR-233; BR-234; BR-235; BR-236; BR-237; BR-238; BR-239; BR-240; BR-241; BR-242; BR-243.
- **NFR:** Hiển thị tiến trình video và AI; lưu nguồn dữ liệu, card đã xác nhận, người xác nhận và thời điểm.
- **Open issues:** Phạm vi thời gian dùng để xác định vụ việc nghi trùng chưa được phê duyệt.
- **Traceability:** UC-02; UC-23; UC-29; IA/Flow/Screen TBD.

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
- **Đảm bảo khi thành công:** Chỉ các trường còn trong card xác nhận được cập nhật; lịch sử giữ giá trị trước/sau.
- **Main flow:**
  1. Nhân viên mô tả các thay đổi bằng Chat hoặc sửa trực tiếp trên card.
  2. Hệ thống xác định trường được phép sửa và tạo card giá trị hiện tại → giá trị mới.
  3. Nếu đổi mã hợp đồng, hệ thống tra cứu lại và hiển thị đồng thời biển số, tên khách hàng trước/sau; hai trường tự điền không sửa độc lập.
  4. Nhân viên sửa tiếp, loại từng trường khỏi bản nháp hoặc trả lời câu hỏi còn thiếu.
  5. Nhân viên xác nhận cập nhật trên card mới nhất.
  6. Hệ thống kiểm tra lại phiên bản, lưu các trường được xác nhận, ghi nhật ký và đồng bộ màn hình vụ việc.
  7. Nếu summary thay đổi, Chat hỏi riêng `Chạy lại phân tích` hoặc `Để sau`; không tự chạy lại.
- **Alternative flow:**
  - 1a. Yêu cầu thay video → chuyển UC-29/UC-03 → kết thúc UC này.
  - 4a. Nhân viên hủy bản nháp → giữ dữ liệu cũ → kết thúc không thành công.
  - 7a. Nhân viên chọn chạy lại → chuyển UC-06, UC-41 hoặc UC-42 theo bước bị ảnh hưởng.
- **Exception flow:**
  - 2a. Vụ việc đã kết thúc/khóa hoặc trường không được sửa → từ chối thao tác, không tạo card có thể xác nhận.
  - 3a. Mã hợp đồng mới không tra cứu được → không cho xác nhận thay đổi mã hợp đồng.
  - 6a. Phiên bản đã thay đổi hoặc lưu lỗi → không ghi đè, tạo lại card từ dữ liệu hiện tại.
- **Postcondition:** Vụ việc và màn hình chính có phiên thông tin mới hoặc giữ nguyên.
- **Business rules:** BR-221; BR-222; BR-223; BR-227; BR-228; BR-229; BR-230; BR-231; BR-232; BR-233; BR-234; BR-235; BR-236; BR-237; BR-238; BR-239; BR-244; BR-245; BR-246.
- **NFR:** Ghi người sửa, thời điểm, giá trị trước/sau và lựa chọn chạy lại AI.
- **Open issues:** Ảnh hưởng của thay đổi thời gian, địa điểm và mã hợp đồng đến dữ liệu export sẽ rà khi nghiệp vụ export được chốt.
- **Traceability:** UC-03; UC-06; UC-23; UC-46; IA/Flow/Screen TBD.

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
  2. Hệ thống tìm chart trong KNIA; khi có nhiều kết quả, Chat yêu cầu người dùng chọn một chart.
  3. Nếu chọn lần đầu, card hiển thị chart, điều kiện, nguồn và tỷ lệ cơ sở; nếu đổi chart, card hiển thị chart/tỷ lệ trước–sau và ảnh hưởng đến evidence, yếu tố, tỷ lệ.
  4. Nhân viên yêu cầu AI sửa lựa chọn hoặc xác nhận card mới nhất.
  5. Hệ thống kiểm tra lại chart và phiên vụ việc, áp dụng chart, giữ lịch sử cũ và tạo phạm vi downstream mới.
  6. Màn hình chart/evidence bên ngoài Chat đồng bộ với lựa chọn đã xác nhận.
- **Alternative flow:**
  - 1a. Chart người dùng yêu cầu không thuộc ứng viên AI nhưng tồn tại trong KNIA → hiển thị như chart bình thường → tiếp tục bước 3.
  - 4a. Nhân viên hủy bản nháp → giữ chart cũ → kết thúc không thành công.
- **Exception flow:**
  - 2a. Không tìm thấy chart trong KNIA → yêu cầu kiểm tra mã hoặc tìm lại; AI không tạo chart mới.
  - 5a. Chart/KNIA/vụ việc đã thay đổi hoặc lưu lỗi → không áp dụng và tạo lại card từ dữ liệu hiện tại.
- **Postcondition:** Có một chart đang áp dụng và màn hình chính dùng cùng chart; hoặc không thay đổi.
- **Business rules:** BR-11; BR-30; BR-31; BR-43; BR-80; BR-85; BR-86; BR-87; BR-88; BR-89; BR-205; BR-206; BR-207; BR-208; BR-209; BR-210; BR-211; BR-227; BR-228; BR-229; BR-230; BR-231; BR-232; BR-233; BR-234; BR-235; BR-236; BR-237; BR-238; BR-239; BR-247; BR-248; BR-249.
- **NFR:** Lưu mã, phiên bản, nguồn KNIA, card xác nhận và người thao tác.
- **Open issues:** Chưa chốt có cho bỏ chart hiện hành mà chưa chọn chart thay thế hay không.
- **Traceability:** UC-07; UC-08; UC-23; UC-39; UC-40; IA/Flow/Screen TBD.

## UC-53 · Quản lý evidence qua AI Chat

- **Mục tiêu:** Thêm, sửa, loại trừ hoặc khôi phục evidence của chart hiện hành qua Chat.
- **Primary actor:** Nhân viên bảo hiểm phụ trách.
- **Secondary actor:** AI Chat; kho video/evidence.
- **Stakeholders & lợi ích:** Nhân viên cần evidence đúng; reviewer cần nguồn, phiên bản và lịch sử trạng thái.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal.
- **Precondition:** Vụ việc đang xử lý, có chart hiện hành và video liên quan.
- **Trigger:** Nhân viên mô tả evidence hoặc yêu cầu sửa/loại trừ/khôi phục evidence.
- **Đảm bảo tối thiểu:** Evidence hiện hành không bị ghi đè hoặc xóa cứng khi chưa xác nhận hay lưu lỗi.
- **Đảm bảo khi thành công:** Evidence mới, phiên sửa hoặc trạng thái mới được lưu và đồng bộ ngoài Chat.
- **Main flow:**
  1. Nhân viên mô tả tự nhiên thao tác và evidence, ví dụ tình tiết và giây xảy ra.
  2. Hệ thống xác định evidence đích; nếu có nhiều kết quả khớp, Chat hiển thị keyframe, nguồn, moment, lập luận và trạng thái để người dùng chọn một evidence.
  3. AI tự điền nguồn, lập luận, `range`, `moment`, keyframe và độ tin cậy từ dữ liệu xác định được; trường chưa xác định được hỏi lại.
  4. Card evidence cho phép xem video tại mốc, mở rộng timeline và sửa lập luận, nguồn, `range`, `moment`; độ tin cậy không được sửa.
  5. Nhân viên yêu cầu AI sửa, sửa trực tiếp hoặc chọn thao tác thêm/cập nhật/loại trừ/khôi phục.
  6. AI tạo card phiên bản mới; nhân viên xác nhận card mới nhất.
  7. Hệ thống kiểm tra nguồn, mốc, phiên chart và dữ liệu bắt buộc, lưu thay đổi, giữ lịch sử và đồng bộ màn evidence.
- **Alternative flow:**
  - 3a. AI không tính được độ tin cậy → hiển thị `Không xác định` → tiếp tục bước 4.
  - 4a. Nhân viên đổi nguồn camera → hệ thống đánh giá lại `range`, `moment`, keyframe và độ tin cậy → quay lại bước 4.
  - 5a. Loại trừ evidence → chỉ đổi trạng thái sử dụng, giữ nội dung và lịch sử.
  - 5b. Khôi phục evidence → đưa evidence lại vào bộ đang sử dụng sau xác nhận.
  - 6a. Nhân viên hủy bản nháp → giữ evidence hiện hành → kết thúc không thành công.
- **Exception flow:**
  - 3b. Không xác định được nguồn, lập luận, `range` hoặc `moment` → không cho xác nhận, hỏi người dùng bổ sung.
  - 7a. Evidence thuộc phiên chart cũ, dữ liệu đổi hoặc lưu lỗi → không áp dụng và tạo lại card.
- **Postcondition:** Bộ evidence hiện hành thay đổi có lịch sử hoặc giữ nguyên.
- **Business rules:** BR-32; BR-42; BR-72; BR-97; BR-98; BR-99; BR-100; BR-101; BR-102; BR-226; BR-227; BR-228; BR-229; BR-230; BR-231; BR-232; BR-233; BR-234; BR-235; BR-236; BR-237; BR-238; BR-239; BR-250; BR-251; BR-252; BR-253; BR-254; BR-255.
- **NFR:** Card thu gọn phải xem nhanh; card mở rộng phải cho kiểm tra video/mốc mà không mất ngữ cảnh Chat.
- **Open issues:** Không có.
- **Traceability:** UC-09; UC-23; UC-37; UC-41; IA/Flow/Screen TBD.

## UC-54 · Quản lý yếu tố điều chỉnh qua AI Chat

- **Mục tiêu:** Thêm, sửa, đồng thuận, loại trừ hoặc khôi phục yếu tố điều chỉnh qua Chat.
- **Primary actor:** Nhân viên bảo hiểm phụ trách.
- **Secondary actor:** AI Chat; thư viện KNIA; hệ thống tính tỷ lệ.
- **Stakeholders & lợi ích:** Nhân viên cần yếu tố có căn cứ; reviewer cần tác động `%p` và lịch sử quyết định.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal.
- **Precondition:** Vụ việc đang xử lý, có chart và bộ evidence hiện hành.
- **Trigger:** Nhân viên mô tả thao tác yếu tố hoặc chọn chip thao tác.
- **Đảm bảo tối thiểu:** Bộ yếu tố và tỷ lệ hiện hành giữ nguyên khi chưa xác nhận hoặc lưu lỗi.
- **Đảm bảo khi thành công:** Yếu tố có phiên/trạng thái mới; tỷ lệ được tính lại nếu trạng thái mới là `Agreed`.
- **Main flow:**
  1. Nhân viên mô tả yếu tố, bên ảnh hưởng, thao tác hoặc kết quả mong muốn bằng Chat.
  2. Hệ thống tìm yếu tố/mức `%p` trong KNIA và evidence liên quan; khi có nhiều kết quả, người dùng chọn yếu tố đích.
  3. AI tạo card gồm yếu tố, điều kiện KNIA, căn cứ, điểm quy về khách hàng, trạng thái trước/sau và tác động tỷ lệ trước/sau.
  4. Nhân viên yêu cầu AI sửa, sửa dữ liệu được phép hoặc chọn `Thêm ở Pending`, `Thêm và đồng thuận`, `Đồng thuận`, `Loại trừ`, `Khôi phục`.
  5. AI tạo card mới; nhân viên xác nhận card mới nhất.
  6. Hệ thống kiểm tra phiên chart/evidence và rule KNIA, lưu trạng thái/phiên mới, tính lại tỷ lệ nếu cần và đồng bộ lane/tỷ lệ ngoài Chat.
- **Alternative flow:**
  - 2a. Không có yếu tố KNIA phù hợp → báo không tìm thấy, cho bổ sung lập luận/evidence hoặc tìm lại; không tạo yếu tố/điểm mới.
  - 4a. Nhân viên yêu cầu `Đồng thuận tất cả` → hệ thống tạo card tổng hợp các yếu tố `Pending` và yêu cầu xác nhận hàng loạt.
  - 4b. Nhân viên nhập câu lệnh xử lý nhiều yếu tố → AI tạo card tổng hợp; câu lệnh không tự áp dụng.
  - 4c. Khôi phục yếu tố `Excluded` → người dùng chọn về `Pending` hoặc `Agreed`.
  - 5a. Nhân viên hủy bản nháp → giữ bộ yếu tố và tỷ lệ cũ.
- **Exception flow:**
  - 2b. Mức `%p` không thuộc KNIA hoặc thiếu căn cứ bắt buộc → không cho xác nhận.
  - 6a. Phiên chart/evidence thay đổi, thiếu quyền hoặc lưu lỗi → không áp dụng và tạo lại card.
- **Postcondition:** Bộ yếu tố và tỷ lệ hiện hành được cập nhật có lịch sử hoặc giữ nguyên.
- **Business rules:** BR-13; BR-14; BR-15; BR-16; BR-17; BR-18; BR-19; BR-20; BR-21; BR-116; BR-201; BR-202; BR-203; BR-204; BR-217; BR-218; BR-219; BR-220; BR-227; BR-228; BR-229; BR-230; BR-231; BR-232; BR-233; BR-234; BR-235; BR-236; BR-237; BR-238; BR-239; BR-256; BR-257; BR-258; BR-259; BR-260; BR-261; BR-262; BR-282.
- **NFR:** Lưu nguồn KNIA, evidence, người xác nhận, thời điểm, giá trị trước/sau và quan hệ phiên bản.
- **Open issues:** Chưa chốt `Đồng thuận tất cả` là giao dịch toàn bộ hay áp dụng phần hợp lệ khi có yếu tố không đủ điều kiện.
- **Traceability:** UC-14; UC-23; UC-38; UC-42; IA/Flow/Screen TBD.

## UC-55 · Xác nhận tỷ lệ lỗi qua AI Chat

- **Mục tiêu:** Tính, điều chỉnh và xác nhận tỷ lệ lỗi cuối trực tiếp trong Chat.
- **Primary actor:** Nhân viên bảo hiểm phụ trách hoặc điều tra viên có thẩm quyền.
- **Secondary actor:** AI Chat; hệ thống tính tỷ lệ.
- **Stakeholders & lợi ích:** Người xác nhận cần phép tính rõ; doanh nghiệp cần snapshot quyết định; khách hàng cần tỷ lệ cuối có căn cứ.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal.
- **Precondition:** Có chart đang áp dụng, ít nhất một evidence được chọn và bộ yếu tố hiện hành.
- **Trigger:** Người dùng yêu cầu AI tính/đề xuất tỷ lệ hoặc chọn chip thao tác tỷ lệ.
- **Đảm bảo tối thiểu:** Tỷ lệ cuối hiện hành giữ nguyên nếu card bị hủy, lỗi hoặc chưa xác nhận.
- **Đảm bảo khi thành công:** Tỷ lệ lỗi cuối được xác nhận và áp dụng trực tiếp từ card Chat, có snapshot đầy đủ.
- **Main flow:**
  1. Hệ thống lấy chart, tỷ lệ cơ sở, evidence và các yếu tố `Agreed` của phiên hiện hành.
  2. AI tạo card gồm chart, tỷ lệ cơ sở, từng yếu tố/căn cứ, tổng điểm, `Kết quả tính từ yếu tố` và `Tỷ lệ cuối sẽ áp dụng`; card ghi rõ chưa được xác nhận.
  3. Chat hướng dẫn người dùng xác nhận hoặc trả lời tỷ lệ khách hàng mong muốn kèm lý do khi không đồng ý.
  4. Nếu người dùng yêu cầu thay đổi, AI tính tỷ lệ đối phương để tổng bằng 100%, giữ kết quả tính ban đầu và tạo card mới với tỷ lệ/lý do mới.
  5. Nhân viên bấm hành động xác nhận tỷ lệ trên card mới nhất.
  6. Hệ thống kiểm tra lại phiên chart/evidence/yếu tố, lưu tỷ lệ cuối và snapshot, rồi đồng bộ màn hình tỷ lệ.
- **Alternative flow:**
  - 3a. Người dùng đồng ý kết quả tính → xác nhận card đầu tiên → tiếp tục bước 6.
  - 3b. Người dùng muốn thay yếu tố → chuyển UC-54 → tạo lại card tỷ lệ từ dữ liệu mới.
  - 5a. Người dùng hủy card → giữ tỷ lệ hiện hành.
- **Exception flow:**
  - 1a. Không còn evidence được chọn hoặc chart không hợp lệ → không tạo card có thể xác nhận.
  - 4a. Tỷ lệ mới khác kết quả tính nhưng thiếu lý do → hỏi lại và không cho xác nhận.
  - 6a. Phiên dữ liệu đã đổi hoặc phép tính/lưu lỗi → không áp dụng, giữ tỷ lệ cũ và tạo lại card.
- **Postcondition:** Tỷ lệ lỗi cuối mới được áp dụng và màn hình chính hiển thị cùng snapshot; hoặc không thay đổi.
- **Business rules:** BR-12; BR-13; BR-14; BR-15; BR-16; BR-17; BR-18; BR-19; BR-42; BR-117; BR-118; BR-119; BR-120; BR-121; BR-122; BR-123; BR-124; BR-170; BR-175; BR-227; BR-228; BR-229; BR-230; BR-231; BR-232; BR-233; BR-234; BR-235; BR-236; BR-237; BR-238; BR-239; BR-263; BR-264; BR-265; BR-266; BR-267.
- **NFR:** Card phải phân biệt kết quả AI và quyết định người dùng; lưu người xác nhận, thời điểm và lịch sử card.
- **Open issues:** Không có.
- **Traceability:** UC-14; UC-18; UC-23; IA/Flow/Screen TBD.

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
  4. Nếu là chip câu hỏi, hệ thống gửi ngay câu hỏi tới UC-23; nếu là chip thao tác, hệ thống mở UC thao tác và tạo bản nháp đầu tiên.
  5. Sau khi người dùng đổi màn/bước hoặc xác nhận thay đổi, hệ thống tính lại danh sách gợi ý.
- **Alternative flow:** 3a. Nhân viên không dùng chip → nhập câu hỏi/yêu cầu tự nhiên → chuyển UC phù hợp.
- **Exception flow:** 1a. Không có gợi ý hợp lệ → không hiển thị chip thao tác; người dùng vẫn được nhập Chat tự nhiên.
- **Postcondition:** Một câu hỏi hoặc UC thao tác được khởi tạo; dữ liệu chưa thay đổi nếu chưa xác nhận.
- **Business rules:** BR-227; BR-237; BR-238; BR-275; BR-283.
- **NFR:** Chip câu hỏi và chip thao tác phải phân biệt được bằng nhãn/biểu tượng, không chỉ bằng màu.
- **Open issues:** Không có.
- **Traceability:** UC-23; UC-50–UC-55; IA/Flow/Screen TBD.
