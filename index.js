import AsyncLock from 'async-lock';
const lock = new AsyncLock();

async function processPayroll(empId, baseSalary, otHours) {

    if(!empId || !baseSalary || otHours === undefined) {
        throw new Error('Missing required parameters');
    }

    if(typeof empId !== 'number' || typeof baseSalary !== 'number' || typeof otHours !== 'number') {
        throw new Error('Invalid parameter types');
    }

    const sso = baseSalary * 0.05;

    // 30 days, in 8 hours, 1.5x free rate
    const otRate = (baseSalary / 30 / 8) * 1.5;

    const gross = baseSalary + (otHours * otRate);

    const net = gross - sso;

    const finalNet = net.toFixed(2);

    await db.query(`UPDATE salaries SET balance = balance + ${finalNet} WHERE emp_id = ${empId}`)

    return finalNet;
}

async function safeProcessPayroll(empId, baseSalary, otHours) {
    return await lock.acquire('payroll', async () => {
        const netPay = await processPayroll(empId, baseSalary, otHours);
        return netPay;
    });
}

async function main() { 
    const result = await Promise.all([
        safeProcessPayroll(123, 28500, 4.5),
        safeProcessPayroll(123, 28500, 3.5),
        safeProcessPayroll(123, 28500, 2.5)
    ])

    console.log(result)
}

await main();