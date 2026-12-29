#!/usr/bin/perl
# Prepend the canonical-host block to a live .htaccess without dropping Passenger lines.
# Perl fallback for upsert-canonical-htaccess.py. Output must match the Python path.
use strict;
use warnings;

my $BEGIN = "# BEGIN QNVO-CANONICAL-HOST";
my $END = "# END QNVO-CANONICAL-HOST";

sub slurp {
    my ($path) = @_;
    return "" unless defined $path && -e $path;
    open my $fh, "<:raw", $path or die "cannot read $path: $!\n";
    local $/;
    my $text = <$fh>;
    close $fh;
    $text = "" unless defined $text;
    $text =~ s/\r\n/\n/g;
    $text =~ s/\r/\n/g;
    return $text;
}

sub spit {
    my ($path, $text) = @_;
    open my $fh, ">:raw", $path or die "cannot write $path: $!\n";
    print {$fh} $text;
    close $fh or die "cannot close $path: $!\n";
}

sub extract_block {
    my ($text, $snippet) = @_;
    if (index($text, $BEGIN) < 0 || index($text, $END) < 0) {
        die "snippet $snippet is missing $BEGIN markers\n";
    }
    my $start = index($text, $BEGIN);
    my $stop = index($text, $END, $start) + length($END);
    my $block = substr($text, $start, $stop - $start);
    $block =~ s/^\s+|\s+$//g;
    return $block . "\n";
}

sub strip_block {
    my ($text) = @_;
    while (index($text, $BEGIN) >= 0 && index($text, $END) >= 0) {
        my $start = index($text, $BEGIN);
        my $stop = index($text, $END, $start) + length($END);
        $text = substr($text, 0, $start) . substr($text, $stop);
    }
    my @lines = $text =~ /.*?(?:\n|\z)/g;
    my @kept;
    my $skip = 0;
    for my $line (@lines) {
        next if $line eq "";
        if ($line =~ /^# QNVO-CANONICAL-HOST/) {
            $skip = 1;
            next;
        }
        if ($skip) {
            my $trim = $line;
            $trim =~ s/^\s+|\s+$//g;
            if ($trim eq "</IfModule>") {
                $skip = 0;
            }
            next;
        }
        push @kept, $line;
    }
    return join("", @kept);
}

my $htaccess = $ARGV[0];
my $snippet = $ARGV[1];
if (!defined $htaccess || !defined $snippet) {
    die "usage: upsert-canonical-htaccess.pl HTACCESS SNIPPET\n";
}

my $block = extract_block(slurp($snippet), $snippet);
my $current = slurp($htaccess);
my $rest = strip_block($current);
$rest =~ s/^\s+//;
spit($htaccess, $block . "\n" . $rest);
my $written = slurp($htaccess);
if (index($written, $BEGIN) != 0) {
    die "$htaccess canonical-host block is missing or not prepended\n";
}
