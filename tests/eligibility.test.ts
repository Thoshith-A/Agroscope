import assert from "node:assert/strict";
import { getFarmerCategory } from "@/lib/eligibility";
import { done, it } from "./harness";

it("classifies a half-acre holding as marginal", () => {
  assert.equal(getFarmerCategory(0.5), "marginal");
});

it("classifies 2.4 acres as marginal and 2.5 as small", () => {
  assert.equal(getFarmerCategory(2.4), "marginal");
  assert.equal(getFarmerCategory(2.5), "small");
});

it("treats 5 acres as semi-medium, not small", () => {
  assert.equal(getFarmerCategory(4.9), "small");
  assert.equal(getFarmerCategory(5), "semi-medium");
});

it("treats 25 acres as medium and 25.1 as large", () => {
  assert.equal(getFarmerCategory(10), "medium");
  assert.equal(getFarmerCategory(25), "medium");
  assert.equal(getFarmerCategory(25.1), "large");
});

it("classifies 40 acres as large", () => {
  assert.equal(getFarmerCategory(40), "large");
});

done();
