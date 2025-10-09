import Node from "./Node.js";
export default class LinkedList{
    constructor(){
        this.headnode = null
        this.tailnode = null
    }

    //Add value to end of linked list
    append(value,key){
        let node = new Node(value,key)
        if(this.headnode == null){
            this.headnode = node 
        } else {
            let currentnode = this.headnode
            while(currentnode.nextNode){
                currentnode = currentnode.nextNode
            }
            currentnode.nextNode = node
        }
        this.tailnode = node
    }
    //Add value to beginning of linked list
    prepend(value,key){
        let newHeadNode = new Node(value,key,this.headnode)
        this.headnode = newHeadNode
        if(!this.tailnode){
            this.tailnode = newHeadNode
        }
    }

    toString(){
        let string = ""
        let currentnode = this.headnode
        while(currentnode){
            string = string + `(${currentnode.value}) -> `
            currentnode = currentnode.nextNode
        }
        string += null
        return string
    }

    head(){
        return this.headnode
    }

    tail(){
        return this.tailnode
    }

    //Returns the node at a specific index
    at(index){
        let currentnode = this.headnode
        for(let counter = 0; index > counter; counter++){
            if(!currentnode.nextNode){
                console.error("Index out of bounds")
                return
            }
            currentnode = currentnode.nextNode
        }
        return currentnode
    }
    //Returns length of the linked list
    size(){
        let counter = 0 
        let currentnode = this.headnode
        while(currentnode){
            currentnode = currentnode.nextNode
            counter++
        }
        return counter
    }
    //Removes the last element from the list
    pop(){
        let size = this.size()
        let lastNode = this.at(size - 1)
        if(lastNode == this.headnode){
            this.headnode = null
            return
        }
        let secondLastNode = this.at(size - 2)
        secondLastNode.nextNode = null
        this.tailnode = secondLastNode
    }

    //Checks if a node with ther given value exists and then returns a boolean value
    contains(value){
        let currentnode = this.headnode
        while(currentnode){
            if(currentnode.value == value){
                return true
            }
            currentnode = currentnode.nextNode
        }
        return false
    }

    containsKey(key){
        let currentnode = this.headnode
        while(currentnode){
            if(currentnode.key == key){
                return true
            }
            currentnode = currentnode.nextNode
        }
        return false
    }

    //Looks and returns a node with the given value. If none exist return null
    find(value){
        let counter = 0 
        let currentnode = this.headnode
        if(currentnode.value == value){
            return counter
        }
        while(currentnode){
            if (currentnode.value == value){
                return counter
            }
            currentnode = currentnode.nextNode
            counter++
        }
        return null
    }

    findByKey(key){
        let counter = 0 
        let currentnode = this.headnode
        if(currentnode.key == key){
            return counter
        }
        while(currentnode){
            if (currentnode.key == key){
                return counter
            }
            currentnode = currentnode.nextNode
            counter++
        }
        return null
    }


    insertAt(value,key,index){
        console.log(index)
        if(!this.headnode || index == 0){
            console.log(index)
            this.prepend(value)
            return
        }
        if(index == this.size()){
            console.log(index)
            this.append(value)
            return
        }
        if(index > this.size() || 0 > index){
            console.log(index)
            console.error("Index out of bounds")
            return
        }
        if(index <= this.size()){
            console.log(index)
            let oldnode = this.at(index)
            let nodeinfront = this.at(index + 1)
            let node = new Node(value,key,nodeinfront)
            oldnode.nextNode = node
        }
    }

    removeAt(index){
        if(this.at(index) == this.tailnode){
            this.pop()
            return
        }
        if(index == 0){
            if(!at(1)){
                this.headnode = null
                return
            }
            let theNextNode = at(1)
            this.headnode = theNextNode
        }
        let previousnode = this.at(index - 1)
        let nextnode = this.at(index + 1)
        previousnode.nextNode = nextnode
    }

    allKeys(){
        const keys = []
        let currentnode = this.headnode
        while(currentnode){
            keys.push(currentnode.key)
            currentnode = currentnode.nextNode
        }
        return keys
    }

    allValues(){
        const values = []
        let currentnode = this.headnode
        while(currentnode){
            values.push(currentnode.value)
            currentnode = currentnode.nextNode
        }
        return values
    }

    keyValuePairs(){
        const pairs = [];
        let currentnode = this.headnode
        while(currentnode){
            let keyValuePair = [currentnode.key, currentnode.value]
            pairs.push(keyValuePair)
            currentnode = currentnode.nextNode
        }
        return pairs
    }
}
// You need to set previous node nextnode property to appened node.