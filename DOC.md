# TOUR DESK -- Tài liệu phân tích và thiết kế hệ thống

## 1. Thông tin dự án

  Hạng mục               Thông tin
  ---------------------- -----------------------------------------------------
  Tên dự án              TOUR DESK -- Hệ thống điều hành và đặt tour du lịch
  Sinh viên              Võ Kim Trúc
  Lớp                    CĐ-CNTT18A
  MSSV                   CDCNTT18A31
  GitHub                 [VoKimTruc-109](https://github.com/VoKimTruc-109)
  Môi trường lập trình   Visual Studio Code và Expo Snack
  Backend                Node.js, Express.js
  Website                HTML, CSS, JavaScript, Pug
  Ứng dụng Android       React Native, Expo
  Cơ sở dữ liệu          MongoDB
  Giao tiếp              RESTful API, JSON

## 2. Mô tả bài toán

### 2.1. Bối cảnh

- Đơn vị kinh doanh du lịch cần quản lý thông tin tour, lịch khởi hành, sức chứa, khách đặt tour và hướng dẫn viên.
- Nếu các thông tin này được theo dõi rời rạc, nhân viên có thể khó kiểm soát số chỗ còn lại, tình trạng đặt tour, lịch khởi hành và việc phân công hướng dẫn viên.
- Khách hàng cũng cần một kênh thuận tiện để tìm kiếm tour, xem lịch trình, đặt chỗ, theo dõi thông tin chuyến đi, xác nhận tham gia và gửi phản hồi.

### 2.2. Mục tiêu giải quyết

**TOUR DESK** là hệ thống gồm website quản trị, ứng dụng Android cho khách hàng và backend dùng chung. Hệ thống hướng đến:
-   Tập trung hóa dữ liệu tour, lịch khởi hành, đặt tour, khách hàng vàhướng dẫn viên.
-   Hỗ trợ nhân viên quản lý tour và theo dõi tình trạng chỗ.
-   Hỗ trợ khách hàng tìm kiếm, đặt tour và quản lý lượt đặt.
-   Đảm bảo dữ liệu giữa website và Android được cập nhật thông qua cùng REST API và MongoDB.
-   Kiểm soát xác thực, vai trò và quyền truy cập dữ liệu ở máy chủ.

### 2.3. Phạm vi

**Trong phạm vi dự án:**

-   Quản lý tài khoản và đăng nhập.
-   Quản lý tour và lịch trình.
-   Quản lý lịch khởi hành, sức chứa và hướng dẫn viên.
-   Khách hàng đặt tour và theo dõi lượt đặt.
-   Nhân viên xử lý trạng thái đặt tour.
-   Khách xác nhận tham gia và gửi đánh giá/ phản hồi.
-   Dashboard thống kê cơ bản.
-   Kiểm thử API bằng Postman và kiểm thử tích hợp hai nền tảng.

**Ngoài phạm vi phiên bản đầu:**

-   Cổng thanh toán trực tuyến thực tế.
-   Đồng bộ vé máy bay, khách sạn hoặc nhà cung cấp bên ngoài.
-   Ứng dụng riêng cho hướng dẫn viên.
-   Định vị và theo dõi đoàn theo thời gian thực.

## 3. Đối tượng sử dụng và vai trò

- Hệ thống dự kiến có ba vai trò:

  -----------------------------------------------------------------------
  Vai trò                 Nền tảng chính          Quyền và chức năng
  ----------------------- ----------------------- -----------------------
  Admin                   Website                 Quản lý tổng thể; quản
                                                  lý tài khoản, tour,
                                                  lịch khởi hành, đặt
                                                  tour, hướng dẫn viên,
                                                  khách hàng và đánh giá;
                                                  xem thống kê

  Staff                   Website                 Quản lý tour, lịch khởi
                                                  hành, sức chứa, đặt
                                                  tour, khách hàng và
                                                  phân công hướng dẫn
                                                  viên theo quyền được
                                                  cấp

  Customer                Android                 Đăng ký/đăng nhập; xem
                                                  và tìm kiếm tour; xem
                                                  lịch trình; đặt tour;
                                                  xem lượt đặt; xác nhận
                                                  tham gia; gửi và quản
                                                  lý phản hồi của mình
  -----------------------------------------------------------------------

- Hướng dẫn viên được lưu dưới dạng hồ sơ nghiệp vụ trong hệ thống và được nhân viên phân công vào lịch khởi hành. Phiên bản đầu không yêu cầu hướng dẫn viên có tài khoản hoặc ứng dụng riêng.

## 4. Mô tả luồng hoạt động

### 4.1. Quản lý tour và lịch khởi hành

1.  Admin/nhân viên đăng nhập website.
2.  Người dùng có quyền tạo hoặc cập nhật thông tin tour.
3.  Nhân viên tạo lịch khởi hành cho tour, nhập ngày đi, ngày về và sức chứa.
4.  Nhân viên có thể phân công hướng dẫn viên cho lịch khởi hành.
5.  Backend kiểm tra dữ liệu, quyền thao tác và lưu thông tin vào MongoDB.
6.  Ứng dụng Android gọi API để hiển thị tour và các lịch còn nhận đặt.

### 4.2. Đặt tour

1.  Khách hàng đăng nhập ứng dụng Android.
2.  Khách xem danh sách tour, chi tiết và lịch trình.
3.  Khách chọn lịch khởi hành và số lượng khách.
4.  Android gửi yêu cầu đặt tour đến REST API.
5.  Backend xác thực khách hàng, kiểm tra lịch khởi hành, trạng thái nhận đặt và số chỗ còn lại.
6.  Nếu hợp lệ, backend tạo booking và cập nhật số chỗ đã đặt một cách nhất quán.
7.  API trả kết quả và mã đặt tour cho Android.
8.  Nhân viên xem lượt đặt mới trên website.

### 4.3. Xử lý đặt tour của nhân viên

1.  Nhân viên xem danh sách booking.
2.  Nhân viên kiểm tra thông tin và cập nhật trạng thái theo quy trình.
3.  Nhân viên phân công hướng dẫn viên cho lịch khởi hành nếu chưa được phân công.   
4.  Thay đổi được lưu trên backend; khách hàng xem trạng thái mới khi tải lại dữ liệu trên Android.
    
### 4.4. Luồng xác nhận tham gia và đánh giá

1.  Khách mở lượt đặt của mình trên Android.
2.  Khi booking và lịch khởi hành đủ điều kiện, khách thực hiện xác nhận  tham gia.   
3.  Backend kiểm tra quyền sở hữu booking và điều kiện nghiệp vụ.
4.  Sau khi chuyến đi hoàn tất, khách gửi số sao và nội dung phản hồi.
5.  Backend chỉ chấp nhận đánh giá khi booking thuộc khách hàng đó và đủ điều kiện đánh giá.  
6.  Nhân viên/admin xem và quản lý phản hồi trên website.

### 4.5. Sơ đồ luồng dữ liệu tổng quát

``` mermaid
flowchart TD
    A[Admin / Nhân viên] --> W[Website quản trị]
    C[Khách hàng] --> M[Ứng dụng Android]
    W --> API[Express REST API]
    M --> API
    API --> AUTH[Middleware xác thực và phân quyền]
    AUTH --> CTRL[Controller xử lý nghiệp vụ]
    CTRL --> MODEL[Model / Mongoose]
    MODEL <--> DB[(MongoDB)]
    DB --> MODEL
    MODEL --> CTRL
    CTRL --> API
    API --> W
    API --> M
```

## 5. Xác định chức năng

### 5.1. Website quản trị

  ------------------------------------------------------------------------
                           STT Trang/chức năng       Mô tả
  ---------------------------- --------------------- ---------------------
                             1 Đăng nhập             Xác thực tài khoản
                                                     Admin/Staff

                             2 Dashboard             Thống kê tổng số
                                                     tour, lịch khởi hành,
                                                     booking, khách hàng
                                                     và số liệu doanh thu
                                                     dự kiến

                             3 Quản lý tour          Thêm, xem, sửa, xóa,
                                                     tìm kiếm và lọc tour

                             4 Quản lý lịch khởi     Thêm, xem, sửa, xóa
                               hành                  lịch; quản lý ngày
                                                     đi, ngày về, sức chứa
                                                     và số chỗ còn

                             5 Quản lý đặt tour      Xem chi tiết, tìm
                                                     kiếm, lọc và cập nhật
                                                     trạng thái booking

                             6 Quản lý hướng dẫn     Thêm, xem, sửa, xóa
                               viên                  hồ sơ hướng dẫn viên

                             7 Phân công hướng dẫn   Gán hướng dẫn viên
                               viên                  cho lịch khởi hành

                             8 Quản lý khách hàng    Xem và tìm kiếm thông
                                                     tin khách hàng

                             9 Quản lý đánh giá      Xem, lọc và xử lý
                                                     phản hồi theo chính
                                                     sách hệ thống
  ------------------------------------------------------------------------

Website có tối thiểu 5 trang chức năng, trong đó có Dashboard và các giao diện quản lý. Giao diện cần responsive ở mức phù hợp.

### 5.2. Ứng dụng Android

    STT Màn hình            Mô tả
  ----- ------------------- --------------------------------------------------
      1 Đăng nhập/Đăng ký   Đăng nhập và tạo tài khoản khách hàng
      2 Trang chủ           Banner, tour nổi bật và danh mục
      3 Danh sách tour      Xem, tìm kiếm và lọc tour
      4 Chi tiết tour       Hình ảnh, mô tả, giá, thời lượng và lịch trình
      5 Đặt tour            Chọn lịch khởi hành, số khách và gửi yêu cầu đặt
      6 Tour của tôi        Danh sách booking của khách đang đăng nhập
      7 Chi tiết đặt tour   Xem mã đặt, lịch, số khách và trạng thái
      8 Xác nhận tham gia   Gửi xác nhận tham gia khi đủ điều kiện
      9 Đánh giá/Phản hồi   Gửi và xem phản hồi của chính khách hàng
     10 Hồ sơ cá nhân       Xem/cập nhật thông tin và đăng xuất

Android phải có điều hướng giữa các màn hình, tổ chức component/props/state/hooks và lớp services gọi API. Ứng dụng phải thể hiện trạng thái tải, dữ liệu rỗng, lỗi mạng và kết quả thao tác.

### 5.3. Tính năng thiết bị

Phương án lựa chọn: **thông báo cục bộ (local notifications)** bằng thư viện phù hợp với Expo.

Mục đích dự kiến: 
- Thông báo kết quả thao tác đặt tour.
- Nhắc khách về lịch khởi hành sắp tới.
- Nhắc khách kiểm tra thông tin và xác nhận tham gia.

Việc lên lịch thông báo phải dựa trên dữ liệu booking thực tế và quyền thông báo của thiết bị. Tính năng chỉ được đánh dấu hoàn thành sau khi chạy thử trên Android.

## 6. Tổ chức dữ liệu MongoDB

### 6.1. Danh sách collection

Dự kiến có 6 collection nghiệp vụ và 1 collection tài khoản:

  Collection     Mục đích
  -------------- ----------------------------------------------------
  `users`        Tài khoản Admin, Staff và Customer
  `tours`        Thông tin tour và lịch trình
  `departures`   Các đợt/lịch khởi hành, sức chứa và hướng dẫn viên
  `bookings`     Lượt đặt tour của khách
  `guides`       Hồ sơ hướng dẫn viên
  `reviews`      Đánh giá và phản hồi sau chuyến đi

### 6.2. Thiết kế trường dữ liệu

#### Collection `users`

  Trường                     Kiểu       Ý nghĩa
  -------------------------- ---------- ------------------------------
  `_id`                      ObjectId   Khóa chính
  `fullName`                 String     Họ tên
  `email`                    String     Email đăng nhập, duy nhất
  `password`                 String     Mật khẩu đã băm
  `phone`                    String     Số điện thoại
  `role`                     String     `admin`, `staff`, `customer`
  `status`                   String     `active`, `inactive`
  `createdAt`, `updatedAt`   Date       Thời điểm tạo/cập nhật

#### Collection `tours`

  Trường                     Kiểu              Ý nghĩa
  -------------------------- ----------------- -------------------------------
  `_id`                      ObjectId          Khóa chính
  `code`                     String            Mã tour, duy nhất
  `name`                     String            Tên tour
  `destination`              String            Điểm đến
  `description`              String            Mô tả
  `images`                   Array\[String\]   Danh sách ảnh
  `category`                 String            Loại tour
  `price`                    Number            Giá cơ bản
  `duration`                 String            Thời lượng
  `itinerary`                Array\[Object\]   Lịch trình theo ngày
  `status`                   String            `draft`, `active`, `inactive`
  `createdAt`, `updatedAt`   Date              Thời điểm tạo/cập nhật

Mỗi phần tử `itinerary` dự kiến có `day`, `title`, `time` và `description`.

#### Collection `departures`

  -----------------------------------------------------------------------
  Trường                  Kiểu                    Ý nghĩa
  ----------------------- ----------------------- -----------------------
  `_id`                   ObjectId                Khóa chính

  `tourId`                ObjectId                Tham chiếu `tours`

  `departureDate`         Date                    Ngày khởi hành

  `returnDate`            Date                    Ngày kết thúc

  `maxCapacity`           Number                  Sức chứa tối đa

  `bookedCount`           Number                  Số chỗ đã được giữ bởi
                                                  booking hợp lệ

  `guideId`               ObjectId/null           Tham chiếu `guides`

  `status`                String                  `open`, `full`,
                                                  `closed`, `cancelled`,
                                                  `completed`

  `createdAt`,            Date                    Thời điểm tạo/cập nhật
  `updatedAt`                                     
  -----------------------------------------------------------------------

Số chỗ còn lại được tính: `maxCapacity - bookedCount`. Không cho phép `bookedCount` âm hoặc lớn hơn `maxCapacity`.

#### Collection `bookings`

  --------------------------------------------------------------------------
  Trường                     Kiểu                    Ý nghĩa
  -------------------------- ----------------------- -----------------------
  `_id`                      ObjectId                Khóa chính

  `bookingCode`              String                  Mã đặt tour, duy nhất

  `customerId`               ObjectId                Tham chiếu `users`

  `departureId`              ObjectId                Tham chiếu `departures`

  `totalGuests`              Number                  Tổng số khách

  `unitPrice`                Number                  Giá áp dụng tại thời
                                                     điểm đặt

  `totalPrice`               Number                  Tổng tiền

  `contactName`              String                  Người liên hệ

  `contactPhone`             String                  Số điện thoại liên hệ

  `note`                     String                  Ghi chú

  `status`                   String                  `pending`, `confirmed`,
                                                     `cancelled`,
                                                     `completed`

  `paymentStatus`            String                  `unpaid`, `paid`,
                                                     `refunded`

  `participationConfirmed`   Boolean                 Khách đã xác nhận tham
                                                     gia hay chưa

  `createdAt`, `updatedAt`   Date                    Thời điểm tạo/cập nhật
  --------------------------------------------------------------------------

Phiên bản đầu không tích hợp cổng thanh toán thực tế; `paymentStatus` chỉ phục vụ quản lý trạng thái và trình diễn nghiệp vụ.

#### Collection `guides`

  Trường                     Kiểu       Ý nghĩa
  -------------------------- ---------- ------------------------
  `_id`                      ObjectId   Khóa chính
  `fullName`                 String     Họ tên hướng dẫn viên
  `phone`                    String     Số điện thoại
  `email`                    String     Email
  `experience`               String     Kinh nghiệm
  `status`                   String     `active`, `inactive`
  `createdAt`, `updatedAt`   Date       Thời điểm tạo/cập nhật

#### Collection `reviews`

  Trường                     Kiểu       Ý nghĩa
  -------------------------- ---------- --------------------------
  `_id`                      ObjectId   Khóa chính
  `bookingId`                ObjectId   Tham chiếu `bookings`
  `tourId`                   ObjectId   Tham chiếu `tours`
  `customerId`               ObjectId   Tham chiếu `users`
  `rating`                   Number     Điểm đánh giá từ 1 đến 5
  `comment`                  String     Nội dung phản hồi
  `status`                   String     `visible`, `hidden`
  `createdAt`, `updatedAt`   Date       Thời điểm tạo/cập nhật

Mỗi booking chỉ có tối đa một đánh giá. Backend phải xác minh booking thuộc khách hàng gửi đánh giá và đủ điều kiện đánh giá.

### 6.3. Quan hệ giữa các collection

``` mermaid
erDiagram
    USERS ||--o{ BOOKINGS : creates
    TOURS ||--o{ DEPARTURES : has
    DEPARTURES ||--o{ BOOKINGS : receives
    GUIDES o|--o{ DEPARTURES : assigned
    BOOKINGS ||--o| REVIEWS : may_have
    TOURS ||--o{ REVIEWS : receives
    USERS ||--o{ REVIEWS : writes

    USERS {
        ObjectId _id
        string fullName
        string email
        string password
        string role
    }
    TOURS {
        ObjectId _id
        string code
        string name
        number price
        string status
    }
    DEPARTURES {
        ObjectId _id
        ObjectId tourId
        ObjectId guideId
        date departureDate
        number maxCapacity
        number bookedCount
    }
    BOOKINGS {
        ObjectId _id
        string bookingCode
        ObjectId customerId
        ObjectId departureId
        number totalGuests
        string status
    }
    GUIDES {
        ObjectId _id
        string fullName
        string phone
        string status
    }
    REVIEWS {
        ObjectId _id
        ObjectId bookingId
        ObjectId customerId
        number rating
    }
```

### 6.4. Quy tắc dữ liệu và nghiệp vụ

1.  Email tài khoản và mã tour, mã booking phải có quy tắc duy nhất phù hợp.
2.  Mật khẩu phải được băm bằng bcrypt; không lưu mật khẩu dạng văn bản thuần.
3.  `tourId`, `departureId`, `customerId`, `guideId`, `bookingId` phải được kiểm tra hợp lệ trước khi sử dụng. 
4.  Số lượng khách đặt phải là số nguyên dương.
5.  Không nhận đặt nếu lịch đã đóng, đã hủy, đã qua thời điểm nhận đặt  hoặc không đủ chỗ.   
6.  Kiểm tra sức chứa phải thực hiện ở backend. Khi triển khai, thao tác giữ chỗ và cập nhật `bookedCount` cần bảo đảm     nhất quán, tránh đặt vượt sức chứa khi có yêu cầu đồng thời.
7.  Khi booking bị hủy hợp lệ, số chỗ đã đặt phải được hoàn lại đúng một lần.  
8.  Không xóa cứng tour/lịch đã có booking làm mất lịch sử; ưu tiên chuyển trạng thái ngừng hoạt động/đóng lịch.  
9.  Khách hàng chỉ được xem và thao tác trên booking, hồ sơ, đánh giá thuộc tài khoản của mình.    
10. Chỉ khách có booking đủ điều kiện mới được xác nhận tham gia và gửi đánh giá.    
11. Admin/Staff chỉ được thực hiện chức năng theo vai trò và quyền được cấp.    
12. Trạng thái booking và departure phải được kiểm tra theo quy trình chuyển trạng thái ở backend.
    
### 6.5. Trạng thái nghiệp vụ dự kiến

  Đối tượng        Trạng thái
  ---------------- ----------------------------------------------------
  Tour             `draft`, `active`, `inactive`
  Lịch khởi hành   `open`, `full`, `closed`, `cancelled`, `completed`
  Booking          `pending`, `confirmed`, `cancelled`, `completed`
  Thanh toán       `unpaid`, `paid`, `refunded`
  Tài khoản        `active`, `inactive`
  Hướng dẫn viên   `active`, `inactive`
  Đánh giá         `visible`, `hidden`

Các chuyển trạng thái phải được kiểm tra ở controller/service; không cho phép client tự gửi trạng thái tùy ý để vượt quy trình.

## 7. Thiết kế REST API

### 7.1. Quy ước chung

-   API có tiền tố: `/api`.
-   Dữ liệu trao đổi: JSON.
-   Xác thực: JWT gửi qua header `Authorization: Bearer <token>`.
-   Các API quản trị yêu cầu vai trò phù hợp.
-   API dữ liệu cá nhân phải kiểm tra quyền sở hữu ở backend.
-   Danh sách hỗ trợ tìm kiếm/lọc bằng query string khi phù hợp.
-   Mã trạng thái HTTP phải phản ánh kết quả xử lý.

### 7.2. Định dạng phản hồi tham khảo

**Thành công:**

``` json
{
  "success": true,
  "message": "Thao tác thành công",
  "data": {}
}
```

**Thất bại:**

``` json
{
  "success": false,
  "message": "Dữ liệu không hợp lệ",
  "errors": []
}
```

### 7.3. API Contract dự kiến

  -------------------------------------------------------------------------------------------
                STT Method        Endpoint                Chức năng     Quyền
  ----------------- ------------- ----------------------- ------------- ---------------------
                  1 POST          `/api/auth/register`    Đăng ký khách Public
                                                          hàng          

                  2 POST          `/api/auth/login`       Đăng nhập     Public

                  3 GET           `/api/auth/profile`     Xem hồ sơ     Đã đăng nhập
                                                          hiện tại      

                  4 PUT           `/api/auth/profile`     Cập nhật hồ   Chính chủ
                                                          sơ            

                  5 GET           `/api/tours`            Danh sách/tìm Public
                                                          kiếm/lọc tour 

                  6 GET           `/api/tours/:id`        Chi tiết tour Public

                  7 POST          `/api/tours`            Tạo tour      Admin/Staff

                  8 PUT           `/api/tours/:id`        Cập nhật tour Admin/Staff

                  9 DELETE        `/api/tours/:id`        Ngừng/xóa     Admin
                                                          tour theo quy 
                                                          tắc           

                 10 GET           `/api/departures`       Danh sách     Public
                                                          lịch khởi     
                                                          hành          

                 11 GET           `/api/departures/:id`   Chi tiết lịch Public
                                                          khởi hành     

                 12 POST          `/api/departures`       Tạo lịch khởi Admin/Staff
                                                          hành          

                 13 PUT           `/api/departures/:id`   Cập nhật      Admin/Staff
                                                          lịch/sức chứa 

                 14 DELETE        `/api/departures/:id`   Xóa/đóng lịch Admin
                                                          theo quy tắc  

                 15 GET           `/api/bookings`         Danh sách     Admin/Staff hoặc
                                                          booking theo  Customer
                                                          quyền         

                 16 POST          `/api/bookings`         Tạo booking   Customer

                 17 GET           `/api/bookings/:id`     Chi tiết      Chủ
                                                          booking       booking/Admin/Staff

                 18 PUT           `/api/bookings/:id`     Cập nhật      Chủ
                                                          booking theo  booking/Admin/Staff
                                                          nghiệp vụ     

                 19 DELETE        `/api/bookings/:id`     Hủy booking   Chủ
                                                          theo điều     booking/Admin/Staff
                                                          kiện          

                 20 GET           `/api/guides`           Danh sách     Admin/Staff
                                                          hướng dẫn     
                                                          viên          

                 21 POST          `/api/guides`           Tạo hướng dẫn Admin/Staff
                                                          viên          

                 22 PUT           `/api/guides/:id`       Cập nhật      Admin/Staff
                                                          hướng dẫn     
                                                          viên          

                 23 DELETE        `/api/guides/:id`       Ngừng/xóa     Admin
                                                          hướng dẫn     
                                                          viên          

                 24 GET           `/api/reviews`          Danh sách     Admin/Staff hoặc dữ
                                                          đánh giá theo liệu công khai phù
                                                          quyền         hợp

                 25 POST          `/api/reviews`          Tạo đánh giá  Customer đủ điều kiện

                 26 PUT           `/api/reviews/:id`      Sửa đánh giá  Chủ đánh giá
                                                          của mình      

                 27 DELETE        `/api/reviews/:id`      Xóa/ẩn đánh   Chủ đánh giá/Admin
                                                          giá theo      
                                                          quyền         

                 28 GET           `/api/dashboard`        Thống kê tổng Admin/Staff theo
                                                          quan          quyền
  -------------------------------------------------------------------------------------------

Danh sách trên có 28 cặp phương thức và đường dẫn, vượt yêu cầu tối thiểu 15 API. API thực tế sẽ được điều chỉnh nếu quá trình triển khai phát hiện cần tách endpoint hoặc bổ sung thao tác chuyên biệt.

### 7.4. Tham số tìm kiếm/lọc dự kiến

  -----------------------------------------------------------------------
  Endpoint                            Query string tham khảo
  ----------------------------------- -----------------------------------
  `GET /api/tours`                    `keyword`, `category`,
                                      `destination`, `minPrice`,
                                      `maxPrice`, `status`, `page`,
                                      `limit`

  `GET /api/departures`               `tourId`, `fromDate`, `toDate`,
                                      `status`, `page`, `limit`

  `GET /api/bookings`                 `keyword`, `status`, `fromDate`,
                                      `toDate`, `page`, `limit`

  `GET /api/guides`                   `keyword`, `status`, `page`,
                                      `limit`

  `GET /api/reviews`                  `tourId`, `rating`, `status`,
                                      `page`, `limit`
  -----------------------------------------------------------------------

### 7.5. Dữ liệu request tham khảo

**Đăng nhập -- `POST /api/auth/login`**

``` json
{
  "email": "uer@gmail.com",
  "password": "Demo123"
}
```

**Tạo tour -- `POST /api/tours`**

``` json
{
  "code": "TD001",
  "name": "Nha Trang - Đà Lạt 3 ngày 2 đêm",
  "destination": "Đà Lạt",
  "description": "Khám phá các địa điểm nổi bật tại Đà Lạt.",
  "images": [],
  "category": "Trong nước",
  "price": 2500000,
  "duration": "3 ngày 2 đêm",
  "itinerary": [
    {
      "day": 1,
      "title": "Khởi hành và tham quan",
      "time": "07:00",
      "description": "Khởi hành, nhận phòng và tham quan."
    }
  ],
  "status": "active"
}
```

**Tạo booking -- `POST /api/bookings`**

``` json
{
  "departureId": "OBJECT_ID_HOP_LE",
  "totalGuests": 3,
  "contactName": "Nguyen Van A",
  "contactPhone": "0900000000",
  "note": "Khách có yêu cầu hỗ trợ."
}
```

`customerId` phải được lấy từ token đã xác thực ở backend, không tin giá
trị customerId do ứng dụng gửi lên. Giá tour và tổng tiền cũng phải được
backend tính/kiểm tra từ dữ liệu lưu trữ, không lấy giá do client tự
quyết định.

**Gửi đánh giá -- `POST /api/reviews`**

``` json
{
  "bookingId": "OBJECT_ID_HOP_LE",
  "rating": 5,
  "comment": "Hướng dẫn viên nhiệt tình, lịch trình hợp lý."
}
```

### 7.6. Mã HTTP và xử lý lỗi

  ------------------------------------------------------------------------
                   HTTP status Ý nghĩa               Trường hợp
  ---------------------------- --------------------- ---------------------
                           200 OK                    Truy vấn/cập nhật
                                                     thành công

                           201 Created               Tạo tài nguyên thành
                                                     công

                           400 Bad Request           Thiếu trường hoặc dữ
                                                     liệu sai

                           401 Unauthorized          Chưa đăng nhập/token
                                                     không hợp lệ

                           403 Forbidden             Không đủ quyền

                           404 Not Found             Không tìm thấy tài
                                                     nguyên

                           409 Conflict              Trùng mã/email hoặc
                                                     xung đột sức
                                                     chứa/trạng thái

                           422 Unprocessable Entity  Dữ liệu đúng định
                                                     dạng nhưng không thỏa
                                                     điều kiện nghiệp vụ

                           500 Internal Server Error Lỗi máy chủ
  ------------------------------------------------------------------------

## 8. Thiết kế giao diện và điều hướng

### 8.1. Website

Bố cục dự kiến:

-   Sidebar: Dashboard, Tour, Lịch khởi hành, Đặt tour, Hướng dẫn viên, Khách hàng, Đánh giá.   
-   Header: tên hệ thống, thông tin tài khoản và đăng xuất.
-   Khu vực nội dung: bảng dữ liệu, biểu mẫu, bộ lọc và thống kê.
-   Giao diện có trạng thái tải, thông báo thành công/thất bại, xác nhận trước thao tác xóa hoặc hủy.    

### 8.2. Android

Điều hướng dự kiến:

``` mermaid
flowchart TD
    A[Khởi động ứng dụng] --> B{Đã đăng nhập?}
    B -->|Chưa| C[Đăng nhập / Đăng ký]
    C --> D[Trang chủ]
    B -->|Rồi| D
    D --> E[Danh sách tour]
    E --> F[Chi tiết tour]
    F --> G[Chọn lịch và đặt tour]
    G --> H[Kết quả đặt tour]
    D --> I[Tour của tôi]
    I --> J[Chi tiết booking]
    J --> K[Xác nhận tham gia]
    J --> L[Đánh giá / Phản hồi]
    D --> M[Hồ sơ cá nhân]
```

Các thành phần giao diện được chia thành component có thể tái sử dụng
ví dụ: `TourCard`, `SearchBar`, `DepartureSelector`, `BookingCard`, `ReviewForm`, `LoadingView`, `EmptyState` và `ErrorView`.

## 9. Kiến trúc và tổ chức mã nguồn

### 9.1. Kiến trúc tổng thể

``` mermaid
flowchart TB
    subgraph CLIENTS["Hai nền tảng"]
      WEB["Website: Pug + CSS + JavaScript"]
      APP["Android: React Native + Expo"]
    end
    subgraph SERVER["Backend Node.js / Express"]
      ROUTE["Routes"]
      MW["Middleware: Auth / Role / Validation"]
      CONTROLLER["Controllers"]
      SERVICE["Services: nghiệp vụ"]
      MODEL["Models: Mongoose"]
      ROUTE --> MW --> CONTROLLER --> SERVICE --> MODEL
    end
    DB[("MongoDB Atlas")]
    WEB <--> |HTTPS / JSON| ROUTE
    APP <--> |HTTPS / JSON| ROUTE
    MODEL <--> DB
```

Website và Android không kết nối trực tiếp đến MongoDB. Mọi thao tác dữliệu đều thông qua REST API của backend.

### 9.2. Cấu trúc thư mục Backend dự kiến

``` text
backend/
├── config/
│   └── database.js
├── controllers/
│   ├── authController.js
│   ├── tourController.js
│   ├── departureController.js
│   ├── bookingController.js
│   ├── guideController.js
│   ├── reviewController.js
│   └── dashboardController.js
├── middleware/
│   ├── authMiddleware.js
│   ├── roleMiddleware.js
│   ├── validateMiddleware.js
│   └── errorMiddleware.js
├── models/
│   ├── User.js
│   ├── Tour.js
│   ├── Departure.js
│   ├── Booking.js
│   ├── Guide.js
│   └── Review.js
├── routes/
│   ├── authRoutes.js
│   ├── tourRoutes.js
│   ├── departureRoutes.js
│   ├── bookingRoutes.js
│   ├── guideRoutes.js
│   ├── reviewRoutes.js
│   └── dashboardRoutes.js
├── services/
├── views/
├── public/
│   ├── css/
│   ├── js/
│   └── images/
├── tests/
├── postman/
│   └── TourDesk.postman_collection.json
├── .env.example
├── .gitignore
├── app.js
└── package.json
```

### 9.3. Cấu trúc Mobile dự kiến

``` text
mobile/
├── assets/
├── components/
├── screens/
│   ├── auth/
│   ├── home/
│   ├── tours/
│   ├── bookings/
│   ├── reviews/
│   └── profile/
├── navigation/
├── services/
│   ├── api.js
│   ├── authService.js
│   ├── tourService.js
│   ├── departureService.js
│   ├── bookingService.js
│   └── reviewService.js
├── hooks/
├── context/
├── utils/
├── app.json
└── package.json
```

### 9.4. Bảo mật

-   Băm mật khẩu bằng bcrypt.
-   Dùng JWT để xác thực API.
-   Lưu token trên Android bằng cơ chế lưu trữ an toàn phù hợp, dự kiến
    Expo SecureStore.
-   Không đưa secret, mật khẩu database hoặc JWT secret lên GitHub.
-   Dùng biến môi trường cho cấu hình nhạy cảm.
-   Kiểm tra dữ liệu đầu vào ở backend.
-   Phân quyền theo vai trò và kiểm tra quyền sở hữu tài nguyên.
-   Không chỉ ẩn nút trên giao diện để thay thế kiểm tra quyền ở máy
    chủ.
-   Không trả mật khẩu hoặc thông tin nhạy cảm trong response.
-   Dùng HTTPS khi triển khai.

## 10. Kiểm thử và nghiệm thu

### 10.1. Kiểm thử API

Dùng Postman để kiểm tra: - Đăng ký, đăng nhập và token. - CRUD tour,
lịch khởi hành, booking, hướng dẫn viên và đánh giá. - Tìm kiếm và
lọc. - Thiếu trường bắt buộc, sai định dạng và ID không tồn tại. - Token
thiếu/sai/hết hạn. - Vai trò không đủ quyền. - Truy cập booking hoặc dữ
liệu của tài khoản khác. - Đặt vượt sức chứa và hủy booking. - Đánh giá
khi booking chưa đủ điều kiện.

Postman Collection dự kiến lưu tại
`backend/postman/TourDesk.postman_collection.json` để có thể import và
kiểm thử. File collection sẽ được tạo/cập nhật theo API thực tế khi
backend hoàn thành.

### 10.2. Sáu kịch bản nghiệm thu bắt buộc

  ------------------------------------------------------------------------
                           STT Kịch bản              Kết quả mong đợi
  ---------------------------- --------------------- ---------------------
                             1 Đăng nhập website và  Xác thực thành công,
                               Android bằng cùng tài đúng quyền
                               khoản                 

                             2 Thêm dữ liệu trên     Android truy vấn lại
                               website               thấy dữ liệu mới

                             3 Sửa hoặc xóa dữ liệu  Website tải lại phản
                               trên Android          ánh thay đổi

                             4 Gửi request thiếu dữ  API trả mã lỗi và
                               liệu hoặc ID sai      thông báo phù hợp

                             5 Truy cập dữ liệu tài  Backend từ chối truy
                               khoản khác            cập trái phép

                             6 Ngắt mạng trên        Ứng dụng thông báo
                               Android               lỗi, không bị thoát
                                                     bất ngờ
  ------------------------------------------------------------------------

### 10.3. Kiểm thử riêng Android

-   Điều hướng giữa các màn hình.
-   Trạng thái đang tải.
-   Danh sách rỗng.
-   Lỗi mạng và thử lại.
-   Đăng nhập, đăng xuất và khôi phục phiên phù hợp.
-   CRUD booking qua API.
-   Tính năng thông báo cục bộ trên thiết bị Android.
-   Build và cài APK trên thiết bị hoặc máy ảo Android.

## 11. Kế hoạch thực hiện

  -----------------------------------------------------------------------
  Giai đoạn               Công việc               Kết quả cần có
  ----------------------- ----------------------- -----------------------
  1\. Phân tích           Mô tả bài toán, vai     DOC.md
                          trò, chức năng, dữ      
                          liệu, API và wireframe  

  2\. Thiết kế Backend    Khởi tạo Express, MVC,  Backend kết nối
                          MongoDB, model,         database
                          middleware              

  3\. Xây dựng Backend    Đăng nhập, phân quyền,  API hoạt động
                          CRUD, nghiệp vụ và REST 
                          API                     

  4\. Kiểm thử API        Postman, kiểm tra lỗi   Postman Collection và
                          và quyền truy cập       kết quả test

  5\. Xây dựng Website    Giao diện Pug,          Website khai thác
                          Dashboard và các trang  API/dữ liệu backend
                          quản lý                 

  6\. Xây dựng Android    Component, navigation,  Ứng dụng Android
                          services, màn hình và   
                          tính năng thiết bị      

  7\. Tích hợp            Kiểm thử dữ liệu dùng   Hai nền tảng đồng bộ
                          chung và 6 kịch bản     
                          nghiệm thu              

  8\. Triển khai          Hosting HTTPS, cấu hình URL hoạt động và APK
                          môi trường, build APK   

  9\. Hoàn thiện          README, DOC.md, ảnh     Bộ sản phẩm bàn giao
                          minh chứng, tài khoản   
                          demo và bảo vệ          
  -----------------------------------------------------------------------

## 12. Cấu trúc repository và sản phẩm bàn giao

Repository GitHub cá nhân có tên `FinalExam`:

``` text
FinalExam/
├── backend/
├── mobile/
├── README.md
└── DOC.md
```

### 12.1. README.md

Dự kiến gồm: - Tên dự án, họ tên, lớp và MSSV. - Mô tả sản phẩm và chức
năng. - Sơ đồ kiến trúc. - Công nghệ sử dụng. - Hướng dẫn cài đặt và
chạy backend. - Hướng dẫn chạy ứng dụng Android. - URL website và API
sau triển khai. - Ảnh minh chứng giao diện và chức năng. - File hoặc
đường dẫn tải APK. - Tài khoản demo sử dụng dữ liệu giả lập.

### 12.2. DOC.md

Tài liệu này mô tả: - Bài toán và vai trò người dùng. - Luồng hoạt
động. - Chức năng website và Android. - Thiết kế collection và quan hệ
dữ liệu. - API Contract. - Kiến trúc hệ thống. - Kế hoạch và kiểm thử.

### 12.3. Sản phẩm cần nộp

-   Repository GitHub `FinalExam` có hai thư mục `backend/` và
    `mobile/`.
-   `README.md` và `DOC.md`.
-   Postman Collection có thể import.
-   Backend/website triển khai qua HTTPS.
-   APK Android cài đặt được.
-   Tài khoản demo và dữ liệu mẫu.
-   Ảnh minh chứng và nội dung trình diễn trực tiếp.

## 13. Đối chiếu yêu cầu giảng viên

  -----------------------------------------------------------------------
  Yêu cầu trong đề                    Phương án đáp ứng
  ----------------------------------- -----------------------------------
  Website và Android dùng chung       Cùng gọi Express REST API, dùng
  backend/database                    MongoDB

  MVC                                 Tách routes, controllers, models,
                                      middleware và cấu hình

  Ít nhất 3 collection nghiệp vụ      Có 6 collection nghiệp vụ

  Tối thiểu 15 API                    Thiết kế 28 cặp method/endpoint

  Đăng nhập, bảo vệ API, băm mật khẩu JWT, bcrypt, middleware

  Phân quyền dữ liệu ở server         Role và kiểm tra quyền sở hữu

  Website ít nhất 5 trang, có         Thiết kế 9 nhóm trang/chức năng
  Dashboard                           

  Android ít nhất 5 màn hình          Thiết kế 10 màn hình

  Android CRUD ít nhất một phân hệ    Thực hiện CRUD booking qua API theo
                                      quyền

  Trạng thái tải/rỗng/lỗi mạng        Thiết kế các trạng thái giao diện

  Tính năng thiết bị                  Thông báo cục bộ

  Postman                             Collection có thể import

  HTTPS và APK                        Triển khai backend/website và build
                                      APK

  README, DOC.md, GitHub              Có trong cấu trúc bàn giao
  -----------------------------------------------------------------------

## 14. Những nội dung cần tiếp tục cập nhật

Tài liệu này là bản phân tích và thiết kế ban đầu. Trong quá trình thực
hiện cần cập nhật: - Các trường dữ liệu sau khi hoàn thiện Mongoose
Schema. - API Contract chính xác theo request/response thực tế. - Quy
tắc chuyển trạng thái booking và lịch khởi hành sau khi kiểm thử. - Ảnh
wireframe và giao diện hoàn thiện. - Kết quả Postman và sáu kịch bản
nghiệm thu. - URL hosting, APK và tài khoản demo. - Những thay đổi thiết
kế phát sinh trong quá trình phát triển.

**Nguyên tắc:** Chỉ ghi nhận chức năng là hoàn thành sau khi đã triển
khai và kiểm thử. Tài liệu phải phản ánh đúng sản phẩm thực tế, không
ghi kết quả kiểm thử hoặc URL chưa tồn tại.

------------------------------------------------------------------------

*Tài liệu phân tích và thiết kế dự án TOUR DESK -- Võ Kim Trúc --
CĐ-CNTT18A.*

