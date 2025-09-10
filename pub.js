const mqtt = require('mqtt');
// Importa la clase y el parser de la librería
const { SerialPort, ReadlineParser } = require('serialport');

// Abrir el puerto serial
const port = new SerialPort({
  path: 'COM4',       // En Windows: COM4, COM5, etc.
  baudRate: 115200
});

// Parser para leer líneas
const parser = port.pipe(new ReadlineParser({ delimiter: '\n' }));

// Conexión a broker MQTT
const pub = mqtt.connect('mqtt://localhost:9000');

pub.on("connect", () => {
  console.log("Conectado al broker MQTT");

  parser.on("data", (data) => {
    pub.publish("topic_test", data.toString());
  });
});
