// email validate karne ka function
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// password validate karo - minimum 6 characters
const isValidPassword = (password) => {
  return password && password.length >= 6;
};

// frequency validate karo
const isValidFrequency = (frequency) => {
  return frequency === 'daily' || frequency === 'weekly';
};

module.exports = {
  isValidEmail,
  isValidPassword,
  isValidFrequency
};
