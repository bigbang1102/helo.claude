# Reservestock — MM- ใบจองรับ/เบิกสินค้า(Reservestock) / ใบรับจองสินค้า (RESERVESTOCK)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | ReservestockFacade |
| โมดูล | MM |
| ตารางหลัก | `reservestockreservestock` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | RGI,RGR,Reservestock |
| ใช้ใน BP | GEN_MM_007_ReserveGR, GEN_MM_008_ReserveGI |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `reservestockreservestock` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการ / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | สถานที่จัดเก็บ / storagelocation | text | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE reservestockreservestock_UIL(TXNO
)

### MaterialItem — `reservestockreservestockmaterialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดจอง / quantity | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุง stock เพิ่ม / handling_quantity | eba_labelNumber2pR |  |  |
| handling_unitID | Integer | decimal(10,0) | NO | 0 |  | หน่วยนับ stock / handling_unit | eba_labelNumberR |  |  |
| handling_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ stock / handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  | หน่วยนับ stock / handling_unit | labelText |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| base_cost_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณตามหน่วยต้นทุน / base_cost_quantity | eba_labelNumber2pR |  |  |
| base_cost_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามหน่วยต้นทุน / base_cost_price | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับที่จอง / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  | Y |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| storagelocationCode | String | varchar(64) | NO |  |  | สถานที่จัดเก็บ / storagelocation | text | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  | Y |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(64) | NO |  |  | ประเภทการเคลื่อนไหว / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| stockstatusCode | String | varchar(64) | NO |  |  | สภาพสินค้า / stockstatus | labelText | Y |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  | Y |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| weight_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weight_unitCode | String | varchar(64) | NO |  |  | หน่วยน้ำหนัก / weight_unit | labelText |  |  |
| weight_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| base_cost_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| base_cost_unitCode | String | varchar(64) | NO |  |  | หน่วยนับต้นทุน / base_cost_unit | labelText |  |  |
| base_cost_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RESERVESTOCKID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RESERVESTOCKID
,DETAILORDERNO
) · UNIQUE RESERVESTOCK_UIL(RESERVESTOCKID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*RecalMaster*/function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Reservestock
  standard
    states
    task-list
  business-document name=Reservestock type=Reservestock version=1
    states
    validation enable=true end-date=unbound start-date=14/11/2013 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
        tasks
      action name=newfrom
        tasks
      action name=update
        tasks
      action name=confirm
        tasks
      action name=changestate
        tasks
      action name=approve
        tasks
      action name=approvetime
        tasks
      action name=lock
        tasks
      action name=unlock
        tasks
      action name=createByModelList
        tasks
    constraints
      constraint name=postProductAvaliable-positive-only value=true
  business-document name=RGR type=RGR version=1
    validation enable=true end-date=unbound start-date=14/11/2013 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
        tasks
      action name=newfrom
        tasks
      action name=update
        tasks
      action name=confirm
        tasks
      action name=changestate
        tasks
      action name=approve
        tasks
      action name=approvetime
        tasks
      action name=lock
        tasks
      action name=unlock
        tasks
      action name=createByModelList
        tasks
    constraints
      constraint name=postProductAvaliable-positive-only value=true
    init-attribute
      init-attribute-member data-type=red.inf.reservestock.reservestock.ReservestockModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode")
        attribute data-to=branchName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchName")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_RESERVESTOCK
    init-value
      init-attribute-member
        attributes class-name=red.inf.reservestock.reservestock.ReservestockMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
    states
    hidden
      attribute-member data-type=red.inf.reservestock.reservestock.ReservestockModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.reservestock.reservestock.ReservestockMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=weight
          attribute hiddentype=hide name=base_cost_quantity
          attribute hiddentype=hide name=base_cost_price
          attribute hiddentype=hide name=weight_unitID
          attribute hiddentype=hide name=weight_unitCode
          attribute hiddentype=hide name=weight_unitName
          attribute hiddentype=hide name=base_cost_unitID
          attribute hiddentype=hide name=base_cost_unitCode
          attribute hiddentype=hide name=base_cost_unitName
  business-document name=RGI type=RGI version=1
    validation enable=true end-date=unbound start-date=14/11/2013 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
        tasks
      action name=newfrom
        tasks
      action name=update
        tasks
      action name=confirm
        tasks
      action name=changestate
        tasks
      action name=approve
        tasks
      action name=approvetime
        tasks
      action name=lock
        tasks
      action name=unlock
        tasks
      action name=createByModelList
        tasks
    constraints
      constraint name=postProductAvaliable-positive-only value=true
    init-attribute
      init-attribute-member data-type=red.inf.reservestock.reservestock.ReservestockModel
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_RESERVESTOCK
    init-value
      init-attribute-member
        attributes class-name=red.inf.reservestock.reservestock.ReservestockMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
    states
    hidden
      attribute-member data-type=red.inf.reservestock.reservestock.ReservestockModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.reservestock.reservestock.ReservestockMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=weight
          attribute hiddentype=hide name=base_cost_quantity
          attribute hiddentype=hide name=base_cost_price
          attribute hiddentype=hide name=weight_unitID
          attribute hiddentype=hide name=weight_unitCode
          attribute hiddentype=hide name=weight_unitName
          attribute hiddentype=hide name=base_cost_unitID
          attribute hiddentype=hide name=base_cost_unitCode
          attribute hiddentype=hide name=base_cost_unitName
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_MM_INITIAL_RESERVESTOCK`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/reservestock/form/reservestock/reservestock/reservestockreservestock_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK FROM  reservestockreservestock A , employeeemployee C, businesspartnerbusinesspartner B, currencycurrency D WHERE  A.CURRENCYID = D.ID AND  A.REQUISITIONERID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/reservestock/form/reservestock/reservestock/reservestockreservestock_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/reservestock/form/reservestock/reservestock/reservestockreservestock_L.jrxml`

### `WEB-INF/jsp/reservestock/form/reservestock/reservestock/reservestockreservestockchangestateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.reservestockID  FROM  reservestockreservestockchangestateitem A , employeeemployee B WHERE  A.ACTION_BYID = B.ID AND RESERVESTOCKID=$P{masterid}
```

### `WEB-INF/jsp/reservestock/form/reservestock/reservestock/reservestockreservestockchangestateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/reservestock/form/reservestock/reservestock/reservestockreservestockchangestateitem_L.jrxml`

### `WEB-INF/jsp/reservestock/form/reservestock/reservestock/reservestockreservestockexpenseitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.reservestockID  FROM  reservestockreservestockexpenseitem A , businesspartnerbusinesspartner B, materialmaterial C, currencycurrency E, unitofmeasureunitofmeasure D WHERE  A.ORDER_UNITID = D.ID AND  A.SERVICEID = C.ID AND  A.DEALERID = B.ID AND  A.CURRENCYID = E.ID AND RESERVESTOCKID=$P{masterid}
```

### `WEB-INF/jsp/reservestock/form/reservestock/reservestock/reservestockreservestockexpenseitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/reservestock/form/reservestock/reservestock/reservestockreservestockexpenseitem_L.jrxml`

### `WEB-INF/jsp/reservestock/form/reservestock/reservestock/reservestockreservestockmaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.reservestockID  FROM  reservestockreservestockmaterialitem A , warehousewarehouse I, batchprofilebatchprofile L, materialmaterial B, currencycurrency N, valuationclassvaluationclass J, unitofmeasureunitofmeasure D, valuationareavaluationarea K, reservetypereservetype C, materialtypematerialtype H, stocktypestocktype G, serialprofileserialprofile M, unitofmeasureunitofmeasure F, unitofmeasureunitofmeasure E WHERE  A.ORDER_UNITID = D.ID AND  A.VALUATIONAREAID = K.ID AND  A.MATERIALTYPEID = H.ID AND  A.RESERVETYPEID = C.ID AND  A.MATERIALID = B.ID AND  A.BATCHPROFILEID = L.ID AND  A.STOCKTYPEID = G.ID AND  A.WAREHOUSEID = I.ID AND  A.SERIALPROFILEID = M.ID AND  A.HANDLING_UNITID = F.ID AND  A.VALUATIONCLASSID = J.ID AND  A.CURRENCYID = N.ID AND  A.WEIGHT_UNITID = E.ID AND RESERVESTOCKID=$P{masterid}
```

### `WEB-INF/jsp/reservestock/form/reservestock/reservestock/reservestockreservestockmaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/reservestock/form/reservestock/reservestock/reservestockreservestockmaterialitem_L.jrxml`

### `WEB-INF/jsp/reservestock/form/reservestock/reservestock/reservestockreservestockprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.reservestockID  FROM  reservestockreservestockprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND RESERVESTOCKID=$P{masterid}
```

### `WEB-INF/jsp/reservestock/form/reservestock/reservestock/reservestockreservestockprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/reservestock/form/reservestock/reservestock/reservestockreservestockprintitem_L.jrxml`

### `WEB-INF/jsp/reservestock/report/reservestock/reservestock/reservestockreservestock_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/reservestock/form/reservestock/reservestock/reservestockreservestock_L.jrxml`

### `WEB-INF/jsp/reservestock/report/reservestock/reservestock/reservestockreservestock_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/reservestock/form/reservestock/reservestock/reservestockreservestock_L.jrxml`

### `WEB-INF/jsp/reservestock/report/reservestock/reservestock/reservestockreservestockchangestateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RESERVESTOCKID  FROM  reservestockreservestockchangestateitem A , employeeemployee B WHERE  A.ACTION_BYID = B.ID AND RESERVESTOCKID=$P{masterid}
```

### `WEB-INF/jsp/reservestock/report/reservestock/reservestock/reservestockreservestockchangestateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/reservestock/report/reservestock/reservestock/reservestockreservestockchangestateitem_L.jrxml`

### `WEB-INF/jsp/reservestock/report/reservestock/reservestock/reservestockreservestockexpenseitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RESERVESTOCKID  FROM  reservestockreservestockexpenseitem A , businesspartnerbusinesspartner B, materialmaterial C, currencycurrency E, unitofmeasureunitofmeasure D WHERE  A.ORDER_UNITID = D.ID AND  A.SERVICEID = C.ID AND  A.DEALERID = B.ID AND  A.CURRENCYID = E.ID AND RESERVESTOCKID=$P{masterid}
```

### `WEB-INF/jsp/reservestock/report/reservestock/reservestock/reservestockreservestockexpenseitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/reservestock/report/reservestock/reservestock/reservestockreservestockexpenseitem_L.jrxml`

### `WEB-INF/jsp/reservestock/report/reservestock/reservestock/reservestockreservestockprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RESERVESTOCKID  FROM  reservestockreservestockprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND RESERVESTOCKID=$P{masterid}
```

### `WEB-INF/jsp/reservestock/report/reservestock/reservestock/reservestockreservestockprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/reservestock/report/reservestock/reservestock/reservestockreservestockprintitem_L.jrxml`

