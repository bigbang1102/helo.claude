# mapping GEN_AC_P_GL_Create_Gltx_Undo

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AC_P_GL_Create_Gltx_Undo.xml`

- จาก `-` → `Gltx`
- description: AC_Create_Gltx_Undo

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Gltx`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"Gltx"` |  |  |
| txDate | `$M.{"txDate"}` |  |  |
| refDocNo | `$M.getProperty("refDocNo")` |  |  |
| remark | `$M.getProperty("remark")` |  |  |
| period | `($F.getModel("FiscalyearsFacade", ""+(((Date)$M.getProperty("postdate")).getYear()+1900))!=null)?($F.getModel("FiscalyearsFacade", ""+(((Date)$M.getProperty("postdate")).getYear()+1900)).getProperty("PeriodItem[month="+(((Date)($M.getProperty("postdate"))).getMonth()+1)+"]").getProperty("periodno")):(((Date)($M.getProperty("postdate"))).getMonth()+1)` |  |  |
| postingtype |  | `A` |  |
| totaldr | `$VG.getProperty("GL_REVERSE_MODE").equals("REVERSE")?(GETSUMVALUE($M.getProperty("GLItem"), "cr")):(-1*GETSUMVALUE($M.getProperty("GLItem"), "dr"))` |  |  |
| totalcr | `$VG.getProperty("GL_REVERSE_MODE").equals("REVERSE")?(GETSUMVALUE($M.getProperty("GLItem"), "dr")):(-1*GETSUMVALUE($M.getProperty("GLItem"), "cr"))` |  |  |

- **ตารางลูก `SubledgerItem`** ← แถวต้นทาง = `$M.getProperty("GLItem")` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `QUERYDATA("select distinct c.code as glaccount, f.code, f.name, g.sourcefacade, g.sourceitem, g.sourcefield, g.destfacade , g.destitem, g.destitemkey, g.destfield from generalsubledgergeneralsubledger a left join generalsubledgergeneralsubledgersubledgeritem b on a.id=b.generalsubledgerid left join glaccountglaccount c on b.glaccountid=c.id left join subledgergroupsubledgergroup d on b.subledgergroupid=d.id left join subledgergroupsubledgergroupkeyitem e on d.id=e.subledgergroupid left join subledgerkeysubledgerkey f on e.subledgerkeyid=f.id left join subledgerkeysubledgerkeysubledgeritem g on f.id=g.subledgerkeyid where a.effectivedate= (select max(x.effectivedate) from generalsubledgergeneralsubledger x where x.effectivedate<='"+$M.getProperty("txDate")+"') and g.sourcefacade='"+GETFACADENAMEBYBD($M.getProperty("txType"))+"' and '"+red.util.script.REDScriptCalculate.getValueListByModels($M.getProperty("GLItem"), "glaccountCode")+"\|' like concat('%',c.code,'\|%')", "")` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| refdetailorderno | `$ITEM.getProperty("refdetailorderno")` |  |  |
| keyname | `$RESULT.getProperty("code")` |  |  |
| keyvalue | `($RESULT.getProperty("glaccount").equals($ITEM.{"glaccountCode"}))?eval((($RESULT.getProperty("destfacade").equals("")?"":("$F.{\""+$RESULT.getProperty("destfacade")+"\","))+"$M.getProperty(\""+($RESULT.getProperty("sourceitem").equals("")?"":($RESULT.getProperty("sourceitem")+"[detailOrderNo="+$ITEM.getProperty("refdetailorderno")+"]\").getProperty(\""))+$RESULT.getProperty("sourcefield")+"\")"+($RESULT.getProperty("destfacade").equals("")?"":"}")+($RESULT.getProperty("destitem").equals("")?"":(".getProperty(\""+$RESULT.getProperty("destitem")+"["+$RESULT.getProperty("destitemkey")+"]\")"))+($RESULT.getProperty("destfield").equals("")?"":(".getProperty(\"")+$RESULT.getProperty("destfield")+"\")"))):null` |  |  |

- **ตารางลูก `WitholdingTaxItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `InvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `GLAccountItem`** ← แถวต้นทาง = `$M.getProperty("GLItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| dramount | `$VG.getProperty("GL_REVERSE_MODE").equals("REVERSE")?($ITEM.getProperty("cr")):(-1*$ITEM.getProperty("dr"))` |  |  |
| cramount | `$VG.getProperty("GL_REVERSE_MODE").equals("REVERSE")?($ITEM.getProperty("dr")):(-1*$ITEM.getProperty("cr"))` |  |  |
| glaccountCode | `$ITEM.getProperty("glaccountCode")` |  |  |
| glaccountName | `$ITEM.getProperty("glaccountName")` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- ``: `))+"$M.getProperty(\""+($RESULT.getProperty("sourceitem").equals("")?"":($RESULT.getProperty("sourceitem")+"[detailOrderNo`, `tProperty("destitem").equals("")?"":(".getProperty(\""+$RESULT.getProperty("destitem")+"["+$RESULT.getProperty("destitemkey")+"]\")"`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| journalID | (ชื่อเดียวกัน) |  |  | reference=journaljournal referenceName=journal |
| journalCode | (ชื่อเดียวกัน) |  |  | reference=journaljournal referenceName=journal |
| journalName | (ชื่อเดียวกัน) |  |  | reference=journaljournal referenceName=journal |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**GLAccountItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |

**InvoiceItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
| taxinvoice_txdate | (ชื่อเดียวกัน) |  | Y |  |
| vat_amount | (ชื่อเดียวกัน) |  | Y |  |
| netamount_after_vat | (ชื่อเดียวกัน) |  | Y |  |
| taxinvoice_vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |

**PaymentItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| paymentmethodID | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodCode | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodName | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**WitholdingTaxItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| witholdingtax_vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtaxID | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxCode | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxName | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |

**SubledgerItem** — refMasterField=GLTXID

