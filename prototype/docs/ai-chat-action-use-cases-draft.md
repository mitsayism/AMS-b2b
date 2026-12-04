# AMS B2B · Use Case thao tác qua AI Chat (bản dự thảo)

**Ngày lập:** 04/12/2026  
**Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.  
**Trạng thái:** Dự thảo tài liệu; chưa cập nhật Business Hub, IA, Flow, BR hay prototype.

## Ranh giới và quan hệ

`UC-23` chỉ dành cho hỏi đáp, giải thích và so sánh bằng lời; không thay đổi dữ liệu. Khi người dùng yêu cầu thao tác, AI Chat chuyển sang UC tương ứng dưới đây. Mỗi UC là một mục tiêu theo đối tượng nghiệp vụ, có kiểm tra dữ liệu hiện tại, bản nháp trước/sau, xác nhận rõ ràng, lưu thay đổi và lịch sử. Hủy bản nháp kết thúc mà không đổi dữ liệu. Loại trừ dữ liệu đã lưu là một thao tác riêng trong UC của evidence/yếu tố; không xóa cứng.

Các UC-50–55 là **ID dự thảo**: đã kiểm tra catalog Business Hub hiện có (cao nhất UC-48; UC-49 đã loại). Chỉ đưa vào hệ thống sau khi duyệt nội dung và đối chiếu ID lần cuối. `UC-29` vẫn sở hữu tải video qua Chat; `UC-14` vẫn sở hữu xác nhận tỷ lệ lỗi cuối. AI không tự chốt tỷ lệ.

| Đối tượng | UC Chat mới | UC nghiệp vụ hiện có |
|---|---|---|
| Hồ sơ mới | UC-50 | UC-02 |
| Thông tin vụ việc | UC-51 | UC-46 |
| Chart | UC-52 | UC-07, UC-40 |
| Evidence | UC-53 | UC-09, UC-37 |
| Yếu tố điều chỉnh | UC-54 | UC-14, UC-38, UC-42 |
| Tỷ lệ đề xuất | UC-55 | UC-14 |
| Video | UC-29 hiện có | UC-03 |

## UC-50 · Tạo vụ việc qua AI Chat

- **Mục tiêu:** Nhân viên tạo một vụ việc mới từ thông tin trao đổi trên Chat.
- **Primary actor:** Nhân viên bảo hiểm.
- **Secondary actor:** AI Chat; hệ thống tra cứu hợp đồng, lưu trữ video và quản lý vụ việc.
- **Stakeholders & lợi ích:** Nhân viên cần nhập nhanh; khách hàng cần thông tin chính xác; reviewer cần truy vết nguồn nhập.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal.
- **Precondition:** Nhân viên đã đăng nhập; chưa có vụ việc được tạo từ yêu cầu này.
- **Trigger:** Nhân viên yêu cầu tạo vụ việc trong Chat.
- **Đảm bảo tối thiểu:** Không tạo hồ sơ khi chưa xác nhận hoặc dữ liệu không hợp lệ; hội thoại và dữ liệu đã nhập vẫn còn để sửa.
- **Đảm bảo khi thành công:** Một hồ sơ mới được tạo theo UC-02, có mã vụ việc tự sinh, người xác nhận và nguồn dữ liệu.
- **Main flow:**
  1. Nhân viên cung cấp mã hợp đồng, thời điểm, địa điểm và video qua Chat hoặc từ dữ liệu đã có trong cuộc trò chuyện.
  2. Hệ thống tra cứu hợp đồng, kiểm tra video và xác định trường còn thiếu.
  3. AI Chat tạo bản nháp hồ sơ, hiển thị thông tin đã xác thực, thông tin AI gợi ý và nguồn tương ứng.
  4. Nhân viên sửa hoặc bổ sung bản nháp, rồi xác nhận tạo vụ việc.
  5. Hệ thống kiểm tra lại điều kiện UC-02 và trạng thái dữ liệu ngay thời điểm xác nhận.
  6. Hệ thống tạo hồ sơ, lưu người xác nhận, thời điểm và bản nháp cuối cùng; trả mã vụ việc.
- **Alternative flow:** 3a. AI tạo tóm tắt từ video → nhân viên sửa hoặc giữ nguyên trước bước 4. 4a. Nhân viên hủy bản nháp → không tạo hồ sơ, kết thúc. 4b. Nhân viên muốn tải video qua Chat → dùng UC-29, rồi quay lại bước 3.
- **Exception flow:** 2a. Không tra được hợp đồng, thiếu trường bắt buộc hoặc không có video hợp lệ → nêu đúng dữ liệu cần bổ sung, quay lại bước 1. 5a. Dữ liệu hợp đồng/video đổi hoặc bị dùng tạo hồ sơ trùng → không tạo, yêu cầu kiểm tra lại. 6a. Lưu lỗi → không báo thành công và không tạo hồ sơ dở dang.
- **Postcondition:** Hồ sơ tồn tại sau xác nhận hoặc không có hồ sơ mới.
- **Business rules:** BR-22, BR-25, BR-26, BR-28, BR-227, BR-228, BR-230; áp dụng toàn bộ điều kiện UC-02.
- **NFR:** Bản nháp phân biệt dữ liệu người nhập, auto-fill và AI gợi ý; giữ lịch sử xác nhận.
- **Open issues:** PO/BA xác nhận có cho tạo vụ việc hoàn toàn qua Chat hay Chat chỉ chuẩn bị nháp để chuyển sang form UC-02; quy tắc phát hiện hồ sơ trùng.
- **Traceability:** UC-02, UC-23, UC-29; IA/Flow/Screen mới: TBD, chưa gắn ID.

## UC-51 · Sửa thông tin vụ việc qua AI Chat

- **Mục tiêu:** Nhân viên cập nhật thông tin của vụ việc đang xử lý qua Chat.
- **Primary actor:** Nhân viên bảo hiểm phụ trách.
- **Secondary actor:** AI Chat; hệ thống quản lý vụ việc.
- **Stakeholders & lợi ích:** Nhân viên cần sửa nhanh; reviewer cần giá trị trước/sau và người sửa.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal.
- **Precondition:** Vụ việc tồn tại, chưa kết thúc và người dùng có quyền sửa.
- **Trigger:** Nhân viên yêu cầu sửa một hoặc nhiều trường trong Chat.
- **Đảm bảo tối thiểu:** Thông tin đã lưu không đổi nếu bản nháp bị hủy, hết hạn hoặc lưu lỗi.
- **Đảm bảo khi thành công:** Chỉ các trường đã xác nhận được cập nhật; nhật ký giữ giá trị cũ và mới.
- **Main flow:**
  1. Nhân viên nêu trường và giá trị muốn thay đổi.
  2. Hệ thống xác định vụ việc, quyền sửa và trường được phép sửa; hỏi lại nếu yêu cầu mơ hồ.
  3. AI Chat hiển thị bản nháp từng trường với giá trị trước/sau và ảnh hưởng đến kết quả hiện có.
  4. Nhân viên sửa bản nháp nếu cần và xác nhận.
  5. Hệ thống kiểm tra lại phiên bản vụ việc và điều kiện UC-46, rồi lưu đúng các trường được xác nhận.
  6. Hệ thống ghi nhật ký; nếu summary thay đổi, đánh dấu kết quả AI cần người dùng chủ động chạy lại.
- **Alternative flow:** 4a. Nhân viên hủy bản nháp → giữ dữ liệu cũ, kết thúc. 3a. Yêu cầu thay video → chuyển UC-29/UC-03; không xử lý như sửa trường văn bản.
- **Exception flow:** 2a. Vụ việc đã kết thúc, trường không được sửa hoặc thiếu quyền → từ chối, không tạo bản nháp áp dụng. 5a. Phiên bản đã đổi hoặc lưu lỗi → không ghi đè; hiển thị dữ liệu mới để tạo lại bản nháp.
- **Postcondition:** Vụ việc có phiên bản thông tin mới hoặc giữ nguyên.
- **Business rules:** BR-221–223, BR-227, BR-228, BR-230; mã vụ việc tự sinh không sửa.
- **NFR:** Hiển thị rõ từng trường đổi; lưu người, thời điểm, giá trị trước/sau.
- **Open issues:** BA xác nhận danh sách trường được sửa qua Chat, nhất là mã hợp đồng và summary; tác động đến báo cáo xuất sau này.
- **Traceability:** UC-46, UC-23; IA/Flow/Screen mới: TBD.

## UC-52 · Chọn hoặc đổi chart qua AI Chat

- **Mục tiêu:** Nhân viên áp dụng chart phù hợp cho vụ việc sau khi xem đề xuất qua Chat.
- **Primary actor:** Nhân viên bảo hiểm phụ trách.
- **Secondary actor:** AI Chat; thư viện KNIA.
- **Stakeholders & lợi ích:** Nhân viên cần chọn đúng chart; reviewer cần biết tác động đến evidence, yếu tố và tỷ lệ.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal.
- **Precondition:** Vụ việc đang xử lý; chart được yêu cầu có trong KNIA đang dùng.
- **Trigger:** Nhân viên yêu cầu chọn hoặc đổi chart trong Chat.
- **Đảm bảo tối thiểu:** Chart đang áp dụng và kết quả phụ thuộc giữ nguyên khi chưa xác nhận.
- **Đảm bảo khi thành công:** Chart mới được áp dụng theo UC-07/UC-40, chart cũ giữ lịch sử và downstream được đánh dấu cần rà.
- **Main flow:**
  1. Nhân viên nêu chart muốn chọn hoặc mô tả tình huống cần tìm.
  2. Hệ thống xác định các chart KNIA phù hợp và hiện mã, điều kiện, tỷ lệ cơ sở, nguồn.
  3. AI Chat tạo bản nháp lựa chọn, so sánh chart hiện tại với chart mới và nêu evidence/yếu tố/tỷ lệ sẽ cần rà lại.
  4. Nhân viên chọn đúng một chart và xác nhận áp dụng.
  5. Hệ thống kiểm tra lại chart và phiên bản vụ việc, áp dụng lựa chọn, giữ chart cũ trong lịch sử.
  6. Hệ thống tạo phạm vi evidence/yếu tố mới hoặc đánh dấu cần phân tích lại theo rule hiện có; ghi nhật ký.
- **Alternative flow:** 1a. Nhân viên cần tìm chart khác → dùng UC-40 rồi trở lại bước 3. 4a. Nhân viên hủy nháp → chart cũ vẫn áp dụng, kết thúc.
- **Exception flow:** 2a. Không tìm được chart trong KNIA → báo không có kết quả, không tạo chart giả. 5a. Chart đã đổi phiên bản, dữ liệu KNIA lỗi hoặc vụ việc đổi trong lúc xác nhận → không áp dụng, yêu cầu xem lại bản nháp.
- **Postcondition:** Có một chart đang áp dụng; các phiên cũ truy xuất được.
- **Business rules:** BR-11, BR-31, BR-43, BR-85, BR-86, BR-89, BR-227, BR-228, BR-231.
- **NFR:** Hiển thị phiên bản và nguồn KNIA của chart; lưu lựa chọn của người dùng.
- **Open issues:** BA xác nhận có cho bỏ chart đang áp dụng mà chưa chọn chart thay thế qua Chat hay không.
- **Traceability:** UC-07, UC-40, UC-23; IA/Flow/Screen mới: TBD.

## UC-53 · Quản lý evidence qua AI Chat

- **Mục tiêu:** Nhân viên thêm, sửa, loại trừ hoặc khôi phục một evidence của vụ việc qua Chat.
- **Primary actor:** Nhân viên bảo hiểm phụ trách.
- **Secondary actor:** AI Chat; hệ thống evidence và video.
- **Stakeholders & lợi ích:** Nhân viên cần ghi nhận đúng căn cứ; reviewer cần truy được nguồn, phiên bản và lịch sử loại trừ.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal.
- **Precondition:** Vụ việc đang xử lý, chart đã chọn và evidence liên quan xác định được.
- **Trigger:** Nhân viên yêu cầu thao tác evidence trong Chat.
- **Đảm bảo tối thiểu:** Evidence cũ không bị ghi đè hoặc xóa cứng khi thao tác chưa xác nhận hay thất bại.
- **Đảm bảo khi thành công:** Evidence mới/phiên sửa/trạng thái loại trừ hoặc khôi phục được lưu theo UC-09/UC-37.
- **Main flow:**
  1. Nhân viên nêu thao tác và evidence đích, hoặc mô tả evidence muốn thêm.
  2. Hệ thống xác định chart, evidence, nguồn và mốc liên quan; yêu cầu làm rõ nếu có nhiều đối tượng khớp.
  3. AI Chat tạo bản nháp với title, lập luận, range/moment/keyframe và thay đổi trạng thái trước/sau tương ứng.
  4. Nhân viên kiểm tra nguồn/mốc, sửa bản nháp nếu cần và xác nhận.
  5. Hệ thống kiểm tra lại dữ liệu, quyền và phiên bản, rồi thêm/sửa/loại trừ/khôi phục evidence.
  6. Hệ thống giữ dữ liệu cũ, ghi người thao tác, thời điểm và ảnh hưởng đến bộ evidence đang dùng.
- **Alternative flow:** 3a. Evidence được thêm thủ công → gắn nhãn `Manual` theo UC-37. 3b. Loại trừ evidence đã lưu → chỉ đổi trạng thái sử dụng, giữ nội dung và lịch sử. 4a. Hủy bản nháp → không đổi evidence, kết thúc.
- **Exception flow:** 2a. Không có nguồn hoặc mốc hợp lệ → báo dữ liệu cần bổ sung, không tự suy diễn. 5a. Evidence thuộc phiên chart cũ, phiên bản đã đổi, thiếu quyền hoặc lưu lỗi → không áp dụng nháp.
- **Postcondition:** Evidence hiện hành thay đổi có lịch sử, hoặc giữ nguyên.
- **Business rules:** BR-32, BR-42, BR-98–102, BR-226–228, BR-230; loại trừ không phải xóa cứng.
- **NFR:** Bản nháp hiển thị rõ nguồn, mốc và nội dung trước/sau; lịch sử có thể truy vết.
- **Open issues:** BA xác nhận quyền sửa evidence do AI tạo và phạm vi sửa keyframe/range qua Chat.
- **Traceability:** UC-09, UC-37, UC-23; IA/Flow/Screen mới: TBD.

## UC-54 · Quản lý yếu tố điều chỉnh qua AI Chat

- **Mục tiêu:** Nhân viên thêm, sửa, loại trừ hoặc khôi phục yếu tố ảnh hưởng tỷ lệ qua Chat.
- **Primary actor:** Nhân viên bảo hiểm phụ trách.
- **Secondary actor:** AI Chat; nguồn KNIA và hệ thống tính tỷ lệ.
- **Stakeholders & lợi ích:** Nhân viên cần điều chỉnh có căn cứ; reviewer cần thấy tác động %p và lịch sử.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal.
- **Precondition:** Vụ việc đang xử lý, chart và bộ evidence hiện hành xác định được.
- **Trigger:** Nhân viên yêu cầu thao tác yếu tố trong Chat.
- **Đảm bảo tối thiểu:** Yếu tố và tỷ lệ đã xác nhận không đổi nếu nháp bị hủy hoặc thao tác lỗi.
- **Đảm bảo khi thành công:** Yếu tố mới/phiên sửa/trạng thái loại trừ hoặc khôi phục được ghi; tỷ lệ hiện hành tính theo trạng thái hợp lệ.
- **Main flow:**
  1. Nhân viên nêu thao tác, yếu tố đích, bên chịu ảnh hưởng và lý do.
  2. Hệ thống xác định yếu tố, mức %p được KNIA hỗ trợ và evidence/căn cứ liên quan.
  3. AI Chat tạo bản nháp trước/sau, trạng thái `Pending`/`Agreed`/`Excluded` và tác động dự kiến lên tỷ lệ.
  4. Nhân viên xem căn cứ, chỉnh bản nháp nếu cần và xác nhận thao tác.
  5. Hệ thống kiểm tra lại quyền, phiên bản và mức KNIA; áp dụng thay đổi theo UC-14/UC-38.
  6. Hệ thống tính lại phần tỷ lệ bị ảnh hưởng, giữ phiên cũ và ghi nhật ký; không tự xác nhận tỷ lệ cuối.
- **Alternative flow:** 3a. Thêm yếu tố mới → khởi tạo `Pending`, chưa tác động tỷ lệ hiện tại. 3b. Loại trừ yếu tố đã lưu → chuyển `Excluded`, giữ nội dung và lịch sử. 4a. Hủy bản nháp → không đổi yếu tố, kết thúc. 6a. Muốn chạy lại reasoning bước 3 → dùng UC-42 sau một xác nhận riêng.
- **Exception flow:** 2a. Mức %p không có trong KNIA hoặc thiếu căn cứ bắt buộc → không tạo nháp áp dụng. 5a. Phiên bản/chart đã đổi, thiếu quyền hoặc lưu lỗi → không ghi đè trạng thái cũ.
- **Postcondition:** Bộ yếu tố có trạng thái mới có lịch sử, hoặc giữ nguyên.
- **Business rules:** BR-17, BR-18, BR-21, BR-116, BR-201–204, BR-227, BR-228, BR-230.
- **NFR:** Hiển thị bên ảnh hưởng, điểm quy về khách hàng, căn cứ và tác động trước/sau.
- **Open issues:** BA xác nhận điều kiện đổi trực tiếp `Pending` sang `Agreed` qua Chat và quyền khôi phục yếu tố đã loại trừ.
- **Traceability:** UC-14, UC-38, UC-42, UC-23; IA/Flow/Screen mới: TBD.

## UC-55 · Đề xuất điều chỉnh tỷ lệ qua AI Chat

- **Mục tiêu:** Nhân viên chuẩn bị một phương án tỷ lệ lỗi dựa trên chart và yếu tố hiện hành để đưa vào bước xác nhận cuối.
- **Primary actor:** Nhân viên bảo hiểm phụ trách.
- **Secondary actor:** AI Chat; hệ thống tính tỷ lệ.
- **Stakeholders & lợi ích:** Nhân viên cần xem tác động trước khi chốt; reviewer cần tỷ lệ có thể giải thích và kiểm tra.
- **Phạm vi:** AMS B2B / hệ thống hỗ trợ xử lý bồi thường.
- **Mức:** User goal.
- **Precondition:** Có chart đang áp dụng, evidence đang dùng và bộ yếu tố hiện hành.
- **Trigger:** Nhân viên yêu cầu AI tính hoặc đề xuất tỷ lệ qua Chat.
- **Đảm bảo tối thiểu:** Tỷ lệ đã xác nhận trước đó giữ nguyên; đề xuất thất bại không tự chốt tỷ lệ.
- **Đảm bảo khi thành công:** Phương án có căn cứ được lưu để reviewer/điều tra viên phụ trách kiểm tra tại UC-14.
- **Main flow:**
  1. Nhân viên nêu yêu cầu điều chỉnh và lý do.
  2. Hệ thống lấy chart, evidence và yếu tố ở đúng phiên hiện hành.
  3. AI Chat hiển thị bản nháp tỷ lệ cơ sở, điểm cộng/trừ quy về khách hàng, tỷ lệ tính và lý do.
  4. Nhân viên xem, yêu cầu sửa phương án hoặc xác nhận lưu đề xuất.
  5. Hệ thống kiểm tra lại phiên bản và căn cứ, lưu đề xuất cùng người xác nhận và thời điểm.
  6. Reviewer/điều tra viên phụ trách mở UC-14 để xác nhận tỷ lệ cuối bằng bước riêng.
- **Alternative flow:** 4a. Hủy bản nháp → không lưu đề xuất, giữ tỷ lệ cũ. 4b. Muốn thay yếu tố → chuyển UC-54 rồi tạo lại bản nháp tỷ lệ. 4c. Tỷ lệ đề xuất khác tỷ lệ tính → yêu cầu lý do trước khi lưu đề xuất.
- **Exception flow:** 2a. Chưa có evidence được chọn hoặc chart không còn hiệu lực → không tạo đề xuất có thể chốt. 5a. Phiên bản đổi hoặc phép tính lỗi → giữ tỷ lệ cũ, yêu cầu tính lại.
- **Postcondition:** Có đề xuất mới chưa chốt hoặc không có thay đổi.
- **Business rules:** BR-12–19, BR-42, BR-117–124, BR-175, BR-227, BR-228, BR-230; quyền xác nhận cuối thuộc UC-14.
- **NFR:** Hiển thị rõ đề xuất AI khác với tỷ lệ đã chốt; lưu nguồn, phiên bản và lịch sử.
- **Open issues:** BA xác nhận có cần lưu đề xuất Chat như một phiên riêng hay chỉ chuyển bản nháp sang popup UC-14.
- **Traceability:** UC-14, UC-23; IA/Flow/Screen mới: TBD.

## Cần rà trước khi đồng bộ vào Business Hub

1. Chốt các `Open issues` ảnh hưởng trực tiếp đến phạm vi thao tác và quyền.
2. Đối chiếu lại BR hiện có; chỉ thêm BR mới nếu các quy tắc trên chưa được bao phủ.
3. Cập nhật UC-23 thành hỏi đáp thuần, sau đó liên kết UC-50–55 với UC nghiệp vụ đích; giữ UC-29 cho video.
4. Rà IA/Flow/Prototype và cấp liên kết thật; không suy đoán ID từ tài liệu này.
