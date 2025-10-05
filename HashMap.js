import LinkedList from "./LinkedList.js";
import util from "node:util"
export default class HashMap {
    constructor(){
        this.capacity = 16;
        this.LOAD_FACTOR = 0.75;
        this.buckets = [];
    }

    hash(key) {
        let hashCode = 0;
      
        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
        }

        return hashCode;
    } 

    set(key,value){
        let hashcode = this.hash(key)

        let index = hashcode % this.capacity

        console.log("Key: " + key)
        console.log("Value: " + value)
        console.log("Index: " + index)
        console.log("Hashcode: " + hashcode)

        if(this.buckets[index] == undefined){
            let linkedList = new LinkedList()
            linkedList.prepend(value,key)
            this.buckets[index] = linkedList
        } else {
            let linkedlist = this.buckets[index];
            console.log(linkedlist)
            if(linkedlist.containsKey(key)){
                let index = linkedlist.findByKey()
                let node = linkedlist.at(index)
                console.log(node)
                node.changeValue = value
                console.log("Duplicate")
            } else {
                linkedlist.append(value,key)
            }
        }

        console.dir(this.buckets,{depth: null})
    }
}