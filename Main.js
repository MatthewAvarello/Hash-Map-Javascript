console.log("E")
import HashMap from "./HashMap.js";
import LinkedList from "./LinkedList.js";

let hashMap = new HashMap()

hashMap.set("reGg",26)
hashMap.set("face",26)
hashMap.set("wassup", 62)
hashMap.set("name", "Alice");
hashMap.set("age", 30);
hashMap.set("city", "London");
hashMap.set("zipCode", 90210);
hashMap.set("country", "USA");
hashMap.set("year", 2025);
hashMap.set("temperature", 22.5);
hashMap.set("status", "active");
hashMap.set("grade", "A");
hashMap.set("score", 95);
hashMap.set("level", 3);
hashMap.set("username", "user123");
hashMap.set("email", "user@example.com");
hashMap.set("phone", "1234567890");
hashMap.set("itemsInCart", 7);
hashMap.set("membership", "gold");
hashMap.set("productID", 1045);
hashMap.set("discount", 15);
hashMap.set("language", "English");
hashMap.set("face",56)
hashMap.set("version", "1.0.3");
hashMap.log()
hashMap.get("age")
console.log(hashMap.keys())
console.log(hashMap.values())
console.log(hashMap.entries())
console.log(hashMap.has("wassup"))
console.log(hashMap.has("age"))
console.log(hashMap.has("ae"))
console.log(hashMap.has("age"))
hashMap.length()
hashMap.clear()
console.log("cleared")
hashMap.length()
hashMap.set("Newthingy",14)
hashMap.length()

let MyLinkedList = new LinkedList()
MyLinkedList.append("Wassup1","Key1")
MyLinkedList.append("Wassup2","Key2")
MyLinkedList.append("Wassup3","Key3")
console.log(MyLinkedList.toString())
console.log(MyLinkedList.allKeys())