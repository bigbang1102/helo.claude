#!/usr/bin/perl
# Build one spec card per document type: fields + DB columns + captions + states + variants + lookups + print forms
use strict; use warnings; use utf8; binmode STDOUT,':utf8';
my ($OLD,$SP,$K)=@ARGV; require "$SP/lib.pl";
my $W="$OLD/erp233/workflow"; my $Q="$OLD/q";
my $WI="$SP/w233/redr2_uat/wildfly-30.0.0.Final/standalone/deployments/redjaka.ear/red.war";
my $OUT="$K/references/spec/documents";

# ---- DB columns / indexes / tables
my (%col,%idx,%trow);
{ open my $h,'<:utf8',"$SP/db/s2.out" or die; my $blk=0;
  while(<$h>){ chomp; if(/^###/){$blk++; <$h>; next} next if /^---ROWS/;
    my @c=split /\t/,$_,-1;
    if($blk==1){ push @{$col{lc $c[0]}}, {pos=>$c[1],name=>$c[2],type=>$c[3],null=>$c[4],def=>$c[5],key=>$c[6],extra=>$c[7],cs=>$c[8],cmt=>$c[9]} }
    elsif($blk==2){ push @{$idx{lc $c[0]}{$c[1]}}, $c[4]; $idx{lc $c[0]}{"\0u$c[1]"}=$c[2] }
  } }
for my $t (keys %col){ @{$col{$t}}=sort {$a->{pos}<=>$b->{pos}} @{$col{$t}} }
{ open my $h,'<:utf8',"$SP/db/tables.tsv"; <$h>; while(<$h>){ chomp; my @c=split /\t/; $trow{lc $c[0]}=$c[4] } }

# ---- menu names
my %menu; { open my $h,'<:utf8',"$Q/s7.out"; my $sec=0; while(<$h>){ chomp; if(/^###/){$sec++; <$h>; next} next unless $sec==1; my @c=split /\t/,$_,-1; next unless @c>=6;
  my $d=$c[4] eq $c[5] ? $c[4] : "$c[4] / $c[5]"; $menu{$c[0]}=$d } }
# ---- variants
my %var; { open my $h,'<:utf8',"$Q/bd_variants.tsv"; while(<$h>){ chomp; my ($b,$v)=split /\t/; push @{$var{$b}},$v if $v && $v ne $b } }
# ---- BP usage
my %bpuse; { open my $h,'<:utf8',"$Q/bp_flows.txt"; my $bp; while(<$h>){ if(/^== (\S+)/){$bp=$1; next} next unless $bp;
  while(/src=(\w+)\(/g){ $bpuse{lc $1}{$bp}++ } while(/(\w+)Facade\./g){ $bpuse{lc $1}{$bp}++ } } }
# ---- mappings into doc
my %mapin; for my $f (glob "$W/predefinemapping/*.xml"){ open my $h,'<:raw',$f; read $h,my $b,600; close $h; if($b=~/type="(\w+)"/){ my $ty=$1; my $n=$f; $n=~s{.*/}{}; $n=~s/\.xml$//; push @{$mapin{lc $ty}},$n } }
# ---- module assignment from module files
my %modtxt; for my $f (glob "$K/references/modules/*.md"){ my $m=$f; $m=~s{.*/}{}; $m=~s/-.*//; $modtxt{$m}=slurp($f) }
sub module_of { my $n=shift; my ($best,$bn)=('CR',0); for my $m (sort keys %modtxt){ my $c=()=$modtxt{$m}=~/\b\Q$n\E\b/g; ($best,$bn)=($m,$c) if $c>$bn } $best }

# ---- doc types
open my $dt,'<:utf8',"$Q/doctypes.tsv" or die; <$dt>;
my (%count,@index);
while(<$dt>){ chomp; my ($folder,$name,$type,$mt,$ctl,$main,$nattr,$child)=split /\t/,$_,-1;
  my $mod = $mt eq 'backend' ? 'AC' : module_of($name);
  my $dtx = slurp("$W/documenttype/$folder/$name.xml"); $dtx=slurp((glob "$W/documenttype/$folder/*.xml")[0]//'') unless $dtx;
  # tables + fields from documenttype
  my @tables;
  if($dtx=~/<attribute-member[^>]*tableName="([^"]*)"[^>]*>(.*)<\/attribute-member>/s){
    my ($ht,$body)=($1,$2); my @kids;
    while($body=~/<attributes\s[^>]*?\sname="([^"]*)"[^>]*?tableName="([^"]*)"[^>]*>(.*?)<\/attributes>/gs){ push @kids,[$1,$2,$3] }
    (my $headbody=$body)=~s/<attributes\s.*?<\/attributes>//gs;
    push @tables,['(หัวเอกสาร)',$ht,$headbody]; push @tables,@kids;
  }
  # captions from all webinterface files of this doc
  my (%scr,@scr);
  my %cap; for my $wf (grep { -f } (glob("$WI/WEB-INF/jsp/$folder/*/*/*-webinterface.xml"), glob("$WI/WEB-INF/jsp/$folder/*/*/*/*-webinterface.xml"))){
    my $x=slurp($wf); while($x=~/<script(\s[^>]*)?type\s*=\s*"text"[^>]*>(.*?)<\/script>/gs){ my $c=dec($2); $c=~s/^\s+|\s+$//g; next unless $c=~/function/; next if $scr{$c}++; push @scr,$c } while($x=~/<pattern\s([^>]*)>/g){ my $a=$1; my %h; while($a=~/([\w-]+)="([^"]*)"/g){$h{$1}=dec($2)} my $f=lc($h{field}//''); next unless $f;
      for my $k (qw(fieldcaption fieldcaption_L2 fieldformat isrequire validate optiondata html-onblur-event)){ next unless defined $h{$k} && $h{$k} ne ''; $cap{$f}{$k}//= $h{$k} } } }
  my @L; my $thai=$menu{lc $folder}//'-';
  push @L,"# $name — $thai","";
  push @L,"| รายการ | ค่า |","|---|---|";
  push @L,"| ชนิด (model-type) | $mt |","| controller (EJB facade) | $ctl |","| โมดูล | $mod |","| ตารางหลัก | `$main` (UAT ~".($trow{lc $main}//'-')." แถว) |";
  push @L,"| รุ่นย่อย (businessdocumentextend) | ".join(", ",@{$var{$name}//[]})." |" if $var{$name};
  push @L,"| ใช้ใน BP | ".join(", ",sort keys %{$bpuse{lc $name}//{}})." |" if $bpuse{lc $name};
  push @L,"";
  push @L,"## ฟิลด์และคอลัมน์ DB","","คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า","";
  for my $t (@tables){ my ($tn,$tbl,$body)=@$t; my %dbc=map { (lc $_->{name}=>$_) } @{$col{lc $tbl}//[]}; my %seen;
    push @L,"### $tn — `$tbl` (UAT ~".($trow{lc $tbl}//'ไม่มีตาราง')." แถว)","","| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |","|---|---|---|---|---|---|---|---|---|---|";
    while($body=~/<attribute\s([^>]*)>([^<]*)<\/attribute>/g){ my $a=$1; my %h; while($a=~/([\w-]+)="([^"]*)"/g){$h{$1}=$2} my $f=$h{name}//next; $seen{lc $f}=1;
      my $c=$dbc{lc $f}; my $cp=$cap{lc $f}//{};
      my $capt=join(" / ",grep {defined && $_ ne ''} $cp->{fieldcaption},(($cp->{fieldcaption_L2}//"") eq "txNo" ? undef : $cp->{fieldcaption_L2}));
      my $opt=join(" ; ",grep {defined && $_ ne ''} ($cp->{optiondata}?"opt: ".cut($cp->{optiondata},140):undef),(($cp->{"html-onblur-event"}//"") !~ /^\s*(recal\('[^']*'\);?\s*)?$/ ?"onblur: ".cut($cp->{'html-onblur-event'},140):undef),($cp->{validate}?"validate: ".$cp->{validate}:undef),($h{default}?"default: $h{default}":undef));
      push @L,"| ".join(" | ",map {esc($_)} $f,jt($h{'data-type'}),($c?$c->{type}:'(ไม่มีคอลัมน์)'),($c?$c->{null}:''),($c?cut($c->{def},30):''),($c?$c->{key}:''),$capt,$cp->{fieldformat}//'',(($h{isrequire}//'') eq 'true' || ($cp->{isrequire}//'') eq 'true' ?'Y':''),$opt)." |" }
    my @extra=grep { !$seen{lc $_->{name}} } @{$col{lc $tbl}//[]};
    push @L,"","คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: ".join(", ",map {"`$_->{name}` $_->{type}"} @extra) if @extra;
    my $ix=$idx{lc $tbl}; if($ix){ my @i=map { my $n=$_; ($ix->{"\0u$n"} eq '0'?'UNIQUE ':'')."$n(".join(",",@{$ix->{$n}}).")" } sort grep {!/^\0/} keys %$ix; push @L,"","index: ".join(" · ",@i) }
    push @L,"";
  }
  if(@scr){ push @L,"## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)","","`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`",""; push @L,"```js",join("\n\n",@scr),"```","" }
  # states / tasks
  my $bd=slurp("$W/businessdocument/$folder/$name.xml");
  if($bd){ my @st=$bd=~/<state name="([^"]*)"/g; my @tk; while($bd=~/<task\s([^>]*)\/?>/g){ my $a=$1; my ($n)=$a=~/name="([^"]*)"/; my ($f)=$a=~/facade="([^"]*)"/; push @tk,"$n".($f && $f ne $ctl?"($f)":"") }
    push @L,"## สถานะและ action (businessdocument)","","- สถานะ: ".join(", ",@st),"- task: ".join(", ",@tk),"" }
  # extension / variants
  my $ex=slurp("$W/businessdocumentextend/$folder/$name.xml");
  if($ex){ my $r=cx($ex); $r=join("\n",grep { !/^\s*(state|task) /} split /\n/,$r);
    push @L,"## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)","","ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag","","```",$r,"```","" }
  # lookups
  my @lk=sort glob("$W/lookupdocument/${name}_*.xml");
  if(@lk){ push @L,"## lookup (lookupdocument) — การเติมค่าเมื่อเลือกข้อมูลอ้างอิง",""; for my $f (@lk){ (my $n=$f)=~s{.*/}{}; push @L,"### $n","","```",cx(slurp($f)),"```","" } }
  # mappings into
  push @L,"## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้","",join(", ",map {"`$_`"} sort @{$mapin{lc $name}}),"","(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)","" if $mapin{lc $name};
  # print forms
  my @jr=sort(grep { -f } glob("$WI/WEB-INF/jsp/$folder/{form,report}/*/*/*.jrxml"), glob("$WI/WEB-INF/jsp/$folder/{form,report}/*/*.jrxml"));
  if(@jr){ push @L,"## แบบฟอร์มพิมพ์ (jrxml)",""; my %done;
    for my $f (@jr){ (my $rel=$f)=~s{^\Q$WI\E/}{}; my $x=slurp($f); my ($q)=$x=~/<queryString[^>]*>(.*?)<\/queryString>/s; $q=dec($q//''); $q=~s/^\s*<!\[CDATA\[|\]\]>\s*$//g; $q=~s/^\s+|\s+$//g;
      my @p=$x=~/<parameter name="([^"]+)"/g; my @fl=$x=~/<field name="([^"]+)"/g;
      push @L,"### `$rel`","","- parameters: ".join(", ",@p),"- fields: ".join(", ",@fl);
      if($q ne ''){ my $key=$q; if($done{$key}){ push @L,"- query: เหมือน `$done{$key}`","" ; next } $done{$key}=$rel; push @L,"","```sql",$q,"```","" } else { push @L,"" } } }
  my $dir="$OUT/$mod"; mkdir "$K/references/spec"; mkdir $OUT; mkdir $dir;
  open my $o,'>:utf8',"$dir/$name.md" or die "$dir/$name.md: $!"; print $o join("\n",@L),"\n"; close $o;
  $count{$mod}++; push @index,[$mod,$name,$mt,$thai];
}
open my $ix,'>:utf8',"$OUT/INDEX.md"; print $ix "# ดัชนีการ์ดเอกสาร (".scalar(@index)." ชนิด)\n\nเปิดไฟล์ `documents/<โมดูล>/<ชื่อเอกสาร>.md`\n\n| โมดูล | เอกสาร | ชนิด | ชื่อในเมนู |\n|---|---|---|---|\n";
print $ix "| $_->[0] | [$_->[1]]($_->[0]/$_->[1].md) | $_->[2] | ".esc($_->[3])." |\n" for sort { $a->[0] cmp $b->[0] || $a->[1] cmp $b->[1] } @index; close $ix;
print "$_ $count{$_}\n" for sort keys %count;
