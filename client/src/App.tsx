
import {Container, Stack} from "@chakra-ui/react";
import NavBar from "./components/NavBar";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

export const BASE_URL = import.meta.env.MODE === "development" ? "http://localhost:4000/api" : "https://tasklist-three-beta.vercel.app/api";

function App() {

  return (
    <Stack h="100vh">
      <NavBar />
      <Container w="900px">
        <TodoForm />
        <TodoList />
      </Container>
    </Stack>
  )
}

export default App
