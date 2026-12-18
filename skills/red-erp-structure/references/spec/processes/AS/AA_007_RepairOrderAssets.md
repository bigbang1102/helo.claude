# BP AA_007_RepairOrderAssets

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/AA_007_RepairOrderAssets.xml`
- โมดูล: AS

## ขั้นตอน (flow)

```
== AA_007_RepairOrderAssets [GEN]
  [1] สร้างใบซ่อมสินทรัพย์ | act=newFrom | src=Repairassets([INITIAL]),Repairrequestassets(active)@AA_006_RepairRequestAssets | scr=Repairassets/create | ejb=RepairassetsFacade.create,WFControllerFacade.changeStateWFDIList
  [2] ยืนยันใบซ่อมสินทรัพย์ | act=confirm | src=Repairassets(new) | scr=/ | ejb=RepairassetsFacade.getWFDIReferenceList,AssetsFacade.update
  [3] ปิดสถานะใบซ่อมสินทรัพย์ | act=confirm | src=Repairassets(active) | scr=/ | ejb=RepairassetsFacade.getWFDIReferenceList
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `AA_007_RepairOrderAssets.xml`
- accept: roles `admin` → flow 1,2,3

