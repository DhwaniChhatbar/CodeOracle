from utils import calculate_total
from database import save_order

def process_order(items):
    total = calculate_total(items)
    save_order(total)
    return total

if __name__ == "__main__":
    items = [100, 200, 50]
    print(process_order(items))
