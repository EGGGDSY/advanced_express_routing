import { customers } from "../data/customers.js";

// helper function to calculate age from birthday
const calculateAge = (birthday) => {
  const birthDate = new Date(birthday);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
};

export const getCustomers = (req, res) => {
  let result = [...customers];
  const { gender, age, dateFrom, dateTo } = req.query;

  // filter by gender
  if (gender) {
    result = result.filter(
      c => c.gender.toLowerCase() === gender.toLowerCase()
    );
  }

  // filter by exact age (calculated from birthday)
  if (age) {
    result = result.filter(c => calculateAge(c.birthday) === parseInt(age));
  }

  // filter by createdAt date range
  if (dateFrom && dateTo) {
    const from = new Date(dateFrom);
    const to = new Date(dateTo);
    result = result.filter(c => {
      const created = new Date(c.createdAt);
      return created >= from && created <= to;
    });
  }

  res.json(result);
};
