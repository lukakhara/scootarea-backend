// delivery.service.test.ts
import { describe, test, expect } from "@jest/globals";
import { Prisma, type FulfillmentMethod } from "../generated/prisma/client";
import { calculateTotals } from "../helpers/order.pricing";

const { Decimal } = Prisma;

const cases: Array<{
  price: string;
  delivery: FulfillmentMethod;
  fee: string;
  note: string;
}> = [
  { price: "1499.99", delivery: "DELIVERY", fee: "10", note: "just below" },
  { price: "1500.00", delivery: "DELIVERY", fee: "0", note: "on boundary" },
  { price: "1500.01", delivery: "DELIVERY", fee: "0", note: "just above" },
  { price: "1499.99", delivery: "STORE_PICKUP", fee: "0", note: "just below" },
  { price: "1500.00", delivery: "STORE_PICKUP", fee: "0", note: "on boundary" },
  { price: "1500.01", delivery: "STORE_PICKUP", fee: "0", note: "just above" },
];

describe("calculateTotals boundary values", () => {
  test.each(cases)(
    "price $price $delivery ($note) -> fee $fee",
    ({ price, delivery, fee }) => {
      const result = calculateTotals(new Decimal(price), delivery);
      const expected = new Decimal(price).plus(fee);

      expect(new Decimal(result.totalPrice).toFixed(2)).toBe(
        expected.toFixed(2),
      );
    },
  );
});
