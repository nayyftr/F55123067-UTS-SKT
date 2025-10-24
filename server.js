const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");

const packageDef = protoLoader.loadSync("bangun.proto", {});
const grpcObject = grpc.loadPackageDefinition(packageDef);
const bangunPackage = grpcObject.bangundatar;

const server = new grpc.Server();

server.addService(bangunPackage.BangunDatarService.service, {
HitungLuasPersegi: (call, callback) => {
    const s = call.request.sisi;
    callback(null, { luas: s * s });
},
HitungLuasPersegiPanjang: (call, callback) => {
    const { panjang, lebar } = call.request;
    callback(null, { luas: panjang * lebar });
},
HitungLuasSegitiga: (call, callback) => {
    const { alas, tinggi } = call.request;
    callback(null, { luas: 0.5 * alas * tinggi });
},
HitungLuasLingkaran: (call, callback) => {
    const { jari_jari } = call.request;
    callback(null, { luas: Math.PI * jari_jari * jari_jari });
},
});

server.bindAsync("0.0.0.0:50051", grpc.ServerCredentials.createInsecure(), () => {
console.log("Server gRPC berjalan di port 50051");
server.start();
});
