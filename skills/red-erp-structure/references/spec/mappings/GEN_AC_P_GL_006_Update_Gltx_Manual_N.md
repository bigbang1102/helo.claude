# mapping GEN_AC_P_GL_006_Update_Gltx_Manual_N

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AC_P_GL_006_Update_Gltx_Manual_N.xml`

- จาก `-` → `Gltx`
- description: AC_Update_Gltx_Manual_N

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Gltx`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| flowrefdoctype | `$M.{"txType"}` |  |  |
| flowrefdocno | `$M.{"txNo"}` |  |  |
| flowrefdocdate | `$M.{"txDate"}` |  |  |
| postingdate | `$M.{"txDate"}` |  |  |
| fiscalyear | `((Date)$M.{"txDate"}).getYear()+1900` |  |  |
| period | `((($F.getModel("FiscalyearsFacade", ""+(((Date)$M.getProperty("txDate")).getYear()+1900))!=null)?($F.getModel("FiscalyearsFacade", ""+(((Date)$M.getProperty("txDate")).getYear()+1900)).getProperty("PeriodItem[month="+(((Date)($M.getProperty("txDate"))).getMonth()+1)+"]").getProperty("periodno")):(((Date)($M.getProperty("txDate"))).getMonth()+1)))` |  |  |
| depstatus |  | `02` |  |
| postingtype |  | `M` |  |
| totaldr | `GETSUMVALUE($M.getProperty("GLAccountItem"), "dramount")` |  |  |
| totalcr | `GETSUMVALUE($M.getProperty("GLAccountItem"), "cramount")` |  |  |

- **ตารางลูก `SubledgerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `GLAccountItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| flowrefdocno | (ชื่อเดียวกัน) |  | Y |  |
| flowrefdocdate | (ชื่อเดียวกัน) |  | Y |  |
| postingdate | (ชื่อเดียวกัน) |  | Y |  |
| fiscalyear | (ชื่อเดียวกัน) |  | Y |  |
| period | (ชื่อเดียวกัน) |  | Y |  |
| depstatus | (ชื่อเดียวกัน) |  | Y |  |

**GLAccountItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |

**SubledgerItem** — refMasterField=GLTXID

