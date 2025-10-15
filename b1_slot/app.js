const express = require('express');
const path = require('path');
const app = express();


const PORT = 3000;

app.use(express.urlencoded({extended:true}));
app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));


let bookings = [];
let ticketCounter = 1; 


const eventPrices = {
  'Concert': 1200,
  'Workshop': 800,
  'Seminar': 500,
  'Play': 700
};


app.get('/', (req, res) => {
  res.render('booking-form');
});


app.post('/book', (req, res) => {
  const { eventName, date, numTickets } = req.body;

  // Calculate the total amount
  const ticketPrice = eventPrices[eventName];
  const totalAmount = ticketPrice * parseInt(numTickets);

  // Create a new booking object
  const newBooking = {
    ticketNo: ticketCounter++,
    eventName: eventName,
    date: date,
    numTickets: parseInt(numTickets),
    totalAmount: totalAmount
  };

  // Save the booking to our "database" (the array)
  bookings.push(newBooking);

  // Redirect the user to their receipt
  res.redirect(`/receipt/${newBooking.ticketNo}`);
});

// Route to display the receipt (GET /receipt/:ticketNo)
app.get('/receipt/:ticketNo', (req, res) => {
  const ticketNo = parseInt(req.params.ticketNo);

  // Find the booking with the given ticket number
  const booking = bookings.find(b => b.ticketNo === ticketNo);

  if (booking) {
    // If found, render the receipt template and pass the booking data to it
    res.render('receipt', { booking: booking });
  } else {
    // If not found, send a 404 error
    res.status(404).send('Ticket not found');
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});