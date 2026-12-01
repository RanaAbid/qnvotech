from pathlib import Path

p = Path(__file__).resolve().parents[1] / "components" / "home" / "HomeScope.tsx"
lines = p.read_text(encoding="utf-8").splitlines(True)
out = []
for line in lines:
    if "hero-systems" in line and "base=" in line:
        out.append('                base="/images/hero-systems"\n')
    else:
        out.append(line)
p.write_text("".join(out), encoding="utf-8")
print([l for l in p.read_text(encoding="utf-8").splitlines() if "hero-systems" in l][0])
