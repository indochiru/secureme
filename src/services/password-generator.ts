export const generatePassword = (
  length: number,
  includeUppercase: boolean,
  includeLowercase: boolean,
  includeDigits: boolean,
  includeSpecialChars: boolean
): string => {
  const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
  const digitChars = '0123456789';
  const specialChars = '!@#$%^&*()_+[]{}|;:,.<>?';

  let charSet = '';
  if (includeUppercase) charSet += uppercaseChars;
  if (includeLowercase) charSet += lowercaseChars;
  if (includeDigits) charSet += digitChars;
  if (includeSpecialChars) charSet += specialChars;

  if (charSet.length === 0) {
    return 'Select at least one character type.';
  }

  let password = '';
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charSet.length);
    password += charSet[randomIndex];
  }

  return password;
};

export const calculatePasswordStrength = (password: string): string => {
  const length = password.length;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasDigits = /\d/.test(password);
  const hasSpecialChars = /[!@#$%^&*()_+[\]{}|;:,.<>?]/.test(password);

  let score = 0;
  if (length >= 8) score++;
  if (length >= 12) score++;
  if (hasUppercase) score++;
  if (hasLowercase) score++;
  if (hasDigits) score++;
  if (hasSpecialChars) score++;

  if (score >= 5) return 'Strong';
  if (score >= 3) return 'Medium';
  return 'Weak';
};

export const generatePassphrase = (wordCount: number, separator: string): string => {
  const words = [
    'apple', 'banana', 'orange', 'grape', 'kiwi', 'melon', 'peach', 'pear',
    'dog', 'cat', 'mouse', 'hamster', 'rabbit', 'turtle', 'fish', 'bird',
    'red', 'green', 'blue', 'yellow', 'purple', 'orange', 'black', 'white',
    'happy', 'sad', 'angry', 'excited', 'bored', 'tired', 'hungry', 'thirsty',
  ];

  let passphrase = '';
  for (let i = 0; i < wordCount; i++) {
    const randomIndex = Math.floor(Math.random() * words.length);
    passphrase += words[randomIndex];
    if (i < wordCount - 1) {
      passphrase += separator;
    }
  }

  return passphrase;
};
