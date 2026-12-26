function calculateSettlement(depositAmount, hoursLate, hourlyRate, damageCost) {
    const latePenaltyRate = 1.2; // Penalty rate for late hours
    let lateFee = 0;
    if (hoursLate > 0) {
        lateFee = Math.round(hoursLate * hourlyRate * latePenaltyRate);
    }
    const totalDeduction = lateFee + damageCost;
    const refundAmount = Math.max(0, depositAmount - totalDeduction);

    return {
        depositAmount,
        hoursLate,
        damageCost,
        lateFee,
        totalDeduction,
        refundAmount
    };
}

function formatInr(amount) {
    const numericAmount = Number(amount) || 0;
    return `₹${numericAmount.toLocaleString("en-IN")}`;
}

function formatReceipt(customerName, receipt) {
    return `Rentzy Return Settlement Receipt
Customer: ${customerName}
--------------------------------
Deposit Amount: ${formatInr(receipt.depositAmount)}
Hours Late: ${receipt.hoursLate}
Late Fee: ${formatInr(receipt.lateFee)}
Damage Cost: ${formatInr(receipt.damageCost)}
Total Deduction: ${formatInr(receipt.totalDeduction)}
Refund Amount: ${formatInr(receipt.refundAmount)}
--------------------------------`;
}

const sampleReceipt = calculateSettlement(2000, 3, 100, 300);
console.log("Rentzy Return Settlement Receipt:");
console.log(sampleReceipt);
console.log(formatReceipt("Rahul Sharma", sampleReceipt));

module.exports = {
    calculateSettlement,
    formatReceipt
};