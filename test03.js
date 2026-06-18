async function getAuditTrail(empId) { 
    if(!empId) {
        throw new Error('Missing required parameter: empId');
    }

    const result = await db.query(`SELECT * FROM audit_trail WHERE emp_id = ${empId} ORDER BY timestamp DESC`);

    return result;
}

async function createAuditTrail(empId, userId, amount, oldBalance) {

    if(!empId || !userId || amount === undefined) {
        throw new Error('Missing required parameters');
    }
    
    if(typeof empId !== 'number' || typeof userId !== 'number' || typeof amount !== 'number') {

        throw new Error('Invalid parameter types');
    }

    const result = await db.query(`INSERT INTO audit_trail (
        emp_id, 
        user_id, 
        amount, 
        old_balance
        ) VALUES (${empId}, ${userId}, ${amount}, ${oldBalance})`);

    if(!result.ok){
        throw new Error('Failed to create audit trail');
    }
    
    return {    
        statusCode: 200 , 
        message : 'Audit trail created successfully',
        data : result.data
    };
}

async function updateSalary(empId, userId ,amount) {

    if(!empId || amount === undefined) {
        throw new Error('Missing required parameters');
    }

    if(typeof empId !== 'number' || typeof amount !== 'number') {
        throw new Error('Invalid parameter types');
    }

    //get old balance 
    const oldBalanceResult = await db.query(`SELECT balance FROM employees WHERE emp_id = ${empId}`);

    if(!oldBalanceResult.ok || oldBalanceResult.data.length === 0){
        throw new Error('Employee not found');
    }

    const oldBalance = oldBalanceResult.data[0].balance;
    const result = await db.query(`UPDATE employees SET balance = balance + ${amount} WHERE emp_id = ${empId}`);
   
    if(!result.ok){
        throw new Error('Failed to update salary');
    }

    const auditResult = await createAuditTrail(empId, userId, amount , oldBalance, ); 
    
    if(!auditResult.ok){
        throw new Error('Failed to create audit trail');
    }
  
    return { 
        statusCode : 200 , 
        message: 'Salary updated successfully',
        data: result.data
    };
}
