const mqtt = require('mqtt');

const sub = mqtt.connect('mqtt://localhost:9000');

sub.on("connect", () => {
    console.log("Suscrito al broker MQTT");
    sub.subscribe("topic_test");
})
sub.on("message", (topic, message) => {
    console.log(message.toString());
});