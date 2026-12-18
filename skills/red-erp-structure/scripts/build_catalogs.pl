use strict; use warnings; use utf8; binmode STDOUT,':utf8';
my ($S,$K)=@ARGV;
sub rd { my $f=shift; open my $h,'<:utf8',$f or die "$f: $!"; my @l=<$h>; chomp @l; s/\r$// for @l; return @l }
sub wr { my ($f,$t)=@_; open my $h,'>:utf8',$f or die; print $h $t; close $h }
# screens (requestName -> display names)
my %scr; my $sec=0;
for (rd("$S/s7.out")){ if(/^###/){$sec++; next} next if /^(rq|pg)\t|^---/; next unless $sec==1; my @c=split /\t/,$_,-1; next unless @c>=6; my ($rq,$n,$roles,$wt,$d1,$d2)=@c; $d1=~s/^\s+|\s+$//g; $d2=~s/^\s+|\s+$//g; $scr{$rq}={n=>$n,roles=>$roles,wt=>$wt,dn=>($d1 eq $d2?$d1:"$d1 / $d2")} }
# variants
my %var; for (rd("$S/bd_variants.tsv")){ my($t,$v)=split /\t/; next unless $t && $v; my @v=split /,/,$v; next if @v>60; $var{lc $t}=join(', ',grep { lc($_) ne lc($t) } @v) }
# doctypes
my %rows; for (rd("$S/s10.out")){ my @c=split /\t/; $rows{lc $c[0]}=$c[1] if @c>=2 && $c[1]=~/^\d+$/ }
my @dt=rd("$S/doctypes.tsv"); shift @dt;
my $o="# ทะเบียนเอกสาร (Document Types) ทั้งระบบ\n\nที่มา: `redjaka.ear/conf/red/workflow/documenttype/*/*.xml` บนเครื่อง 233 (ดึงมา 2026-12-18) + ชื่อเมนูจากตาราง `usermenu` ใน red2\n\n".
 "- model_type: `master` = ข้อมูลหลัก, `transaction` = เอกสารรายการ, `backend` = เอกสารลงบัญชี/ประมวลผลเบื้องหลัง (ไม่มีหน้าจอให้คีย์)\n".
 "- main table = ตารางหัวเอกสาร (`<folder><folder>` เช่น `prpr`), child tables = ตาราง item (FK = `<DOC>ID` เช่น `PRID`)\n".
 "- variants = รหัสเอกสารย่อยจาก `businessdocumentextend` (ใช้เป็นชื่อ business-document ใน flow เช่น AP1..AP7)\n".
 "- rows* = จำนวนแถวโดยประมาณของ main table ใน red2 (UAT, information_schema.TABLE_ROWS ณ 2026-12-18 — InnoDB เป็นค่าประมาณ; 0 = ยังไม่เคยใช้ใน UAT ไม่ได้แปลว่าไม่มีในระบบ)\n- menu = ชื่อที่โชว์ในเมนู (`usermenu.displayname` ที่ requestName ตรงกัน), roles = จำนวน role ที่มีเมนูนี้\n\n";
my %c; $c{$_->[3]}++ for map {[split /\t/]} @dt; $o.="รวม ".scalar(@dt)." ชนิด: ".join(', ',map {"$_ $c{$_}"} sort keys %c)."\n\n";
for my $mt (qw(transaction master backend)){
  $o.="## model_type = $mt\n\n| เอกสาร | menu (ชื่อไทย) | variants | controller | main table | rows* | #attr | child tables |\n|---|---|---|---|---|---|---|---|\n";
  for (sort { lc((split /\t/,$a)[1]) cmp lc((split /\t/,$b)[1]) } @dt){ my @c=split /\t/,$_,-1; next unless $c[3] eq $mt; my $k=lc $c[1]; my $s=$scr{$k}; my $dn=$s?"$s->{dn} (roles $s->{roles})":'-'; $dn=~s/\|/\//g;
    my $ch=$c[7]//''; $ch=~s/,/, /g; $o.="| $c[1] | $dn | ".($var{$k}//'')." | $c[4] | $c[5] | ".($rows{lc $c[5]}//"ไม่มีตาราง")." | $c[6] | $ch |\n" }
  $o.="\n" }
my @miss=grep { my $k=$_; !grep { lc((split /\t/)[1]) eq $k } @dt } sort keys %scr;
$o.="## หน้าจอที่อยู่ในเมนูแต่ไม่มี documenttype ชื่อเดียวกันบน 233\n\n".join(', ',@miss)."\n";
wr("$K/references/data/document-types.md",$o);
# screens list
$o="# หน้าจอทั้งหมดที่เรียกจากเมนู (requestName)\n\nที่มา: `usermenu.pathurl` ทุก role ใน red2 (ทุกเมนูที่มี `requestName=`) — 559 หน้าจอ; n = จำนวนเมนูที่ชี้มา, roles = จำนวน role\n\nURL pattern: `/jsp/<name>/<name>/<name>/<name>-controller.jsp?requestName=<name>&callPage=main&action=main`\n\n| requestName | ชื่อในเมนู | n | roles | worktype |\n|---|---|---|---|---|\n";
for my $k (sort keys %scr){ my $s=$scr{$k}; (my $d=$s->{dn})=~s/\|/\//g; $o.="| $k | $d | $s->{n} | $s->{roles} | $s->{wt} |\n" }
$sec=0; $o.="\n## หน้าพิเศษ (ไม่ใช่ controller ของเอกสาร) ที่อยู่ในเมนู\n\n| หน้า | path | n | ชื่อในเมนู |\n|---|---|---|---|\n";
for (rd("$S/s7.out")){ if(/^###/){$sec++; next} next if /^(rq|pg)\t|^---/; next unless $sec==2; my @c=split /\t/,$_,-1; next unless @c>=4; $c[3]=~s/\|/\//g; $o.="| $c[0] | `$c[1]` | $c[2] | $c[3] |\n" }
wr("$K/references/data/screens-and-menu-pages.md",$o);
# reports catalog
$o="# แคตตาล็อกรายงาน/แบบฟอร์มพิมพ์ทุกตัวที่อยู่ในเมนู\n\nที่มา: `usermenu.pathurl LIKE '%reportdefault/%'` ทุก role ใน red2 — path ตัดหลัง `reportdefault/` (ไฟล์อยู่ที่ `red.war/reportdefault/<path>`)\n\nหมายเหตุ: path ที่ขึ้นต้นด้วยชื่อเอกสาร (เช่น `pr/…`) หรือ `report_erp_*` เป็นรายงานรุ่นเก่า/เฉพาะลูกค้า; ชุดมาตรฐานปัจจุบันคือ `<MOD>/<X>/<NN>/<N>/` (code `<MOD>-<X><NN>-<N>`)\n\n";
my %grp; for (rd("$S/s8.out")){ next if /^###|^rp\t|^---/; my @c=split /\t/,$_,-1; next unless @c>=4; my ($top)=split m{/},$c[0]; push @{$grp{$top}},[@c] }
for my $g (sort { (($a=~/^[A-Z]/)?0:1) <=> (($b=~/^[A-Z]/)?0:1) or $a cmp $b } keys %grp){ $o.="## $g (".scalar(@{$grp{$g}}).")\n\n"; for my $r (@{$grp{$g}}){ my $d=$r->[1] eq $r->[2]?$r->[1]:"$r->[1] / $r->[2]"; $d=~s/\|/\//g; $o.="- `$r->[0]` — $d\n" } $o.="\n" }
wr("$K/references/data/reports-catalog.md",$o);
