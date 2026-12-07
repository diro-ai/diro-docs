---
sidebar_position: 1
title: API gửi đơn từ web của bạn
---

# API gửi đơn từ web của bạn

Trang này dành cho landing page loại **Web khác**, tức là web bạn **tự code và có server riêng**
(PHP, Node.js, Python…). Khi khách đặt hàng trên web, server của bạn gọi API của Diro để đơn
về thẳng Diro, kèm mã quảng cáo để Diro gửi chuyển đổi về Google/Meta.

:::info Không phải web tự code?
- **LadiPage**: chỉ cần dán link Webhook vào form, không cần gọi API. Làm theo hướng dẫn
  hiện ra khi kết nối landing loại LadiPage.
- **Landing Diro**: không cần làm gì, đơn tự về.
- **Web dựng trên nền tảng bán hàng có sẵn** (bạn không sửa được code phía server): API này
  không gắn trực tiếp được. Hãy liên hệ Diro để được tư vấn.
:::

## Chuẩn bị

1. Trên Diro, kết nối landing page với loại **Web khác**. Diro tạo cho bạn một **API key**.
2. Sao chép API key ngay. **Key chỉ hiện 1 lần.** Mất key thì vào **Cấu hình landing** →
   bấm **Tạo key mới** (key cũ sẽ ngừng hoạt động ngay).
3. Lấy **đoạn script Diro** ở cùng chỗ, dán vào mọi trang có form đặt hàng, ngay **trước thẻ
   `</body>`**. Script bắt mã quảng cáo (gclid, fbclid, utm, fbp…) để bạn gửi kèm đơn.

:::danger Giữ API key ở server
Chỉ gọi API từ **server** của bạn. Đừng để API key trong JavaScript chạy trên trình duyệt hay
trong mã nguồn trang web: ai đọc được key cũng gửi được đơn giả vào cửa hàng của bạn.
Nếu lỡ lộ key, bấm **Tạo key mới** ngay.
:::

## Gửi đơn

```
POST https://api.diro.ai/api/landing/v1/orders/
Authorization: ApiKey <API_KEY_CỦA_BẠN>
Content-Type: application/json
```

Lưu ý giữ **dấu `/` ở cuối** đường dẫn.

### Ví dụ nhỏ nhất

```json
{
  "customer": {
    "name": "Nguyễn Văn A",
    "phone": "0912345678",
    "address": "12 Lê Lợi, Phường Bến Thành, TP Hồ Chí Minh"
  },
  "items": [
    { "item_text": "Combo 2 hộp", "quantity": 1 }
  ]
}
```

### Ví dụ đầy đủ

```json
{
  "idempotency_key": "web-order-10025",
  "customer": {
    "name": "Nguyễn Văn A",
    "phone": "0912345678",
    "address": "12 Lê Lợi, Phường Bến Thành, TP Hồ Chí Minh"
  },
  "items": [
    { "item_text": "Combo 2 hộp", "quantity": 1, "unit_price": 299000 },
    { "public_id": "BanhDuaNuong-SauRieng", "quantity": 2 }
  ],
  "shipping_fee": 0,
  "note": "Giao giờ hành chính",
  "source_url": "https://shop-cua-ban.vn/combo",
  "device_id": "giá trị của input diro_device_id",
  "client_ip": "113.161.1.2",
  "user_agent": "Mozilla/5.0 (iPhone; ...)",
  "ad": {
    "gclid": "", "gbraid": "", "wbraid": "", "fbclid": "",
    "utm_source": "facebook", "utm_medium": "cpc", "utm_campaign": "", "utm_content": "", "utm_term": "",
    "fbp": "", "fbc": ""
  }
}
```

## Các trường

### Khách hàng: `customer` (bắt buộc)

| Trường | Bắt buộc | Mô tả |
|---|---|---|
| `name` | Có | Tên khách, tối đa 100 ký tự. |
| `phone` | Có | SĐT Việt Nam di động 10 số (03, 05, 07, 08, 09). Nhận cả dạng `+84…`, có dấu cách hoặc dấu chấm. |
| `address` | Không | Địa chỉ giao hàng, tối đa 300 ký tự. |

### Sản phẩm: `items` (bắt buộc, ít nhất 1 dòng)

Mỗi dòng cần **một trong hai**: `item_text` hoặc `public_id`.

| Trường | Mô tả |
|---|---|
| `item_text` | Chữ khách chọn trên form, ví dụ `"Combo 2 hộp"`. Diro tìm sản phẩm theo bảng **Map sản phẩm** của landing (xem bên dưới). |
| `public_id` | Mã sản phẩm hoặc mã biến thể trên Diro. Sai mã thì Diro trả lỗi `product_not_found`. |
| `quantity` | Số lượng, 1–999. Mặc định 1. |
| `unit_price` | Đơn giá (VNĐ) **đúng như web của bạn hiển thị**, kể cả giá combo. Bỏ trống thì Diro lấy giá trong Map sản phẩm, không có nữa thì lấy giá gốc sản phẩm. |
| `item_name` | Tên in trên đơn. Bỏ trống thì dùng tên sản phẩm trên Diro. |

### Các trường khác (không bắt buộc)

| Trường | Mô tả |
|---|---|
| `idempotency_key` | Mã đơn bên web của bạn. Gửi lại cùng mã thì Diro **trả lại đơn cũ, không tạo đơn trùng**. Nên luôn gửi để an toàn khi gọi lại do mạng lỗi. |
| `shipping_fee` | Phí ship (VNĐ). Bỏ trống thì Diro tính theo cấu hình ship của sản phẩm. |
| `note` | Ghi chú đơn, tối đa 300 ký tự. |
| `source_url` | Link trang khách đặt hàng. |
| `device_id` | Lấy từ input ẩn `diro_device_id` (script Diro tự thêm vào form). |
| `client_ip`, `user_agent` | IP và trình duyệt **của khách** (server bạn đọc từ request). Giúp Meta khớp chuyển đổi tốt hơn. |
| `ad` | Mã quảng cáo, xem mục tiếp theo. |

### Mã quảng cáo: `ad`

Script Diro tự thêm các **input ẩn** vào mọi form trên trang, tên dạng `diro_<tên>`. Khi khách
bấm đặt hàng, server của bạn nhận được các giá trị này cùng dữ liệu form. Bạn chỉ cần **bỏ tiền tố
`diro_`** và gửi vào `ad`:

| Input ẩn trong form | Gửi vào |
|---|---|
| `diro_gclid`, `diro_gbraid`, `diro_wbraid` | `ad.gclid`, `ad.gbraid`, `ad.wbraid` |
| `diro_fbclid` | `ad.fbclid` |
| `diro_utm_source` … `diro_utm_term` | `ad.utm_source` … `ad.utm_term` |
| `diro_fbp`, `diro_fbc` | `ad.fbp`, `ad.fbc` |
| `diro_device_id` | `device_id` (ngoài `ad`) |

Nếu form của bạn không gửi theo kiểu `<form>` thông thường (ví dụ gọi `fetch` bằng JavaScript),
hãy tự đọc giá trị các input `diro_*` trong form và gửi kèm lên server.

## Map sản phẩm

Khi gửi bằng `item_text`, Diro khớp chữ đó với bảng **Map sản phẩm** trong **Cấu hình landing**:

1. Trùng khớp hoàn toàn (không phân biệt hoa thường, dấu cách) được ưu tiên.
2. Nếu không có, Diro chọn dòng map mà chữ này **chứa** hoặc **nằm trong**, dòng dài nhất thắng.
3. Không khớp dòng nào: dùng **sản phẩm mặc định** nếu bạn đã đặt.
4. Không có mặc định: đơn vẫn được tạo với **dòng hàng tự do**, ghi chú
   `[Landing] Chưa map: "…"` để nhân viên sửa khi duyệt đơn.

Mỗi dòng map có thể đặt sẵn số lượng (ví dụ "Combo 2 hộp" = 2 hộp). Khi đó số lượng thật bằng
số lượng trong map **nhân** với `quantity` bạn gửi.

Các giá trị chưa map được liệt kê trong **Cấu hình landing → Map sản phẩm** để bạn map thêm.

## Kết quả trả về

**Tạo đơn mới**: HTTP `201`. **Trùng `idempotency_key`** (trả lại đơn cũ): HTTP `200`.

```json
{
  "ok": true,
  "order_ref": "aBcD1234",
  "order_id": 123456,
  "total": 299000,
  "created": true,
  "conversion": "queued",
  "conversion_meta": "none"
}
```

| Trường | Mô tả |
|---|---|
| `order_id`, `order_ref` | Mã đơn trên Diro. |
| `total` | Tổng tiền đơn (tiền hàng + phí ship). |
| `created` | `false` khi đây là đơn cũ trả lại theo `idempotency_key`. |
| `conversion` | Chuyển đổi Google Ads: `queued` (đang gửi), `no_click_id` (khách không đến từ quảng cáo Google), `skipped_dedup` (đã gửi cho lượt click này rồi), `none`. |
| `conversion_meta` | Chuyển đổi Meta: `queued`, `skipped_dedup`, hoặc `none` (landing chưa cấu hình Meta). |

Đơn vào Diro ở trạng thái **Mới, chưa duyệt**, giống đơn AI tạo, để nhân viên gọi xác nhận.

## Lỗi thường gặp

Lỗi do Diro trả có dạng `{"message": "...", "error_code": "..."}`.

| HTTP | Mã / nội dung | Cách xử lý |
|---|---|---|
| 401 | `Thiếu API key.` | Thiếu header `Authorization: ApiKey <key>`. |
| 401 | `API key không hợp lệ hoặc đã bị khoá.` | Key sai, hoặc đã bấm Tạo key mới. Dùng key mới nhất. |
| 400 | Lỗi theo từng trường, ví dụ `{"customer": {"phone": [...]}}` | Thiếu hoặc sai kiểu dữ liệu. Xem lại mục Các trường. |
| 422 | `invalid_phone_number` | SĐT không phải số di động Việt Nam 10 số. |
| 422 | `no_items` | `items` rỗng. |
| 404 | `product_not_found` | `public_id` không có trong cửa hàng (hoặc sản phẩm đang hết hàng). |
| 410 | `landing_inactive` | Landing đã ngắt kết nối trên Diro. |
| 429 | | Gửi quá nhanh (giới hạn 120 đơn/phút mỗi IP). Đợi rồi gửi lại. |
| 500 | `order_creation_failed` | Lỗi phía Diro. Gửi lại với **cùng `idempotency_key`**. |

## Code mẫu

### PHP

```php
<?php
$payload = [
  'idempotency_key' => 'web-order-' . $orderId,
  'customer' => [
    'name'    => $_POST['name'],
    'phone'   => $_POST['phone'],
    'address' => $_POST['address'] ?? '',
  ],
  'items' => [
    ['item_text' => $_POST['product'], 'quantity' => (int)($_POST['quantity'] ?? 1)],
  ],
  'source_url' => $_SERVER['HTTP_REFERER'] ?? '',
  'device_id'  => $_POST['diro_device_id'] ?? '',
  'client_ip'  => $_SERVER['REMOTE_ADDR'] ?? '',
  'user_agent' => $_SERVER['HTTP_USER_AGENT'] ?? '',
  'ad' => [],
];
foreach (['gclid','gbraid','wbraid','fbclid','utm_source','utm_medium','utm_campaign',
          'utm_content','utm_term','fbp','fbc'] as $k) {
  $payload['ad'][$k] = $_POST['diro_' . $k] ?? '';
}

$ch = curl_init('https://api.diro.ai/api/landing/v1/orders/');
curl_setopt_array($ch, [
  CURLOPT_POST => true,
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_TIMEOUT => 15,
  CURLOPT_HTTPHEADER => [
    'Authorization: ApiKey ' . getenv('DIRO_API_KEY'),
    'Content-Type: application/json',
  ],
  CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE),
]);
$body = curl_exec($ch);
$status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);
```

### Node.js (Express)

```js
const AD_KEYS = ['gclid', 'gbraid', 'wbraid', 'fbclid', 'utm_source', 'utm_medium',
  'utm_campaign', 'utm_content', 'utm_term', 'fbp', 'fbc'];

app.post('/dat-hang', express.urlencoded({ extended: true }), async (req, res) => {
  const f = req.body;
  const payload = {
    idempotency_key: `web-order-${f.order_id}`,
    customer: { name: f.name, phone: f.phone, address: f.address || '' },
    items: [{ item_text: f.product, quantity: Number(f.quantity || 1) }],
    source_url: req.get('referer') || '',
    device_id: f.diro_device_id || '',
    client_ip: req.ip,
    user_agent: req.get('user-agent') || '',
    ad: Object.fromEntries(AD_KEYS.map((k) => [k, f[`diro_${k}`] || ''])),
  };

  const r = await fetch('https://api.diro.ai/api/landing/v1/orders/', {
    method: 'POST',
    headers: {
      Authorization: `ApiKey ${process.env.DIRO_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  const data = await r.json();
  // r.status 201 = đơn mới, 200 = đơn đã có (trùng idempotency_key)
  res.redirect('/cam-on');
});
```

### cURL (thử nhanh)

```bash
curl -X POST https://api.diro.ai/api/landing/v1/orders/ \
  -H "Authorization: ApiKey API_KEY_CUA_BAN" \
  -H "Content-Type: application/json" \
  -d '{"customer":{"name":"Test","phone":"0912345678","address":"Hà Nội"},
       "items":[{"item_text":"Combo 2 hộp","quantity":1}]}'
```

:::caution Lệnh cURL trên tạo đơn thật
Đơn tạo qua API là đơn thật (đèn landing sẽ chuyển xanh, có thể gửi chuyển đổi nếu có mã
quảng cáo). Để thử mà không ảnh hưởng số liệu, dùng nút **Gửi đơn thử** trong Cấu hình landing:
đơn thử ghi chú "ĐƠN TEST", không gửi chuyển đổi và tự xoá sau 1 giờ.
:::

## Kiểm tra đã kết nối xong chưa

Đèn trạng thái ở thẻ landing cho biết tiến độ:

| Đèn | Ý nghĩa |
|---|---|
| ⚪ **Chờ tín hiệu** | Diro chưa nhận được gì: chưa thấy script và chưa có đơn. |
| 🟡 **Đã thấy script** | Script Diro đã chạy trên web (có người mở trang). Chưa có đơn qua API. |
| 🟢 **Đã nhận đơn** | Diro đã nhận ít nhất 1 đơn thật qua API. Đơn thử không bật đèn xanh. |

Đèn vẫn xám sau khi dán script: mở lại trang web một lần (xoá cache nếu có), kiểm tra script
đã nằm trước `</body>` và đúng script của landing này.
