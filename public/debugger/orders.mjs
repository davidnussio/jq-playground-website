export const orders = {
  orders: [
    {
      id: "A101",
      status: "paid",
      items: [
        { sku: "Mouse", price: 24, qty: 2 },
        { sku: "Cable", price: 8, qty: 1 },
        { sku: "Stand", price: 30, qty: 2 },
      ],
    },
    { id: "B202", status: "cancelled", items: [{ sku: "Dock", price: 90, qty: 1 }] },
    {
      id: "C303",
      status: "paid",
      items: [
        { sku: "Pen", price: 8, qty: 6 },
        { sku: "Case", price: 12, qty: 0 },
      ],
    },
  ],
};

export const paidItems = `.orders[]
| select(.status == "paid")
| (.id as $id | .items[] | {order: $id, sku, price, qty})
| select(.qty > 0)
| {order, sku, total: (.price * .qty)}
| select(.total >= 40)
| .total`;

export const summary = `.orders
| map(select(.status == "paid"))
| map({id, total: ([.items[] | .price * .qty] | add // 0)})
| sort_by(.total)
| reverse
| .[]`;
