import "@testing-library/jest-dom";
import { render, screen } from "./test-utils";
import Login from "../Pages/Login";

test("Login button renders", () => {
  render(<Login />);

  expect(
    screen.getByRole("button", { name: /login/i })
  ).toBeInTheDocument();
});