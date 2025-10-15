const express = require('express');
const path = require('path');
const app = express();

app.use(express.urlencoded({extended:true}));
app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));

let bookings = [];
let ticket_no = 1;

let events = {
    "concert" : 1200,
    "workshop" : 800,
    "seminar" : 500,
    "play" : 700
}

app.get('/',function(req,res){
    res.render('index');
});


app.post('/book',function(req,res){
    const {event_name,edate,no_tickets} = req.body;

    if(!event_name || !edate || !no_tickets)
    {
        res.send("Error : Please Enter all the details...");
    }


    let tickets = parseInt(no_tickets);
    if(tickets <= 0 )
    {
        res.send("Error : please enter no of tickets greater than zero");
    }

    let total = no_tickets * events[event_name];

    let booking = {
        ticket_no : ticket_no++,
        ename : event_name,
        date : edate,
        ntickets : no_tickets,
        total : total
    }


    bookings.push(booking);

    res.redirect(`/receipt/${booking.ticket_no}`);

});

app.get('/receipt/:ticket_no',function(req,res){
    let ticket_no = parseInt(req.params.ticket_no);

    let booking = bookings.find(b => b.ticket_no === ticket_no);
    if(booking)
    {
        res.render('receipt',{booking : booking})
    }
    else
    {
        res.send("Booking not found...!");
    }
});

app.listen(8000,function(req,res){
    console.log('http://localhost:8000/');
});