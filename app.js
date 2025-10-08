const path = require('path')
const fs = require('fs')
const express = require('express')// express
const app = express()
const PORT = 3000;

const data = require('./myData.json')
// console.log(data)

app.use(express.static(path.join(__dirname, 'public')));// for public directory

// Serve Bootstrap files from node_modules
app.use('/bootstrap', express.static(path.join(__dirname, 'node_modules/bootstrap/dist'))); // for bootstrap



try {
    const filePath = path.join(__dirname, 'myData.json');
    const dataString = fs.readFileSync(filePath, 'utf8');
    const productDataFs = JSON.parse(dataString);
    console.log(`Loaded data using fs.readFileSync. Total Students: ${productDataFs.students.length}`);
} catch (error) {
    console.error('Error loading data using fs:', error.message);
}

// get methos
app.get('/students', (req, res, next) => {
    res.json({
        // source: 'require() method',
        total: data.students.length,
        All_Students: data.students
    })
})

app.get('/studentnames', (req, res) => {
  // 1. Access the 'products' array from the loaded JSON data
  const students = data.students; 

  // 2. Use the Array.prototype.map() method
  //    to transform the array of objects into an array of strings (names).
  const studentNames = students.map(student => student.studentName);

  // 3. Return the array of names
  res.json({
    source: 'myData.json file',
    total: studentNames.length,
    names: studentNames
  });
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

app.get('/services', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'services.html'));
});
app.get('/blog', (req, res) => {
    res.send(`
        <div classname="Container">Hello</div>

        `)

})
// app.get('/about', (req, res) => {
//     res.send(`
//         <h1>About</h1>
//           <button onclick="window.location.href='/'">Home</button>
//         <button onclick="window.location.href='/about'">About</button>
//         <button onclick="window.location.href='/contact'">Contact</button>

//         `)

// })
// app.get('/contact', (req, res) => {
//     res.send(`
//         <h1>Contact</h1>
//          <button onclick="window.location.href='/'">Home</button>
//         <button onclick="window.location.href='/about'">About</button>
//         <button onclick="window.location.href='/contact'">Contact</button>

//         `)

// })

// app.get('/weather', (req, res) => {
//     res.send({
//         forecast: 'It is snowing',
//         location: 'Philadelphia'
//     })
// })


app.listen(PORT, console.log(`Sever is running on PORT:${PORT}`))
//     () => {
//     console.log(`Server is up on port ${PORT}.`)
// }) 
