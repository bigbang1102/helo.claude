use strict; use warnings; binmode STDOUT,':utf8'; use File::Find;
my $dir=shift; my @f; find(sub{ push @f,$File::Find::name if /\.xml$/i }, $dir);
print "folder\tname\ttype\tmodel_type\tcontroller\tmain_table\tn_attr\tchild_tables\n";
for my $f (sort @f){ open my $h,'<:raw',$f or next; local $/; my $x=<$h>; close $h; utf8::decode($x);
  my ($fold)= $f=~m{documenttype/([^/]+)/}; $fold//='';
  while($x=~/<red-document\s+([^>]*)>(.*?)<\/red-document>/gs){ my($a,$b)=($1,$2); my %h; while($a=~/([\w-]+)="([^"]*)"/g){$h{$1}=$2}
    my ($c)=$b=~/<controller-name>\s*([^<]*?)\s*</; $c//='';
    my @am; while($b=~/tableName="([^"]+)"/g){ push @am,$1 }
    my $main=shift(@am)//''; my %u; @am=grep{!$u{$_}++}@am;
    my $n=()= $b=~/<attribute\s/g;
    print join("\t",$fold,$h{name}//'',$h{type}//'',$h{'model-type'}//'',$c,$main,$n,join(',',@am)),"\n"; } }
