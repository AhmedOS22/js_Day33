/*
  - Map Data Type
  Syntax: new Map(Iterable With Key/Value)
  -- Map vs Object
  --
  ------ Map => Does Not Contain Key By Default
  ------ Object => Has Default Keys
  --
  ------ Map => Key Can Be Anything [Function, Object, Any Primitive Data Types]
  ------ Object => String Or Symbol
  --
  ------ Map => Ordered By Insertion
  ------ Object => Not 100% Till Now
  --
  ------ Map => Get Items By Size
  ------ Object => Need To Do Manually
  --
  ------ Map => Can Be Directly Iterated
  ------ Object => Not Directly And Need To Use Object.keys() And So On
  --
  ------ Map => Better Performance When Add Or Remove Data
  ------ Object => Low Performance When Comparing To Map
*/


// let myObject = {};
// let myEmptyObject = Object.create(null);
// let MyMap = new Map();

// console.log(myObject)
// console.log(myEmptyObject)
// console.log(MyMap)

// let myNewObject = {
//     10 : "number",
//     "10" : "string",
// }
// console.log(myNewObject[10])

// let myNewMap = new Map();
// myNewMap.set(10,"number");
// myNewMap.set("10","string");
// myNewMap.set(true,"Boolean");
// myNewMap.set({a:1,b:"2"},"object");
// myNewMap.set(function dosomething(){},"function");

// console.log(myNewMap.get(10))
// console.log(myNewMap.get("10"))

/*
  - Map Data Type
  Methods
  --- set
  --- get
  --- delete
  --- clear
  --- has

  Properties
  --- size
*/
// let myMap = new Map([
//     ["name" , "ahmed"],
//     ["age" , 21],
//     [10, "osama"]
// ]);
// myMap.set(false,"Bollean");

// myMap.delete("age");
// myMap.clear();
// console.log(myMap.delete("age"));

// console.log(myMap.has("age"))

// console.log(myMap.get("name"));
// console.log(myMap.get("age"));
// console.log(myMap.get(10));
// console.log(myMap.get(false));                

/*
  - Map vs WeakMap
  "
    WeakMap Allows Garbage Collector To Do Its Task But Not Map.
  "
  --
  Map     => Key Can Be Anything
  WeakMap => Key Can Be Object Only
  --
*/

// let mapUser = {theName : "Elzero"};
// let myMap = new Map();
// myMap.set(mapUser,"object value");

// mapUser = null;
// console.log(mapUser);

// let wMapUser = {theName : "Elzero"};
// let wMap = new WeakMap();

// wMap.set(wMapUser,"object value");
// wMapUser = null;

// console.log(wMap)