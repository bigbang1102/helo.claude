# ภาษาสูตรใน workflow (predefineaction / predefinemapping / businessdocumentextend / lookupdocument)

อ่านจากโค้ดที่ถอดจาก 233 (2026-12-18): `red.util.script.REDScriptParser`, `REDScriptExecutor`, `REDScriptCalculate` (red-kernel-lib-1.0.0.jar), `red.mapping.PredefineXMLUtil`, `red.wf.engine.wfmanager.WFManagerEJB`, `red.wf.core.businessprocess.BusinessProcessXMLDAO`

## เครื่องรันสูตร

- สูตรทุกตัวเป็น **BeanShell (Java แบบ script)** หลังผ่านการแทนข้อความ (regex replace) ตามตารางด้านล่าง — ไม่มี parser ของตัวเอง
- ค่าที่ได้: mapping ใช้ `___return = (<สูตร>)`; `<condition>` ต้องได้ boolean; `<process>` รันเป็นคำสั่ง (side effect เช่นเซ็ตค่าใน `$P`)
- สูตรผิด/exception → mapping คืนค่า `""` (ไม่ error), `getJavaIF` ผิด → `"false"` — ระบบเดิมจึง "เงียบ" เมื่อสูตรพัง

## ตัวแปรที่ใช้ได้

| ตัวแปร | ความหมาย | ตั้งที่ |
|---|---|---|
| `$P` | พารามิเตอร์ของขั้นตอน workflow ปัจจุบัน: `txType`, `txNo`, `txDate`, `pi_ID`, `flow_ID`, `wf_mainparam_*`, ค่าที่ action ก่อนหน้าเซ็ตไว้ | WFManagerEJB.initExecute |
| `$G` | ตัวแปรของ process instance (`wfprocessinstance.xData`) — อยู่ตลอดอายุ BP | 〃 |
| `$R` / `$RS` | ผลลัพธ์ของ action ก่อนหน้า (returnkey ใน `<action-handler-ejb returnkey=…>`) | 〃 |
| `$F` | `WFFunction`: `$F.getModel("XxxFacade", key)`, `$F.getModels(facade, key)`, `$F.exec(facade, method, paramList)`; key เป็นเลขเอกสาร หรือ `"field=value,field2=value2"` | 〃 |
| `$VG` | system parameter กลุ่ม GLOBAL (`Systemparameter` เอกสารรหัส `GLOBAL` → ParamItem keyName/value) เช่น `CALCULATE_COST` | loadGlobalVariable |
| `$VL` | system parameter กลุ่ม LOCAL + ตัวแปรที่ประกาศใน BP (`<variables>`) | loadLocalVariable |
| `$VF` / `$VC` | system parameter กลุ่ม FEATURE / MYCOMPANY | |
| `$CURRENTUSERNAME`, `$CURRENTUSERID`, `$LOGINROLENAME` | ผู้ใช้ที่กดทำรายการ | |
| `$SCRIPT` | ตัวรันสูตรเอง (ส่งต่อให้ฟังก์ชันที่ต้องรันสูตรซ้อน) | |
| `$RETURN_EXEC` | ผลจาก `$F.exec` | |
| ใน mapping: `$M` | หัวเอกสารต้นทาง | PredefineXMLUtil |
| ใน mapping: `$ITEM` / `$ITEMS` | แถวต้นทางปัจจุบัน / ทั้งตาราง | 〃 |
| ใน mapping: `$DESTITEM` / `$MITEM` | แถวปลายทางที่กำลังสร้าง / แถวของหัว | 〃 |
| ใน mapping: `$RESULT` / `$RESULTS` | ผล lookup ของกลุ่ม sub-attribute | 〃 |
| ใน mapping: `$$itemNo` | ลำดับแถว (แทนข้อความก่อนรัน) | 〃 |

ค่า system parameter จริงของ UAT อยู่ที่ `config-data/CR.md` ตาราง `systemparametersystemparameter` + `…paramitem`

## ไวยากรณ์ย่อ (แทนข้อความก่อนรัน)

| เขียนในสูตร | กลายเป็น |
|---|---|
| `$P.{"x"}` | `$P.getProperty("x")` (ใช้ได้กับ `$G $R $RS $M $MITEM $DESTITEM $ITEM $ITEMS $RESULT $RESULTS`) |
| `$P.{"MaterialItem[3].qty"}` | ค่าในตารางลูกแถวที่ 3 (path แบบ field[index].field) |
| `$F.{"XxxFacade", key}` | `$F.getModel("XxxFacade", key)` |
| `$FS.{…}` | `$F.getModels(…)` |
| `$P..{"x", v}` | `$P.setProperty("x", v)` |
| `lbrace;` / `rbrace;` | `{` / `}` (ใช้ใน XML ที่ห้ามมีปีกกา) |
| `IF(c, a, b)` | `(c ? a : b)` — ซ้อนได้ (`REDScriptCalculate.getJavaIF`) |
| `SUM(x)` / `AVG(x)` / `LOOKUP(…)` | ใน mapping: รวม/เฉลี่ยค่าทุกแถว (`replacementSUM/AVG`) |
| `::RED:DATAFROM::` | ตัวแปรเอกสารต้นทางของ action (แทนตอนโหลด predefineaction ตามค่า `dataFrom` ของขั้น BP) |
| `::RED:USEFACADE::` | facade ของเอกสารต้นทาง |

## ฟังก์ชันตัวพิมพ์ใหญ่ (REDScriptExecutor.getStringToBeanShell + PredefineXMLUtil)

| ฟังก์ชัน | เรียกจริง | ใช้ทำอะไร |
|---|---|---|
| `CURRENTDATE()` / `CURRENTTIME()` / `CURRENTTIMES()` | REDScriptCalculate.getcurrentdate/time/timestamp | วันที่/เวลาปัจจุบัน |
| `GETSYSTEMPARAMETER(k)` | REDScriptCalculate.getsystemparameter | อ่าน system parameter |
| `QUERYDATA(sql, type)` | REDScriptCalculate.getQueryData($F, …) | รัน SQL คืน Models (ใช้ราว 2,400 ครั้งในไฟล์ workflow) |
| `DIRECTLOOKUP(facade, expr…)` | getDirectLookup | ค้นข้อมูลผ่าน facade |
| `TO_M_FILTER(…)`, `TO_LOOKUP_FILTER`, `TO_LOOKUP_FIELD_FILTER`, `TO_LOOKUP_ADDON_FIELD_FILTER`, `TO_LOOKUP_DEPENDON_FILTER`, `TO_LOOKUP_IN_FILTER` | toSQLMasterFilter / toSQLLookUp* | สร้าง WHERE สำหรับ lookup/master |
| `GETSUMVALUE(models, field)` / `GETSUMVALUEIN(models, field, condField, condValue)` / `GETAVGVALUE` | getSum / getSumValueIn / getAvg | รวม/เฉลี่ยค่าในตารางลูก |
| `GETCOUNTBYCONDITION(models, key, value)` | getCountByCondition | นับแถวตามเงื่อนไข |
| `GETEMPTYITEM(n)` | getEmptyItem | สร้างแถวว่าง n แถว (ใช้สร้างตารางลูกจากสูตร) |
| `GETMATCHLIST`, `GETMATCHRECONCILE`, `GETDIFFLIST`, `CARTESIAN`, `SUMGROUPBY`, `STRINGTOMODELS`, `GETVALUELISTBYMODELS`, `CONCATENATEBYSEPARATE` | REDScriptCalculate.* | จับคู่/ต่างกัน/คูณไขว้/รวมกลุ่ม/แปลงข้อความ↔ตาราง |
| `SPLITITEM(models, genCode)` | splitItem | แตกแถวตามจำนวน (เช่น สินทรัพย์ทีละชิ้น) |
| `AUTOGENERATECODE(key, …)` / `AUTOINCREMENT(key)` / `AUTOCOUNT` / `AUTONEWCOUNTBY` | getAutoGenerateCode / getAutoIncrement | สร้างรหัส/เลขลำดับ (ดู `03-numbering.md`) |
| `TOREFERENCEKEY(facade, key, keyword)` / `TOREFERENCEKEYS` | toReferenceKey | แปลง code → id อ้างอิง |
| `GETFLOWCOUNT(pi, flow)` / `GETCURRENTFLOWCOUNT()` | getFlowCount | ขั้นนี้ทำไปกี่ครั้งแล้วใน BP |
| `GETAPPROVE()` / `GETAPPROVEINFO(…)` | getApproveModel | ข้อมูลอนุมัติของเอกสาร |
| `CANACCESSROLENAME(x)` / `CANACCESSUSERNAME(x)` | isCanAccess | ตรวจ role/ผู้ใช้ |
| `GETFACADENAMEBYBD(bd)` | getFacadeNameByBD | ชื่อ facade ของเอกสาร |
| `DATEFORMAT`, `DATE_ADD`, `DATE_SUB`, `DATEDIFF`, `TODATE`, `LASTWORKINGDATE`, `NEXTPROCESSDATE`, `GETCALENDAR` | red.kernel.util.MyDate / MyFnc | วันที่ |
| `ROUND(x, n)` | red.kernel.util.MyMath.round | ปัดเศษ |
| `AND(…)`, `OR(…)`, `NOT(…)` | MyMath.conditionAND_/OR_/NOT_ | ตรรกะ |
| `CAL_DEPRECIATION(…)`, `FIND_ENDDATE_DEPRECIATION`, `FIND_ASSETFROMINBOUND` | calculateDepreciation / findEndDateCal / findAsset_from_inbound | ค่าเสื่อมราคา (ดู `backend/FI-AC.md`) |
| `TOPRICELISTDETAIL(…)`, `TOPRICINGMETHOD(…)` | red.util.script.REDScriptCalculatePlugin | ราคาขาย (ดู `backend/CORE-pricing-promotion.md`) |
| `CALLLOWLEVELCODE(…)` | red.plugin.pp.stock.Stock.xcallLowLevelCode | BOM low-level code |
| `_FNC_LOAD_BD_FIELDLIST/STATELIST/BDLIST_BY_DOCTYPE` | REDScriptCalculate.getBusinessDocument* | อ่าน metadata เอกสาร |
| `F02_01_GETIDEAPRICEANDUNIT` … `F18_01_FINDPRODUCTSTANDARDCOST` (ชุด Fnn_nn) | red.plugin.core.CoreFunction.Fnn_… | ราคา, tolerance, info record, source list, งบประมาณ, งวดบัญชี, แปลงหน่วย, batch, ต้นทุน (ดู `backend/*.md`) |
| `MW_004_FINDFINISHPLAN` | red.plugin.mw.MwDAO.findFinishPlanTimestamp | แผนงาน |

นอกจากนี้สูตรเรียกเมธอด Java ตรงได้เลย เช่น `red.plugin.core.CoreFunction.getWFBPFlowValue(…)`, `red.kernel.dao.SQLTools.SQLString(x)` (ใส่ quote ให้ SQL), `red.mapping.Model2ModelUtil.setpredefineModel("<mapping>", facade, key, source, $F, $P)` (สร้างเอกสารตาม mapping), `red.mapping.Model2ModelUtil.convert(from, to, model, $F)` (documentmapping)

## ฟังก์ชัน Java ที่สูตรเรียกตรงบ่อยที่สุด (นับจากไฟล์ workflow บน 233)

| ฟังก์ชัน | predefineaction | predefinemapping | businessdocumentextend | lookupdocument |
|---|---|---|---|---|
| `red.kernel.dao.SQLTools.SQLString(` | 3,150 | 2,385 | – | 682 |
| `QUERYDATA(` + `REDScriptCalculate.getQueryData(` | 463 + 417 | 1,076 + 76 | 8 | 371 + 40 |
| `$F.getModels(` / `$F.getModel(` | 311 / 164 | – | – | – |
| `REDScriptCalculate.toSQLMasterFilter(` | 212 | 384 | – | – |
| `CoreFunction.getWFBPFlowValue(` | 168 | – | – | – |
| `CoreFunction.checkNotCreateChild(` | 103 | – | – | – |
| `CoreFunction.getMovementTypeTo(` / `getDocumentCategoryTo(` | 8 / – | 237 / 201 | 1,360 / 1,080 | – |
| `GETSUMVALUE(` | – | 552 | – | – |
| `CoreFunction.CALCULATE_ADJUST_VAT(` | – | 108 | – | – |
| `fi.ConditionList.checkCreateGLTX_new(` | 21 | – | – | – |

## ข้อเสนอสำหรับระบบใหม่

- ไม่ต้องเลียนแบบ BeanShell — แปลงสูตรแต่ละไฟล์เป็นโค้ด/กฎในภาษาของระบบใหม่ โดยใช้การ์ด `mappings/*.md` (สูตรเติมค่าทุกฟิลด์) และ `processes/*.md` (เงื่อนไข/ลำดับ action) เป็นสเปก
- `QUERYDATA` ที่ฝัง SQL ไว้ในสูตรควรย้ายเป็น query/service ที่ตั้งชื่อชัด และใช้ parameter binding (ระบบเดิมต่อ string ด้วย `SQLString` → เสี่ยง SQL injection)
- ระบบเดิมกลืน error ของสูตร (คืน `""`) — ระบบใหม่ควร fail ให้เห็น
