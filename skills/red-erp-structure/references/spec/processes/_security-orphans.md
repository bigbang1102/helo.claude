# สิทธิ์/สายอนุมัติของ BP ที่ไม่มีการ์ด (BP เก่าหรือถูกลบจาก businessprocess แล้ว)

ไฟล์ security ที่ยังค้างอยู่ใน conf/red โดยไม่มี BP ชื่อเดียวกันใน workflow/businessprocess บน 233 — เก็บไว้อ้างอิงชื่อ role/flow เท่านั้น ระบบใหม่ไม่ต้องสร้างตาม

## advance

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `Advance.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## applicationprocess

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `ApplicationProcess.xml`
- accept: roles `admin` → flow 1,2,4

## attendancesummary

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `AttendanceSummary.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## co_od

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CO_OD.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## corporate_payment

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `Corporate_Payment.xml`
- accept: roles `AC-AC_Account_Staff` → flow 5
- accept: roles `AC-FI_Finance_Staff` → flow 1,2
- accept: roles `admin` → flow 1,2,5
- accept: roles `IT_IT_Demo` → flow 1,2,5

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `Corporate_Payment.xml`
- accept: roles `AC-FI_Finance_Staff` → flow 1,2
- accept: roles `admin` → flow 1,2
- accept: roles `IT_IT_Demo` → flow 1,2

## corporate_receive

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `Corporate_Receive.xml`
- accept: roles `AC-AC_Account_Staff` → flow 4
- accept: roles `AC-FI_Finance_Staff` → flow 1
- accept: roles `admin` → flow 1,4
- accept: roles `IT_IT_Demo` → flow 1,4

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `Corporate_Receive.xml`
- accept: roles `AC-FI_Finance_Staff` → flow 1
- accept: roles `admin` → flow 1
- accept: roles `IT_IT_Demo` → flow 1

## crm_loan

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CRM_Loan.xml`
- accept: roles `REDField` → flow 3|role|CUS_FORM.role_owner,6|role|CUS_FORM.role_owner,15|role|CUS_FORM.role_owner,8|role|CUS_SUBMIT.role_destination,9|user|CUS_SUBMIT.owner_username,22|role|Jobsend.owner_username,24|role|CUS_FORM.role_owner
- accept: roles `AC-FI_Finance_Supervisor` → flow 4,5,10
- accept: roles `BD_BD_Staff` → flow 4,5
- accept: roles `CL_Collector` → flow 4,5
- accept: roles `CS_Customer_Service` → flow 1,4,5
- accept: roles `LA_Loan_Analyst` → flow 4,5
- accept: roles `LE_Legal` → flow 4,5
- accept: roles `LO_Loan_Staff` → flow 4,5
- accept: roles `LS_Loan_Service` → flow 4,5
- accept: roles `OP_OP_Staff` → flow 4,5

## crm_loan2

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CRM_LOAN2.xml`
- accept: roles `REDField` → flow 4|role|CS.role_owner,6|role|CS.role_owner,9|role|CS.role_owner,11|role|JR.role_destination,12|role|JR.role_owner,15|role|JR.role_owner,24|role|CI.role_owner,19|role|CD.role_destination,20|role|CD.role_owner,13|role|JO.role_owner,14|role|JO.role_sender
- accept: roles `admin` → flow 1,25
- accept: roles `BD_BD_Staff` → flow 1,7
- accept: roles `CRM_CRM_Staff` → flow 8
- accept: roles `CRM_crmuser` → flow 2,5
- accept: roles `CS_Customer_Service` → flow 1
- accept: roles `CS_Senior_CS` → flow 1,7
- accept: roles `FI_Finance_Officer` → flow 25

## crm_loan3

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CRM_LOAN3.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## employeeregistration

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `EmployeeRegistration.xml`
- accept: roles `admin` → flow 1,2,5,6,7,4

## employeeresign

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `EmployeeResign.xml`
- accept: roles `admin` → flow 1,2

## employment

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `Employment.xml`
- accept: roles `admin` → flow 1,2,4,5,6,7

## evaluationprocess

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `EvaluationProcess.xml`
- accept: roles `admin` → flow 1,4,5,6,7,9,10,11

## fi_other_payment

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `FI_Other_Payment.xml`
- accept: roles `AC-AC_Account_Admin` → flow 5
- accept: roles `AC-AC_Account_Staff` → flow 5
- accept: roles `AC-FI_Finance_Admin` → flow 1,2
- accept: roles `AC-FI_Finance_Staff` → flow 1,2
- accept: roles `admin` → flow 5,1,2

## fi_other_receive

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `FI_Other_Receive.xml`
- accept: roles `AC-AC_Account_Admin` → flow 5
- accept: roles `AC-AC_Account_Staff` → flow 5
- accept: roles `AC-FI_Finance_Admin` → flow 1,2
- accept: roles `AC-FI_Finance_Staff` → flow 1,2
- accept: roles `admin` → flow 1,5,2

## fi_purchase

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `FI_Purchase.xml`
- accept: roles `AC-AC_Account_Admin` → flow 16,25,10,30,31,23
- accept: roles `AC-AC_Account_Staff` → flow 16,25,10,30,31,23
- accept: roles `AC-FI_Finance_Admin` → flow 1,18,26,12,20,28,15
- accept: roles `AC-FI_Finance_Staff` → flow 1,18,26,12,20,28,15
- accept: roles `admin` → flow 1,16,25,10,5,17,9,18,26,12,20,6,28,8,15,21,23,31,30
- accept: roles `AUTOACTION_autoactionrole` → flow 5,17,9,6,8,21

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `FI_Purchase.xml`
- accept: roles `AC-FI_Finance_Staff` → flow 1,18,26,20,28
- accept: roles `admin` → flow 1,18,26,20,28
- accept: roles `IT_IT_Demo` → flow 1,18,26,20,28

## fi_purchase2

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `FI_Purchase2.xml`
- accept: roles `AC-AC_Account_Staff` → flow 16,25,23,31
- accept: roles `AC-FI_Finance_Staff` → flow 1,18,26,20,28
- accept: roles `AC-FI_Finance_Supervisor` → flow 1,18,26,20,28
- accept: roles `AC_Accounting_Manager` → flow 16,25,23,31
- accept: roles `IT_IT_Demo` → flow 1,5,16,17,25,18,26,20,6,28,8,23,31
- accept: roles `BS_by_system` → flow 5,17,6,8

## fi_purchase_test

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `FI_Purchase_Test.xml`
- accept: roles `BS_by_system` → flow 5,17,6,8

## fi_sales

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `FI_Sales.xml`
- accept: roles `AC-AC_Account_Admin` → flow 16,25,22,29
- accept: roles `AC-AC_Account_Staff` → flow 25,22,16,29
- accept: roles `AC-FI_Finance_Admin` → flow 18,26,1
- accept: roles `AC-FI_Finance_Staff` → flow 1,18,26
- accept: roles `admin` → flow 1,25,18,26,22,16,29
- accept: roles `AUTOACTION_autoactionrole` → flow 5,17

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `FI_Sales.xml`
- accept: roles `AC-FI_Finance_Staff` → flow 1,18,26
- accept: roles `admin` → flow 1,18,26
- accept: roles `IT_IT_Demo` → flow 1,18,26

## fi_sales2

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `FI_Sales2.xml`
- accept: roles `AC-AC_Account_Staff` → flow 25,22
- accept: roles `AC-FI_Finance_Staff` → flow 1,18,26
- accept: roles `AC_Accounting_Manager` → flow 22,29,16,25
- accept: roles `IT_IT_Demo` → flow 1,5,16,17,25,18,26,22,29
- accept: roles `BS_by_system` → flow 5,17

## formcustomerda

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `FormcustomerDA.xml`
- accept: roles `CRM_CRM_Staff` → flow 1,2,3,4,5,6,7,8

## gen-as -001

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN-AS -001.xml`
- accept: roles `BS_by_system` → flow 2

## gen-as-002

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN-AS-002.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_ac_001_gltx_manual

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AC_001_Gltx_Manual.xml`
- accept: roles `AC-AC_Account_Staff` → flow 1,2

## gen_ac_008_gltxcostcenter

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AC_008_Gltxcostcenter.xml`
- accept: roles `BS_by_system` → flow 2

## gen_as_002_new

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_002_new.xml`
- accept: roles `BS_by_system` → flow 3

## gen_as_003_new

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_003_new.xml`
- accept: roles `BS_by_system` → flow 4

## gen_as_004_new

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_004_new.xml`
- accept: roles `BS_by_system` → flow 3

## gen_as_005_new

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_005_new.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_as_006_new

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_006_new.xml`
- accept: roles `BS_by_system` → flow 3

## gen_as_007_new

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_007_new.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_as_008_new

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_008_new.xml`
- accept: roles `BS_by_system` → flow 3

## gen_as_009_new

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_009_new.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_as_010_new

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_010_new.xml`
- accept: roles `BS_by_system` → flow 3

## gen_co_004_glinternalorder

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_CO_004_GLInternalOrder.xml`
- accept: roles `BS_by_system` → flow 2

## gen_co_006_glprofitcenter

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_CO_006_GLProfitCenter.xml`
- accept: roles `BS_by_system` → flow 2

## gen_fi_001_sinv500

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_001_Sinv500.xml`
- accept: roles `AC-AC_Account_Supervisor` → flow 9,5,6,1,2,3
- accept: roles `AC-FI_Finance_Supervisor` → flow 7,5,3,2,1
- accept: roles `admin` → flow 1,2,3,5,6,7,9

## gen_fi_001n_sinv500n

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_001N_Sinv500N.xml`
- accept: roles `AC-AC_Account_Supervisor` → flow 1,2,3,5,6,9
- accept: roles `AC-FI_Finance_Supervisor` → flow 1,2,3,5,7
- accept: roles `admin` → flow 9,7,5,6,3,2

## gen_fi_002

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_002.xml`
- accept: roles `BS_by_system` → flow 2

## gen_fi_002_sinv501

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_002_Sinv501.xml`
- accept: roles `AC-AC_Account_Supervisor` → flow 1,2,3,5,6,9
- accept: roles `AC-FI_Finance_Supervisor` → flow 1,2,3,5,7
- accept: roles `admin` → flow 1,2,3,5,6,9,7

## gen_fi_002n_sinv501n

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_002N_Sinv501N.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_fi_003

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_003.xml`
- accept: roles `Super_SUPER_FLOW` → flow 1,2,4

## gen_fi_003_sinv502

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_003_Sinv502.xml`
- accept: roles `AC-AC_Account_Supervisor` → flow 1,2,3,5,6,9
- accept: roles `AC-FI_Finance_Supervisor` → flow 1,2,3,5,7
- accept: roles `admin` → flow 1,2,3,5,6,7,9

## gen_fi_003n_sinv502n

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_003N_Sinv502N.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_fi_004_sinv503

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_004_Sinv503.xml`
- accept: roles `AC-AC_Account_Supervisor` → flow 1,2,3,5,6,9
- accept: roles `AC-FI_Finance_Staff` → flow 3,5,7
- accept: roles `AC-FI_Finance_Supervisor` → flow 1,2
- accept: roles `admin` → flow 1,2,3,5,6,7,9

## gen_fi_005_sinv504

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_005_Sinv504.xml`
- accept: roles `AC-AC_Account_Supervisor` → flow 1,2,3,5,6,9
- accept: roles `AC-FI_Finance_Supervisor` → flow 7,5,3,2,1
- accept: roles `admin` → flow 1,2,3,5,6,7,9

## gen_fi_005n_sinv504n

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_005N_Sinv504N.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_fi_006

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_006.xml`
- accept: roles `Super_SUPER_FLOW` → flow 1,2,4

## gen_fi_006_pv508

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_006_Pv508.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_fi_006n_pv508n

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_006N_Pv508N.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_fi_007

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_007.xml`
- accept: roles `Super_SUPER_FLOW` → flow 1,2,4

## gen_fi_007_sinv505

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_007_Sinv505.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_fi_008_pv500

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_008_Pv500.xml`
- accept: roles `AC-AC_Account_Staff` → flow 1,2
- accept: roles `AC-AC_Account_Supervisor` → flow 1,2,6
- accept: roles `AC-FI_Finance_Staff` → flow 1,2
- accept: roles `AC-FI_Finance_Supervisor` → flow 1,2,3
- accept: roles `admin` → flow 1,2,3,6

## gen_fi_008n_pv500n

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_008N_Pv500N.xml`
- accept: roles `AC-AC_Account_Staff` → flow 2,1
- accept: roles `AC-AC_Account_Supervisor` → flow 1,2,6
- accept: roles `AC-FI_Finance_Staff` → flow 2,1
- accept: roles `AC-FI_Finance_Supervisor` → flow 1,2,3
- accept: roles `admin` → flow 1,2,3,6

## gen_fi_009_pv501

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_009_Pv501.xml`
- accept: roles `AC-AC_Account_Supervisor` → flow 1,2,6
- accept: roles `AC-FI_Finance_Supervisor` → flow 3,2,1
- accept: roles `admin` → flow 1,2,3,6

## gen_fi_009n_sinv501n

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_009N_Sinv501N.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_fi_010_pv502

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_010_Pv502.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_fi_010n_pv502n

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_010N_Pv502N.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_fi_012_pv504

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_012_Pv504.xml`
- accept: roles `AC-AC_Account_Supervisor` → flow 1,2,6
- accept: roles `AC-FI_Finance_Supervisor` → flow 1,2,3,6
- accept: roles `IT-DM_admin` → flow 6,3,2,1

## gen_fi_013_pv506

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_013_Pv506.xml`
- accept: roles `AC-AC_Account_Supervisor` → flow 1,2,6
- accept: roles `AC-FI_Finance_Supervisor` → flow 1,2,3,6
- accept: roles `admin` → flow 1,2,3,6

## gen_fi_013n_pv506n

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_013N_Pv506N.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_fi_014_pv507

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_014_Pv507.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_fi_015_witholdingtax

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_015_WitholdingTax.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_fi_022_sinv507

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_022_Sinv507.xml`
- accept: roles `AC-AC_Account_Staff` → flow 1,2,3,5
- accept: roles `AC-AC_Account_Supervisor` → flow 1,2,3,5,6,9
- accept: roles `AC-FI_Finance_Supervisor` → flow 1,2,3,5,7
- accept: roles `admin` → flow 9,7,5,6,3,2,1

## gen_fi_030_pv502

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_030_Pv502.xml`
- accept: roles `AC-AC_Account_Supervisor` → flow 1,2,6
- accept: roles `AC-FI_Finance_Supervisor` → flow 1,2,3
- accept: roles `admin` → flow 6,3,2,1

## gen_fi_030n_pv502n

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_030N_Pv502N.xml`
- accept: roles `AC-AC_Account_Supervisor` → flow 1,2,6
- accept: roles `AC-FI_Finance_Supervisor` → flow 1,2,3
- accept: roles `admin` → flow 1,2,3,6

## gen_fi_033n_pv506n

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_033N_Pv506N.xml`
- accept: roles `AC-AC_Account_Supervisor` → flow 1,2,6
- accept: roles `AC-FI_Finance_Supervisor` → flow 1,2,3
- accept: roles `admin` → flow 1,2,3,6

## gen_fi_advancepayment

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_AdvancePayment.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_fi_billing

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_Billing.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_fi_change_apmedium

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_Change_APMedium.xml`
- accept: roles `admin` → flow 1,3,4

## gen_fi_corporatepayment

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_CorporatePayment.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_fi_creditnote_purchase

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_CreditNote_Purchase.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_fi_debitnote_purchase

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_DebitNote_Purchase.xml`
- accept: roles `BS_by_system` → flow 2,20

## gen_fi_payment

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_Payment.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_fi_purchase

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_Purchase.xml`
- accept: roles `BS_by_system` → flow 2,20

## gen_fi_purchase2

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_Purchase2.xml`
- accept: roles `BS_by_system` → flow 2,20

## gen_fi_purchase_taxinvoice

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_Purchase_TaxInvoice.xml`
- accept: roles `BS_by_system` → flow 2

## gen_hr_salary

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_HR_SALARY.xml`
- accept: roles `admin` → flow 1,4,5
- accept: roles `HR_HR_Manager` → flow 1,4,5

## gen_mm_002_gi_loadtest1

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MM_002_GI_loadtest1.xml`
- accept: roles `BS_by_system` → flow 2

## gen_mm_006_transferstock_test

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MM_006_TransferStock_Test.xml`
- accept: roles `BS_by_system` → flow 2,9,6

## gen_pc_001_pr_pr500

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_001_PR_PR500.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_pc_002_1_1

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_002_1_1.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,3
- accept: roles `Super_SUPER_FLOW` → flow 1,2,3

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_PC_002_1_1.xml`
- accept: roles `Super_SUPER_FLOW` → flow 1,2

## gen_pc_005_2

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_005_2.xml`
- accept: roles `BS_by_system` → flow 2,6,10

## gen_pc_005_copy

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_005_copy.xml`
- accept: roles `BS_by_system` → flow 2,6,10,8

## gen_pc_005_copy_ib

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_005_copy_IB.xml`
- accept: roles `BS_by_system` → flow 2,6,10

## gen_pc_purchase

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_Purchase.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_pc_purchase2

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_Purchase2.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_pc_purchase3

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_Purchase3.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_pc_purchase_a

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_Purchase_A.xml`
- accept: roles `admin` → flow 1,2,4,5,6

## gen_pc_purchase_b

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_Purchase_B.xml`
- accept: roles `admin` → flow 1,2,4,5,6

## gen_pc_purchase_c

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_Purchase_C.xml`
- accept: roles `admin` → flow 1,2,4,5,6

## gen_pc_purchase_d

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_Purchase_D.xml`
- accept: roles `admin` → flow 1,2,4,5,6

## gen_pc_purchase_e

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_Purchase_E.xml`
- accept: roles `admin` → flow 1,2,4,5,6

## gen_pc_purchase_test

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_Purchase_test.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## gen_sd_004_creditupdate

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_SD_004_CreditUpdate.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 5,6,1

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_SD_004_CreditUpdate.xml`
- accept: roles `Super_SUPER_FLOW` → flow 2,5,6

## gen_sd_005_rebateupdate

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_SD_005_RebateUpdate.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 1,5,6

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_SD_005_RebateUpdate.xml`
- accept: roles `Super_SUPER_FLOW` → flow 2,5,6

## gen_sd_saleorder

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_SD_SaleOrder.xml`
- accept: roles `SS_Sale_Manager` → flow 3
- accept: roles `SS_Sale_Staff` → flow 1

## gl_periodend

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GL_PeriodEnd.xml`
- accept: roles `admin` → flow 1,2

## helpdesk

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `HELPDESK.xml`
- accept: roles `GENERICDEP_generic_staff_a` → flow 1
- accept: roles `GENERICDEP_generic_staff_b` → flow 2
- accept: roles `GENERICDEP_generic_staff_c` → flow 4

## helpdeskflow

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `HELPDESKFLOW.xml`
- accept: roles `GENERICDEP_generic_staff_a` → flow 1
- accept: roles `GENERICDEP_generic_staff_b` → flow 2
- accept: roles `GENERICDEP_generic_staff_c` → flow 4

## inputtax

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `InputTax.xml`
- accept: roles `AC-AC_Account_Staff` → flow 1
- accept: roles `AC_Accounting_Manager` → flow 1
- accept: roles `IT_IT_Demo` → flow 1

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `InputTax.xml`
- accept: roles `AC-AC_Account_Staff` → flow 1
- accept: roles `admin` → flow 1
- accept: roles `IT_IT_Demo` → flow 1

## leaveapproval

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `LeaveApproval.xml`
- accept: roles `admin` → flow 1,2,4

## manpowerreplace

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `Manpowerreplace.xml`
- accept: roles `admin` → flow 1,2,4,7,5

### สายอนุมัติ (approvebranchinfo) — `Manpowerreplace.xml`
```
approve-branchinfo
  businessprocess name=Manpowerreplace
    flows
      flow flow-id=2
        comments
          comment caption=หมายเหตุ type=Text
          comment type=No
        branchinfos
          branchinfo caption=อนุมัติ name=approve orderno=1 value=approve
          branchinfo caption=ไม่อนุมัติ name=unApprove orderno=2 value=unApprove
          branchinfo caption=ขอข้อมูลเพิ่มเติม name=C1 orderno=3 value=C1
      flow flow-id=4
        comments
          comment caption=หมายเหตุ type=Text
          comment type=No
        branchinfos
          branchinfo caption=อนุมัติ name=approve orderno=1 value=approve
          branchinfo caption=ไม่อนุมัติ name=unApprove orderno=2 value=unApprove
          branchinfo caption=ขอข้อมูลเพิ่มเติม name=C1 orderno=3 value=C1
```

## manpowerrequest

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `Manpowerrequest.xml`
- accept: roles `admin` → flow 1,3,4,5,6

### สายอนุมัติ (approvebranchinfo) — `Manpowerrequest.xml`
```
approve-branchinfo
  businessprocess name=Manpowerrequest
    flows
      flow flow-id=3
        comments
          comment caption=หมายเหตุ type=Text
          comment type=No
        branchinfos
          branchinfo caption=อนุมัติกำลังคน name=approve orderno=1 value=approve
          branchinfo caption=ไม่อนุมัติ name=unApprove orderno=2 value=unApprove
          branchinfo caption=ขอข้อมูลเพิ่มเติม name=C1 orderno=3 value=C1
      flow flow-id=4
        comments
          comment caption=หมายเหตุ type=Text
          comment type=No
        branchinfos
          branchinfo caption=อนุมัติเพิ่มกำลังคน name=approve orderno=1 value=approve
          branchinfo caption=ไม่อนุมัติ name=unApprove orderno=2 value=unApprove
          branchinfo caption=ขอข้อมูลเพิ่มเติม name=C1 orderno=3 value=C1
```

## newwwwwwwwww

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `Newwwwwwwwww.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## outputtax

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `OutputTax.xml`
- accept: roles `AC-AC_Account_Staff` → flow 1
- accept: roles `IT_IT_Demo` → flow 1

## overtime approval

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `Overtime Approval.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## overtimeapproval

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `OvertimeApproval.xml`
- accept: roles `admin` → flow 1,2,4

## payment_test

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `Payment_Test.xml`
- accept: roles `admin` → flow 1,4,5,8,6

## payroll

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `PayRoll.xml`
- accept: roles `admin` → flow 1,2,4,5,7,8

## pm_maintenance

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `PM_Maintenance.xml`
- accept: roles `admin` → flow 1,3
- accept: roles `IT_IT_Demo` → flow 1,3
- accept: roles `IT_IT_Demo1` → flow 1,3

## pm_repair

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `PM_Repair.xml`
- accept: roles `admin` → flow 1,2,4,5
- accept: roles `IT_IT_Demo` → flow 1,2,4,5
- accept: roles `IT_IT_Demo1` → flow 1,2,4,5
- accept: roles `IT_IT_Manager` → flow 2,4,5

## po001

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `PO001.xml`
- accept: roles `admin` → flow 1,2,5,4

## po_auto_action

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `PO_AUTO_ACTION.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## pr001

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `PR001.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

### สายอนุมัติ (approvebranchinfo) — `PR001.xml`
```
approve-branchinfo
  businessprocess name=PR001
    flows
      flow flow-id=2
        comments
          comment a=ระดับ 2 b=ระดับ 3 c=ระดับ 4 caption=ความพอใจ type=Choice
          comment type=No
```

## pr_auto_confirm

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `PR_AUTO_CONFIRM.xml`
- accept: roles `AC-AC_Account_Supervisor` → flow 3
- accept: roles `admin` → flow 1

## pr_test

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `PR_TEST.xml`
- accept: roles `admin` → flow 1,2

## purchase_expense

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `Purchase_Expense.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## purchase_sinv

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `Purchase_Sinv.xml`
- accept: roles `IT_IT_Demo` → flow 1,2,4,7,8

## sinvtest

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `SinvTest.xml`
- accept: roles `admin` → flow 1,4

## sinvtest2

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `SinvTest2.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## sinvtest3

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `SinvTest3.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## sinvtest4

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `SinvTest4.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## sinvtest5

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `SinvTest5.xml`
- accept: roles `admin` → flow 1,3

## sun_crm_loan

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `SUN_CRM_LOAN.xml`
- accept: roles `AC-FI_Finance_Staff` → flow 9,12
- accept: roles `Center_Center` → flow 6,7,8,10
- accept: roles `LE_LE` → flow 2,4,5
- accept: roles `SS_Sale_Staff` → flow 1,11

## sun_crm_preloan

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `SUN_CRM_PRELOAN.xml`
- accept: roles `AC-FI_Finance_Staff` → flow 2,5,6
- accept: roles `Center_Center` → flow 17,18
- accept: roles `LE_LE_SELECT_DOC` → flow 11,12
- accept: roles `SS_Sale_Staff` → flow 1,2,21,4,8,7,10,13,14,15,16,19,20

## test

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `test.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## test_creditlimit

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `Test_CreditLimit.xml`
- accept: roles `admin` → flow 1,2,4,5,6,7,8,9

## test_fi_purchase

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `Test_FI_Purchase.xml`
- accept: roles `BS_by_system` → flow 3

## test_gen_hd

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `TEST_GEN_HD.xml`
- accept: roles `GENERICDEP_generic_staff` → flow 1,2,4

## test_undo_approve

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `test_undo_approve.xml`
- accept: roles `admin` → flow 1,4

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `test_undo_approve.xml`
- accept: roles `admin` → flow 1,4

## timeattendancesummary

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `TimeAttendanceSummary.xml`
- accept: roles `admin` → flow 1,2

## trade_mm_001_gr

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `TRADE_MM_001_GR.xml`
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 300005,300006,300008,1,2,5,7

## trainingcourse

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `TrainingCourse.xml`
- accept: roles `admin` → flow 1,2

## trainingprocess

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `TrainingProcess.xml`
- accept: roles `admin` → flow 1,2,4,5,6,7,8

## vat_form

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `Vat_Form.xml`
- accept: roles `AC-AC_Account_Staff` → flow 1
- accept: roles `AC_Accounting_Manager` → flow 1
- accept: roles `IT_IT_Demo` → flow 1

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `Vat_Form.xml`
- accept: roles `AC-AC_Account_Staff` → flow 1
- accept: roles `admin` → flow 1
- accept: roles `IT_IT_Demo` → flow 1

## welfareapproval

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `WelfareApproval.xml`
- accept: roles `admin` → flow 1,2,4,5
- accept: roles `HR-HR_HR_Staff` → flow 1,2,4,5
- accept: roles `HR_HR_Manager` → flow 1,2,4,5

## witholdingtax_form

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `WitholdingTax_Form.xml`
- accept: roles `AC-AC_Account_Staff` → flow 1
- accept: roles `AC_Accounting_Manager` → flow 1
- accept: roles `IT_IT_Demo` → flow 1

## witholdingtax_form03

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `WitholdingTax_Form03.xml`
- accept: roles `AC-AC_Account_Staff` → flow 1
- accept: roles `admin` → flow 1
- accept: roles `IT_IT_Demo` → flow 1

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `WitholdingTax_Form03.xml`
- accept: roles `AC-AC_Account_Staff` → flow 1
- accept: roles `admin` → flow 1
- accept: roles `IT_IT_Demo` → flow 1

## witholdingtax_form53

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `WitholdingTax_Form53.xml`
- accept: roles `AC-AC_Account_Staff` → flow 1
- accept: roles `admin` → flow 1
- accept: roles `IT_IT_Demo` → flow 1

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `WitholdingTax_Form53.xml`
- accept: roles `AC-AC_Account_Staff` → flow 1
- accept: roles `admin` → flow 1
- accept: roles `IT_IT_Demo` → flow 1

## witholdingtax_form_03

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `WitholdingTax_Form_03.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

## workflowsecurity

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `workflowsecurity.xml`
- accept: roles `mm_staff1`, `mm_staff2`, `staff2` → flow 1,2,3,4,5,6,7,8 (BP SaleRE)
- accept: roles `ss_staff1`, `ss_staff2`, `staff2` → flow 1,2,4,7,10 (BP JOBContractProcess)
- accept: roles `mm_staff1`, `mm_staff2`, `staff2` → flow 6,5,8,9 (BP JOBContractProcess)
- accept: roles `ss_staff1`, `ss_staff2`, `staff2` → flow 1,2,4,7,10 (BP JOBContractProcessSE)
- accept: roles `mm_staff1`, `mm_staff2`, `staff2` → flow 6,5,8,9 (BP JOBContractProcessSE)
- accept: roles `mm_staff1`, `mm_staff2`, `staff2` → flow 1,2,3,4,5,6,7,8 (BP SendRE)
- accept: roles `mm_staff1`, `mm_staff2`, `staff2` → flow 6,5,8,9 (BP CashSale)
- accept: roles `ss_staff1`, `ss_staff2`, `staff2` → flow 1,2,3,4,7,10 (BP Nuttransectiondetailref2)
- accept: roles `mm_staff1`, `mm_staff2`, `staff2` → flow 6,5,8,9 (BP Nuttransectiondetailref2)
- accept: roles `ss_staff1`, `ss_staff2`, `staff2` → flow 1,2,3,4,5,6 (BP marssale)
- accept: roles `ss_staff1`, `ss_staff2`, `staff2` → flow 1,2,3,4,5,6 (BP saleflow)
- accept: roles `ss_staff1`, `ss_staff2`, `staff2` → flow 1,2,3,4,5,6 (BP wf03)
- accept: roles `admin` → flow 1 (BP wf01)
- accept: roles `staff` → flow 1 (BP wf01)
- accept: roles `staff1` → flow 1 (BP wf01)
- accept: roles `staff2` → flow 1 (BP wf01)
- accept: roles `admin` → flow 1 (BP wf04)
- accept: roles `staff` → flow 1 (BP wf04)
- accept: roles `staff1` → flow 1 (BP wf04)
- accept: roles `staff2` → flow 1 (BP wf04)
- accept: roles `admin` → flow 1 (BP wf05)
- accept: roles `staff` → flow 1 (BP wf05)
- accept: roles `staff1` → flow 1 (BP wf05)
- accept: roles `staff2` → flow 1 (BP wf05)
- accept: roles `user` → flow null (BP wf05)
- accept: roles `X1X` → flow null (BP wf05)
- accept: roles `admin` → flow 1,2,3,4 (BP wf08)
- accept: roles `staff` → flow 1,2,3,4 (BP wf08)
- accept: roles `staff1` → flow 1,2,3,4 (BP wf08)
- accept: roles `staff2` → flow 1,2,3,4 (BP wf08)
- accept: roles `admin` → flow 1,2,3,4,5,6,7 (BP wf09)
- accept: roles `staff` → flow 1,2,3,4,5,6,7 (BP wf09)
- accept: roles `staff1` → flow 1,2,3,4,5,6,7 (BP wf09)
- accept: roles `staff2` → flow 1,2,3,4,5,6,7 (BP wf09)
- accept: roles `admin` → flow 1,2,3,4,5,6 (BP wf07)
- accept: roles `staff` → flow 1,2,3,4,5,6 (BP wf07)
- accept: roles `staff1` → flow 1,2,3,4,5,6 (BP wf07)
- accept: roles `staff2` → flow 1,2,3,4,5,6 (BP wf07)
- accept: roles `admin` → flow 1,2,3,5,4,6,7 (BP wf11)
- accept: roles `admin` → flow 1,2,3,4,5,6,7 (BP wf13)
- accept: roles `staff2` → flow 1,2 (BP wf13)
- accept: roles `admin` → flow 2,1 (BP testnut3)
- accept: roles `MN_CBR` → flow 1,2 (BP testnut3)
- accept: roles `staff` → flow 2,1 (BP testnut3)
- accept: roles `staff1` → flow 2,1 (BP testnut3)
- accept: roles `staff2` → flow 1,2 (BP testnut3)
- accept: roles `user` → flow 1,2 (BP testnut3)
- accept: roles `X1X` → flow 1,2 (BP testnut3)

## workflowsecurity3

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `workflowsecurity3.xml`
- accept: roles `staff2`, `user` → flow 1,5,6 (BP CashSale)
- accept: roles `admin`, `staff` → flow 10,20,30 (BP CreditSale)
- block: roles `user`, `staff2` → flow 11,22,33 (BP CreditSale)

## xxxx

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `xxxx.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

