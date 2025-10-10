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

        if (index < 0 || index >= this.capacity) {
            throw new Error("Trying to access index out of bounds" + index);
        }
        
        if (this.length() / this.capacity > this.LOAD_FACTOR){
            console.log("Resize Needed")
            console.log("Current length: " + this.length())

            const entries = this.entries()

            this.capacity = this.capacity * 2
            this.clear()
            entries.forEach(element => {
                let key = element[0];
                let value = element[1]

                this.set(key,value)
            })

        }

        //console.log("Key: " + key)
        //console.log("Value: " + value)
        //console.log("Index: " + index)
        //console.log("Hashcode: " + hashcode)

        if(this.buckets[index] == undefined){
            let linkedList = new LinkedList()
            linkedList.prepend(value,key)
            this.buckets[index] = linkedList
        } else {
            let linkedlist = this.buckets[index];
            //console.log(linkedlist)
            if(linkedlist.containsKey(key)){
                let index = linkedlist.findByKey()
                let node = linkedlist.at(index)
                //console.log(node)
                node.changeValue = value
                //console.log("Duplicate")
            } else {
                linkedlist.append(value,key)
            }
        }

        //console.dir(this.buckets,{depth: null})
    }

    get(key){
        let hashcode = this.hash(key)
        let index = hashcode % this.capacity

        if (index < 0 || index >= this.capacity) {
            throw new Error("Trying to access index out of bounds" + index);
        }

        let bucket = this.buckets[index]
        if(bucket == undefined){
            return null
        }
        let nodeIndex = bucket.findByKey(key);
        let node = bucket.at(nodeIndex)
        //console.log(node)
    }
    has(key){
        const HASH_CODE = this.hash(key);
        let index = HASH_CODE % this.capacity

        if (index < 0 || index >= this.capacity) {
            throw new Error("Trying to access index out of bounds" + index);
        }

        if (this.buckets[index] == undefined || this.buckets[index].containsKey(key) == false){
            return false
        }
        return true
    }
    remove(key){
        if (this.has(key) == false){
            return false
        }

        let hashcode = this.hash(key)
        let bucketIndex = hashcode % this.capacity
        let bucket = this.buckets[bucketIndex]
        
        let nodeIndex = bucket.findByKey(key)
        bucket.removeAt(nodeIndex)
        return true
    }
    length(){
        let totalbuckets = 0;
        this.buckets.forEach(element => {
            totalbuckets += element.size()
        });
        console.log(totalbuckets)
        return totalbuckets
    }
    clear(){
        this.buckets = []
    }
    keys(){
        const totalKeys = [];
        this.buckets.forEach(bucket => {
            let keys = bucket.allKeys()
            totalKeys.push(...keys)
        });
        return totalKeys
    }
    values(){
        const totalValues = [];
        this.buckets.forEach(bucket => {
            let values = bucket.allValues()
            totalValues.push(...values)
        });
        return totalValues
    }
    entries(){
        const totalPairs = [];
        this.buckets.forEach(bucket =>{
            let pairs = bucket.keyValuePairs()
            pairs.forEach(pair => {
                totalPairs.push(pair)
            })
        })
        return totalPairs
    }
    log(){
        console.dir(this.buckets,{depth: null})
    }
}