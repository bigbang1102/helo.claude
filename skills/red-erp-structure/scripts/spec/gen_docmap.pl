use strict; use warnings; use utf8;
binmode STDOUT, ':utf8';
my ($dir) = @ARGV;
sub dec { my $s=shift; $s=~s/&quot;/"/g; $s=~s/&lt;/</g; $s=~s/&gt;/>/g; $s=~s/&apos;/'/g; $s=~s/&amp;/&/g; $s }
sub esc { my $s=shift; $s=~s/\|/\\|/g; $s=~s/\s+/ /g; $s }
opendir my $dh, $dir or die; my @f = sort grep { /\.xml$/i } readdir $dh;
print "# documentmapping — กฎแปลงเอกสาร → รายการ movement สำหรับลงบัญชี/สต็อก (".scalar(@f)." ไฟล์)\n\n";
print "ที่มา `conf/red/workflow/documentmapping/*.xml` บน 233 — ใช้โดย `Model2ModelUtil.convert(<from>, <to>)` ใน `PostingProcess` (ดู `02-posting-engine.md`)\n";
print "`\$P.{\"MaterialItem[\$\$itemNo].x\"}` = ค่าฟิลด์ x ของแถวที่ \$\$itemNo ในเอกสารต้นทาง (1 แถวต้นทาง → 1 แถว movement)\n\n";
for my $f (@f) {
  open my $fh, '<:raw', "$dir/$f" or die; local $/; my $x = <$fh>; close $fh;
  utf8::decode($x) or do { require Encode; $x = Encode::decode('cp874', $x) };
  my ($from,$to,$type) = ($x =~ /doctype-from="([^"]*)"/ ? $1 : '', $x =~ /doctype-to="([^"]*)"/ ? $1 : '', $x =~ /<business-documents[^>]*\stype="([^"]*)"/ ? $1 : '');
  (my $name=$f) =~ s/\.xml$//i;
  print "## $name\n\nจาก `$from` → `$to` (`$type`)\n\n";
  # strip the <standard> sample block
  $x =~ s/<standard>.*?<\/standard>//s;
  my @blocks = ($x =~ /(<init-attribute\b.*?<\/init-attribute>)/sg);
  for my $b (@blocks) {
    my $bf = $b =~ /businessdocument-from="([^"]*)"/ ? $1 : '';
    my $cond = $b =~ /<condition[^>]*>(.*?)<\/condition>/s ? dec($1) : '';
    print "แหล่ง `$bf`".($cond ne '' ? " — เงื่อนไข `".esc($cond)."`" : '')."\n\n";
    print "| ฟิลด์ movement | ชนิด | สูตร | default |\n|---|---|---|---|\n";
    while ($b =~ /<attribute\b([^>]*)\/?>/g) {
      my $a = $1; my %h; while ($a =~ /([\w-]+)="([^"]*)"/g) { $h{$1}=dec($2) }
      next unless defined $h{'data-to'};
      my $t = $h{'data-type'}//''; $t =~ s/^java\.(lang|sql|util)\.//;
      print "| $h{'data-to'} | $t | `".esc($h{'process-expression'} // $h{'data-from'} // '')."` | ".esc($h{'default-value'}//'')." |\n";
    }
    print "\n";
  }
}
