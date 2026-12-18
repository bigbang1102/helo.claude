# BP AA_008_RequestOutAreaAssets

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/AA_008_RequestOutAreaAssets.xml`
- โมดูล: AS

## ขั้นตอน (flow)

```
== AA_008_RequestOutAreaAssets [SIIT]
  [1] สร้างแบบฟอร์มนำสินทรัพย์ออกนอกสถานที่ | act=create | src=Requestoutareaassets([INITIAL]) | scr=Requestoutareaassets/create | ejb=RequestoutareaassetsFacade.create,ApproveFacade.create
  [2] อนุมัติการนำสินทรัพย์ออกนอกสถานที่ | act=approve | src=Requestoutareaassets(approvestate) | scr=/ | ejb=RequestoutareaassetsFacade.getWFDIReferenceList,AssetsFacade.update,RequestoutareaassetsFacade.update
  [3] ยันยืนรับสินทรัพย์คืน | act=confirm | src=Requestoutareaassets(active) | scr=/ | ejb=RequestoutareaassetsFacade.getWFDIReferenceList,AssetsFacade.update,RequestoutareaassetsFacade.update
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `AA_008_RequestOutAreaAssets.xml`
- accept: roles `admin` → flow 1,2,3

