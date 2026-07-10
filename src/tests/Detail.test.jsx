import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import Detail from "../Pages/Detail";
import axios from "axios";

jest.mock("axios");

test("Detail page renders user details", async () => {

  localStorage.setItem("login", "true");


  axios.get.mockResolvedValue({
    data: {
      id: 1,
      name: "Leanne Graham",
      email: "Sincere@april.biz",
      phone: "1-770-736-8031 x56442",
      website: "hildegard.org",
      company: {
        name: "Romaguera-Crona",
      },
    },
  });

  render(
    <AuthProvider>
      <MemoryRouter initialEntries={["/detail/1"]}>
        <Routes>
          <Route path="/detail/:id" element={<Detail />} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>
  );

  expect(await screen.findByText("Leanne Graham")).toBeInTheDocument();

  expect(
    screen.getByText("Sincere@april.biz")
  ).toBeInTheDocument();

  expect(
    screen.getByText("1-770-736-8031 x56442")
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", { name: /back/i })
  ).toBeInTheDocument();

  localStorage.clear();
});