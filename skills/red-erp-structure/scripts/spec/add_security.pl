use strict; use warnings; use utf8; binmode STDOUT,':utf8';
my ($SP,$K)=@ARGV; require "$SP/lib.pl";
my $C="$SP/ear233/conf/red"; my $P="$K/references/spec/processes";
my %card; for my $f (glob "$P/*/*.md"){ (my $n=$f)=~s{.*/}{}; $n=~s/\.md$//; $card{lc $n}=$f }
my %sec;
for my $spec (['security/workflowsecurity','สิทธิ์ทำแต่ละขั้น (workflowsecurity)'],['security/undoworkflowsecurity','สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity)'],['util/approvebranchinfo','สายอนุมัติ (approvebranchinfo)']){
  my ($d,$title)=@$spec;
  for my $f (sort glob("$C/$d/*.xml")){ (my $n=$f)=~s{.*/}{}; (my $bp=$n)=~s/\.(xml|obp)$//; my $x=slurp($f);
    my @lines;
    # business-process constraints: type, roles, flows
    while($x=~/<business-process-security-constrain[^>]*>(.*?)<\/business-process-security-constrain>/gs){ my $b=$1;
      while($b=~/<security-type\s+type="([^"]*)"\s*>(.*?)<\/security-type>/gs){ my ($t,$s)=($1,$2); my @r=map{dec($_)} $s=~/<role>([^<]*)<\/role>/g; my @fl=$s=~/<flow-id>([^<]*)<\/flow-id>/g;
        my ($bpn)=$s=~/<business-process\s+name="([^"]*)"/; push @lines,"- $t: roles ".join(', ',map{"`$_`"}@r).(@fl?" → flow ".join(',',@fl):'').(($bpn//$bp) ne $bp?" (BP $bpn)":'') } }
    if(!@lines){ my $c=cx($x); next if $c!~/\S/ || $x=~/<flows\/>/ && $x!~/<flow\b[^s]/; push @lines,"```",$c,"```" }
    next unless @lines; push @{$sec{lc $bp}},["### $title — `$n`",@lines] } }
my ($done,$miss)=(0,0); my @orphan;
for my $bp (sort keys %sec){ my $f=$card{$bp}; if(!$f){ $miss++; push @orphan,$bp; next }
  my $t=slurp($f); $t=~s/\n## สิทธิ์และสายอนุมัติ.*\z//s;
  open my $o,'>:utf8',$f or die; print $o $t; print $o "\n## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)\n\n"; for my $s (@{$sec{$bp}}){ print $o join("\n",@$s),"\n\n" } close $o; $done++ }
if(@orphan){ open my $o,">:utf8","$P/_security-orphans.md" or die; print $o "# สิทธิ์/สายอนุมัติของ BP ที่ไม่มีการ์ด (BP เก่าหรือถูกลบจาก businessprocess แล้ว)\n\nไฟล์ security ที่ยังค้างอยู่ใน conf/red โดยไม่มี BP ชื่อเดียวกันใน workflow/businessprocess บน 233 — เก็บไว้อ้างอิงชื่อ role/flow เท่านั้น ระบบใหม่ไม่ต้องสร้างตาม\n\n"; for my $bp (@orphan){ print $o "## $bp\n\n"; for my $s (@{$sec{$bp}}){ print $o join("\n",@$s),"\n\n" } } close $o }
print "cards updated $done; security files without a BP card $miss\n"; print join(' ',@orphan[0..($#orphan<40?$#orphan:40)]),"\n";
