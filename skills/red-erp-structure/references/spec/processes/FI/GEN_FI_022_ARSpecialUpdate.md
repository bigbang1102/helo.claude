# BP GEN_FI_022_ARSpecialUpdate

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_022_ARSpecialUpdate.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_022_ARSpecialUpdate [General]
  [1] สร้างใบบันทึกลูกหนี้รายตัวพิเศษ | act=newFrom | src=ARSU([INITIAL]) | scr=ARSU/create | ejb=ArspecialsubledgerupdateFacade.create
  [2] ยืนยันใบบันทึกลูกหนี้รายตัวพิเศษ | act=confirm | src=ARSU(new) | scr=/ | ejb=ArspecialsubledgerupdateFacade.getWFDIReferenceList
  [4] ยืนยันใบบันทึกลูกหนี้พิเศษ | act=confirm | src=ARSU(wait) | scr=/ | ejb=ArspecialsubledgerupdateFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### FT_41_04_01_SubledgerProcedurePost_ARSU

```
action-handler-ejbs name=FT_41_04_01_SubledgerProcedurePost_ARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_1",red.mapping.Model2ModelUtil.convert("ArspecialsubledgerupdateModel","PostarspecialsubledgerMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostarspecialsubledgerFacade action=repost_None2Begin parameter-list=pendmodels_1 orderno=2 returnkey=RED_172536100960481
```

stringlist:
```
handler-ejbs
  handler-ejb action=repost_None2Begin actionname=RED_172536100960481 facade=PostarspecialsubledgerFacade parameter=pendmodels#undefined#Model#ArspecialsubledgerupdateModel2PostarspecialsubledgerMovementModels[RT]returnactionmain[ERT]
```


## มุมมองเอกสารใน BP (bpbdview)

`GEN_FI_022_ARSpecialUpdate.xml`

```
bpbd-view
  businessprocess name=GEN_FI_022_ARSpecialUpdate
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_022_ARSpecialUpdate.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300004,300005
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 1,4,300004,300005

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_FI_022_ARSpecialUpdate.xml`
- accept: roles `Super_SUPER_FLOW` → flow 2,4,300004,300005

