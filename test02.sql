-- ช่วงเวลากะการทำงาน (Shifts)
-- Morning   08:00–16:00
-- Evening   16:00–00:00
-- Night     00:00–08:00 (Query นี้ใช้ดึงข้อมูลสำหรับกะ Night ของวันเป้าหมาย)

SET @target_date = '2026-03-19';

SELECT 
    employee_id, 
    clock_in_time
FROM 
    time_logs
WHERE 
    -- รองรับคนมาสแกนล่วงหน้าก่อนเริ่มกะ Night (00:00-08:00) 1 ชั่วโมง (ดึงข้อมูลตั้งแต่ 23:00 น. ของวันก่อนหน้า)
    clock_in_time >= DATE_SUB(CAST(@target_date AS DATETIME), INTERVAL 1 HOUR)
    
    -- สิ้นสุดกะ Night ที่เวลา 08:00 น. ของวันเป้าหมาย
    AND clock_in_time <= DATE_ADD(CAST(@target_date AS DATETIME), INTERVAL 8 HOUR)
    
    -- เงื่อนไขมาสายของกะ Night: สแกนนิ้วหลังเวลาเริ่มกะ 5 นาที (หลัง 00:05 น. ของวันเป้าหมาย)
    AND clock_in_time > DATE_ADD(CAST(@target_date AS DATETIME), INTERVAL 5 MINUTE);