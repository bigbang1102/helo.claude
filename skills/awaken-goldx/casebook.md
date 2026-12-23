# GoldX-Mobile Casebook

สะสมความรู้ต่อบัค/หน้าจอ/เคสที่เจอจริง — Playbook หลักอยู่ที่ `SKILL.md` ข้างไฟล์นี้ ห้ามแก้ของเดิม append ท้ายไฟล์เท่านั้น

---

## Environment setup บันทึกครั้งแรก — 2026-09-14 ถึง 2026-09-16

เครื่อง Windows สด ไม่เคยลง Flutter tooling มาก่อนเลย ตั้งสำเร็จครบ: winget (Android Studio, FVM standalone, Ruby 3.3 with DevKit, Temurin JDK17), Flutter 3.27.4 ผ่าน fvm, AVD Pixel 8 API 34, clone GoldX-Mobile + gold_x_core (sibling repo ที่ `C:\git\gold_x_core`)

**เจอปัญหาหลักระหว่างทาง** (รายละเอียดเต็มอยู่ retrospective `~/oracle/ψ/memory/retrospectives/2026-09/16/17.40_goldx_flutter_env_and_light_theme.md`):
- ไฟล์ที่สร้างผ่าน sandboxed PowerShell มองไม่เห็นจากเครื่องจริง แม้ reboot — แก้ด้วย `dangerouslyDisableSandbox: true`
- Gradle 8.12 + JDK25 (ที่ลงมาโดย default ล่าสุดสุด) เข้ากันไม่ได้ → pin JDK17 ผ่าน `~/.gradle/gradle.properties`
- RAM เต็มเพราะ Gradle daemon ค้างหลาย version จากหลายโปรเจคบนเครื่องเดียวกัน (7.4.2, 7.5, 8.4, 8.9, 8.12.1, 8.13 ล้วนไม่เกี่ยวกับ GoldX ที่ใช้ 8.12) — kill เฉพาะตัวที่ version ไม่ตรง

---

## Light theme — สรุปทุกจุดที่สำรวจเจอ (survey 2026-09-15/16)

Feature light/dark theme มีอยู่แล้วในโค้ด (`lib/main_app.dart` อ่าน `StorageService.isLightTheme`, toggle จริงอยู่ที่ `user_settings_profile.dart:301-310`) — งานคือ**ไล่แก้แต่ละหน้าที่ยังสีตก** ไม่ใช่สร้าง feature ใหม่

**สถานะรวม ณ ท้าย session (2026-09-16)**: ทุกจุดด้านล่างถูก **revert กลับหมดแล้ว** ตามคำขอ user (จะไปประชุมทีมก่อนตัดสินใจ design ที่ถูกต้อง) — โค้ดที่ระบุด้านล่างคือ**สิ่งที่เคยพิสูจน์แล้วว่าใช้ได้จริง** เอาไป apply ใหม่ได้ทันทีไม่ต้องสืบซ้ำ

### 1. `lib/main_app.dart` — เปิด light mode
Cherry-pick มาจาก commit `19cc5594` บน branch `feature/training_flutter` (ยังไม่ merge เข้า `develop`) — แก้ 3 ไฟล์: `main_app.dart`, `user_settings_profile_controller.dart`, `user_settings_profile.dart` เปลี่ยน `themeMode: ThemeMode.dark` (hardcode) เป็นอ่านจาก storage

### 2. `lib/module/all_gold_portfolio/view/widget/all_gold_portfolio_by_wallet_header.dart:37`
**อาการ**: การ์ด "กำไร/ขาดทุน" (บน) กับการ์ด "กระเป๋าทอง" (ล่าง) สีไม่ตรงกันในโหมดสว่าง มีรอยต่อเทาจางๆ
**สาเหตุ**: `color: Get.theme.extraColor.containerOrderColor` = `Color(0x19979FAC)` (เทา-ฟ้าโปร่งใส 10%) **ค่าเดียวกันเป๊ะทั้ง light.dart/dark.dart** — บนพื้นมืดกลืนหาย บนพื้นขาวเห็นเป็นคราบ
**แก้**: เปลี่ยนเป็น `theme.cardColor` (ตรงกับ `cardBackground` ที่การ์ดล่างใช้อยู่แล้วเป๊ะทั้งสองโหมด: light=`0xFFFFFFFF`, dark=`0xFF303030`)
**ระวัง**: เคยมีคนแก้เป็น `Get.textTheme.bodyLarge!.color!` (ผิด — เอาสีตัวอักษรมาใช้เป็นพื้นหลัง จะได้การ์ดเกือบดำในโหมดสว่าง) ห้ามใช้ pattern นี้

### 3. `lib/module/account/views/account_gold_bar_page.dart` (ไอคอนปฏิทิน "วันที่นัดรับทอง")
**อาการ**: ไอคอนปฏิทินหายไปในโหมดสว่าง (มองไม่เห็นเลยในช่อง input)
**สาเหตุ**: `SvgPicture.asset(Assets.svgs.svgCalendarIcon.path, colorFilter: ColorFilter.mode(Colors.white, BlendMode.srcIn))` — ขาวล้วน hardcode
**แก้**: `Get.textTheme.bodyLarge!.color!` (เทียบ pattern ไอคอนลูกศรข้างเคียงในไฟล์เดียวกันที่เขียนถูกอยู่แล้ว: `Get.textTheme.bodyLarge!.color!`)

### 4. `lib/module/trade/views/trade_page.dart` — 3 จุดในไฟล์เดียว
- **`_buildLimitPreDay()` (เครดิตซื้อ/ขายรายวัน กล่อง)**: `color: const Color(0x19979FAC)` + `AppTextColor.whiteDefault` (ตัวหนังสือ 4 จุด) → เปลี่ยนเป็น `Get.theme.extraColor.cardBackground2` + `AppTextColor.textMain`
- **`_buildAccountWallet()` (เลือกบัญชีทอง กล่อง)**: เหมือนกันเป๊ะ (`Color(0x19979FAC)` + `whiteDefault` 2 จุด) → fix แบบเดียวกัน
- **`_buildStatusButton()` (ปุ่ม "ทั้งหมด/รอราคา/สำเร็จ" filter ประวัติซื้อขาย)**: active state ใช้ `Get.theme.colorScheme.onPrimary` (ขาวล้วน `0xFFFFFFFF`) เป็นทั้งสีขอบและตัวหนังสือ บน container ที่ไม่มี fill สี (แค่ `border:`) → กดเลือกแล้วหายสนิทบนพื้นขาว **แก้**: เปลี่ยนเป็น `Get.theme.colorScheme.primary` (เขียวแบรนด์ `0xFF2FC395` เหมือนกันทั้งสองโหมด — ดูดีกว่าเดิมด้วยเพราะ "active" ควรเด่นเป็นสีเขียวอยู่แล้ว)

**ข้อยกเว้นในไฟล์เดียวกัน — ห้ามแก้**: ปุ่ม "ขาย/ซื้อ" (บรรทัด ~604-660) ก็มี `Color(0x19979FAC)` + `whiteDefault` เหมือนกัน แต่นั่นคือ **loading-skeleton placeholder** (`controller.isLoading.value ? Color(0x19979FAC) : Get.theme.extraColor.sell/buy`) — โผล่แค่ตอนโหลดสั้นๆ พอโหลดเสร็จเป็นสีแดง/เขียวจริง ข้อความขาวบนพื้นแดง/เขียวถูกต้องอยู่แล้ว **ไม่ใช่บัค**

### 5. `lib/module/gold_withdraw_history/views/gold_withdraw_history_detail_page.dart` (ปุ่ม "บันทึก" ใน "สถานะโอนทอง")
**อาการ**: กรอบปุ่มสีเข้ม/หนักเกินไป ไม่ตรงกับที่ design ตั้งใจ
**สาเหตุ**: ปุ่มใช้ `AppButtonStyle.base` (ซึ่ง widget `AppButton` **เพิกเฉย parameter `borderColor` โดยสิ้นเชิง** สำหรับ style นี้ — เช็คซอร์ส `gold_x_core/lib/widget/app_button.dart:275-283` ยืนยันแล้ว `side:` เป็น `null` เว้นแต่ style เป็น `outline`/`outlineTransparent`/`outlineBackground`) เส้นขอบที่เห็นจริงมาจาก `DecoratedBox` ที่ครอบข้างนอกใช้ trick `boxShadow` (`blurRadius:0, spreadRadius:2` = ทำให้ดูเหมือนเส้นขอบ) แต่สี shadow ดัน hardcode เป็น `Theme.of(context).colorScheme.shadow` (เทาเข้มโปร่งแสง) แทนที่จะใช้ `Get.theme.extraColor.line` ที่ตั้งใจส่งเข้า (แต่ไม่มีผลเพราะ parameter ผิดจุด)
**แก้**: เปลี่ยนสี `boxShadow` เป็น `Get.theme.extraColor.line!` (ตรงกับที่ `borderColor:` ตั้งใจไว้)
**บทเรียนทั่วไป**: ถ้าเห็น widget ส่ง `borderColor:`/parameter คล้ายกันเข้าไป แต่ผลลัพธ์ไม่ตรง ให้ **เช็คซอร์สของ widget นั้นก่อนว่า parameter ตัวนั้นมีผลจริงไหมในทุก style/state** อย่าสมมติว่า parameter ที่ส่งเข้าไปจะถูกใช้เสมอ

### 6. `lib/module/top_up/view/top_up_summary_page.dart` (วันที่ทำรายการ ไม่เป็นภาษาไทย)
**อาการ**: วันที่โชว์เป็น "15 Sep 2026" (อังกฤษ + ค.ศ.) ต่างจากหน้าอื่นในแอปที่เป็นไทย+พ.ศ.
**สาเหตุ**: `DateFormat('dd MMM yyyy | HH:mm')` ธรรมดา ไม่ระบุ locale
**แก้**: ใช้ `CustomDateFormat` (มีอยู่แล้วใน `gold_x_core/lib/util/custom_dateformat.dart`, ใช้แล้วจริงใน 4 ไฟล์ของ `point_coupon` module):
```dart
final locale = Get.locale!;
final DateFormat dateFormat = CustomDateFormat(
  'dd MMM yyyy | HH:mm',
  locale.languageCode.toString(),
);
```
`CustomDateFormat` แปลงเดือนเป็นไทยย่อ + **บวก 543 ปีอัตโนมัติเมื่อ locale เป็น 'th'** — ผลลัพธ์: "15 ก.ย. 2569" **สถานะ: ยังอยู่จริง ไม่โดน revert** (รอดจากการสลับ branch เพราะไม่ชนกับ develop's version ของไฟล์)

### 7. `lib/module/transaction/views/transaction_gold_saving_portfolio_page.dart` (banner "ออมตามใจ" ในหน้าออมทอง) — **พักไว้ ไม่แก้**
**อาการ**: banner โฆษณา (รูปจาก `_transactionsController.adBannerSaving[index].url`, โหลดผ่าน `Image.network`) มีตัวหนังสือ/checklist สีขาวหายไปในโหมดสว่าง เหลือแค่รูปเหรียญทอง
**สาเหตุ**: **ไม่ใช่ code bug** — banner เป็นรูปภาพเดียวทั้งก้อนจาก CMS/admin panel (ไม่ใช่ Flutter Text widget) ออกแบบด้วยตัวหนังสือขาวบนพื้นโปร่งใส สมมติว่าไปวางบนการ์ดมืด `BannerInfo` model มี field `url`/`image` เดียว ไม่มีเวอร์ชัน light/dark แยก
**ทางแก้ที่เสนอไว้ (ยังไม่ทำ)**: (ก) ล็อกพื้นหลังการ์ดนี้เป็นสีเข้มตายตัวเสมอไม่ตาม theme (เร็ว แต่ทำให้การ์ดนี้ "ไม่ light mode" ตลอดไป) หรือ (ข) ขอทีม design/content ทำรูป banner เวอร์ชัน light เพิ่ม — **user เลือกจะรอ user ตัดสินใจ/รอ design ใหม่ ห้ามแก้เองจนกว่าจะได้คำตอบ**

---

## Time picker — จำกัดเวลาในอนาคต (top_up transfer) — สำรวจ+ทำแล้ว revert 2026-09-16, **reimplement 2026-09-22**

**สถานะ 2026-09-22**: เขียนใหม่ทั้งหมดตามแนวทางด้านล่าง (ยังไม่ commit ทั้ง 2 repo, ยังไม่ทดสอบบนเครื่องจริง — รอ user stop+rerun app แล้วทดสอบ) โจทย์รอบนี้ user ให้ข้อสรุปครบ 4 ข้อ:
1. ช่อง "เวลา" ต้อง `isDisabled` จนกว่าจะเลือก "วันที่โอน" ก่อน (ใช้ prop `isDisabled` ที่มีอยู่แล้วของ `GgwFormTimeInput` ไม่ต้องเพิ่ม prop ใหม่)
2. เลือกวันนี้ → ห้ามเลือกเวลาในอนาคต (โจทย์เดิม)
3. เลือกวันอื่นที่ไม่ใช่วันนี้ (ในอดีต เพราะ `lastDate` ล็อกอยู่แล้ว) → เลือกเวลาได้ทุกช่วงเหมือนเดิม
4. OCR อัปโหลดสลิปทีหลังต้องทับข้อมูลที่กรอกมือไว้ก่อนได้ และแก้ไขได้ทุกช่อง — **เช็คแล้วโค้ดเดิมทำอยู่แล้ว** (`top_up_main_page_controller.dart:receiptOcr()` set `.value =`/TextEditingController ทับตรงๆไม่มีเงื่อนไข isEmpty กัน) ไม่ต้องแก้อะไรเพิ่ม

**ไฟล์ที่แก้รอบนี้**:
- `gold_x_core/lib/widget/ggw_form_time_input.dart`: เพิ่ม `maxHour`/`maxMinute` (nullable, default null = ไม่จำกัด, backward compat กับอีก 2 caller คือ `demo_page.dart`/`payment_attach_proof_page.dart` — analyze แล้วสะอาดทั้งคู่) ส่งต่อเข้า `GGWCustomTime.show()`; ใน `show()` ห่อด้วย `StatefulBuilder`, hour picker จำกัด `List.generate(maxHour+1,...)`, minute picker คำนวณ `minuteLimitForHour(hour)` แล้วใช้ `key: ValueKey(minuteCount)` บังคับ rebuild+scrollController ใหม่ (เทคนิคเดิมที่พิสูจน์แล้วจากรอบ 09-16)
- `GoldX-Mobile/lib/module/top_up/view/top_up_transfer/top_up_transfer_page.dart`: ห่อ `GgwFormTimeInput` ด้วย `Obx()` อ่าน `controller.dateInput.value` (String `dd/MM/yyyy`) → parse เทียบ y/m/d กับ `DateTime.now()`; ส่ง `isDisabled: selectedDate==null`, `maxHour/maxMinute` เมื่อ isToday; ที่ `onChanged` ของช่องวันที่ เพิ่ม logic ล้าง `timeInput`/`timeTextEditingController` ถ้าเปลี่ยนวันที่มาเป็นวันนี้แล้วเวลาที่เคยเลือกไว้กลายเป็นอนาคต (เดา UX เอง ไม่ได้อยู่ในโจทย์ตรงๆ — ต้องขอ user ยืนยันว่าต้องการพฤติกรรมนี้จริงไหม)

**Test path**: ใช้ local `path:` override ทั้ง 2 จุดใน `GoldX-Mobile/pubspec.yaml` (`dependencies`+`dependency_overrides`) ชี้ `C:/git/gold_x_core` — **`flutter pub get` แล้วต้อง stop+rerun app ทั้งโปรเซส ไม่พอแค่ Hot Restart** (pubspec/package_config เปลี่ยน ตัว process ที่รันค้างอยู่ไม่ re-resolve dependency ให้) `flutter analyze` สะอาดทั้ง 2 repo (เหลือแต่ pre-existing warning ไม่เกี่ยวกับไฟล์ที่แก้)

**⚠️ ห้ามลืม**: `pubspec.yaml` ตอนนี้ชี้ `path:` local ชั่วคราวเพื่อเทส ห้าม commit ทับ git ref เดิมจนกว่า gold_x_core repo จะ publish จริง (commit+tag+bump ref — ต้องขอ user อนุมัติ); ถ้า user commit GoldX-Mobile ตอนนี้โดยไม่รู้ตัว จะเผลอ commit pubspec.yaml ที่ชี้ path เครื่องตัวเองไปด้วย

---

### เวอร์ชันเดิม 2026-09-16 (ก่อน revert — เก็บไว้อ้างอิง แนวทางหลักเหมือนเดิม)

**โจทย์**: หน้า "แนบหลักฐานการโอนเงิน" (top_up) มีช่อง "วันที่โอน" (ถูกแล้ว จำกัด `lastDate: DateTime.now()`) กับ "เวลา" (ไม่มีการจำกัดเลย) — ถ้าเลือกวันนี้ต้องเลือกเวลาในอนาคตไม่ได้

**เจอว่าไม่มี logic นี้อยู่ที่ไหนในโปรเจคเลย** (grep `isAfter(DateTime.now())`/`maxTime` ทั้ง lib/ ไม่เจอ) — ต้องสร้างใหม่ ไม่ใช่ copy ของเดิม

**Widget ตัวที่ต้องแก้เป็น shared component** (`gold_x_core/lib/widget/ggw_form_time_input.dart`, class `GGWCustomTime`) ใช้ `CupertinoPicker` แบบ hardcode `List.generate(24, ...)`/`List.generate(60, ...)` ไม่มีช่องจำกัด max เลยในตัวเดิม

**วิธีที่ implement แล้วได้ผลจริง** (โค้ดเต็มหายไปกับ revert แต่แนวทางพิสูจน์แล้วถูก เอาไปทำใหม่ได้):
1. เพิ่ม `maxHour`/`maxMinute` optional parameter ใน `GgwFormTimeInput` + `GGWCustomTime.show()` (default null = ไม่จำกัด, backward compatible กับที่ใช้อยู่แล้วอีก 1 หน้า `payment_attach_proof_page.dart`)
2. ห่อ modal bottom sheet ด้วย `StatefulBuilder` (เดิมไม่มี — เป็น static content ไม่ rebuild) ให้ minute wheel หดตามจำนวนเมื่อ hour scroll ไปถึง `maxHour`
3. ใช้ `key: ValueKey(minuteCount)` บน minute `CupertinoPicker` บังคับให้ rebuild fresh พร้อม `FixedExtentScrollController` ใหม่เมื่อ count เปลี่ยน (กัน scroll position ค้างผิดช่วง)
4. ฝั่ง caller (`top_up_transfer_page.dart`) ห่อ `GgwFormTimeInput` ด้วย `Obx()` อ่าน `controller.dateInput.value` เทียบ `DateTime.now()` ทีละ year/month/day (ห้ามเทียบ `DateTime` ตรงๆ เพราะมี time ปนอยู่ด้วย) แล้วส่ง `maxHour: isToday ? now.hour : null, maxMinute: isToday ? now.minute : null`

**⚠️ พลาดจริงตอน implement**: refactor `GGWCustomTime.show()` แบบ patch เป็นชิ้นๆ (หลาย Edit call) โดยไม่วางแผนโครงสร้างวงเล็บทั้งฟังก์ชันก่อน ได้โค้ด `{ { return SafeArea(...) } }` ซ้อนผิดจังหวะ ต้อง Read ไฟล์เต็มแล้วเขียนใหม่ทั้ง method รอบสอง — **ครั้งหน้าถ้าต้อง refactor closure/widget tree ที่ซับซ้อน ให้ Read ทั้งไฟล์ วางแผน diff เต็มก่อน แล้ว Edit ทีเดียวให้ครบ ไม่ patch สุ่มเป็นจุดๆ**

**เทส path**: ทำผ่าน local `path:` dependency override ก่อน (ดู SKILL.md ข้อ 7) — `flutter analyze` ผ่านสะอาดทั้ง `gold_x_core` repo standalone และ `GoldX-Mobile` ที่ import ใช้ (มีแค่ pre-existing info-level lint ไม่เกี่ยว)

---

## KYC/Address form — mechanism auto-fill รหัสไปรษณีย์ — สำรวจ+แก้แล้ว 2026-09-16

**Cascading dropdown**: ประเทศ(ไทย) → จังหวัด → อำเภอ/เขต (ต้องมี `province.id`) → ตำบล/แขวง (ต้องมี `district.id`)

**API endpoint chain** (`gold_x_core`/main app repository):
- `POST /master-service/province/get-province-list-pagination`
- `POST /master-service/district/get-district-list-pagination` (body: `{districtId}` ผิด ต้องเป็น `{provinceId}`... เช็คจริงจาก network log: body คือ `{provinceId: X}`)
- `POST /master-service/sub-district/get-sub-district-list-pagination` (body: `{districtId}`) — **response แต่ละตำบลมี field `postCode` ติดมาด้วยในตัวเลย** (ยืนยันจาก Flutter DevTools Network tab จริง: `postCode: '71180'`)

**Widget**: `GgwFormSelect` (จาก `gold_x_core`) + `onNavigateTo: AppRoutes.ggwSelectOptionPage`, `optionType: GgwSelectOptionType.subDistrict` — return `Option` object ที่มี `.postCode` field มาด้วยเสมอ (มาจาก `ggw_select_option_controller.dart` เรียก `_mstRepo.getSubDistrict()` ตรงๆ ไม่ว่าจะเรียกจากหน้าไหน)

**Repository method `ggw_master_service_repository.dart`**: มี `findSubDistrictPostCode({districtId, subDistrictId})` เป็น **fallback เฉพาะ flow OCR** (กรณีอ่านบัตรประชาชนได้แค่ id ไม่มี postCode ติดมา) — flow เลือกด้วยมือ (dropdown) ไม่ใช้ fallback นี้ เพราะ postCode มากับ list อยู่แล้ว

### หน้าที่ทำถูกอยู่แล้ว (ต้นแบบ)
`lib/module/kyc/views/kyc_address_info_page.dart:814-821` (และ 1305-1311 อีกจุดสำหรับ "ที่อยู่ปัจจุบัน" ใน flow เดียวกัน):
```dart
onChanged: (val) {
  _controller.infoForm.update((form) {
    form?.subDistrict = val;
    form?.postCode = val.postCode;
  });
  _controller.addressPostalCode.text = val.postCode ?? '';
},
```

### หน้าที่ขาด แก้แล้ว — `lib/module/user_settings/views/change_address/` (4 ไฟล์)
ทุกไฟล์เคยเขียนแบบ "เคลียร์ zipcode ทิ้ง" ตอนเลือกตำบล (ไม่ auto-fill) — pattern เดิมที่พังเหมือนกันหมดทั้ง 4 หน้า (ไม่ใช่แค่หน้าเดียว ทั้งที่ user คิดว่าบางหน้าทำถูกอยู่แล้ว — **ความเชื่อของ user ที่ว่า "หน้า X ทำถูกแล้ว" อาจเป็นเพราะเคยมีข้อมูลเก่า saved ไว้ ไม่ใช่เพราะ auto-fill ทำงานจริง — ต้องทดสอบด้วยการกรอกใหม่ทั้งหมด ไม่ใช่แค่เปิดดูข้อมูลเก่า ถึงจะแยกได้ว่า bug จริงไหม**):

| ไฟล์ | field/controller name |
|---|---|
| `user_settings_change_current_address.dart` | `form?.currentAddress`, `currentZipCodeController` |
| `user_settings_change_working_address.dart` | `form?.workAddress`, `workZipCodeController` |
| `user_settings_change_house_regis_address.dart` | `form?.houseRegistrationAddress`, `houseZipCodeController` |
| `user_settings_change_document_address.dart` | `form?.documentAddress`, `mailingZipCodeController` (⚠️ ชื่อ controller ไม่ตรงกับชื่อ field/หน้า — "document" ในโค้ด/UI แต่ controller ชื่อ "mailing") |

Fix pattern เดียวกันทุกไฟล์ (เปลี่ยนจาก clear เป็น copy `val.postCode`):
```dart
onChanged: (val) {
  _controller.formObj.update((form) {
    form?.xxxAddress?.subDistrict = val;
    form?.xxxAddress?.zipcode = val.postCode;
    _controller.xxxZipCodeController.text = val.postCode ?? '';
  });
},
```
**สถานะ: แก้แล้ว ยังอยู่จริงในโค้ด (verify ล่าสุดด้วย grep)** — ยังไม่ commit

**ค้างสำรวจ**: อาจมีอีกหน้าที่มี pattern เดียวกัน (ยังไม่ไล่ครบทั้งแอป) — ถ้าเจอฟอร์มที่อยู่ใหม่ที่มี `subDistrict` selector ให้เช็ค `val.postCode` ก่อนเสมอว่ามีการ copy เข้า zipcode field จริงไหม

---

## Cross-session / multi-agent — บันทึกไว้กันคนถัดไปงง

Session อื่นที่ทำงานบน repo นี้พร้อมกัน (ผ่าน `ListAgents`): ชื่อ pattern `goldx-mobile-XX` — เจอ 2 ตัวในวันเดียว (`goldx-mobile-19` = VS Code extension chat panel, `goldx-mobile-2f` = VS Code terminal CLI ต่อ Remote Control) `SendMessage` ไปหา `goldx-mobile-2f` ยืนยันว่าถึงจริง (ตอบกลับมา) ส่วน `goldx-mobile-19` ส่งไปแล้วเงียบไม่ยืนยัน — **ถ้าไม่ชัวร์ว่า session ไหนรับข้อความได้ ให้ user relay เองแทน อย่าพึ่ง SendMessage เป็นช่องทางเดียว**

---

## 2026-09-17 → 09-21 — Light theme รอบ 2: root cause ระดับ theme token + หน้าคู่ขนาน + สถานะ branch

> อ่านก่อนแก้หน้าใดๆ — รอบนี้เสียเวลาสุดเพราะแก้ไฟล์เดียวจากคู่ 3 ครั้ง (ดู "แผนที่หน้าคู่" ข้างล่าง)

### A. Token ที่ค่า light = dark (หรือ hardcode) → ต้นตอของบั๊กสีเกือบทั้งหมด

| Token | ค่า / พฤติกรรมจริง (ยืนยันจาก `lib/theme/*.dart` + `gold_x_core/lib/widget/app_text.dart`) | ใช้แทนด้วย |
|---|---|---|
| `extraColor.onDark` (และ `AppTextColor.onDark`) | `#2A2A2A` **เท่ากันทั้ง light/dark**; ใช้ 80+ จุด เป็น `fillColor` ของ input / พื้น Container | พื้น input: `extraColor.cardBackground2` ถ้าพื้นหน้า = `colorScheme.surface`; ใช้ `theme.cardColor` ถ้าพื้นหน้า = `cardBackground2` (ไม่งั้นกล่องกลืนพื้น) |
| `colorScheme.onPrimary` | ขาวทั้งสอง theme; ถูกใช้ผิดเป็นพื้นการ์ด | `theme.cardColor` / `extraColor.cardBackground` (light=`#FFFFFF`, dark=`#303030`) |
| `AppTextColor.whiteDefault` | ขาวตายตัว → หายบนพื้นขาว | `AppTextColor.textMain` (= `extraColor.textcolors` ปรับตามธีม) หรือ `bodyText` (= `textTheme.bodyMedium.color`) |
| `AppTextColor.black` | `#2A2A2A` ตายตัว → หายบนพื้นมืด | `textMain` |
| `GgwAppButtonColor.white` / `.dark` | ตั้ง `appTextColor` = สีพื้นเอง (ขาว/ดำ) → **ต้องส่ง `appTextColor:` ทุกครั้ง** ไม่งั้นขาวบนขาว (สไตล์ `outlineBackground` พื้นจริง = `colorScheme.surface`) | ส่ง `appTextColor: Get.theme.textTheme.labelMedium!.color` |
| `FormInput`/`GgwFormInput` label | ใช้ `AppTextColor.textMain` (ตามธีม) **ไม่มี param เปลี่ยนสี** | หน้าที่พื้นมืดตายตัว (เช่น `login_user_page` ใช้ `splashBg`) → ไม่ใช้ `labelText` วาด `AppText(whiteDefault)` เอง |
| `FormInput.textStyle` (null) | fallback `textTheme.bodySmall` = เข้มใน light | ส่ง `TextStyle(color: Colors.white)` บนพื้นมืดตายตัว |
| `GgwFormInputCalendar.fillColor` | default `Colors.transparent` (กลืนพื้นหน้า) | ส่ง `fillColor: theme.cardColor` |
| `GgwCircularProgressIndicator` fontColor | default `colorScheme.onPrimary` (ขาว) → เลข "3/5" หายใน light (วาดอยู่แล้วแต่มองไม่เห็น) | แก้ที่ widget กลาง → `extraColor.textcolors!` (**gold_x_core, ยังไม่ commit** ดูตาราง E) |
| SVG โลโก้ mGold Wallet | `mGold Wallet-01.svg` (`mGoldWallet01`) ตัวหนังสือ `fill="white"` ทั้งหมด; `mGoldWallet_SVG.svg` (`mGoldWalletSVG`) ตัวหนังสือ `#2a2a2a` + `#878991` ("mGold" เข้ม, "Wallet" เทากลาง); ไอคอน G เป็น PNG ฝังทั้งสองไฟล์ (ยืนยันด้วยภาพ render) | **สลับไฟล์ตาม `Get.isDarkMode`** (อย่าใช้ `colorFilter` — จะย้อมไอคอน G ด้วย) |
| SVG `svg_icon_share.svg` | `fill="#E02B1A"` (แดง) ฝังในไฟล์ | `colorFilter: ColorFilter.mode(color, BlendMode.srcIn)` ที่จุดเรียก (ใช้จุดเดียวในแอป) |

**วิธีหาเร็ว**: grep token ทั้ง repo → list ไฟล์ทั้งหมดก่อนแก้ → ดูว่ามี "หน้าคู่" ไหม (ข้างล่าง) → ตัดสินขอบเขตกับ user ครั้งเดียว

### B. แผนที่หน้าคู่ขนาน (แก้ไฟล์เดียว user จะยังเห็นพัง)

| Flow | ไฟล์ A | ไฟล์ B (คู่) |
|---|---|---|
| สมัครสมาชิก (จากหน้า login) | `register/views/register_page.dart`, `register/views/term_page.dart` (**term_page ถูกอยู่แล้ว** ใช้ `cardBackground`) | — |
| **Guest → ซื้อขาย → popup ยืนยันตัวตน KYC** | `register_and_kyc/views/register_and_kyc_page.dart` (+ `_national`, `_personal_info`, `_address_info`, `_select_doc_type`, `register_and_kyc_term_page.dart`) | — |
| KYC standalone (ผู้ใช้ที่สมัครแล้ว) | `kyc/views/kyc_personal_info_page.dart`, `kyc_address_info_page.dart` | คู่ของ `register_and_kyc/*` โค้ดเกือบเหมือนกัน |
| รายละเอียดธุรกรรมกระเป๋า vs เงินระหว่างดำเนินการ | `transaction_wallet/views/money_wallet_history_detail_page.dart` (+ `widgets/wallet_status_detail.dart`, `wallet_card.dart`) | `money_inprogress_status/view/money_inprogress_status_detail_page.dart` (ใช้โลโก้ mGold Wallet เหมือนกัน แต่คนละไฟล์) |
| รายละเอียดธุรกรรมทอง | `transaction/views/transaction_history_detail_page.dart` (+ `widgets/transaction_history/*`) | คนละ flow กับกระเป๋าเงิน |
| การ์ด "กระเป๋าเงิน" หัวหน้า | เติมเงิน `top_up/view/widgets/top_up_header.dart` (Stack 75.h, `start`) | ถอนเงิน `withdraw/view/widgets/withdraw_header.dart` (Container, เดิมไม่ตั้ง align → ชิดโลโก้) |

### C. เคสรายหน้า (ตาม commit ณ 2026-09-21)

- **register / register+KYC / KYC (input ดำ)**: `fillColor` → `cardBackground2` (register, register_and_kyc_page) หรือ `theme.cardColor` (หน้าที่ตั้ง `backgroundColor: cardBackground2` เอง: `*_personal_info_page`, `*_address_info_page`, `kyc_*`); ช่องวันเกิด/หมดอายุเติม `fillColor`
- **login_user_page**: label + "จดจำฉัน/ลืมรหัส" → `AppTextColor.whiteDefault` (พื้น `splashBg` มืดตายตัว); ช่อง username เติม `textStyle: TextStyle(color: Colors.white)`
- **T&C guest (`register_and_kyc_term_page.dart`)**: ถอน `color: AppTextColor.onDark.getColor(context)` ออก 2 Container, การ์ดนอก `onPrimary`→`cardColor`, ตัวหนังสือ `extraColor.white`→`textcolors`
- **ปุ่ม "สแกน" หาย**: ต้นตอ = `GgwAppButtonColor.white` ไม่ส่ง `appTextColor` (ใน `register_and_kyc_page.dart`); `register_page.dart` ใช้ `.dark` + ส่ง `appTextColor` อยู่แล้วเลยไม่เจอปัญหานี้ — **ส่วนที่แก้เพิ่ม (ความกว้าง 0.55/0.28, ไอคอน padding 2.w, `appTextStyle: description`) มาจากทฤษฎี AutoSizeText ที่ไม่เคยพิสูจน์ ไม่ใช่ต้นตอ ควรพิจารณา revert**
- **ประวัติธุรกรรม→รายละเอียด**: `amount_section.dart:43` `whiteDefault`→`textMain`; `money_wallet_history_detail_page.dart` `valueColor: whiteDefault` ×3 → `bodyText`; `wallet_card.dart` ×2 → `textMain`; `wallet_status_detail.dart:21` โลโก้สลับตามโหมด
- **ตั้งราคาขายล่วงหน้า** (`trade_sell_page.dart:371`): `enabledBorder` `colorScheme.surface`→`secondary` ให้เหมือนฝั่งซื้อ (`trade_buy_page.dart:412`)
- **QR PromptPay ออมทอง** (`transaction_gold_saving_qr_payment_page.dart`): ปุ่มบันทึก + เลข step (`_buildNumber`) + ปุ่มแชร์ (ขอบ+ไอคอน) `#E02B1A` → `colorScheme.primary`
- **หน้าเติมเงินสำเร็จ (`top_up_summary_page.dart`)**: "RIGHT OVERFLOWED BY 77 PIXELS" ที่ payment method → ครอบ value `Expanded` + Row `crossAxisAlignment: start` (แก้แล้วบน `develop`)
- **เงินระหว่างดำเนินการ→รายละเอียด**: โลโก้ Gold Gateway→mGold Wallet (สลับไฟล์ตามโหมด), วันที่ดิบ `2026-09-18 17:58` → `'date_and_time'.tr` (`@date | @time น.`) ผ่าน `DateTime.tryParse` (ทดสอบแล้วว่ารับ `yyyy-MM-dd HH:mm`), ปีเป็น ค.ศ. เหมือนหน้าต้นแบบ; หน้ารายการเงินระหว่างดำเนินการยังโชว์วันที่ดิบ (ไม่ได้แก้)
- **การ์ดถอนเงิน**: `withdraw_header.dart` Row เพิ่ม `crossAxisAlignment: start` (branch feature ตอนนี้มีคอลัมน์ "กระเป๋าเงิน + Money Wallet" ต่างจาก develop ต้องดูผลจริง)
- **เมนูไม่ขึ้นทุกหน้า / NoAccessPage**: มาจาก `PagePermissionService.isRouteAvailable` (deny list จาก `getConfigRoles()` backend) — จะ bypass ให้แก้ที่ตัวฟังก์ชันจุดเดียว (`return true;`) ไม่ใช่ 15 จุดใน `user_settings_controller.dart`; หน้า "ธุรกรรม" ขึ้น "ขออภัย คุณไม่ได้สมัครใช้งานฟีเจอร์นี้" = role ไม่มีสิทธิ์จาก backend ไม่ใช่บั๊ก client

### D. เปลี่ยนรูปโปรไฟล์แล้วเด้งหน้าหลัก — วิเคราะห์แล้ว แต่ **fix หาย** (ต้องทำซ้ำ)

- flow: บัญชีของฉัน (`UserSettingsPage`, route `/settings`) → `user_settings_profile_card.dart:64` → `userSettingProfileImageSelectPage` → (ถ่ายรูป: `takeAnImagePage`) → `userSettingProfileImagePreviewPage` → `changeProfileImage()` ที่ `user_settings_controller.dart:559-561` ใช้ `Get.until((route) => Get.currentRoute == AppRoutes.userSettingsPage)` ซึ่งไม่หยุดที่หน้าบัญชี (แอปใช้ `persistent_bottom_nav_bar_v2` นำทางซ้อน — **สมมติฐาน ยังไม่ยืนยัน**) วิ่งไปหน้าหลัก
- แก้รอบแรก (`Get.until` ด้วย route ของ flow เอง) ยังเด้ง; **ข้อควรระวัง**: เอกสาร GetX แนะนำ `Get.currentRoute` ใน predicate ของ `Get.until` อยู่แล้ว
- แนวทางรอบสอง (ยังไม่ผ่านการยืนยันบนเครื่อง): นับ pop ตรงๆ — เพิ่ม `int _profileImageFlowPops = 2;`, ตั้ง `3` ใน callback กล้อง (`navigateTakeNewProfileImage`) และ `2` ใน `pickAnImageFromGallery` ก่อน `navigatePreviewImage()`, แทน `Get.until` ด้วย `for (var i = 0; i < _profileImageFlowPops; i++) { Get.back(); }`
- **สถานะ 2026-09-21: ไม่มีอยู่ใน HEAD/develop/working tree/stash ทั้ง 3 (grep identifier ได้ 0)** — โค้ดยังเป็น `Get.until` เดิมทั้งสอง branch

### E. สถานะงานตาม branch (ตรวจด้วย grep รายไฟล์ 2026-09-21 14:10)

| งาน | `feature/training_flutter` (HEAD `1eaf7148`) | `origin/develop` | อื่นๆ |
|---|---|---|---|
| Light-theme fixes (register/KYC/login/T&C/ประวัติธุรกรรม/QR/ตั้งราคาขาย) | ✅ commit แล้ว (`d4dab8c3`, `1eaf7148`) | ❌ ยังไม่มี | — |
| Postcode auto-fill 4 หน้า (`user_settings/views/change_address/`) | ❌ (`postCode` = 0) | ✅ commit `7b30a194` (bigbang1102) | casebook เดิมเขียนว่า "ยังไม่ commit" = **ล้าสมัย** |
| Payment method Expanded (top_up_summary) | ❌ | ✅ | — |
| โลโก้/วันที่/การ์ดถอนเงิน (money_inprogress + withdraw_header) | ⏳ แก้ค้างใน working tree | ⛔ ถูก revert (`8074ca4c`→`7461ee0b`) แล้ว push | — |
| เปลี่ยนรูปโปรไฟล์กลับหน้าบัญชี | ❌ หาย | ❌ หาย | ต้องทำซ้ำ (หัวข้อ D) |
| **`gold_x_core` `ggw_circular_progress_indicator.dart`** | — | (repo แยก branch `develop`) ⏳ **uncommitted** | GoldX HEAD `pubspec.yaml` ชี้ `git ref v1.0.66` ไม่มี fix นี้ |

**`develop` = โหมดมืดล้วน** (`main_app.dart:47-49` `themeMode: ThemeMode.dark`, `theme`/`darkTheme` เป็น `DarkTheme`) → `Get.isDarkMode` ได้ `true` เสมอ; โค้ดสลับ 2 โหมดต้องอยู่ที่ branch ที่มี light mode (`feature/training_flutter`: `themeMode: _isLightTheme ? light : dark`). user เคยสั่ง revert คอมมิตที่ใส่ `isDarkMode` บน develop (2026-09-21) — **อย่าใส่ตัวสลับโหมดบน develop โดยไม่ถาม**

### F. Git ops ที่ใช้จริง
- ยกเลิกคอมมิตที่ push แล้ว: เช็ค `git branch -r --contains <hash>` + `git rev-list --left-right --count origin/develop...HEAD` → ถ้าอยู่บน origin ใช้ `git revert --no-edit <hash>` (ไม่ push เอง ให้ user กด Push origin) ห้าม reset+force-push
- ตรวจว่างานแก้ยังอยู่ไหมข้าม branch: `git show <ref>:<path> | grep -c '<identifier>'` — **ใช้ identifier ไม่ใช่ประโยคเต็ม** (`dart format` ตัดบรรทัด `zipcode =` ต่อบรรทัดถัดไป ทำให้ grep ประโยคเต็มให้ผลลบเท็จ)
- `git stash list` มี stash ของ GitHub Desktop (`!!GitHub_Desktop<branch>`) — ดูเนื้อด้วย `git stash show -p stash@{N}`

---

## Loading → Skeleton migration — สำรวจ 2026-09-21, **ครบ 22/22 หน้าแล้ว 2026-09-23 (uncommitted, branch `feature/skeleton`)** ⚠️ **[2026-09-24 ตัดขอบเขตเหลือ 8 หน้า — 23 ไฟล์ที่เข้าไม่ถึงถูก revert; อ่านหัวข้อ "Skeleton รอบ 2" และ "แผนที่เข้าถึงหน้า" ท้ายไฟล์ก่อนใช้ข้อมูลด้านล่าง]**

**สถานะล่าสุด (2026-09-23)**: ทำครบทั้ง 22 หน้าแล้ว — นำร่อง 4 หน้าทำเอง (GoldDeliveryStatusDetailPage ทำ 2 รอบเพราะหายจาก branch switch รอบแรก, AllGoldPortfolioMainPage, AllGoldPortfolioByWallet, TopUpMainPage) ที่เหลือ 18 หน้าส่งให้ subagent 5 ทีมทำขนานกัน (ดู session 2026-09-23) ทุกไฟล์ `dart format`+`flutter analyze` ผ่าน 0 error ใหม่ ยังไม่ commit

**เจอระหว่างทาง**: บาง page (TradePriceHistory, กลุ่ม Shopping 3 หน้า) **มีคนอื่น (commit `04d095b1` "merge code 22/5/69") แก้ Skeletonizer ไปแล้วบางส่วนก่อนหน้านี้แล้ว** — ต้องเช็คโค้ดปัจจุบันก่อนเสมอ อย่าสันนิษฐานจากผลสำรวจเก่าเพียงอย่างเดียวว่ายังไม่มีใครแตะ (TradePriceHistory ไม่ต้องแก้อะไรเลย กลุ่ม Shopping มี Skeletonizer ครอบแล้วแต่ยังมีตัวหมุนเก่าซ้อนอยู่ข้างในอีกที ต้องลอกออก ไม่ใช่ห่อใหม่)

**จุดที่ต้องให้ user ทดสอบเป็นพิเศษบนเครื่องจริง**:
1. `TransactionGoldSaving` — auto tab-set หลังโหลดเสร็จ (`toGoldContact: true`) ยังมี `Common.showLoading()` โผล่สั้นๆ ทันทีที่ skeleton หาย (ไม่ได้แก้ เพราะนับเป็นปุ่ม/action ไม่ใช่ page-entry)
2. `ShoppingProductDetailPage` — ภาพสินค้า (`AppCarousel`+`SmoothPageIndicator`) ตอน `mediaList` ว่างชั่วขณะก่อนโหลดเสร็จ ยังไม่เห็นผลจริงบนจอ
3. คูปอง 3 หน้า — banner/รูปมี Skeletonizer ซ้อนกัน 2 ชั้น (ของเดิม+ของใหม่) อาจดู shimmer ซ้อนแปลกๆ
4. `AccountEditGoldContactPage` — รวม 2 fetch เดิม (onReady + getGoldSavingContract) เป็น sequence เดียว ต้องเช็คว่า error path ยังทำงานถูก

## เดิม (ก่อนอัปเดต)

**สถานะ**: `GoldDeliveryStatusDetailPage` + `GoldDeliveryStatusDetailController` แก้เสร็จตามแนวทางที่ตกลงไว้ (เพิ่ม `isLoading`, ลบ `Common.showLoading/hideLoading` เป็น try/finally, ห่อ `Column` เดิมด้วย `Obx(()=>Skeletonizer(enabled: controller.isLoading.value, child: ...))`) — `flutter analyze` สะอาด, `dart format` ผ่าน, **ยังไม่ทดสอบบนเครื่องจริง ยังไม่ commit** เหลืออีก 21 หน้า
**ข้อสังเกตจากนำร่อง**: `ListView.builder(itemCount: ...?.trackingItem?.length ?? 0)` (stepper) จะว่างเปล่าไม่มี bone ให้ shimmer ตอนโหลด (data ยังเป็น null) — **เช็คแล้วต้นแบบ `GoldDeliveryStatusDetailShoppingPage` ก็เป็นแบบเดียวกัน** (`if (trackingItem?.isNotEmpty ?? false)` ไม่ render อะไรตอนว่าง) ถือว่า consistent กับของเดิมที่ user เคย approve ไปแล้ว ไม่ได้เพิ่ม dummy row ให้ (ยังไม่ถูกขอ) — เก็บเป็นข้อสังเกต ไม่ใช่บั๊กใหม่
**diff ไฟล์ page ใหญ่ (233 บรรทัด) เพราะ `dart format` re-indent ทั้งไฟล์จาก nesting ที่เพิ่ม** ไม่ใช่ logic เปลี่ยนเยอะจริง — เตือน user ไว้ก่อนไม่ให้ตกใจตอนดู diff

**กลไกเดิม**: `Common.showLoading()` (`lib/util/common.dart:46`) เปิด `Get.dialog(const AppLoading())` (Lottie, `gold_x_core/lib/widget/app_loading.dart`, ครอบ `PopScope(canPop:false)`) — ธง static `_isLoading` ร่วมทั้งแอป; `hideLoading()` = `Get.back()` ถ้าธงเปิด → **ต้องลบ show/hide เป็นคู่**
**ตัวเลข**: `showLoading` 156 จุด/88 ไฟล์ (บางจุดเป็น comment) vs `Skeletonizer` 124 จุด/91 ไฟล์ (มีอยู่แล้ว) vs `CircularProgressIndicator` ~40 จุด/31 ไฟล์ (ส่วนใหญ่เป็นตัวรอรูป `CachedNetworkImage`)

**แก้ได้จริง 22 หน้า**
- **A (12) โหลดตอนเข้าหน้า หน้ายังไม่มี skeleton**: AccountContractReviewPage, AccountEarlyClosePage, AccountEditGoldContactPage, AccountSelectPage, AccountProvinceSelectPage+AccountBranchSelectPage (controller `AccountSeleteReceiveShopController` ร่วมกัน), ConfirmProductReceiveDetailPage, ConfirmProductReceiveShoppingDetailPage, GoldDeliveryStatusDetailPage, DepositGoldDetailPage, ChatConversationPage, TopUpMainPage (2 รอบ)
- **B (7) มี skeleton แล้วแต่ยังมีตัวหมุนทับ**: AllGoldPortfolioMain, AllGoldPortfolioByWallet, Free/My/RedeemCouponDetail, TradePriceHistory (`updateData()` ถูกเรียกตอนสลับช่วงเวลาด้วย), TransactionGoldSaving (controller ร่วมหลายหน้า) — ⚠️ **ไม่ใช่แค่ลบ showLoading**: เช่น `free_coupon_detail_page.dart:79` Skeletonizer ครอบแค่ภาพแบนเนอร์ (`enabled: fileattach.isEmpty`) ต้องเช็คทีละหน้าว่าครอบทั้งหน้าไหม
- **C (3) ตัวหมุนกลางหน้า**: ShoppingShopViewPage (`isInitialLoading`→`AppLoading`), ShoppingSearchResultPage (`_buildLoading`), ShoppingProductDetailPage (mediaList ว่าง)
- **ยังไม่ตัดสิน**: KYC เปิดแก้ข้อมูล (`openEditKycDialog`→`getCustomerInformationKYC`), `AccountGoldBarPage.getGoldWithDrawUnit`
- **ไม่ควรแก้**: ตัวหมุนตอนกดปุ่ม ~110-130 จุด (บล็อกกดซ้ำ), ตัวรอรูป, LivenessScanPage (รอกล้อง), GoldInstallmentProcessingPage (หน้า "กำลังประมวลผล" ตั้งใจให้หมุน)

**แบบ skeleton ที่แอปใช้ (2 แบบ)**: (1) วาดโครงเอง — `user_settings_menu_container.dart:12-30` (หน้า "บัญชีของฉัน") `Skeletonizer(enabled:true)` + กล่องขาวมุมโค้ง; (2) **ครอบของจริง (แนะนำสำหรับหน้ารายละเอียด)** — `gold_delivery_status_detail_shopping_page.dart:58-71` `Obx(() => Skeletonizer(enabled: controller.isLoading.value, child: <หน้าจริง>))` + controller มี `RxBool isLoading = true.obs` และ set false ใน `finally`; รูปใช้ `ImageSkeletonPlaceholder` (gold_x_core)
**ต้นแบบคู่พร้อมเทียบ**: `GoldDeliveryStatusDetailController` (ยังใช้ตัวหมุน) vs `GoldDeliveryStatusDetailShoppingController` (ทำแล้ว) — ผลต่าง 3 จุด (เพิ่ม `isLoading`, สลับ show/hide เป็นธง, ครอบ Skeletonizer) → **แนะนำนำร่องหน้านี้ก่อน**
**ผลข้างเคียงที่ต้องกัน**: ตัวหมุนเดิมบล็อกการกด/ปุ่มย้อนกลับ (skeleton ไม่บล็อก → ปิดปุ่มตอน `isLoading`, error path เรียก `Get.back` อาจถอยเกิน); ฟังก์ชันที่ใช้ร่วมหลายทางเรียก (refresh, สลับช่วงเวลา); `ListView` ที่ `itemCount = ...?.length ?? 0` ไม่มีแถวให้เป็น bone → ใส่จำนวนแถวหลอก; เช็คทั้ง light/dark
**ไม่มีเทสต์ผูก**: `test/` ไม่มีที่อ้าง `AppLoading/showLoading/Skeletonizer`


---

## Skeleton รอบ 2 — mock ให้เต็มจอ + ตามแบบเดิมของแอป + ตัดหน้าที่เข้าไม่ถึง — 2026-09-24

**ไฟล์ที่เหลือ (16 ไฟล์ · uncommitted · `feature/skeleton`)**: account `gold_bar/select/select_receive_shop` controllers + `account_select/province_select/branch_select` views · all_gold_portfolio controllers×2 + views×2 · gold_delivery_status_detail controller+page · top_up_main_page controller+view · trade_price_history_page · transaction_saving_controller (ลบ `onReady` spinner ซ้อน)
**ไฟล์ที่ revert แล้ว (23 ไฟล์ — ไม่เคย commit จึงกู้ไม่ได้)**: shopping 3 (`shopping_shop_view` / `shopping_product_detail_page` / `shopping_search_result_page`) · สายสัญญา 6 (`account_edit_gold_contact` / `account_contract_review` / `account_early_close` ×controller+page) · deposit_gold_detail 2 · confirm_product_receive_detail 2 · confirm_product_receive_shopping_detail 2 · chat_conversation 2 · point_coupon (free/my/redeem detail) 6

**ลำดับที่เกิด**: (1) user: หน้า "แลกทองหน้าร้าน" เลือกจังหวัดแล้วกลับยังหมุน → `AccountGoldBarController.onSelectBranch()` ใช้ `isLoading` ของหน้า (Skeletonizer ครอบอยู่แล้ว) แทน `Common.showLoading()` (2) user: skeleton ไม่เต็มจอ → mock ตอน `isLoading` (subagent 5 ทีม) (3) user: mock เยอะเกิน คนมาทำต่อจะงง → ลดเป็น `''`/`0` (4) user: แพลตเทิร์นเดิมทำยังไง → พบ `'skeleton <hint>'` แปลงตามนั้น (5) user: shopping ไม่มีในระบบ → พบ `thisGoldPlus` → revert ตามเส้นทางที่ไล่ (ดู "แผนที่เข้าถึงหน้า")

**สิ่งที่พลาด (อย่าซ้ำ)**: ทำ 22 หน้า + subagent 3 รอบโดยไม่เช็ค reachability และไม่ grep convention เดิม → ~60% ต้องรื้อ; ฟันธงผิด 2 ครั้งว่า "เข้าถึงได้" จากการอ่านเงื่อนไขไม่ครบชั้น (Gotcha #12)

**แก้ยังไง (pattern ที่ใช้ซ้ำได้)**: ดู Gotcha #13 ใน SKILL.md (ขอบเขต/convention/mock/ปุ่มนอก Skeletonizer/try-finally) — เคสจริงที่เจอ: ปุ่มใน `bottomNavigationBar:` กดได้ระหว่างโหลดที่ `account_early_close_page` (→ PIN ด้วย contract null), `account_contract_review_page`, `redeem_coupon_detail_page` (`isRedeemable` default true), `my_coupon_detail_page` (`isCouponDisabled` default false + logic จริงถูกคอมเมนต์) — 4 หน้านี้ถูก revert ไปพร้อมกลุ่มที่ gate แล้ว แต่ pattern ยังใช้ได้ทุกหน้าที่มี `bottomNavigationBar`
**ผลตรวจ business (16 ไฟล์ที่เหลือ)**: เป็นการสลับกลไกโหลดล้วน; บั๊กแฝงที่ได้แก้ไปด้วย = `transaction_saving_controller.onReady` (spinner ไม่มี hide คู่), `try/finally` กัน spinner ค้างเมื่อ error; จุดที่จังหวะเปลี่ยนจริง = `top_up_main_page_controller.onInit` เรียก `fetchCustomerAccount()` **หลัง** `Future.wait` ของ 3 fetch (เดิมขนาน/fire-and-forget) → หน้าพร้อมช้าลงเล็กน้อย ข้อมูลสุดท้ายเท่าเดิม (ยังไม่จับเวลาบนเครื่องจริง); `all_gold_portfolio_by_wallet._buildDetail` รับ `lastIdx` แต่ค่าหลังโหลดเท่านิพจน์เดิมทุกประการ; สปินเนอร์ซับมิต/ชำระเงินคงเดิมครบ (`onSubmitGoldSaving` / `processTopupByMBanking` / `_showConfirmOrderDialog`)
**สถานะ**: 16 ไฟล์ analyze 0 error ใหม่ · **ยังไม่ทดสอบบนเครื่องจริง · ยังไม่ commit** · ดูข้อสังเกต GoldDeliveryStatusDetail ในตารางด้านล่าง

---

## แผนที่เข้าถึงหน้า — ไล่จากโค้ด + หลักฐานเครื่องจริง — 2026-09-24

**Build flag `AppConfig.thisGoldPlus`** (`lib/env/env_*.g.dart`): development=false · preproduction=false · production=false · demo=true · uat=true. เครื่อง user (`GoldX dev`) = development → false

**หน้า "บัญชีของฉัน"** (`user_settings_controller.dart` `buildMainMenu()` ~253-437) — แต่ละ section:
| section | รายการ | gate |
|---|---|---|
| `my_gold_transaction` | พอร์ททองรวม(status08→allGoldPortfolioMainPage) · ประวัติซื้อขาย(status10) · สถานะแลกทอง(status16→goldWithdrawPage) | permission เท่านั้น |
| `waiting_confirm` | gold_tranfer_status(1901) · top_up_gold_to_system→depositGoldPage(1902) · confirm_receive_product(status18) | **`if (AppConfig.thisGoldPlus)` ทั้ง section** (บรรทัด 289) → ไม่ขึ้นบน dev |
| `pending_transaction` | money_in_process(06) · gold_in_process(07) · sell_gold_in_pending(20) · my_orders(19) · delivery_status(04→goldDeliveryPage) | permission ต่อรายการ |
| `gold_saving_rumruay_shop` / `investing_portfolio` / `other_list` | my_gold_saving(11) / saving_history(12) · margin 3 รายการ(13-15) · ผ่อนทอง+ตัดดอกเบี้ยขายฝาก | permission (other_list ไม่ติด) |
การ์ดโปรไฟล์: ส่วน "แต้มของฉัน" → `PermissionVisibility(setting03)` **และ** `membertypecode != null` (`user_settings_profile_card.dart:269`) — **screenshot 09-24 16:02 ยืนยันว่าไม่ขึ้น** → point_coupon (free/my/redeem) ทางเข้าเดียวหายหมด

**เมนูรายละเอียดบัญชี** (`account_controller.dart:55-87`, enum `account_menu_item.dart`): ติด `thisGoldPlus`: transfer, transferOther, fillGoldSystem(→depositGoldPage), **contractDetail**(→accountClosedContractHistoryPage), **changeContract**(→accountEditGoldContactPage → แตกไป contract_review + early_close). ไม่ติด: add(trsgold01), buyAndSell, shop(trsgold03→accountGoldShopPage→accountGoldBarPage), addBankAccount, detail, history, rename. `wallet_exchange_gold_from_shop` ใน `transaction_wallet_menu_config.dart` ก็ไป accountGoldShopPage (ไม่ติด flag)
**Shopping**: ทางเข้าเดียวที่ยังเปิด = `HomeShopping()` `home_page.dart:63` (`if thisGoldPlus`) — แท็บ shopping ใน bottom nav (`main_controller.dart:157-179 _setNavBarItemGoldPlus`) ถูกคอมเมนต์ทั้งก้อน · **Chat**: `ShoppingChatWidget` (ปุ่มแชทลอย) วางเฉพาะในหน้า shopping → `chatListPage`→`chatConversationPage` ไม่มีทางเข้าอื่น
**เมนูสำหรับเช็คทางเข้า**: `permission_route_map.dart` = map route→AppWidgets สำหรับ `isRouteAvailable`; ไม่มี entry ของ myPointsPage/coupon = ไม่มี gate ระดับ route (แต่ gate ที่ widget อยู่ดี)

**สถานะ 8 หน้าที่ยังทำ skeleton ไว้ — แยกหลักฐาน (อย่าอ่านเป็น "ยืนยันครบ")**:
| หน้า | ทางเข้าจากโค้ด | หลักฐานเครื่องจริง |
|---|---|---|
| AllGoldPortfolioMain / ByWallet | บัญชีของฉัน → พอร์ททองรวม (status08) → (แตะ wallet) ByWallet | เห็นเมนูใน screenshot 09-24 16:02 ✔ |
| AccountGoldBar + เลือกจังหวัด/สาขา | เมนู `shop` → AccountGoldShop → AccountGoldBar | user ทดสอบหน้านี้เอง (09-23 รายงานสปินเนอร์หลังเลือกจังหวัด) ✔ |
| TransactionGoldSaving | ออมทอง | screenshot 09-24 16:35 ✔ |
| TopUpMainPage | home wallet "เติมเงิน" → เช็ค KYC dialog → หน้านี้ (`home_title.dart:476`) | user ทำงาน top-up บนเครื่องนี้ต่อเนื่อง ✔ (บัญชี KYC ผ่านแล้ว) |
| TradePriceHistory | แท็บ Trade → ปุ่มราคาย้อนหลัง (`trade_page.dart:181`) | ยังไม่ยืนยันบนเครื่อง (แท็บหลัก น่าจะเข้าได้) |
| **GoldDeliveryStatusDetail** | บัญชีของฉัน → "สถานะการจัดส่ง" (status04) → GoldDeliveryStatusPage (`:115`) → detail — **ทางเข้าเดียว** | ⚠️ screenshot 09-24 16:02 หมวด `pending_transaction` เห็นแค่ 3 จาก 5 รายการ (**ไม่มี my_orders status19 และ delivery_status status04**) → น่าจะถูก deny จาก backend = **น่าจะเข้าไม่ถึงบนบัญชีนี้ — รอ user ยืนยัน/สั่ง revert** (พบตอนเขียน retro 2026-09-24 17:5x ไม่ได้ตรวจก่อนหน้านี้) |
หมายเหตุ: screenshot บัญชีของฉันถูกตัดที่ด้านล่าง ยังไม่เห็น section `gold_saving_rumruay_shop`/`investing_portfolio`


---

# ภาคผนวก 2026-10-21 — ช่วง 09-25 → 10-21 (เติมย้อนหลัง)

> เหตุผล: ระหว่าง 09-24 → 10-21 casebook นี้ **ไม่ถูกอัปเดตเลย** ทั้งที่ auto-memory ของ Claude ถูกอัปเดตทุกรอบ /rrr — Codex จึงไม่เห็นความรู้ 4 สัปดาห์ ภาคผนวกนี้เติมให้ครบ: (1) ดัชนีงาน (2) เคสละเอียดของ 10-19 → 10-21 · ข้อมูล backend/DB/socket/เครื่องมืออยู่ใน **`backend-and-tools.md`**
> รายละเอียดเต็มของแต่ละรอบอยู่ใน retro `C:\Users\Dev\oracle\ψ\memory\retrospectives\2026-09\…` และ `2026-10\{01,02,08,14,20,21}\…` (อ่านได้ทั้ง Claude/Codex)
> ป้ายความมั่นใจ: **[โค้ด]** อ่านโค้ด · **[รัน]** ยิง/query จริง · **[user]** user ยืนยัน/ตัดสิน · **[เดา]** ยังไม่ยืนยัน

## ดัชนีงาน 2026-09-25 → 2026-10-21

| ช่วง | งาน | สถานะ ณ 2026-10-21 |
|---|---|---|
| 09-24 → 09-28 | Skeleton loading เหลือ 8 หน้าจริง (ตัด 23 ไฟล์ที่เข้าไม่ถึง) | commit + merge เข้า `develop` แล้ว — `git branch --merged develop` มี `feature/skeleton` (ตรวจ 10-21); กติกา/กับดักอยู่ SKILL.md Gotcha 12–13 |
| 09-28 → 10-01 | รีวิว QA test case ทีละเคสจากชีต All Testcase Module (ไม่แก้โค้ด) + สืบ top-up ที่ส่ง `account_id: 0` บนเครื่อง user (ทฤษฎีผิด 3–4 รอบก่อนเจอ repo `micro-lib`) | จบ; กติกาตัดสินเคสอยู่ SKILL.md "กติกาที่ user ตั้งไว้" · retro 09-28, 09-30 |
| 10-01 → 10-02 | ตัวเลือกรหัสไปรษณีย์หลายค่า (หน้า "ที่อยู่ปัจจุบัน") + บีบอัดรูปโปรไฟล์ (ย้าย utility จาก `gold_x_core` กลับมา GoldX-Mobile ตามที่ user ขอ) + แก้ `.vscode/launch.json` ที่ทำให้ IDE รัน `dart test` แทนแอป; **พลาด**: ลบโค้ดเดิมของคนอื่นใน `MediaService` → revert | จบ · retro 10-01, 10-02 · Gotcha ว่าด้วยการเก็บกวาดโค้ด |
| 10-08 | บีบอัดรูปโปรไฟล์/บัญชีออมทอง (≤3 MB, จำกัด 10 MB), popup เปลี่ยนโปรไฟล์สำเร็จ (โค้ดมีอยู่แล้วแต่ไม่เคยโผล่ — สาเหตุใน retro 10-08), สำรวจ no-fee-remain (โควตาเติม/ถอนฟรี 10 ครั้ง — ไม่พบหลักฐานว่า backend เสร็จ), รีวิว QA 79 เคสเป็น CSV, **เสีย ~1 ชม. กับ build เก่า (`security_api_service.g.dart`)** | no-fee-remain ยังไม่สรุป · Gotcha 14 · retro 10-08 |
| 10-12 → 10-14 | รหัสผ่านห้ามมี `()` (validator ข้อความแดง 5 หน้า — ทำผิด 2 รอบ), ส่ง `slipNo` กันสลิปซ้ำ (`mtopup`, HTTP 200 + `status_en=FAIL`), จำกัดบัญชีธนาคาร 10/หมวด (ซ่อนปุ่ม + `isLimitReached` ใน core v1.0.73 + PIN ก่อนลบ), หน้าซื้อขายออมทองแสดง "ซื้อ" ผิด (ใช้ `refTransactionType == 'ONCE_IN_WHILE'`), popup KYC "ข้อมูลไม่ถูกต้อง" (`KycEditTopicList`), หน้าผลผูกบัญชี (SCB/ไอคอนเหลือง) | commit แล้ว (user) · retro 10-14 · `backend-and-tools.md` §2.4 |
| 10-15 → 10-16 | fee เรียลไทม์ผ่าน socket.io (`FeeMapService`), PIN แสดง `responseMessage` ของ backend, เอา popup fee ออก | commit `8b64edf0` (10-19) · งานค้างฝั่ง BO: ไม่เรียก `broadcast-fee` · §2.5 |
| 10-19 | SSH เข้า Mac mini สำรวจ build iOS (ไม่ build), psql + DEV DB อ่านอย่างเดียว, หมายเหตุแลกทอง (POS), กรอบกล้องคู่บัตร, EN Buy/Sell Limit, iOS เลข 0 | ดูเคสด้านล่าง/§5 |
| 10-20 → 10-21 | ดูเคสละเอียดด้านล่าง: remark follow-up, ป้ายวิธีชำระเงิน, ปุ่ม login ใน modal Guest, ป้ายสถานะเติมเงิน (revert), spec backend ประวัติกระเป๋า, socket ราคา, iOS KYC restart | user commit 10-21 (core `a51419e` v1.0.74 / app `bde173e6`) |

---

## หมายเหตุแลกทอง (POS) ใน History Detail — 2026-10-19 → 10-20

**ไฟล์**: `lib/module/gold_withdraw_history/views/gold_withdraw_history_detail_page.dart` (+ `lib/model/detail/gold_withdraw_detail_resp.g.dart` — gitignored)
**อาการ**: QA defect (MJ) หมายเหตุที่ร้านกรอกใน POS ไม่แสดงในแอป; แอปแสดง remark เฉพาะสถานะยกเลิก (`shopCancel`)
**สาเหตุ (หลายชั้น)**: (1) UI เปิดเงื่อนไขเฉพาะ `shopCancel`; (2) backend เลือกคอลัมน์ remark ตามสถานะ (`backend-and-tools.md` §2.1) ขั้นรับของไม่เก็บ remark ที่คนพิมพ์ **[รัน]**; (3) `.g.dart` เก่าไม่มี `remark` → หน้าจอขึ้น `-` ทั้งที่ API ส่งมา (Gotcha 14); (4) Notification Detail: backend ส่ง `transactionDetail: null` — ไม่ได้แตะ
**แก้ยังไง**: BA ตอบ 10-19 ให้วาง remark ต่อจาก "เลขที่เอกสารอ้างอิง" ทุกสถานะ → เอาเงื่อนไข `shopCancel` ออก + helper `_remarkOrDash` (null/ช่องว่างล้วน → `-`); 10-20 10:27 **user ตัดสิน**ให้ซ่อนแถวนี้เฉพาะ `GoldWithdrawStatusEnum.waitingToConfirm` (DEV ไม่มีแถวรอยืนยันใดมีหมายเหตุเลย) → เงื่อนไข `!= waitingToConfirm`; regenerate เฉพาะ `.g.dart`
**พบเพิ่ม 10-20**: ไทยที่พิมพ์ตอนรับของกลายเป็นอักขระเพี้ยนใน DB เอง (TIS-620 ถูกอ่านเป็น Latin-1 ตอนเขียน) → ต้องแก้ที่ backend + ซ่อมแถวเก่า 5 แถว (`backend-and-tools.md` §2.1); สถานะ "เกินกำหนด" (`success_cus_timeout`): ใน DEV ทุกแถวเป็นข้อความระบบ "Customer Over Time Receive" ไม่มีข้อความที่คนพิมพ์เลย (สรุปจากข้อมูลที่เก็บ — ไม่เห็นหน้า POS จึงยืนยันไม่ได้ว่าไม่มีช่องกรอก) เป็นอังกฤษ
**สถานะ**: commit แล้ว `bde173e6` (user 10-21 09:33); user เห็น remark บนเครื่องแล้วหลังแก้ `.g.dart` (10-19) แต่การซ่อนแถวที่ `waitingToConfirm` ผมยังไม่เคยเห็นหน้าจริง และ user ไม่ได้ส่งข้อความยืนยันผล; **รอ BA**: แสดง/ซ่อนแถวที่ว่างในสถานะอื่น, แปลข้อความระบบอังกฤษ, Notification Detail; **รอ marut**: ส่งหมายเหตุ Approve ในสถานะสำเร็จ, แก้ mojibake

---

## ป้ายวิธีชำระเงิน "หักจากบัญชีที่ผูก" — หน้ารายละเอียดธุรกรรมซื้อ/ออมทอง — 2026-10-20

**ไฟล์**: `lib/module/transaction/views/transaction_history_detail_page.dart`
**อาการ**: ซื้อด้วยบัญชีที่ผูก → ช่อง "วิธีชำระเงิน" ขึ้น `directDebit` อังกฤษดิบ (เฉพาะฝั่งซื้อ/ออมทอง)
**สาเหตุ**: `paymentType.name` ได้ชื่อ enum ของ Dart ซึ่งไม่มีคีย์แปล · ถ้า import `PaymentTypeExtension` `.name` จะเปลี่ยนความหมายทั้งไฟล์ (Gotcha 16)
**แก้ยังไง**: `import … show PaymentType;` + `_paymentTypeLabel()` (switch ครบ 5 ค่า → `mapPaymentMethod(...)`) + `mapPaymentMethod('DIRECT_DEBIT')` → `'payment_account'.tr` (TH "หักจากบัญชีที่ผูก", EN "Deduct from Linked Account"); คีย์ `direct_debit` เดิมไม่แตะ; ฝั่งขาย (`paymentType?.name.tr`) ไม่แตะ
**ตอบ user ที่ถามย้ำ**: "ทำเหมือนหน้าอื่นไหม" — **คีย์แปลตรงกับหน้าอื่น** (ปิดบัญชีก่อนกำหนด/ออมทอง) แต่ `switch` บน enum มีเฉพาะไฟล์นี้; เสนอทางลดรูป (คีย์ตรง) user ไม่ได้เลือก — commit ตามที่ทำ
**สถานะ**: commit `bde173e6`; ส่วนต่อท้ายธนาคาร + เลข 4 ตัว ("KTB *8740" — BA ขอ) **ยังไม่ทำ** เพราะ `transaction-detail` ไม่มีข้อมูล (`backend-and-tools.md` §2.3)

---

## ปุ่ม "เข้าสู่ระบบ" ในโมดัล KYC ของ Guest — 2026-10-20

**ไฟล์**: `gold_x_core/lib/widget/custom_modal_bottom_sheet.dart`, `lib/service/kyc_service.dart`, `lib/module/home/views/widgets/home_title.dart`
**ความต้องการ**: Guest กดปุ่มใดก็ตามที่ต้องยืนยันตัวตน → ขึ้นโมดัล KYC (ยืนยัน/ยกเลิก) user ขอปุ่มที่ 3 ตรงกลาง พาไปหน้ากรอก username/password
**แก้ยังไง**: core เพิ่มพารามิเตอร์ optional `middleLabel`/`onMiddle` (ปุ่มโผล่เมื่อไม่ null ทั้งคู่ อยู่ระหว่างปุ่มยืนยันกับปุ่มยกเลิก); สีเขียวเข้มตามแบบจาก Drive (ประเมินจากภาพ ราว `#1E8A6A`, primary แอป `#2FC395`) ทำโดยครอบ `AppButton` ด้วย `Theme` ที่ `primary = Color.lerp(primary, black, 0.3)` แทนเพิ่มค่าใน `AppButtonColor` (มี switch แยกหลายไฟล์); แอปส่ง `middleLabel: 'login'.tr, onMiddle: navigateToLoginFromGuest` ที่ `openKycGuestDialog()` (ผู้เรียก: `trade_controller.dart`, `transaction_controller.dart`, `kyc_service.dart`) และโมดัล inline ใน `home_title.dart`
**navigation (ลองมา 3 รอบ)**: `offAndToNamed`+`toNamed` → ย้อนกลับแล้วหน้าค้าง · `toNamed(loginUser)` ตรงๆ → ย้อนกลับไปหน้า Guest ไม่ใช่หน้าต้อนรับ · **ถูก**: `offAllNamed(loginPage)` + postFrame `toNamed(loginUser)` (Gotcha 17)
**สถานะ**: commit core `a51419e` (tag `v1.0.74`) + app `bde173e6`; user ไม่ได้ยืนยันผลทดสอบบนเครื่องเป็นข้อความหลังรอบสุดท้าย (commit ตามหลัง) — ถ้ามีรายงานว่าพังให้เริ่มที่ Gotcha 17

---

## กรอบ/การเลื่อนหน้า "ถ่ายรูปคู่บัตรประชาชน" (KYC) — 2026-10-19 → 10-20

**ไฟล์**: `gold_x_core/lib/widget/take_a_selfie_with_your_card.dart`, `lib/module/take_an_image/view/take_an_image_page.dart`
**อาการ**: กรอบขาวของกล้องเซลฟี่คู่บัตรอยู่สูงเกิน user อยากให้ชิดล่าง และเปิดหน้ามาแล้วให้เลื่อนลงล่างสุดเลย (ภาพกล้องสูงกว่าจอ)
**แก้ยังไง**: core — `centerY = size.height / 2 + 40.h` (`frameHeight = 450.h`); เวอร์ชันแรกมี clamp ที่ทำให้การขยับไม่มีผล (user: "ยังไม่ได้") จึงเอา clamp ออก · app — `_scrollController` + `_scrollToBottomOnce()` เลื่อนครั้งเดียวเมื่อ `cameraView is TakeASelfieWithYourCard`, `NeverScrollableScrollPhysics` เฉพาะหน้านี้, รีเซ็ต `_didAutoScroll` เมื่อกล้องไม่พร้อม; การจะเห็นผลของ core ต้องสลับ pubspec เป็น `path:` ก่อน (Gotcha 7)
**สถานะ**: user ทดสอบ "ผ่าน"; commit core `a51419e` + app `bde173e6`

## ข้อความอังกฤษ Buy Limit / Sell Limit — 2026-10-19

`lib/i10n/translation_en.dart`: `trade_buy_schedule` 'Set buy price in advance' → **'Buy Limit'**, `trade_sell_schedule` 'Set sell price in advance' → **'Sell Limit'** (เฉพาะอังกฤษ ไทยไม่แตะ; กระทบทุกหน้าที่ใช้คีย์เดียวกัน แจ้งแล้ว). commit `bde173e6` — commit เดียวกันมี hunk formatter ที่ไม่ใช่ของ agent (`contact_via_channels_below` ฝั่ง EN, `no_permission_restart_note` ฝั่ง TH) อย่าเข้าใจว่าเป็นงานแก้ข้อความ

---

## ป้ายสถานะเติมเงิน "ยกเลิก → ไม่อนุมัติ" — 2026-10-20 (ทำแล้วถูก revert ทั้งหมด; ค้างรอข้อมูล)

**ความต้องการ**: เติมเงินที่ BO ยกเลิก → ให้แสดง "ไม่อนุมัติ" แทน "ยกเลิก"
**ที่ทำผิด**: แก้ 5 ไฟล์ทันที (ไฟล์ util ใหม่ `wallet_status_label.dart` + หน้า history/detail/card/status_detail + คีย์แปลใหม่) ก่อนตรวจว่า backend แยกกรณีนี้ออกมาได้ไหม → user สั่ง "อย่าพึ่งแก้ ไปหาดูก่อน" แล้ว "ย้อนกลับด้วย" → revert ครบ (grep ไม่เหลือ `wallet_status_label` / `wallet_status_cancel_topup`)
**ที่ตรวจพบ**: ป้ายมาจาก `'wallet_status_${statusMap}'.tr` (Gotcha 18); `/moneywallet/history` ได้ `message`/`statusMap` จากตาราง `displaymapstatus` ตาม `status` (`active`→success, `new`→pending, `wait`→ไม่มีแถวจับคู่) — **ยังไม่เห็นข้อมูลของรายการที่ BO ยกเลิก**; ที่เคยพูดว่า "backend รวมทุกอย่างเป็น cancel" มาจากฟังก์ชัน `CacheData` ซึ่งแอปไม่ได้เรียก → ถอนคำพูดแล้ว
**สถานะ**: ไม่มีโค้ดค้าง · ต้องการ: response ของรายการเติมเงินที่ BO ยกเลิก (Chuck ตัด `authorization`) + แถวตาราง `displaymapstatus` จากทีม backend; ถ้า `message` แยกได้ → ใช้ `message` ที่ backend ส่ง ไม่ต้องแก้คีย์แปล

## แถว "หักจากบัญชีที่ผูก KTB *8740" ในหน้ารายละเอียดเติมเงินกระเป๋า — 2026-10-20 (รอ backend)

ฝั่งแอปทำเองไม่ได้: `/moneywallet/history` ไม่มีช่องทางชำระ/ธนาคาร/เลขบัญชี แต่ตารางต้นทางมีคอลัมน์ครบ → ข้อเสนอฟิลด์ใหม่ 4 ตัวและขอบเขตแก้ SQL อยู่ `backend-and-tools.md` §2.2 (ชื่อฟิลด์เป็นข้อเสนอ **[เดา]** รอเจ้าของ endpoint ตอบ); ตัวอย่างหลังแก้ที่ผมเขียนให้ดูเป็น **ตัวอย่างสมมติ ไม่ใช่ response จริง** (user เคยถามเพื่อความชัวร์) · หลังได้ response จริง ฝั่งแอปจะเพิ่มฟิลด์ใน `MoneyWalletHistoryResult` + แถวในหน้ารายละเอียด (ซ่อนถ้าไม่มีข้อมูล)

---

## Socket ราคาเรียลไทม์ + เครื่องมือเช็ค — 2026-10-20

user ถามว่าราคาซื้อ/ขายสดมาจากไหน → STOMP over SockJS (`SOCKET_URL`) คนละตัวกับ socket.io ของ fee/ยอดกระเป๋า; ยิงจริงบน DEV ได้ราคาไหล ~1.5–2 ข้อความ/วินาที โดย **DEV ไม่ตรวจ token**; สร้างสคริปต์ `C:\Users\Dev\tools\price-socket\check-price.ps1 -Health` (exit 0/1/2) + ไฟล์ Postman แบบ Binary/Base64 — รายละเอียดทั้งหมด วิธีอ่านผล และข้อจำกัด (ตลาดปิดอาจได้ STALE, ยังไม่เคยเห็นพฤติกรรมตอนตลาดปิด, ยังไม่ได้ลอง UAT/PROD) อยู่ `backend-and-tools.md` §4

## iOS: เลขทุกตัวเป็น 0 หลังเข้าระบบ — 2026-10-19 (ค้าง — ยังไม่แก้โค้ด)

ที่มาของตัวเลข **[โค้ด]**: `AccountWalletService` ← `/portfolio-service/customer-account/all` + socket.io `portfolioWallet`; หน้าจอใช้ `?? 0` จึงซ่อน error. user ลบแอปลงใหม่แล้วหาย → สงสัยแคช/state ฝั่งเครื่อง แต่ **ยังไม่ทราบสาเหตุ** (ห้ามฟันธง). ต้องการ: Chuck ของ `customer-account/all` จากเครื่องที่เป็น + ผลลอง logout/login โดยไม่ลบแอป + บัญชีเดียวกันบน Android; ถ้าเป็นที่ client ค่อยเสนอ error state/retry ใน `AccountWalletService` (ต้องได้รับอนุมัติก่อน — เป็น UI ใหม่)

---

## iOS: KYC เริ่มใหม่หลังไปเปิดสิทธิ์กล้องที่ Settings — สำรวจ 2026-10-20 17:39–17:52 (อ่านอย่างเดียว ยังไม่แก้)

**อาการ (user)**: iOS กรอก KYC จนถึงขั้นถ่ายรูป → ระบบขอสิทธิ์กล้อง → พาไป Settings → กลับมาเข้าระบบใหม่ → ค่าที่กรอกหาย ระบบพาไปเริ่ม KYC ใหม่; user เข้าใจว่า "ระบบไม่มีการขอสิทธิ์กล้อง" แต่ **โค้ดมี** (`CameraPermissionService` → iOS `_checkIOSPermission` → `showNoPermissionDialog()` → `goToSetting()`)
**ข้อเท็จจริงจากโค้ด (ตรวจซ้ำ 10-21)**:
- โค้ดระบุว่า iOS จะ kill แอปทันทีที่ผู้ใช้เปลี่ยนสิทธิ์กลุ่ม Privacy ใน Settings (คอมเมนต์ของ `_restartsAppOnChange` ใน `lib/service/permission_service.dart`; เฉพาะ `Permission.camera`/`Permission.photos` บน iOS) และ dialog จะต่อท้ายข้อความ `no_permission_restart_note` เตือนผู้ใช้ว่าแอปจะเริ่มใหม่ — ตัวพฤติกรรมของ iOS เองผมอ้างจากคอมเมนต์ในโค้ด **ยังไม่ได้ทดสอบบนเครื่องจริง** และเข้าใจว่าเกิดเฉพาะตอน "เปลี่ยน" สิทธิ์ใน Settings ไม่ใช่ตอนกดอนุญาตจาก dialog ระบบครั้งแรก (ยังไม่ยืนยัน)
- `PermissionResumeService` (`lib/service/permission_resume_service.dart`): จุดกู้คืนบันทึกใน GetStorage คีย์ `permission_resume` เป็น `{point, arguments, savedAt}` เฉพาะ iOS และเมื่อมี scope เปิดอยู่; อายุสูงสุด 10 นาที; `PermissionResumePoint` มีแค่ `register` (→ `registerTermPage`, ไม่ต้องอยู่หน้า main) กับ `registerAndKyc` (→ `registerAndKycTermPage`, ต้องอยู่หน้า main)
- ผู้เรียก `toNamedWithResume` มีแค่ 2 ที่: `register_page.dart:590`, `register_and_kyc_page.dart:486` → **KYC ของผู้ใช้ที่ล็อกอินแล้ว (`kyc/*`) ไม่ถูกจดจุดกู้คืนเลย**
- ฝั่งรับกลับ: `splash_controller.nextPage()` (`take(onMainPage:false)` — ใช้เมื่อไม่มี token) และ `main_controller._resumeAfterPermissionSettings()` (`take(onMainPage:true)` รอ `_initialLoad` แล้ว **`if (await _userRepository.isUserLoggedIn) return;`** = มีไว้ให้ Guest เท่านั้น)
- ทางเข้า KYC ที่ล็อกอินแล้ว: `AppRoutes.kycNationalSelection` ที่ `kyc_service.dart:112,171`, `kyc_controller.dart:392,494,1087` (`main_app.dart:96` เป็นแค่ลิสต์ route ไม่ใช่การนำทาง)
- ไม่พบการเก็บ draft ของฟอร์ม: `lib/module/kyc` ไม่มี GetStorage/SharedPreferences/SecureStorage เลย; `register`/`register_and_kyc` ใช้ `GgwSecureStorage` อ่านแค่ `fcmToken` — ค่าที่กรอกอยู่ใน controller memory เท่านั้น **[ค้นด้วย grep ชื่อ storage API ไม่ใช่การพิสูจน์ครบทุกกลไก]**
**ตัวเลือก (user ยังไม่เลือก — อย่าลงมือ)**:
- (ก) ป้องกันที่ต้นเหตุ: ขอสิทธิ์กล้องที่หน้าแรกของ KYC ก่อนกรอก (ยังไม่มีข้อมูลให้เสีย) — แนะนำ แต่เปลี่ยนจังหวะ dialog ต้อง BA เห็นชอบ
- (ข) "ระยะสั้น" = **แก้ครึ่งเดียว ไม่ใช่ชั่วคราวที่ต้องรื้อ**: ใช้กลไกเดิม — เพิ่ม `PermissionResumePoint` สำหรับ KYC ที่ล็อกอินแล้ว, ครอบทางเข้า 5 จุดด้วย `toNamedWithResume`, แก้ guard ใน `main_controller` ให้รองรับผู้ใช้ล็อกอิน (+ เช็ค splash ของผู้ใช้ remember-me) → กลับหน้าแรกของ KYC (เลือกสัญชาติ) แต่ **ข้อมูลที่กรอกยังหาย**; ต้องล้าง state ของ KYC controller และทดสอบบน iOS จริง
- (ค) "ระยะยาว": เก็บ draft ฟอร์มลงดิสก์แบบเข้ารหัส (ข้อมูลส่วนบุคคล → ต้องคุยนโยบายกับ BA ก่อน)

---

## 2026-10-22 → 11-05 — งานต่อจากดัชนีด้านบน (ย่อ; เส้นทาง backend ดู backend-and-tools §2.6–2.9)

### "ข้อยกเว้นที่ไม่คาดคิด" (ซื้อขาย) — เคส TC-BS-SCN-002-01-009 ลำดับ 12 ในชีตสรุปผล; BA ขอรายการกรณีที่ระบบแจ้งข้อความนี้ (พี่อาร์ม dev ลิสต์ใส่ Google Sheet แล้ว)
- **ข้อความมาจาก backend ล้วน [โค้ด]**: key `app.service.exception.unexpected.exception` = "ข้อยกเว้นที่ไม่คาดคิด"/"Unexpected Exception." เป็น `catch (Exception)` ตัวสุดท้าย + HTTP 500 (trading-service, master-service, wallet-portfolio-service, gold-wallet-service, document-process มีหมด; moneywallet/member ไม่มี; payment/auth ไม่ได้ clone). แอป (lib + gold_x_core) ค้นแล้ว 0 ที่ — แอปแค่เอา `responseMessage` มาแสดง
- **ในซื้อขายผู้ใช้เห็นคำนี้จริงแค่ 2 เส้น**: `/buy-sell/mobTrade/validate` และ `/buy-sell/v3/mobTrade`. `generate-transaction-number` (master-service) กับ `cancelLimitOrders` backend ส่งคำนี้ แต่แอปแปลงเป็นข้อความทั่วไป ("ไม่สามารถทำรายการได้…") เพราะ `DioErrorHandlerTransaction` จัดการแค่ 400/401 ที่เหลือ → `Exception('error_common_try_again')`. (ตอบผิดครั้งหนึ่งว่าเส้นสร้างเลข transaction จะขึ้นหัวข้อ "ทองในบัญชีไม่เพียงพอ" — จริงๆ เกิดเฉพาะตอน HTTP 200 แต่ responseCode ไม่ใช่ COMPLETE)
- สาเหตุที่ทำให้เกิด (ไล่จากโค้ด ไม่ได้ยิงทดสอบ): service อื่นล่ม/timeout (wallet, portfolio, margin), ราคา Hazelcast null, หารด้วย 0 (QR/MobileBanking ราคา 0), ลูกค้าไม่ผูกสินค้า/ตั้งค่าสินค้าไม่ครบ (NPE), paymentTypeCode ว่าง/ไม่รู้จัก, DB/Redis/Kafka ล่ม. **ความเสี่ยงที่ต้องให้ backend ยืนยัน**: Redis/Kafka ล้มหลังบันทึกรายการแล้ว → ผู้ใช้เห็นข้อยกเว้นทั้งที่ซื้อสำเร็จ (อาจกดซ้ำ); portfolio timeout แต่บันทึกแล้ว → rollback ฝั่ง trading ข้อมูลสองฝั่งอาจไม่ตรง
- ผลงาน: `C:\Users\Dev\Downloads\trade_error_popup_cases.xlsx` (ไฟล์ของพี่อาร์ม) เพิ่มแท็บ "6 ข้อยกเว้นที่ไม่คาดคิด" 15 แถว + คอลัมน์ N แท็บ 3–4 + หมายเหตุข้อ 10–14 (ระบายเหลือง); ต้นฉบับสำรองใน scratchpad ของเซสชัน. แท็บ 1–2 (แอปสร้างข้อความเอง) ไม่มีโอกาสเห็นคำนี้ จึงไม่ได้ใส่คอลัมน์ N
- Google Sheet ที่ตั้ง anyone-with-link อ่านได้ด้วย `curl ".../export?format=tsv&gid=<gid>"` ไม่ต้อง login (gid ดูจากหน้า `/htmlview`); parser CSV/TSV มือที่นับ `"` พังกับข้อความที่มี `"` ไม่คู่ → ค้นด้วย grep ที่ไฟล์ดิบก่อน
- ค้าง: BA กำหนดข้อความเดียว (แก้ที่ backend หรือให้แอปแทนเมื่อ `responseCode=EXCEPTION`) — ขอบเขตซื้อขายเท่านั้น; ถ้า BA อยากได้ทุกโมดูลต้องไล่ทีละหน้าจอ (ประเมิน 3–4 ชม.)

### ตัวกรองประวัติ "ออมทอง" (ข้อ 9 ในลิสต์ 36 ชม. — "แสดงรายการออมทองครบทุกประเภท")
- dropdown ประเภทรายการ (`TransactionHistoryController.getTradeHistoryFilterList`): ทั้งหมด/ซื้อ/ขาย/ตั้งรอซื้อ/ตั้งรอขาย/แลกทอง (ตามสิทธิ์ `historysave01–06`) + **ออมทอง (ไม่ผูกสิทธิ์ ขึ้นเสมอ)**. "ออมทอง" ส่ง `SAVING_ORDER` → backend (`TradeReadService`) = `isSaving=true` + `BUY_GOLD` + `BU` เท่านั้น = เห็นแค่ "ออมเพิ่ม (Manual)" ไม่เห็นขายจากบัญชีออม/แลกทอง. สถานะมีแค่ "ทั้งหมด". โอนทอง/เติมทองมี enum แต่ไม่อยู่ในลิสต์
- ค้าง: ถาม BA ว่าให้เพิ่มตัวกรองใหม่ หรือให้ "ออมทอง" รวมครบทั้งสามประเภท; ยังไม่ได้เช็คว่า tab "ทั้งหมด" ของบัญชีออมโชว์ขาย/แลกทองหรือไม่ (ALL รวม SELL_GOLD, WITHDRAW_GOLD ใน backend น่าจะโชว์ ไม่ได้ยืนยัน)

### Wallet SA — 2 เคสใน Google Sheet "สรุปผลการทดสอบ GoldX" tab แรก (ผู้รับผิดชอบ บิ๊ก; MOS ทดสอบ 28/10)
- **SA = ตัวแทนขาย (Selling Agent)** — กระเป๋าของ SA มีแถวจากรายการซื้อขายของลูกค้าที่ผ่านเขา (`sa_customerid`)
- **TC-WALSA-SCN-003-03-001 ถอนเกินยอดที่ใช้ได้ ไม่มี popup และถอนผ่าน** [โค้ด]: เช็คยอดในแอป `validateWithdrawAmount` ถูกคอมเมนต์ที่ `withdraw_main_page.dart` ตั้งแต่ commit `8dd576db` (2026-09-15, เปลี่ยนไปใช้ validate ของ backend) และ backend `/withdraw-money/validate` เช็คแค่ min/max (backend-and-tools §2.7)
  - **แก้แล้ว**: `validateEnoughBalance()` ใน `withdraw_main_page_controller.dart` เทียบ `getWithdrawWalletBalance()` (= moneyBalanceReal) ≥ `amount + fee` (ปัด 2 ตำแหน่ง) เรียกใน `withdraw_main_page.dart` หลัง `validateLimitWithdraw` (เพื่อได้ fee ที่ backend คำนวณ) ก่อนไปหน้ายืนยัน; ข้อความ BA: "จำนวนเงินที่ถอนมากกว่าเงินในระบบ กรุณาตรวจสอบใหม่" = key ใหม่ `withdraw_amount_over_balance_desc` (th+en; **ประโยคอังกฤษผมแปลเอง ให้ BA ตรวจ**) ใช้ทั้งเช็คใหม่และ catch ของ "ยอดถอนมากกว่ายอดที่ใช้ได้"; หัวข้อ popup ใช้เดิม "เงินในกระเป๋าไม่เพียงพอ"
  - ไฟล์เหล่านี้ไม่อยู่ใน `git status` แล้วตอนแก้งานสีด้านล่าง (น่าจะ user commit แล้ว ไม่ได้เช็คแฮช); **ยังไม่ได้ทดสอบบนเครื่อง**
  - ข้อจำกัด: ยอดในแอปอาจเก่า; กรณี fee ฟรี (`isFree`) backend ตัด fee เป็น 0 — ถ้า MOS เจอถูกกันทั้งที่ยอดพอให้ไล่ต่อ; "ไม่สร้างรายการใน BO" รับรองได้เฉพาะกรณีแอปกันไว้ก่อน — ยังไม่ยืนยันว่า backend สร้างแถวก่อนยกเลิกหรือไม่
  - ค้างฝั่ง backend: ให้ validate เช็คยอดที่ใช้ได้ (backend-and-tools §7 #12)
- **TC-WALSA-SCN-004-01-002 สีกลับด้าน** (รับเงินจากลูกค้าเป็นแดง / จ่ายเงินให้ลูกค้าเป็นเขียว) [โค้ด + Chuck SA 2423]: แอปกำหนดสีหน้ารายการจาก `type` อย่างเดียว (`_WalletCard.getTypeTextColor`: TOPUP เขียว, WITHDRAW แดง) แต่ `type` เป็นมุมลูกค้า (BU=WITHDRAW, SE=TOPUP) แถวฝั่ง SA จึงกลับด้าน (backend-and-tools §2.6)
  - ผมเคยเสนอให้ backend เพิ่มฟิลด์ `direction` (IN/OUT) และตอบว่าแอปทำเองไม่ได้/เปราะ — **ผิดบางส่วน**: user ไปถามหลังบ้านได้คำตอบว่าใช้ `transactionType` ได้ และ response มี `saCustomerid` + `transactionType` อยู่แล้ว (ดู feedback ใน memory) ข้อความส่ง marut ที่ร่างไว้ **ไม่ได้ส่ง/ยกเลิก**
  - **แก้แล้ว (ยังไม่ commit ณ 2026-11-04, ยังไม่ทดสอบบนเครื่อง)**: `MoneyWalletHistoryResult.saCustomerid` (ต้อง regenerate `money_wallet_history.g.dart`), `MoneyWalletHistoryController.colorType(item)` — ถ้า `saCustomerid == id ผู้ใช้` (เก็บจาก `token.id` ตอนดึงหน้า) และ `transactionType` = BU → topup (เขียว), SE → withdraw (แดง); อย่างอื่นใช้ `type`; `wallet_card.dart` ใช้ `colorType`; หน้ารายละเอียดเพิ่ม `'จ่ายเงินให้ลูกค้า' || 'PAY TO CUSTOMER'` → แดง (หน้านั้นกำหนดสีจากข้อความ remark ตามแบบเดิม; 'รับเงินจากลูกค้า' ตกสีเริ่มต้น = เขียวอยู่แล้ว). **ไม่แตะ `type`** (ใช้เลือกยอดที่แสดงและเรียก `history/detail`)
  - กลับสีเฉพาะแถวมุม SA ที่ BU/SE; ลูกค้าทั่วไป/แถว SA เอง (MT) ไม่เปลี่ยน
  - ค้าง: แถวค่าธรรมเนียมของ SA ในเอกสาร SE (ทิศเข้าแต่กฎกลับเป็นแดง) — backend-and-tools §7 #11; ไม่ทราบว่า MOS เห็นสีผิดที่หน้ารายการหรือรายละเอียด

### เหตุการณ์ "มูลค่าทุกอย่างในแอปเป็น 0" (ต่อจากหัวข้อ "iOS: เลขทุกตัวเป็น 0" ข้างบน — ยังไม่ทราบสาเหตุ)
- user เล่าว่าเคยเกิดมูลค่า 0 ทั้งหมดโดยไม่ทราบที่มา ถามว่าควรดักหน้าบ้านหรือหลังบ้าน; ไม่มีเคสนี้ในชีตทดสอบ (ค้น "เป็น 0/แสดง 0")
- ค้นพบ [โค้ด]: backend `/customer-account/all` มีทางตอบ 200 เป็น 0 ทั้งหมดโดยไม่มี error (backend-and-tools §2.8) + ฝั่งแอปกลืน error และ default 0 → แยกไม่ออก. **ยังไม่ยืนยันว่าเป็นต้นเหตุจริง**
- วิธีแยกฝั่ง: ดู Chuck ของ `/customer-account/all` ตอนเกิด (เลขจริงแต่จอ 0 = แอป; 0/ชื่อบัญชีเป็นค่า default "กระเป๋าทอง/กระเป๋าเงิน" + `svBoAccountId` 0 = backend); ถามหน้า/บัญชี/เครื่อง/reproduce ได้ไหม
- ข้อเสนอ (ไม่ได้ทำ ต้องสั่ง เพราะกระทบทุกหน้า): backend แยก "ไม่มีบัญชี" ออกจาก "error" + ธง; แอปไม่เขียนทับยอดเดิมเมื่อได้บัญชี default ตอน login แล้ว + แจ้ง/ลองใหม่เมื่อโหลดล้ม แทนกลืน

### ลิสต์ที่ user ขอเวลา 36 ชม. (2026-11-02) — ตารางที่ตอบไป
Consent หมดอายุ 2h · กดยกเลิก Consent 2h · ตัดทองไม่พอ Push+Email 1h · คำอังกฤษ History 2h · KYC ถ่ายรูปคู่บัตรไม่ซ่อนคำ 1h (ทำแล้ว ทดสอบซ้ำ) · ต้นทุนเฉลี่ย 99.99% KG เพี้ยน 4h · iOS ราคาทองไม่แสดง 4h · Banner ถูกปิดขณะเปิดค้าง 3h · ออมทองครบทุกประเภท 2h · รหัสไปรษณีย์ไม่มีในระบบ 2h · ปุ่มเข้าสู่ระบบ guest ทุก popup 2h · iOS KYC restart 4h · BO ปิดทุกวิธีชำระ 1.5h · จดจำฉัน 1h (ทำแล้ว) · ช่องทางเติมเงินในประวัติ 0.5h (ทำแล้ว) · ร้านปฏิเสธแลกทอง 0h · สรุปเบิกทอง 2h · build Android+iOS 2h = 36h. (ตัวเลขประเมินของผม ไม่ใช่ข้อมูลจริง)


## 2026-11-17 → 11-19 — Wallet History ตัวกรอง, พอร์ตไป Gold-Plus, build เป๋าทอง, หน่วยกรัม/สลึง (ย่อ; เส้นทาง backend ดู backend-and-tools §2.2, §2.10–2.11)

> ช่วง 11-06 → 11-16 ไม่ได้อยู่ในรายการนี้ (เซสชันอื่น — ดูไฟล์ retro `~/oracle/ψ/memory/retrospectives/2026-11/{14,16}` และ memory). ช่วงเช้า 11-17 (เคส TC-REG-SCN-005-01-003 OTP อีเมล, TC-SAV/TXN/WAL ต่างๆ → user commit 5 รายการ `f0cf835f`,`97fdebf8`,`7530b7cc`,`005e6465`,`c7583a1a`) รายละเอียดหายตอนบีบอัดบริบท

### ตัวกรองประวัติกระเป๋าเงิน (TC-WAL-SCN-010-01-001; เคสคู่ TC-TXN-SCN-002-01-002 ระบุ "4 สถานะทางการ" = สำเร็จ / อยู่ระหว่างดำเนินการ / ยกเลิก / ไม่อนุมัติ)
**ไฟล์**: `lib/module/transaction_wallet/controller/money_wallet_history_controller.dart`, `views/money_wallet_history_page.dart`, `views/widgets/wallet_header.dart`, `views/widgets/wallet_type_filter.dart` (ใหม่), คีย์แปล `wallet_type_buy_saving` + `select_transaction_status` (TH/EN) — user commit GoldX `59456ef6`; Plus `811f4e2a5`
**ผลสุดท้ายบนจอ**: ซ้าย = เดือน/ปี + ไอคอนปฏิทิน · กล่องขวา = **สถานะ** (ทั้งหมด/สำเร็จ/อยู่ระหว่างดำเนินการ/ไม่อนุมัติ/ยกเลิก) · แถวปุ่มล่าง = **ประเภท** (ทั้งหมด/ซื้อ-ออม/ขาย/เติมเงิน/ถอนเงิน). รอบแรกผมวางประเภทเป็นกล่อง สถานะเป็นปุ่ม → user สั่งสลับ (ภาพ 11-18 15:25)
**กฎกรอง** (`WalletHistoryTypeFilter` / `WalletHistoryStatusFilter` ในไฟล์ controller): ประเภทใช้ `transactionType` (`MT`=เติมเงิน, `MW`=ถอนเงิน, `BU`=ซื้อ/ออมทอง, `SE`=ขาย); สถานะใช้ predicate เดียวกับป้ายบนการ์ด (`isRejected ? 'reject' : statusMap ?? pending`) → ปุ่มกับป้ายตรงกันเสมอ. **ไม่มีตัวกรองค่าธรรมเนียม** (response v2 ไม่มีแถว/รายการ `transactionFee`; ลูกค้าทั่วไปมีแค่ตัวเลข `fee` ในแถว; แถว "ค่าธรรมเนียม" จริงมีเฉพาะมุม SA และแยกได้ด้วยข้อความ `remark`)
**กลไก**: `/moneywallet/history` กรองได้แค่ year/month → กรองฝั่งแอป; `_fetchPage` วนโหลดหน้าถัดไปเมื่อหน้านี้ไม่มีรายการตรง (ลิสต์ว่างไม่กระตุ้นโหลดต่อ) + `isStale()` เทียบ snapshot ตัวกรอง/เดือนเพื่อเลิกผลเก่า (ใช้คู่ `PagedFetcher.refresh()`)
**ที่ผมทำผิดรอบนี้ (ห้ามซ้ำ)**: บอก user ว่า "ยกเลิกแยกจากไม่อนุมัติไม่ได้" จาก `statusMap` + response 5 แถว + บันทึก dev ในชีต แล้วให้ปุ่ม "ไม่อนุมัติ" รวม cancel → ภาพแถว "ถอนเงิน ฿200 ยกเลิก" พิสูจน์ว่าผิด; ความจริง: ผู้เรียก endpoint ปฏิเสธ/ยกเลิกเลือก `reject`/`cancel` เอง (ดู backend-and-tools §2.2) → แยกเป็น 2 ปุ่ม (Gotcha 20)
**ค้าง**: BA ยืนยันคำ "ซื้อ/ออม" (EN `Buy/Saving` เป็นร่าง); รหัสของแถว "ออมตามใจ" น่าจะ `BU` (อนุมานจากภาพ ยังไม่เห็น `transactionType` ดิบ); ยังไม่ทดสอบบนเครื่อง (ความกว้างกล่องสถานะ 150.w, การโหลดข้ามหน้า); ปุ่มวัน (วันนี้/เมื่อวาน/7 วัน) ไม่ได้ทำ — backend กรองได้ทีละเดือน

### ปุ่ม "เข้าสู่ระบบ" ในป๊อปอัป guest ให้สีเดียวกับปุ่ม KYC (TC-HOME-SCN-004-04-001/-004, TC-HOME-SCN-006-07-002)
แก้ที่ `gold_x_core/lib/widget/custom_modal_bottom_sheet.dart` (เอา `Theme(... Color.lerp ...)` ที่ครอบปุ่มกลางออก) → user commit `6dcb71a` + tag **`v1.0.76`** (ตรวจ `git ls-remote --tags` ว่าอยู่บน remote) → GoldX/Plus `pubspec.yaml` ยก `ref: v1.0.75→v1.0.76` (2 จุดต่อแอป). ไม่มีโค้ดแอปเปลี่ยน. ผู้ใช้ `middleLabel` มี 2 จุด: `kyc_service.dart` กับ `home_title.dart`

### ชื่อสินค้าการ์ดหน้าแรกไม่แปลเป็นอังกฤษ — สาเหตุที่ backend
การ์ด `home_menu_graph_card.dart` เลือก `nameEn` ก่อน (socket → cardPrice → `productCode.displayName` → `productCode.name`) แต่ socket ราคาส่ง `productDTO.nameEn` เป็นภาษาไทย (วัดจริงบน DEV: `B005-G965GMINI` EN=`ทองคำ 96.5% (1G)` ทั้งที่ `ggwproduct.name_en`=`Gold 96.5% (1G)`) ที่มา: `trading-service` `ProductSimpleDTOMapper.java:13` map `getProductName()` (คอลัมน์ NAME) ลง `nameEn` (ยังไม่ยืนยันว่าเป็นตัวสร้างข้อความ socket พอดี). เส้น `managemst/display-graph` (ให้ `productCode`) ส่ง `name` ไทย + `display_name:null` ไม่มี `lang` → ตัวสำรองก็เป็นไทย. แอปแก้ไม่ได้ ต้องให้ backend แก้ (ร่างข้อความให้แล้ว)

### ตรวจเรื่อง Plus สมัครแล้วล็อกอินไม่ได้ (บัญชีทดสอบ big101/big102)
`ERROR_INVALID_SYSTEM` — รหัสลงทะเบียน B005 → ระบบ goldx ส่วน Plus ต้องว่าง/NGG/SUN (รายละเอียด: memory `reference-goldplus-login-invalid-system-registration-code`). แอปแสดง "รหัสผ่านไม่ถูกต้อง" ทั้งที่เป็นปัญหาสิทธิ์ (authorization) — ยังไม่มีข้อความเฉพาะ (รอ user/BA)

### เคส TC-REG-SCN-004-02-002 / 004-03-002 (สมัครด้วยเบอร์/อีเมลที่เคยใช้ใน GoldX/TradeX ต้องถูกดัก) — อยู่ใน build 110 ของเป๋าทอง
Plus commit `ef627941b` (12 พ.ย.) ลบ query `systemName` ออกจาก `verifyMobile`/`verifyEmail` (`security_api_service.dart`, `.g.dart`, `security_repository.dart`). auth-service: `systemName` ว่าง = ไม่กรองระบบ → เจอซ้ำข้ามระบบ. พิสูจน์บน DEV (POST ไม่ใช้ token, อ่านอย่างเดียว): `systemName=goldplus` → "ยังไม่ถูกใช้งาน" (บั๊กเดิม) · ไม่ส่ง → "ถูกใช้งานแล้ว". ยืนยันบน Mac: ไฟล์ทั้ง 3 ลงวันที่ 11-17 17:51 ก่อน APK build 11-18 10:34 และ `HEAD`=BUILD 110. **ข้อสังเกตจากโค้ด (ยังไม่ทดสอบ)**: `findByEmailIgnoreCase(email, systemName)` ใช้ `checkSystem(long, String)` ที่ `"".equalsIgnoreCase(system)`=false → ตอนว่างค้นตาราง customer ไม่เจอเสมอ จับซ้ำได้เฉพาะผ่าน username (= อีเมลตอนสมัคร) → บัญชีที่ username เป็นเบอร์แต่อีเมลอยู่แค่ตาราง customer อาจหลุด

### หน่วยที่ลูกค้าเลือกตอนซื้อขาย (กรัม/สลึง) — เก็บแล้วแต่ API ไม่ส่งออก
แอปส่ง `unitInput` (id หน่วยที่เลือก), `qtyInput`, `qty` (หน่วยสินค้า), `qtySecUnit` (`TradeRequest.buy/sell` ใน `trade_buy_controller.dart:confirmBuyGold`, `trade_sell_controller.dart`); backend `TradeMapper.java:75-77` เก็บลง `backoffice.tc_trade.unit_input/qty_input/input_ratio_price`. DEV (สรุปยอดอย่างเดียว): ซื้อ กรัม 62,812 / บาททอง 1,816 / กิโลกรัม 575 / **สลึง 19** (id `1004400025`, ล่าสุด 29 ต.ค.), ขาย 16,208 / 952 / 358 / 6. แต่หน้าประวัติ/รายละเอียดแสดงแค่หน่วยของสินค้า (กรัม) เพราะ `TradeHistoryDTO` (micro-lib) ไม่มีฟิลด์หน่วยที่เลือก และ `AceTradeDTOMapper` ใส่ `qtyUnitName` จากหน่วยสินค้า. ที่ต้องแก้: micro-lib DTO + `TradeHistoryDTOMapper.java:44` / `AceTradeDTOMapper` (backend) → โมเดล `transaction_history_resp.dart` + `transaction_details.dart`/`gold_detail_section.dart` (แอป) → พอร์ตไป Plus. หมายเหตุ: ออเดอร์เดียวมีหลายแถว `qty_input` ซ้ำค่าเดิม อย่ารวมข้ามแถว. สรุปให้ tester แล้ว (ไม่ใช่บั๊กแอป = ฟีเจอร์ยังไม่มี)

### พอร์ต GoldX → Gold-Plus (เป๋าทอง) — วิธีที่ใช้ได้ผล 2 รอบ (11-10, 11-17/18)
repo `C:\git\Gold-Plus-Mobile` (package `gold_plus_application`), `develop`, `autocrlf=true`. ขั้นตอน: (1) `git diff <c>^ <c> -- lib | sed 's/gold_x_application/gold_plus_application/'` (2) `git apply --check` แล้ว `git apply --reject` (3) ใส่ hunk ที่ตกด้วยมือ (CRLF — ใช้ perl, ไฟล์ใน repo เป็น LF) (4) พิสูจน์: diff ไฟล์ Plus กับ GoldX แบบ normalise ชื่อ package ต้องต่างเฉพาะที่ Plus เก็บของเดิมไว้ (ลำดับ import, สีสถานะ `AppTextColor.primary`, `payment_page`, `money_wallet_history_detail_page`, `register_page`, `transaction_card/status`, `home_controller`, ไฟล์คำแปล = เติมเฉพาะคีย์ที่ Plus ไม่มี) (5) `pubspec.lock` ถูก gitignore (6) analyze + test ชั่วคราว (ลบทิ้ง) (7) ตั้งชื่อ commit `[update] merge code GoldX to GoldPlus DD/MM/<พ.ศ. 2 หลัก>: <เรื่อง>` ตามที่ user สั่ง (ไม่มี trailer). Plus บน Mac build: `fvm flutter build apk|ipa -t lib/main.dart --release` **ห้ามใส่ `--flavor`**. รายละเอียด/ประวัติ build: memory `project-goldplus-port-from-goldx-2026-11`, `reference-goldplus-mac-build-and-store-signing`

### สถานะการ build/ปล่อย (อ้างอิง)
GoldX `develop`: `59456ef6` → BUILD `6b7710b7` (1.0.7+165) · Plus: `811f4e2a5`, `7eee5f247` → BUILD `966d9544a` (0.0.2+111) · build ถัดไปของ Plus = **+112**

## 2026-11-19 → 11-25 — ลำดับเช็คซื้อ (โค้ดตาย), ดักซ้ำตอนสมัคร, ล็อกอินซ้อน, แลกทอง validate, ชื่อ EN, KYC, ราคาย้อนหลัง

ทุกเรื่องแก้ GoldX ก่อนแล้วพอร์ต Plus (diff normalise เท่ากัน); GoldX build **+166** (`2c4ecd4e` 11-25) มีครบ, Plus ยัง +111 (ถัดไป +112). retro: `~/oracle/ψ/memory/retrospectives/2026-11/25/11.52_…`

### TC-BS-SCN-003-07-004 ซื้อเกินขั้นสูง (เงินไม่พอด้วย) ขึ้น "ยอดเงินไม่พอ" — ยังไม่แก้ (รอ BA)
- ภาพ tester: ป๊อปอัป "ทำรายการได้ไม่เกิน 100.00000 กรัมต่อครั้ง" (5 ทศนิยม + หน่วยกรัม = `_validateBuyLimit` สาขาน้ำหนัก) → ขั้นสูง 1G = 100 กรัม
- เส้นจริง: `trade_buy_controller.buyGold()` → `TradeCheckProductService.check → buyCheck` (ช่องว่าง/ราคาล่วงหน้า/lot/`getCheckLimit` backend) → `checkLimitByProduct`: **น้ำหนัก = เงิน → ขั้นต่ำ → ขั้นสูง · บาท = ขั้นต่ำ → ขั้นสูง → เงิน** (สาขาเลือกจาก `product.typeUnitBuy` ไม่ใช่ช่องที่กรอก)
- BA สั่ง (22 ต.ค.): น้ำหนัก = ขั้นต่ำ → ขั้นสูง → เงิน, บาท = เงิน → ขั้นต่ำ → ขั้นสูง — ผมแก้ลง `TradeBuyController.checkLimitByProduct` ซึ่ง**ไม่มีผู้เรียก** (`checkBuyLimit()` คอมเมนต์ตั้งแต่ `a440e7b5`) → ไม่มีผล (SKILL Gotcha 23)

### validate อีเมล/เบอร์ + สมัครซ้อน (GoldX `00c33985`, `61a4cbd5` · Plus `b6b51c740`, `4043bbfc0`)
- ทั้ง 2 แอปไม่ส่ง `systemName` ใน `validate-email`/`validate-phone-number` แล้ว (Plus ตัดใน `ef627941b`)
- หน้า multi-account (ตั้งค่า → จัดการบัญชีผู้ใช้ → เพิ่มบัญชี; อีเมล+รหัสผ่านเท่านั้น, user สั่งไม่เพิ่มช่องเบอร์): ตัวแดง "อีเมลนี้ถูกใช้แล้ว" ตอนหลุด focus + เช็คก่อนส่ง OTP (ป๊อปอัป `invalid_email_or_mobile`) + เช็คหลัง OTP เดิมยังอยู่; รอบสองแก้ race (submit await `_emailCheck`, ทิ้งผลอีเมลเก่า)
- ช่องโหว่ฝั่ง backend: เบอร์ซ้ำ (§2.16) — แอปแก้ไม่ได้

### TC-LOGIN-SCN-004-03-003 ล็อกอินพร้อมกัน 2 เครื่อง (GoldX `7555a324` · Plus `565d836b5`)
- สาเหตุ + กลไก backend: backend-and-tools §2.15
- แก้: `SocketDeviceService` หลัง subscribe → `UserRepository.checkSessionRejected()` (`/requesttokenbyrefresh_mv3`, `verifylogin: N`, ไม่เก็บ token) → แพ้ = `showLoginDuplicateDialog`; กันป๊อปอัปซ้อนด้วย `_isHandlingDuplicate`
- ทดสอบ release เท่านั้น (debug/profile ข้ามป๊อปอัป `dialog_service.dart`), 3 แบบ: พร้อมกัน / ทีละเครื่อง / ปิดเน็ตแล้วเปิด; **ยังไม่ครอบสลับบัญชีย่อย**

### TC-RDGOLD-SCN-004B-008 admin เปลี่ยน/ลบน้ำหนักระหว่างลูกค้าเปิดหน้าแลกทอง (GoldX `ae6b4641` · Plus `792400df9`)
- backend พร้อม (§2.14); แอปเดิมเรียก validate **หลัง** PIN และหัวข้อป๊อปอัปเป็น "แจ้งเตือน" (ข้อความ backend เป็น `หัวข้อ\r\nรายละเอียด` ไม่ใช่ `[หัวข้อ]…`)
- แก้ใน `account_gold_bar_controller.dart`: `_buildWithdrawRequest()`, validate ก่อน PIN + หลัง PIN (`askConfirm: false`), `_parseValidateMessage` (บรรทัดแรก = หัวข้อ เฉพาะหน้านี้ ไม่แตะ `ResponseMessageService` กลาง), `_isGoldItemChangedMessage` → `goldItemChanged` + `_reloadGoldItems()` (คงค่าที่ยังมี ล้างที่หาย); หน้า: กรอบแดงช่องน้ำหนัก (+ช่องประเภททองถ้าถูกล้าง) หายเมื่อเลือกน้ำหนักใหม่
- วิธีทดสอบ 6 เคส (รับร้าน/ส่งไปรษณีย์, เปลี่ยนก่อนกดยืนยัน/ระหว่าง PIN, EN) + คืนค่าสินค้าใน BO หลังทดสอบ

### TC-UST-SCN-009-06-001 ชื่อสินค้าการ์ดหน้าแรกเป็นไทยตอน EN (GoldX `3bc69450` · Plus `1f5a7e163`) — user ทดสอบผ่าน 11-25
- เดิมการ์ดโหมด EN ใช้ socket `productDTO.nameEn` ก่อน (เป็นไทย) → เพิ่ม `ProductCode.nameEn` (`name_en` จาก display-graph, §2.17) และใช้ก่อน; Plus commit `product_code.g.dart`
- ผมเพิ่ม 14 translation key ก่อน (ผิดทาง) → ถอยออกทั้ง 2 แอป (SKILL Gotcha 24)

### KYC อนุมัติแล้วแต่ป้าย "อยู่ระหว่างรออนุมัติ" บนหน้าแรกไม่หาย (ไม่มีรหัสเคส; GoldX `23f1dcd0` · Plus `7cc8f0491`)
- ภาพ: แจ้งเตือน "ยืนยันตัวตนสำเร็จแล้ว" 09:46 แต่หน้าแรก 09:47 ยังรอ; `firebase_setting._foregroundMessagingHandler` เทียบหัวข้อตรงตัว `'ยืนยันตัวตน KYC'` (ไม่ตรงของจริง) + ไม่มีการรีเฟรชตอนกลับเข้าแอป
- แก้: `KycService` (mixin `WidgetsBindingObserver`) `refreshStatusIfPending()` เงียบ (`getStatusKyc(silent: true)`) เฉพาะยังไม่อนุมัติ — เรียกตอนได้แจ้งเตือนใดๆ ขณะเปิดแอป + ตอน `AppLifecycleState.resumed`; `getStatusKyc` เดิมรีเฟรชกระเป๋า/หน้าหลักให้เองเมื่อเพิ่งอนุมัติ; ลบ `_onKycAccepted`
- ป้ายหน้าแรกอ่าน `KycService.customerStatus` (`HomeController.statusKycHeader`)

### ราคาย้อนหลัง "ราคาทองคำ 96.5 สมาคมฯ" ตัวเลขขึ้นบรรทัดใหม่ (ไม่มีรหัสเคส; GoldX `3463a4d0` · Plus `3796274b0`)
- `trade_price_history_page.dart` คอลัมน์ราคา flex 5 จาก ~33 + Spacer 3 ×3 → "57,700" แตกเป็น "57,70"/"0" → `_buildPrice()` + `_buildDifferent` = `FittedBox(scaleDown)` + `maxLines: 1` ทุกตาราง (ไม่เปลี่ยนสัดส่วนคอลัมน์)

### อื่นๆ
- iOS upload warning 90725 (SDK 26.4) = เตือนล่วงหน้า บิลด์ใช้ได้; ต้องอัป Xcode 27 ก่อน เม.ย. 2027 (§7 #24)
- Postman STOMP Base64 เพิ่ม UNSUBSCRIBE `VU5TVUJTQ1JJQkUKaWQ6c3ViLTAKCgA=`, DISCONNECT `RElTQ09OTkVDVAoKAA==`; Socket.IO ดู §4
- รูปในชีต QA: เปิดผ่าน Claude in Chrome (hover file chip → คลิกการ์ด → แท็บ Drive) หรือค้น Drive ด้วยชื่อไฟล์ ถ้าแถวถูกตัวกรองซ่อน — ห้ามเปลี่ยนตัวกรอง/แก้ชีต; CSV export ไม่มีรูป
- ชีตสรุปผล: `https://docs.google.com/spreadsheets/d/1qTVUOq0ui5FSL7nfwyIG2mHODivUHX-WOIT90TKOaLc/export?format=csv&gid=0` ดึงได้ไม่ต้อง login (แถวที่ไม่มี Test Case ID ก็อยู่ในนี้)

## 2026-12-03 → 12-04 — สถานะระหว่างดำเนินการ, พอร์ตยอด 0, สแกนโค้ด, OTP, OCR, พิกัด, KYC

### TC-STS-SCN-005 (GoldX `0b298412` `8c604715` `f93988ce` `6cf82eb2` · Plus `1043efa31` `68d574319` `c220d85fb` `259831c2b`)
- ราคาต่อหน่วยในรายละเอียดเคยโชว์ยอดรวม → `amount ÷ quantity`; แท็บเหลือ ซื้อ/ขาย/แลกทอง แบ่ง 3 ช่องเท่ากัน (ลดจำนวนแท็บแล้วต้องคิด layout ด้วย ไม่งั้นกองซ้าย) · ฝากทอง/โอนทองจึงไม่แสดงในหน้านี้ (user รับทราบ)

### ยอดพอร์ต 0 บน UAT (GoldX `0c55f257` · Plus `c8bc529a9`)
- ไม่ใช่ socket: `ever` listener ใน TradeBuy/Sell ไม่ถูก dispose + `firstWhere` โยน `Bad state: No element` → dispose ใน `onClose` + `firstWhereOrNull`

### สแกนโค้ด / OTP / OCR (GoldX `f53981fe` `e59e7884` · Plus `a241b3bdc` `a397dae79`)
- Plus `scan_qr_code_page.dart` รับบาร์โค้ดทุกแบบ (GoldX คง QR อย่างเดียวตาม user)
- OTP: response FAIL ไม่มี `otpKey` (ห้าม `!`); เก็บ session ใน memory ให้ย้อนกลับแล้วนับต่อ — ทิ้ง session ได้เมื่อหมดอายุ **และ** ขอใหม่ได้แล้ว · **โค้ดนี้อยู่ใน commit ชื่อ OCR** (`e59e7884`/`a397dae79`)
- ปุ่ม "ส่งรหัสอีกครั้ง" ยังไม่โชว์ error เมื่อ fail · SMSMKT (ผ่าน auth-service `/otp/v3/req`) บล็อกเบอร์ที่ขอถี่
- OCR: `http://192.168.24.233:8181` → `https://acedemo.acecloud.co.th:52331` (http ได้ 400); GoldX `.g.dart` อยู่นอก git ต้อง build_runner ก่อน build

### พิกัดหน้าติดต่อเรา
- มาจาก wallet-portfolio-service `getCompanyAddrFromCustomer` ← `backoffice.company` (gwbo); guest ใช้ code `0000`; DEV ค่าผิด = แก้ข้อมูลที่ BO ไม่ใช่แอป

### TC-KYC-SCN-005-03-016 City/State + Zip คนต่างชาติ (GoldX `a8c29b43`)
- user สั่ง "พิมพ์แล้วไม่ขึ้น" → formatter: City/State `[a-zA-Z\s]`, Zip `[a-zA-Z0-9\s]` ทั้ง `kyc/` และ `register_and_kyc/` (8 + 4 จุด) · **Plus ยังเป็น regex เดิม**

### verify-kyc 400 "กรุณาอัพโหลดรูปความมีชีวิตของใบหน้า" ตอนแก้ตามที่ BO ขอ — รอหลังบ้าน
- แยกโหมดจาก request: `mapParamforEdit` ส่ง `customerId` จริง (`mapParam` ส่ง 0); โหมดแก้ที่ไม่ใช่ SELFIE_IMAGE ส่ง `livenessImage: null`
- auth-service `CustomerAuthenticationController` ~L1564 (`2ec8365`, 11-13) บังคับทุกรอบ; `CustomerAuthWriteService` L505-530 มี `isRevise`/`selfieTab` ที่รูปบัตร/เซลฟี่ใช้ แต่ liveness ไม่ใช้; L691 `.length()` ก่อนเช็ค null (จะ NPE ถ้าแก้แค่ controller)
- **ยังไม่ยืนยัน**: ลูกค้าที่เจอมี `ggwregisterform.liveness_photo` จริงไหม และ UAT รันโค้ดเวอร์ชันนี้ไหม

## 2026-11-30 → 12-04 (เซสชัน c49a3bf3) — UAT: logo ว่าง, ลบเบอร์, iPad เติมเงิน, OTP/รหัสผ่าน, Mac, KYC, ผู้เยี่ยมชม (ไม่ซ้ำกับหัวข้อ 12-03→12-04 ด้านบน)

### หน้าหลัก UAT "เกิดข้อผิดพลาดจากเซิร์ฟเวอร์ / Bad state: No element" — ยังไม่แก้แอป (ไม่ได้สั่ง)
- ต้นเหตุ: `home_controller.dart` `_getLogo` เช็ค `logo.result != []` (จริงเสมอใน Dart) แล้ว `.first` → ลิสต์ว่างโยน StateError → `onRefresh` catch โชว์ `server_error` + `e.toString()`
- ยืนยันด้วย Chuck UAT: `GET /standarddata/companycustomer?customer_id=2726` → 200 `{"result":[]}` (B005, กลุ่ม B005-Def); `bannercustid`/`associatecustid` ก็ 2 B
- รูปแบบเดียวกัน 6 ไฟล์ × 2 แอป: home, gold_inprogress_status_detail, gold_tranfer_status_detail, gold_transfer_between_account, sell_gold_in_pending, transaction_history → แก้เป็น `result?.firstOrNull?.logo ?? ''`
- standarddata `getResultAllLang` **กลืน exception → 200 + `[]`** ต้องแยก "ไม่มีแถว" กับ "SQL พัง" (ดู backend-and-tools §2.18)

### ปลดเบอร์ให้สมัครใหม่ = เอกสาร BO MCS-02 (ห้ามลบแถว DB)
- standarddata `updateDeleteCustomer` (erp delete) เติม id หน้า username/phone/email/personal_id ใน auth + portfolio + gwbo, `removestatus='remove'`; ลบในแอป = freeze + MCS-04 รอ BO อนุมัติ
- **แก้คำพูดผิด**: `createCustomerAccount` สร้าง username ทั้งเบอร์และอีเมล → "เบอร์เดิม + อีเมลใหม่สมัครผ่าน" ไม่ถูก
- `validate-phone-number` ไม่ต้องใช้ token ยิงเช็คได้ (ไม่เขียนข้อมูล)

### หน้าเติมเงิน iPad (จอเตี้ย) ล้น/ทับโลโก้ (GoldX `fd934ec8` · Plus `0555f4240`)
- การ์ดสูง `75.h` แต่ตัวอักษรขยายตามความกว้าง → ใช้ `75.w` + padding `.w`; กล่องเทา `245.h` ตายตัว → `BoxConstraints(minHeight: 245.h)`; "THBand" → เว้นวรรค; GoldX ใช้ `'money_wallet'.tr` (Plus คงสองภาษา)
- ยืนยันด้วย render test ชั่วคราว 320×480…820×1180 + ยอด 472,082,659.47 (ลบเทสต์แล้ว) — **ผมเคยทายว่า Plus ไม่ล้น แต่วัดแล้วล้น**

### ลืมรหัสผ่าน: verify OTP ผ่าน แต่ตั้งรหัสใหม่ขึ้น "OTP ไม่ถูกต้อง" — หลังบ้าน
- auth-service `OtpService.verifyOTP` เก็บ key ใน `otp-customer-data` TTL = `OTP_EXPIRE_MINUTE`(วินาที)/60 (DEV 120 → 2 นาที) นับจาก verify; Chuck: verify 10:19:40 → reset 10:22:00 = FAIL
- **ช่องโหว่**: `verifyStoreOTP` เช็คแค่มี key ไม่เทียบ `userRequestOtp` กับ username (reset-password, reset-pin)
- แอป: popup กดแล้วค้างหน้าเดิม กดซ้ำพลาดตลอด (เสนอพากลับขอ OTP ใหม่ ยังไม่สั่ง)

### เปลี่ยนรหัสผ่านผิด 5 ครั้งขึ้น "อีก 5 ครั้ง" — หลังบ้าน `POST /security/customer/change-password`
- `checkChangePasswordDelay` ตอนล็อกคืน `getInvalidOldPassword(loginFailCount)` แทนข้อความ delay; `initUserAuthenDTO` ตั้งหมดล็อกตั้งแต่ผิดครั้งแรก (DEV `LOGIN_DELAY_TIME_1=60000`, `LOGIN_MAX_COUNT_FAILURE_RETRY_1=6` แต่ UAT เห็น 5) → ครั้งที่ 5 เห็นเวลา = เวลาปัจจุบัน; ไม่ล้างตัวนับหลังสำเร็จ; คำผิด "รหัสผ่านไม่เดิม"; ค่า delay ใช้ร่วมกับ login (login ต่อเวลาทุกครั้งที่ผิด)
- popup แอปหัวข้อ "รหัสผ่านไม่ถูกต้อง" เสมอ เพราะ response เป็น FAIL เหมือนกันหมด

### token / หน้าหมดอายุ
- access 24 ชม. (`getAccessTokenExpireTime`), refresh 3 เดือน (`refreshtoken` ใน gwmscustomer); ไม่มี idle timeout ทั้งแอปและหลังบ้าน (`TOKEN_EXPIRE_MINS=15` ใน `JWTAuthenticationProcessingFilter` แค่จด/ลบ); 29 มิ.ย.–1 ก.ค. 2569 เคยทดสอบ 2 นาที/5 นาที (`4983195` → `22edfb7`)
- แอป: 401 `{"exp":"token expired"}` (น่าจะ Kong) → refresh เงียบ; เปิดแอปใหม่หลัง 24 ชม. → splash ไปหน้าล็อกอินไม่ refresh; popup หมดอายุเฉพาะ refresh ล้ม
- PIN verify countdown = 30 วินาที (เดิม 15 วิ, `04b7766b`)

### ปุ่ม "ผู้เยี่ยมชม" เข้าบัญชีได้ไม่ผ่าน Face ID (GoldX `78332f96` · Plus `bd1d2e782`)
- splash (Face ID เปิด + ไม่จดจำฉัน) refresh token ผู้ใช้เก็บไว้รอสแกน → `loginPage` arguments `BiometricShowButton` → `LoginController.onInit` ไม่ขอ guest token → `loginGuest()` แค่ `offAllNamed(mainPage)` → ใช้ token ผู้ใช้
- แก้: `loginGuest` ถ้า token ไม่ใช่ guest → `_oauthRepository.loginGuest()` ให้เสร็จก่อน; fail → อยู่หน้าเดิม (network popup กลาง / server_error); ผลข้างเคียง: ต้องกรอกรหัสผ่าน 1 ครั้งก่อนใช้ Face ID ได้อีก
- ไล่โค้ด: header GUEST มาจาก `getCustomerInfo` ด้วย token guest (ถ้า API error ชื่อเดิมจะค้าง — ยังไม่ได้เห็นบนเครื่อง); STOMP device socket ของบัญชีเดิมค้างแต่ไม่เตะเพราะ connectionId ไม่ตรง

### แก้ไข KYC: อาชีพเดิม "อื่นๆ" ต้องแดงที่ช่องระบุ (GoldX `4f234f88` · Plus `2f440ff05`)
- `KycController.oldOccupationOtherValue` จาก `RegisterDto.occupationNameOther`; ช่องเลือกอาชีพไม่แดงถ้าเดิมเป็นอื่นๆ และยังเลือกอื่นๆ; ช่องระบุแดง `edit_required` ถ้าข้อความ (trim) เท่าเดิม

### ปุ่มเติมเงินเทาที่ยอดต่ำกว่าขั้นต่ำ (GoldX `cf4dcb0d` · Plus ยังไม่ commit)
- ปุ่ม = `isReadytoTopUp && isGetFee`; `refreshPaymentFee` early-return ใต้ขั้นต่ำไม่ตั้ง `isGetFee` → เทาค้าง (เคยพิมพ์ถึงขั้นต่ำแล้วลดลงถึงเขียว) → ตั้ง `isGetFee = receivemethodid != 0`
- ขั้นต่ำ/สูงสุดให้หลังบ้านดัก (`/portfolio-service/topup-money/validate` → `AceWalletReadService` TOPUP_MIN/MAX FAIL); `validateTopupAmount()` ในแอปถูกเลิกใช้ตั้งแต่ `8dd576db` (09-15) อย่าเอากลับ

### KYC ถ่ายบัตรใหม่ซ้ำแล้วย้อนกลับเจอหน้าเก่า — ยังไม่แก้ (รอ user)
- `kyc_select_doc_type_page.dart` ใช้ `Get.offNamed(preview)` + ถ่ายใหม่จาก popup `toNamed(camera)` → ซ้อน preview ทุกรอบ; ปุ่ม "ถ่ายใหม่" บน preview = `Get.back()` ไม่เปิดกล้อง; `register_and_kyc` ใช้ `toNamed` ถูกอยู่แล้ว

### KYC ภาษาแอป × สัญชาติ × เอกสาร (เคส 19 ข้อในชีต `1XWYoRZr5GOri2wgFGQbj93DP9nsxYiM4LO2YCQR_tJk`)
- ชื่อ: อังกฤษอย่างเดียวถ้า สัญชาติ≠TH **หรือ** ภาษาแอป≠th, ห้ามเว้นวรรคเฉพาะภาษา th; ที่อยู่ดูสัญชาติอย่างเดียว → คนไทยแอป EN OCR ไม่ผ่านพิมพ์ชื่อไทยไม่ได้; `FilteringTextInputFormatter.allow` แก้ 1 ตัวลบทั้งช่อง (คาด) — รอ BA ตอบคำถาม 4 ข้อในชีต

### Mac build (1 ธ.ค.)
- archive UAT ล้ม `No space left on device` (เหลือ 1.6/228 GB, swap 12 GB) → ลบ DerivedData (ได้ 13 GB) **ผลข้างเคียง**: Package Dependencies ของ goldplus-new แดง (SwiftPM checkouts อยู่ใน DerivedData) → File › Packages › Resolve
- Plus Archive ล้ม `sandbox is not in sync with the Podfile.lock` (ไม่มี `ios/Pods/Manifest.lock`) + `Generated.xcconfig` ยัง 112 ทั้งที่ pubspec 113 → `pub get` → `pod install` → `flutter build ios --config-only --release -t lib/main.dart`
- 90725 = เตือน Xcode 27 ก่อน เม.ย. 2027: ต้อง macOS ≥26.6 (เครื่อง 26.4.1), Flutter ≥3.47 + UIScene, Plus pods min 14.0→15 — **ไม่อัป Xcode เดี่ยวๆ**
- อย่าลากไฟล์ ipa เก่าที่ชื่อเดียวกันไป Transporter (เช็คเวลา + ถอด Info.plist ดู CFBundleVersion)

## 2026-12-14 → 12-15 (เซสชัน c49a3bf3) — UAT: ราคาต่อหน่วย/พอร์ต, เลขบัตรซ้ำ, QR socket, SCB, ระงับบัญชี, ปัดเศษ, validate 500, โควตาออมทอง, ข่าวสาร

**commit แล้ว (user push ทั้งสองแอป 12-14)** — GoldX: `a84992a0` ราคาต้นทุนต่อหน่วยราคา (ขายตามคำสั่ง), `f13bbaac` จำนวนทองเป็นหน่วยหลักบนการ์ดพอร์ต, `c8d7f3ef` พอร์ตทองรวมเรียงตาม seqOrder, `63b02b70` เช็คเลขบัตร/พาสปอร์ตซ้ำที่หน้าข้อมูลส่วนตัว (register & KYC), `50826813` วิธีชำระ/รับเงิน+บัญชีในเงินระหว่างดำเนินการ, `ac15327d` SCB retry URL + fallback (user เขียนเอง), `41bf015f` `LOCK_ACCOUNT` → forceLogout · Plus: `97f4859c6`…`40163817b` (5 เรื่องแรก, ชื่อ "(GoldX <hash>)")

**Plus ยังไม่ commit (ตรวจ git 12-15)**: `pin_verify_controller.dart` + `ggw_pin_controller.dart` (= GoldX `41bf015f`), `select_bank_option_page.dart` (= GoldX `ac15327d`, commit แยก)

| เรื่อง | สาเหตุ | ใครแก้ / สถานะ |
|---|---|---|
| ระงับบัญชีแล้วกดซื้อขึ้น "ยืนยัน PIN เกินกำหนด" ทั้งที่ใส่ครั้งเดียว | verify-pin ตอบ `LOCK_ACCOUNT` แต่แอปรวมกับ `PIN_MAX_FAIL` | แอป — แก้แล้ว (backend-and-tools §2.20); ยังไม่ได้ลองเครื่อง: ระงับตอนพับแอป → เปิด กดซื้อ ใส่ PIN ต้องขึ้น "บัญชีคุณถูกระงับชั่วคราว" |
| BO ระงับแล้วไม่โดนเตะทันที | event socket ไม่เก็บย้อนหลัง + URL hardcode ไม่แยก env; ต่อมาเตะได้โดยไม่มี commit หลังบ้าน | หลังบ้าน (infra?) — ถามทีมหลังบ้าน; ค้าง: config ราย env + บั๊ก `startsWith` (§2.21) |
| QR จ่ายแล้วไม่เด้งหน้าสำเร็จ | gwmsconf UAT ชี้ devwebsocket | user แก้ config แล้วผ่าน (memory reference_goldx_qr_payment_socket_config) |
| ปัดเศษหน้ารายละเอียดซื้อทอง | backend HALF_UP; แอปตัดทิ้งกรัม/ราคาต่อกรัม | ไม่ใช่บั๊ก (§2.23) |
| ซื้อออม GRT ได้ 500 "ข้อยกเว้นที่ไม่คาดคิด" | ลูกค้าไม่มีแถว `ggwcustomerproduct` → `DataNotFoundException` | BO เพิ่มแถว + backend ควรจับ exception (§2.22) |
| ตัวกรองแลกทอง (mockup 03/12: ทั้งหมด/กำลังดำเนินการ/สำเร็จ/ยกเลิก) | trading-service แปลงแค่ `APPROVE_ORDER`→`CP` | รอหลังบ้าน `CANCEL_ORDER`→`NP`, ค่าใหม่→`INP`; "เกินกำหนด (ต่ออายุได้)" ใน mockup อยู่กลุ่มดำเนินการ แต่ข้อมูลเป็น `NP` ต้องตกลง; แอปยังไม่แก้ (`transaction_history_controller.dart:318`) |
| ไม่มีปุ่มเพิ่มบัญชีออมทอง | มีครบโควตา `NUMBER_OF_OPEN_ACCOUNT` สาขา (3/3) | ไม่ใช่บั๊ก (§2.24); แอปไม่มีข้อความบอก — ให้ BA ตัดสินถ้าต้องการ |
| แท็บข่าวสารในกระดิ่ง (mockup) | ข่าวไม่มีสถานะอ่าน, ไม่มี read-all/กรอง | backend ต้องเพิ่ม (§2.25); ยังไม่มีคำสั่งทำ |
| TC-WAL-SCN-010-02-008 `actionTime` | `actionTime` ถูกเขียนทับตอน BO อนุมัติ/ยกเลิก | แนะนำ BA/หลังบ้านเพิ่ม `createTime` แยก; แอปไม่แก้ |
| TC-UST-SCN-010-06-002 ลิงก์เชิญเพื่อน | ดู memory project_goldx_invite_friend_share_links_parked | พักไว้ (user สั่ง 12-14) |

**ยังไม่ได้ทำ (เสนอแล้วไม่มีคำตอบ)**: คำผิดหน้า QR สำเร็จ `translation_th.dart:1052` "เติมงินด้วยด้วย…" + "QR PromtPay" hardcode

**ข้อผิดพลาดของผมในรอบนี้**: (1) สรุป "log ไม่มีบรรทัด = event ไม่มา" (Gotcha 29) (2) บอกว่าหาโค้ด `/standarddata/newslist` ไม่เจอ ทั้งที่ §2.18 มีอยู่ (Gotcha 31) (3) query แถวรายลูกค้าใน UAT (ggwcustomer ตามอีเมล, ggwcustomeraccount, ggwcustomerproduct) ทั้งที่ §3 เขียนว่า "ดึงเป็นยอดรวมเท่านั้น ห้ามดึงข้อมูลลูกค้า" — เป็นบัญชีทดสอบที่ user ส่งมาเอง แต่ยังไม่ได้ขออนุญาต **ต้องถาม user ว่ากฎนี้ใช้กับบัญชีทดสอบ UAT ด้วยไหม ก่อนทำซ้ำ**

## 2026-12-16 — UAT: ซื้อขาย (TC-BS) และกระเป๋าเงิน (TC-WAL)

- **ข้อความล้นการ์ด เงินระหว่างดำเนินการ** (GoldX `cca9f79d` · Plus `c2ffb3aa4`): `_buildLabelDetail` ค่าใส่ `Expanded` + ellipsis 1 บรรทัด
- **BS-007-09-007 เน็ตหลุดตอนกด PIN** (GoldX `0051a4da` · Plus `c22005cdb`): `pin_verify_controller.dart` ฟัง `ConnectivityService.isConnected` แล้ว `clearPin()`; temp test ผ่าน ยังไม่ลองเครื่อง
- **BS-003-08-001 / BS-007-08-008**: user ตัดสินไม่แก้ — หน้าต่าง "ยืนยันทำรายการภายใน" นับ 5 วิจากหลังบ้าน (`foBuySellInterval`) และยกเลิกตอนพับ/ล็อกจอโดยตั้งใจ; หน้า PIN นับ 30 วิ คนละตัว (นับต่อผ่านล็อกจอ)
- **validate 500**: ลูกค้าไม่มีแถว `ggwcustomerproduct` ของสินค้านั้น (ข้อมูล BO + หลังบ้านไม่ดัก)
- **badge เงินระหว่างดำเนินการ**: นับแถว `gwmsdelivery.document.statusdocument` (`status='new'`, `movementtypecode` TU-00/TU-01/WD-01/WD-0XXX) ไม่มีฟิลด์ตัวนับ
- **WAL-001-01-018**: ยอดเงิน 5 เส้นตอบ 401 เมื่อไม่มี/ปลอม token (token หมดอายุจริงยังไม่ลอง)
- **WAL-001-01-024/025/026**: timeout กลาง connect 15 วิ / receive 30 วิ; user ให้ 025 ผ่าน (ไม่ลดเป็น 15)
- **WAL-002-01-011**: เติมเงินหักบัญชีผูก = `POST /payment/debit/bankaccount/mwallettopup` รอผลธนาคารใน request เดียว ไม่มี callback ไม่มีสถานะ pending → ทดสอบไม่ได้
- **ค้าง (จากโค้ด ยังไม่เห็นบนเครื่อง ยังไม่แก้)**: เติมเงินหักบัญชีผูก timeout → ได้ 2 popup (กลาง + "ทำรายการไม่สำเร็จ/ลองใหม่") เพราะ catch ไม่เช็ค `isHandledNetworkError` เสี่ยงกดเติมซ้ำ (เกี่ยว WAL-002-01-023)
- **ข้อผิดพลาดของผม**: บอกผลที่ผู้ใช้เห็นโดยไม่เปิด catch ผู้เรียก; ยกตัวอย่าง 30 วิกับหน้าที่นับ 5 วิ; ขั้นเก็บรูปไม่บอกว่าตัวหน่วงจะนิ่งรอ

## 2026-12-18 — UAT: ครอปรูป, แบนเนอร์, ข่าว, เติมเงิน, ที่อยู่, KYC บัตรหมดอายุ

- **ครอปรูปโปรไฟล์เด้ง (Android release)** (อยู่ใน GoldX `d59785c6` · Plus `f55cee81d`): Gotcha 32
- **แบนเนอร์หน้าหลักปิดแล้วเหลือช่องว่าง** (`d59785c6` · `31934d6b4`): ห่อ carousel ด้วย `if (isLoading || banner.isNotEmpty)`
- **กดแบนเนอร์ไม่ไปลิงก์** (`03e357f9` · `1011ca1ee`): `lib/util/banner_link.dart`; ทำเฉพาะ Home-main header และ sav-main — หน้าแลกทอง/บัญชี/wallet ยังกดไม่ได้ (รอ BA)
- **รูปข่าวถูกซูม/ตัด** (`ec6ea0ca` · `6c66f3230`): หน้า detail `fitWidth`, การ์ด `BoxFit.fill`
- **เติมเงินยอดไม่เกินค่าธรรมเนียม** (`504f2074` · `66b0224dc`): `topupBlockReason` ปิดปุ่ม + ข้อความ
- **ที่อยู่ทะเบียนบ้าน** (GoldX `cdeb7500` · Plus `6af70f142`): readonly เมื่อมีแล้ว (Gotcha 34)
- **KYC บัตรหมดอายุตอนแก้ไข** (GoldX `5243ec14` · Plus `42db016f2`): แทรก `ID_PASSPORT_IMAGE`+`SELFIE_IMAGE` หน้า `customerEditDTOList`, OCR ใบใหม่เอาวันหมดอายุ; บัตรประชาชนเช็คเลขตรง, พาสปอร์ตใช้เลขใหม่; อ่านไม่ได้ให้กรอกเอง. **ยังไม่ยืนยันบนเครื่อง**; ทำงานเฉพาะสถานะ revise

## 2026-12-21 — UAT: KYC ธนาคาร/ภาษา/ต่ออายุบัตร, รหัสเครื่อง, ออมทอง, popup PIN

- **เช็คธนาคารซ้ำตอนกดต่อ** (GoldX `39070be0` · Plus `638638fdb`): `refreshSelectedBank()` ทั้งหน้าสมัคร+KYC และ KYC; ธนาคารที่เปิดเพิ่มเห็นเมื่อเข้าหน้าใหม่ ไม่ต้องใช้ socket
- **ลงแอปใหม่ต้อง OTP** (`ea8d2198` · `911e33374`): `IdentifierService` สุ่มรหัสเก็บใน GetStorage แทน `flutter_udid` (Keychain/ANDROID_ID อยู่ข้ามการลงใหม่); ทุกคนต้อง OTP หนึ่งครั้งหลังอัปเดต; debug ใช้รหัสคงที่
- **ภาษาชื่อ/ที่อยู่ตามคำตอบ BA** (`248a62ec` · `05e2a0e26`): คนไทยชื่อไทย+อังกฤษไม่ขึ้นกับภาษาแอป, `AllowedInputFormatter` (กันเฉพาะตัวที่พิมพ์ใหม่), OCR พาสปอร์ตใช้ชื่ออังกฤษ, ต่างชาติอยู่ไทยพิมพ์ที่อยู่ไทยได้; เว้นวรรค = เฟส 1 ไม่แก้
- **ต่ออายุบัตร** (`be47293c` `ef2091ba` · `412282234` `cd31ff71b`): Gotcha 35–36; ยังไม่ได้เทสหลังหลังบ้าน deploy
- **วันเกิด ms/µs** (`3537eeb1` · `7b172bdfe`): Gotcha 37
- **ขั้นต่ำ/ขั้นสูงออมทอง** (`66e66e0c` · `d6fb6bf05`): `refreshProductLimits()` ก่อน `validateBuyMinMax()`
- **popup PIN เกินกำหนด** (`35f17b50` · `488af19a7`): ใช้ `SocialMediaIcon`; เบอร์ 02-123-4567 ยังเหลือหน้า OTP/ลบบัญชี
- **ไม่ต้องแก้แอป**: ปุ่มลบบัญชีออม (`Save-03`) ติด config BO; ที่อยู่ปัจจุบันหลังติ๊กคัดลอก (BA ให้ผ่าน); โควตาบัญชีออม นับบัญชี active ที่ไม่ใช่ GOLD_SPOT/WALLET
