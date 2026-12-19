const users = [
  { name: "Анна", email: "anna@example.com", age: 22 },
  { name: "Богдан", email: "bogdan@example.com", age: 16 },
  { name: "Олена", email: "olena@example.com", age: 27 },
];

for (const { name, email, age } of users) {
  console.log(`Ім'я: ${name}, Email: ${email}, Вік: ${age}`);
}