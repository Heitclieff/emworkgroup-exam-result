จงออกแบบ REST API และ Database Schema สำหรับระบบ "แก้ไขเงินเดือนย้อนหลัง" โดย:

แสดง Table Schema ที่รองรับ Audit Trail (เก็บค่าเก่า, ค่าใหม่, ใครแก้, เมื่อไหร่)

อธิบายกลไกป้องกันไม่ให้พนักงาน IT แอบแก้เงินเดือนตัวเองใน Database โดยไม่ผ่านระบบ

1. กำหนดสิทธิในการเข้าถึงฐานข้อมูล เพื่อไม่ให้พนักงานเข้าไปแก้ไขได้
2. encrypt เงินเดือนเป็นภาษาต่างด้าว พนักงานจะไม่รู้ว่าเงินเดือนตัวเองเท่าไหร่และแก้ไขไม่ได้ด้วย

Table Audit Trail Entities

1. audit_id
2. emp_id,
3. user_id,
4. amount,
5. old_balance
6. created_at
7. updated_at

Table Employees Entities

1. emp_id
2. name
3. salary
4. created_at
5. updated_at

---

## 3. แผนภาพแสดงความสัมพันธ์ฐานข้อมูล (ERD Diagram)

### ASCII ERD

```text
+-----------------------+              +-----------------------+
|       employees       |              |      audit_trail      |
+-----------------------+              +-----------------------+
| emp_id (PK)           | <----------+ | audit_id (PK)         |
| name                  |            +-| emp_id (FK)           |
| salary / balance      | <------------| user_id (FK)          |
| created_at            |              | amount                |
| updated_at            |              | old_balance           |
+-----------------------+              | created_at            |
                                       | updated_at            |
                                       +-----------------------+
```
