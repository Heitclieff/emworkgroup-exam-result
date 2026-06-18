# Database Schema Design for Shift Swapping & Night Shift Allowance

ออกแบบ Database Schema ที่รองรับการ Shift Swapping (สลับกะ) โดยต้องเก็บสถานะการ
Approve จากหัวหน้า และสามารถคำนวณเบี้ยเลี้ยงกะดึกได้ถูกต้องแม้จะมีการแลกงานกัน

```text
+--------------------+
|     employees      |
+--------------------+
| employee_id (PK)   | <---+ (manager_id)
| first_name         | ----|
| last_name          |
| role               |
| manager_id (FK)    |
+--------------------+
         |
         | 1
         |
         | 0..*
+---------------------------+             +-----------------------+
|    employee_schedules     | 0..*      1 |        shifts         |
+---------------------------+-------------|-----------------------|
| schedule_id (PK)          |             | shift_id (PK)         |
| employee_id (FK) ---------|--+          | shift_name            |
| shift_id (FK)             |  |          | start_time            |
| work_date                 |  |          | end_time              |
| original_employee_id (FK) |  |          | is_night_shift        |
| swap_request_id (FK)      |  |          | night_allowance_amount|
| status                    |  |          +-----------------------+
+---------------------------+  |
   |              |            |
   | 1            | 1          |
   |              |            |
   | 0..*         | 0..*       | 1
+---------------------------+  |
|    shift_swap_requests    |  |
+---------------------------+  |
| request_id (PK)           |  |
| requester_employee_id (FK)|  |
| requester_schedule_id (FK)|  |
| receiver_employee_id (FK) |  |
| receiver_schedule_id (FK) |  |
| status                    |  |
| approved_by_id (FK)       |  |
| approved_at               |  |
+---------------------------+  |
                               |
                               | 0..*
                    +--------------------+
                    |  attendance_logs   |
                    +--------------------+
                    | attendance_id (PK) |
                    | employee_id (FK) --+
                    | schedule_id (FK)   |
                    | clock_in           |
                    | clock_out          |
                    +--------------------+
```
