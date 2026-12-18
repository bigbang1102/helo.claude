#!/usr/bin/perl
# One card per business process: flow steps + every predefineaction it calls + the field mappings those actions use
use strict; use warnings; use utf8; binmode STDOUT,':utf8';
my ($OLD,$SP,$K)=@ARGV; require "$SP/lib.pl";
my $W="$OLD/erp233/workflow"; my $Q="$OLD/q"; my $OUT="$K/references/spec/processes";
mkdir "$K/references/spec"; mkdir $OUT;
# module per BP from bp-index.md
my %bpmod; { open my $h,'<:utf8',"$K/references/data/bp-index.md"; while(<$h>){ if(/^\| (\S+) \| `modules\/(\w+)-/){ $bpmod{$1}=$2 } } }
# flows text per BP
my %flow; { open my $h,'<:utf8',"$Q/bp_flows.txt"; my $bp; while(<$h>){ chomp; if(/^== (\S+)/){$bp=$1; $flow{$bp}=[$_]; next} push @{$flow{$bp}},$_ if $bp } }
# mapping files by name
my %mapf; for my $f (glob "$W/predefinemapping/*.xml"){ (my $n=$f)=~s{.*/}{}; $n=~s/\.xml$//; $mapf{lc $n}=$f }
my %actf; for my $f (glob "$W/predefineaction/*.xml"){ (my $n=$f)=~s{.*/}{}; $n=~s/\.xml$//; $actf{lc $n}=$f }
my %strf; for my $f (glob "$W/predefineaction/predefinestringlist/*.xml"){ (my $n=$f)=~s{.*/}{}; $n=~s/\.xml$//; $strf{lc $n}=$f }
my %javaconf; for my $f (glob "$W/predefinemapping/predefinejavaconf/*.conf"){ (my $n=$f)=~s{.*/}{}; $n=~s/\.conf$//; $javaconf{lc $n}=$f }
my (%usedact,%usedmap);
sub render_map { my ($f)=@_; my $x=slurp($f); my @L; my ($ft)=$x=~/from-type="([^"]*)"/; my ($tt)=$x=~/\stype="([^"]*)"/;
  push @L,"- จาก `".($ft||'-')."` → `".($tt||'-')."`";
  my ($dfe)=$x=~/<data-from-expression>(.*?)<\/data-from-expression>/s; $dfe=dec($dfe//''); $dfe=~s/^\s+|\s+$//g; push @L,"- data-from-expression: `".esc($dfe)."`" if $dfe ne '';
  my ($desc)=$x=~/<description>(.*?)<\/description>/s; $desc=dec($desc//''); $desc=~s/^\s+|\s+$//g; push @L,"- description: ".esc($desc) if $desc ne '';
  my @blocks; if($x=~/<attribute-member([^>]*)>(.*)<\/attribute-member>/s){ my ($ha,$body)=($1,$2); my @k; while($body=~/<attributes(\s[^>]*)>(.*?)<\/attributes>/gs){ push @k,[$1,$2] } (my $hb=$body)=~s/<attributes\s.*?<\/attributes>//gs; push @blocks,["หัวเอกสาร",$ha,$hb]; for(@k){ my ($n)=$_->[0]=~/\sname="([^"]*)"/; push @blocks,[$n//'?',$_->[0],$_->[1]] } }
  for my $b (@blocks){ my ($bn,$ba,$body)=@$b; my %ba; while($ba=~/([\w-]+)="([^"]*)"/g){ $ba{$1}=dec($2) } my @rows;
    while($body=~/<attribute\s([^>]*)>([^<]*)<\/attribute>/g){ my ($a,$v)=($1,dec($2)); my %h; while($a=~/([\w-]+)="([^"]*)"/g){$h{$1}=dec($2)} my $n=$h{name}//next; $v=~s/^\s+|\s+$//g;
      my @ex=map {"$_=$h{$_}"} grep { !/^(name|data-type|issvc|default|isrequire)$/ && $h{$_} ne '' } sort keys %h;
      next if $v eq $n && ($h{default}//'') eq '' && ($h{isrequire}//'') ne 'true' && !@ex;
      push @rows,"| $n | ".esc($v eq $n ? '(ชื่อเดียวกัน)' : $v)." | ".esc($h{default}//'')." | ".(($h{isrequire}//'') eq 'true'?'Y':'')." | ".esc(join(' ',@ex))." |" }
    my $bah=join(' ',map {"$_=$ba{$_}"} grep { !/^(class-name|data-type|name|tableName)$/ && $ba{$_} ne '' } sort keys %ba);
    next unless @rows || $bah;
    push @L,"","**$bn**".($bah?" — $bah":""),"";
    push @L,"| ฟิลด์ปลายทาง | ค่า/สูตรที่เติม | default | บังคับ | อื่นๆ |","|---|---|---|---|---|",@rows if @rows }
  return @L }
my %count; my @index;
for my $bpf (sort glob "$W/businessprocess/*.xml"){ (my $fn=$bpf)=~s{.*/}{}; $fn=~s/\.xml$//; my $x=slurp($bpf);
  my ($bp)=$x=~/<business-process\s+name="([^"]*)"/; $bp=$fn if !defined $bp || $bp eq '' || $bp eq 'null';
  my $mod=$bpmod{$bp}//'CR'; my @L=("# BP $bp","","- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/$fn.xml`","- โมดูล: $mod","");
  push @L,"## ขั้นตอน (flow)","","```",@{$flow{$bp}//["(ไม่มี flow บน 233)"]},"```","";
  my %seen; my @acts=grep { !$seen{lc $_}++ } $x=~/<predefine\s+name="([^"]+)"/g;
  if(@acts){ push @L,"## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)","";
    for my $a (@acts){ my $af=$actf{lc $a}; $usedact{lc $a}=1; push @L,"### $a","";
      if($af){ push @L,"```",cx(slurp($af)),"```","" } else { push @L,"(ไม่พบไฟล์ predefineaction)","" }
      if($strf{lc $a}){ push @L,"stringlist:","```",cx(slurp($strf{lc $a})),"```","" }
      my $ax=$af?slurp($af):''; my %ms; for my $m ($ax=~/setpredefineModel\(\s*"([^"]+)"/g, $ax=~/predefine(?:Mapping|Model)\w*\(\s*"([^"]+)"/g){ next if $ms{lc $m}++; $usedmap{lc $m}=1;
        if($mapf{lc $m}){ my ($hd)=render_map($mapf{lc $m}); push @L,"- mapping [$m](../../mappings/$m.md) $hd" } elsif($javaconf{lc $m}){ push @L,"","#### mapping $m (java conf)","","```",slurp($javaconf{lc $m}),"```","" } else { push @L,"- mapping $m — ไม่พบไฟล์" } } push @L,"" } }
  for my $extra (['bpbdview','มุมมองเอกสารใน BP (bpbdview)'],['filterworklist','ตัวกรอง worklist'],['bpdescription','คำอธิบาย/ตัวกรอง flow'],['businessprocessdataaccess','สิทธิ์เข้าถึงข้อมูล']){
    my @f=grep { -f } (glob("$W/$extra->[0]/$bp.xml"), glob("$W/$extra->[0]/${bp}_*.xml"), glob("$W/$extra->[0]/*/$bp.xml")); next unless @f;
    push @L,"## $extra->[1]",""; for my $f (@f){ (my $n=$f)=~s{.*/}{}; push @L,"`$n`","","```",cx(slurp($f)),"```","" } }
  my $dir="$OUT/$mod"; mkdir $dir; open my $o,'>:utf8',"$dir/$bp.md" or die; print $o join("\n",@L),"\n"; close $o; $count{$mod}++; push @index,[$mod,$bp,scalar(@acts)] }
# actions / mappings not referenced by any BP
my @ua=sort grep { !$usedact{$_} } keys %actf; my @um=sort grep { !$usedmap{$_} } keys %mapf;
open my $o,'>:utf8',"$OUT/_unreferenced.md";
print $o "# predefine action / mapping ที่ไม่มี BP ไหนอ้างถึงโดยตรง\n\nอาจถูกเรียกจาก JSP/Java/API หรือเป็นของเก่า — ".scalar(@ua)." action, ".scalar(@um)." mapping\n\n";
for my $a (@ua){ print $o "## action $a\n\n```\n",cx(slurp($actf{$a})),"\n```\n\n" }
print $o "## mapping ที่ไม่ถูกอ้าง\n\n"; for my $m (@um){ my ($hd)=render_map($mapf{$m}); (my $nm=$mapf{$m})=~s{.*/}{}; $nm=~s/\.xml$//; print $o "- [$nm](../mappings/$nm.md) $hd\n" }
close $o;
open my $ix,'>:utf8',"$OUT/INDEX.md"; print $ix "# ดัชนีการ์ด process (".scalar(@index)." BP)\n\n| โมดูล | BP | #predefine action |\n|---|---|---|\n";
print $ix "| $_->[0] | [$_->[1]]($_->[0]/$_->[1].md) | $_->[2] |\n" for sort { $a->[0] cmp $b->[0] || $a->[1] cmp $b->[1] } @index;
print $ix "\nไม่ถูกอ้างจาก BP: ดู [_unreferenced.md](_unreferenced.md)\n"; close $ix;
print "$_ $count{$_}\n" for sort keys %count; print "unref act ".scalar(@ua)." map ".scalar(@um)."\n";
# every mapping rendered once
my $MD="$K/references/spec/mappings"; mkdir $MD; my $nm=0;
for my $n (sort keys %mapf){ my $f=$mapf{$n}; (my $real=$f)=~s{.*/}{}; $real=~s/\.xml$//;
  open my $o,'>:utf8',"$MD/$real.md" or die; print $o "# mapping $real\n\nไฟล์ต้นทาง `conf/red/workflow/predefinemapping/$real.xml` — แสดงเฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว หรือมี default/บังคับ/อ้างอิง\n\n",join("\n",render_map($f)),"\n"; close $o; $nm++ }
print "mappings $nm\n";
