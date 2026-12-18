#!/usr/bin/perl
# Report spec: per menu report -> filter params, jrxml SQL/params/fields/variables, drilldown + download-excel config from DB
use strict; use warnings; use utf8; binmode STDOUT,':utf8';
my ($OLD,$SP,$K)=@ARGV; require "$SP/lib.pl"; my $Q="$OLD/q"; my $OUT="$K/references/spec/reports"; mkdir $OUT;
my $WI="$SP/w233/redr2_uat/wildfly-30.0.0.Final/standalone/deployments/redjaka.ear/red.war"; my $RD="$WI/reportdefault";
# menu reports
my @menu; { open my $h,'<:utf8',"$Q/s8.out"; <$h>; <$h>; while(<$h>){ chomp; last if /^---ROWS/; my ($rp,$dn,$dn2,$n)=split /\t/,$_,-1; push @menu,[$rp,$dn,$dn2] } }
# DB report config
my (%dx,%dd,@ddh,@dxh); { open my $h,'<:utf8',"$SP/db/rpt.out"; my $blk=0; while(<$h>){ chomp; if(/^###/){$blk++; my $hl=<$h>; chomp $hl; if($blk==1){@ddh=split /\t/,$hl,-1}else{@dxh=split /\t/,$hl,-1} next} next if /^---ROWS/; my @c=split /\t/,$_,-1;
  if($blk==1){ my %r; @r{@ddh}=@c; push @{$dd{lc($r{level1}//'')}},\%r; push @{$dd{lc($r{CODE}//'')}},\%r if ($r{CODE}//'') ne '' } else { my %r; @r{@dxh}=@c; push @{$dx{lc($r{REPORTCODE}//'')}},\%r } } }
sub jr { my $f=shift; my $x=slurp($f); my @L; (my $rel=$f)=~s{^\Q$WI\E/}{};
  my ($q)=$x=~/<queryString[^>]*>(.*?)<\/queryString>/s; $q=dec($q//''); $q=~s/^\s*<!\[CDATA\[|\]\]>\s*$//g; $q=~s/^\s+|\s+$//g;
  my @p; while($x=~/<parameter\s([^>]*?)(\/>|>(.*?)<\/parameter>)/gs){ my ($a,$b)=($1,$3//''); my ($n)=$a=~/name="([^"]+)"/; my ($c)=$a=~/class="([^"]+)"/; my ($d)=$b=~/<defaultValueExpression>(.*?)<\/defaultValueExpression>/s; $d=dec($d//''); $d=~s/<!\[CDATA\[|\]\]>//g; $d=~s/\s+/ /g; push @p,"`$n` ".jt($c//'').($d ne ''?" = `".esc(cut($d,160))."`":"") }
  my @fl=map { $_ } $x=~/<field name="([^"]+)"/g;
  my @v; while($x=~/<variable\s([^>]*)>(.*?)<\/variable>/gs){ my ($a,$b)=($1,$2); my ($n)=$a=~/name="([^"]+)"/; my ($c)=$a=~/calculation="([^"]+)"/; my ($r)=$a=~/resetType="([^"]+)"/; my ($e)=$b=~/<variableExpression>(.*?)<\/variableExpression>/s; $e=dec($e//''); $e=~s/<!\[CDATA\[|\]\]>//g; $e=~s/\s+/ /g; push @v,"`$n` ".($c//'').($r?"/$r":"")." = `".esc(cut($e,200))."`" }
  my @sub=$x=~/<subreportExpression[^>]*>(.*?)<\/subreportExpression>/gs; @sub=map { my $s=dec($_); $s=~s/<!\[CDATA\[|\]\]>//g; $s=~s/\s+/ /g; $s } @sub;
  push @L,"#### `$rel`","";
  push @L,"- parameters: ".join("; ",@p) if @p; push @L,"- fields: ".join(", ",@fl) if @fl; push @L,"- variables (สูตรรวม/คำนวณ): ".join("; ",@v) if @v; push @L,"- subreport: ".join("; ",map {"`".esc($_)."`"} @sub) if @sub;
  push @L,"","```sql",$q,"```" if $q ne ''; return (@L,"") }
my (%bymod,%usedjr,%usedcode);
for my $m (@menu){ my ($rp,$dn,$dn2)=@$m; my $mod=(split m{/},$rp)[0]; (my $dir=$rp)=~s{/[^/]*$}{}; my $jsp="$RD/$rp"; $jsp=~s/\?.*//;
  my ($code)=$dn=~/^([A-Z]+-[A-Z0-9]+-\d+)/; $code//= ''; if($code eq '' && $rp=~m{^([A-Z]+)/([A-Z]+)/(\d+)/(\d+)/}){ $code="$1-$2$3-$4" } my @jspcodes; if(-f $jsp){ my $jx=slurp($jsp); my %s; while($jx=~/["']([A-Za-z0-9_.-]{3,80})["']/g){ my $v=lc $1; push @jspcodes,$v if $dx{$v} && !$s{$v}++ } }
  my @L=("## ".($code||$rp)." — ".esc($dn2||$dn),"","- เมนู: ".esc($dn),"- ไฟล์ filter: `reportdefault/$rp`".(-f $jsp?"":" (ไม่พบไฟล์บน 233)"));
  if(-f $jsp){ my $x=slurp($jsp); my %in; $in{$1}++ while $x=~/<(?:input|select|textarea)[^>]*\bname\s*=\s*["']([^"'<>]+)["']/gi; my @ref=$x=~/([\w\/.-]+\.(?:jasper|jrxml))/g; my %r; @ref=grep {!$r{$_}++} @ref;
    push @L,"- ช่องกรอง (input name): ".join(", ",map {"`$_`"} sort keys %in) if %in; push @L,"- เรียก jasper: ".join(", ",map {"`$_`"} @ref) if @ref;
    my @sql; while($x=~/((?:select|SELECT)\s[^"';]{20,}?\bfrom\b[^"';]{3,})/g){ push @sql,$1 } push @L,"- SQL ในหน้า filter (dropdown/ค่าเริ่มต้น):",map {"  - `".esc(cut($_,300))."`"} @sql[0..($#sql<5?$#sql:5)] if @sql }
  push @L,"";
  my @jr=sort glob("$RD/$dir/*.jrxml"); for my $f (@jr){ $usedjr{$f}=1; push @L,jr($f) }
  my %kk; for my $k (grep { $_ ne '' && !$kk{$_}++ } (lc $code, lc "${code}_drilldown", @jspcodes)){ for my $r (@{$dx{$k}//[]}){ $usedcode{"x$k"}=1; push @L,"#### download excel / grid config (`wfdownloadexcel` REPORTCODE=$r->{REPORTCODE})","";
      push @L,"- $_: `".esc(cut($r->{$_},300))."`" for grep { ($r->{$_}//'') ne '' && !/^(EXPRESSION|MODIFIEDTIMESTAMP)$/ } @dxh; push @L,"","```sql",$r->{EXPRESSION}//'',"```","" } }
  for my $r (@{$dd{lc $code}//[]}){ $usedcode{"d".lc $code}=1; push @L,"#### drilldown config (`wfdrilldownreport` CODE=$r->{CODE} level1=$r->{level1})","",map({"- $_: `".esc(cut($r->{$_},400))."`"} grep { ($r->{$_}//'') ne '' } @ddh),"" }
  push @{$bymod{$mod}},@L }
for my $mod (sort keys %bymod){ open my $o,'>:utf8',"$OUT/$mod.md"; print $o "# รายงานกลุ่ม $mod\n\nจากเมนูจริง (usermenu) + ไฟล์บน 233 (`red.war/reportdefault`) + ตาราง `wfdownloadexcel`/`wfdrilldownreport` (red2) — 2026-12-18\n\n> print อ่าน SQL จาก jrxml, grid/drilldown/download-excel อ่านจาก wfdownloadexcel.EXPRESSION (`<code>_drilldown` = grid, `<code>` = excel)\n\n",join("\n",@{$bymod{$mod}}),"\n"; close $o }
# jrxml under reportdefault not linked from a menu folder, and DB configs not matched
my @uj=sort grep { !$usedjr{$_} } glob("$RD/*/*/*/*/*.jrxml"), glob("$RD/*/*/*.jrxml"), glob("$RD/*/*.jrxml");
open my $o,'>:utf8',"$OUT/_unreferenced.md"; print $o "# jrxml / config รายงานที่ไม่ได้ผูกกับเมนูโดยตรง\n\n## jrxml (".scalar(@uj).")\n\n"; print $o join("\n",jr($_)),"\n" for @uj;
my @ux=sort grep { !$usedcode{"x$_"} && $_ ne '' } keys %dx; print $o "\n## wfdownloadexcel ที่ไม่ตรงกับเมนู (".scalar(@ux).")\n\n"; for my $k (@ux){ for my $r (@{$dx{$k}}){ print $o "### $r->{REPORTCODE} — ".esc($r->{REPORTNAME}//'')."\n\n- PARAMETERFIELDNAME: `".esc($r->{PARAMETERFIELDNAME}//'')."`\n- KEYVALUES: `".esc($r->{KEYVALUES}//'')."`\n\n```sql\n".($r->{EXPRESSION}//'')."\n```\n\n" } } close $o;
print "menu reports ".scalar(@menu).", mods ".join(",",sort keys %bymod).", unref jrxml ".scalar(@uj).", unref excel ".scalar(@ux)."\n";
