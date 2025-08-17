const person1 = {
  name: "Isaac",
  id: 1,
  course: "Information Technology",
  address: {
    city: "Nairobi",
    county: "Nairobi County",
  },
};

const person2 = {
  address: {
    city: "Meru",
    county: "Meru County",
  },
};

// console.log(person1.course);
// console.log(person1.address);

// const { name, course, address } = person1;

// console.log(
//   `I am ${name},\nam taking Bachelors of ${course}, \ni am currently living at ${address.city} city in ${address.county}.`
// );

const person3 = {
  ...person2,
  ...person1,
};

console.log(person3);

