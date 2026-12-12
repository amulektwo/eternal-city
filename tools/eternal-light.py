"""Compare matched captures from refinement-views.py. Requires Pillow."""
from pathlib import Path
from PIL import Image
import json
import sys

def levels(path):
    with Image.open(path) as image:
        bins = image.convert("L").histogram()
        count = sum(bins)
        def percentile(p):
            return next(i for i in range(256) if sum(bins[:i+1]) >= count*p)
        return dict(size=image.size, p05=percentile(.05), median=percentile(.5),
                    p95=percentile(.95), bright_pct=round(100*sum(bins[248:])/count, 3))

def compare(before, after):
    review = []
    views = {}
    for name in "rampart court deck altar gold hall street sea bridge gateway sanctuary".split():
        a, b = (levels(d / (name+".png")) for d in (before, after))
        if a["size"] != b["size"]:
            raise ValueError("Use identical viewport sizes")
        if (b["p05"] < a["p05"]-5 or b["median"] < a["median"]-5 or
                b["bright_pct"] > a["bright_pct"]+.5):
            review.append(name)
        views[name] = dict(before=a, after=b)
    return dict(review=review, views=views)

if __name__ == "__main__":
    result = compare(Path(sys.argv[1]), Path(sys.argv[2]))
    print(json.dumps(result, indent=2))
    sys.exit(int(bool(result["review"])))
