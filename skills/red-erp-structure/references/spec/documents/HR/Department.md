# Department — CR- แผนก/ฝ่าย (Department) / แผนก/หน่วยงาน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | DepartmentFacade |
| โมดูล | HR |
| ตารางหลัก | `departmentdepartment` (UAT ~11 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `departmentdepartment` (UAT ~11 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(64) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสแผนก / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อแผนก / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| departmenttype | String | varchar(64) | NO |  |  | กลุ่มค่าใช้จ่าย / departmenttype | labelTextL | Y | opt: departmenttype |
| manpower | Integer | decimal(10,0) | NO | 0 |  | จำนวนคนในหน่วยงาน / manpower | textNumber |  |  |
| approve_role | String | varchar(64) | NO |  |  | สิทธ์การอนุมัติ / approve_role | text |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| subsidiaryofID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| subsidiaryofCode | String | varchar(64) | NO |  |  | รหัสภายใต้แผนก / subsidiaryofCode | labelTextL |  |  |
| subsidiaryofName | String | varchar(64) | NO |  |  | ชื่อภายใต้แผนก / subsidiaryofName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `TXTYPE` varchar(50), `PROFITCENTERID` decimal(10,0), `COSTCENTERID` decimal(10,0), `REMOVESTATUS` varchar(64), `PROFITCENTERNAME` varchar(64), `COSTCENTERNAME` varchar(64), `PROFITCENTERCODE` varchar(64), `COSTCENTERCODE` varchar(64), `COMMANDERID` decimal(10,0), `COMMANDERNAME` varchar(64), `COMMANDERCODE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE departmentdepartment_UIL(CODE
)

### ManpowerItem — `departmentdepartmentmanpoweritem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| manpower | Integer | decimal(10,0) | NO | 0 |  | จำนวนคนในหน่วยงาน / manpower | textNumber |  |  |
| current_manpower | Integer | decimal(10,0) | NO | 0 |  | อัตรากำลังพลปัจจุบัน / current_manpower | eba_labelNumberR |  |  |
| positionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| positionCode | String | varchar(64) | NO |  |  | ตำแหน่งงาน / position | labelText |  |  |
| positionName | String | varchar(64) | NO |  |  |  |  |  |  |
| subsidairyofID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| subsidairyofCode | String | varchar(64) | NO |  |  | ตำแหน่งผู้บังคับบัญชา / subsidairyof | labelText |  |  |
| subsidairyofName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DEPARTMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DEPARTMENT_UIL(DEPARTMENTID
,DETAILORDERNO
) · UNIQUE PRIMARY(DEPARTMENTID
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
business-documents type=Department
  standard
    states
    task-list
  business-document name=Department type=Department version=1
    states
    validation enable=true end-date=unbound start-date=19/11/2013 suspend=false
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
      init-attribute-member data-type=red.inf.department.department.DepartmentModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_DEPARTMENT
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_DEPARTMENT`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/department/form/department/department/departmentdepartment_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, BCODE, BNAME, CCODE, CNAME, DCODE, DNAME

```sql
SELECT A.ID ,A.CODE,A.NAME,B.CODE AS BCODE,B.NAME AS BNAME,C.CODE AS CCODE,C.NAME AS CNAME,D.CODE AS DCODE,D.NAME AS DNAME FROM  departmentdepartment A , centercenter C, departmentdepartment B, centercenter D WHERE  A.PROFITCENTERID = D.ID AND  A.COSTCENTERID = C.ID AND  A.SUBSIDIARYOFID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/department/form/department/department/departmentdepartment_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, BCODE, BNAME, CCODE, CNAME, DCODE, DNAME
- query: เหมือน `WEB-INF/jsp/department/form/department/department/departmentdepartment_L.jrxml`

### `WEB-INF/jsp/department/report/department/department/departmentdepartment_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, BCODE, BNAME, CCODE, CNAME, DCODE, DNAME
- query: เหมือน `WEB-INF/jsp/department/form/department/department/departmentdepartment_L.jrxml`

### `WEB-INF/jsp/department/report/department/department/departmentdepartment_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, BCODE, BNAME, CCODE, CNAME, DCODE, DNAME
- query: เหมือน `WEB-INF/jsp/department/form/department/department/departmentdepartment_L.jrxml`

