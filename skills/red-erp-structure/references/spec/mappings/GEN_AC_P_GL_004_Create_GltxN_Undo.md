# mapping GEN_AC_P_GL_004_Create_GltxN_Undo

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AC_P_GL_004_Create_GltxN_Undo.xml`

- จาก `-` → `Gltx`
- description: AC_Create_GltxN_Undo

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Gltx`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"Gltx_N"` |  |  |
| txDate | `$M.{"txDate"}` |  |  |
| refDocNo | `$M.getProperty("refDocNo")` |  |  |
| remark | `$M.getProperty("remark")` |  |  |
| inrefdoctype |  | `Gltx_Reverse` |  |
| inrefdocno | `$F.{"GltxFacade", "flowrefdocno="+$M.getProperty("txNo")}.getProperty("txNo")` |  |  |
| flowrefdoctype | `$M.{"txType"}` |  |  |
| flowrefdocno | `$M.{"txNo"}` |  |  |
| flowrefdocdate | `$M.{"txDate"}` |  |  |
| postingdate | `$M.{"txDate"}` |  |  |
| fiscalyear | `((Date)$F.{"FiscalyearsFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"postDate"})}.getProperty("effectivedate")).getYear()+1900` |  |  |
| period | `($F.getModel("FiscalyearsFacade", ""+(((Date)$M.getProperty("postdate")).getYear()+1900))!=null)?($F.getModel("FiscalyearsFacade", ""+(((Date)$M.getProperty("postdate")).getYear()+1900)).getProperty("PeriodItem[month="+(((Date)($M.getProperty("postdate"))).getMonth()+1)+"]").getProperty("periodno")):(((Date)($M.getProperty("postdate"))).getMonth()+1)` |  |  |
| depstatus |  | `02` |  |
| postingtype |  | `A` |  |
| totaldr | `-1*GETSUMVALUE($M.getProperty("GLItem"), "dr")` |  |  |
| totalcr | `-1*GETSUMVALUE($M.getProperty("GLItem"), "cr")` |  |  |

- **ตารางลูก `SubledgerItem`** ← แถวต้นทาง = `$M.getProperty("GLItem")` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `QUERYDATA("select distinct c.code as glaccount, f.code, f.name, g.sourcefacade, g.sourceitem, g.sourcefield, g.destfacade , g.destitem, g.destitemkey, g.destfield from generalsubledgergeneralsubledger a left join generalsubledgergeneralsubledgersubledgeritem b on a.id=b.generalsubledgerid left join glaccountglaccount c on b.glaccountid=c.id left join subledgergroupsubledgergroup d on b.subledgergroupid=d.id left join subledgergroupsubledgergroupkeyitem e on d.id=e.subledgergroupid left join subledgerkeysubledgerkey f on e.subledgerkeyid=f.id left join subledgerkeysubledgerkeysubledgeritem g on f.id=g.subledgerkeyid where a.effectivedate= (select max(x.effectivedate) from generalsubledgergeneralsubledger x where x.effectivedate<='"+$M.getProperty("txDate")+"') and g.sourcefacade='"+GETFACADENAMEBYBD($M.getProperty("txType"))+"' and '"+red.util.script.REDScriptCalculate.getValueListByModels($M.getProperty("GLItem"), "glaccountCode")+"\|' like concat('%',c.code,'\|%')", "")`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| refdetailorderno | `$ITEM.getProperty("refdetailorderno")` |  |  |
| keyname | `$RESULT.getProperty("code")` |  |  |
| keyvalue | `($RESULT.getProperty("glaccount").equals($ITEM.{"glaccountCode"}))?eval((($RESULT.getProperty("destfacade").equals("")?"":("$F.{\""+$RESULT.getProperty("destfacade")+"\","))+"$M.getProperty(\""+($RESULT.getProperty("sourceitem").equals("")?"":($RESULT.getProperty("sourceitem")+"[detailOrderNo="+$ITEM.getProperty("refdetailorderno")+"]\").getProperty(\""))+$RESULT.getProperty("sourcefield")+"\")"+($RESULT.getProperty("destfacade").equals("")?"":"}")+($RESULT.getProperty("destitem").equals("")?"":(".getProperty(\""+$RESULT.getProperty("destitem")+"["+$RESULT.getProperty("destitemkey")+"]\")"))+($RESULT.getProperty("destfield").equals("")?"":(".getProperty(\"")+$RESULT.getProperty("destfield")+"\")"))):null` |  |  |

- **ตารางลูก `GLAccountItem`** ← แถวต้นทาง = `$M.getProperty("GLItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| dramount | `$ITEM.getProperty("dr")*(-1)` |  |  |
| cramount | `$ITEM.getProperty("cr")*(-1)` |  |  |
| glaccountCode | `$ITEM.{"glaccountCode"}` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `GltxFacade`: `flowrefdocno`, `txNo`
- `FiscalyearsFacade`: `effectivedate`, `effectivedate`
- ``: `))+"$M.getProperty(\""+($RESULT.getProperty("sourceitem").equals("")?"":($RESULT.getProperty("sourceitem")+"[detailOrderNo`, `tProperty("destitem").equals("")?"":(".getProperty(\""+$RESULT.getProperty("destitem")+"["+$RESULT.getProperty("destitemkey")+"]\")"`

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

