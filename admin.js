const { Kafka } =require('kafkajs')

const kafka=new Kafka({
    brokers:['http://192.168.1.3'],

});

aync function init(){
   const admin=kafka.admin();
   console.log('Admin connected');
admin.connect();
console.log("Admin Connection Success...");

await admin.createTopics({
    topis: []
    topic:"rider-updated",
    numPartitions: 2,
})
}