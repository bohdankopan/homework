const person = {
  firstName: "Марія",
  lastName: "Коваленко",
  age: 22,
};

person.email = "maria@example.com";
delete person.age;

console.log(person);