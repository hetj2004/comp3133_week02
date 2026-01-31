const { expect } = require("chai");
const calc = require("../app/calculator");

describe("Calculator Test Suite", () => {

  it("PASS: add(5,2) should return 7", () => {
    expect(calc.add(5, 2)).to.equal(7);
  });

  it("FAIL: add(5,2) should return 8", () => {
    expect(calc.add(5, 2)).to.equal(8);
  });

  it("PASS: sub(5,2) should return 3", () => {
    expect(calc.sub(5, 2)).to.equal(3);
  });

  it("FAIL: sub(5,2) should return 5", () => {
    expect(calc.sub(5, 2)).to.equal(5);
  });

  it("PASS: mul(5,2) should return 10", () => {
    expect(calc.mul(5, 2)).to.equal(10);
  });

  it("FAIL: mul(5,2) should return 12", () => {
    expect(calc.mul(5, 2)).to.equal(12);
  });

  it("PASS: div(10,2) should return 5", () => {
    expect(calc.div(10, 2)).to.equal(5);
  });

  it("FAIL: div(10,2) should return 2", () => {
    expect(calc.div(10, 2)).to.equal(2);
  });

});