const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;


// Middleware
app.use(express.urlencoded({ extended: true }));


// Serve HTML, CSS, JS files
app.use(express.static(__dirname));


// Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});


// Register patient
app.post("/register", (req, res) => {

    const { patientName, dateOfAdmission, illnessName } = req.body;


    const patientData =
        `Name: ${patientName}, Date: ${dateOfAdmission}, Illness: ${illnessName}\n`;


    fs.appendFile(
        path.join(__dirname, "patient_registry.txt"),
        patientData,
        (err) => {

            if (err) {
                console.log("File write error:", err);

                return res
                    .status(500)
                    .send("<h3>Internal Server Error</h3>");
            }


            res.send(`
                <div style="
                font-family: Arial;
                text-align:center;
                margin-top:50px;">

                <h2 style="color:#2563eb;">
                ${patientName} Registered Successfully!
                </h2>

                <br>

                <a href="/">
                Register Another Patient
                </a>

                <br><br>

                <a href="/patients">
                View Patients
                </a>

                </div>
            `);

        }
    );

});



// Show patients
app.get("/patients", (req, res) => {


    const filePath = path.join(
        __dirname,
        "patient_registry.txt"
    );


    if (!fs.existsSync(filePath)) {

        return res.send(`

        <h2 style="text-align:center;">
        No Patients Registered Yet
        </h2>

        <a href="/">
        Back
        </a>

        `);

    }



    fs.readFile(filePath, "utf8", (err, data) => {


        if (err) {

            console.log("Read error:", err);

            return res
                .status(500)
                .send("Internal Server Error");

        }



        res.send(`

        <div style="
        font-family:Arial;
        width:600px;
        margin:50px auto;">


        <h1 style="color:#2563eb;">
        Registered Patients
        </h1>


        <hr>


        <pre>
        ${data}
        </pre>


        <a href="/">
        Back To Home
        </a>


        </div>


        `);


    });


});




// Start server

app.listen(PORT, () => {

    console.log(
        `Server running at http://localhost:${PORT}`
    );

});