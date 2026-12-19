/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  //Write your code here , just console.log
  arr.map((item) => {
    if(item.profession === 'developer'){
      console.log(item)
    }
  })
}

function PrintDeveloperbyForEach() {
  //Write your code here , just console.log
  arr.forEach((item) => {
    if(item.profession === 'developer'){
      console.log(item)
    }
  })

}

function addData() {
  //Write your code here, just console.log
  const newObj = {id:4,name:"susan",age:"20",profession:"intern"}
  arr.push(newObj)
  console.log(arr)
}

function removeAdmin() {
  //Write your code here, just console.log
  arr = arr.filter((employee) => employee.profession !== "admin");
  console.log(arr);
}

function concatenateArray() {
  //Write your code here, just console.log
  const newArr = [
    { id: 5, name: "alice", age: "22", profession: "designer" },
    { id: 6, name: "bob", age: "24", profession: "manager" },
    { id: 7, name: "charlie", age: "21", profession: "tester" },
  ];

  const concatArr = arr.concat(newArr)
  console.log(concatArr)
}