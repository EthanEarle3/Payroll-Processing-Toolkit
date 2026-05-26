let employees = [
    { name: "John", hourlyRate: 30, hoursWorked: 40 },
    { name: "Joesph", hourlyRate: 25, hoursWorked: 35 },
    { name: "James", hourlyRate: 35, hoursWorked: 45 },
    { name: "Jill", hourlyRate: 28, hoursWorked: 38 },
    { name: "Jane", hourlyRate: 32, hoursWorked: 42 }
];
function calculateBasepay(rate, hours) {
    const regularHours = Math.min(hours, 40);
    return rate * regularHours;
}
function calculateOvertimePay(rate, hours) {
    const overtimeHours = Math.max(0, hours - 40);
    return rate * 1.5 * overtimeHours;
}
function calculateTaxes(grossPay) {
    return grossPay * 0.15;
}
function processPayroll(employee) {
    const basePay = calculateBasepay(employee.hourlyRate, employee.hoursWorked);
    const overtimePay = calculateOvertimePay(employee.hourlyRate, employee.hoursWorked);
    const grossPay = basePay + overtimePay;
    const taxes = calculateTaxes(grossPay);
    const netPay = grossPay - taxes;
    return {
        name: employee.name,
        basePay: basePay.toFixed(2),
        overtimePay: overtimePay.toFixed(2),
        grossPay: grossPay.toFixed(2),
        netPay: netPay.toFixed(2)
    };
}
employees.forEach(employee => {
    const payrollInfo = processPayroll(employee);
    console.log(payrollInfo);
});