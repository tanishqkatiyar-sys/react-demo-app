import "@testing-library/jest-dom";
import { render, screen } from "./test-utils";
import Mains from "../Pages/Main";
import { getUsers } from "../services/api";

jest.mock("../services/api");

test("Main page renders search box", async () => {

  localStorage.setItem("login", "true");


  getUsers.mockResolvedValue({
    data: [
      {
        id: 1,
        name: "Leanne Graham",
        email: "leanne@example.com",
        phone: "1234567890",
      },
      {
        id: 2,
        name: "Ervin Howell",
        email: "ervin@example.com",
        phone: "9876543210",
      },
    ],
  });

  render(<Mains />);


  const input = await screen.findByPlaceholderText("Search users...");

  expect(input).toBeInTheDocument();


  expect(screen.getByText("Leanne Graham")).toBeInTheDocument();

  localStorage.clear();
});