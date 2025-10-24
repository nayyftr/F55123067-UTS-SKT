const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");

const packageDef = protoLoader.loadSync("bangun.proto", {});
const grpcObject = grpc.loadPackageDefinition(packageDef);
const client = new grpcObject.bangundatar.BangunDatarService(
"localhost:50051",
grpc.credentials.createInsecure()
);

process.on("message", (msg) => {
const { shape, data } = msg;

switch (shape) {
    case "persegi":
    client.HitungLuasPersegi(data, (err, response) => {
        process.send({ shape, luas: response.luas });
    });
    break;

    case "persegi_panjang":
    client.HitungLuasPersegiPanjang(data, (err, response) => {
        process.send({ shape, luas: response.luas });
    });
    break;

    case "segitiga":
    client.HitungLuasSegitiga(data, (err, response) => {
        process.send({ shape, luas: response.luas });
    });
    break;

    case "lingkaran":
    client.HitungLuasLingkaran(data, (err, response) => {
        process.send({ shape, luas: response.luas });
    });
    break;

    default:
    process.send({ error: "Bentuk tidak dikenal" });
}
});
