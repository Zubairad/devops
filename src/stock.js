function calculateRemainingStock(quantity, sold) {
  if (!Number.isInteger(quantity) || !Number.isInteger(sold)) {
    throw new Error('Both quantity and sold must be integers');
  }

  if (quantity < 0 || sold < 0) {
    throw new Error('Both quantity and sold must be non-negative integers');
  }

  if (sold > quantity) {
    throw new Error('Sold cannot exceed quantity');
  }

  return quantity - sold;
}

module.exports = { calculateRemainingStock };
