# BP AA_001_CreateAssets

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/AA_001_CreateAssets.xml`
- โมดูล: AS

## ขั้นตอน (flow)

```
== AA_001_CreateAssets
```

## มุมมองเอกสารใน BP (bpbdview)

`AA_001_CreateAssets.xml`

```
bpbd-view
  businessprocess name=AA_001_CreateAssets
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `AA_001_CreateAssets.xml`
- accept: roles `admin` → flow 1,2

