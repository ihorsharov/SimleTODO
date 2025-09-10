import { RelayEnvironmentProvider } from "react-relay/hooks";
import {
  Provider,
  defaultTheme,
  Heading,
  Flex,
  Divider,
} from "@adobe/react-spectrum";
import environment from "./relay/environment";
import TaskList from "./components/TaskList";
import CreateTaskForm from "./components/CreateTaskForm";

function App() {
  // const [fetchKey, setFetchKey] = useState(0);
  return (
    <Provider theme={defaultTheme} colorScheme="light">
      <RelayEnvironmentProvider environment={environment}>
        <Flex
          direction="column"
          alignItems="center"
          gap="size-200"
          marginTop="size-400"
        >
          <Heading level={1}>Simple TODO</Heading>
          <CreateTaskForm />
          <Divider size="S" />
          <TaskList />
        </Flex>
      </RelayEnvironmentProvider>
    </Provider>
  );
}

export default App;
