// 1. Basic Object
let user: { name: string; age: number; isActive: boolean } = {
  name: "Alex",
  age: 22,
  isActive: true,
};

// 2. Type Alias: Creates reusable object types
type User = {
  name: string;
  age: number;
  email: string;
};

// 3. Optional Properties (?): Property is not mandatory
type UserInfo = {
  name: string;
  phone?: string;
};

// 4. Readonly: Prevents property reassignment
type Profile = {
  readonly id: number;
  name: string;
};

// 5. Nested Objects: Objects inside other objects
type Customer = {
  name: string;
  address: {
    city: string;
    country: string;
  };
};

// 6. Index Signature: Allows dynamic property names
type Scores = {
  [subject: string]: number;
};

const marks: Scores = {
  maths: 90,
  science: 85,
  english: 88,
};

// 7. Function Properties: Defines methods inside objects
type UserWithMethod = {
  name: string;
  greet: () => void;
};

const person: UserWithMethod = {
  name: "Alex",
  greet() {
    console.log("Hello " + this.name);
  },
};

// 8. Union Types in Objects: Allows multiple possible types
type Result = {
  value: string | number;
};

// 9. Intersection Types (&): Combines multiple object types
type BasicInfo = {
  name: string;
};

type ContactInfo = {
  email: string;
};

type FullUser = BasicInfo & ContactInfo;
