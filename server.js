const express = require('express');
const db = require('./db');

const app = express();

app.use(express.json());



app.post('/students/add',(req,res)=>{

    const {name, className} = req.body;

    const sql = 'INSERT INTO students(name,class_name) VALUES(?,?)';

    db.query(sql,[name,className],(err,result)=>{

        if(err){
            res.send(err);
        }else{
            res.send('student added');
        }

    });

});


app.get('/students',(req,res)=>{

    const sql = 'SELECT * FROM students';

    db.query(sql,(err,result)=>{

        if(err){
            res.send(err);
        }else{
            res.send(result);
        }

    });

});


app.put('/students/update/:id',(req,res)=>{

    const id = req.params.id;

    const {name,className} = req.body;

    const sql = 'UPDATE students SET name=?, class_name=? WHERE id=?';

    db.query(sql,[name,className,id],(err,result)=>{

        if(err){
            res.send(err);
        }else{
            res.send('student updated');
        }

    });

});



app.delete('/students/delete/:id',(req,res)=>{

    const id = req.params.id;

    const sql = 'DELETE FROM students WHERE id=?';

    db.query(sql,[id],(err,result)=>{

        if(err){
            res.send(err);
        }else{
            res.send('student deleted');
        }

    });

});



app.post('/attendance/add',(req,res)=>{

    const {student_id,status,date} = req.body;

    const sql = `
    INSERT INTO attendance(student_id,status,date)
    VALUES(?,?,?)
    `;

    db.query(sql,[student_id,status,date],(err,result)=>{

        if(err){
            res.send(err);
        }else{
            res.send('attendance recorded');
        }

    });

});



app.get('/attendance',(req,res)=>{

    const sql = `
    SELECT students.name,
           attendance.status,
           attendance.date
    FROM attendance
    JOIN students
    ON attendance.student_id = students.id
    `;

    db.query(sql,(err,result)=>{

        if(err){
            res.send(err);
        }else{
            res.send(result);
        }

    });

});


app.listen(3000,()=>{
    console.log('server running on port 3000');
});