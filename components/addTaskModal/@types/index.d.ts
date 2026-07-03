interface AddTaskProps {
  selectedTask: { name: string; keyword: string; ids?: string };
  openTaskSheet: () => void;
}