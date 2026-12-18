# BP GEN_MM_016_Work_In_Process

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MM_016_Work_In_Process.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== GEN_MM_016_Work_In_Process [null]
  [1] สร้างใบ Work in process | act=newFrom | src=WIP([INITIAL]) | scr=WIP/create | ejb=WorkinprocessFacade.create
  [3] ยืนยันใบ Work in process อัตโนมัติ | act=confirm | src=WIP(new) | scr=/ | ejb=WorkinprocessFacade.getWFDIReferenceList
  [5] ยืนยันใบ Work in process | act=confirm | src=WIP(wait) | scr=/ | ejb=WorkinprocessFacade.getWFDIReferenceList
  [7] แก้ไขใบ Work in process | act=update | src=WIP(wait) | scr=WIP/create | ejb=WorkinprocessFacade.update
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_MM_016_Work_In_Process.xml`

```
bpbd-view
  businessprocess name=GEN_MM_016_Work_In_Process
```

`GEN_MM_016_Work_In_Process_customize.xml`

```
bpbd-view
  businessprocess name=GEN_MM_016_Work_In_Process_customize
```

`GEN_MM_016_Work_In_Process_standard.xml`

```
bpbd-view
  businessprocess name=GEN_MM_016_Work_In_Process_standard
```

`GEN_MM_016_Work_In_Process_standard_FG.xml`

```
bpbd-view
  businessprocess name=GEN_MM_016_Work_In_Process_standard_FG
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MM_016_Work_In_Process.xml`
- accept: roles `BS_by_system` → flow 3

