// Énoncé

// Tu as une liste d’utilisatrices :

// [
//   { name: "Lina", age: 22, active: true },
//   { name: "Sarah", age: 17, active: true },
//   { name: "Emma", age: 30, active: false }
// ]
// Écris getActiveAdults(users) qui retourne uniquement :

// les utilisatrices actives

// majeures (age >= 18)

function getActiveAdults1(array) {
  let newArray = [];

  for (let i = 0; i < array.length; i++) {
    if (array[i].age >= 18 && array[i].active == true) {
      newArray.push(array[i]);
    }
  }

  return newArray;
}

const listPeople1 = [
  { name: "Lina", age: 22, active: true },
  { name: "Sarah", age: 17, active: true },
  { name: "Emma", age: 30, active: false },
  { name: "Jeanne", age: 12, active: false },
  { name: "Lucie", age: 32, active: false },
  { name: "Gaultier", age: 15, active: true },
];

console.log(getActiveAdults(listPeople1));

function getActiveAdults(array) {
  const result = array.filter((i) => i.age >= 18 && i.active == true);

  return result;
}

const listPeople = [
  { name: "Lina", age: 22, active: true },
  { name: "Sarah", age: 17, active: true },
  { name: "Emma", age: 30, active: false },
  { name: "Jeanne", age: 12, active: false },
  { name: "Lucie", age: 32, active: false },
  { name: "Gaultier", age: 15, active: true },
];

console.log(getActiveAdults(listPeople));
