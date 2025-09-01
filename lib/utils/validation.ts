export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validateRequired(value: string): boolean {
  return value.trim().length > 0;
}

export function validateBudget(budget: string): boolean {
  const budgetRegex = /^\d+(-\d+)?$/;
  return budgetRegex.test(budget.replace(/[,$\s]/g, ""));
}
