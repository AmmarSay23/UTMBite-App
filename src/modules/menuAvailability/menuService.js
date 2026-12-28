// Module 2: Menu & Availability (Houda Maham - A24MJ4018)
export function validateMenuItem({ itemName, price, category }) {
  if (!itemName || !itemName.trim()) return 'Item name is required.';
  if (Number.isNaN(Number(price)) || Number(price) <= 0) return 'Price must be greater than 0.';
  if (!category) return 'Category is required.';
  return null;
}

export function createMenuItemRecord(outletID, form) {
  return {
    itemID: 'm-' + Date.now(),
    outletID,
    itemName: form.itemName.trim(),
    description: form.description?.trim() || '',
    price: Number(form.price),
    category: form.category,
    dietaryLabel: form.dietaryLabel || '',
    availability: form.availability || 'available',
    isActive: true,
  };
}
