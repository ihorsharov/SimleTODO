import { graphql, useLazyLoadQuery, useMutation } from "react-relay/hooks";
import { View, Text, Flex, Button } from "@adobe/react-spectrum";
// import ToggleStatus from "./ToggleStatus";

const TaskListQuery = graphql`
  query TaskListQuery {
    getAllTasks {
      id
      title
      description
      status
    }
  }
`;
const ToggleStatusMutation = graphql`
  mutation TaskListToggleStatusMutation(
    $id: String!
    $status: TaskModelStatus!
  ) {
    updateTaskStatus(id: $id, status: $status) {
      id
      status
    }
  }
`;

type Task = { id: string; title: string; description?: string; status: string };
type TaskListQueryType = {
  getAllTasks: {
    id: number;
    title: string;
    description?: string;
    status: string;
  }[];
};

export default function TaskList() {
  const [commit] = useMutation(ToggleStatusMutation);
  const data = useLazyLoadQuery(
    TaskListQuery,
    {},
    { fetchPolicy: "store-or-network" }
  ) as TaskListQueryType;
  console.log("Relay data:", data.getAllTasks);
  const tasks = data.getAllTasks.map((task) => ({
    ...task,
    id: String(task.id),
  }));
  function onClick(task: Task) {
    const next = task.status === "COMPLETED" ? "PENDING" : "COMPLETED";

    commit({
      variables: {
        id: String(task.id),
        status: next,
      },
      optimisticResponse: {
        updateTaskStatus: {
          id: task.id,
          status: next,
        },
      },
    });
  }

  return (
    <Flex direction="column" width="500px" gap="size-100">
      {tasks.map((task) => (
        <View height="size-800" key={task.id} width={"100%"}>
          {/* <Item key={task.id} textValue={task.title}> */}
          <Flex
            direction="row"
            alignItems="center"
            gap="size-200"
            justifyContent={"space-between"}
          >
            <Text>Title: {task.title}</Text>
            <Button variant="secondary" onPress={() => onClick(task)}>
              {task.status === "COMPLETED"
                ? "Mark as Active"
                : "Mark as Completed"}
            </Button>
          </Flex>
          <Text slot="description">Description: {task.description}</Text>
        </View>
      ))}
    </Flex>
  );
}
