export interface LoginCase {
  id: string;
  title: string;
  username: string;
  password: string | null; // null means "use the configured valid password"
  error: string;
}

export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}
