export default class Node{
    constructor(value = null, key = null, nextNode = null,){
        this.key = key
        this.value = value
        this.nextNode = nextNode
    }
    set changeValue(value){
        this.value = value
    }
}