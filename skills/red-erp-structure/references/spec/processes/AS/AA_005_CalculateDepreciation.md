# BP AA_005_CalculateDepreciation

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/AA_005_CalculateDepreciation.xml`
- โมดูล: AS

## ขั้นตอน (flow)

```
== AA_005_CalculateDepreciation [GEN]
  [1] สร้างการคำนวณค่าเสื่อมราคาตามกลุ่มสินทรัพย์ | act=create | src=Calculatedepreciation([INITIAL]) | scr=Calculatedepreciation/create | ejb=CalculatedepreciationFacade.create,CalculatedepreciationFacade.update
  [2] คำนวณค่าเสื่อมราคาสินทรัพย์ | act=confirm | src=Calculatedepreciation(new) | scr=/ | ejb=CalculatedepreciationFacade.getWFDIReferenceList,AssetsFacade.update
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `AA_005_CalculateDepreciation.xml`
- accept: roles `admin` → flow 1,2

