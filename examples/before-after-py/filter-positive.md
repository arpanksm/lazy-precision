# Python: Filter Positive Amounts

## Before (boilerplate predicate + loop)
```python
def is_positive(value: float) -> bool:
    return value > 0

def positive_amounts(values: list[float]) -> list[float]:
    result: list[float] = []
    for v in values:
        if is_positive(v):
            result.append(v)
    return result
```

## After (lazy-precision)
```python
def positive_amounts(values: list[float]) -> list[float]:
    return [v for v in values if v > 0]
```