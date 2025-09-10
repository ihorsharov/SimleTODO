import { useState } from "react";
import { graphql, useMutation } from "react-relay/hooks";
import { TextField, Button, Flex, TextArea } from "@adobe/react-spectrum";

const CreateTaskMutation = graphql`
  mutation CreateTaskFormMutation($title: String!, $description: String) {
    createTask(title: $title, description: $description) {
      id
      title
      description
      status
    }
  }
`;

export default function CreateTaskForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [commit, isInFlight] = useMutation(CreateTaskMutation);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    commit({
      variables: { title, description },
      updater: (store) => {
        const newTask = store.getRootField("createTask");
        if (!newTask) return;

        const root = store.getRoot();
        const prev = root.getLinkedRecords("getAllTasks") || [];
        root.setLinkedRecords([newTask, ...prev], "getAllTasks");
      },
      onCompleted: () => {
        setTitle("");
        setDescription("");
      },
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <Flex direction="row" gap="size-200" alignItems="end">
        <TextField
          label="Title"
          value={title}
          onChange={setTitle}
          isRequired
          width="size-2000"
        />
        <TextArea
          label="Description"
          value={description}
          onChange={setDescription}
          width="size-3000"
        />
        <Button
          type="submit"
          variant="cta"
          isDisabled={isInFlight || !title.trim()}
        >
          Add
        </Button>
      </Flex>
    </form>
  );
}
