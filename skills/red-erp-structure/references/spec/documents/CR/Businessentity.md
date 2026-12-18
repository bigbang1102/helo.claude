# Businessentity — นิติบุคคล / นิติบุคคล

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | BusinessentityFacade |
| โมดูล | CR |
| ตารางหลัก | `businessentitybusinessentity` (UAT ~2 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `businessentitybusinessentity` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | YES |  | UNI | รหัสกลุ่ม Entity / code | labelTextLH | Y | opt: code |
| name | String | varchar(150) | YES |  |  | ชื่อกลุ่ม Entity / name | labelTextL | Y |  |
| name_eng | String | varchar(150) | NO |  |  | ชื่อภาษาอังกฤษ / name_eng | text |  |  |
| usagestatus | String | varchar(20) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | text | NO |  |  | คำอธิบาย / description | text |  |  |
| systemtype | String | varchar(250) | NO |  |  | ประเภทระบบ / systemtype | select |  | opt: systemtype |
| address | String | text | NO |  |  | ที่อยู่ / address | text |  |  |
| postcode | String | varchar(50) | NO |  |  | รหัสไปรษณีย์ / postcode | text |  |  |
| phone | String | varchar(50) | NO |  |  | เบอร์โทรศัพท์ / phone | text |  |  |
| email | String | varchar(150) | NO |  |  | E-mail / email | text |  |  |
| url | String | varchar(250) | NO |  |  | url / url | text |  |  |
| chart_of_account | String | varchar(150) | NO |  |  | chart_of_account / chart_of_account | text |  |  |
| fiscal_year_start | Date | date | NO |  |  | เริ่มต้นปีบัญชี / fiscal_year_start | textDate |  |  |
| tax_rate_default | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษี / tax_rate_default | textNumber2p |  |  |
| logo_path | String | varchar(250) | NO |  |  | logo / logo_path | text |  |  |
| timezone | String | varchar(250) | NO |  |  | timezone (Asia/Bangkok) / timezone | text |  |  |
| entitygroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| entitygroupCode | String | varchar(250) | NO |  |  | Entity Group / entitygroup | text |  |  |
| entitygroupName | String | varchar(250) | NO |  |  |  |  |  |  |
| countryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| countryCode | String | varchar(250) | NO |  |  | ประเทศ / country | text |  |  |
| countryName | String | varchar(250) | NO |  |  |  |  |  |  |
| districtID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| districtCode | String | varchar(250) | NO |  |  | อำเภอ / district | text |  |  |
| districtName | String | varchar(250) | NO |  |  |  |  |  |  |
| subdistrictID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| subdistrictCode | String | varchar(250) | NO |  |  | ตำบล/แขวง / subdistrict | text |  |  |
| subdistrictName | String | varchar(250) | NO |  |  |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(250) | NO |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(250) | NO |  |  |  |  |  |  |
| provinceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| provinceCode | String | varchar(250) | NO |  |  | จังหวัด / province | text |  |  |
| provinceName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(ID
) · UNIQUE businessentitybusinessentity_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

