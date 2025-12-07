const { log } = require('console');
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const http = require('http');
const server = http.createServer(app);
const {Server} = require('socket.io');
const io = new Server(server);


app.set ('view engine','ejs');
app.use(express.static('./public'));

app.use(express.json())
app.use(express.urlencoded({extended :true}));

app.get('/',(req,res)=>{
    res.render('index')
})
let socketsConnected = new Set();
io.on('connection', (socket) => {
  onconnected(socket);

  function onconnected(socket){
    console.log("user connected",socket.id);
    socketsConnected.add(socket.id);

    io.emit('clients-total',socketsConnected.size)
  
  socket.on('disconnect',()=>{
    console.log('Socket dissconnected',socket.id);
    socketsConnected.delete(socket.id)
    io.emit('clients-total',socketsConnected.size)
  })
  socket.on('message',(data)=>{
    console.log(data);
    
    socket.broadcast.emit('chat-message',data)
  })
  }
socket.on('message',(msg)=>{
io.emit('message',msg)

})
});

server.listen(PORT,()=>{
console.log("hogia connect");

})