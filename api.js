const express = require("express");
const { fork } = require("child_process");
const os = require("os");

const app = express();
app.use(express.json());

const PORT = 3000;

const workerFiles = ["persegi", "persegi_panjang", "segitiga", "lingkaran"];
const workers = workerFiles.map(() => fork("client.js"));

console.log(`Dibuat ${workers.length} worker untuk pemrosesan`);

app.post("/geometry", (req, res) => {
const { shape, data } = req.body;

if (!shape || !data) {
    return res.status(400).json({
    error: "Harap sertakan 'shape' dan 'data'",
    });
}


let workerIndex;
switch (shape) {
    case "persegi":
    workerIndex = 0;
    break;
    case "persegi_panjang":
    workerIndex = 1;
    break;
    case "segitiga":
    workerIndex = 2;
    break;
    case "lingkaran":
    workerIndex = 3;
    break;
    default:
    return res.status(400).json({ error: "Bentuk tidak dikenali" });
}
const worker = workers[workerIndex];

worker.once("message", (msg) => {
    res.json({
    bentuk: shape,
    data,
    luas: msg.luas,
    });
});

worker.send({ shape, data });
});


app.listen(PORT, () => {
console.log(`API Server berjalan di http://localhost:${PORT}`);
});
